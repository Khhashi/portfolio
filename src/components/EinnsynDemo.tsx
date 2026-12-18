"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useRef, useState } from "react";
import { einnsynSteps } from "@/content/einnsyn";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { asset } from "@/lib/site";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Skjermbilde av eInnsyn der en peker søker etter «postjournal». */
export function EinnsynDemo({ image }: { image: string }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(einnsynSteps[0]);
  const [typed, setTyped] = useState("");
  const [click, setClick] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return;
    let alive = true;
    (async () => {
      while (alive) {
        setTyped("");
        for (const step of einnsynSteps) {
          if (step.type) {
            for (let i = 1; i <= step.type.length && alive; i++) {
              setTyped(step.type.slice(0, i));
              await wait(70);
            }
          }
          await wait(600);
          setPos(step);
          await wait(1100);
          setClick((n) => n + 1);
          await wait(500);
        }
        await wait(800);
      }
    })();
    return () => {
      alive = false;
    };
  }, [inView, reduced]);

  return (
    <div ref={ref} className="einnsyn-demo">
      {/* eslint-disable-next-line @next/next/no-img-element -- statisk eksport */}
      <img src={asset(image)} alt={t("Forsiden til eInnsyn med søkefeltet")} loading="lazy" />
      {typed && <span className="typed">{typed}</span>}
      <span key={click} className="ripple" style={{ left: `${pos.x + 0.5}%`, top: `${pos.y + 0.8}%` }} aria-hidden="true" />
      <svg className="pointer" style={{ left: `${pos.x}%`, top: `${pos.y}%` }} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 2l15 11-6.6 1.2 4 7.3-2.9 1.5-3.9-7.4L4 20z" />
      </svg>
    </div>
  );
}
