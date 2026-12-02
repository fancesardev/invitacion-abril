type Props = {
  className?: string;
  size?: number;
  spin?: boolean;
};

/**
 * The sun symbol of Corona (Tangled kingdom emblem).
 * Stylised 8-ray sun with a center circle.
 */
export function SunSymbol({ className = "", size = 80, spin = false }: Props) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`${className} ${spin ? "spin-slow" : ""}`}
      aria-hidden
    >
      <defs>
        <radialGradient id="sun-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4b0" />
          <stop offset="60%" stopColor="#ffd23f" />
          <stop offset="100%" stopColor="#d99520" />
        </radialGradient>
        <linearGradient id="sun-ray" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd23f" />
          <stop offset="100%" stopColor="#c77b1a" />
        </linearGradient>
      </defs>

      {/* Outer rays (8 long pointed rays alternating with 8 short) */}
      <g transform="translate(100 100)">
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          return (
            <g key={i} transform={`rotate(${angle})`}>
              {/* Long ray */}
              <path
                d="M 0 -82 L 8 -50 L -8 -50 Z"
                fill="url(#sun-ray)"
                opacity="0.95"
              />
              {/* Short ray (between) */}
              <g transform={`rotate(${360 / 16})`}>
                <path
                  d="M 0 -68 L 5 -50 L -5 -50 Z"
                  fill="url(#sun-ray)"
                  opacity="0.8"
                />
              </g>
            </g>
          );
        })}
      </g>

      {/* Inner sun disc with chevron pattern (Corona emblem) */}
      <circle cx="100" cy="100" r="42" fill="url(#sun-core)" />
      {/* Chevrons - typical Corona sun symbol */}
      <g stroke="#a85a0a" strokeWidth="2.5" fill="none" opacity="0.85">
        <path d="M 100 70 L 100 130" />
        <path d="M 70 100 L 130 100" />
        <path d="M 78 78 L 122 122" />
        <path d="M 122 78 L 78 122" />
      </g>
      {/* Small inner circle */}
      <circle cx="100" cy="100" r="10" fill="none" stroke="#a85a0a" strokeWidth="2" />
      <circle cx="100" cy="100" r="3" fill="#a85a0a" />
    </svg>
  );
}
