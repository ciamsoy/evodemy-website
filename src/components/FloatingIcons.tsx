"use client";

/**
 * Animated floating background icons for the Evodemy character.
 * Arranged in a loose orbital arc around the character position.
 * Uses pure CSS animations — no JS libraries.
 */
export default function FloatingIcons({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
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

      {/* Bar chart — upper left near shoulder */}
      <g className="fi-3" opacity="0.30">
        <rect x="158" y="45" width="12" height="36" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <rect x="176" y="30" width="12" height="51" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <rect x="194" y="52" width="12" height="29" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
      </g>

      {/* Envelope — upper right */}
      <g className="fi-2" opacity="0.30">
        <rect x="285" y="92" width="60" height="42" rx="4" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M285 96l30 20 30-20" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Puzzle piece — left mid-upper */}
      <g className="fi-1" opacity="0.30">
        <rect x="148" y="168" width="34" height="34" rx="4" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M165 168 q0-8 8-8 q8 0 8 8" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M182 185 q8 0 8 8 q0 8-8 8" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Globe — right middle */}
      <g className="fi-4" opacity="0.30">
        <circle cx="345" cy="245" r="26" stroke="currentColor" strokeWidth="3" fill="none" />
        <ellipse cx="345" cy="245" rx="11" ry="26" stroke="currentColor" strokeWidth="2" fill="none" />
        <line x1="319" y1="245" x2="371" y2="245" stroke="currentColor" strokeWidth="2" />
        <line x1="345" y1="219" x2="345" y2="271" stroke="currentColor" strokeWidth="2" />
      </g>

      {/* Camera — left lower */}
      <g className="fi-3" opacity="0.30">
        <rect x="148" y="308" width="55" height="38" rx="5" stroke="currentColor" strokeWidth="3" fill="none" />
        <circle cx="175" cy="327" r="12" stroke="currentColor" strokeWidth="3" fill="none" />
        <rect x="163" y="301" width="22" height="8" rx="3" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Chat bubble — right lower */}
      <g className="fi-6" opacity="0.25">
        <path
          d="M285 350 Q285 333,302 333 L358 333 Q375 333,375 350 L375 368 Q375 385,358 385 L328 385 L316 396 L320 385 L302 385 Q285 385,285 368Z"
          stroke="currentColor" strokeWidth="3" fill="none"
        />
        <line x1="302" y1="350" x2="352" y2="350" stroke="currentColor" strokeWidth="2.5" />
        <line x1="302" y1="362" x2="340" y2="362" stroke="currentColor" strokeWidth="2.5" />
      </g>

      {/* Gear — bottom center */}
      <g className="fi-5" opacity="0.25">
        <g transform="translate(210,450)" style={{ animation: "iconSpin 10s linear infinite", transformOrigin: "0 0" }}>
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

      {/* Target/bullseye — bottom right */}
      <g className="fi-1" opacity="0.25">
        <circle cx="350" cy="445" r="22" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="350" cy="445" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="350" cy="445" r="4" fill="currentColor" opacity="0.6" />
      </g>
    </svg>
  );
}
