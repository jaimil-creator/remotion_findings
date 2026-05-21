import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';

export const VIDEO_FPS    = 30;
export const VIDEO_WIDTH  = 1920;
export const VIDEO_HEIGHT = 1080;
export const TOTAL_FRAMES = 870; // ~29 seconds

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Project3"
      component={MainVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
