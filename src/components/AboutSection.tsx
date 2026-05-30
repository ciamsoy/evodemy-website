import { useTranslations } from "next-intl";
import Character from "./Character";
import FloatingIcons from "./FloatingIcons";

export default function AboutSection() {
  const t = useTranslations("about");

  return (
    <section id="about" className="relative bg-offwhite">

      {/* ── Mobile: purple header band ── */}
      <div className="relative lg:hidden bg-purple px-6 overflow-x-hidden flex items-center" style={{ minHeight: "280px" }}>
        {/* Floating icons */}
        <FloatingIcons className="text-white/25" />

        {/* Character: anchored to bottom, inset enough that the illustration doesn't clip */}
        <div className="absolute bottom-0 right-4 w-36 z-10 pointer-events-none">
          <Character pose="coffee" />
        </div>

        {/* Section label + title — vertically centered */}
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
            {t("title")}
          </p>
          <h2 className="text-3xl font-bold text-white font-[var(--font-nunito)]">
            {t("title")}
          </h2>
        </div>
      </div>

      {/* ── Mobile: content below the band ── */}
      <div className="lg:hidden px-6 py-8 reveal">
        <div className="w-10 h-1 bg-gold mb-6" />
        <p className="text-base text-dark/70 leading-relaxed mb-5">
          {t("description1")}
        </p>
        <p className="text-base text-dark/70 leading-relaxed">
          {t("description2")}
        </p>
      </div>

      {/* ── Desktop: original layout ── */}
      <div className="relative z-10 hidden lg:grid max-w-7xl mx-auto px-6 grid-cols-2 gap-12 items-end">
        <FloatingIcons className="text-purple/30" />
        <div className="flex flex-col gap-6 py-20 reveal">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold mb-4">
            {t("title")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark font-[var(--font-nunito)] mb-2">
            {t("title")}
          </h2>
          <div className="w-12 h-1 bg-gold mb-8" />
          <p className="text-lg text-dark/70 leading-relaxed mb-6">
            {t("description1")}
          </p>
          <p className="text-lg text-dark/70 leading-relaxed">
            {t("description2")}
          </p>
        </div>

        <div className="flex justify-end items-end pr-2">
          <Character pose="coffee" className="w-72" />
        </div>
      </div>

    </section>
  );
}
