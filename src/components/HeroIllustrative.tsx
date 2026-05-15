"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import TypewriterText from "./TypewriterText";
import Character from "./Character";

export default function HeroIllustrative() {
  useEffect(() => {
    document.body.dataset.heroTheme = "light";
    return () => { delete document.body.dataset.heroTheme; };
  }, []);
  const t = useTranslations("hero");
  const tCta = useTranslations("cta");
  const sentences = t.raw("sentences") as string[];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-offwhite">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-purple/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-dark font-[var(--font-nunito)] leading-tight min-h-[2.4em]">
            <TypewriterText
              sentences={sentences}
            />
          </h1>
          <p className="text-lg text-dark/60 max-w-lg">
            Digital Advertising Agency — Surabaya, Indonesia
          </p>
          <div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-purple text-white rounded-full font-semibold text-lg hover:bg-purple-dark transition-colors shadow-lg shadow-purple/25"
            >
              {tCta("button")}
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end items-end max-h-[500px] overflow-hidden">
          <Character pose="coffee" showIcons className="w-56 md:w-64 lg:w-72" />
        </div>
      </div>
    </section>
  );
}
