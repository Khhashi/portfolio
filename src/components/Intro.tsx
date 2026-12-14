"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { countUpValue } from "@/lib/countUp";
import "./Intro.css";

const duration = 900;

/**
 * Kort intro som teller fra 0 til 100 hver gang siden åpnes. Den ligger i HTML-en fra start,
 * så siden ikke blinker før den vises. Med redusert bevegelse fjernes den med en gang.
 */
export function Intro() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"counting" | "leaving" | "gone">("counting");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      setCount(countUpValue(100, elapsed, duration));
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setPhase("leaving");
        timer = setTimeout(() => setPhase("gone"), 950);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [reduced]);

  if (reduced || phase === "gone") return null;
  return (
    <div className={`intro${phase === "leaving" ? " out" : ""}`} aria-hidden="true">
      <div>
        kh<b>.</b>
        <small>{count}</small>
      </div>
    </div>
  );
}
