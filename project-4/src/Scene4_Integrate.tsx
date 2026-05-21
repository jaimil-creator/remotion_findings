import React, { useMemo } from 'react';
import { 
  useCurrentFrame, 
  useVideoConfig, 
  interpolate, 
  spring, 
  AbsoluteFill,
  Easing
} from 'remotion';

// ─── SVG App Icons ───────────────────────────────────────────────────────────
const GitIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "#5B21B6" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 15V9a4 4 0 0 0-4-4H9" />
    <line x1="6" y1="9" x2="6" y2="15" />
  </svg>
);

const SlackIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "#9F1239" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M12 8v8" />
    <path d="M8 12h8" />
  </svg>
);

const MailIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "#991B1B" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c-.8.8-2 1.2-3 1.2s-2.2-.4-3-1.2C12.7 6.1 12 4 12 4s-.7 2.1-2 3.4c-.8.8-2 1.2-3 1.2s-2.2-.4-3-1.2C2.7 6.1 2 4 2 4" />
    <path d="M2 4v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4" />
  </svg>
);

const TelegramIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "#0369A1" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

// ─── Quadratic Bezier Math Helper ──────────────────────────────────────────
const getBezierPoint = (
  t: number,
  p0x: number, p0y: number,
  p1x: number, p1y: number,
  p2x: number, p2y: number
) => {
  const x = (1 - t) * (1 - t) * p0x + 2 * (1 - t) * t * p1x + t * t * p2x;
  const y = (1 - t) * (1 - t) * p0y + 2 * (1 - t) * t * p1y + t * t * p2y;
  return { x, y };
};

// ─── Traveling Payload Packet ────────────────────────────────────────────────
const TravelingPacket: React.FC<{
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  ctrlX: number;
  ctrlY: number;
  startFrame: number;
  endFrame: number;
  frame: number;
  loopInterval?: number;
  loopStart?: number;
  children: React.ReactNode;
}> = ({ startX, startY, endX, endY, ctrlX, ctrlY, startFrame, endFrame, frame, loopInterval, loopStart, children }) => {
  let t = 0;
  let active = false;

  if (loopInterval && loopStart && frame >= loopStart) {
    const duration = endFrame - startFrame;
    const localFrame = (frame - loopStart) % loopInterval;
    if (localFrame <= duration) {
      t = localFrame / duration;
      active = true;
    }
  } else if (frame >= startFrame && frame <= endFrame) {
    const duration = endFrame - startFrame;
    t = (frame - startFrame) / duration;
    active = true;
  }

  if (!active) return null;

  const pos = getBezierPoint(t, startX, startY, ctrlX, ctrlY, endX, endY);

  const scale = interpolate(t, [0, 0.15, 0.85, 1], [0, 1.15, 1.15, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        width: 42,
        height: 42,
        borderRadius: '50%',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 6px 18px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.03)',
        border: '1.5px solid rgba(0, 0, 0, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 35,
      }}
    >
      {children}
    </div>
  );
};

