import React from "react";
import { Composition, registerRoot } from "remotion";
import { AmpereVideo } from "./AmpereVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AmpereVideo"
        component={AmpereVideo}
        durationInFrames={630}   // 21 seconds
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};

registerRoot(RemotionRoot);
