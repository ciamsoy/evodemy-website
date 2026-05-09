import PhoneMockup from "./PhoneMockup";

interface ServiceBlockProps {
  title: string;
  description: string;
  budget: string;
  imageSrc: string;
  variant: "light" | "dark" | "purple" | "gold";
  imagePosition?: "left" | "right";
}

const variantStyles = {
  light: {
    bg: "bg-white",
    text: "text-dark",
    textMuted: "text-dark/60",
    accent: "bg-gold",
  },
  dark: {
    bg: "bg-dark",
    text: "text-white",
    textMuted: "text-white/70",
    accent: "bg-gold",
  },
  purple: {
    bg: "bg-purple",
    text: "text-white",
    textMuted: "text-white/80",
    accent: "bg-gold",
  },
  gold: {
    bg: "bg-gradient-to-br from-gold to-gold-light",
    text: "text-dark",
    textMuted: "text-dark/70",
    accent: "bg-purple",
  },
};

export default function ServiceBlock({
  title,
  description,
  budget,
  imageSrc,
  variant,
  imagePosition = "right",
}: ServiceBlockProps) {
  const styles = variantStyles[variant];

  const textContent = (
    <div className="flex flex-col gap-6">
      <h3
        className={`text-3xl sm:text-4xl font-bold font-[var(--font-nunito)] uppercase tracking-wide ${styles.text}`}
      >
        {title}
      </h3>
      <div className={`w-12 h-1 ${styles.accent}`} />
      <p className={`text-lg leading-relaxed ${styles.textMuted}`}>
        {description}
      </p>
      <p className={`text-sm font-semibold ${styles.text} opacity-80`}>
        {budget}
      </p>
    </div>
  );

  const phoneContent = (
    <div className="flex justify-center">
      <PhoneMockup imageSrc={imageSrc} alt={title} />
    </div>
  );

  return (
    <section className={`py-20 ${styles.bg}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {imagePosition === "left" ? (
          <>
            {phoneContent}
            {textContent}
          </>
        ) : (
          <>
            {textContent}
            {phoneContent}
          </>
        )}
      </div>
    </section>
  );
}
