"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import LanguageToggle from "./LanguageToggle";

export default function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightHero, setLightHero] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }
    function checkHeroTheme() {
      setLightHero(document.body.dataset.heroTheme === "light");
    }
    handleScroll();
    checkHeroTheme();
    const raf = requestAnimationFrame(checkHeroTheme);
    const observer = new MutationObserver(checkHeroTheme);
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-hero-theme"] });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const useDarkText = scrolled || lightHero;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm"
          : lightHero
            ? "bg-offwhite/80 backdrop-blur-sm"
            : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={useDarkText ? "/images/logo.png" : "/images/logo-white.png"}
            alt="Evodemy"
            width={240}
            height={82}
            className="h-10 md:h-12 w-auto"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { href: "/#about", label: t("about") },
            { href: "/#services", label: t("services") },
            { href: "/contact", label: t("contact") },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                useDarkText
                  ? "text-dark hover:text-purple"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <LanguageToggle darkText={useDarkText} />
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 transition-all ${
              useDarkText ? "bg-dark" : "bg-white"
            } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all ${
              useDarkText ? "bg-dark" : "bg-white"
            } ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 transition-all ${
              useDarkText ? "bg-dark" : "bg-white"
            } ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {[
              { href: "/#about", label: t("about") },
              { href: "/#services", label: t("services") },
              { href: "/contact", label: t("contact") },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-dark font-medium py-2"
              >
                {link.label}
              </Link>
            ))}
            <LanguageToggle darkText />
          </nav>
        </div>
      )}
    </header>
  );
}
