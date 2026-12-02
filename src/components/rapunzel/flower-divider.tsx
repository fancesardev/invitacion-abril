type Props = {
  className?: string;
};

/** Decorative divider with flowers and leaves (Rapunzel's flower motif) */
export function FlowerDivider({ className = "" }: Props) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-8 ${className}`}
      aria-hidden
    >
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-amber-200/60" />
      <svg viewBox="0 0 60 30" width="80" height="40">
        {/* Stem */}
        <path
          d="M 5 28 Q 18 24 30 18 Q 42 12 55 14"
          stroke="#a8d68a"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Leaves */}
        <path
          d="M 22 22 Q 18 18 22 14 Q 26 18 22 22 Z"
          fill="#b8e0a0"
        />
        <path
          d="M 38 18 Q 34 14 38 10 Q 42 14 38 18 Z"
          fill="#b8e0a0"
        />
        {/* Center flower (the magic flower - golden) */}
        <g transform="translate(30 18)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-6"
              rx="3.5"
              ry="6"
              fill="url(#flower-gold)"
              transform={`rotate(${a})`}
            />
          ))}
          <circle cx="0" cy="0" r="2.5" fill="#d97706" />
        </g>
        {/* Small buds */}
        <circle cx="14" cy="25" r="2" fill="#f0b8d0" />
        <circle cx="48" cy="14" r="2" fill="#f0b8d0" />
        <defs>
          <radialGradient id="flower-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff4b0" />
            <stop offset="100%" stopColor="#f5b50a" />
          </radialGradient>
        </defs>
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-amber-200/60" />
    </div>
  );
}
