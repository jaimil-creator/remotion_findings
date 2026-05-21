import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
} from 'remotion';
import { COLORS } from './constants';

const LogoMark: React.FC<{ scale: number }> = ({ scale }) => (
  <div
    style={{
      transform: `scale(${scale})`,
      display: 'flex',
      gap: 12,
      marginBottom: 24,
    }}
  >
    {/* Clean overlapping friendly rounded geometric logo */}
    <div
      style={{
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: COLORS.accentPurple,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 12px 28px rgba(147, 108, 235, 0.22)',
      }}
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5Z" fill="#FFFFFF" fillOpacity="0.2" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    </div>
  </div>
);

export const Scene6_Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance over overlap bounds (duration: 75)
  const entranceOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entranceScale = interpolate(frame, [0, 15], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stagger springs
  const logoSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 11, stiffness: 120 },
  });

  const textSpring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 11, stiffness: 120 },
  });

  const buttonSpring = spring({
    frame: frame - 32,
    fps,
    config: { damping: 11, stiffness: 120 },
  });

  const urlSpring = spring({
    frame: frame - 42,
    fps,
    config: { damping: 11, stiffness: 120 },
  });

  // CTA button continuous breathing pulse after it finishes entering
  const pulseStartFrame = 40;
  const pulseScale = frame > pulseStartFrame
    ? 1 + Math.sin((frame - pulseStartFrame) * 0.08) * 0.03
    : buttonSpring;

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
          opacity: entranceOpacity,
          transform: `scale(${entranceScale})`,
          transformOrigin: 'center center',
          paddingBottom: 40,
        }}
      >
        {/* Animated Logo Mark */}
        <LogoMark scale={logoSpring} />

        {/* Brand Text */}
        <div
          style={{
            fontFamily: 'DM Sans, Inter, sans-serif',
            fontSize: 72,
            fontWeight: 700,
            color: COLORS.primaryTextCharcoal,
            letterSpacing: '-0.02em',
            marginBottom: 44,
            transform: `scale(${textSpring}) translateY(${interpolate(textSpring, [0, 1], [20, 0])}px)`,
            opacity: textSpring,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span>With</span>
          <span style={{ color: COLORS.accentPurple }}>Ampere.sh</span>
        </div>

        {/* Pulsing CTA Button */}
        <div
          style={{
            transform: `scale(${pulseScale})`,
            opacity: buttonSpring,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${COLORS.accentPurple} 0%, ${COLORS.accentViolet} 100%)`,
              boxShadow: '0 16px 36px rgba(124, 58, 237, 0.25)',
              borderRadius: 32,
              padding: '18px 56px',
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.cardWhite,
              cursor: 'pointer',
            }}
          >
            Get Started
          </div>
        </div>

        {/* Supporting subtext URL */}
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.mutedText,
            transform: `scale(${urlSpring})`,
            opacity: urlSpring,
          }}
        >
          www.ampere.sh
        </div>
      </div>
    </AbsoluteFill>
  );
};
