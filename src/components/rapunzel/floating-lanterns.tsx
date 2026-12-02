"use client";

import { useEffect, useState } from "react";

type Lantern = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  hue: number;
};

const LANTERN_COUNT = 14;

function makeLanterns(): Lantern[] {
  return Array.from({ length: LANTERN_COUNT }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 24 + Math.random() * 30,
    duration: 18 + Math.random() * 22,
    delay: Math.random() * 25,
    hue: 30 + Math.random() * 20,
  }));
}

export function FloatingLanterns() {
  const [lanterns, setLanterns] = useState<Lantern[] | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setLanterns(makeLanterns()), 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!lanterns) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {lanterns.map((l) => (
        <div
          key={l.id}
          className="lantern"
          style={{
            left: `${l.left}%`,
            top: "100%",
            width: `${l.size}px`,
            height: `${l.size * 1.6}px`,
            animationDuration: `${l.duration}s`,
            animationDelay: `-${l.delay}s`,
          }}
        >
          <LanternSVG hue={l.hue} />
        </div>
      ))}
    </div>
  );
}

function LanternSVG({ hue }: { hue: number }) {
  return (
    <svg
      viewBox="0 0 60 96"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id={`g${hue.toFixed(0)}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor={`hsl(${hue}, 95%, 75%)`} />
          <stop offset="55%" stopColor={`hsl(${hue}, 90%, 60%)`} />
          <stop offset="100%" stopColor={`hsl(${hue - 10}, 70%, 40%)`} />
        </radialGradient>
      </defs>
      <line x1="30" y1="0" x2="30" y2="20" stroke="#8b6f47" strokeWidth="0.8" />
      <path d="M22 22 Q30 18 38 22 L36 28 L24 28 Z" fill="#7a5c3a" />
      <ellipse
        cx="30"
        cy="58"
        rx="20"
        ry="28"
        fill={`url(#g${hue.toFixed(0)})`}
        className="lantern-flame"
      />
      <path d="M24 84 L36 84 L34 90 L26 90 Z" fill="#7a5c3a" />
      <circle
        cx="30"
        cy="58"
        r="4"
        fill={`hsl(${hue + 10}, 100%, 90%)`}
        opacity="0.7"
        className="lantern-flame"
      />
    </svg>
  );
}
