import { useTranslations } from "next-intl";
import ServiceBlock from "./ServiceBlock";

export default function ServicesSection() {
  const t = useTranslations("services");

  const services = [
    {
      key: "meta" as const,
      imageSrc: "/images/meta-ads.png",
      variant: "light" as const,
      imagePosition: "right" as const,
    },
    {
      key: "tiktok" as const,
      imageSrc: "/images/tiktok-ads.png",
      variant: "purple" as const,
      imagePosition: "left" as const,
    },
    {
      key: "google" as const,
      imageSrc: "/images/google-ads.png",
      variant: "light" as const,
      imagePosition: "right" as const,
    },
    {
      key: "marketplace" as const,
      imageSrc: "/images/marketplace-ads.png",
      variant: "dark" as const,
      imagePosition: "left" as const,
    },
  ];

  return (
    <div id="services">
      {services.map((service) => (
        <ServiceBlock
          key={service.key}
          title={t(`${service.key}.title`)}
          description={t(`${service.key}.description`)}
          budget={t(`${service.key}.budget`)}
          imageSrc={service.imageSrc}
          variant={service.variant}
          imagePosition={service.imagePosition}
        />
      ))}
    </div>
  );
}
