// Scene1.tsx
// ---------------------------------------------------------------------------
// Scene 1 · "Analytics" Intro  (0:00 – 0:01 → 30 frames)
//
// Elements
//   • Soft lavender background
//   • CSS 3D torus (perspective + rotateX/Z) — continuously rotating
//   • "Analytics" heading — drops in from y:-150 with a spring bounce
//   • Card A "Sales Funnel"   — pops in at frame 6, floats on a sine wave
//   • Card B "Device Category"— pops in at frame 12, static float
// ---------------------------------------------------------------------------

import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from 'remotion';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const LAVENDER_BG   = '#E8E0FF';
const PURPLE_DARK   = '#4C2899';
const PURPLE_MID    = '#7B52D3';
const PURPLE_LIGHT  = '#C4B0FF';
const CARD_BG       = 'rgba(255, 255, 255, 0.85)';
const TORUS_COLOR   = 'rgba(147, 112, 219, 0.30)';

// ─── Small reusable helpers ───────────────────────────────────────────────────

/**
 * Returns a spring value (0 → 1) that starts at `startFrame`.
 * Passes through all spring config options so call-sites stay readable.
 */
const useDelayedSpring = (
  frame: number,
  startFrame: number,
  config = { damping: 12, stiffness: 180, mass: 1 }
) => {
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - startFrame,
    fps,
    config,
  });
};


// ─── Torus ───────────────────────────────────────────────────────────────────
/**
 * A pure-CSS torus illusion:
 *   – A circle (border-radius 50%) with a thick, semi-transparent border
 *   – Perspective + rotateX gives the 3D disc tilt
 *   – rotateZ animates every frame to spin it
 */
const Torus: React.FC<{ frame: number }> = ({ frame }) => {
  const rotateZ = frame * 1.2; // degrees per frame

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        // Push perspective onto the parent so rotations look 3-D
        perspective: 900,
      }}
    >
      <div
        style={{
          width:        420,
          height:       420,
          borderRadius: '50%',
          border:       `90px solid ${TORUS_COLOR}`,
          // A second, lighter inner ring via box-shadow
          boxShadow:    `0 0 60px 20px rgba(147,112,219,0.15), inset 0 0 40px rgba(147,112,219,0.1)`,
          transform:    `rotateX(68deg) rotateZ(${rotateZ}deg)`,
          willChange:   'transform',
        }}
      />
    </div>
  );
};


