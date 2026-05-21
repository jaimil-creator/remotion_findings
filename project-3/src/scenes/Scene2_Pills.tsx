import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, AbsoluteFill } from 'remotion';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const LAVENDER_BG      = '#E8E0FF';
const PILL_DEFAULT_BG  = '#C4B0FF';   // light-purple resting state
const PILL_DEFAULT_TEXT = '#1E0A4C';
const PILL_ACTIVE_BG   = '#1E0A4C';   // dark-purple highlighted state
const PILL_ACTIVE_TEXT = '#FFFFFF';

// ─── Grid data ───────────────────────────────────────────────────────────────
const PILL_LABELS: { label: string; arrow?: boolean }[][] = [
  [
    { label: 'Animation', arrow: true }, { label: 'Design' },
    { label: 'SaaS',      arrow: true }, { label: 'Visual' },
    { label: 'Motion' },                 { label: 'Product', arrow: true },
    { label: 'UI/UX' },                  { label: 'Web', arrow: true },
  ],
  [
    { label: 'Illustration' }, { label: 'Brand',    arrow: true },
    { label: 'Strategy' },     { label: 'Startup',  arrow: true },
    { label: 'Scale' },        { label: 'Growth',   arrow: true },
    { label: 'Revenue' },      { label: 'Metrics',  arrow: true },
  ],
  [
    { label: 'Animaio', arrow: true },   { label: 'Analytics' },
    { label: 'Creative',    arrow: true }, { label: 'Retention' },
    { label: 'Convert' },                { label: 'Launch',   arrow: true },
    { label: 'Ship' },                   { label: 'Iterate',  arrow: true },
  ],
  [
    { label: 'Team',    arrow: true }, { label: 'Collab' },
    { label: 'Async' },               { label: 'Docs',   arrow: true },
    { label: 'Notes' },               { label: 'Tables', arrow: true },
    { label: 'Boards' },              { label: 'Sprints', arrow: true },
  ],
  [
    { label: 'Persona' }, { label: 'Journey',  arrow: true },
    { label: 'Insight' }, { label: 'Research', arrow: true },
    { label: 'Survey' },  { label: 'Feedback', arrow: true },
    { label: 'NPS' },     { label: 'CSAT',     arrow: true },
  ],
  [
    { label: 'Deploy' },              { label: 'CI/CD',   arrow: true },
    { label: 'Monitor' },             { label: 'Observe', arrow: true },
    { label: 'Alert' },               { label: 'Debug',   arrow: true },
    { label: 'Logs' },                { label: 'Traces',  arrow: true },
  ],
];

// ─── Layout constants ────────────────────────────────────────────────────────
const PILL_W    = 210;
const PILL_H    = 62;
const GAP_X     = 24;
const GAP_Y     = 20;

const COLS      = PILL_LABELS[0].length;
const ROWS      = PILL_LABELS.length;
const GRID_W    = COLS * (PILL_W + GAP_X) - GAP_X;
const GRID_H    = ROWS * (PILL_H + GAP_Y) - GAP_Y;

const HIGHLIGHT_RADIUS = 280;

const ArrowRight: React.FC<{ offset: number; active: boolean }> = ({ offset, active }) => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={{ transform: `translateX(${offset}px)`, transition: 'none' }}>
    <path d="M5 12H19M13 6l6 6-6 6" stroke={active ? '#fff' : '#1E0A4C'} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface PillProps {
  label:   string;
  arrow?:  boolean;
  distFromCenter: number;
  frame: number;
}

const Pill: React.FC<PillProps> = ({ label, arrow, distFromCenter, frame }) => {
  const active = distFromCenter < HIGHLIGHT_RADIUS;
  const arrowOffset = active ? Math.sin(frame / 6) * 5 : 0;

  return (
    <div style={{
      width: PILL_W, height: PILL_H, borderRadius: PILL_H / 2,
      background: active ? PILL_ACTIVE_BG : PILL_DEFAULT_BG,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexShrink: 0,
      transition: 'background 0.15s ease, color 0.15s ease',
      boxShadow: active ? '0 6px 24px rgba(30,10,76,0.35)' : 'none',
      transform: active ? 'scale(1.06)' : 'scale(1)',
    }}>
      <span style={{ fontSize: 20, fontWeight: 700, color: active ? PILL_ACTIVE_TEXT : PILL_DEFAULT_TEXT, fontFamily: 'Inter, sans-serif', letterSpacing: -0.3 }}>
        {label}
      </span>
      {arrow && <ArrowRight offset={arrowOffset} active={active} />}
    </div>
  );
};

export const Scene2_Pills: React.FC = () => {
  const frame               = useCurrentFrame();
  const { width, height }   = useVideoConfig();

  const startX = (width  - GRID_W) / 2;
  const startY = (height - GRID_H) / 2;

  const panX = interpolate(frame, [0, 59], [0, -240], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, 59], [0, -80],  { extrapolateRight: 'clamp' });

  const containerX = startX + panX;
  const containerY = startY + panY;

  const viewportCX = width  / 2;
  const viewportCY = height / 2;

  return (
    <AbsoluteFill style={{ background: LAVENDER_BG, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: containerX, top: containerY, width: GRID_W, display: 'flex', flexDirection: 'column', gap: GAP_Y }}>
        {PILL_LABELS.map((row, rowIdx) => (
          <div key={rowIdx} style={{ display: 'flex', flexDirection: 'row', gap: GAP_X }}>
            {row.map((pill, colIdx) => {
              const pillLocalX = colIdx * (PILL_W + GAP_X);
              const pillLocalY = rowIdx * (PILL_H + GAP_Y);
              const pillScreenCX = containerX + pillLocalX + PILL_W / 2;
              const pillScreenCY = containerY + pillLocalY + PILL_H / 2;
              const dx   = pillScreenCX - viewportCX;
              const dy   = pillScreenCY - viewportCY;
              const dist = Math.sqrt(dx * dx + dy * dy);

              return <Pill key={`${rowIdx}-${colIdx}`} label={pill.label} arrow={pill.arrow} distFromCenter={dist} frame={frame} />;
            })}
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 55% 55% at 50% 50%, transparent 0%, rgba(232, 224, 255, 0.55) 70%, rgba(232, 224, 255, 0.92) 100%)`, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
