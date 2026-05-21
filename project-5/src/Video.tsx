import React from 'react';
import { Sequence, AbsoluteFill } from 'remotion';
import { Scene1_Preloader } from './Scene1_Preloader';
import { Scene2_Deploy } from './Scene2_Deploy';
import { Scene3_Status } from './Scene3_Status';
import { Scene4_Integrate } from './Scene4_Integrate';
import { Scene5_Push } from './Scene5_Push';
import { Scene6_Outro } from './Scene6_Outro';
import { COLORS } from './constants';

export const Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundWarm, fontFamily: 'DM Sans, sans-serif' }}>
      {/* Scene 1: 0s-3s (0 to 90 frames) */}
      <Sequence from={0} durationInFrames={90}>
        <Scene1_Preloader />
      </Sequence>

      {/* Scene 2: 2.5s-6s (75 to 180 frames) */}
      <Sequence from={75} durationInFrames={105}>
        <Scene2_Deploy />
      </Sequence>

      {/* Scene 3: 5.5s-9s (165 to 270 frames) */}
      <Sequence from={165} durationInFrames={105}>
        <Scene3_Status />
      </Sequence>

      {/* Scene 4: 8.5s-13s (255 to 390 frames) */}
      <Sequence from={255} durationInFrames={135}>
        <Scene4_Integrate />
      </Sequence>

      {/* Scene 5: 12.5s-16s (375 to 480 frames) */}
      <Sequence from={375} durationInFrames={105}>
        <Scene5_Push />
      </Sequence>

      {/* Scene 6: 15.5s-18s (465 to 540 frames) */}
      <Sequence from={465} durationInFrames={75}>
        <Scene6_Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
