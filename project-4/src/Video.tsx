import React from "react";
import { Sequence, AbsoluteFill } from "remotion";
import { Preloader } from "./Preloader";
import { Scene2_Deploy } from "./Scene2_Deploy";
import { Scene3_Status } from "./Scene3_Status";
import { Scene4_Integrate } from "./Scene4_Integrate";
import { Scene5_Push } from "./Scene5_Push";
import { Scene6_Scale } from "./Scene6_Scale";
import { Scene7_Sandbox } from "./Scene7_Sandbox";
import { Scene8_Logs } from "./Scene8_Logs";
import { Scene9_Build } from "./Scene9_Build";
import { Scene10_Outro } from "./Scene10_Outro";
import { COLORS } from "./constants";

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Scene 1: Kinetic Preloader Intro */}
      <Sequence from={0} durationInFrames={135}>
        <Preloader />
      </Sequence>

      {/* Scene 2: Deploy AI Agents */}
      <Sequence from={120} durationInFrames={135}>
        <Scene2_Deploy />
      </Sequence>

      {/* Scene 3: Always Online */}
      <Sequence from={240} durationInFrames={135}>
        <Scene3_Status />
      </Sequence>

      {/* Scene 4: Stack Integrations */}
      <Sequence from={360} durationInFrames={135}>
        <Scene4_Integrate />
      </Sequence>

      {/* Scene 5: Zero Config Git Push */}
      <Sequence from={480} durationInFrames={135}>
        <Scene5_Push />
      </Sequence>

      {/* Scene 6: Multi-Instance Auto-Scaling */}
      <Sequence from={600} durationInFrames={135}>
        <Scene6_Scale />
      </Sequence>

      {/* Scene 7: Isolated Secure Sandbox */}
      <Sequence from={720} durationInFrames={135}>
        <Scene7_Sandbox />
      </Sequence>

      {/* Scene 8: Real-Time Observability Logs */}
      <Sequence from={840} durationInFrames={135}>
        <Scene8_Logs />
      </Sequence>

      {/* Scene 9: Split Card Comparison Transition */}
      <Sequence from={960} durationInFrames={135}>
        <Scene9_Build />
      </Sequence>

      {/* Scene 10: Dark Mode Outro Logo and CTA */}
      <Sequence from={1080} durationInFrames={270}>
        <Scene10_Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
