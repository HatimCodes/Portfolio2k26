export type Project = {
  title: string
  problem: string
  built: string
  tech: string[]
  solves: string[]
  github?: string
  demo?: string
}

const comingSoon = {
  problem:
    "I’m refining this project for a clean public release (docs, screenshots, and a stable demo).",
  built:
    "Coming soon — I’ll publish the full write‑up, code links, and a short walkthrough once it’s polished.",
  solves: [
    "Public details & links coming soon",
    "Screenshots + quick demo walkthrough coming soon",
    "Clean README + setup instructions coming soon",
  ],
}

export const projects: Project[] = [
  {
    title: "Finance OS (Local‑first Personal Finance)",
    tech: ["React", "Vite", "Tailwind CSS", "LocalStorage"],
    ...comingSoon,
  },
  {
    title: "Email Outreach Platform (Full‑stack SaaS architecture)",
    tech: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Docker"],
    ...comingSoon,
  },
  {
    title: "HatimCloud (Self‑hosted services on Linux)",
    tech: ["Linux", "Docker Compose", "Nextcloud", "Vaultwarden", "Navidrome"],
    ...comingSoon,
  },
  {
    title: "Automation & Ops Scripts",
    tech: ["Python", "Bash", "Cron"],
    ...comingSoon,
  },
  {
    title: "Desktop Apps (VB.NET / C# + ADO.NET)",
    tech: ["C#", "VB.NET", "ADO.NET", "SQL"],
    ...comingSoon,
  },
  {
    title: "Mobile & Java Projects",
    tech: ["Java", "Mobile"],
    ...comingSoon,
  },
]
