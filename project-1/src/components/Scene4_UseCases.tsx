import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { entrance, fadeIn, slideY, SPRING_SMOOTH, SPRING_SNAPPY } from "../utils/animations";

const USE_CASES = [
  { label: "Inbox & Calendar Automation", tag: "Productivity", color: "#60A5FA" },
  { label: "Bug Investigation & Dev Workflows", tag: "Engineering", color: "#A78BFA" },
  { label: "Competitor Scraping & Analysis", tag: "Growth", color: "#F472B6" },
  { label: "Landing Page Generation", tag: "Marketing", color: "#34D399" },
  { label: "Daily Life Assistant Tasks", tag: "Personal", color: "#FBBF24" },
  { label: "Web Research & Summarization", tag: "Research", color: "#38BDF8" },
];

export const Scene4_UseCases: React.FC = () => {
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
        padding: "40px 120px",
      }}
    >
      {/* Section label */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${slideY(titleSpring, 30)}px)`,
          marginBottom: 16,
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
          }}
        >
          Use Cases
        </span>
      </div>

      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${slideY(titleSpring, 30)}px)`,
          marginBottom: 64,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 58,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-2px",
            lineHeight: 1.1,
            display: "block",
          }}
        >
          One Agent.{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #60A5FA, #C084FC)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Endless Jobs.
          </span>
        </span>
      </div>

      {/* Use case pills — staggered */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 18,
          justifyContent: "center",
          maxWidth: 1400,
        }}
      >
        {USE_CASES.map((uc, i) => {
          const delay = 18 + i * 10;
          const sp = entrance(frame, fps, delay, SPRING_SNAPPY);
          const op = fadeIn(frame, delay, 15);

          const scale = interpolate(sp, [0, 1], [0.7, 1]);

          return (
            <div
              key={i}
              style={{
                opacity: op,
                transform: `scale(${scale})`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 100,
                padding: "18px 32px",
                backdropFilter: "blur(8px)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: uc.color,
                  background: `${uc.color}22`,
                  borderRadius: 100,
                  padding: "4px 12px",
                }}
              >
                {uc.tag}
              </span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "#E2E8F0",
                  letterSpacing: "-0.3px",
                }}
              >
                {uc.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
