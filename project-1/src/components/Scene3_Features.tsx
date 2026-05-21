import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { entrance, fadeIn, slideY, SPRING_SNAPPY, SPRING_SMOOTH } from "../utils/animations";
import { interpolate } from "remotion";

const FEATURES = [
  {
    icon: "⚡",
    title: "Smart Model Routing",
    desc: "Automatically selects the best LLM for every task — speed, cost, accuracy balanced.",
    color: "#FBBF24",
    glow: "rgba(251,191,36,0.25)",
  },
  {
    icon: "🧠",
    title: "Super Memory",
    desc: "Persistent, searchable memory across all sessions. Your agent always remembers.",
    color: "#60A5FA",
    glow: "rgba(96,165,250,0.25)",
  },
  {
    icon: "🕶️",
    title: "Stealth Browser",
    desc: "A headless browser that bypasses detection — scraping and automation at scale.",
    color: "#A78BFA",
    glow: "rgba(167,139,250,0.25)",
  },
  {
    icon: "🔍",
    title: "Unlimited Web Search",
    desc: "Real-time search access baked in. No API keys, no limits, no extra cost.",
    color: "#34D399",
    glow: "rgba(52,211,153,0.25)",
  },
  {
    icon: "🧩",
    title: "Modular Skills",
    desc: "Extend your agent with plug-and-play skills from the Ampere Marketplace.",
    color: "#F472B6",
    glow: "rgba(244,114,182,0.25)",
  },
  {
    icon: "🔒",
    title: "Privacy-First Security",
    desc: "Isolated VPS per customer. We never see your data or retain SSH access.",
    color: "#38BDF8",
    glow: "rgba(56,189,248,0.25)",
  },
];

export const Scene3_Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = entrance(frame, fps, 0, SPRING_SMOOTH);
  const titleOpacity = fadeIn(frame, 0, 18);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "40px 100px",
      }}
    >
      {/* Section title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${slideY(titleSpring, 30)}px)`,
          marginBottom: 50,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "rgba(99, 102, 241, 0.9)",
            display: "block",
            marginBottom: 12,
          }}
        >
          Everything You Need
        </span>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 52,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-2px",
            display: "block",
          }}
        >
          Built-in. Out of the Box.
        </span>
      </div>

      {/* Feature grid — 3 × 2 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
          width: "100%",
          maxWidth: 1500,
        }}
      >
        {FEATURES.map((feature, i) => {
          const delay = 14 + i * 8;
          const sp = entrance(frame, fps, delay, SPRING_SNAPPY);
          const op = fadeIn(frame, delay, 16);

          return (
            <div
              key={i}
              style={{
                opacity: op,
                transform: `translateY(${slideY(sp, 50)}px)`,
                background: "rgba(255,255,255,0.035)",
                border: `1px solid rgba(255,255,255,0.08)`,
                borderRadius: 20,
                padding: "32px 30px",
                backdropFilter: "blur(12px)",
                boxShadow: `0 0 40px ${feature.glow}`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Corner accent */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 60,
                  height: 60,
                  background: `radial-gradient(circle at top left, ${feature.glow}, transparent 70%)`,
                  borderRadius: "20px 0 0 0",
                }}
              />

              <div style={{ fontSize: 38, marginBottom: 16 }}>{feature.icon}</div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 21,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  marginBottom: 10,
                  letterSpacing: "-0.5px",
                }}
              >
                {feature.title}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 16,
                  fontWeight: 400,
                  color: "rgba(148, 163, 184, 0.85)",
                  lineHeight: 1.6,
                }}
              >
                {feature.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