// ─── Main Component Export ───────────────────────────────────────────────────
export const Scene4_Integrate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Baseline vertical level for the horizontal pipeline
  const cy = 600;

  // Horizontal positions
  const x1 = 320;  // GitHub
  const x2 = 740;  // Slack
  const x3 = 1160; // Gmail
  const x4 = 1580; // Telegram

  // Control points for alternating arcs (upward, downward, upward)
  const ctrlY1 = cy - 140; // GitHub -> Slack (Upward)
  const ctrlY2 = cy + 140; // Slack -> Gmail (Downward)
  const ctrlY3 = cy - 140; // Gmail -> Telegram (Upward)

  // Timing constants (Redesigned sequence)
  const delay1 = 10; // GitHub enters
  const delay2 = 50; // Slack enters (after Packet 1 arrives)
  const delay3 = 82; // Gmail enters (after Packet 2 arrives)
  const delay4 = 114; // Telegram enters (after Packet 3 arrives)

  const CHIPS = useMemo(() => [
    {
      name: 'GitHub Action',
      bg: '#F5F3FF',
      border: '#EDE9FE',
      color: '#5B21B6',
      icon: <GitIcon color="#5B21B6" />,
      x: x1,
      delay: delay1,
    },
    {
      name: 'Slack Alerts',
      bg: '#FFF1F2',
      border: '#FFE4E6',
      color: '#9F1239',
      icon: <SlackIcon color="#9F1239" />,
      x: x2,
      delay: delay2,
    },
    {
      name: 'Gmail Summaries',
      bg: '#FEF2F2',
      border: '#FEE2E2',
      color: '#991B1B',
      icon: <MailIcon color="#991B1B" />,
      x: x3,
      delay: delay3,
    },
    {
      name: 'Telegram Alerts',
      bg: '#F0F9FF',
      border: '#E0F2FE',
      color: '#0369A1',
      icon: <TelegramIcon color="#0369A1" />,
      x: x4,
      delay: delay4,
    },
  ], []);

  // 1. Title slide up
  const titleProgress = interpolate(frame - 5, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // Exit transition fade-out and scale-down
  const exitOpacity = interpolate(
    frame,
    [120, 135],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );
  const exitScale = interpolate(
    frame,
    [120, 135],
    [1, 0.95],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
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
        {/* ── Title Header ── */}
        <div
          style={{
            position: 'absolute',
            top: 130,
            width: '100%',
            textAlign: 'center',
            opacity: titleProgress,
            transform: `translateY(${titleY}px)`,
            fontFamily: 'Outfit, Inter, sans-serif',
            zIndex: 45,
          }}
        >
          <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: '#2E2E2E' }}>
            Connects your <span style={{ color: '#936CEB' }}>entire stack.</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 20, color: '#666666', fontWeight: 500 }}>
            Seamless automated flow between all of your workspaces.
          </p>
        </div>

        {/* ── SVG Alternating Curved Bridges ── */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: 1920,
            height: 1080,
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          {/* Arc 1: GitHub -> Slack (Upward) */}
          {frame > 20 && (
            <g>
              <path
                d={`M ${x1} ${cy} Q ${(x1 + x2) / 2} ${ctrlY1} ${x2} ${cy}`}
                fill="none"
                stroke="rgba(91, 33, 182, 0.05)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d={`M ${x1} ${cy} Q ${(x1 + x2) / 2} ${ctrlY1} ${x2} ${cy}`}
                fill="none"
                stroke="#5B21B6"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="300"
                strokeDashoffset={interpolate(frame - 20, [0, 30], [300, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                opacity={0.35}
              />
            </g>
          )}

          {/* Arc 2: Slack -> Gmail (Downward) */}
          {frame > 52 && (
            <g>
              <path
                d={`M ${x2} ${cy} Q ${(x2 + x3) / 2} ${ctrlY2} ${x3} ${cy}`}
                fill="none"
                stroke="rgba(159, 18, 57, 0.05)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d={`M ${x2} ${cy} Q ${(x2 + x3) / 2} ${ctrlY2} ${x3} ${cy}`}
                fill="none"
                stroke="#9F1239"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="300"
                strokeDashoffset={interpolate(frame - 52, [0, 30], [300, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                opacity={0.35}
              />
            </g>
          )}

          {/* Arc 3: Gmail -> Telegram (Upward) */}
          {frame > 84 && (
            <g>
              <path
                d={`M ${x3} ${cy} Q ${(x3 + x4) / 2} ${ctrlY3} ${x4} ${cy}`}
                fill="none"
                stroke="rgba(153, 27, 27, 0.05)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d={`M ${x3} ${cy} Q ${(x3 + x4) / 2} ${ctrlY3} ${x4} ${cy}`}
                fill="none"
                stroke="#991B1B"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="300"
                strokeDashoffset={interpolate(frame - 84, [0, 30], [300, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                opacity={0.35}
              />
            </g>
          )}
        </svg>

        {/* ── Traveling Sequential SVG Packets (Initial Wave + Infinite Loop) ── */}
        {/* Packet 1: GitHub -> Slack (carrying Slack Icon style packet) */}
        <TravelingPacket
          startX={x1}
          startY={cy}
          endX={x2}
          endY={cy}
          ctrlX={(x1 + x2) / 2}
          ctrlY={ctrlY1}
          startFrame={20}
          endFrame={50}
          frame={frame}
          loopStart={114}
          loopInterval={60}
        >
          <SlackIcon size={18} />
        </TravelingPacket>

        {/* Packet 2: Slack -> Gmail (carrying Gmail Icon style packet) */}
        <TravelingPacket
          startX={x2}
          startY={cy}
          endX={x3}
          endY={cy}
          ctrlX={(x2 + x3) / 2}
          ctrlY={ctrlY2}
          startFrame={52}
          endFrame={82}
          frame={frame}
          loopStart={114 + 15}
          loopInterval={60}
        >
          <MailIcon size={18} />
        </TravelingPacket>

        {/* Packet 3: Gmail -> Telegram (carrying Telegram Icon style packet) */}
        <TravelingPacket
          startX={x3}
          startY={cy}
          endX={x4}
          endY={cy}
          ctrlX={(x3 + x4) / 2}
          ctrlY={ctrlY3}
          startFrame={84}
          endFrame={114}
          frame={frame}
          loopStart={114 + 30}
          loopInterval={60}
        >
          <TelegramIcon size={18} />
        </TravelingPacket>

        {/* ── Staggered Pastel App Cards ── */}
        {CHIPS.map((chip, idx) => {
          const cardPop = spring({
            frame: frame - chip.delay,
            fps,
            config: { damping: 10, stiffness: 130, mass: 0.9 },
          });

          // Floating offset only starts once the card pops in
          const floatOffset = frame > chip.delay
            ? Math.sin((frame - chip.delay) / 12) * 5
            : 0;

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: chip.x,
                top: cy + floatOffset,
                transform: `translate(-50%, -50%) scale(${cardPop})`,
                background: chip.bg,
                border: `1.5px solid ${chip.border}`,
                borderRadius: 24,
                padding: '18px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 8px 24px rgba(0,0,0,0.03), 0 2px 4px rgba(0,0,0,0.01)',
                zIndex: 30,
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: 700,
                color: chip.color,
              }}
            >
              {chip.icon}
              <span>{chip.name}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
