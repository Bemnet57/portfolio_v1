import type {
  ResearchInterest,
  EducationItem,
  LeadershipItem,
  CurrentlyItem,
} from "../types/portfolio";

export const researchInterests: ResearchInterest[] = [
  {
    title: "Quantum Computing",
    icon: "Atom",
    description: "Exploring quantum algorithms, Qiskit, and their applications in optimization and cryptography.",
  },
  {
    title: "AI & Machine Learning",
    icon: "BrainCircuit",
    description: "Interested in ML models, NLP, and applying AI to real-world problems.",
  },
  {
    title: "Robotics",
    icon: "Bot",
    description: "Passionate about robotics systems, automation, and intelligent control.",
  },
];

export const currentlyItems: CurrentlyItem[] = [
  { text: "Accepted to Qiskit Global Summer School 2026" },
  { text: "Building projects & improving my research skills" },
  { text: "Preparing for master's applications & scholarships" },
];

export const educationItems: EducationItem[] = [
  {
    title: "BSc in Software Engineering",
    subtitle: "CTBE (formerly AAiT)",
    meta: "2021 – Present | CGPA: 3.68/4.00",
  },
  {
    title: "ALX Backend ProDev",
    subtitle: "Backend Development Program",
    meta: "",
  },
  {
    title: "Microsoft Security & Compliance",
    subtitle: "Microsoft Learn",
    meta: "",
  },
  {
    title: "Qiskit Global Summer School 2026",
    subtitle: "Accepted",
    meta: "",
  },
  {
    title: "Solo Learn Certifications",
    subtitle: "Python Fundamentals, Prompt Engineering",
    meta: "",
  },
];

export const leadershipItems: LeadershipItem[] = [
  {
    title: "AIESEC Ethiopia – ICX Team (Nilora)",
    subtitle: "EXPA Manager",
  },
  {
    title: "GDG AAU – Education Team",
    subtitle: "Building & mentoring with tech",
  },
  {
    title: "Thrive Club",
    subtitle: "Mentoring female students in STEM",
  },
  {
    title: "Community Builder & Volunteer",
    subtitle: "Passionate about impact and inclusivity",
  },
];
