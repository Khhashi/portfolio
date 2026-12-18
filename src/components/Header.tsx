"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useEffect } from "react";
import "./Header.css";

const links = [
  { href: "#prosjekter", label: "Prosjekter" },
  { href: "#om", label: "Om meg" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Header() {
  const { language, t, setLanguage } = useLanguage();
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Khalid Hashi – Portfolio" : "Khalid Hashi – portefølje";
    document.querySelector('meta[name="description"]')?.setAttribute("content", language === "en" ? "Full-stack developer in Oslo. Websites built with React, Next.js, TypeScript and .NET." : "Fullstack-utvikler i Oslo. Nettsider med React, Next.js, TypeScript og .NET.");
  }, [language]);

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href="#top" aria-label={t("Til toppen")}>
          kh<b>.</b>
        </a>
        <div className="header-actions">
          <nav aria-label={t("Hovedmeny")}>
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {t(link.label)}
              </a>
            ))}
          </nav>
          <button className="language-switch" type="button" onClick={() => setLanguage(language === "no" ? "en" : "no")} lang={language === "no" ? "en" : "no"} aria-label={language === "no" ? "English" : "Norsk"}>
            {language === "no" ? "EN" : "NO"}
          </button>
        </div>
      </div>
    </header>
  );
}
