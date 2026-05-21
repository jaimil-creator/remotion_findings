import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

// Ampere logo symbol (an abstract lightning bolt inside a hexagon, representing power and speed)
const AmpereLogoSymbol: React.FC<{ size?: number }> = ({ size = 110 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="url(#logoGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 20px rgba(147, 108, 235, 0.45))' }}>
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#936CEB" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
    <polygon points="13 10 9 10 8 14 11 14 10 18 15 12 12 12" fill="url(#logoGrad)" />
  </svg>
);

export const Scene10_Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo zoom/slam spring
  const logoSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 9, stiffness: 140, mass: 0.9 },
  });

  const logoY = interpolate(logoSpring, [0, 1], [-80, 0]);

  // Title entrance
  const titleProgress = interpolate(frame - 35, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // CTA button pop
  const ctaSpring = spring({
    frame: frame - 55,
    fps,
    config: { damping: 8, stiffness: 150, mass: 0.8 },
  });

  // Background fade in
  const bgOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Muted URL label entrance
  const urlOpacity = interpolate(frame - 75, [0, 15], [0, 0.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#1C1C1C', opacity: bgOpacity, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'DM Sans, Inter, sans-serif',
          width: '100%',
          height: '100%',
        }}
      >
        {/* ── Logo Symbol ── */}
        <div
          style={{
            transform: `translateY(${logoY}px) scale(${logoSpring})`,
            marginBottom: 28,
            zIndex: 10,
          }}
        >
          <AmpereLogoSymbol size={130} />
        </div>

        {/* ── Title Typography ── */}
        <div
          style={{
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            textAlign: 'center',
            zIndex: 10,
            marginBottom: 42,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: -2,
              color: '#FFFFFF',
            }}
          >
            With <span style={{ color: '#936CEB' }}>Ampere.sh</span>
          </h1>
          <p
            style={{
              margin: '10px 0 0',
              fontSize: 22,
              color: '#8F8F8F',
              fontWeight: 600,
            }}
          >
            Deploy AI agents serverless in 60 seconds.
          </p>
        </div>

        {/* ── CTA Action Button ── */}
        <div
          style={{
            transform: `scale(${ctaSpring})`,
            zIndex: 20,
            marginBottom: 20,
          }}
        >
          <button
            style={{
              backgroundColor: '#FFFFFF',
              color: '#1C1C1C',
              border: 'none',
              borderRadius: 24,
              padding: '18px 48px',
              fontSize: 20,
              fontWeight: 800,
              boxShadow: '0 12px 36px rgba(255,255,255,0.06), 0 4px 10px rgba(0,0,0,0.3)',
              cursor: 'pointer',
              letterSpacing: -0.5,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span>Get Started</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C1C1C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>

        {/* ── Subtitle URL link ── */}
        <div
          style={{
            opacity: urlOpacity,
            fontSize: 18,
            color: '#8F8F8F',
            fontWeight: 700,
            letterSpacing: 1,
            zIndex: 10,
            textTransform: 'uppercase',
          }}
        >
          ampere.sh
        </div>
      </div>
    </AbsoluteFill>
  );
};
