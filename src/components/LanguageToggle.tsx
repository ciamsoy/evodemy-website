"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LanguageToggle({ darkText = false }: { darkText?: boolean }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: "en" | "id") {
    router.replace(pathname, { locale: newLocale });
  }

  const inactiveClass = darkText
    ? "bg-dark/5 text-dark/60 hover:bg-dark/10 hover:text-dark"
    : "bg-white/20 text-white/80 hover:bg-white/30 hover:text-white";

  return (
    <div className="flex items-center gap-0.5 text-sm font-bold">
      <button
        onClick={() => switchLocale("id")}
        className={`px-3 py-1.5 rounded-l-full transition-colors ${
          locale === "id" ? "bg-purple text-white" : inactiveClass
        }`}
      >
        ID
      </button>
      <button
        onClick={() => switchLocale("en")}
        className={`px-3 py-1.5 rounded-r-full transition-colors ${
          locale === "en" ? "bg-purple text-white" : inactiveClass
        }`}
      >
        EN
      </button>
    </div>
  );
}
