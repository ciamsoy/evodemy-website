import { setRequestLocale } from "next-intl/server";
import HeroPhoto from "@/components/HeroPhoto";
import HeroIllustrative from "@/components/HeroIllustrative";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import CTASection from "@/components/CTASection";

interface HomePageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ variant?: string }>;
}

export default async function HomePage({ params, searchParams }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { variant } = await searchParams;
  const useIllustrativeHero = variant === "b";

  return (
    <>
      {useIllustrativeHero ? <HeroIllustrative /> : <HeroPhoto />}
      <AboutSection />
      <ServicesSection />
      <CTASection />
    </>
  );
}
