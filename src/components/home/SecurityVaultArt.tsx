// "Security of Funds" art, drawn in code: an extruded gold shield with a padlock floats over a lit glass pedestal,
// with gold coins drifting around it.

const SHIELD = "M200 62 C238 82 268 88 292 88 V186 C292 248 252 290 200 312 C148 290 108 248 108 186 V88 C132 88 162 82 200 62 Z";

function Coin({ x, y, r, delay }: { x: number; y: number; r: number; delay: string }) {
  return (
    <g className="animate-bob motion-reduce:animate-none" style={{ animationDelay: delay }}>
      <ellipse cx={x + r * 0.18} cy={y + r * 0.1} rx={r} ry={r} fill="#a8720a" />
      <ellipse cx={x} cy={y} rx={r} ry={r} fill="url(#sv-gold)" />
      <ellipse cx={x} cy={y} rx={r * 0.74} ry={r * 0.74} fill="none" stroke="#fff3c4" strokeOpacity="0.7" strokeWidth={r * 0.08} />
      <text x={x} y={y + r * 0.34} textAnchor="middle" fontSize={r * 0.95} fontWeight={900} fill="#8a5a00" className="font-display">
        $
      </text>
      <ellipse cx={x - r * 0.35} cy={y - r * 0.42} rx={r * 0.32} ry={r * 0.14} fill="#ffffff" opacity="0.6" transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.42})`} />
    </g>
  );
}

function Sparkle({ x, y, size, delay }: { x: number; y: number; size: number; delay: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 ${-size} C${size * 0.15} ${-size * 0.15} ${size * 0.15} ${-size * 0.15} ${size} 0 C${size * 0.15} ${size * 0.15} ${size * 0.15} ${size * 0.15} 0 ${size} C${-size * 0.15} ${size * 0.15} ${-size * 0.15} ${size * 0.15} ${-size} 0 C${-size * 0.15} ${-size * 0.15} ${-size * 0.15} ${-size * 0.15} 0 ${-size} Z`}
        fill="#fff3c4"
        className="animate-twinkle [transform-box:fill-box] [transform-origin:center] motion-reduce:animate-none"
        style={{ animationDelay: delay }}
      />
    </g>
  );
}

export function SecurityVaultArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Gold shield with a padlock protecting client funds">
      <defs>
        <linearGradient id="sv-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6cf" />
          <stop offset="0.35" stopColor="#fdce2a" />
          <stop offset="0.75" stopColor="#e9a90f" />
          <stop offset="1" stopColor="#b97f06" />
        </linearGradient>
        <linearGradient id="sv-gold-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c48a0a" />
          <stop offset="1" stopColor="#7a4f00" />
        </linearGradient>
        <linearGradient id="sv-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8f55d6" />
          <stop offset="0.55" stopColor="#5b2596" />
          <stop offset="1" stopColor="#2c0f52" />
        </linearGradient>
        <linearGradient id="sv-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d84a0" />
          <stop offset="0.45" stopColor="#f4f1fa" />
          <stop offset="1" stopColor="#8d84a0" />
        </linearGradient>
        <linearGradient id="sv-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#b088ee" stopOpacity="0.55" />
          <stop offset="1" stopColor="#b088ee" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sv-disc" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#6a3aa8" />
          <stop offset="1" stopColor="#1d0f35" />
        </radialGradient>
        <filter id="sv-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* Light behind the shield */}
      <circle cx="200" cy="190" r="130" fill="#8547c2" opacity="0.45" filter="url(#sv-blur)" />
      <circle cx="200" cy="170" r="70" fill="#fdce2a" opacity="0.18" filter="url(#sv-blur)" />

      {/* Pedestal */}
      <ellipse cx="200" cy="356" rx="150" ry="22" fill="#000000" opacity="0.5" filter="url(#sv-blur)" />
      <path d="M78 330 V342 A122 26 0 0 0 322 342 V330 Z" fill="#2a1645" />
      <ellipse cx="200" cy="330" rx="122" ry="26" fill="url(#sv-disc)" />
      <ellipse cx="200" cy="330" rx="122" ry="26" fill="none" stroke="#fdce2a" strokeOpacity="0.7" strokeWidth="1.5" />
      <ellipse cx="200" cy="330" rx="86" ry="17" fill="none" stroke="#b088ee" strokeOpacity="0.6" strokeWidth="1.2" className="animate-pulse motion-reduce:animate-none" />
      <path d="M118 330 L150 120 H250 L282 330 Z" fill="url(#sv-beam)" opacity="0.5" />

      {/* Shield, extruded by stacking darker copies behind the face */}
      <g className="animate-bob motion-reduce:animate-none">
        {[12, 10, 8, 6, 4, 2].map((depth) => (
          <path key={depth} d={SHIELD} transform={`translate(${depth * 0.5} ${depth})`} fill="url(#sv-gold-dark)" />
        ))}
        <path d={SHIELD} fill="url(#sv-gold)" />
        <path d={SHIELD} transform="translate(200 190) scale(0.8) translate(-200 -190)" fill="#7a4f00" opacity="0.55" />
        <path d={SHIELD} transform="translate(200 192) scale(0.78) translate(-200 -192)" fill="url(#sv-face)" />
        {/* Crisp rim light on the purple face (a translucent gloss wash read as blur) */}
        <path d={SHIELD} transform="translate(200 192) scale(0.78) translate(-200 -192)" fill="none" stroke="#c9a6f5" strokeOpacity="0.7" strokeWidth="2" vectorEffect="non-scaling-stroke" />

        {/* Padlock */}
        <path d="M174 182 V160 a26 26 0 0 1 52 0 V182" fill="none" stroke="#5c5470" strokeWidth="13" strokeLinecap="round" transform="translate(2 3)" />
        <path d="M174 182 V160 a26 26 0 0 1 52 0 V182" fill="none" stroke="url(#sv-steel)" strokeWidth="12" strokeLinecap="round" />
        <rect x="162" y="180" width="80" height="64" rx="14" fill="#8a5a00" />
        <rect x="158" y="176" width="80" height="64" rx="14" fill="url(#sv-gold)" />
        <rect x="166" y="182" width="64" height="5" rx="2.5" fill="#ffffff" opacity="0.5" />
        <circle cx="198" cy="203" r="8" fill="#3d1766" />
        <path d="M194 206 H202 L204 224 H192 Z" fill="#3d1766" />
      </g>

      <Coin x={86} y={138} r={20} delay="0.8s" />
      <Coin x={322} y={112} r={15} delay="1.6s" />
      <Coin x={330} y={250} r={22} delay="0.3s" />
      <Coin x={70} y={262} r={13} delay="2.2s" />

      <Sparkle x={130} y={72} size={7} delay="0s" />
      <Sparkle x={298} y={58} size={5} delay="0.9s" />
      <Sparkle x={356} y={190} size={6} delay="1.7s" />
      <Sparkle x={44} y={200} size={5} delay="2.4s" />
    </svg>
  );
}
