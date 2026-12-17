export type UpcomingProject = {
  slug: string;
  name: string;
  /** Hvor langt prosjektet har kommet. Vises som merke på bildet. */
  status: string;
  logo: string;
  /** Skjermbilde hvis appen finnes. Ellers vises logoen på prosjektets farge. */
  image?: string;
  /** Bakgrunn bak logoen når det ikke finnes skjermbilde. */
  color: string;
  description: string;
  tech: string[];
  links: { href: string; label: string; primary?: boolean }[];
};

export const upcoming: UpcomingProject[] = [
  {
    slug: "buildview",
    name: "BuildView",
    status: "Tidlig utvikling · Byggebransjen",
    logo: "/logos/buildview.svg",
    image: "/img/buildview.webp",
    color: "#dceaf7",
    description:
      "Se 3D-modeller av bygg, finn kollisjoner mellom fagene og sammenlign versjoner før byggestart.",
    tech: ["Next.js", "Three.js", "Python"],
    links: [
      { href: "https://buildview-ashy.vercel.app", label: "Se demoen ↗", primary: true },
      { href: "https://github.com/Khhashi/BuildView", label: "Kildekode" },
    ],
  },
  {
    slug: "oceanmap",
    name: "OceanMap",
    status: "Planlegges · Havdata",
    logo: "/logos/oceanmap.svg",
    color: "#0c2036",
    description:
      "Utforsk havstrømmer, temperatur og havbunnen langs norskekysten i 3D, med ekte havdata og KI.",
    tech: ["Next.js", "CesiumJS", "PostGIS"],
    links: [
      { href: "https://github.com/Khhashi/OceanMap/blob/main/docs/PLAN.md", label: "Prosjektplan ↗", primary: true },
      { href: "https://github.com/Khhashi/OceanMap", label: "Kildekode" },
    ],
  },
  {
    slug: "anatomylab",
    name: "AnatomyLab",
    status: "Planlegges · Medisinstudenter",
    logo: "/logos/anatomylab.svg",
    color: "#171923",
    description:
      "Læringsplattform for medisinstudenter: utforsk kroppen lag for lag i 3D med en KI-foreleser, og øv på eksamensoppgaver.",
    tech: ["Next.js", "Three.js", "pgvector"],
    links: [
      { href: "https://github.com/Khhashi/AnatomyLab/blob/main/docs/PLAN.md", label: "Prosjektplan ↗", primary: true },
      { href: "https://github.com/Khhashi/AnatomyLab", label: "Kildekode" },
    ],
  },
];
