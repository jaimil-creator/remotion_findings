import React, { useMemo } from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

// ─── SVG Icons & Small Components ────────────────────────────────────────────
const WarningIcon: React.FC<{ size?: number; color?: string }> = ({ size = 64, color = "#EF4444" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const TerminalPanel: React.FC<{ frame: number }> = ({ frame }) => {
  // Slow drifting drift animation
  const driftY = Math.sin(frame * 0.03) * 12;
  const driftX = Math.cos(frame * 0.02) * 8;

  return (
    <div
      style={{
        position: 'absolute',
        width: 380,
        height: 240,
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        padding: 20,
        boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
        border: '2px solid #2E2E2E',
        left: 120,
        top: 220 + driftY,
        transform: `translateX(${driftX}px) rotate(-6deg)`,
        fontFamily: 'monospace',
        fontSize: 14,
        color: '#A9B2C3',
        zIndex: 5,
        opacity: 0.12,
        filter: 'blur(0.5px)',
      }}
    >
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FBBF24' }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
      </div>
      <div style={{ color: '#EF4444' }}>$ bash deploy_prod.sh</div>
      <div style={{ color: '#EF4444', marginTop: 4 }}>[ERROR] Connection timeout to port 22</div>
      <div style={{ marginTop: 4 }}>[RETRY] Attempting reconnect in 5s...</div>
      <div style={{ color: '#FBBF24', marginTop: 4 }}>warning: credentials expired</div>
      <div style={{ color: '#A3A3A3', marginTop: 8 }}>_ (cursor blinking)</div>
    </div>
  );
};

const ConfigCard: React.FC<{ frame: number }> = ({ frame }) => {
  // Drift in opposite direction
  const driftY = Math.cos(frame * 0.025) * 10;
  const driftX = Math.sin(frame * 0.035) * 12;

  return (
    <div
      style={{
        position: 'absolute',
        width: 320,
        height: 200,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        boxShadow: '0 16px 36px rgba(0,0,0,0.03)',
        border: '2px solid #E0E0E0',
        right: 140,
        top: 480 + driftY,
        transform: `translateX(${driftX}px) rotate(8deg)`,
        fontFamily: 'Inter, sans-serif',
        zIndex: 4,
        opacity: 0.15,
        filter: 'blur(0.5px)',
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, color: '#EF4444', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
        server-config.yaml
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#707070', fontFamily: 'monospace' }}>
        <div><span style={{ color: '#936CEB' }}>port:</span> 8080</div>
        <div><span style={{ color: '#936CEB' }}>replicas:</span> 3</div>
        <div><span style={{ color: '#936CEB' }}>env:</span> production</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#EF4444', marginTop: 8, fontWeight: 'bold' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          Invalid YAML Format
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ──────────────────────────────────────────────────────────
export const Preloader: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Words array
  const words = ["Still", "setting", "up", "servers…", "manually?"];

  // Screen shake on "manually?" impact at frame 72 to 84
  const shakeFrame = frame - 72;
  const shakeX = useMemo(() => {
    if (shakeFrame < 0 || shakeFrame > 12) return 0;
    // Fast oscillating dampening shake
    return Math.sin(shakeFrame * 1.5) * 16 * Math.max(0, 1 - shakeFrame / 12);
  }, [shakeFrame]);

  // Overall Exit transition fade-out and scale-down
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
          transform: `translateX(${shakeX}px) scale(${exitScale})`,
          transformOrigin: 'center center',
          width: '100%',
          height: '100%',
        }}
      >
        {/* ── Background Chaotic UI Panels ── */}
        <TerminalPanel frame={frame} />
        <ConfigCard frame={frame} />

        {/* Warning Icon drifting top right */}
        <div
          style={{
            position: 'absolute',
            right: 280,
            top: 180,
            transform: `rotate(${Math.sin(frame * 0.02) * 15}deg)`,
            opacity: 0.15,
            zIndex: 2,
          }}
        >
          <WarningIcon size={120} color="#EF4444" />
        </div>

        {/* ── Headline Typography Section ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            padding: '0 80px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              rowGap: 10,
              columnGap: 18,
              textAlign: 'center',
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: '#2E2E2E',
            }}
          >
            {words.map((word, i) => {
              // Word start frame staggered by 16 frames
              const wordStart = 10 + i * 16;
              const wordSpringProps = spring({
                frame: frame - wordStart,
                fps,
                config: { damping: 11, stiffness: 180, mass: 0.9 },
              });

              // Translate Y slide-up
              const wordY = interpolate(wordSpringProps, [0, 1], [40, 0]);
              // Blur progress
              const wordBlur = interpolate(wordSpringProps, [0, 1], [15, 0]);

              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    transform: `translateY(${wordY}px) scale(${wordSpringProps})`,
                    opacity: wordSpringProps,
                    filter: `blur(${wordBlur}px)`,
                    color: word === "manually?" ? "#EF4444" : "#2E2E2E",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
