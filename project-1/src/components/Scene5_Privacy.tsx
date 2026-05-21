import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { entrance, fadeIn, slideY, SPRING_SMOOTH, SPRING_SNAPPY } from "../utils/animations";

const TRUST_POINTS = [
  { icon: "🔐", text: "We cannot see your conversations — ever." },
  { icon: "🏗️", text: "Isolated VPS per customer. Your instance is yours." },
  { icon: "🚫", text: "No retained SSH access after provisioning." },
  { icon: "↔️", text: "Messages flow directly to your LLM providers." },
];

export const Scene5_Privacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = entrance(frame, fps, 0, SPRING_SMOOTH);
  const titleOpacity = fadeIn(frame, 0, 18);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "0 120px",
        gap: 120,
      }}
    >
      {/* Left side — text */}
      <div style={{ flex: 1 }}>
        <div
          style={{
            opacity: fadeIn(frame, 0, 18),
            transform: `translateY(${slideY(entrance(frame, fps, 0, SPRING_SMOOTH), 30)}px)`,
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "rgba(52, 211, 153, 0.9)",
            }}
          >
            Privacy-First
          </span>
        </div>

        <div
          style={{
            opacity: fadeIn(frame, 6, 20),
            transform: `translateY(${slideY(entrance(frame, fps, 6, SPRING_SMOOTH), 40)}px)`,
            marginBottom: 40,
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 58,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-2.5px",
              lineHeight: 1.1,
              display: "block",
            }}
          >
            Your Data.
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #34D399, #38BDF8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your Control.
            </span>
          </span>
        </div>

        {/* Trust points */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {TRUST_POINTS.map((point, i) => {
            const delay = 20 + i * 10;
            const sp = entrance(frame, fps, delay, SPRING_SNAPPY);
            const op = fadeIn(frame, delay, 15);

            return (
              <div
                key={i}
                style={{
                  opacity: op,
                  transform: `translateX(${slideY(sp, -30)}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  background: "rgba(52, 211, 153, 0.05)",
                  border: "1px solid rgba(52, 211, 153, 0.15)",
                  borderRadius: 14,
                  padding: "16px 24px",
                }}
              >
                <span style={{ fontSize: 28 }}>{point.icon}</span>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 20,
                    fontWeight: 500,
                    color: "#CBD5E1",
                    lineHeight: 1.4,
                  }}
                >
                  {point.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right side — shield visual */}
      <div
        style={{
          flex: 0.6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: fadeIn(frame, 10, 25),
          transform: `scale(${entrance(frame, fps, 10, SPRING_SMOOTH)})`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 320,
            height: 320,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Outer ring */}
          <div
            style={{
              position: "absolute",
              width: 320,
              height: 320,
              borderRadius: "50%",
              border: "1px solid rgba(52, 211, 153, 0.2)",
              boxShadow: "0 0 60px rgba(52, 211, 153, 0.1)",
            }}
          />
          {/* Middle ring */}
          <div
            style={{
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: "1px solid rgba(52, 211, 153, 0.3)",
            }}
          />
          {/* Inner core */}
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(52,211,153,0.25), rgba(52,211,153,0.05))",
              border: "1px solid rgba(52, 211, 153, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 56,
            }}
          >
            🛡️
          </div>
        </div>
      </div>
    </div>
  );
};
