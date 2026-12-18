"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { collage } from "@/content/hero";
import { asset } from "@/lib/site";
import "./Hero.css";

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="hi fade">{t("Hei, jeg er Khalid.")}</p>
          <h1>
            {t("Nysgjerrig på teknologi.")}{" "}{t("Sulten på")}{" "}
            <em>
              {t("utvikling.")}
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 14C40 4 90 2 197 9" />
              </svg>
            </em>
          </h1>
          <p className="lead fade">
            {t("Fullstack-utvikler med et ønske om å lære, utfordre meg selv og bygge løsninger som gjør en forskjell.")}
          </p>
          <div className="actions fade">
            <a className="btn" href="#prosjekter">{t("Se prosjektene")} <span aria-hidden="true">↓</span></a>
            <a className="btn btn-outline" href="#kontakt">{t("Ta kontakt")}</a>
            <a className="btn btn-cv" href={asset("/cv/khalid-hashi-cv.pdf")} download="Khalid-Hashi-CV.pdf">
              {t("Last ned CV")} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="collage" data-collage>
          {collage.map((image) => (
            <div key={image.src} className="layer" style={{ "--d": image.depth } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element -- statisk eksport, bildene er allerede optimalisert */}
              <img className={`${image.className}${image.phone ? " phone" : ""}`} src={asset(image.src)} alt={t(image.alt)} width={image.width} height={image.height} />
            </div>
          ))}
          <div className="layer" style={{ "--d": 30 } as React.CSSProperties}>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 150 150">
                <defs>
                  <path id="ring" d="M75 75m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0" />
                </defs>
                <text><textPath href="#ring">{t("ÅPEN FOR JOBB · FULLSTACK · OSLO ·")}</textPath></text>
              </svg>
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
