import React, { useMemo } from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
} from 'remotion';
import { COLORS } from './constants';

const WarningIcon: React.FC<{ size?: number; color?: string }> = ({ size = 64, color = COLORS.accentYellow }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const TerminalPanel: React.FC<{ frame: number }> = ({ frame }) => {
  const driftY = Math.sin(frame * 0.03) * 12;
  const driftX = Math.cos(frame * 0.02) * 8;

  return (
    <div
      style={{
        position: 'absolute',
        width: 360,
        height: 220,
        backgroundColor: COLORS.cardWhite,
        borderRadius: 24,
        padding: 24,
        boxShadow: '0 16px 40px rgba(112, 112, 112, 0.06)',
        border: `2px solid ${COLORS.borderSoft}`,
        left: 120,
        top: 200 + driftY,
        transform: `translateX(${driftX}px) rotate(-4deg)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: 14,
        color: COLORS.secondaryTextGray,
        zIndex: 5,
        opacity: 0.15,
        filter: 'blur(0.5px)',
      }}
    >
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: COLORS.accentYellow }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: COLORS.accentPeach }} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: COLORS.accentSoftPink }} />
      </div>
      <div style={{ fontWeight: 'bold', color: COLORS.primaryTextCharcoal }}>$ deploy_prod.sh</div>
      <div style={{ color: COLORS.accentPeach, marginTop: 8 }}>[WARNING] Connection timeout...</div>
      <div style={{ marginTop: 6 }}>[RETRY] Attempt 3 of 5</div>
      <div style={{ color: COLORS.mutedText, marginTop: 12 }}>Connecting via SSH...</div>
    </div>
  );
};

const ConfigCard: React.FC<{ frame: number }> = ({ frame }) => {
  const driftY = Math.cos(frame * 0.025) * 10;
  const driftX = Math.sin(frame * 0.035) * 12;

  return (
    <div
      style={{
        position: 'absolute',
        width: 320,
        height: 200,
        backgroundColor: COLORS.cardWhite,
        borderRadius: 24,
        padding: 24,
        boxShadow: '0 16px 36px rgba(112, 112, 112, 0.05)',
        border: `2px solid ${COLORS.borderSoft}`,
        right: 140,
        top: 480 + driftY,
        transform: `translateX(${driftX}px) rotate(6deg)`,
        fontFamily: 'Inter, sans-serif',
        zIndex: 4,
        opacity: 0.18,
        filter: 'blur(0.5px)',
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.accentPurple, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>
        deploy-config.yaml
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: COLORS.secondaryTextGray, fontFamily: 'monospace' }}>
        <div>port: 8080</div>
        <div>replicas: 3</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: COLORS.accentPeach, marginTop: 10, fontWeight: 'bold' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: COLORS.accentYellow }} />
          Configuration Error
        </div>
      </div>
    </div>
  );
};

export const Scene1_Preloader: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = ["Still", "setting", "up", "servers…", "manually?"];

  // Timing: Exit starts at frame 75, finishes at frame 90
  const exitOpacity = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [75, 90], [1, 0.94], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundWarm, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: exitOpacity,
          transform: `scale(${exitScale})`,
          transformOrigin: 'center center',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Background drifting items */}
        <TerminalPanel frame={frame} />
        <ConfigCard frame={frame} />

        {/* Warning Icon drifting top right */}
        <div
          style={{
            position: 'absolute',
            right: 280,
            top: 180,
            transform: `rotate(${Math.sin(frame * 0.02) * 12}deg)`,
            opacity: 0.12,
            zIndex: 2,
          }}
        >
          <WarningIcon size={110} color={COLORS.accentYellow} />
        </div>

        {/* Headline Typography */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            padding: '0 80px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              rowGap: 14,
              columnGap: 20,
              textAlign: 'center',
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: COLORS.primaryTextCharcoal,
            }}
          >
            {words.map((word, i) => {
              const wordStart = 8 + i * 10;
              const wordSpring = spring({
                frame: frame - wordStart,
                fps,
                config: { damping: 11, stiffness: 150, mass: 0.8 },
              });

              // Bouncy scale-up and slide-up
              const wordY = interpolate(wordSpring, [0, 1], [30, 0]);
              
              // Wobble character-like motion for the final word "manually?"
              let wobbleRotation = 0;
              if (word === "manually?") {
                const manuallyFrame = frame - wordStart;
                if (manuallyFrame > 0 && manuallyFrame < 35) {
                  wobbleRotation = Math.sin(manuallyFrame * 0.4) * 12 * Math.max(0, 1 - manuallyFrame / 35);
                }
              }

              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    transform: `translateY(${wordY}px) scale(${wordSpring}) rotate(${wobbleRotation}deg)`,
                    transformOrigin: 'center center',
                    opacity: wordSpring,
                    color: word === "manually?" ? COLORS.accentPurple : COLORS.primaryTextCharcoal,
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
