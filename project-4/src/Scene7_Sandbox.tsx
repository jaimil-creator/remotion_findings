import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

const ShieldIcon: React.FC<{ size?: number; color?: string }> = ({ size = 48, color = "#936CEB" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const LockIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "#22C55E" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export const Scene7_Sandbox: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animations
  const titleProgress = interpolate(frame - 5, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // Main Card pop
  const cardSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 11, stiffness: 130, mass: 0.95 },
  });

  // Secure Shield Activation
  const shieldScale = spring({
    frame: frame - 42,
    fps,
    config: { damping: 10, stiffness: 120, mass: 0.9 },
  });

  // Padlock pop
  const lockSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 8, stiffness: 160, mass: 0.8 },
  });

  // Continuous rotation of the safety ring
  const rotation = interpolate(frame, [0, 300], [0, 360]);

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
            Isolated <span style={{ color: '#936CEB' }}>Secure Sandbox.</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 20, color: '#707070', fontWeight: 600 }}>
            Every agent runs in a secure, containerized sandbox environment.
          </p>
        </div>

        {/* ── Sandbox Shield Illustration ── */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 560,
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 20,
          }}
        >
          {/* Animated circular protection ring */}
          <div
            style={{
              position: 'absolute',
              width: 380,
              height: 380,
              border: '3px dashed #936CEB',
              borderRadius: '50%',
              opacity: interpolate(shieldScale, [0, 1], [0, 0.45]),
              transform: `scale(${shieldScale}) rotate(${rotation}deg)`,
              transition: 'opacity 0.3s ease',
            }}
          />

          {/* Solid glow background */}
          <div
            style={{
              position: 'absolute',
              width: 320,
              height: 320,
              borderRadius: '50%',
              backgroundColor: '#EEF2FF',
              filter: 'blur(40px)',
              opacity: interpolate(shieldScale, [0, 1], [0, 0.6]),
              zIndex: 1,
            }}
          />

          {/* Central Sandbox Card */}
          <div
            style={{
              position: 'absolute',
              width: 250,
              height: 250,
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #E0E0E0',
              borderRadius: 32,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              boxShadow: '0 20px 48px rgba(0,0,0,0.06)',
              transform: `scale(${cardSpring})`,
              zIndex: 10,
            }}
          >
            {/* Shield Icon in center */}
            <div
              style={{
                width: 90,
                height: 90,
                backgroundColor: '#F5F3FF',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldIcon size={46} color="#936CEB" />
            </div>

            <div style={{ textAlign: 'center', fontFamily: 'Inter, sans-serif' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#2E2E2E' }}>OpenClaw Node</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#707070', marginTop: 4 }}>container_id: clw_902</div>
            </div>

            {/* Popping Lock Badge */}
            <div
              style={{
                position: 'absolute',
                top: -15,
                right: -15,
                transform: `scale(${lockSpring})`,
                backgroundColor: '#DCFCE7',
                border: '2px solid #22C55E',
                borderRadius: '50%',
                width: 54,
                height: 54,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(34, 197, 94, 0.15)',
              }}
            >
              <LockIcon size={24} color="#22C55E" />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
