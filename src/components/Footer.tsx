import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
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
              width={240}
              height={82}
              className="w-40"
            />
            <p className="text-sm font-semibold text-white/80 max-w-xs">
              {t("companyName")}
            </p>
            <p className="text-sm text-white/50 max-w-xs">
              Digital Advertising Agency — Surabaya, Indonesia
            </p>
            <address className="not-italic text-sm text-white/40 leading-relaxed max-w-xs">
              Jl. Imam Bonjol No.27, DR. Soetomo,<br />
              Kec. Tegalsari, Surabaya,<br />
              Jawa Timur 60264
            </address>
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
            <a
              href="tel:+6281805023578"
              className="hover:text-white transition-colors"
            >
              {t("alternatePhone")}: {t("alternatePhoneNumber")}
            </a>
            <a
              href="mailto:contact@evodemy.id"
              className="hover:text-white transition-colors"
            >
              {t("email")}: {t("emailAddress")}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/40">
          <span>&copy; {new Date().getFullYear()} Evodemy. {t("rights")}</span>
          <Link href="/privacy-policy" className="hover:text-white/70 transition-colors">
            {t("privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
