import React from 'react';
import { 
  useCurrentFrame, 
  useVideoConfig, 
  interpolate, 
  spring, 
  AbsoluteFill,
  Easing
} from 'remotion';

// ─── SVG Assets ──────────────────────────────────────────────────────────────
const SparkleStar: React.FC<{ style?: React.CSSProperties; color?: string }> = ({ style, color = "#FBBF24" }) => (
  <svg viewBox="-20 -20 40 40" style={style}>
    <path 
      d="M 0,-20 Q 0,0 20,0 Q 0,0 0,20 Q 0,0 -20,0 Q 0,0 0,-20 Z" 
      fill={color} 
    />
  </svg>
);

const ChipIcon: React.FC<{ type: string }> = ({ type }) => {
  if (type === 'openai') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#936CEB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20" />
      </svg>
    );
  }
  if (type === 'claude') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FB923C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2.5 3.19-2.5 5.5h20c0-2.31-1-4.24-2.5-5.5" />
        <path d="M12 2C6.48 2 2 6.48 2 12c0 2.23.73 4.29 1.97 5.96" />
        <path d="M20.03 17.96A9.97 9.97 0 0 0 22 12c0-5.52-4.48-10-10-10" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (type === 'github') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2E2E2E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  );
};

// ─── Sub-Components ──────────────────────────────────────────────────────────

// 1. Central Core Conductor
const AgentCore: React.FC<{ frame: number }> = ({ frame }) => {
  // Scaling pop-in spring
  const scaleSpring = spring({
    frame,
    fps: 30,
    config: { damping: 12, stiffness: 140, mass: 1 },
  });

  // Pulse rings
  const pulse1 = (frame % 45) / 45;
  const pulse2 = ((frame + 22.5) % 45) / 45;

  return (
    <div
      style={{
        position: 'absolute',
        left: 960,
        top: 610,
        transform: `translate(-50%, -50%) scale(${scaleSpring})`,
        width: 140,
        height: 140,
        zIndex: 30,
      }}
    >
      {/* Pulse wave 1 */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '2px solid #936CEB',
          transform: `scale(${interpolate(pulse1, [0, 1], [1, 2.3])})`,
          opacity: interpolate(pulse1, [0, 0.8, 1], [0.4, 0.3, 0]),
        }} 
      />

      {/* Pulse wave 2 */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          border: '2px solid #FB923C',
          transform: `scale(${interpolate(pulse2, [0, 1], [1, 2.3])})`,
          opacity: interpolate(pulse2, [0, 0.8, 1], [0.4, 0.3, 0]),
        }} 
      />

      {/* Outer rotating dash ring */}
      <div 
        style={{
          position: 'absolute',
          inset: -20,
          borderRadius: '50%',
          border: '2.5px dashed rgba(147, 108, 235, 0.25)',
          transform: `rotate(${frame * 0.6}deg)`,
        }} 
      />

      {/* Outer counter-rotating dashed orbit */}
      <div 
        style={{
          position: 'absolute',
          inset: -280,
          borderRadius: '50%',
          border: '2px dashed rgba(0, 0, 0, 0.05)',
          transform: `rotate(${-frame * 0.3}deg)`,
          pointerEvents: 'none',
        }} 
      />

      {/* Core capsule body */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #936CEB 0%, #FB923C 100%)',
          boxShadow: '0 12px 36px rgba(147, 108, 235, 0.35), inset 0 2px 6px rgba(255,255,255,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Core brain icon */}
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.48 2 12s4.477 10 10 10z" />
          <path d="M12 6v12" />
          <path d="M8 10h8" />
          <path d="M8 14h8" />
        </svg>
      </div>
    </div>
  );
};

