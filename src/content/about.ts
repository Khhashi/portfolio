export const aboutText = [
  "Fullstack-utvikler med mastergrad i informasjonsteknologi fra Høyskolen Kristiania, med spesialisering i programmering og dataanalyse. Bidrar til den nye eInnsyn-løsningen hos Digitaliseringsdirektoratet (Digdir) og bygger egne prosjekter med React, TypeScript og C#/.NET. Jeg deler kunnskap, gir og tar imot tilbakemeldinger i code review, og ønsker å ta ansvar for løsninger fra idé til drift.",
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
