import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const BG_COLOR      = '#FDF7F5';
const DASH_COLOR    = '#E5CFC4';
const BOX_BG        = '#FFFFFF';
const PLACEHOLDER_C = '#B3B3B3';

// ─── Scene 6 (main export) ────────────────────────────────────────────────────
export const Scene6_Placeholder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const boxSpring = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const boxScale = interpolate(boxSpring, [0, 1], [0.8, 1]);
  const boxOpacity = interpolate(boxSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: BG_COLOR, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* Dashed Outer Container */}
      <div style={{
        position: 'relative', width: 900, height: 600, 
        border: `4px dashed ${DASH_COLOR}`, borderRadius: 32,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: boxOpacity, transform: `scale(${boxScale})`
      }}>
        {/* Inner Solid Box */}
        <div style={{
          width: 800, height: 500, backgroundColor: BOX_BG, borderRadius: 24,
          boxShadow: '0 20px 60px rgba(0,0,0,0.05)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {/* Inner Grey Placeholder */}
          <div style={{
            width: 760, height: 460, backgroundColor: '#AFAFAF', borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20
          }}>
            {/* Shape icons to simulate image placeholder */}
            <svg width="240" height="180" viewBox="0 0 240 180" fill="none">
              <rect x="20" y="40" width="100" height="100" rx="16" fill="#888" />
              <path d="M190 40 L230 140 L150 140 Z" fill="#777" />
              <circle cx="140" cy="110" r="20" fill="#999" />
              <path d="M40 30 L60 10 M200 30 L180 10" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
