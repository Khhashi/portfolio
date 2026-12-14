"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { asset } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";
import "./ProjectCarousel.css";

export function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const touchStart = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const active = projects[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function move(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + projects.length) % projects.length);
  }

  const image = active.preview.poster ?? active.preview.image ?? active.logo;

  return (
    <section className={"project-carousel" + (isVisible ? " is-visible" : "")} aria-label="Prosjekter" ref={sectionRef}>
      <div className="project-carousel-heading">
        <div>
          <p className="project-carousel-eyebrow">Et lite utvalg</p>
          <h3>Noe jeg har laget</h3>
        </div>
        <div className="project-carousel-controls" aria-label="Bla mellom prosjektene">
          <button type="button" onClick={() => move(-1)} aria-label="Forrige prosjekt">←</button>
          <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(projects.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => move(1)} aria-label="Neste prosjekt">→</button>
        </div>
      </div>
      <div
        className="project-carousel-stage"
        aria-live="polite"
        onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <article className="project-carousel-card" key={active.slug}>
          <div className="project-carousel-image">
            {/* eslint-disable-next-line @next/next/no-img-element -- static project preview */}
            <img src={asset(image)} alt={"Forhåndsvisning av " + active.name} />
            <span>{active.kind}</span>
          </div>
          <div className="project-carousel-copy">
            <div className="project-carousel-title">
              {/* eslint-disable-next-line @next/next/no-img-element -- small static project logo */}
              <img src={asset(active.logo)} alt="" width={48} height={48} />
              <h4>{active.name}</h4>
            </div>
            <p>{active.description}</p>
            <div className="project-carousel-tech" aria-label="Teknologier">
              {active.tech.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <div className="project-carousel-links">
              <ExternalLink className="btn" href={active.demo.href}>{active.demo.label} ↗</ExternalLink>
              <ExternalLink className="btn btn-outline" href={active.code.href}>{active.code.label}</ExternalLink>
            </div>
          </div>
        </article>
      </div>
      <div className="project-carousel-dots" aria-label="Velg prosjekt">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            className={index === activeIndex ? "active" : ""}
            aria-label={"Vis " + project.name}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}
