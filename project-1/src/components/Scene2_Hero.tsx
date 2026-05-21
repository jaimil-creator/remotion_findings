import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { entrance, fadeIn, slideY, SPRING_SMOOTH, SPRING_SNAPPY } from "../utils/animations";

export const Scene2_Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Spring = entrance(frame, fps, 5, SPRING_SMOOTH);
  const line1Opacity = fadeIn(frame, 5, 20);

  const line2Spring = entrance(frame, fps, 20, SPRING_SMOOTH);
  const line2Opacity = fadeIn(frame, 20, 20);

  const badgeSpring = entrance(frame, fps, 38, SPRING_SNAPPY);
  const badgeOpacity = fadeIn(frame, 38, 18);

  const subSpring = entrance(frame, fps, 50, SPRING_SMOOTH);
  const subOpacity = fadeIn(frame, 50, 20);

  // Timer countdown animation
  const timerProgress = interpolate(frame, [55, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const timerSeconds = Math.round(interpolate(timerProgress, [0, 1], [60, 0]));

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "0 120px",
        textAlign: "center",
      }}
    >
      {/* Main headline - line 1 */}
      <div
        style={{
          opacity: line1Opacity,
          transform: `translateY(${slideY(line1Spring, 60)}px)`,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 86,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-3px",
            lineHeight: 1.05,
            display: "block",
          }}
        >
          Deploy OpenClaw Agents
        </span>
      </div>

      {/* Main headline - line 2 with gradient */}
      <div
        style={{
          opacity: line2Opacity,
          transform: `translateY(${slideY(line2Spring, 60)}px)`,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 86,
            fontWeight: 800,
            letterSpacing: "-3px",
            lineHeight: 1.05,
            display: "block",
            background: "linear-gradient(90deg, #60A5FA 0%, #818CF8 50%, #C084FC 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          in 60 Seconds.
        </span>
      </div>

      {/* Animated countdown badge */}
      <div
        style={{
          opacity: badgeOpacity,
          transform: `scale(${interpolate(badgeSpring, [0, 1], [0.5, 1])})`,
          marginTop: 40,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))",
            border: "1px solid rgba(99,102,241,0.5)",
            borderRadius: 50,
            padding: "12px 32px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Pulsing green dot */}
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#34D399",
              boxShadow: `0 0 ${8 + Math.sin(frame * 0.2) * 4}px #34D399`,
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: "#E2E8F0",
              letterSpacing: "1px",
            }}
          >
            Free Forever — No Credit Card
          </span>
        </div>
      </div>

      {/* Sub-copy */}
      <div
        style={{
          opacity: subOpacity,
          transform: `translateY(${slideY(subSpring, 25)}px)`,
          marginTop: 32,
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 24,
            fontWeight: 400,
            color: "rgba(148, 163, 184, 0.85)",
            letterSpacing: "0.3px",
            lineHeight: 1.6,
            maxWidth: 760,
            margin: 0,
          }}
        >
          No servers. No setup. No maintenance.
          <br />
          Just powerful AI agents — live in under a minute.
        </p>
      </div>
    </div>
  );
};
