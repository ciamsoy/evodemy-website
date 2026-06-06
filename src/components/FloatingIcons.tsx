"use client";

/**
 * Animated floating background icons for the Evodemy character.
 * Arranged in a loose orbit around the character position.
 * Uses pure CSS animations — no JS libraries.
 */
export default function FloatingIcons({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute right-0 top-0 w-1/2 h-full ${className}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <style>{`
        @keyframes iconFloat1 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes iconFloat2 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes iconFloat3 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(5px,-8px); } }
        @keyframes iconFloat4 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-4px,-12px); } }
        @keyframes iconSpin  { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .fi-1 { animation: iconFloat1 3.5s ease-in-out infinite; }
        .fi-2 { animation: iconFloat2 4s ease-in-out infinite 0.8s; }
        .fi-3 { animation: iconFloat3 3s ease-in-out infinite 0.4s; }
        .fi-4 { animation: iconFloat4 4.5s ease-in-out infinite 1.2s; }
        .fi-5 { animation: iconFloat1 5s ease-in-out infinite 2s; }
        .fi-6 { animation: iconFloat2 3.8s ease-in-out infinite 0.6s; }
      `}</style>

      <ellipse cx="300" cy="260" rx="118" ry="200" stroke="currentColor" strokeWidth="2" opacity="0.12" />
      <ellipse cx="300" cy="260" rx="78" ry="145" stroke="currentColor" strokeWidth="2" opacity="0.08" />

      {/* Bar chart — upper left of orbit */}
      <g className="fi-3" opacity="0.30">
        <rect x="226" y="62" width="12" height="36" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <rect x="244" y="47" width="12" height="51" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <rect x="262" y="69" width="12" height="29" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
      </g>

      {/* Envelope — upper right of orbit */}
      <g className="fi-2" opacity="0.30">
        <rect x="334" y="128" width="60" height="42" rx="4" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M334 132l30 20 30-20" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Puzzle piece — left side of orbit */}
      <g className="fi-1" opacity="0.30">
        <rect x="182" y="218" width="34" height="34" rx="4" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M199 218 q0-8 8-8 q8 0 8 8" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M216 235 q8 0 8 8 q0 8-8 8" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Globe — right middle */}
      <g className="fi-4" opacity="0.30">
        <circle cx="384" cy="276" r="24" stroke="currentColor" strokeWidth="3" fill="none" />
        <ellipse cx="384" cy="276" rx="10" ry="24" stroke="currentColor" strokeWidth="2" fill="none" />
        <line x1="360" y1="276" x2="408" y2="276" stroke="currentColor" strokeWidth="2" />
        <line x1="384" y1="252" x2="384" y2="300" stroke="currentColor" strokeWidth="2" />
      </g>

      {/* Camera — lower left of orbit */}
      <g className="fi-3" opacity="0.30">
        <rect x="213" y="356" width="55" height="38" rx="5" stroke="currentColor" strokeWidth="3" fill="none" />
        <circle cx="240" cy="375" r="12" stroke="currentColor" strokeWidth="3" fill="none" />
        <rect x="228" y="349" width="22" height="8" rx="3" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Chat bubble — lower right of orbit */}
      <g className="fi-6" opacity="0.25">
        <path
          d="M318 372 Q318 355,335 355 L382 355 Q399 355,399 372 L399 390 Q399 407,382 407 L356 407 L344 418 L348 407 L335 407 Q318 407,318 390Z"
          stroke="currentColor" strokeWidth="3" fill="none"
        />
        <line x1="335" y1="372" x2="376" y2="372" stroke="currentColor" strokeWidth="2.5" />
        <line x1="335" y1="384" x2="365" y2="384" stroke="currentColor" strokeWidth="2.5" />
      </g>

      {/* Gear — bottom center */}
      <g className="fi-5" opacity="0.25">
        <g transform="translate(300,462)" style={{ animation: "iconSpin 10s linear infinite", transformOrigin: "0 0" }}>
          <circle r="18" stroke="currentColor" strokeWidth="3" fill="none" />
          <circle r="7" stroke="currentColor" strokeWidth="2" fill="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="0" y1="-15" x2="0" y2="-21"
              stroke="currentColor" strokeWidth="4" strokeLinecap="round"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
      </g>

      {/* Target/bullseye — upper arc */}
      <g className="fi-1" opacity="0.25">
        <circle cx="316" cy="96" r="22" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="316" cy="96" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="316" cy="96" r="4" fill="currentColor" opacity="0.6" />
      </g>
    </svg>
  );
}
