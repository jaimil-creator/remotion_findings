import React from 'react';
import { Series } from 'remotion';

import { Scene1_Analytics } from './scenes/Scene1_Analytics';
import { Scene2_Pills } from './scenes/Scene2_Pills';
import { Scene3_Treasuries } from './scenes/Scene3_Treasuries';
import { Scene4_Profile } from './scenes/Scene4_Profile';
import { Scene5_Showcase } from './scenes/Scene5_Showcase';
import { Scene6_Placeholder } from './scenes/Scene6_Placeholder';
import { Scene7_Typography } from './scenes/Scene7_Typography';
import { Scene8_Globe } from './scenes/Scene8_Globe';

export const MainVideo: React.FC = () => {
  return (
    <Series>
      {/* ── Scene 1: Analytics (0:00 - 0:03) ────────────────────── 90 frames */}
      <Series.Sequence durationInFrames={90}>
        <Scene1_Analytics />
      </Series.Sequence>

      {/* ── Scene 2: Pill Grid (0:03 - 0:05) ────────────────────── 60 frames */}
      <Series.Sequence durationInFrames={60}>
        <Scene2_Pills />
      </Series.Sequence>

      {/* ── Scene 3: Treasuries (0:05 - 0:08) ───────────────────── 90 frames */}
      <Series.Sequence durationInFrames={90}>
        <Scene3_Treasuries />
      </Series.Sequence>

      {/* ── Scene 4: Profile & Orb (0:08 - 0:12) ──────────────────────── 120 frames */}
      <Series.Sequence durationInFrames={120}>
        <Scene4_Profile />
      </Series.Sequence>

      {/* ── Scene 5: Abstract & Showcase (0:12 - 0:17) ─────────────────────── 150 frames */}
      <Series.Sequence durationInFrames={150}>
        <Scene5_Showcase />
      </Series.Sequence>

      {/* ── Scene 6: Placeholder (0:13 - 0:15) ──────────────────── 60 frames */}
      <Series.Sequence durationInFrames={60}>
        <Scene6_Placeholder />
      </Series.Sequence>

      {/* ── Scene 7: Typography Cascade (0:19 - 0:25) ───────────────────── 180 frames */}
      <Series.Sequence durationInFrames={180}>
        <Scene7_Typography />
      </Series.Sequence>

      {/* ── Scene 8: Globe Stacks (0:25 - 0:29) ────────────────────────── 120 frames */}
      <Series.Sequence durationInFrames={120}>
        <Scene8_Globe />
      </Series.Sequence>
    </Series>
  );
};
