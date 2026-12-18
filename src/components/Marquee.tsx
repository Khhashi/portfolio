"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { tech } from "@/content/tech";
import "./Marquee.css";

/** Rullende bånd med teknologier. Listen vises to ganger, så rullingen ser sammenhengende ut. */
export function Marquee() {
  const { t } = useLanguage();
  const row = (hidden: boolean) => (
    <span aria-hidden={hidden || undefined}>
      {tech.map((name) => (
        <span key={name} className="item">
          {t(name)}
          <i />
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee-clip">
      <div className="marquee" role="region" aria-label={t("Teknologier jeg bruker")}>
        <div>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
