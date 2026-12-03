export default function ElectricCarSVG({
  className = "",
  bgColor = "#FFFFFF",
}: {
  className?: string;
  bgColor?: string;
}) {
  const spokes = (cx: number, cy: number) =>
    [0, 60, 120, 180, 240, 300].map((deg) => {
      const r = (deg * Math.PI) / 180;
      return (
        <line
          key={deg}
          x1={cx + 10 * Math.cos(r)}
          y1={cy + 10 * Math.sin(r)}
          x2={cx + 22 * Math.cos(r)}
          y2={cy + 22 * Math.sin(r)}
          stroke="#FCD535"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.8"
        />
      );
    });

  return (
    <svg
      viewBox="0 0 500 195"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Carro elétrico Movi Eletrik"
    >
      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#20204A" />
          <stop offset="100%" stopColor="#12121E" />
        </radialGradient>
        <radialGradient id="glassGrad" cx="30%" cy="20%" r="70%">
          <stop offset="0%" stopColor="#2535A0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#121850" stopOpacity="0.5" />
        </radialGradient>
        <radialGradient id="groundGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCD535" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FCD535" stopOpacity="0" />
        </radialGradient>
        <filter id="headGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ground glow */}
      <ellipse cx="252" cy="186" rx="210" ry="12" fill="url(#groundGlow)" />

      {/* Ground shadow */}
      <ellipse cx="252" cy="181" rx="195" ry="6" fill="black" opacity="0.45" />

      {/* Speed lines (rear) */}
      <line x1="0" y1="118" x2="28" y2="118" stroke="#FCD535" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
      <line x1="0" y1="133" x2="20" y2="133" stroke="#FCD535" strokeWidth="1" strokeLinecap="round" opacity="0.22" />
      <line x1="0" y1="106" x2="16" y2="106" stroke="#FCD535" strokeWidth="1" strokeLinecap="round" opacity="0.18" />

      {/* ===== MAIN CAR BODY ===== */}
      <path
        d="
          M 42,170
          L 42,156
          Q 44,146 57,139
          L 70,131
          Q 82,120 95,110
          L 112,97
          Q 130,84 157,77
          L 178,72
          Q 206,66 234,65
          L 318,65
          Q 350,65 376,73
          L 390,81
          Q 412,95 430,114
          L 447,133
          Q 460,146 470,158
          L 476,166
          L 480,170
          L 42,170
          Z
        "
        fill="url(#bodyGrad)"
      />

      {/* ===== GREENHOUSE (windows area) ===== */}
      <path
        d="
          M 110,155
          L 125,130
          Q 140,108 165,100
          L 182,95
          Q 208,90 236,88
          L 316,88
          Q 348,88 372,97
          L 386,107
          Q 406,120 420,139
          L 420,155
          Z
        "
        fill="#1A1A42"
      />

      {/* Rear window */}
      <path
        d="
          M 118,153
          L 132,129
          Q 148,107 173,100
          L 173,153
          Z
        "
        fill="url(#glassGrad)"
      />

      {/* Middle window */}
      <path
        d="M 180,96 L 316,96 L 316,153 L 180,153 Z"
        fill="url(#glassGrad)"
      />

      {/* Front window */}
      <path
        d="
          M 323,96
          Q 350,96 372,105
          L 385,116
          Q 403,129 414,146
          L 414,153
          L 323,153
          Z
        "
        fill="url(#glassGrad)"
      />

      {/* B/C Pillars */}
      <rect x="176" y="95" width="4" height="58" fill="#12121E" />
      <rect x="319" y="95" width="4" height="58" fill="#12121E" />

      {/* Door lines */}
      <line x1="178" y1="155" x2="178" y2="168" stroke="#1A1A38" strokeWidth="1.5" />
      <line x1="321" y1="155" x2="321" y2="168" stroke="#1A1A38" strokeWidth="1.5" />

      {/* Body shine highlight */}
      <path
        d="
          M 165,76
          Q 205,68 318,68
          Q 353,68 378,76
          L 374,84
          Q 350,77 318,77
          Q 205,77 168,84
          Z
        "
        fill="white"
        opacity="0.045"
      />

      {/* Door panel accent line */}
      <path
        d="M 72,145 Q 150,138 250,137 Q 350,138 460,148"
        stroke="white"
        strokeWidth="0.8"
        opacity="0.08"
      />

      {/* ===== HEADLIGHT (front) ===== */}
      <path
        d="M 466,142 L 480,148 L 479,163 L 465,158 Z"
        fill="#FCD535"
        filter="url(#headGlow)"
      />
      <path d="M 466,142 L 480,148 L 479,163 L 465,158 Z" fill="white" opacity="0.25" />
      {/* Headlight beam */}
      <path
        d="M 480,148 L 500,138 L 500,172 L 480,163 Z"
        fill="#FCD535"
        opacity="0.05"
      />

      {/* ===== TAILLIGHT ===== */}
      <rect x="42" y="148" width="4" height="18" rx="1" fill="#FF4466" opacity="0.95" />
      <rect x="42" y="148" width="12" height="4" rx="1" fill="#FF4466" opacity="0.4" />

      {/* ===== CHARGING PORT ===== */}
      <circle cx="252" cy="61" r="4.5" fill="#FCD535" opacity="0.75" />
      <circle cx="252" cy="61" r="8" fill="#FCD535" opacity="0.15" />

      {/* ===== WHEEL ARCHES (cutout effect) ===== */}
      <path
        d="M 84,170 Q 84,145 118,145 Q 152,145 152,170"
        fill={bgColor}
      />
      <path
        d="M 348,170 Q 348,145 382,145 Q 416,145 416,170"
        fill={bgColor}
      />

      {/* ===== REAR WHEEL ===== */}
      <circle cx="118" cy="170" r="34" fill="#0A0A18" stroke="#1E1E38" strokeWidth="2" />
      <circle cx="118" cy="170" r="22" fill="#06060E" />
      {spokes(118, 170)}
      <circle cx="118" cy="170" r="7" fill="#FCD535" />
      <circle cx="118" cy="170" r="4" fill="#06060E" />

      {/* ===== FRONT WHEEL ===== */}
      <circle cx="382" cy="170" r="34" fill="#0A0A18" stroke="#1E1E38" strokeWidth="2" />
      <circle cx="382" cy="170" r="22" fill="#06060E" />
      {spokes(382, 170)}
      <circle cx="382" cy="170" r="7" fill="#FCD535" />
      <circle cx="382" cy="170" r="4" fill="#06060E" />
    </svg>
  );
}
