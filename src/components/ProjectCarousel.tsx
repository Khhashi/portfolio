"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useCallback, useEffect, useRef, useState } from "react";
import { upcoming as projects } from "@/content/upcoming";
import { asset } from "@/lib/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ExternalLink } from "./ExternalLink";
import "./ProjectCarousel.css";

type CarouselProject = (typeof projects)[number];
type Direction = "next" | "previous";

function ProjectCard({ project, className }: { project: CarouselProject; className: string }) {
  const { t } = useLanguage();
  return (
    <article className={"project-carousel-card " + className}>
      <div className="project-carousel-image" style={{ background: project.color }}>
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- static project preview
          <img src={asset(project.image)} alt={t("Skjermbilde av") + " " + project.name} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- static project logo
          <img className="project-carousel-logo" src={asset(project.logo)} alt="" />
        )}
        <span>{t(project.status)}</span>
      </div>
      <div className="project-carousel-copy">
        <div className="project-carousel-title">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static project logo */}
          <img src={asset(project.logo)} alt="" width={48} height={48} />
          <h4>{project.name}</h4>
        </div>
        <p>{t(project.description)}</p>
        <div className="project-carousel-tech" aria-label={t("Teknologier")}>
          {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="project-carousel-links">
          {project.links.map((link) => (
            <ExternalLink key={link.href} className={link.primary ? "btn" : "btn btn-outline"} href={link.href}>{t(link.label)}</ExternalLink>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ProjectCarousel() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<Direction | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const transitionInProgress = useRef(false);
  const transitionTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) setIsVisible(true);
      setIsInView(entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (transitionTimeout.current) clearTimeout(transitionTimeout.current);
  }, []);

  const goTo = useCallback((nextIndex: number, nextDirection: Direction) => {
    if (transitionInProgress.current || nextIndex === activeIndexRef.current) return;

    const fromIndex = activeIndexRef.current;
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);

    if (prefersReducedMotion) return;

    transitionInProgress.current = true;
    setPreviousIndex(fromIndex);
    setDirection(nextDirection);
    transitionTimeout.current = setTimeout(() => {
      setPreviousIndex(null);
      setDirection(null);
      transitionInProgress.current = false;
      transitionTimeout.current = null;
    }, 700);
  }, [prefersReducedMotion]);

  const move = useCallback((step: -1 | 1) => {
    const nextIndex = (activeIndexRef.current + step + projects.length) % projects.length;
    goTo(nextIndex, step === 1 ? "next" : "previous");
  }, [goTo]);

  useEffect(() => {
    if (!isVisible || !isInView || isPaused || prefersReducedMotion || projects.length < 2) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") move(1);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [isInView, isPaused, isVisible, move, prefersReducedMotion]);

  function selectProject(index: number) {
    goTo(index, index > activeIndexRef.current ? "next" : "previous");
  }

  const outgoingClass = direction === "next" ? "is-outgoing-left" : "is-outgoing-right";
  const incomingClass = direction === "next" ? "is-incoming-right" : "is-incoming-left";

  return (
    <section className={"project-carousel" + (isVisible ? " is-visible" : "")} aria-labelledby="under-utvikling-tittel" ref={sectionRef}>
      <div className="project-carousel-heading">
        <h3 id="under-utvikling-tittel"><i aria-hidden="true" />{t("Under utvikling")}</h3>
        <div className="project-carousel-controls" aria-label={t("Bla mellom prosjektene")}>
          <button type="button" onClick={() => move(-1)} aria-label={t("Forrige prosjekt")}>←</button>
          <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(projects.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => move(1)} aria-label={t("Neste prosjekt")}>→</button>
          <button
            type="button"
            className="project-carousel-pause"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? t("Start automatisk avspilling") : t("Sett automatisk avspilling på pause")}
            aria-pressed={isPaused}
          >
            {isPaused ? "▶" : "Ⅱ"}
          </button>
        </div>
      </div>
      <div
        className="project-carousel-stage"
        aria-live={isPaused || prefersReducedMotion ? "polite" : "off"}
        onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = event.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <div className={"project-carousel-track" + (direction ? " is-transitioning" : "")}>
          {previousIndex !== null && direction && (
            <ProjectCard project={projects[previousIndex]} className={outgoingClass} />
          )}
          <ProjectCard project={projects[activeIndex]} className={direction ? incomingClass : "is-current"} />
        </div>
      </div>
      <div className="project-carousel-dots" aria-label={t("Velg prosjekt")}>
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            className={index === activeIndex ? "active" : ""}
            aria-label={t("Vis") + " " + project.name}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => selectProject(index)}
          />
        ))}
      </div>
    </section>
  );
}
