import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const BG_DARK      = '#13052E';
const GLOBE_COLOR  = '#5932B0';
const CARD_BG      = 'linear-gradient(135deg, #4A2B8D 0%, #291257 100%)';
const CARD_BG_ALT  = 'linear-gradient(135deg, #5D37B0 0%, #3B1B7A 100%)';
const STAR_YELLOW  = '#FFB800';

// ─── 3D Globe Component ───────────────────────────────────────────────────────
const WebGLGlobe: React.FC = () => {
  const frame = useCurrentFrame();
  const meshRef = React.useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = frame * 0.005;
      meshRef.current.rotation.x = 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -5.5, 0]}>
      <sphereGeometry args={[4.5, 64, 64]} />
      <meshPhysicalMaterial 
        color={GLOBE_COLOR} 
        metalness={0.4} 
        roughness={0.3}
        clearcoat={0.8}
        envMapIntensity={1.5}
      />
    </mesh>
  );
};

// ─── Review Card Components ───────────────────────────────────────────────────

const BaseCard: React.FC<{ frame: number, fps: number }> = ({ frame, fps }) => {
  const popSpring = spring({ frame: frame - 5, fps, config: { damping: 12, stiffness: 150 } });
  const scale = interpolate(popSpring, [0, 1], [0.8, 1]);
  const opacity = interpolate(popSpring, [0, 1], [0, 1]);
  const floatY = Math.sin(frame / 15) * 5;

  return (
    <div style={{
      position: 'absolute', top: '45%', left: '50%', transform: `translate(-50%, calc(-50% + ${floatY}px)) scale(${scale})`,
      opacity, width: 460, background: CARD_BG, borderRadius: 24, padding: '24px 32px',
      boxShadow: `0 0 0 1px rgba(255,255,255,0.1), 0 20px 60px rgba(0,0,0,0.5)`,
      display: 'flex', alignItems: 'center', gap: 24, zIndex: 50, fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', backgroundColor: '#D4C3F8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#4C2899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[1,2,3,4,5].map(i => (
            <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill={STAR_YELLOW}><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: 16, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
          Rated 5.0/5.0 <span style={{ color: 'rgba(255,255,255,0.5)' }}>by users</span>
        </p>
      </div>
    </div>
  );
};

const SecondaryCard: React.FC<{ frame: number, fps: number }> = ({ frame, fps }) => {
  const popSpring = spring({ frame: frame - 30, fps, config: { damping: 12, stiffness: 150 } });
  
  // Moves UP from behind the base card
  const yOffset = interpolate(popSpring, [0, 1], [0, -110]); 
  const opacity = interpolate(popSpring, [0, 1], [0, 1]);
  
  // At frame 60, it expands to show more text
  const expandSpring = spring({ frame: frame - 60, fps, config: { damping: 14 } });
  const heightExt = interpolate(expandSpring, [0, 1], [0, 50]);
  const textOp = interpolate(expandSpring, [0, 1], [0, 1]);

  return (
    <div style={{
      position: 'absolute', top: '45%', left: '50%', transform: `translate(-50%, calc(-50% + ${yOffset}px))`,
      opacity, width: 440, height: 80 + heightExt, background: CARD_BG_ALT, borderRadius: 20, padding: '20px 24px',
      boxShadow: `0 0 0 1px rgba(255,255,255,0.05)`, zIndex: 40, fontFamily: 'Inter, sans-serif',
      display: 'flex', flexDirection: 'column', gap: 12
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
         <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: '#A9E8AD' }} />
         <p style={{ margin: 0, fontSize: 16, color: '#FFFFFF', fontWeight: 600 }}>David Astro</p>
      </div>
      {frame >= 60 && (
         <p style={{ margin: 0, fontSize: 14, color: 'rgba(255,255,255,0.8)', opacity: textOp, lineHeight: 1.4 }}>
           The service has excellent & support in every step. Will take thier service agian!
         </p>
      )}
    </div>
  );
};

const BackgroundStack: React.FC<{ frame: number, fps: number }> = ({ frame, fps }) => {
  // Array of 3 background cards that pop out sequentially after frame 60
  return (
    <>
      {[1, 2, 3].map((i) => {
        const delay = 60 + i * 5;
        const popSpring = spring({ frame: frame - delay, fps, config: { damping: 10 } });
        const yOffset = interpolate(popSpring, [0, 1], [0, -110 - (i * 20)]);
        const scale = interpolate(popSpring, [0, 1], [0.8, 1 - (i * 0.05)]);
        const opacity = interpolate(popSpring, [0, 1], [0, 1 - (i * 0.2)]);

        return (
          <div key={i} style={{
            position: 'absolute', top: '45%', left: '50%', transform: `translate(-50%, calc(-50% + ${yOffset}px)) scale(${scale})`,
            opacity, width: 440, height: 60, background: CARD_BG, borderRadius: 20,
            boxShadow: `0 0 0 1px rgba(255,255,255,0.05)`, zIndex: 30 - i
          }} />
        );
      })}
    </>
  );
};

// ─── Scene 8 (main export) ────────────────────────────────────────────────────
export const Scene8_Globe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: BG_DARK }}>
      
      {/* Background Concentric Rings */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 600, height: 600, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)', position: 'absolute' }} />
        <div style={{ width: 1000, height: 1000, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.03)', position: 'absolute' }} />
        <div style={{ width: 1400, height: 1400, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.02)', position: 'absolute' }} />
      </div>

      {/* WebGL Globe at the bottom */}
      <ThreeCanvas width={width} height={height} style={{ position: 'absolute', top: 0, left: 0, zIndex: 10 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[-5, 5, 5]} intensity={1} />
        <Environment preset="city" />
        <WebGLGlobe />
      </ThreeCanvas>

      {/* Foreground Cards */}
      <BaseCard frame={frame} fps={fps} />
      <SecondaryCard frame={frame} fps={fps} />
      <BackgroundStack frame={frame} fps={fps} />

    </AbsoluteFill>
  );
};
