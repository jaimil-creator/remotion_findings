import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill, Sequence } from 'remotion';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const BG_PURPLE      = '#E8E0FF';
const TEXT_BLUE      = '#1E0A4C';
const BG_PINK        = '#FFCCE0';
const TEXT_PINK      = '#FF3385';

// ─── Cascade Text Component ──────────────────────────────────────────────────
const CascadeText: React.FC<{ text: string, frame: number, fps: number }> = ({ text, frame, fps }) => {
  const scaleSpring = spring({ frame, fps, config: { damping: 10, stiffness: 200 } });
  const scale = interpolate(scaleSpring, [0, 1], [0.8, 1]);
  
  return (
    <AbsoluteFill style={{ backgroundColor: BG_PURPLE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{
        fontSize: 100, fontWeight: 700, color: TEXT_BLUE, margin: 0, fontFamily: 'Inter, sans-serif',
        transform: `scale(${scale})`, letterSpacing: -2
      }}>
        {text}
      </h1>
    </AbsoluteFill>
  );
};

// ─── Final Word Component ─────────────────────────────────────────────────────
const FinalWord: React.FC<{ text: string, frame: number, fps: number }> = ({ text, frame, fps }) => {
  const scaleSpring = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const scale = interpolate(scaleSpring, [0, 1], [2, 1]); // slams in

  return (
    <AbsoluteFill style={{ backgroundColor: BG_PINK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{
        fontSize: 320, fontWeight: 700, color: TEXT_PINK, margin: 0, fontFamily: 'serif',
        transform: `scale(${scale})`, letterSpacing: -5
      }}>
        {text}
      </h1>
    </AbsoluteFill>
  );
};

// ─── Scene 7 (main export) ────────────────────────────────────────────────────
export const Scene7_Typography: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      
      {/* 0 - 30: "We" */}
      {frame < 30 && (
         <CascadeText text="We" frame={frame} fps={fps} />
      )}

      {/* 30 - 60: "We craft your" */}
      {frame >= 30 && frame < 60 && (
         <CascadeText text="We craft your" frame={frame - 30} fps={fps} />
      )}

      {/* 60 - 90: "We craft your Animation" */}
      {frame >= 60 && frame < 90 && (
         <CascadeText text="We craft your Animation" frame={frame - 60} fps={fps} />
      )}

      {/* 90 - 120: "We craft your Social Media" */}
      {frame >= 90 && frame < 120 && (
         <CascadeText text="We craft your Social Media" frame={frame - 90} fps={fps} />
      )}

      {/* 120 - 180: "Great" */}
      {frame >= 120 && (
         <FinalWord text="Great" frame={frame - 120} fps={fps} />
      )}

    </AbsoluteFill>
  );
};
