"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/stats";
import { countUpValue, formatNumber } from "@/lib/countUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./Stats.css";

const duration = 1400;

function Counter({ value }: { value: number }) {
  const { language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = reduced ? duration : now - start;
          setShown(countUpValue(value, elapsed, duration));
          if (elapsed < duration) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, reduced]);

  return (
    <b ref={ref}>
      {language === "en" ? shown.toLocaleString("en-GB") : formatNumber(shown)}
      <small>+</small>
    </b>
  );
}

export function Stats() {
  const { language, t } = useLanguage();
  return (
    <section className="stats" aria-label={t("Tall fra GitHub")}>
      <div className="wrap stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat">
            {/* Skjermlesere får det ferdige tallet, ikke tellingen. */}
            <span className="sr-only">
              {language === "en" ? stat.value.toLocaleString("en-GB") : formatNumber(stat.value)}+ {t(stat.label)}
            </span>
            <div aria-hidden="true">
              <Counter value={stat.value} />
              <span>{t(stat.label)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
