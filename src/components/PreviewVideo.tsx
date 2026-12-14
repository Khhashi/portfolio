"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { asset, videoSources } from "@/lib/site";

type Props = { src: string; poster?: string; label: string };

/** Video uten lyd som bare spiller mens den er synlig, og aldri med redusert bevegelse. */
export function PreviewVideo({ src, poster, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (inView && !reduced) {
      // Nettleseren kan nekte avspilling, for eksempel i strømsparemodus. Da vises plakaten.
      video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [inView, reduced]);

  return (
    <video
      ref={ref}
      poster={poster ? asset(poster) : undefined}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    >
      {videoSources(src).map((s) => (
        <source key={s.src} src={asset(s.src)} type={s.type} />
      ))}
    </video>
  );
}
