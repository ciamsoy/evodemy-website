import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PrivacyPolicyContent />;
}

function PrivacyPolicyContent() {
  const t = useTranslations("privacyPolicy");

  const sections = [
    "informationCollected",
    "howWeUse",
    "dataSharing",
    "cookies",
    "dataRetention",
    "yourRights",
    "thirdPartyLinks",
    "changes",
    "contact",
  ] as const;

  return (
    <>
      <section className="bg-purple pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-[var(--font-nunito)]">
            {t("title")}
          </h1>
          <p className="mt-4 text-white/70 text-sm">{t("lastUpdated")}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
          <p className="text-lg text-dark/70 leading-relaxed">{t("intro")}</p>

          {sections.map((key) => (
            <div key={key}>
              <h2 className="text-2xl font-bold text-dark font-[var(--font-nunito)] mb-3">
                {t(`${key}.title`)}
              </h2>
              <p className="text-dark/70 leading-relaxed">{t(`${key}.body`)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
