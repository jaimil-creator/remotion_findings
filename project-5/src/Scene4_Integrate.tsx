import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
} from 'remotion';
import { COLORS } from './constants';

const CentralNode: React.FC<{ scale: number }> = ({ scale }) => (
  <div
    style={{
      position: 'absolute',
      width: 180,
      height: 180,
      borderRadius: '50%',
      backgroundColor: COLORS.cardWhite,
      border: `4px solid ${COLORS.accentPurple}`,
      boxShadow: '0 20px 48px rgba(147, 108, 235, 0.16)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `scale(${scale})`,
      zIndex: 10,
    }}
  >
    <div
      style={{
        width: 120,
        height: 120,
        borderRadius: '50%',
        backgroundColor: COLORS.accentPurple,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: 'inset 0 4px 12px rgba(0, 0, 0, 0.1)',
      }}
    >
      {/* Ampere logo icon markup */}
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5Z" fill="#FFFFFF" fillOpacity="0.2" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    </div>
  </div>
);

const AppChip: React.FC<{
  label: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  icon: React.ReactNode;
  scale: number;
  x: number;
  y: number;
}> = ({ label, bgColor, borderColor, textColor, icon, scale, x, y }) => (
  <div
    style={{
      position: 'absolute',
      left: x - 100,
      top: y - 50,
      width: 200,
      height: 100,
      borderRadius: 24,
      backgroundColor: bgColor,
      border: `2px solid ${borderColor}`,
      boxShadow: '0 12px 32px rgba(112, 112, 112, 0.05)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      transform: `scale(${scale})`,
      opacity: scale,
      zIndex: 8,
    }}
  >
    {icon}
    <span style={{ fontSize: 16, fontWeight: 700, fontFamily: 'DM Sans, sans-serif', color: textColor }}>
      {label}
    </span>
  </div>
);

