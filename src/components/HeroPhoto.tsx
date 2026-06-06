"use client";

import { useTranslations } from "next-intl";
import TypewriterText from "./TypewriterText";

export default function HeroPhoto() {
  const t = useTranslations("hero");
  const sentences = t.raw("sentences") as string[];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-purple-dark">
      <style>{`
        @keyframes heroImageDrift {
          0%, 100% { transform: scale(1.03) translate3d(0, 0, 0); }
          50% { transform: scale(1.07) translate3d(-1.2%, -0.8%, 0); }
        }

        @keyframes heroPanelFloat {
          0%, 100% { opacity: 0.74; transform: translate3d(0, 0, 0); }
          50% { opacity: 0.94; transform: translate3d(0, -12px, 0); }
        }

        @keyframes heroPulseLine {
          0%, 100% { opacity: 0.4; transform: scaleX(0.72); }
          50% { opacity: 1; transform: scaleX(1); }
        }

        @keyframes heroScan {
          0% { transform: translateX(-28%); opacity: 0; }
          20%, 70% { opacity: 0.6; }
          100% { transform: translateX(130%); opacity: 0; }
        }

        .hero-control-bg {
          animation: heroImageDrift 18s ease-in-out infinite;
        }

        .hero-panel {
          animation: heroPanelFloat 7s ease-in-out infinite;
        }

        .hero-panel:nth-child(2) {
          animation-delay: 1.1s;
        }

        .hero-panel:nth-child(3) {
          animation-delay: 2.2s;
        }

        .hero-pulse-line {
          animation: heroPulseLine 3.8s ease-in-out infinite;
          transform-origin: left center;
        }

        .hero-scan {
          animation: heroScan 8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-control-bg,
          .hero-panel,
          .hero-pulse-line,
          .hero-scan {
            animation: none;
          }
        }
      `}</style>

      <div
        className="hero-control-bg absolute -inset-4 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_38%,rgba(232,184,75,0.28),transparent_32%),linear-gradient(90deg,rgba(92,53,160,0.62)_0%,rgba(123,77,199,0.34)_48%,rgba(232,184,75,0.18)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(43,45,58,0.06)_0%,rgba(43,45,58,0)_54%,rgba(43,45,58,0.18)_100%)]" />

      <div className="absolute inset-y-0 right-0 hidden w-[58%] pointer-events-none lg:block">
        <div className="hero-panel absolute right-[9%] top-[19%] w-72 rounded-lg border border-white/30 bg-white/16 p-4 shadow-2xl shadow-purple/20 backdrop-blur-md">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-2 w-20 rounded-full bg-white/55" />
            <div className="h-2 w-10 rounded-full bg-gold" />
          </div>
          <div className="flex h-24 items-end gap-2">
            {[48, 68, 44, 82, 60, 92, 74].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t bg-white/55"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <span className="h-2 rounded-full bg-white/35" />
            <span className="h-2 rounded-full bg-white/35" />
            <span className="h-2 rounded-full bg-gold/80" />
          </div>
        </div>

        <div className="hero-panel absolute bottom-[22%] right-[23%] w-80 rounded-lg border border-white/28 bg-white/14 p-4 shadow-2xl shadow-gold/20 backdrop-blur-md">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-9 w-9 rounded-full border border-gold/70 bg-gold/25" />
            <div className="flex-1 space-y-2">
              <span className="block h-2 w-32 rounded-full bg-white/50" />
              <span className="block h-2 w-20 rounded-full bg-white/28" />
            </div>
          </div>
          <div className="space-y-3">
            {[82, 66, 92].map((width, index) => (
              <div key={index} className="h-3 overflow-hidden rounded-full bg-white/24">
                <div
                  className="hero-pulse-line h-full rounded-full bg-gradient-to-r from-white via-gold-light to-gold"
                  style={{ width: `${width}%`, animationDelay: `${index * 0.35}s` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="hero-panel absolute right-[4%] top-[52%] w-52 rounded-lg border border-white/28 bg-white/14 p-4 shadow-2xl shadow-purple/20 backdrop-blur-md">
          <div className="relative mx-auto mb-4 h-24 w-24 rounded-full border-[14px] border-white/35">
            <span className="absolute inset-[-14px] rounded-full border-[14px] border-r-gold border-t-gold/90 border-b-transparent border-l-transparent" />
            <span className="absolute inset-5 rounded-full bg-white/20" />
          </div>
          <div className="space-y-2">
            <span className="block h-2 rounded-full bg-white/45" />
            <span className="block h-2 w-3/4 rounded-full bg-white/28" />
          </div>
        </div>

        <div className="hero-scan absolute top-0 h-full w-32 bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
        <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white font-[var(--font-nunito)] leading-tight min-h-[1.2em] drop-shadow-2xl">
          <TypewriterText sentences={sentences} />
        </h1>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg
            className="w-5 h-5"
            style={{ animation: "float 2s ease-in-out infinite" }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
