import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
} from 'remotion';
import { COLORS } from './constants';

export const Scene3_Status: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance/Exit overrides (duration: 105)
  const entranceOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entranceScale = interpolate(frame, [0, 15], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [90, 105], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [90, 105], [1, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stagger animations
  const text1Spring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 11, stiffness: 120 },
  });
  const text2Spring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 11, stiffness: 120 },
  });
  const text3Spring = spring({
    frame: frame - 34,
    fps,
    config: { damping: 11, stiffness: 120 },
  });

  // Card bounce up
  const cardSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 13, stiffness: 90, mass: 1.1 },
  });
  const cardY = interpolate(cardSpring, [0, 1], [250, 0]);

  // Status indicators scale staggers
  const metric1Spring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 11, stiffness: 130 },
  });
  const metric2Spring = spring({
    frame: frame - 50,
    fps,
    config: { damping: 11, stiffness: 130 },
  });

  // Bouncing dot scale pulse
  const dotPulse = 1 + Math.sin(frame * 0.18) * 0.15;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundWarm }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 80,
          width: '100%',
          height: '100%',
          opacity: entranceOpacity * exitOpacity,
          transform: `scale(${entranceScale * exitScale})`,
          transformOrigin: 'center center',
          padding: '0 100px',
        }}
      >
        {/* Left column: Friendly kinetic typography */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 620 }}>
          <div
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              color: COLORS.primaryTextCharcoal,
              transform: `scale(${text1Spring}) translateX(${interpolate(text1Spring, [0, 1], [-20, 0])}px)`,
              opacity: text1Spring,
            }}
          >
            Your OpenClaw Agent.
          </div>
          <div
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              color: COLORS.accentPurple,
              transform: `scale(${text2Spring}) translateX(${interpolate(text2Spring, [0, 1], [-20, 0])}px)`,
              opacity: text2Spring,
            }}
          >
            Always Online.
          </div>
          <div
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              color: COLORS.accentGreen,
              transform: `scale(${text3Spring}) translateX(${interpolate(text3Spring, [0, 1], [-20, 0])}px)`,
              opacity: text3Spring,
            }}
          >
            Always Running.
          </div>
        </div>

        {/* Right column: Friendly status dashboard card */}
        <div
          style={{
            transform: `translateY(${cardY}px) scale(${cardSpring})`,
            opacity: cardSpring,
            width: 540,
            height: 380,
            backgroundColor: COLORS.cardWhite,
            borderRadius: 32,
            border: `2px solid ${COLORS.borderSoft}`,
            boxShadow: '0 24px 64px rgba(112, 112, 112, 0.07)',
            padding: 36,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Card Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: COLORS.accentPurple }} />
              <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.primaryTextCharcoal }}>openclaw-agent-01</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: 'rgba(34, 197, 94, 0.08)',
                padding: '6px 14px',
                borderRadius: 20,
                border: '1px solid rgba(34, 197, 94, 0.2)',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: COLORS.accentGreen,
                  transform: `scale(${dotPulse})`,
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.accentGreen, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Active
              </span>
            </div>
          </div>

          {/* Uptime and Connection Metrics info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 10 }}>
            {/* Metric Card 1 */}
            <div
              style={{
                transform: `scale(${metric1Spring})`,
                opacity: metric1Spring,
                backgroundColor: COLORS.backgroundCream,
                borderRadius: 20,
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.secondaryTextGray }}>Uptime Guarantee</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.accentPurple }}>99.99%</span>
            </div>

            {/* Metric Card 2 */}
            <div
              style={{
                transform: `scale(${metric2Spring})`,
                opacity: metric2Spring,
                backgroundColor: COLORS.backgroundCream,
                borderRadius: 20,
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.secondaryTextGray }}>Execution status</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: COLORS.accentGreen, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                RUNNING 24/7
              </span>
            </div>
          </div>

          {/* Footer simulation */}
          <div
            style={{
              borderTop: `1.5px solid ${COLORS.borderSoft}`,
              paddingTop: 16,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 13,
              color: COLORS.mutedText,
              fontWeight: 500,
            }}
          >
            <span>Region: us-east-1</span>
            <span>Latency: 14ms</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
