import type { ProjectItem } from "../types/portfolio";

export const projectItems: ProjectItem[] = [
  {
    title: "E-Contact / QR Generator",
    description: "Spring Boot, Angular, SQL Server. Generate employee QR codes (vCard) for mobile contact scan.",
    tags: ["Java", "Spring Boot", "Angular"],
    gradient: "from-slate-200 to-slate-400",
  },
  {
    title: "CoachBridge",
    description: "Platform connecting coaches and mentees. Built with React, Express, PostgreSQL, Prisma.",
    tags: ["React", "TypeScript", "PostgreSQL"],
    gradient: "from-sky-400 to-blue-600",
  },
  {
    title: "InternLink",
    description: "Internship management system for students and organizations. Built with Django.",
    tags: ["Django", "Python", "PostgreSQL"],
    gradient: "from-emerald-400 to-teal-600",
  },
  {
    title: "Smart Agriculture",
    description: ".NET DDD-based solution for smart farming and crop management.",
    tags: [".NET", "DDD", "C#"],
    gradient: "from-amber-500 to-yellow-700",
  },
  {
    title: "Job Board Platform",
    description: "Job posting and application platform with role-based access and Swagger API.",
    tags: ["Django", "Swagger", "PostgreSQL"],
    gradient: "from-indigo-400 to-violet-600",
  },
];
