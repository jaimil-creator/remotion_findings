import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const BG_COLOR      = '#F5F3FA';
const TEXT_DARK     = '#1E0A4C';
const CARD_BG       = 'rgba(255, 255, 255, 0.95)';

// ─── 3D Spiral Component ──────────────────────────────────────────────────────
class SpiralCurve extends THREE.Curve<THREE.Vector3> {
  constructor() {
    super();
  }
  getPoint(t: number, optionalTarget = new THREE.Vector3()) {
    const radius = 1.5;
    const turns = 3;
    const height = 6;
    const angle = t * Math.PI * 2 * turns;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = (t - 0.5) * height;
    return optionalTarget.set(x, y, z);
  }
}

const WebGLSpiral: React.FC = () => {
  const frame = useCurrentFrame();
  const meshRef = React.useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    const curve = new SpiralCurve();
    return new THREE.TubeGeometry(curve, 100, 0.4, 16, false);
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = frame * 0.03;
      meshRef.current.position.y = Math.sin(frame * 0.05) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial 
          color="#9D77E8" 
          metalness={0.8} 
          roughness={0.1}
          clearcoat={1.0}
          transmission={0.5}
          thickness={0.5}
          envMapIntensity={2.0}
        />
      </mesh>
    </Float>
  );
};

// ─── Stat Card Component ──────────────────────────────────────────────────────
const StatCard: React.FC<{ title?: string, value: string, percent: string, isPositive: boolean }> = ({ title, value, percent, isPositive }) => (
  <div style={{
    background: CARD_BG, borderRadius: 12, padding: '16px 20px', width: 220,
    boxShadow: '0 12px 40px rgba(30,10,76,0.08)', backdropFilter: 'blur(10px)',
  }}>
    {title && <div style={{ fontSize: 10, color: '#888', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>{title}</div>}
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 28, fontWeight: 700, color: TEXT_DARK, fontFamily: 'Inter, sans-serif', letterSpacing: -1 }}>{value}</span>
      <span style={{ 
        fontSize: 12, fontWeight: 600, padding: '4px 8px', borderRadius: 20, 
        backgroundColor: isPositive ? '#E6F8ED' : '#FEECEE', 
        color: isPositive ? '#2E9F60' : '#E03137'
      }}>
        {percent}
      </span>
    </div>
  </div>
);

// ─── Scene 3 (main export) ────────────────────────────────────────────────────
export const Scene3_Treasuries: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Animations
  const headingSpring = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 180 } });
  const headingX = interpolate(headingSpring, [0, 1], [150, 0]);
  const headingOpacity = interpolate(headingSpring, [0, 1], [0, 1]);

  const card1Spring = spring({ frame: frame - 15, fps, config: { damping: 12 } });
  const card1Y = interpolate(card1Spring, [0, 1], [50, 0]);
  const card1Opacity = interpolate(card1Spring, [0, 1], [0, 1]);

  const card2Spring = spring({ frame: frame - 25, fps, config: { damping: 12 } });
  const card2Y = interpolate(card2Spring, [0, 1], [50, 0]);
  const card2Opacity = interpolate(card2Spring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ background: BG_COLOR, fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      
      {/* ── WebGL Canvas (Background 3D) ─────────────────────────────── */}
      <div style={{ position: 'absolute', left: 200, top: 0, width: 800, height: height, zIndex: 1 }}>
        <ThreeCanvas width={800} height={height}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 10, 5]} intensity={2} />
          <Environment preset="studio" />
          <WebGLSpiral />
          <ContactShadows position={[0, -4, 0]} opacity={0.3} scale={15} blur={1.5} far={4} />
        </ThreeCanvas>
      </div>

      {/* ── Text ──────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 950, top: '45%',
        transform: `translate(${headingX}px, -50%)`, opacity: headingOpacity, zIndex: 10,
      }}>
        <h1 style={{
          margin: 0, fontSize: 130, fontWeight: 800, color: TEXT_DARK, letterSpacing: -5,
        }}>
          Treasuries
        </h1>
      </div>

      {/* ── Cards ──────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 550, top: 220,
        transform: `translateY(${card1Y}px)`, opacity: card1Opacity, zIndex: 20,
      }}>
        <StatCard title="ASSET GENERATED" value="128,7K" percent="+45%" isPositive={true} />
      </div>

      <div style={{
        position: 'absolute', left: 280, top: 720,
        transform: `translateY(${card2Y}px)`, opacity: card2Opacity, zIndex: 20,
      }}>
        <StatCard title="29 July 00:00" value="220,342.76" percent="+3.4%" isPositive={true} />
      </div>

    </AbsoluteFill>
  );
};
