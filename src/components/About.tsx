import { aboutText, education, skills } from "@/content/about";
import { asset } from "@/lib/site";
import "./About.css";

export function About() {
  return (
    <section className="about" id="om" aria-labelledby="om-tittel">
      <div className="wrap about-grid">
        <div className="portrait">
          {/* eslint-disable-next-line @next/next/no-img-element -- statisk eksport */}
          <img
            src={asset("/img/khalid.webp")}
            alt="Khalid Hashi smiler, i mørkeblå dressjakke og lyseblå skjorte"
            width={535}
            height={640}
          />
        </div>
        <div>
          <h2 id="om-tittel">Litt om meg</h2>
          {aboutText.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}

          <h3>Utdanning</h3>
          <ul className="education">
            {education.map((e) => (
              <li key={e.degree}>
                <b>{e.degree}</b>
                <span>{e.school}</span>
                <span className="specialization">
                  Spesialisering: {e.specialization}
                </span>
                <i>
                  {e.from}–{e.to}
                </i>
              </li>
            ))}
          </ul>

          <h3>Verktøy og teknologier</h3>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
