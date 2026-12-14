export const aboutText = [
  "Jeg er fullstack-utvikler i Oslo. Jeg har bachelor og master i IT fra Høyskolen Kristiania, med fokus på programmering og dataanalyse.",
  "Jeg liker å lage hele løsningen, fra databasen til knappen du trykker på. Jeg deler gjerne det jeg kan, og lærer gjerne av andre.",
  "Prosjektene mine er testet, sikre og dokumentert. Jeg bidrar også til åpen kildekode hos Digitaliseringsdirektoratet (Digdir).",
];

export type Education = { degree: string; school: string; from: number; to: number };

export const education: Education[] = [
  { degree: "Master i informasjonsteknologi", school: "Høyskolen Kristiania, Oslo", from: 2024, to: 2026 },
  { degree: "Bachelor i informasjonsteknologi", school: "Høyskolen Kristiania, Oslo", from: 2021, to: 2024 },
];

export const skills = [
  { area: "Frontend", items: "React, Next.js, TypeScript, Vite, Tailwind CSS, Razor Pages" },
  { area: "Backend", items: "C# og .NET, Node.js og Express, REST-API, Socket.IO" },
  { area: "Data", items: "PostgreSQL, Entity Framework Core, MongoDB" },
  { area: "Kvalitet", items: "Vitest, Playwright, NUnit, axe, universell utforming" },
  { area: "Drift", items: "Docker, GitHub Actions, CodeQL, Vercel, Render" },
  { area: "Annet", items: "Stripe, OAuth og JWT, KI-integrasjon" },
];
