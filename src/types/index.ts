export interface Profile {
  name: string;
  role: string;
  tagline: string;
  description: string;
  experience: string;
  location: string;
  email: string;
  resumeUrl: string;
  image: string;
  social: {
    linkedin: string;
    github: string;
  };
  stats: Array<{ value: number; suffix: string; label: string }>;
}

export interface Skill {
  name: string;
  category: string;
  description: string;
  level: number;
  years: number | null;
  color: string;
  icon?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
}

export interface Education {
  stage: string;
  institution: string;
  short: string;
  qualification: string;
  field: string;
  board: string;
  duration: string;
  location: string;
  summary: string;
  accent: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  highlights: string[];
  technologies: string[];
}
