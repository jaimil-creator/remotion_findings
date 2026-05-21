import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { entrance, fadeIn, slideY, SPRING_SMOOTH, SPRING_SNAPPY } from "../utils/animations";

export const Scene6_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Pulsing glow on the button
  const glowIntensity = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1],
    [20, 50]
  );

  const titleSpring = entrance(frame, fps, 0, SPRING_SMOOTH);
  const titleOpacity = fadeIn(frame, 0, 20);

  const subtitleSpring = entrance(frame, fps, 16, SPRING_SMOOTH);
  const subtitleOpacity = fadeIn(frame, 16, 20);

  const btnSpring = entrance(frame, fps, 30, SPRING_SNAPPY);
  const btnOpacity = fadeIn(frame, 30, 18);

  const urlSpring = entrance(frame, fps, 44, SPRING_SMOOTH);
  const urlOpacity = fadeIn(frame, 44, 18);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        textAlign: "center",
        padding: "0 120px",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${slideY(titleSpring, 30)}px)`,
          marginBottom: 20,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "5px",
            textTransform: "uppercase",
            color: "rgba(99, 102, 241, 0.9)",
          }}
        >
          Get Started Today
        </span>
      </div>

      {/* Main CTA headline */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${slideY(titleSpring, 50)}px)`,
          marginBottom: 24,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 88,
            fontWeight: 900,
            letterSpacing: "-4px",
            lineHeight: 1,
            display: "block",
            background: "linear-gradient(135deg, #FFFFFF 0%, #93C5FD 40%, #C084FC 80%, #F9A8D4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Your AI Agent.
          <br />
          Live in 60 Seconds.
        </span>
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          transform: `translateY(${slideY(subtitleSpring, 25)}px)`,
          marginBottom: 52,
        }}
      >
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 24,
            fontWeight: 400,
            color: "rgba(148, 163, 184, 0.85)",
            lineHeight: 1.6,
            maxWidth: 700,
            margin: 0,
          }}
        >
          Join creators, founders, and teams who already run
          <br />
          OpenClaw agents — without touching a single server.
        </p>
      </div>

      {/* CTA Button */}
      <div
        style={{
          opacity: btnOpacity,
          transform: `scale(${interpolate(btnSpring, [0, 1], [0.8, 1])})`,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
            borderRadius: 100,
            padding: "22px 64px",
            boxShadow: `0 0 ${glowIntensity}px rgba(99, 102, 241, 0.6), 0 0 80px rgba(139, 92, 246, 0.3)`,
            cursor: "pointer",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 26,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "-0.5px",
            }}
          >
            Deploy Free — ampere.sh
          </span>
        </div>
      </div>

      {/* URL & tagline */}
      <div
        style={{
          opacity: urlOpacity,
          transform: `translateY(${slideY(urlSpring, 20)}px)`,
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div style={{ width: 60, height: 1, background: "rgba(99,102,241,0.4)" }} />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 400,
            color: "rgba(100, 116, 139, 0.9)",
            letterSpacing: "2px",
          }}
        >
          No servers · No maintenance · No limits
        </span>
        <div style={{ width: 60, height: 1, background: "rgba(99,102,241,0.4)" }} />
      </div>
    </div>
  );
};