// ─── Sales Funnel SVG card ────────────────────────────────────────────────────
const SalesFunnelCard: React.FC = () => (
  <div
    style={{
      background:   CARD_BG,
      borderRadius: 20,
      padding:      '24px 28px',
      width:        280,
      boxShadow:    '0 8px 32px rgba(76,40,153,0.18)',
      backdropFilter: 'blur(12px)',
    }}
  >
    {/* Card header */}
    <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: PURPLE_DARK, letterSpacing: 1, textTransform: 'uppercase' }}>
      Sales Funnel
    </p>

    {/* Funnel SVG — each trapezoid is a funnel stage */}
    <svg width="100%" viewBox="0 0 240 160" style={{ marginTop: 12 }}>
      {/* Stage labels */}
      {[
        { label: 'Awareness', width: 240, x: 0,   y: 0,   h: 34, fill: '#7B52D3' },
        { label: 'Interest',  width: 190, x: 25,  y: 40,  h: 34, fill: '#9D77E8' },
        { label: 'Decision',  width: 130, x: 55,  y: 80,  h: 34, fill: '#B99CF0' },
        { label: 'Action',    width: 70,  x: 85,  y: 120, h: 34, fill: '#D4C3F8' },
      ].map(({ label, width, x, y, h, fill }) => (
        <g key={label}>
          <rect x={x} y={y} width={width} height={h} rx={6} fill={fill} />
          <text
            x={x + width / 2}
            y={y + h / 2 + 5}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill="#fff"
            fontFamily="Inter, sans-serif"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  </div>
);


// ─── Device Category card ─────────────────────────────────────────────────────
const DeviceCategoryCard: React.FC = () => {
  // Simple donut-chart approximation via SVG arcs
  const data = [
    { label: 'Desktop', pct: 58, color: PURPLE_DARK },
    { label: 'Mobile',  pct: 30, color: PURPLE_MID  },
    { label: 'Tablet',  pct: 12, color: PURPLE_LIGHT },
  ];

  // Build the stroke-dashoffset donut segments
  const r        = 44;
  const circ     = 2 * Math.PI * r; // circumference
  let cumulative = 0;

  return (
    <div
      style={{
        background:   CARD_BG,
        borderRadius: 20,
        padding:      '24px 28px',
        width:        260,
        boxShadow:    '0 8px 32px rgba(76,40,153,0.18)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: PURPLE_DARK, letterSpacing: 1, textTransform: 'uppercase' }}>
        Device Category
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
        {/* Donut chart */}
        <svg width={110} height={110} viewBox="-55 -55 110 110">
          {data.map(({ pct, color, label }) => {
            const dash   = (pct / 100) * circ;
            const offset = circ - cumulative * circ / 100;
            cumulative  += pct;
            return (
              <circle
                key={label}
                r={r}
                cx={0}
                cy={0}
                fill="none"
                stroke={color}
                strokeWidth={18}
                strokeDasharray={`${dash} ${circ - dash}`}
                strokeDashoffset={offset}
                strokeLinecap="butt"
                transform="rotate(-90)"
              />
            );
          })}
          {/* Centre label */}
          <text textAnchor="middle" y={5} fontSize={13} fontWeight={700} fill={PURPLE_DARK} fontFamily="Inter, sans-serif">
            All
          </text>
        </svg>

        {/* Legend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.map(({ label, pct, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
              <span style={{ fontSize: 12, color: '#333', fontFamily: 'Inter, sans-serif' }}>
                {label} <strong>{pct}%</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


// ─── Scene 1 (main export) ────────────────────────────────────────────────────
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── "Analytics" heading: drop from top ──────────────────────────────────
  const headingSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });
  // Maps spring 0→1 to translateY -150 → 0
  const headingY = interpolate(headingSpring, [0, 1], [-150, 0]);

  // ── Card A: pops in at frame 6 ──────────────────────────────────────────
  const cardASpring = useDelayedSpring(frame, 6, { damping: 10, stiffness: 160, mass: 1 });
  const cardAScale  = interpolate(cardASpring, [0, 1], [0, 1], { extrapolateRight: 'clamp' });

  // Card A floats on a gentle sine wave (applied after scale pop-in)
  const cardAFloat  = Math.sin(frame / 10) * 8; // ±8 px

  // ── Card B: pops in at frame 12 ─────────────────────────────────────────
  const cardBSpring = useDelayedSpring(frame, 12, { damping: 10, stiffness: 160, mass: 1 });
  const cardBScale  = interpolate(cardBSpring, [0, 1], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: LAVENDER_BG, fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>

      {/* ── Torus (behind everything) ──────────────────────────────────── */}
      <Torus frame={frame} />

      {/* ── "Analytics" heading ────────────────────────────────────────── */}
      <div
        style={{
          position:   'absolute',
          top:        '50%',
          left:       '50%',
          transform:  `translate(-50%, calc(-50% + ${headingY}px))`,
          textAlign:  'center',
          zIndex:     10,
        }}
      >
        <h1
          style={{
            margin:       0,
            fontSize:     128,
            fontWeight:   900,
            color:        PURPLE_DARK,
            letterSpacing: -4,
            lineHeight:   1,
            // Subtle text shadow to lift it off the background
            textShadow:   '0 4px 24px rgba(76,40,153,0.2)',
          }}
        >
          Analytics
        </h1>
      </div>

      {/* ── Card A : Sales Funnel (left-centre, floats) ────────────────── */}
      <div
        style={{
          position:   'absolute',
          left:       180,
          top:        '50%',
          transform:  `translateY(calc(-50% + ${cardAFloat}px)) scale(${cardAScale})`,
          transformOrigin: 'center center',
          zIndex:     20,
        }}
      >
        <SalesFunnelCard />
      </div>

      {/* ── Card B : Device Category (right-centre) ────────────────────── */}
      <div
        style={{
          position:   'absolute',
          right:      180,
          top:        '50%',
          transform:  `translateY(-50%) scale(${cardBScale})`,
          transformOrigin: 'center center',
          zIndex:     20,
        }}
      >
        <DeviceCategoryCard />
      </div>

    </AbsoluteFill>
  );
};
