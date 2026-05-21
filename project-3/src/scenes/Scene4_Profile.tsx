import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, interpolateColors, AbsoluteFill, Sequence } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const BG_DARK      = '#170636';
const BG_CENTER    = '#2A0D5E';
const ACCENT_ORANGE = '#FF9900';
const CARD_BG      = '#FDFCFE';

// ─── Sparkle SVG Component ───────────────────────────────────────────────────
const Sparkle: React.FC<{ size: number, x: number, y: number, delay: number }> = ({ size, x, y, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleSpring = spring({ frame: frame - delay, fps, config: { damping: 10, stiffness: 150 } });
  const scale = interpolate(scaleSpring, [0, 1], [0, 1]);
  const rotate = interpolate(frame, [delay, delay + 60], [0, 90], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [delay + 30, delay + 45], [1, 0], { extrapolateRight: 'clamp' }); // fade out when transition starts

  return (
    <div style={{ position: 'absolute', left: x, top: y, width: size, height: size, 
                  transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotate}deg)`, opacity, zIndex: 5 }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <path d="M50 0 C50 40 60 50 100 50 C60 50 50 60 50 100 C50 60 40 50 0 50 C40 50 50 40 50 0 Z" fill={ACCENT_ORANGE} />
      </svg>
    </div>
  );
};

// ─── Glowing Orb Component (WebGL) ────────────────────────────────────────────
const WebGLOrb: React.FC = () => {
  const frame = useCurrentFrame();
  const meshRef = React.useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = frame * 0.05;
      meshRef.current.rotation.x = frame * 0.02;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[2.5, 64, 64]} />
      <meshPhysicalMaterial 
        color="#FF00FF"
        emissive="#00E5FF"
        emissiveIntensity={0.5}
        roughness={0.1}
        metalness={0.2}
        clearcoat={1}
      />
    </mesh>
  );
};

// ─── Profile Card (Phase 1) ───────────────────────────────────────────────────
const ProfileCard: React.FC<{ frame: number, fps: number }> = ({ frame, fps }) => {
  const popSpring = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  
  // Animate OUT at frame 45
  const outSpring = spring({ frame: frame - 45, fps, config: { damping: 15 } });
  
  const scale = interpolate(popSpring, [0, 1], [0.8, 1]) - interpolate(outSpring, [0, 1], [0, 0.2]);
  const opacity = interpolate(popSpring, [0, 1], [0, 1]) - interpolate(outSpring, [0, 1], [0, 1]);

  return (
    <div style={{
      position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, -50%) scale(${scale})`,
      opacity, width: 600, background: CARD_BG, borderRadius: 24, padding: '40px 48px',
      boxShadow: `0 0 80px rgba(255, 153, 0, 0.15), 0 20px 40px rgba(0,0,0,0.3)`,
      border: '1px solid rgba(255, 255, 255, 0.4)', zIndex: 10, fontFamily: 'Inter, sans-serif'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
        <div style={{ width: 64, height: 64, borderRadius: 16, backgroundColor: '#2E1865', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        </div>
        <h2 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: '#1E0A4C', letterSpacing: -0.5 }}>Leo J. Stafford</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px 40px' }}>
        {[['Email', 'leoj_stafford@gmail.com'], ['Position', 'Product Manager'], ['Company', 'ABC corporation'], ['Location', 'Singapore']].map(([label, val]) => (
          <div key={label}>
            <p style={{ margin: 0, fontSize: 13, color: '#888', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{label}</p>
            <p style={{ margin: 0, fontSize: 18, color: '#1E0A4C', fontWeight: 600 }}>{val}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Two Cards UI (Phase 2 & 3) ───────────────────────────────────────────────
const DualCards: React.FC<{ frame: number, fps: number }> = ({ frame, fps }) => {
  // Animate IN at frame 45
  const inSpring = spring({ frame: frame - 45, fps, config: { damping: 14 } });
  const scale = interpolate(inSpring, [0, 1], [0.9, 1]);
  const opacity = interpolate(inSpring, [0, 1], [0, 1]);

  return (
    <div style={{
      position: 'absolute', top: '50%', left: '50%', transform: `translate(-50%, -50%) scale(${scale})`,
      opacity, display: 'flex', gap: 40, zIndex: 10
    }}>
      {/* Left Card - Grey Placeholder */}
      <div style={{ width: 400, height: 260, backgroundColor: '#B3B3B3', borderRadius: 24, padding: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
         <div style={{ width: 80, height: 80, backgroundColor: '#888', borderRadius: 16 }} />
         <div style={{ width: 30, height: 30, backgroundColor: '#666', borderRadius: '50%' }} />
         <div style={{ width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderBottom: '80px solid #777' }} />
      </div>

      {/* Right Card - Green/Blue Design */}
      <div style={{ width: 400, height: 260, backgroundColor: '#092147', borderRadius: 24, padding: 32, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: -50, right: -50, width: 250, height: 250, borderRadius: '50%', backgroundColor: '#103970' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
          <div style={{ width: 80, height: 80, backgroundColor: '#20C997', borderRadius: 16 }} />
          <div style={{ alignSelf: 'flex-end', width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderBottom: '80px solid #A3B9D9' }} />
        </div>
      </div>
    </div>
  );
};

// ─── Scene 4 (main export) ────────────────────────────────────────────────────
export const Scene4_Profile: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Background darkens at frame 75
  const bgDarken = interpolate(frame, [70, 85], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const currentBgCenter = interpolateColors(bgDarken, [0, 1], [BG_CENTER, '#000000']);
  const currentBgDark   = interpolateColors(bgDarken, [0, 1], [BG_DARK, '#050510']);

  // Orb drops in at frame 75
  const orbSpring = spring({ frame: frame - 75, fps, config: { damping: 12, stiffness: 120 } });
  const orbY = interpolate(orbSpring, [0, 1], [15, 0]); // translate Y in 3D space
  const orbScale = interpolate(orbSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: currentBgDark }}>
      
      {/* Radial Gradient Background */}
      <div style={{
        position: 'absolute', inset: -200, 
        background: `radial-gradient(circle at center, ${currentBgCenter} 0%, ${currentBgDark} 60%)`,
      }} />

      {/* Phase 1 Elements */}
      <Sparkle size={60} x={1920/2 - 280} y={1080/2 - 150} delay={15} />
      <Sparkle size={40} x={1920/2 + 320} y={1080/2 + 80} delay={25} />
      <ProfileCard frame={frame} fps={fps} />

      {/* Phase 2 Elements */}
      <DualCards frame={frame} fps={fps} />

      {/* Phase 3 Elements - WebGL Glowing Orb */}
      {frame >= 70 && (
        <ThreeCanvas width={width} height={height} style={{ position: 'absolute', top: 0, left: 0, zIndex: 15 }}>
          <ambientLight intensity={1} />
          <directionalLight position={[5, 5, 5]} intensity={2} />
          <Environment preset="night" />
          <group position={[0, orbY, 0]} scale={orbScale}>
             <WebGLOrb />
          </group>
        </ThreeCanvas>
      )}

    </AbsoluteFill>
  );
};
