/** Bildene i kollasjen øverst. `depth` styrer hvor mye bildet flytter seg med musa. */
export type CollageImage = {
  src: string;
  alt: string;
  className: string;
  depth: number;
  phone?: boolean;
};

export const collage: CollageImage[] = [
  { src: "/img/helse.webp", alt: "Helsekvalitet-dashboardet på stor skjerm", className: "a", depth: -14 },
  { src: "/img/moteplass.webp", alt: "Møteplass på stor skjerm", className: "m", depth: -4 },
  { src: "/img/nordly.webp", alt: "Nettbutikken Nordly", className: "b", depth: 10 },
  { src: "/img/helse-mobil.webp", alt: "Helsekvalitet på mobil", className: "p2", depth: 18, phone: true },
  { src: "/img/moteplass-mobil.webp", alt: "Møteplass på mobil", className: "c", depth: 24, phone: true },
  { src: "/img/nordly-mobil.webp", alt: "Nordly på mobil", className: "p3", depth: 28, phone: true },
];
