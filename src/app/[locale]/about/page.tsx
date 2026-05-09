import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AboutContent />;
}

function AboutContent() {
  const t = useTranslations("aboutPage");

  return (
    <>
      <section className="relative bg-purple pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative w-72 h-80 md:w-96 md:h-[440px]">
              <Image
                src="/images/character.png"
                alt="Evodemy character"
                fill
                sizes="(max-width: 768px) 288px, 384px"
                className="object-contain"
                priority
              />
            </div>
          </div>
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white font-[var(--font-nunito)]">
              {t("title")}
            </h1>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 flex flex-col gap-6">
            {(["p1", "p2", "p3", "p4"] as const).map((key) => (
              <p key={key} className="text-lg text-dark/70 leading-relaxed">
                {t(key)}
              </p>
            ))}
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-48 h-[500px]">
              <Image
                src="/images/character-about.png"
                alt="Evodemy"
                fill
                sizes="192px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
