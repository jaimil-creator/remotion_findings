import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

// ─── Colour tokens ───────────────────────────────────────────────────────────
const LAVENDER_BG   = '#E8E0FF';
const PURPLE_DARK   = '#1E0A4C'; // darker for better contrast
const PURPLE_MID    = '#4C2899';
const PURPLE_LIGHT  = '#7B52D3';
const CARD_BG       = 'rgba(255, 255, 255, 0.85)';

// ─── 3D Torus Component ───────────────────────────────────────────────────────
const WebGLTorus: React.FC = () => {
  const frame = useCurrentFrame();
  const torusRef = React.useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (torusRef.current) {
      // Rotate continuously based on frame
      torusRef.current.rotation.x = frame * 0.01 + 1.2;
      torusRef.current.rotation.y = frame * 0.02;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={torusRef}>
        <torusGeometry args={[2.5, 1.2, 64, 128]} />
        <meshPhysicalMaterial 
          color="#333333" 
          metalness={0.9} 
          roughness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          envMapIntensity={2.5}
        />
      </mesh>
    </Float>
  );
};

// ─── Small reusable helpers ───────────────────────────────────────────────────
const useDelayedSpring = (frame: number, startFrame: number, config = { damping: 12, stiffness: 180, mass: 1 }) => {
  const { fps } = useVideoConfig();
  return spring({ frame: frame - startFrame, fps, config });
};

// ─── Sales Funnel SVG card ────────────────────────────────────────────────────
const SalesFunnelCard: React.FC = () => (
  <div style={{
    background: CARD_BG, borderRadius: 20, padding: '24px 28px', width: 280,
    boxShadow: '0 8px 32px rgba(76,40,153,0.18)', backdropFilter: 'blur(12px)',
  }}>
    <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: PURPLE_MID, letterSpacing: 1, textTransform: 'uppercase' }}>
      Sales Funnel
    </p>
    <svg width="100%" viewBox="0 0 240 160" style={{ marginTop: 12 }}>
      {[
        { label: 'Awareness', width: 240, x: 0,   y: 0,   h: 34, fill: '#7B52D3' },
        { label: 'Interest',  width: 190, x: 25,  y: 40,  h: 34, fill: '#9D77E8' },
        { label: 'Decision',  width: 130, x: 55,  y: 80,  h: 34, fill: '#B99CF0' },
        { label: 'Action',    width: 70,  x: 85,  y: 120, h: 34, fill: '#D4C3F8' },
      ].map(({ label, width, x, y, h, fill }) => (
        <g key={label}>
          <rect x={x} y={y} width={width} height={h} rx={6} fill={fill} />
          <text x={x + width / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize={11} fontWeight={600} fill="#fff" fontFamily="Inter, sans-serif">
            {label}
          </text>
        </g>
      ))}
    </svg>
  </div>
);

// ─── Device Category card ─────────────────────────────────────────────────────
const DeviceCategoryCard: React.FC = () => {
  const data = [
    { label: 'Desktop', pct: 58, color: PURPLE_MID },
    { label: 'Mobile',  pct: 30, color: PURPLE_LIGHT },
    { label: 'Tablet',  pct: 12, color: '#C4B0FF' },
  ];
  const r = 44; const circ = 2 * Math.PI * r; let cumulative = 0;

  return (
    <div style={{
      background: CARD_BG, borderRadius: 20, padding: '24px 28px', width: 260,
      boxShadow: '0 8px 32px rgba(76,40,153,0.18)', backdropFilter: 'blur(12px)',
    }}>
      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: PURPLE_MID, letterSpacing: 1, textTransform: 'uppercase' }}>
        Device Category
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14 }}>
        <svg width={110} height={110} viewBox="-55 -55 110 110">
          {data.map(({ pct, color, label }) => {
            const dash = (pct / 100) * circ;
            const offset = circ - cumulative * circ / 100;
            cumulative += pct;
            return (
              <circle key={label} r={r} cx={0} cy={0} fill="none" stroke={color} strokeWidth={18}
                strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={offset} strokeLinecap="butt" transform="rotate(-90)" />
            );
          })}
          <text textAnchor="middle" y={5} fontSize={13} fontWeight={700} fill={PURPLE_MID} fontFamily="Inter, sans-serif">All</text>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {data.map(({ label, pct, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
              <span style={{ fontSize: 12, color: '#333', fontFamily: 'Inter, sans-serif' }}>{label} <strong>{pct}%</strong></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Scene 1 (main export) ────────────────────────────────────────────────────
export const Scene1_Analytics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Animations
  const headingSpring = spring({ frame, fps, config: { damping: 14, stiffness: 200, mass: 0.8 } });
  const headingY = interpolate(headingSpring, [0, 1], [-150, 0]);

  const cardASpring = useDelayedSpring(frame, 6, { damping: 10, stiffness: 160, mass: 1 });
  const cardAScale  = interpolate(cardASpring, [0, 1], [0, 1], { extrapolateRight: 'clamp' });
  const cardAFloat  = Math.sin(frame / 10) * 8;

  const cardBSpring = useDelayedSpring(frame, 12, { damping: 10, stiffness: 160, mass: 1 });
  const cardBScale  = interpolate(cardBSpring, [0, 1], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: LAVENDER_BG, fontFamily: 'Inter, sans-serif', overflow: 'hidden' }}>
      
      {/* ── WebGL Canvas (Background 3D) ─────────────────────────────── */}
      <ThreeCanvas width={width} height={height} style={{ position: 'absolute', top: 0, left: 0 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <Environment preset="city" />
        <WebGLTorus />
        <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2} far={4} />
      </ThreeCanvas>

      {/* ── "Analytics" heading ────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: `translate(-50%, calc(-50% + ${headingY}px))`, textAlign: 'center', zIndex: 10,
      }}>
        <h1 style={{
          margin: 0, fontSize: 128, fontWeight: 900, color: PURPLE_DARK, letterSpacing: -4, lineHeight: 1,
          textShadow: '0 4px 24px rgba(76,40,153,0.2)'
        }}>
          Analytics
        </h1>
      </div>

      {/* ── Cards ──────────────────────────────────────────────────────── */}
      <div style={{
        position: 'absolute', left: 180, top: '50%',
        transform: `translateY(calc(-50% + ${cardAFloat}px)) scale(${cardAScale})`,
        transformOrigin: 'center center', zIndex: 20,
      }}>
        <SalesFunnelCard />
      </div>

      <div style={{
        position: 'absolute', right: 180, top: '50%',
        transform: `translateY(-50%) scale(${cardBScale})`,
        transformOrigin: 'center center', zIndex: 20,
      }}>
        <DeviceCategoryCard />
      </div>

    </AbsoluteFill>
  );
};