// 2. Staggered Satellite Chip
const SatelliteChip: React.FC<{
  name: string;
  type: string;
  x: number;
  y: number;
  delay: number;
  frame: number;
}> = ({ name, type, x, y, delay, frame }) => {
  const popSpring = spring({
    frame: frame - delay,
    fps: 30,
    config: { damping: 10, stiffness: 130, mass: 0.9 },
  });

  const floatOffset = Math.sin((frame - delay) / 12) * 5;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + floatOffset,
        transform: `translate(-50%, -50%) scale(${popSpring})`,
        background: '#FFFFFF',
        borderRadius: 30,
        padding: '12px 22px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        boxShadow: '0 8px 24px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.02)',
        border: '1px solid rgba(0,0,0,0.05)',
        zIndex: 40,
        fontFamily: 'Inter, sans-serif',
        fontSize: 15,
        fontWeight: 600,
        color: '#2E2E2E',
      }}
    >
      <ChipIcon type={type} />
      <span>{name}</span>
    </div>
  );
};

// 3. SVG Curved Connection path with traveling light pulses
const ConnectingLine: React.FC<{
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  controlX: number;
  controlY: number;
  delay: number;
  frame: number;
}> = ({ startX, startY, endX, endY, controlX, controlY, delay, frame }) => {
  const lineProgress = interpolate(
    frame - delay,
    [0, 20],
    [100, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    }
  );

  const path = `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`;

  // Pulse movement offset
  const pulseOffset = -(frame * 2.2);

  return (
    <>
      {/* Background connector stroke */}
      <path
        d={path}
        fill="none"
        stroke="rgba(0, 0, 0, 0.05)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Main connector drawing path */}
      <path
        d={path}
        fill="none"
        stroke="#936CEB"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="400"
        strokeDashoffset={lineProgress * 4}
        opacity={frame > delay ? 0.35 : 0}
      />

      {/* Traveling light packet pulse */}
      {frame > delay + 15 && (
        <path
          d={path}
          fill="none"
          stroke="#936CEB"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="18, 90"
          strokeDashoffset={pulseOffset}
        />
      )}
    </>
  );
};

