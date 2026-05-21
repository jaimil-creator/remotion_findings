import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';
import { CurvedLoop } from './CurvedLoop';

// ─── Sub-Components ──────────────────────────────────────────────────────────

const StatusDot: React.FC<{ frame: number }> = ({ frame }) => {
  // Pulsing scale for the core dot
  const coreScale = 1 + Math.sin(frame * 0.16) * 0.15;

  // Concentric radar ring pulse
  const pulseVal = (frame % 30) / 30;
  const ringScale = 1 + pulseVal * 1.6;
  const ringOpacity = 0.5 * (1 - pulseVal);

  return (
    <div style={{ position: 'relative', width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Radiating Ring */}
      <div
        style={{
          position: 'absolute',
          width: 14,
          height: 14,
          borderRadius: '50%',
          backgroundColor: '#22C55E',
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
        }}
      />
      {/* Core Dot */}
      <div
        style={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: '#22C55E',
          transform: `scale(${coreScale})`,
          boxShadow: '0 0 10px rgba(34, 197, 94, 0.6)',
        }}
      />
    </div>
  );
};

const MetricRow: React.FC<{
  label: string;
  value: string;
  delay: number;
  frame: number;
}> = ({ label, value, delay, frame }) => {
  const progress = interpolate(
    frame - delay,
    [0, 15],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  const translateY = interpolate(progress, [0, 1], [15, 0]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 0',
        borderBottom: '1px solid rgba(0,0,0,0.04)',
        opacity: progress,
        transform: `translateY(${translateY}px)`,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <span style={{ fontSize: 15, fontWeight: 500, color: '#666666' }}>{label}</span>
      <span style={{ fontSize: 16, fontWeight: 700, color: '#2E2E2E' }}>{value}</span>
    </div>
  );
};

// ─── Main Component Export ───────────────────────────────────────────────────
export const Scene3_Status: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Title Entrance (Slide up + fade)
  const titleProgress = interpolate(frame - 10, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [25, 0]);

  // 2. Card Scale-up Spring (Overshooting entrance)
  const cardSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 13, stiffness: 120, mass: 1 },
  });

  // Details Definitions
  const METRICS = [
    { label: 'Agent ID', value: 'Conductor-Beta-v4', delay: 35 },
    { label: 'Uptime (Live)', value: '99.998%', delay: 45 },
    { label: 'Active Connections', value: '14 Services Connected', delay: 55 },
    { label: 'Average Node Latency', value: '8.4 ms', delay: 65 },
  ];

  const gridStartFrame = 58;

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
            top: 120,
            width: '100%',
            textAlign: 'center',
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            fontFamily: 'Outfit, Inter, sans-serif',
            zIndex: 20,
          }}
        >
          <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: '#2E2E2E' }}>
            Always <span style={{ color: '#22C55E' }}>Online.</span>
          </h1>
        </div>

        {/* ── Main Dashboard Status Card ── */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 240,
            transform: `translateX(-50%) scale(${cardSpring})`,
            width: 720,
            background: '#FFFFFF',
            borderRadius: 24,
            padding: 32,
            boxShadow: '0 16px 48px rgba(0, 0, 0, 0.04), 0 2px 6px rgba(0, 0, 0, 0.02)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
            zIndex: 10,
          }}
        >
          {/* Card Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <StatusDot frame={frame} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, fontWeight: 700, color: '#666666' }}>
                Agent Status
              </span>
            </div>

            {/* Operational Pill */}
            <div
              style={{
                backgroundColor: '#DCFCE7',
                color: '#166534',
                fontFamily: 'Inter, sans-serif',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 0.5,
                padding: '6px 14px',
                borderRadius: 20,
              }}
            >
              OPERATIONAL
            </div>
          </div>

          {/* Details Listing */}
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 12 }}>
            {METRICS.map((metric, idx) => (
              <MetricRow
                key={idx}
                label={metric.label}
                value={metric.value}
                delay={metric.delay}
                frame={frame}
              />
            ))}
          </div>

          {/* History Grid Title */}
          <div
            style={{
              marginTop: 24,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'Inter, sans-serif',
              fontSize: 12,
              fontWeight: 700,
              color: '#A3A3A3',
              letterSpacing: 0.8,
              textTransform: 'uppercase',
            }}
          >
            <span>Uptime History (Last 12 Days)</span>
            <span style={{ color: '#22C55E' }}>100% Operational</span>
          </div>

          {/* Uptime blocks row */}
          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            {Array.from({ length: 12 }).map((_, m) => {
              const blockSpring = spring({
                frame: frame - (gridStartFrame + m * 3.5),
                fps,
                config: { damping: 10, stiffness: 150, mass: 0.8 },
              });

              return (
                <div
                  key={m}
                  style={{
                    flex: 1,
                    height: 30,
                    borderRadius: 6,
                    backgroundColor: '#22C55E',
                    boxShadow: '0 2px 4px rgba(34, 197, 94, 0.15)',
                    transform: `scale(${blockSpring})`,
                    opacity: frame >= (gridStartFrame + m * 3.5) ? 1 : 0,
                  }}
                />
              );
            })}
          </div>

        </div>

        {/* ── Background Curved Marquee Loop ── */}
        <CurvedLoop
          marqueeText="AMPERE ✦ ALWAYS ONLINE ✦ SECURE ✦ LIGHTNING FAST ✦"
          speed={1.6}
          curveAmount={180}
          direction="left"
          style={{
            position: 'absolute',
            bottom: 30,
            left: 0,
            width: '100%',
            opacity: interpolate(frame - 12, [0, 15], [0, 0.45], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
