
export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Job {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

export interface Publication {
  title: string;
  link: string;
  source: string;
}

export interface NavLink {
    name: string;
    href: string;
}
