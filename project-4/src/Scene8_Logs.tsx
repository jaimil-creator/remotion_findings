import React, { useMemo } from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  AbsoluteFill,
  Easing
} from 'remotion';

export const Scene8_Logs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance animations
  const titleProgress = interpolate(frame - 5, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // Console Card entrance
  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 11, stiffness: 140, mass: 0.95 },
  });
  const cardY = interpolate(cardSpring, [0, 1], [120, 0]);

  // Log events list
  const LOGS = useMemo(() => [
    { time: '11:28:01', type: 'SYSTEM', text: 'Conductor initialized on agent-pod-west-1', color: '#8F8F8F' },
    { time: '11:28:02', type: 'INFO', text: 'Establishing secure OpenClaw Agent handshake...', color: '#60A5FA' },
    { time: '11:28:03', type: 'SUCCESS', text: 'Agent connection verified. Listening on webhook port.', color: '#34D399' },
    { time: '11:28:10', type: 'TRIGGER', text: 'Webhook event received: Gmail ("New Build Issue")', color: '#EF4444' },
    { time: '11:28:11', type: 'PROCESS', text: 'Parsing body content via Gemini 1.5 Flash...', color: '#936CEB' },
    { time: '11:28:12', type: 'LLM', text: 'Prompt analysis complete. Tokens: 382 input / 120 output.', color: '#F59E0B' },
    { time: '11:28:13', type: 'POST', text: 'Dispatching Slack notification to channel #alerts...', color: '#3B82F6' },
    { time: '11:28:14', type: 'SUCCESS', text: 'Slack payload delivered successfully. HTTP 200 OK', color: '#10B981' },
    { time: '11:28:15', type: 'SYSTEM', text: 'Process finalized. Entering idle standby state.', color: '#8F8F8F' },
  ], []);

  // Scrolling offset animation:
  // Starts at frame 40, finishes at frame 110.
  // Scrolling up by 160px.
  const scrollY = interpolate(
    frame - 40,
    [0, 70],
    [0, -160],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    }
  );

  // Exit transition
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
            fontFamily: 'DM Sans, Inter, sans-serif',
            zIndex: 45,
          }}
        >
          <h1 style={{ margin: 0, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: '#2E2E2E' }}>
            Real-Time <span style={{ color: '#936CEB' }}>Observability.</span>
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: 20, color: '#707070', fontWeight: 600 }}>
            Monitor agent executions, trigger pipelines, and track system status instantly.
          </p>
        </div>

        {/* ── Logging Dashboard Card ── */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 260,
            transform: `translateX(-50%) translateY(${cardY}px) scale(${cardSpring})`,
            width: 820,
            height: 380,
            backgroundColor: '#1E1E1E',
            border: '2.5px solid #2E2E2E',
            borderRadius: 24,
            boxShadow: '0 25px 50px rgba(0,0,0,0.12)',
            padding: '24px 30px',
            fontFamily: 'monospace',
            fontSize: 15,
            lineHeight: 1.6,
            zIndex: 30,
            overflow: 'hidden',
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1.5px solid #2E2E2E',
              paddingBottom: 14,
              marginBottom: 16,
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FBBF24' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981' }} />
            </div>
            <span style={{ color: '#8F8F8F', fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase' }}>
              agent_session_logs
            </span>
          </div>

          {/* Logs List with clipping mask */}
          <div
            style={{
              height: 280,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                transform: `translateY(${scrollY}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {LOGS.map((log, idx) => {
                // Reveal logs in staggered order as scroll proceeds
                const itemVisible = frame >= 20 + idx * 8;

                return (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      gap: 12,
                      opacity: itemVisible ? 1 : 0,
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    <span style={{ color: '#555555' }}>[{log.time}]</span>
                    <span style={{ color: log.color, fontWeight: 'bold', minWidth: 80 }}>
                      [{log.type}]
                    </span>
                    <span style={{ color: '#CCCCCC' }}>{log.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