// Curved Connection Path SVG component
const CurvedPath: React.FC<{
  startX: number;
  startY: number;
  controlX: number;
  controlY: number;
  endX: number;
  endY: number;
  progress: number;
  strokeColor: string;
}> = ({ startX, startY, controlX, controlY, endX, endY, progress, strokeColor }) => {
  const pathData = `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;
  // Stroke animation using dash offsets
  const pathLength = 320; 
  const strokeOffset = pathLength * (1 - progress);

  return (
    <path
      d={pathData}
      fill="none"
      stroke={strokeColor}
      strokeWidth="4"
      strokeLinecap="round"
      strokeDasharray={`${pathLength} ${pathLength}`}
      strokeDashoffset={strokeOffset}
      opacity={progress * 0.7}
    />
  );
};

export const Scene4_Integrate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene timing configurations (duration: 135)
  const entranceOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entranceScale = interpolate(frame, [0, 15], [0.95, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [120, 135], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(frame, [120, 135], [1, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Staggers for app reveal frames
  const centralSpring = spring({ frame: frame - 8, fps, config: { damping: 12, stiffness: 100 } });
  
  const gmailSpring = spring({ frame: frame - 25, fps, config: { damping: 11, stiffness: 120 } });
  const slackSpring = spring({ frame: frame - 45, fps, config: { damping: 11, stiffness: 120 } });
  const githubSpring = spring({ frame: frame - 65, fps, config: { damping: 11, stiffness: 120 } });
  const telegramSpring = spring({ frame: frame - 85, fps, config: { damping: 11, stiffness: 120 } });

  // Word headers staggers
  const headerConnect = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 120 } });
  const headerGmail = spring({ frame: frame - 25, fps, config: { damping: 12, stiffness: 120 } });
  const headerSlack = spring({ frame: frame - 45, fps, config: { damping: 12, stiffness: 120 } });
  const headerGithub = spring({ frame: frame - 65, fps, config: { damping: 12, stiffness: 120 } });
  const headerTelegram = spring({ frame: frame - 85, fps, config: { damping: 12, stiffness: 120 } });

  // Coordinates
  const cx = 960;
  const cy = 590;

  const appCoords = {
    gmail: { x: 500, y: 380, ctrlX: 730, ctrlY: 480 },
    slack: { x: 1420, y: 380, ctrlX: 1190, ctrlY: 480 },
    github: { x: 500, y: 800, ctrlX: 730, ctrlY: 700 },
    telegram: { x: 1420, y: 800, ctrlX: 1190, ctrlY: 700 },
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.backgroundWarm, overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          opacity: entranceOpacity * exitOpacity,
          transform: `scale(${entranceScale * exitScale})`,
          transformOrigin: 'center center',
          position: 'relative',
        }}
      >
        {/* Top title text container */}
        <div
          style={{
            position: 'absolute',
            top: 100,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            gap: 16,
            fontFamily: 'DM Sans, Inter, sans-serif',
            fontSize: 54,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            color: COLORS.primaryTextCharcoal,
            zIndex: 15,
          }}
        >
          <span style={{ opacity: headerConnect, transform: `scale(${headerConnect})` }}>Connect</span>
          <span style={{ opacity: headerGmail, transform: `scale(${headerGmail})`, color: COLORS.accentPeach }}>Gmail.</span>
          <span style={{ opacity: headerSlack, transform: `scale(${headerSlack})`, color: COLORS.accentYellow }}>Slack.</span>
          <span style={{ opacity: headerGithub, transform: `scale(${headerGithub})`, color: COLORS.primaryTextCharcoal }}>GitHub.</span>
          <span style={{ opacity: headerTelegram, transform: `scale(${headerTelegram})`, color: COLORS.accentPurple }}>Telegram.</span>
        </div>

        {/* SVG connection lines behind nodes */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          {/* Gmail path */}
          <CurvedPath
            startX={cx}
            startY={cy}
            controlX={appCoords.gmail.ctrlX}
            controlY={appCoords.gmail.ctrlY}
            endX={appCoords.gmail.x}
            endY={appCoords.gmail.y}
            progress={gmailSpring}
            strokeColor={COLORS.accentPeach}
          />
          {/* Slack path */}
          <CurvedPath
            startX={cx}
            startY={cy}
            controlX={appCoords.slack.ctrlX}
            controlY={appCoords.slack.ctrlY}
            endX={appCoords.slack.x}
            endY={appCoords.slack.y}
            progress={slackSpring}
            strokeColor={COLORS.accentYellow}
          />
          {/* GitHub path */}
          <CurvedPath
            startX={cx}
            startY={cy}
            controlX={appCoords.github.ctrlX}
            controlY={appCoords.github.ctrlY}
            endX={appCoords.github.x}
            endY={appCoords.github.y}
            progress={githubSpring}
            strokeColor={COLORS.secondaryTextGray}
          />
          {/* Telegram path */}
          <CurvedPath
            startX={cx}
            startY={cy}
            controlX={appCoords.telegram.ctrlX}
            controlY={appCoords.telegram.ctrlY}
            endX={appCoords.telegram.x}
            endY={appCoords.telegram.y}
            progress={telegramSpring}
            strokeColor={COLORS.accentPurple}
          />
        </svg>

        {/* Central Agent Node */}
        <div style={{ position: 'absolute', left: cx - 90, top: cy - 90, zIndex: 10 }}>
          <CentralNode scale={centralSpring} />
        </div>

        {/* App Chips */}
        <AppChip
          label="Gmail"
          bgColor="rgba(251, 146, 60, 0.08)"
          borderColor="rgba(251, 146, 60, 0.25)"
          textColor={COLORS.accentPeach}
          scale={gmailSpring}
          x={appCoords.gmail.x}
          y={appCoords.gmail.y}
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.accentPeach} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          }
        />

        <AppChip
          label="Slack"
          bgColor="rgba(251, 191, 36, 0.08)"
          borderColor="rgba(251, 191, 36, 0.25)"
          textColor={COLORS.accentYellow}
          scale={slackSpring}
          x={appCoords.slack.x}
          y={appCoords.slack.y}
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.accentYellow} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="18" x="3" y="3" rx="4" />
              <path d="M21 12H3" />
              <path d="M12 3v18" />
            </svg>
          }
        />

        <AppChip
          label="GitHub"
          bgColor="rgba(112, 112, 112, 0.08)"
          borderColor="rgba(112, 112, 112, 0.25)"
          textColor={COLORS.primaryTextCharcoal}
          scale={githubSpring}
          x={appCoords.github.x}
          y={appCoords.github.y}
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.primaryTextCharcoal} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          }
        />

        <AppChip
          label="Telegram"
          bgColor="rgba(147, 108, 235, 0.08)"
          borderColor="rgba(147, 108, 235, 0.25)"
          textColor={COLORS.accentPurple}
          scale={telegramSpring}
          x={appCoords.telegram.x}
          y={appCoords.telegram.y}
          icon={
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.accentPurple} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          }
        />
      </div>
    </AbsoluteFill>
  );
};
