import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

export const Scene9_Build: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Left card: Manual Devops (shoves left at frame 50)
  const shoveProgress = interpolate(
    frame - 50,
    [0, 15],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.76, 0, 0.24, 1),
    }
  );

  const leftCardX = interpolate(shoveProgress, [0, 1], [0, -700]);
  const leftCardOpacity = interpolate(shoveProgress, [0, 1], [1, 0]);
  const leftCardBlur = interpolate(shoveProgress, [0, 1], [0, 20]);

  // Right card: Ampere Building (slams in at frame 55)
  const rightSpring = spring({
    frame: frame - 55,
    fps,
    config: { damping: 9, stiffness: 150, mass: 0.9 },
  });

  const rightCardX = interpolate(rightSpring, [0, 1], [700, 0]);
  const rightCardScale = interpolate(rightSpring, [0, 1], [0.8, 1]);

  // Exit transition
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
        {/* ── Left State: Stop Managing Servers (Before frame 55) ── */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 260,
            transform: `translateX(calc(-50% + ${leftCardX}px))`,
            opacity: leftCardOpacity,
            filter: `blur(${leftCardBlur}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
            zIndex: 10,
          }}
        >
          <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: '#8F8F8F', fontFamily: 'DM Sans, Inter, sans-serif' }}>
            Stop Managing Servers.
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 20, color: '#A3A3A3', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
            No more SSH keys, firewalls, ports, or scaling headaches.
          </p>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #EBEBEB',
              borderRadius: 24,
              width: 500,
              height: 180,
              marginTop: 40,
              padding: 24,
              boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
              fontFamily: 'monospace',
              fontSize: 15,
              color: '#8F8F8F',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div>[System] Running out of memory...</div>
            <div style={{ color: '#EF4444' }}>[ERR] Node application crashed. Restarting.</div>
            <div>[System] Setting up firewalls... failed.</div>
          </div>
        </div>

        {/* ── Right State: Start Building (Enters at frame 55) ── */}
        {frame > 50 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 220,
              transform: `translateX(calc(-50% + ${rightCardX}px)) scale(${rightCardScale})`,
              opacity: rightSpring,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              zIndex: 20,
            }}
          >
            <h1 style={{ margin: 0, fontSize: 62, fontWeight: 800, letterSpacing: -1.8, color: '#2E2E2E', fontFamily: 'DM Sans, Inter, sans-serif' }}>
              Start <span style={{ color: '#936CEB' }}>Building.</span>
            </h1>
            <p style={{ margin: '8px 0 0', fontSize: 20, color: '#707070', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
              Focus on agents. We'll handle the infrastructure.
            </p>

            <div
              style={{
                backgroundColor: '#936CEB',
                borderRadius: 24,
                width: 560,
                height: 220,
                marginTop: 40,
                padding: '30px 40px',
                boxShadow: '0 25px 60px rgba(147, 108, 235, 0.25)',
                color: '#FFFFFF',
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.06)',
                }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#936CEB" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800 }}>Always Live. Zero Config.</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#F3E8FF', marginTop: 4 }}>
                  OpenClaw serverless hosting. Up in 60s.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
