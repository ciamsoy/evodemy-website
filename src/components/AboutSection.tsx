import { useTranslations } from "next-intl";
import Character from "./Character";

function QuietCharacterVisual() {
  return (
    <div className="relative min-h-[420px] overflow-hidden sm:min-h-[520px] lg:min-h-[600px]">
      <div className="absolute inset-y-[6%] right-[8%] w-[68%] rounded-[2.5rem] bg-[#f4ead2]" aria-hidden="true" />
      <div className="absolute bottom-[8%] right-[2%] top-[15%] w-px bg-purple/12" aria-hidden="true" />
      <div className="absolute left-[8%] top-[16%] flex items-center gap-3 text-purple/45" aria-hidden="true">
        <span className="h-px w-12 bg-current" />
        <span className="text-[0.62rem] font-bold tracking-[0.22em]">2014</span>
      </div>
      <svg viewBox="0 0 560 600" fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full text-purple/[0.07]">
        <path d="M120 148h328M120 214h328M120 280h328M120 346h328M120 412h328" stroke="currentColor" />
        <path d="M198 104v378M280 104v378M362 104v378" stroke="currentColor" />
      </svg>
      <div className="absolute bottom-0 left-[54%] w-[48%] -translate-x-1/2 sm:w-[42%] lg:w-[46%]">
        <Character pose="coffee" />
      </div>
      <div className="absolute bottom-0 left-[18%] right-[5%] h-px bg-purple/16" aria-hidden="true" />
    </div>
  );
}

export default function AboutSection() {
  const t = useTranslations("about");

  const copy = (
    <div className="reveal">
      <p className="mb-6 inline-flex rounded-full bg-purple/[0.06] px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-purple">
        {t("title")}
      </p>
      <h2 className="max-w-[12ch] text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-dark font-[var(--font-nunito)] sm:text-5xl lg:text-6xl">
        {t("title")}
      </h2>
      <div className="my-8 h-1 w-14 bg-gold" />
      <div className="max-w-[36rem] space-y-6 text-base leading-relaxed text-dark/70 sm:text-lg">
        <p>{t("description1")}</p>
        <p>{t("description2")}</p>
      </div>
    </div>
  );

  return (
    <section id="about" className="relative overflow-hidden bg-offwhite px-4 py-16 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
        {copy}
        <div className="reveal">
          <QuietCharacterVisual />
        </div>
      </div>
    </section>
  );
}
