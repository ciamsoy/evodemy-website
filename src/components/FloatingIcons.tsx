"use client";

/**
 * Animated floating background icons for the Evodemy character.
 * Positioned to cluster around the right side (behind the character).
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

      {/* Puzzle piece — top left area */}
      <g className="fi-1" opacity="0.35">
        <path
          d="M60 80h25v12c0 6-9 6-9 0v-2h-7v2c0 6-9 6-9 0v-12zm0 25h25v-12c0-6 9-6 9 0v2h7v-2c0-6 9-6 9 0v12h-25"
          stroke="currentColor" strokeWidth="3" fill="none"
          transform="scale(1.3)"
        />
      </g>

      {/* Envelope — top right */}
      <g className="fi-2" opacity="0.30">
        <rect x="290" y="50" width="60" height="42" rx="4" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M290 54l30 22 30-22" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Camera — mid left */}
      <g className="fi-3" opacity="0.30">
        <rect x="30" y="230" width="55" height="38" rx="5" stroke="currentColor" strokeWidth="3" fill="none" />
        <circle cx="57" cy="249" r="12" stroke="currentColor" strokeWidth="3" fill="none" />
        <rect x="45" y="223" width="22" height="8" rx="3" stroke="currentColor" strokeWidth="3" fill="none" />
      </g>

      {/* Globe — right side */}
      <g className="fi-4" opacity="0.30">
        <circle cx="360" cy="260" r="28" stroke="currentColor" strokeWidth="3" fill="none" />
        <ellipse cx="360" cy="260" rx="12" ry="28" stroke="currentColor" strokeWidth="2" fill="none" />
        <line x1="332" y1="260" x2="388" y2="260" stroke="currentColor" strokeWidth="2" />
        <line x1="360" y1="232" x2="360" y2="288" stroke="currentColor" strokeWidth="2" />
      </g>

      {/* Gear — bottom left */}
      <g className="fi-5" opacity="0.25">
        <g transform="translate(80,400)" style={{ animation: "iconSpin 10s linear infinite", transformOrigin: "0 0" }}>
          <circle r="20" stroke="currentColor" strokeWidth="3" fill="none" />
          <circle r="8" stroke="currentColor" strokeWidth="2" fill="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="0" y1="-17" x2="0" y2="-24"
              stroke="currentColor" strokeWidth="4" strokeLinecap="round"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
      </g>

      {/* Chat bubble — bottom right */}
      <g className="fi-6" opacity="0.25">
        <path
          d="M300 380 Q300 362,318 362 L370 362 Q388 362,388 380 L388 398 Q388 416,370 416 L340 416 L328 428 L332 416 L318 416 Q300 416,300 398Z"
          stroke="currentColor" strokeWidth="3" fill="none"
        />
        <line x1="318" y1="380" x2="365" y2="380" stroke="currentColor" strokeWidth="2.5" />
        <line x1="318" y1="392" x2="355" y2="392" stroke="currentColor" strokeWidth="2.5" />
        <line x1="318" y1="404" x2="340" y2="404" stroke="currentColor" strokeWidth="2.5" />
      </g>

      {/* Bar chart — center top */}
      <g className="fi-3" opacity="0.25">
        <rect x="180" y="40" width="14" height="40" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <rect x="200" y="25" width="14" height="55" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <rect x="220" y="48" width="14" height="32" rx="3" stroke="currentColor" strokeWidth="2.5" fill="none" />
      </g>

      {/* Target/bullseye — bottom center */}
      <g className="fi-1" opacity="0.25">
        <circle cx="200" cy="440" r="22" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="200" cy="440" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="200" cy="440" r="4" fill="currentColor" opacity="0.6" />
      </g>
    </svg>
  );
}
