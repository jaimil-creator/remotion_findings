import React, { useRef, useEffect, useState, useMemo, useId } from 'react';
import { useCurrentFrame, delayRender, continueRender } from 'remotion';

interface CurvedLoopProps {
  marqueeText?: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: 'left' | 'right';
  style?: React.CSSProperties;
}

export const CurvedLoop: React.FC<CurvedLoopProps> = ({
  marqueeText = '',
  speed = 2,
  className,
  curveAmount = 150,
  direction = 'left',
  style,
}) => {
  const frame = useCurrentFrame();
  const measureRef = useRef<SVGTextElement>(null);
  const [spacing, setSpacing] = useState(0);
  const uid = useId();
  const pathId = `curve-${uid}`;

  // Call delayRender on initial mount to pause Remotion's render
  const [handle] = useState(() => delayRender('Measuring marquee text spacing'));

  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  useEffect(() => {
    if (measureRef.current) {
      const length = measureRef.current.getComputedTextLength();
      if (length > 0) {
        setSpacing(length);
        continueRender(handle);
      }
    }
  }, [text, className, handle]);

  // Symmetrical curve mapped to our 1920px video resolution
  const pathD = `M-100,20 Q960,${20 + curveAmount} 2020,20`;

  const textLength = spacing;
  const totalText = textLength
    ? Array(Math.ceil(2400 / textLength) + 2)
      .fill(text)
      .join('')
    : text;
  const ready = spacing > 0;

  // Compute offset deterministically per Remotion frame
  const offset = useMemo(() => {
    if (!spacing) return 0;
    const initial = -spacing;
    const delta = direction === 'right' ? speed : -speed;
    const shift = frame * delta;
    const newOffset = initial + shift;

    // Mathematically robust wrapping to keep offset strictly in the (-spacing, 0] range
    const wrapped = ((newOffset % spacing) - spacing) % spacing;
    return wrapped;
  }, [spacing, frame, speed, direction]);

  return (
    <div
      style={{
        visibility: ready ? 'visible' : 'hidden',
        width: '100%',
        overflow: 'visible',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 1920 180"
        style={{
          userSelect: 'none',
          width: '100%',
          overflow: 'visible',
          display: 'block',
          fontSize: '2.4rem',
          fill: '#936CEB', // Ampere Brand Purple
          fontWeight: 800,
          textTransform: 'uppercase',
          lineHeight: 1,
        }}
      >
        {/* Hidden element to compute spacing on mount */}
        <text
          ref={measureRef}
          xmlSpace="preserve"
          style={{ visibility: 'hidden', opacity: 0, pointerEvents: 'none' }}
        >
          {text}
        </text>
        <defs>
          <path id={pathId} d={pathD} fill="none" stroke="transparent" />
        </defs>
        {ready && (
          <text fontWeight="bold" xmlSpace="preserve" className={className}>
            <textPath href={`#${pathId}`} startOffset={offset + 'px'} xmlSpace="preserve">
              {totalText}
            </textPath>
          </text>
        )}
      </svg>
    </div>
  );
};
