export interface NavItem {
  id: string;
  label: string;
  icon: string; // lucide-react icon name
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  current?: boolean;
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  link?: string;
  gradient: string; // fallback thumbnail gradient classes
}

export interface ResearchInterest {
  title: string;
  icon: string;
  description: string;
}

export interface EducationItem {
  title: string;
  subtitle: string;
  meta: string;
}

export interface LeadershipItem {
  title: string;
  subtitle: string;
}

export interface CurrentlyItem {
  text: string;
}
