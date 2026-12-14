export const aboutText = [
  "Jeg er en sulten fullstack-utvikler i Oslo, med bachelor- og mastergrad i informasjonsteknologi fra Høyskolen Kristiania, med spesialisering i programmering og dataanalyse. Jeg liker å jobbe i hele stakken, fra datamodell og API til det folk faktisk trykker på.",
  "Jeg deler gjerne det jeg kan, og gir og tar imot tilbakemeldinger i code review. Jeg vil lære noe nytt hver dag og ta ansvar for løsninger fra idé til drift.",
  "Nettsidene mine er bygget som ekte produkter, med tester, sikkerhetssjekker og dokumentasjon. Ved siden av egne prosjekter bidrar jeg til åpen kildekode hos Digdir.",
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
