"use client";

import { useState, useEffect, useCallback, Fragment } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";

const services = [
  {
    key: "meta" as const,
    imageSrc: "/images/service-meta-transparent.png",
    accent: "#1877F2",
    accentLight: "rgba(24,119,242,0.10)",
    accentMid: "rgba(24,119,242,0.25)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.93 3.78-3.93 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
      </svg>
    ),
    label: "Meta",
  },
  {
    key: "tiktok" as const,
    imageSrc: "/images/service-tiktok-transparent.png",
    accent: "#EE1D52",
    accentLight: "rgba(238,29,82,0.10)",
    accentMid: "rgba(238,29,82,0.25)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46 6.3 6.3 0 001.86-4.49V8.77a8.28 8.28 0 004.72 1.48V6.8a4.84 4.84 0 01-1-.11z" />
      </svg>
    ),
    label: "TikTok",
  },
  {
    key: "google" as const,
    imageSrc: "/images/service-google-transparent.png",
    accent: "#F4B400",
    accentLight: "rgba(244,180,0,0.10)",
    accentMid: "rgba(244,180,0,0.25)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
      </svg>
    ),
    label: "Google",
  },
  {
    key: "fooddelivery" as const,
    imageSrc: "/images/service-fooddelivery-transparent.png",
    accent: "#00B14F",
    accentLight: "rgba(0,177,79,0.10)",
    accentMid: "rgba(0,177,79,0.25)",
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        {/* Fork — three tines + handle */}
        <rect x="5.5" y="2" width="1.4" height="5.5" rx="0.7" />
        <rect x="7.3" y="2" width="1.4" height="5.5" rx="0.7" />
        <rect x="9.1" y="2" width="1.4" height="5.5" rx="0.7" />
        <rect x="6.7" y="7" width="2.6" height="13.5" rx="1.3" />
        {/* Spoon — round bowl + handle */}
        <ellipse cx="16.2" cy="5.5" rx="2.4" ry="3.3" />
        <rect x="15.3" y="8.5" width="1.8" height="12" rx="0.9" />
      </svg>
    ),
    label: "Food Delivery",
  },
  {
    key: "marketplace" as const,
    imageSrc: "/images/service-marketplace-transparent.png",
    accent: "#EE4D2D",
    accentLight: "rgba(238,77,45,0.10)",
    accentMid: "rgba(238,77,45,0.25)",
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M8.5 8.5V7a3.5 3.5 0 017 0v1.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path fillRule="evenodd" d="M3 8.5h18l-1.4 12a1.5 1.5 0 01-1.5 1.5H5.9A1.5 1.5 0 014.4 20.5L3 8.5z m9 2c-1.1 0-2.1.35-2.8.95-.7.6-1.1 1.4-1.1 2.25 0 .7.25 1.3.7 1.8.45.5 1.1.85 1.85 1.1l1.5.45c.55.15.95.35 1.2.6.25.2.35.5.35.8 0 .4-.2.7-.5.95-.35.25-.85.4-1.4.4-.7 0-1.25-.2-1.6-.5-.3-.25-.5-.55-.55-.9h-1.5c.05.7.35 1.35.95 1.85.65.5 1.55.8 2.65.8 1.15 0 2.1-.3 2.8-.9.7-.6 1.05-1.35 1.05-2.2 0-.75-.25-1.35-.75-1.85-.5-.5-1.2-.85-2.05-1.1l-1.4-.4c-.5-.15-.85-.35-1.1-.55-.2-.2-.3-.45-.3-.75 0-.35.15-.65.5-.9.3-.2.75-.35 1.3-.35.55 0 1 .15 1.3.4.3.25.45.55.5.85h1.5c-.1-.7-.4-1.3-1-1.75-.6-.5-1.4-.75-2.35-.75z" />
      </svg>
    ),
    label: "Shopee",
  },
];

function BoldText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-dark/90">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

const CYCLE_DURATION = 5000;

