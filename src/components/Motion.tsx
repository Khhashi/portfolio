"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { activeSection, centerOffset, magnetPull, scrollProgress } from "@/lib/motion";
import "./Motion.css";

/**
 * Bevegelsene på siden. Alt er pynt: siden virker likt uten JavaScript
 * og med «redusert bevegelse» slått på.
 */
export function Motion() {
  const reduced = useReducedMotion();

  // Meny som følger seksjonen og fremdriftslinje. Hjelper navigering, så de er med også ved redusert bevegelse.
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".site-header nav a")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href") ?? ""));
    const bar = document.getElementById("progress");
    const update = () => {
      const active = activeSection(sections.map((s) => s?.getBoundingClientRect().top ?? Infinity), innerHeight);
      links.forEach((a, i) => (i === active ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
      bar?.style.setProperty("--p", String(scrollProgress(scrollY, document.documentElement.scrollHeight, innerHeight)));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  // Innhold som glir inn, og bildet som spinner når det kommer til syne.
  useEffect(() => {
    if (reduced || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(".project, .section-head, .about-grid > *, .contact h2");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    targets.forEach((t) => {
      t.classList.add("reveal");
      observer.observe(t);
    });
    return () => observer.disconnect();
  }, [reduced]);

  // Magnetiske knapper og parallakse. Bare med mus.
  useEffect(() => {
    if (reduced || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return;
    const collage = document.querySelector<HTMLElement>("[data-collage]");

    const onMove = (e: MouseEvent) => {
      collage?.style.setProperty("--mx", centerOffset(e.clientX, innerWidth).toFixed(3));
      collage?.style.setProperty("--my", centerOffset(e.clientY, innerHeight).toFixed(3));
    };
    const buttons = [...document.querySelectorAll<HTMLElement>(".btn")];
    const pull = (e: MouseEvent) => {
      const b = e.currentTarget as HTMLElement, r = b.getBoundingClientRect();
      b.style.transform = `translate(${magnetPull(e.clientX, r.left, r.width, 0.25)}px, ${magnetPull(e.clientY, r.top, r.height, 0.35)}px)`;
    };
    const release = (e: MouseEvent) => ((e.currentTarget as HTMLElement).style.transform = "");

    addEventListener("mousemove", onMove);
    buttons.forEach((b) => {
      b.addEventListener("mousemove", pull);
      b.addEventListener("mouseleave", release);
    });
    return () => {
      removeEventListener("mousemove", onMove);
      buttons.forEach((b) => {
        b.removeEventListener("mousemove", pull);
        b.removeEventListener("mouseleave", release);
      });
    };
  }, [reduced]);

  return (
    <>
      <div id="progress" aria-hidden="true" />
    </>
  );
}
