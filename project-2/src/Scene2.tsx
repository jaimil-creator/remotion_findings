// Scene2.tsx
// ---------------------------------------------------------------------------
// Scene 2 · Pill Button Grid  (0:01 – 0:03 → 60 frames, local frame 0–59)
//
// Technique
//   • A large pill grid is rendered inside an oversized container.
//   • The container is translated on X & Y axes with interpolate() to
//     simulate a slow "camera pan" across the grid.
//   • Pills whose *screen-space centre* falls within a configurable
//     highlight radius are promoted: dark bg, white text, arrow icon.
//   • The arrow icon translates slightly to the right using a sine wave
//     to give it life.
// ---------------------------------------------------------------------------

import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  AbsoluteFill,
} from 'remotion';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const LAVENDER_BG      = '#E8E0FF';
const PILL_DEFAULT_BG  = '#D4C3F8';   // light-purple resting state
const PILL_DEFAULT_TEXT = '#3B1F8C';
const PILL_ACTIVE_BG   = '#3B1F8C';   // dark-purple highlighted state
const PILL_ACTIVE_TEXT = '#FFFFFF';

// ─── Grid data ───────────────────────────────────────────────────────────────
// Each pill has a label; some have an arrow icon.
// The grid is 8 columns × 6 rows = 48 pills — large enough to pan across.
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
    { label: 'Dashboard', arrow: true }, { label: 'Analytics' },
    { label: 'Funnel',    arrow: true }, { label: 'Retention' },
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
const PILL_W    = 210;   // pill width  (px)
const PILL_H    = 62;    // pill height (px)
const GAP_X     = 24;    // horizontal gap between pills
const GAP_Y     = 20;    // vertical   gap between pills

// The total width & height of the pill grid
const COLS      = PILL_LABELS[0].length;   // 8
const ROWS      = PILL_LABELS.length;       // 6
const GRID_W    = COLS * (PILL_W + GAP_X) - GAP_X;
const GRID_H    = ROWS * (PILL_H + GAP_Y) - GAP_Y;

// Highlight zone: pills within this radius (px, screen-space) of the viewport
// centre are considered "active".
const HIGHLIGHT_RADIUS = 280;

// Arrow SVG component
const ArrowRight: React.FC<{ offset: number; active: boolean }> = ({ offset, active }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 24 24"
    fill="none"
    style={{ transform: `translateX(${offset}px)`, transition: 'none' }}
  >
    <path
      d="M5 12H19M13 6l6 6-6 6"
      stroke={active ? '#fff' : '#3B1F8C'}
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ─── Single Pill ─────────────────────────────────────────────────────────────
interface PillProps {
  label:   string;
  arrow?:  boolean;
  /**
   * Distance from the centre of the viewport (screen-space px).
   * Used to compute how "active" the pill is.
   */
  distFromCenter: number;
  frame: number;
}

const Pill: React.FC<PillProps> = ({ label, arrow, distFromCenter, frame }) => {
  // Pill becomes fully active when it is within HIGHLIGHT_RADIUS of centre
  const active = distFromCenter < HIGHLIGHT_RADIUS;

  // Arrow slides right by up to 6 px on a sine wave, only when active
  const arrowOffset = active ? Math.sin(frame / 6) * 5 : 0;

  return (
    <div
      style={{
        width:          PILL_W,
        height:         PILL_H,
        borderRadius:   PILL_H / 2,
        background:     active ? PILL_ACTIVE_BG : PILL_DEFAULT_BG,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        gap:            8,
        flexShrink:     0,
        // Smooth colour transition as it enters the highlight zone
        transition:     'background 0.15s ease, color 0.15s ease',
        // Subtle lift for active pills
        boxShadow:      active ? '0 6px 24px rgba(59,31,140,0.35)' : 'none',
        // Slight scale-up when active
        transform:      active ? 'scale(1.06)' : 'scale(1)',
      }}
    >
      <span
        style={{
          fontSize:   20,
          fontWeight: 700,
          color:      active ? PILL_ACTIVE_TEXT : PILL_DEFAULT_TEXT,
          fontFamily: 'Inter, sans-serif',
          letterSpacing: -0.3,
        }}
      >
        {label}
      </span>

      {/* Arrow icon — only rendered for pills that opted in */}
      {arrow && <ArrowRight offset={arrowOffset} active={active} />}
    </div>
  );
};

// ─── Scene 2 (main export) ────────────────────────────────────────────────────
export const Scene2: React.FC = () => {
  const frame               = useCurrentFrame();
  const { width, height }   = useVideoConfig();

  // ── Camera pan path ─────────────────────────────────────────────────────
  // The container starts shifted so the upper-left of the grid is visible,
  // then slowly pans toward the lower-right corner over 60 frames.
  //
  // We offset so the grid is centred in the viewport at frame 0, then pan.
  const startX = (width  - GRID_W) / 2;   // centre grid horizontally
  const startY = (height - GRID_H) / 2;   // centre grid vertically

  // Pan amount: move -240px on X and -80px on Y over the full scene
  const panX = interpolate(frame, [0, 59], [0, -240], { extrapolateRight: 'clamp' });
  const panY = interpolate(frame, [0, 59], [0, -80],  { extrapolateRight: 'clamp' });

  const containerX = startX + panX;
  const containerY = startY + panY;

  // Screen-space centre of the viewport
  const viewportCX = width  / 2;
  const viewportCY = height / 2;

  return (
    <AbsoluteFill style={{ background: LAVENDER_BG, overflow: 'hidden' }}>

      {/*
        ── Grid container ─────────────────────────────────────────────────
        Positioned absolutely so we can freely translate it to simulate
        the camera pan. All child pills are laid out inside here.
      */}
      <div
        style={{
          position:  'absolute',
          left:      containerX,
          top:       containerY,
          width:     GRID_W,
          display:   'flex',
          flexDirection: 'column',
          gap:       GAP_Y,
        }}
      >
        {PILL_LABELS.map((row, rowIdx) => (
          <div
            key={rowIdx}
            style={{ display: 'flex', flexDirection: 'row', gap: GAP_X }}
          >
            {row.map((pill, colIdx) => {
              // ── Compute screen-space centre of this pill ────────────────
              // Pill top-left in grid-local space:
              const pillLocalX = colIdx * (PILL_W + GAP_X);
              const pillLocalY = rowIdx * (PILL_H + GAP_Y);

              // Pill centre in screen space:
              const pillScreenCX = containerX + pillLocalX + PILL_W / 2;
              const pillScreenCY = containerY + pillLocalY + PILL_H / 2;

              // Euclidean distance from viewport centre
              const dx   = pillScreenCX - viewportCX;
              const dy   = pillScreenCY - viewportCY;
              const dist = Math.sqrt(dx * dx + dy * dy);

              return (
                <Pill
                  key={`${rowIdx}-${colIdx}`}
                  label={pill.label}
                  arrow={pill.arrow}
                  distFromCenter={dist}
                  frame={frame}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/*
        ── Vignette overlay ───────────────────────────────────────────────
        A radial gradient that darkens the edges, drawing the eye to the
        centre where the highlighted pills live. This sells the "camera"
        illusion without any actual camera API.
      */}
      <div
        style={{
          position:   'absolute',
          inset:      0,
          background: `radial-gradient(
            ellipse 55% 55% at 50% 50%,
            transparent 0%,
            rgba(232, 224, 255, 0.55) 70%,
            rgba(232, 224, 255, 0.92) 100%
          )`,
          pointerEvents: 'none',
        }}
      />

    </AbsoluteFill>
  );
};
