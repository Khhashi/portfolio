export type Feature = { text: string; links?: { label: string; href: string }[] };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  logo: string;
  description: string;
  features: Feature[];
  tech: string[];
  demo: { href: string; label: string };
  code: { href: string; label: string };
  /** Opptak på stor skjerm og mobil. eInnsyn har bare et skjermbilde. */
  preview: { desktop?: string; phone?: string; image?: string; poster?: string };
};

const einnsynPr = (label: string, number: number) => ({
  label,
  href: `https://github.com/felleslosninger/einnsyn-frontend/pull/${number}`,
});

export const projects: Project[] = [
  {
    slug: "helsekvalitet",
    name: "Helsekvalitet",
    kind: "Dashboard · Next.js",
    logo: "/logos/helsekvalitet.svg",
    description:
      "Et dashboard som viser kvalitetsdata fra Tonsilleregisteret for alle helseforetak, i tabell og på kart. Hvert foretak har en egen side med utvikling år for år, usikkerhet og sammenligning med landssnittet.",
    features: [
      { text: "Søk, filtrer og se foretakene i tabell og på kart" },
      { text: "Linjediagram per år og sammenligning med et annet sykehus og landssnittet" },
      { text: "Spør KI om tallene, med trygg reserve hvis tjenesten er nede" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Vitest", "Playwright", "axe", "Vercel"],
    demo: { href: "https://helse-kvalitet-dashboard.vercel.app", label: "Se demoen" },
    code: { href: "https://github.com/Khhashi/helse-kvalitet-dashboard", label: "Kildekode" },
    preview: { desktop: "/vid/helsekvalitet.mp4", phone: "/vid/helsekvalitet-mobil.mp4", poster: "/img/helse.webp" },
  },
  {
    slug: "nordly",
    name: "Nordly",
    kind: "Nettbutikk · .NET",
    logo: "/logos/nordly.svg",
    description:
      "En nettbutikkdemo der du finner varer, fyller handlekurven og betaler med Stripe i testmodus. Nettsiden er delt i tydelige lag, og én betaling gir alltid bare én ordre.",
    features: [
      { text: "Innlogging med engangskode på e-post, uten passord" },
      { text: "Handlekurv i sidepanel, fraktkalkulator og ordrehistorikk" },
      { text: "Signerte Stripe-webhooks og ordrebekreftelse på e-post" },
    ],
    tech: ["C#", ".NET 10", "Razor Pages", "PostgreSQL", "EF Core", "Stripe", "Docker", "NUnit"],
    demo: { href: "https://ordermanager-8ym2.onrender.com", label: "Se demoen" },
    code: { href: "https://github.com/Khhashi/nordly", label: "Kildekode" },
    preview: { desktop: "/vid/nordly.mp4", phone: "/vid/nordly-mobil.mp4", poster: "/img/nordly.webp" },
  },
  {
    slug: "moteplass",
    name: "Møteplass",
    kind: "Arrangementer · React",
    logo: "/logos/moteplass.svg",
    description:
      "Finn arrangementer, opprett dine egne og meld deg på. Påmeldinger oppdateres med en gang for alle, og arrangementene vises på kart.",
    features: [
      { text: "Google-innlogging med token i sikker cookie" },
      { text: "Kart, venteliste, maks antall plasser og kalender-eksport" },
      { text: "Bilder renses for GPS-data før de lastes opp" },
    ],
    tech: ["React", "Vite", "Node.js", "Express 5", "MongoDB", "Socket.IO", "Leaflet", "Supertest"],
    demo: { href: "https://eventmeeting-f3eu.onrender.com/events", label: "Se demoen" },
    code: { href: "https://github.com/Khhashi/eventhub", label: "Kildekode" },
    preview: { desktop: "/vid/moteplass.mp4", phone: "/vid/moteplass-mobil.mp4", poster: "/img/moteplass.webp" },
  },
  {
    slug: "einnsyn",
    name: "eInnsyn",
    kind: "Åpen kildekode · Digitaliseringsdirektoratet (Digdir)",
    logo: "/logos/einnsyn.svg",
    description:
      "eInnsyn er Digitaliseringsdirektoratets løsning for å søke i og få innsyn i offentlige dokumenter. Jeg har bidratt med rettelser for sikkerhet og søk i frontend-koden.",
    features: [
      { text: "Sikkerhet:", links: [einnsynPr("trygg retur etter innlogging", 417), einnsynPr("validering av pagineringslenker", 526)] },
      { text: "Søk:", links: [einnsynPr("filterverdier med mellomrom", 434), einnsynPr("filtre som følger URL-en", 475)] },
      { text: "Språk:", links: [einnsynPr("oversatte datofilter", 473)] },
    ],
    tech: ["Next.js", "React", "TypeScript", "Designsystemet", "Biome", "Åpen kildekode"],
    demo: { href: "https://einnsyn.no", label: "Besøk eInnsyn" },
    code: { href: "https://github.com/felleslosninger/einnsyn-frontend", label: "Repoet på GitHub" },
    preview: { image: "/img/einnsyn.webp" },
  },
];
