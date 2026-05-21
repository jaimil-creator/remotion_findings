import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

export const Scene5_Push: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animations
  const titleProgress = interpolate(frame - 5, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // Card slide up
  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.95 },
  });
  const cardY = interpolate(cardSpring, [0, 1], [150, 0]);

  // Terminal command typing simulation
  // command: "git push ampere main"
  const commandText = "git push ampere main";
  const typeStart = 20;
  const typedCount = Math.min(
    commandText.length,
    Math.max(0, Math.floor((frame - typeStart) / 3)) // type 1 char every 3 frames
  );
  const currentTyped = commandText.slice(0, typedCount);

  // Blinking cursor
  const showCursor = frame < 88 ? Math.floor(frame / 6) % 2 === 0 : false;

  // Output logs sequence
  const showPushLog = frame >= 88;
  const showDeploySuccess = frame >= 103;

  // Success badge pop spring
  const badgeSpring = spring({
    frame: frame - 103,
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.8 },
  });

  // Exit transition fade-out and scale-down
  const exitOpacity = interpolate(
    frame,
    [120, 135],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const exitScale = interpolate(
    frame,
    [120, 135],
    [1, 0.95],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: exitOpacity,
          transform: `scale(${exitScale})`,
          transformOrigin: 'center center',
          width: '100%',
          height: '100%',
        }}
      >
        {/* ── Title Header ── */}
        <div
          style={{
            position: 'absolute',
            top: 130,
            width: '100%',
            textAlign: 'center',
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            fontFamily: 'DM Sans, Inter, sans-serif',
            zIndex: 45,
          }}
        >
          <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: '#2E2E2E' }}>
            Zero Config. <span style={{ color: '#936CEB' }}>Just Push.</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 20, color: '#707070', fontWeight: 600 }}>
            No dockerfiles, no configs, no server management.
          </p>
        </div>

        {/* ── Terminal Card ── */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 280,
            transform: `translateX(-50%) translateY(${cardY}px) scale(${cardSpring})`,
            width: 760,
            height: 380,
            backgroundColor: '#1C1C1C',
            border: '2.5px solid #2E2E2E',
            borderRadius: 24,
            boxShadow: '0 25px 60px rgba(0,0,0,0.12), 0 5px 15px rgba(0,0,0,0.06)',
            padding: 30,
            fontFamily: 'monospace',
            color: '#E0E0E0',
            fontSize: 18,
            zIndex: 30,
          }}
        >
          {/* Header OS dots */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FBBF24' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
          </div>

          {/* Code Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ color: '#8F8F8F' }}>
              $ <span style={{ color: '#FFFFFF' }}>{currentTyped}</span>
              {showCursor && <span style={{ backgroundColor: '#FFFFFF', color: '#FFFFFF', marginLeft: 2 }}>|</span>}
            </div>

            {showPushLog && (
              <div style={{ color: '#A3A3A3', marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div>Enumerating objects: 4, done.</div>
                <div>Counting objects: 100% (4/4), done.</div>
                <div>Writing objects: 100% (4/4), 382 bytes, done.</div>
                <div style={{ color: '#34D399' }}>remote: Build successful. Setting up environments...</div>
              </div>
            )}

            {showDeploySuccess && (
              <div
                style={{
                  marginTop: 20,
                  transform: `scale(${badgeSpring})`,
                  opacity: badgeSpring,
                  alignSelf: 'center',
                  backgroundColor: '#065F46',
                  color: '#34D399',
                  border: '1.5px solid #047857',
                  borderRadius: 16,
                  padding: '16px 36px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontWeight: 'bold',
                  fontSize: 24,
                  boxShadow: '0 8px 20px rgba(4, 120, 87, 0.2)',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>✓ DEPLOYED SUCCESSFULLY</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
