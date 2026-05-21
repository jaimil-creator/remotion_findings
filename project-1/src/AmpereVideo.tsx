import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Scene1_Intro } from "./components/Scene1_Intro";
import { Scene2_Hero } from "./components/Scene2_Hero";
import { Scene3_Features } from "./components/Scene3_Features";
import { Scene4_UseCases } from "./components/Scene4_UseCases";
import { Scene5_Privacy } from "./components/Scene5_Privacy";
import { Scene6_CTA } from "./components/Scene6_CTA";

// Scene timing (at 30fps)
// Scene 1 Intro:     0   → 90   (3s)
// Scene 2 Hero:      90  → 195  (3.5s)
// Scene 3 Features:  195 → 330  (4.5s)
// Scene 4 Use Cases: 330 → 435  (3.5s)
// Scene 5 Privacy:   435 → 525  (3s)
// Scene 6 CTA:       525 → 630  (3.5s)
// Total: 630 frames = 21 seconds

export const AmpereVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
      `}</style>

      {/* Persistent animated background */}
      <AnimatedBackground />

      {/* Scene 1 — Intro / Wordmark */}
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill>
          <Scene1_Intro />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 2 — Hero claim */}
      <Sequence from={90} durationInFrames={105}>
        <AbsoluteFill>
          <Scene2_Hero />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 3 — Features grid */}
      <Sequence from={195} durationInFrames={135}>
        <AbsoluteFill>
          <Scene3_Features />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 4 — Use cases */}
      <Sequence from={330} durationInFrames={105}>
        <AbsoluteFill>
          <Scene4_UseCases />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 5 — Privacy / trust */}
      <Sequence from={435} durationInFrames={90}>
        <AbsoluteFill>
          <Scene5_Privacy />
        </AbsoluteFill>
      </Sequence>

      {/* Scene 6 — CTA */}
      <Sequence from={525} durationInFrames={105}>
        <AbsoluteFill>
          <Scene6_CTA />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