export default function ServicesSection() {
  const t = useTranslations("services");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const goToService = useCallback(
    (index: number) => {
      if (index === activeIndex) return;
      setIsTransitioning(true);
      setExpandedService(null);
      setTimeout(() => {
        setActiveIndex(index);
        setProgress(0);
        setTimeout(() => setIsTransitioning(false), 50);
      }, 200);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (isPaused || expandedService) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          const nextIndex = (activeIndex + 1) % services.length;
          goToService(nextIndex);
          return 0;
        }
        return prev + 100 / (CYCLE_DURATION / 50);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isPaused, activeIndex, goToService, expandedService]);

  const active = services[activeIndex];
  const isExpanded = expandedService === active.key;
  const detailParagraphs = t.raw(`${active.key}.detail`) as string[];

  const toggleDetail = () => {
    if (isExpanded) {
      setExpandedService(null);
    } else {
      setExpandedService(active.key);
      setIsPaused(true);
    }
  };

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 overflow-x-clip transition-colors duration-700"
      style={{ backgroundColor: active.accentLight }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!expandedService) setIsPaused(false);
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] opacity-30 transition-all duration-700 pointer-events-none"
        style={{ backgroundColor: active.accent }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-dark/50 mb-3">
            {t("subtitle")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark font-[var(--font-nunito)]">
            {t("title")}
          </h2>
        </div>

        <div className="flex gap-2 sm:gap-3 mb-16 overflow-x-auto sm:justify-center pb-1 -mx-6 px-6 sm:mx-0 sm:px-0 scrollbar-hide">
          {services.map((service, i) => (
            <button
              key={service.key}
              onClick={() => goToService(i)}
              className={`
                relative flex shrink-0 items-center gap-2 px-4 sm:px-6 py-3 rounded-full font-semibold text-sm sm:text-base
                transition-all duration-300 overflow-hidden whitespace-nowrap
                ${
                  i === activeIndex
                    ? "text-white shadow-lg scale-105"
                    : "text-dark/60 bg-white/60 hover:bg-white/80 backdrop-blur-sm"
                }
              `}
              style={
                i === activeIndex
                  ? { backgroundColor: active.accent }
                  : undefined
              }
            >
              {i === activeIndex && (
                <div
                  className="absolute inset-0 bg-white/20 origin-left transition-none"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              )}
              <span className="relative z-10 hidden sm:block">{service.icon}</span>
              <span className="relative z-10">{service.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-stretch">
          <div className="flex justify-center order-1 lg:order-none lg:self-stretch lg:items-start">
            <div className={`lg:sticky transition-all duration-500 ${isExpanded ? "lg:top-48" : "lg:top-28"}`}>
              <div
                className={`transition-all duration-300 ${
                  isTransitioning
                    ? "opacity-0 translate-x-[-20px]"
                    : "opacity-100 translate-x-0"
                }`}
              >
                <div className="relative">
                  <div className="absolute inset-0 -inset-x-16 -inset-y-8 pointer-events-none" style={{ color: active.accent }}>
                    <svg className="absolute top-4 -left-12 w-10 h-10 opacity-20 animate-[serviceFloat1_3.5s_ease-in-out_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="12" width="4" height="9" rx="1" />
                      <rect x="10" y="6" width="4" height="15" rx="1" />
                      <rect x="17" y="9" width="4" height="12" rx="1" />
                    </svg>
                    <svg className="absolute top-16 -right-10 w-9 h-9 opacity-15 animate-[serviceFloat2_4s_ease-in-out_infinite_0.8s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <circle cx="12" cy="12" r="6" />
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                    </svg>
                    <svg className="absolute bottom-24 -left-14 w-10 h-10 opacity-20 animate-[serviceFloat3_3s_ease-in-out_infinite_0.4s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 3v18l-7-4H5a2 2 0 01-2-2V9a2 2 0 012-2h6l7-4z" />
                      <path d="M21 9a3 3 0 010 6" />
                    </svg>
                    <svg className="absolute bottom-12 -right-12 w-8 h-8 opacity-15 animate-[serviceFloat4_4.5s_ease-in-out_infinite_1.2s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4l7.07 17 2.51-7.39L21 11.07z" />
                      <path d="M13.5 13.5L20 20" />
                    </svg>
                    <svg className="absolute top-1/3 -left-10 w-7 h-7 opacity-15 animate-[serviceFloat2_5s_ease-in-out_infinite_2s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                    </svg>
                    <svg className="absolute top-1/2 -right-8 w-8 h-8 opacity-15 animate-[serviceFloat1_3.8s_ease-in-out_infinite_0.6s]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v12m-3-9a3 3 0 003 3 3 3 0 003-3M9 15a3 3 0 003 3 3 3 0 003-3" />
                    </svg>
                  </div>

                <div
                  className="absolute -top-4 -right-4 w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center z-20 transition-colors duration-700"
                  style={{
                    backgroundColor: active.accent,
                    color: "white",
                  }}
                >
                  {active.icon}
                </div>

                <div className="relative mx-auto w-[320px] max-w-full sm:w-[380px] lg:w-[430px]">
                  <div className="relative aspect-square">
                    <Image
                      src={active.imageSrc}
                      alt={t(`${active.key}.title`)}
                      fill
                      className="object-contain drop-shadow-2xl"
                      sizes="(min-width: 1024px) 430px, min(100vw - 48px, 430px)"
                      priority={activeIndex === 0}
                    />
                  </div>
                </div>

                <div
                  className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full border-4 opacity-20 pointer-events-none transition-colors duration-700"
                  style={{ borderColor: active.accent }}
                />
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-300 text-center lg:text-left ${
              isTransitioning
                ? "opacity-0 translate-y-[10px]"
                : "opacity-100 translate-y-0"
            }`}
          >
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-700"
                style={{ backgroundColor: active.accentMid, color: active.accent }}
              >
                {active.icon}
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-[var(--font-nunito)] text-dark">
                {t(`${active.key}.title`)}
              </h3>
            </div>

            <div
              className="w-12 h-1 mb-6 rounded-full mx-auto lg:mx-0 transition-colors duration-700"
              style={{ backgroundColor: active.accent }}
            />

            <p className="text-lg text-dark/70 leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0">
              <BoldText text={t(`${active.key}.description`)} />
            </p>

            <p
              className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-colors duration-700"
              style={{
                backgroundColor: active.accentMid,
                color: active.accent,
              }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {t(`${active.key}.budget`)}
            </p>

            <p className="flex items-center gap-1.5 text-xs text-dark/40 mt-2 max-w-lg mx-auto lg:mx-0">
              <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10" />
                <path strokeLinecap="round" d="M12 8h.01M12 11v5" />
              </svg>
              {t("budgetDisclaimer")}
            </p>

            {/* Expandable detail toggle */}
            <div className="mt-6">
              <button
                onClick={toggleDetail}
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-300 hover:opacity-80"
                style={{ color: active.accent }}
              >
                {isExpanded ? t("showLess") : t("showMore")}
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  isExpanded ? "max-h-[2000px] opacity-100 mt-6" : "max-h-0 opacity-0"
                }`}
              >
                <div className="border-l-4 pl-5 space-y-4 max-w-lg mx-auto lg:mx-0 text-left" style={{ borderColor: active.accent + "40" }}>
                  <h4
                    className="text-xl font-bold font-[var(--font-nunito)] text-dark"
                  >
                    {t(`${active.key}.detailHeading`)}
                  </h4>
                  {detailParagraphs.map((paragraph, i) => (
                    <p key={i} className="text-base text-dark/65 leading-relaxed">
                      <BoldText text={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-10 lg:hidden">
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => goToService(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-6" : "bg-dark/20"
              }`}
              style={
                i === activeIndex
                  ? { backgroundColor: active.accent }
                  : undefined
              }
              aria-label={`Go to service ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
