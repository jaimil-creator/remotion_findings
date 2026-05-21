import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
} from 'remotion';
import { COLORS } from './constants';

export const Scene5_Push: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance/Exit bounds (duration: 105)
  const entranceOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entranceScale = interpolate(frame, [0, 15], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [90, 105], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [90, 105], [1, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrance spring of left panel
  const leftEntranceSpring = spring({
    frame: frame - 5,
    fps,
    config: { damping: 11, stiffness: 120 },
  });

  // Exit trigger for left panel (wobble and slide left)
  const leftExitTrigger = frame - 42;
  const leftExitSpring = spring({
    frame: leftExitTrigger,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const leftX = interpolate(leftExitSpring, [0, 1], [0, -1000]);
  const leftOpacity = interpolate(leftExitSpring, [0, 1], [1, 0]);

  // Wobble rotation for the left card
  const leftWobble = leftExitTrigger > 0 && leftExitTrigger < 20
    ? Math.sin(leftExitTrigger * 0.4) * 6 * Math.max(0, 1 - leftExitTrigger / 20)
    : 0;

  // Entrance of right panel (slide in and resolve to center)
  const rightEntranceTrigger = frame - 45;
  const rightEntranceSpring = spring({
    frame: rightEntranceTrigger,
    fps,
    config: { damping: 12, stiffness: 95, mass: 1.1 },
  });
  // Right card starts offset to the right, slides to center
  const rightX = interpolate(rightEntranceSpring, [0, 1], [1000, 0]);
  const rightOpacity = interpolate(rightEntranceSpring, [0, 1], [0, 1]);

  // Underline sweep inside right card
  const underlineWidth = interpolate(frame, [65, 82], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundWarm, overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          opacity: entranceOpacity * exitOpacity,
          transform: `scale(${entranceScale * exitScale})`,
          transformOrigin: 'center center',
          position: 'relative',
        }}
      >
        {/* Left Card: Stop Managing Servers */}
        <div
          style={{
            position: 'absolute',
            left: 'calc(50% - 540px)',
            top: 'calc(50% - 160px)',
            width: 480,
            height: 320,
            backgroundColor: COLORS.softCardGray,
            border: `2px dashed ${COLORS.borderSoft}`,
            borderRadius: 32,
            padding: 40,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            transform: `translateX(${leftX}px) scale(${leftEntranceSpring}) rotate(${leftWobble}deg)`,
            opacity: leftEntranceSpring * leftOpacity,
            zIndex: 5,
          }}
        >
          <div style={{ marginBottom: 20 }}>
            {/* Sad server icon */}
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke={COLORS.mutedText} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="8" x="2" y="3" rx="2" />
              <rect width="20" height="8" x="2" y="13" rx="2" />
              <line x1="6" y1="7" x2="6.01" y2="7" />
              <line x1="6" y1="17" x2="6.01" y2="17" />
            </svg>
          </div>
          <div
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.secondaryTextGray,
              lineHeight: 1.25,
            }}
          >
            Stop Managing Servers.
          </div>
        </div>

        {/* Right Card: Start Building */}
        <div
          style={{
            position: 'absolute',
            left: 'calc(50% - 280px)', // Centers it when rightX reaches 0
            top: 'calc(50% - 180px)',
            width: 560,
            height: 360,
            backgroundColor: COLORS.cardWhite,
            border: `3px solid ${COLORS.accentPurple}`,
            boxShadow: '0 24px 64px rgba(147, 108, 235, 0.12)',
            borderRadius: 32,
            padding: 48,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            transform: `translateX(${rightX}px) scale(${rightEntranceSpring})`,
            opacity: rightOpacity,
            zIndex: 8,
          }}
        >
          <div style={{ marginBottom: 24 }}>
            {/* Happy building rocket icon */}
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke={COLORS.accentPurple} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71.86-1.75.2-2.4-.65-.66-1.69-.51-2.4.2Z" />
              <path d="M12 12c-2 2-6 2.5-6 2.5s.5-4 2.5-6c.71-.71 1.75-.86 2.4-.2.66.65.51 1.69-.2 2.4Z" />
              <path d="M19 5c-1.5-1.5-6-2-8-2-2.15 0-3.3 1.15-3.3 3.3 0 2 1.5 5 3 6.5s4.5 3 6.5 3c2.15 0 3.3-1.15 3.3-3.3 0-2-.5-6.5-1.5-7.5Z" />
              <path d="M14 8a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z" fill={COLORS.accentPurple} fillOpacity="0.2" />
            </svg>
          </div>
          <div
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 48,
              fontWeight: 700,
              color: COLORS.primaryTextCharcoal,
              lineHeight: 1.2,
              position: 'relative',
              display: 'inline-block',
            }}
          >
            Start Building.
            {/* Smooth green underline */}
            <div
              style={{
                position: 'absolute',
                bottom: -8,
                left: 0,
                width: `${underlineWidth}%`,
                height: 8,
                backgroundColor: COLORS.accentGreen,
                borderRadius: 4,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
