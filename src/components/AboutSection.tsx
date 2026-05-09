import { useTranslations } from "next-intl";
import Image from "next/image";

export default function AboutSection() {
  const t = useTranslations("about");

  return (
    <section id="about" className="relative py-24 bg-white overflow-hidden">
      {/* Angled gold accent divider at top */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gold -skew-y-2 -translate-y-12" />

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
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

        <div className="flex justify-center lg:justify-end">
          <div className="relative w-64 h-80 md:w-80 md:h-96">
            <Image
              src="/images/character.png"
              alt="Evodemy character illustration"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
