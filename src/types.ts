export interface Project {
  id: string;
  title: string;
  tags: string[];
  description: string;
  keyFeatures: string[];
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  learnings: string[];
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  link?: string;
}
