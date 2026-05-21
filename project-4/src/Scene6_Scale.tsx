import React, { useMemo } from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

const OpenClawIcon: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = "#936CEB" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const Scene6_Scale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance
  const titleProgress = interpolate(frame - 5, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // Center node pop spring
  const centerSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, stiffness: 140, mass: 0.9 },
  });

  // Multiplication timeline starts at frame 50
  const replicateStart = 50;
  const replicateSpring = spring({
    frame: frame - replicateStart,
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.95 },
  });

  // Coordinates of replicated cards (relative to center: 960, 560)
  const instances = useMemo(() => [
    { name: 'agent-pod-west-1', dx: -380, dy: -80, color: '#34D399', bg: '#ECFDF5', border: '#A7F3D0' },
    { name: 'agent-pod-west-2', dx: -380, dy: 100, color: '#34D399', bg: '#ECFDF5', border: '#A7F3D0' },
    { name: 'agent-pod-east-1', dx: 380, dy: -80, color: '#60A5FA', bg: '#EFF6FF', border: '#BFDBFE' },
    { name: 'agent-pod-east-2', dx: 380, dy: 100, color: '#60A5FA', bg: '#EFF6FF', border: '#BFDBFE' },
    { name: 'agent-pod-central-1', dx: 0, dy: -180, color: '#FBBF24', bg: '#FFFBEB', border: '#FDE68A' },
    { name: 'agent-pod-central-2', dx: 0, dy: 180, color: '#FBBF24', bg: '#FFFBEB', border: '#FDE68A' },
  ], []);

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
            Auto-Scales <span style={{ color: '#22C55E' }}>to Infinity.</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 20, color: '#707070', fontWeight: 600 }}>
            Handles millions of requests. No manual adjustments required.
          </p>
        </div>

        {/* ── Network Scaling Container ── */}
        <div
          style={{
            position: 'absolute',
            left: 960,
            top: 580,
            width: 1,
            height: 1,
            zIndex: 20,
          }}
        >
          {/* Replicated Instances */}
          {instances.map((inst, i) => {
            // Stagger instantiation slightly
            const instanceStart = replicateStart + i * 8;
            const instanceSpring = spring({
              frame: frame - instanceStart,
              fps,
              config: { damping: 11, stiffness: 140, mass: 0.9 },
            });

            const currentX = interpolate(instanceSpring, [0, 1], [0, inst.dx]);
            const currentY = interpolate(instanceSpring, [0, 1], [0, inst.dy]);

            // SVG connecting line logic
            const lineProgress = instanceSpring;

            return (
              <React.Fragment key={i}>
                {/* Connecting SVGs */}
                <svg
                  style={{
                    position: 'absolute',
                    left: -960,
                    top: -580,
                    width: 1920,
                    height: 1080,
                    pointerEvents: 'none',
                    zIndex: 5,
                  }}
                >
                  {frame > instanceStart && (
                    <line
                      x1={960}
                      y1={580}
                      x2={960 + currentX}
                      y2={580 + currentY}
                      stroke={inst.color}
                      strokeWidth="2.5"
                      strokeDasharray="6"
                      opacity={0.4}
                    />
                  )}
                </svg>

                {/* Instance pill badge */}
                <div
                  style={{
                    position: 'absolute',
                    left: currentX,
                    top: currentY,
                    transform: `translate(-50%, -50%) scale(${instanceSpring})`,
                    backgroundColor: inst.bg,
                    border: `2px solid ${inst.border}`,
                    borderRadius: 20,
                    padding: '12px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#2E2E2E',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.03)',
                    whiteSpace: 'nowrap',
                    zIndex: 10,
                  }}
                >
                  <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: inst.color, animation: 'pulse 1.5s infinite' }} />
                  <span>{inst.name}</span>
                </div>
              </React.Fragment>
            );
          })}

          {/* Central Main Controller Card */}
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) scale(${centerSpring})`,
              backgroundColor: '#FFFFFF',
              border: '2.5px solid #936CEB',
              borderRadius: 24,
              width: 190,
              height: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: '0 12px 32px rgba(147, 108, 235, 0.15)',
              zIndex: 30,
            }}
          >
            <OpenClawIcon size={34} color="#936CEB" />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 800, color: '#936CEB' }}>
              Load Balancer
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
