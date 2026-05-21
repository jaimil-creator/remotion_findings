// MainVideo.tsx
// ---------------------------------------------------------------------------
// Top-level sequence controller. Uses <Series> so each child Scene simply
// declares its own duration — no manual "from" offsets required.
//
// Scene timing map (all in frames @ 30 fps):
//   Scene 1  →   0 –  30   ( 0:00 – 0:01 )   30 frames
//   Scene 2  →  30 –  90   ( 0:01 – 0:03 )   60 frames
//   Scene 3  →  90 – 210   ( 0:03 – 0:07 )  120 frames  [placeholder]
//   Scene 4  → 480 – 570   ( 0:16 – 0:19 )   90 frames  [placeholder]
//   Scene 5  → 570 – 630   ( 0:19 – 0:21 )   60 frames  [placeholder]
//   Gap fill → 210 – 480   (inner gap)       270 frames  [placeholder]
//   Scene 6  → 660 – 750   ( 0:22 – 0:25 )   90 frames  [placeholder]
// ---------------------------------------------------------------------------

import React from 'react';
import { Series } from 'remotion';
import { Scene1 } from './Scene1';
import { Scene2 } from './Scene2';
import { PlaceholderScene } from './PlaceholderScene';

export const MainVideo: React.FC = () => {
  return (
    <Series>

      {/* ── Scene 1 : Analytics Intro ──────────────────────────── 30 frames */}
      <Series.Sequence durationInFrames={30}>
        <Scene1 />
      </Series.Sequence>

      {/* ── Scene 2 : Pill Button Grid ─────────────────────────── 60 frames */}
      <Series.Sequence durationInFrames={60}>
        <Scene2 />
      </Series.Sequence>

      {/* ── Scene 3 : ID Card & UI Elements ──────────────────── 120 frames */}
      <Series.Sequence durationInFrames={120}>
        <PlaceholderScene label="Scene 3 · ID Card & UI Elements" bg="#4B0082" />
      </Series.Sequence>

      {/* ── Gap (0:07 – 0:16) ─────────────────────────────────── 270 frames */}
      <Series.Sequence durationInFrames={270}>
        <PlaceholderScene label="Gap / Unspecified Scenes" bg="#2d1b69" />
      </Series.Sequence>

      {/* ── Scene 4 : Kinetic Typography ──────────────────────── 90 frames */}
      <Series.Sequence durationInFrames={90}>
        <PlaceholderScene label="Scene 4 · We craft your…" bg="#DDD6F3" />
      </Series.Sequence>

      {/* ── Scene 5 : Good → Great ────────────────────────────── 60 frames */}
      <Series.Sequence durationInFrames={60}>
        <PlaceholderScene label="Scene 5 · From Good to Great" bg="#FF69B4" />
      </Series.Sequence>

      {/* ── Gap (0:21 – 0:22) ──────────────────────────────────── 30 frames */}
      <Series.Sequence durationInFrames={30}>
        <PlaceholderScene label="Gap" bg="#2d1b69" />
      </Series.Sequence>

      {/* ── Scene 6 : Globe & Reviews ──────────────────────────── 90 frames */}
      <Series.Sequence durationInFrames={90}>
        <PlaceholderScene label="Scene 6 · Globe & Reviews" bg="#1a0533" />
      </Series.Sequence>

    </Series>
  );
};
