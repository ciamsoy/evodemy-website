import { useTranslations } from "next-intl";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-dark text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="flex flex-col gap-4">
            <Image
              src="/images/logo-white.png"
              alt="Evodemy"
              width={140}
              height={35}
              className="h-8 w-auto"
            />
            <p className="text-sm text-white/50 max-w-xs">
              Digital Advertising Agency — Surabaya, Indonesia
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href="https://instagram.com/evodemy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {t("instagram")}: @evodemy
            </a>
            <a
              href="https://wa.me/6282122211935"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              {t("whatsapp")}: +62 821-2221-1935
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/40">
          &copy; {new Date().getFullYear()} Evodemy. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
