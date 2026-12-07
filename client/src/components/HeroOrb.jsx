import { useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Interactive tactile centerpiece inspired by modern design-studio portfolios.
 * Responds smoothly to pointer drag and hover tilt.
 */
export default function HeroOrb() {
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ x: -8, y: 12 });
  const [dragging, setDragging] = useState(false);

  const handlePointerMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const multiplier = dragging ? 42 : 24;
    setTilt({
      x: Number((-ny * multiplier).toFixed(2)),
      y: Number((nx * multiplier).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setDragging(false);
    setTilt({ x: -8, y: 12 });
  };

  return (
    <div
      ref={stageRef}
      className="orb-stage"
      onPointerDown={() => setDragging(true)}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={resetTilt}
      onPointerMove={handlePointerMove}
      role="img"
      aria-label="Interactive TimeVariance Studio Emblem"
    >
      <div className="orb-grid-bg" />

      <div
        className="orb-core"
        style={{
          transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${dragging ? 1.05 : 1})`,
        }}
      >
        <div className="orb-ring" />
        <div className="orb-ring-inner" />
        <div className="orb-emblem">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path
              d="M14 18H50M32 18V48"
              stroke="#f84022"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M20 30L32 48L44 30"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="18" r="4" fill="#f84022" />
          </svg>
        </div>
      </div>

      <div className="orb-hint">
        <Sparkles size={13} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px', color: '#f84022' }} />
        Move or drag to interact · Built for Local Growth
      </div>
    </div>
  );
}
