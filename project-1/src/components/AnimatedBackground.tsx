import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const AnimatedBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slowly drifting orbs to create depth
  const orb1X = interpolate(frame, [0, 540], [0, -80]);
  const orb1Y = interpolate(frame, [0, 540], [0, 60]);
  const orb2X = interpolate(frame, [0, 540], [0, 100]);
  const orb2Y = interpolate(frame, [0, 540], [0, -50]);
  const orb3X = interpolate(frame, [0, 540], [0, -40]);
  const orb3Y = interpolate(frame, [0, 540], [0, -80]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#07080F",
        overflow: "hidden",
      }}
    >
      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(56, 97, 251, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(56, 97, 251, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient orb 1 — blue */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, transparent 70%)",
          top: -100,
          left: -100,
          transform: `translate(${orb1X}px, ${orb1Y}px)`,
          filter: "blur(40px)",
        }}
      />

      {/* Ambient orb 2 — purple */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
          bottom: -200,
          right: -200,
          transform: `translate(${orb2X}px, ${orb2Y}px)`,
          filter: "blur(60px)",
        }}
      />

      {/* Ambient orb 3 — cyan accent */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.10) 0%, transparent 70%)",
          top: "40%",
          left: "40%",
          transform: `translate(${orb3X}px, ${orb3Y}px)`,
          filter: "blur(50px)",
        }}
      />

      {/* Subtle vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
};
