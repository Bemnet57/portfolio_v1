import type { SkillGroup } from "../types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: "Code2",
    items: ["Python", "Java", "TypeScript", "JavaScript", "Go", "SQL", "HTML", "CSS"],
  },
  {
    title: "Backend",
    icon: "Server",
    items: ["Spring Boot", "Django", "Node.js", "Express", "RESTful APIs", "RabbitMQ", "Celery"],
  },
  {
    title: "Frontend",
    icon: "Monitor",
    items: ["React", "Angular", "TypeScript", "HTML, CSS", "Tailwind CSS", "Jetpack Compose", "Flutter"],
  },
  {
    title: "Databases",
    icon: "Database",
    items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB Atlas", "Prisma"],
  },
  {
    title: "DevOps & Tools",
    icon: "Cloud",
    items: ["Docker", "Git, GitHub, GitLab", "Jenkins", "Kubernetes", "Swagger", "Postman"],
  },
];
