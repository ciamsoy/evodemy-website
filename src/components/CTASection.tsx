import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Character from "./Character";

export default function CTASection() {
  const t = useTranslations("cta");

  return (
    <section className="bg-offwhite px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl rounded-[2.75rem] bg-purple/8 p-1.5 ring-1 ring-purple/10 reveal">
        <div className="relative overflow-hidden rounded-[calc(2.75rem-0.375rem)] bg-[#251a38] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_34px_110px_rgba(39,25,58,0.18)]">
          <div className="grid lg:min-h-[560px] lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative z-10 flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
              <p className="mb-6 w-fit rounded-full bg-white/8 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-gold">
                Evodemy
              </p>
              <h2 className="max-w-[12ch] text-4xl font-bold leading-[1.02] tracking-[-0.04em] text-white font-[var(--font-nunito)] sm:text-5xl lg:text-6xl">
                {t("title")}
              </h2>
              <div className="my-8 h-1 w-14 bg-gold" />
              <p className="max-w-[34rem] text-base leading-relaxed text-white/65 sm:text-lg">
                {t("description")}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-between gap-5 rounded-full bg-gold py-2.5 pl-6 pr-2.5 text-base font-bold text-dark transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-gold-light active:scale-[0.98]"
                >
                  {t("button")}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-dark/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105" aria-hidden="true">↗</span>
                </Link>
                <a
                  href="https://wa.me/6282122211935?text=Hi%20Evodemy%2C%20saya%20tertarik%20untuk%20beriklan.%20(from%20website)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-5 rounded-full bg-white/8 py-2.5 pl-6 pr-2.5 text-base font-bold text-white ring-1 ring-white/10 transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/14 active:scale-[0.98]"
                >
                  {t("whatsapp")}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-px group-hover:scale-105">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            <div className="relative min-h-[390px] overflow-hidden lg:min-h-full">
              <div
                className="absolute inset-0 bg-[linear-gradient(145deg,#f0c85c_0%,#e8b84b_58%,#c98b2d_100%)]"
                style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)" }}
                aria-hidden="true"
              />
              <div className="absolute inset-y-[9%] right-[8%] w-[44%] border-x border-white/25" aria-hidden="true" />
              <div className="absolute right-[9%] top-[12%] flex items-end gap-1.5 text-dark/25" aria-hidden="true">
                <span className="block h-5 w-1.5 rounded-full bg-current" />
                <span className="block h-9 w-1.5 rounded-full bg-current" />
                <span className="block h-14 w-1.5 rounded-full bg-current" />
                <span className="block h-8 w-1.5 rounded-full bg-white/45" />
              </div>
              <div className="absolute bottom-0 left-[57%] w-[44%] -translate-x-1/2 sm:w-[38%] lg:w-[46%]">
                <Character pose="standing" />
              </div>
              <div className="absolute bottom-0 left-[8%] right-[8%] h-px bg-dark/20" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
