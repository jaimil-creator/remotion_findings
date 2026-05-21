import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill, Sequence } from 'remotion';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const BG_PASTEL      = '#E0DEEE';
const SHAPE_PINK     = '#FFBCC0';
const SHAPE_GREEN    = '#A9E8AD';
const SHAPE_DARK     = '#3F3F4A';
const SHAPE_WHITE    = '#F9F5EC';

const BG_DARK_GREEN  = '#081C16';
const BG_DOOR        = '#0B2921';
const TEXT_WHITE     = '#FFFFFF';
const ACCENT_TEAL    = '#00E5FF';
const BUTTON_GREEN   = '#00C896';

// ─── Phase 1: Abstract Shapes ────────────────────────────────────────────────
const AbstractShapes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Floating animations
  const floatY1 = Math.sin(frame / 15) * 15;
  const floatY2 = Math.cos(frame / 20) * 10;
  const rotate1 = frame * 0.5;

  return (
    <AbsoluteFill style={{ backgroundColor: BG_PASTEL, overflow: 'hidden' }}>
      {/* Pink blob top left */}
      <div style={{ position: 'absolute', top: -100, left: -100, width: 600, height: 600, backgroundColor: SHAPE_PINK, borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%', transform: `translateY(${floatY1}px) rotate(${rotate1}deg)` }} />
      
      {/* Green circle right */}
      <div style={{ position: 'absolute', top: 100, right: -150, width: 500, height: 500, backgroundColor: SHAPE_GREEN, borderRadius: '50%', transform: `translateY(${floatY2}px)` }} />
      
      {/* Dark circle bottom left */}
      <div style={{ position: 'absolute', bottom: -200, left: -100, width: 700, height: 700, backgroundColor: SHAPE_DARK, borderRadius: '50%', transform: `translateY(${floatY1 * -1}px)` }} />
      
      {/* Pink wavy blob bottom right */}
      <div style={{ position: 'absolute', bottom: -100, right: 100, width: 500, height: 500, backgroundColor: SHAPE_PINK, borderRadius: '50% 50% 30% 70% / 60% 40% 60% 40%', transform: `translateY(${floatY2 * -1}px)` }} />

      {/* Central White Play-like arrow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, calc(-50% + ${Math.sin(frame/10)*5}px))`, width: 120, height: 120 }}>
         <svg viewBox="0 0 100 100" fill={SHAPE_WHITE}>
           <path d="M20 20 L80 50 L40 90 Z" rx="10" />
         </svg>
      </div>
    </AbsoluteFill>
  );
};

// ─── Phase 2: Now You ────────────────────────────────────────────────────────
const NowYou: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textSpring = spring({ frame, fps, config: { damping: 12 } });
  const textY = interpolate(textSpring, [0, 1], [30, 0]);
  const textOpacity = interpolate(textSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#A9B2C8', overflow: 'hidden' }}>
      {/* Abstract shapes in the background */}
      <div style={{ position: 'absolute', top: -200, right: -100, width: 800, height: 800, backgroundColor: '#DD8E8D', borderRadius: '40% 60% 70% 30%', transform: `rotate(${frame*0.2}deg)` }} />
      <div style={{ position: 'absolute', bottom: -300, left: 100, width: 900, height: 900, backgroundColor: '#3B4049', borderRadius: '30% 70% 50% 50%' }} />
      <div style={{ position: 'absolute', top: '40%', left: 100, width: 250, height: 250, backgroundColor: '#FFFFFF', borderRadius: '50%', transform: `translateY(${Math.sin(frame/20)*20}px)` }} />

      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, calc(-50% + ${textY}px))`, opacity: textOpacity, zIndex: 10 }}>
        <h1 style={{ margin: 0, fontSize: 180, fontWeight: 700, color: '#FFFFFF', fontFamily: 'Inter, sans-serif', letterSpacing: -5 }}>
          Now you
        </h1>
      </div>
    </AbsoluteFill>
  );
};

// ─── Phase 3: Curious House Design ───────────────────────────────────────────
const WebsiteHero: React.FC<{ frame: number, fps: number }> = ({ frame, fps }) => {
  const inSpring = spring({ frame, fps, config: { damping: 14 } });
  const scale = interpolate(inSpring, [0, 1], [1.2, 1]);
  const opacity = interpolate(inSpring, [0, 1], [0, 1]);

  const orbPulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.8, 1.1]);

  return (
    <AbsoluteFill style={{ backgroundColor: BG_DARK_GREEN, fontFamily: 'Inter, sans-serif', overflow: 'hidden', opacity, transform: `scale(${scale})` }}>
      
      {/* Background Elements */}
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%', backgroundColor: BG_DOOR, clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }} />
      <div style={{ position: 'absolute', right: '15%', bottom: 0, width: 300, height: 600, backgroundColor: '#072019', borderTopLeftRadius: 150, borderTopRightRadius: 150 }} />

      {/* Top Nav */}
      <div style={{ position: 'absolute', top: 40, left: 60, right: 60, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 40, backgroundColor: TEXT_WHITE, borderRadius: '16px 16px 0 0', maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }} />
          <div style={{ color: TEXT_WHITE, fontWeight: 700, fontSize: 18, lineHeight: 1.2 }}>CURIOUS HOUSE<br/>DESIGN</div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: TEXT_WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: BG_DARK_GREEN }}>+</span></div>
          <div style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: TEXT_WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: BG_DARK_GREEN }}>8</span></div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ position: 'absolute', left: 240, top: '35%', width: 800 }}>
        <h1 style={{ fontSize: 84, fontWeight: 700, color: TEXT_WHITE, margin: 0, lineHeight: 1.1, letterSpacing: -2 }}>
          Designing Digital<br/>
          Journeys<br/>
          That Feel Like <span style={{ color: BUTTON_GREEN }}>Magic</span>
        </h1>
        <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.7)', marginTop: 32, maxWidth: 500, lineHeight: 1.5 }}>
          With passion and your ideas, we create websites that stand out and deliver
        </p>

        <div style={{ display: 'flex', gap: 20, marginTop: 48 }}>
          <div style={{ background: BUTTON_GREEN, color: TEXT_WHITE, padding: '20px 32px', borderRadius: 40, fontSize: 18, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 12 }}>
            View Services ↗
          </div>
          <div style={{ background: 'transparent', color: TEXT_WHITE, padding: '20px 32px', borderRadius: 40, border: '1px solid rgba(255,255,255,0.3)', fontSize: 18, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 12 }}>
            Launch Project ↗
          </div>
        </div>
      </div>

      {/* Glowing Orb */}
      <div style={{
        position: 'absolute', right: '22%', bottom: 380, width: 80, height: 80,
        borderRadius: '50%', background: `radial-gradient(circle at 30% 30%, #FFFFFF 0%, ${ACCENT_TEAL} 40%, #0055FF 100%)`,
        boxShadow: `0 0 60px ${ACCENT_TEAL}, 0 0 120px rgba(0, 229, 255, 0.4)`,
        transform: `scale(${orbPulse})`, zIndex: 10
      }} />

    </AbsoluteFill>
  );
};

// ─── Scene 5 (main export) ────────────────────────────────────────────────────
export const Scene5_Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      
      {/* Phase 1: 0 - 45 */}
      {frame < 45 && (
        <AbstractShapes />
      )}

      {/* Phase 2: 45 - 90 */}
      {frame >= 45 && frame < 90 && (
        <NowYou />
      )}

      {/* Phase 3: 90 - 150 */}
      {frame >= 90 && (
        <WebsiteHero frame={frame - 90} fps={fps} />
      )}

    </AbsoluteFill>
  );
};
