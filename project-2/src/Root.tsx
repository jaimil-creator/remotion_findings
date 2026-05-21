// Root.tsx
// ---------------------------------------------------------------------------
// Entry point for the Remotion project.
// Registers the single "SaasPromo" composition with global config values.
// ---------------------------------------------------------------------------

import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';

// ─── Shared constants ───────────────────────────────────────────────────────
// Centralising these makes it trivial to tweak timing across the whole project.
export const VIDEO_FPS    = 30;
export const VIDEO_WIDTH  = 1920;
export const VIDEO_HEIGHT = 1080;

// Full storyboard runtime (0:25 → 750 frames).
// Only Scene 1 & 2 are implemented here; the rest render placeholder screens.
export const TOTAL_FRAMES = 750;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SaasPromo"
      component={MainVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
