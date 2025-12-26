export default function Gift({ color, x, y, size, stage = 0, rotation = 0 }) {
  // stage: 0-1 обычный, 2-3 ленты/блеск, 4 золотой
  const isRibbon = stage >= 2;
  const isGold = stage >= 4;

  const style = {
    position: "absolute",
    top: y,
    left: x,
    transform: `rotate(${rotation}deg)`,
    pointerEvents: "none",
    zIndex: 8
  };

  return (
    <svg
      width={size}
      height={size}
      style={style}
      viewBox="0 0 64 64"
      aria-hidden
    >
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0" stopColor="#ffd24d"/>
          <stop offset="0.5" stopColor="#ffb347"/>
          <stop offset="1" stopColor="#fff1a8"/>
        </linearGradient>
        <linearGradient id="shine" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0)"/>
          <stop offset="0.5" stopColor="rgba(255,255,255,0.55)"/>
          <stop offset="1" stopColor="rgba(255,255,255,0)"/>
        </linearGradient>
      </defs>

      {/* коробка */}
      <rect
        x="6" y="16" width="52" height="42"
        rx="8"
        fill={isGold ? "url(#gold)" : color}
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2.5"
      />

      {/* лента */}
      {isRibbon && (
        <>
          <rect x="29" y="16" width="6" height="42" rx="3" fill="rgba(255,255,255,0.95)" />
          <rect x="6" y="34" width="52" height="6" rx="3" fill="rgba(255,255,255,0.95)" />
        </>
      )}

      {/* крышка */}
      <rect
        x="8" y="10" width="48" height="10"
        rx="6"
        fill={isGold ? "url(#gold)" : color}
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2.5"
      />

      {/* бантик */}
      {isRibbon && (
        <>
          <path d="M32 10 C26 4, 18 6, 22 12 C26 18, 32 14, 32 10Z" fill="rgba(255,255,255,0.95)"/>
          <path d="M32 10 C38 4, 46 6, 42 12 C38 18, 32 14, 32 10Z" fill="rgba(255,255,255,0.95)"/>
          <circle cx="32" cy="10" r="3" fill="rgba(255,255,255,0.95)"/>
        </>
      )}

      {/* блеск */}
      {stage >= 3 && (
        <>
          <rect x="10" y="22" width="44" height="6" fill="url(#shine)" opacity="0.6"/>
          <circle cx="18" cy="26" r="1.6" fill="rgba(255,255,255,0.9)"/>
          <circle cx="48" cy="40" r="1.8" fill="rgba(255,255,255,0.9)"/>
          <circle cx="40" cy="28" r="1.2" fill="rgba(255,255,255,0.9)"/>
        </>
      )}

      {/* золотое свечение */}
      {isGold && (
        <circle cx="32" cy="36" r="22" fill="rgba(255,210,77,0.12)" />
      )}
    </svg>
  );
}