// ─── Main Scene Export ───────────────────────────────────────────────────────
export const Scene2_Deploy: React.FC = () => {
  const frame = useCurrentFrame();

  // Coordinates
  const cx = 960;
  const cy = 610;

  // Chip definitions: [name, type, relativeX, relativeY, delay, controlPull]
  const CHIPS = [
    { name: 'Claude 3.5', type: 'claude', rx: -320, ry: -170, delay: 24, px: -220, py: -80 },
    { name: 'GPT-4o', type: 'openai', rx: 320, ry: -170, delay: 20, px: 220, py: -80 },
    { name: 'GitHub App', type: 'github', rx: -350, ry: 130, delay: 28, px: -250, py: 60 },
    { name: 'REST API', type: 'api', rx: 350, ry: 130, delay: 32, px: 250, py: 60 },
  ];

  // 1. Title reveals
  const word1Progress = interpolate(frame - 15, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const word1Y = interpolate(word1Progress, [0, 1], [30, 0]);

  const word2Progress = interpolate(frame - 20, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const word2Y = interpolate(word2Progress, [0, 1], [30, 0]);

  const word3Progress = interpolate(frame - 25, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const word3Y = interpolate(word3Progress, [0, 1], [30, 0]);

  // 2. "in 60 Seconds" zoom spring
  const subtitleSpring = spring({
    frame: frame - 38,
    fps: 30,
    config: { damping: 11, stiffness: 130, mass: 0.9 },
  });

  // 3. Green Underline stroke animation
  const underlineProgress = interpolate(frame - 54, [0, 18], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });

  // 4. Sparkle pops (Frame 68 triggers star bursts)
  const sparkle1P = interpolate(frame - 68, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sparkleScale1 = interpolate(sparkle1P, [0, 0.3, 0.8, 1], [0, 1.3, 1.3, 0]);
  const sparkleDist1 = interpolate(sparkle1P, [0, 1], [0, 24]);

  const sparkle2P = interpolate(frame - 71, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sparkleScale2 = interpolate(sparkle2P, [0, 0.3, 0.8, 1], [0, 1.3, 1.3, 0]);
  const sparkleDist2 = interpolate(sparkle2P, [0, 1], [0, 24]);

  const sparkle3P = interpolate(frame - 73, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sparkleScale3 = interpolate(sparkle3P, [0, 0.3, 0.8, 1], [0, 1.2, 1.2, 0]);
  const sparkleDist3 = interpolate(sparkle3P, [0, 1], [0, 20]);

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
        {/* ── Typography Section ── */}
        <div
          style={{
            position: 'absolute',
            top: 130,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 50,
            fontFamily: 'Outfit, Inter, sans-serif',
            color: '#2E2E2E',
            textAlign: 'center',
          }}
        >
          {/* Row 1: Deploy AI Agents */}
          <div style={{ display: 'flex', gap: 14, fontSize: 58, fontWeight: 800, letterSpacing: -1.5, overflow: 'hidden', height: 75 }}>
            <span style={{ transform: `translateY(${word1Y}px)`, opacity: word1Progress }}>Deploy</span>
            <span style={{ transform: `translateY(${word2Y}px)`, opacity: word2Progress, color: '#936CEB' }}>AI</span>
            <span style={{ transform: `translateY(${word3Y}px)`, opacity: word3Progress }}>Agents</span>
          </div>

          {/* Row 2: in 60 Seconds. */}
          <div 
            style={{ 
              fontSize: 48, 
              fontWeight: 700, 
              marginTop: 6,
              transform: `scale(${subtitleSpring})`,
              transformOrigin: 'center center',
              opacity: frame >= 38 ? 1 : 0,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span style={{ color: '#666666', fontWeight: 600 }}>in</span>
            
            {/* Relative Container for Underline & Sparkles */}
            <span 
              style={{ 
                position: 'relative', 
                color: '#22C55E', 
                fontWeight: 800, 
                display: 'inline-block',
                paddingBottom: 6,
              }}
            >
              60 Seconds.

              {/* Self-drawing underline path */}
              <svg 
                width="100%" 
                height="12" 
                viewBox="0 0 100 10" 
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  bottom: -4,
                  left: 0,
                  overflow: 'visible',
                }}
              >
                <path 
                  d="M 2,5 C 25,9 75,1 98,5" 
                  fill="none" 
                  stroke="#22C55E" 
                  strokeWidth="5" 
                  strokeLinecap="round"
                  strokeDasharray="100"
                  strokeDashoffset={underlineProgress}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Sparkle bursts positioned relative to 60 Seconds span */}
              <SparkleStar 
                style={{
                  position: 'absolute',
                  top: -30,
                  left: -25,
                  width: 28,
                  height: 28,
                  transform: `translate(${-sparkleDist1}px, ${-sparkleDist1}px) scale(${sparkleScale1}) rotate(${sparkle1P * 90}deg)`,
                }}
                color="#FBBF24"
              />

              <SparkleStar 
                style={{
                  position: 'absolute',
                  top: -24,
                  right: -32,
                  width: 32,
                  height: 32,
                  transform: `translate(${sparkleDist2}px, ${-sparkleDist2}px) scale(${sparkleScale2}) rotate(${sparkle2P * -90}deg)`,
                }}
                color="#FB923C"
              />

              <SparkleStar 
                style={{
                  position: 'absolute',
                  bottom: -22,
                  right: 20,
                  width: 22,
                  height: 22,
                  transform: `translate(${sparkleDist3}px, ${sparkleDist3}px) scale(${sparkleScale3}) rotate(${sparkle3P * 60}deg)`,
                }}
                color="#22C55E"
              />
            </span>
          </div>
        </div>

        {/* ── SVG Connection Tracks Overlay ── */}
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
          {CHIPS.map((chip, idx) => {
            // Calculate start coordinates (chip center)
            const startX = cx + chip.rx;
            const startY = cy + chip.ry;

            // Pull coordinates to shape the quadratic arc organically
            const ctrlX = cx + chip.px;
            const ctrlY = cy + chip.py;

            return (
              <ConnectingLine
                key={idx}
                startX={startX}
                startY={startY}
                endX={cx}
                endY={cy}
                controlX={ctrlX}
                controlY={ctrlY}
                delay={chip.delay}
                frame={frame}
              />
            );
          })}
        </svg>

        {/* ── Central Conductor Node ── */}
        <AgentCore frame={frame} />

        {/* ── Satellite Chips ── */}
        {CHIPS.map((chip, idx) => (
          <SatelliteChip
            key={idx}
            name={chip.name}
            type={chip.type}
            x={cx + chip.rx}
            y={cy + chip.ry}
            delay={chip.delay}
            frame={frame}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
