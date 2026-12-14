"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/stats";
import { countUpValue, formatNumber } from "@/lib/countUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import "./Stats.css";

const duration = 1400;

function Counter({ value }: { value: number }) {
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
      {formatNumber(shown)}
      <small>+</small>
    </b>
  );
}

export function Stats() {
  return (
    <section className="stats" aria-label="Tall fra GitHub">
      <div className="wrap stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat">
            {/* Skjermlesere får det ferdige tallet, ikke tellingen. */}
            <span className="sr-only">
              {formatNumber(stat.value)}+ {stat.label}
            </span>
            <div aria-hidden="true">
              <Counter value={stat.value} />
              <span>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
