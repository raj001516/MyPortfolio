
export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  imageUrl: string;
  skills: string[];
  link?: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description: string;
  imageUrl: string;
  tags?: string[];
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  description: string;
  credentialUrl?: string;
  tags: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}
