export const aboutText = [
  "Jeg er en sulten utvikler som er motivert for å lære og utvikle meg videre. Jeg liker å prøve meg fram, sparre med andre og jobbe sammen fram til vi finner en løsning som fungerer.",
  "Jeg ønsker å bidra gjennom hele utviklingsløpet – fra idé og arkitektur til koding, testing, produksjon og drift – og følge opp løsningene i dialog med kundene. Målet er å ta ansvar og bidra bredt, ikke bare sitte i et juniorhjørne og lage knapper.",
  "Jeg har bachelor- og mastergrad i informasjonsteknologi fra Høyskolen Kristiania.",
];

export type Education = {
  degree: string;
  specialization: string;
  school: string;
  from: number;
  to: number;
};

export const education: Education[] = [
  {
    degree: "Master i informasjonsteknologi",
    specialization: "Fullstackutvikling og dataanalyse",
    school: "Høyskolen Kristiania, Oslo",
    from: 2024,
    to: 2026,
  },
  {
    degree: "Bachelor i informasjonsteknologi",
    specialization: "Fullstackutvikling",
    school: "Høyskolen Kristiania, Oslo",
    from: 2021,
    to: 2024,
  },
];

export const skills = [
  { area: "Frontend", items: "React, Next.js, TypeScript, Vite, Tailwind CSS, Razor Pages" },
  { area: "Backend", items: "C# og .NET, Node.js og Express, REST-API, Socket.IO" },
  { area: "Data", items: "PostgreSQL, Entity Framework Core, MongoDB" },
  { area: "Kvalitet", items: "Vitest, Playwright, NUnit, axe, universell utforming" },
  { area: "Drift", items: "Docker, GitHub Actions, CodeQL, Vercel, Render" },
  { area: "Annet", items: "Stripe, OAuth og JWT, KI-integrasjon" },
];
