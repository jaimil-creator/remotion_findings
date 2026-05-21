// PlaceholderScene.tsx
// ---------------------------------------------------------------------------
// A simple labelled screen used for scenes not yet implemented.
// Remove each one as you build the real component.
// ---------------------------------------------------------------------------

import React from 'react';

interface PlaceholderSceneProps {
  label: string;
  bg?: string;
}

export const PlaceholderScene: React.FC<PlaceholderSceneProps> = ({
  label,
  bg = '#2d1b69',
}) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 48, fontWeight: 700 }}>
        {label}
      </span>
    </div>
  );
};
