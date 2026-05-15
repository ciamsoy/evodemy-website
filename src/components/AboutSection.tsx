import { useTranslations } from "next-intl";
import Character from "./Character";
import FloatingIcons from "./FloatingIcons";

export default function AboutSection() {
  const t = useTranslations("about");

  return (
    <section id="about" className="relative py-24 lg:py-0 bg-offwhite overflow-hidden">
      <FloatingIcons className="text-purple/30" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
        <div className="flex flex-col gap-6 py-8 lg:py-20 reveal">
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

        <div className="hidden lg:flex justify-end items-end">
          <Character pose="coffee" className="w-64" />
        </div>
      </div>
    </section>
  );
}
