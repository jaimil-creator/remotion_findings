import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { entrance, fadeIn, slideY, SPRING_SNAPPY, SPRING_SMOOTH } from "../utils/animations";

export const Scene1_Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = entrance(frame, fps, 5, SPRING_SMOOTH);
  const logoOpacity = fadeIn(frame, 5, 18);
  const taglineSpring = entrance(frame, fps, 22, SPRING_SNAPPY);
  const taglineOpacity = fadeIn(frame, 22, 18);
  const dotOpacity = fadeIn(frame, 38, 14);
  const dotSpring = entrance(frame, fps, 38, SPRING_SNAPPY);

  // Glow pulse on the logo
  const glowPulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 1.2),
    [-1, 1],
    [0.6, 1.0]
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: 0,
      }}
    >
      {/* Bolt icon above wordmark */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `translateY(${slideY(logoSpring, -30)}px) scale(${interpolate(logoSpring, [0, 1], [0.7, 1])})`,
          marginBottom: 24,
        }}
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <polygon
            points="40,4 16,42 34,42 32,68 56,30 38,30"
            fill="url(#bolt-grad)"
            filter="url(#glow)"
          />
          <defs>
            <linearGradient id="bolt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      {/* Wordmark */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `translateY(${slideY(logoSpring, 50)}px)`,
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            fontSize: 110,
            fontWeight: 800,
            letterSpacing: "-4px",
            background: `linear-gradient(135deg, #FFFFFF 0%, #93C5FD 50%, #A78BFA 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: `drop-shadow(0 0 ${30 * glowPulse}px rgba(99, 102, 241, 0.5))`,
            lineHeight: 1,
          }}
        >
          Ampere
        </span>
        <span
          style={{
            fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
            fontSize: 110,
            fontWeight: 300,
            letterSpacing: "-4px",
            color: "rgba(148, 163, 184, 0.8)",
            lineHeight: 1,
          }}
        >
          .sh
        </span>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${slideY(taglineSpring, 30)}px)`,
          marginTop: 28,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div style={{ width: 40, height: 1, background: "rgba(99,102,241,0.5)" }} />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 22,
            fontWeight: 400,
            color: "rgba(148, 163, 184, 0.9)",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          Managed AI Agent Hosting
        </span>
        <div style={{ width: 40, height: 1, background: "rgba(99,102,241,0.5)" }} />
      </div>
    </div>
  );
};
