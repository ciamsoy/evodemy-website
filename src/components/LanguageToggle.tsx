"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: "en" | "id") {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      <button
        onClick={() => switchLocale("id")}
        className={`px-2 py-1 rounded transition-colors ${
          locale === "id"
            ? "bg-purple text-white"
            : "text-dark/60 hover:text-dark"
        }`}
      >
        ID
      </button>
      <span className="text-dark/30">/</span>
      <button
        onClick={() => switchLocale("en")}
        className={`px-2 py-1 rounded transition-colors ${
          locale === "en"
            ? "bg-purple text-white"
            : "text-dark/60 hover:text-dark"
        }`}
      >
        EN
      </button>
    </div>
  );
}
