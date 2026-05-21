import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
} from 'remotion';
import { COLORS } from './constants';

const Sparkle: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({
  size = 24,
  color = COLORS.accentYellow,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" fill={color} />
  </svg>
);

export const Scene2_Deploy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Overlap timing (total duration: 105)
  // Entrance: 0 -> 15
  const entranceOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entranceScale = interpolate(frame, [0, 15], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit: 90 -> 105
  const exitOpacity = interpolate(frame, [90, 105], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [90, 105], [1, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animation triggers
  const badgeSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const title1Spring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 11, stiffness: 130, mass: 0.9 },
  });

  const title2Spring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 11, stiffness: 130, mass: 0.9 },
  });

  const underlineWidth = interpolate(frame, [42, 60], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const sparkleSpring = spring({
    frame: frame - 52,
    fps,
    config: { damping: 8, stiffness: 140 },
  });

  const buttonSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundWarm }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          opacity: entranceOpacity * exitOpacity,
          transform: `scale(${entranceScale * exitScale})`,
          transformOrigin: 'center center',
          paddingBottom: 40,
        }}
      >
        {/* Top pill badge */}
        <div
          style={{
            transform: `scale(${badgeSpring})`,
            opacity: badgeSpring,
            backgroundColor: 'rgba(147, 108, 235, 0.08)',
            border: `1px solid rgba(147, 108, 235, 0.25)`,
            borderRadius: 30,
            padding: '10px 24px',
            fontSize: 16,
            fontWeight: 700,
            color: COLORS.accentPurple,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            marginBottom: 36,
          }}
        >
          OpenClaw Agent Hosting
        </div>

        {/* Large bouncy headline */}
        <div
          style={{
            textAlign: 'center',
            fontFamily: 'DM Sans, Inter, sans-serif',
            fontSize: 90,
            fontWeight: 700,
            letterSpacing: '-0.015em',
            color: COLORS.primaryTextCharcoal,
            lineHeight: 1.15,
            marginBottom: 48,
            position: 'relative',
          }}
        >
          <div
            style={{
              transform: `scale(${title1Spring}) translateY(${interpolate(title1Spring, [0, 1], [25, 0])}px)`,
              opacity: title1Spring,
            }}
          >
            Deploy AI Agents
          </div>
          <div
            style={{
              transform: `scale(${title2Spring}) translateY(${interpolate(title2Spring, [0, 1], [25, 0])}px)`,
              opacity: title2Spring,
              color: COLORS.primaryTextCharcoal,
              position: 'relative',
              display: 'inline-block',
              marginTop: 10,
            }}
          >
            in{' '}
            <span style={{ color: COLORS.accentGreen, position: 'relative', display: 'inline-block' }}>
              60 Seconds.
              {/* Playful underline sweep */}
              <div
                style={{
                  position: 'absolute',
                  bottom: -6,
                  left: 0,
                  width: `${underlineWidth}%`,
                  height: 8,
                  backgroundColor: COLORS.accentGreen,
                  borderRadius: 4,
                }}
              />
            </span>

            {/* Star sparkles */}
            <Sparkle
              size={36}
              color={COLORS.accentYellow}
              style={{
                position: 'absolute',
                top: -10,
                right: -45,
                transform: `scale(${sparkleSpring}) rotate(${interpolate(sparkleSpring, [0, 1], [0, 45])}deg)`,
                opacity: sparkleSpring,
              }}
            />
            <Sparkle
              size={24}
              color={COLORS.accentPeach}
              style={{
                position: 'absolute',
                bottom: -20,
                left: -35,
                transform: `scale(${sparkleSpring}) rotate(${interpolate(sparkleSpring, [0, 1], [0, -45])}deg)`,
                opacity: sparkleSpring,
              }}
            />
          </div>
        </div>

        {/* CTA Button underneath */}
        <div
          style={{
            transform: `scale(${buttonSpring})`,
            opacity: buttonSpring,
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${COLORS.accentPurple} 0%, ${COLORS.accentViolet} 100%)`,
              boxShadow: '0 12px 32px rgba(124, 58, 237, 0.22)',
              borderRadius: 30,
              padding: '16px 48px',
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.cardWhite,
              cursor: 'pointer',
              display: 'inline-block',
            }}
          >
            Get Started
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
