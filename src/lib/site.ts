/** Felles innhold og lenker. Endres her, ikke rundt i komponentene. */
export const site = {
  name: "Khalid Hashi",
  role: "Fullstack-utvikler",
  city: "Oslo",
  email: "khalidkhalif1507@gmail.com",
  linkedin: "https://no.linkedin.com/in/khalid-hashi-18b97119a",
  github: "https://github.com/Khhashi",
} as const;

/** Legger til basePath, slik at filer i public/ også virker på GitHub Pages. */
export function asset(path: string, base = process.env.NEXT_PUBLIC_BASE_PATH ?? ""): string {
  if (/^(https?:|mailto:|data:)/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base.replace(/\/$/, "")}${clean}`;
}

/** Lenke som åpner e-postprogrammet med emne. */
export function mailto(email: string, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}

/** Sjekker at en lenke går til et nettsted over https, så vi aldri setter inn javascript:-lenker. */
export function isSafeExternal(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

/** WebM (mindre fil) først og MP4 som reserve, for nettlesere som ikke spiller den ene. */
export function videoSources(src: string): { src: string; type: string }[] {
  if (!src.endsWith(".mp4")) return [{ src, type: "video/webm" }];
  return [
    { src: src.replace(/\.mp4$/, ".webm"), type: "video/webm" },
    { src, type: "video/mp4" },
  ];
}
