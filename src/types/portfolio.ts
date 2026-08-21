export interface Project {
  id: string;
  title: string;
  subtitle: string;
  storyChallenge: string;
  storySolution: string;
  impact?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: string;
  metricsHighlight?: string;
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  narrative: string;
  skills: string[];
  iconName: 'Server' | 'Layout' | 'Cloud' | 'Cpu' | 'Database' | 'Workflow';
}

export interface AboutMetric {
  label: string;
  value: string;
  description: string;
}

export interface HeroData {
  name: string;
  role: string;
  degree: string;
  narrativeIntro: string;
  availabilityStatus: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface AboutData {
  title: string;
  narrativeParagraphs: string[];
  metrics: AboutMetric[];
  philosophyPoints: {
    title: string;
    description: string;
  }[];
}

export interface ContactData {
  title: string;
  narrative: string;
  email: string;
  location: string;
  socialLinks: {
    platform: string;
    label: string;
    url: string;
    icon: 'Github' | 'Linkedin' | 'Mail';
  }[];
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  projects: Project[];
  skills: SkillCategory[];
  contact: ContactData;
}
