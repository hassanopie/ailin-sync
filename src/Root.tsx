import React from "react";
import { Composition } from "remotion";
import { AilinTemplate, TimelineProps } from "./AilinTemplate";
import defaultTimeline from "./timeline.json";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AilinVideo"
      component={AilinTemplate}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultTimeline as TimelineProps}
      calculateMetadata={({ props }) => {
        const fps = props.fps || 30;
        const tFrames = props.transitionFrames ?? 6;
        const totalFrames =
          props.beats.reduce(
            (sum, b) => sum + Math.round(b.durationSec * fps),
            0
          ) -
          Math.max(0, props.beats.length - 1) * tFrames;

        return {
          durationInFrames: Math.max(1, totalFrames),
          fps,
        };
      }}
    />
  );
};
