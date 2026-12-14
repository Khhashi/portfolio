import { collage } from "@/content/hero";
import { asset } from "@/lib/site";
import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="hi fade">Hei, jeg er Khalid.</p>
          <h1>
            Jeg lager nettsider folk faktisk{" "}
            <em>
              liker
              <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 14C40 4 90 2 197 9" />
              </svg>
            </em>{" "}
            å bruke.
          </h1>
          <p className="lead fade">
            Fullstack-utvikler i Oslo. Jeg lager nettsider med React, Next.js, TypeScript og .NET, med tester, sikkerhet og
            universell utforming fra første commit.
          </p>
          <div className="actions fade">
            <a className="btn" href="#prosjekter">Se prosjektene <span aria-hidden="true">↓</span></a>
            <a className="btn btn-outline" href="#kontakt">Ta kontakt</a>
            <a className="btn btn-cv" href={asset("/cv/khalid-hashi-cv.pdf")} download="Khalid-Hashi-CV.pdf">
              Last ned CV <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="collage" data-collage>
          {collage.map((image) => (
            <div key={image.src} className="layer" style={{ "--d": image.depth } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element -- statisk eksport, bildene er allerede optimalisert */}
              <img className={`${image.className}${image.phone ? " phone" : ""}`} src={asset(image.src)} alt={image.alt} width={image.width} height={image.height} />
            </div>
          ))}
          <div className="layer" style={{ "--d": 30 } as React.CSSProperties}>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 150 150">
                <defs>
                  <path id="ring" d="M75 75m-56 0a56 56 0 1 1 112 0a56 56 0 1 1-112 0" />
                </defs>
                <text><textPath href="#ring">ÅPEN FOR JOBB · FULLSTACK · OSLO ·</textPath></text>
              </svg>
              <span />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
