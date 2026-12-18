"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { aboutText, education, skills } from "@/content/about";
import { asset } from "@/lib/site";
import "./About.css";

export function About() {
  const { t } = useLanguage();
  return (
    <section className="about" id="om" aria-labelledby="om-tittel">
      <div className="wrap about-grid">
        <div className="portrait">
          {/* eslint-disable-next-line @next/next/no-img-element -- statisk eksport */}
          <img
            src={asset("/img/khalid.webp")}
            alt={t("Khalid Hashi smiler, i mørkeblå dressjakke og lyseblå skjorte")}
            width={535}
            height={640}
          />
        </div>
        <div>
          <h2 id="om-tittel">{t("Litt om meg")}</h2>
          {aboutText.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{t(paragraph)}</p>
          ))}

          <h3>{t("Utdanning")}</h3>
          <ul className="education">
            {education.map((e) => (
              <li key={e.degree}>
                <b>{t(e.degree)}</b>
                <span>{t(e.school)}</span>
                <span className="specialization">
                  {t("Spesialisering:")} {t(e.specialization)}
                </span>
                <i>
                  {e.from}–{e.to}
                </i>
              </li>
            ))}
          </ul>

          <h3>{t("Verktøy og teknologier")}</h3>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{t(s.area)}</dt>
                <dd>{t(s.items)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
