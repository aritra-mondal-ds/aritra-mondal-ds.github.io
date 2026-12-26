export interface RecruiterSignal {
  icon: string;
  label: string;
  value: string;
  badge?: string;
  detail?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  username?: string;
}

export interface Profile {
  name: string;
  preferredName?: string;
  headline: string;
  subheadline: string;
  summary: string;
  location: string;
  mobility: string;
  email: string;
  phoneNote: string;
  availability: string;
  contractFlexibility: string;
  workAuthorization: string;
  relocationAuthorization: string;
  educationLevel: string;
  languages: {
    language: string;
    proficiency: string;
    levelTag: string;
  }[];
  interests?: string[];
  socials: SocialLink[];
  recruiterSignals: RecruiterSignal[];
}

export interface SkillItem {
  name: string;
  level?: "Core" | "Advanced" | "Proficient";
  highlight?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
  accentColor?: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category:
    | "GenAI & RAG"
    | "Quant ML & Deep RL"
    | "Agentic AI"
    | "Applied ML"
    | "Cybersecurity & IDS";
  liveBadge?: string;
  metrics: ProjectMetric[];
  problem: string;
  solution: string;
  production: string;
  businessImpact: string;
  techStack: string[];
  links: {
    github?: string;
    demo?: string;
    demoLabel?: string;
    paperOrDocs?: string;
  };
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Apprenticeship" | "Internship" | "Freelance" | "Entrepreneurial";
  typeDetail?: string;
  statusBadge?: string;
  summary: string;
  achievements: string[];
  technologies: string[];
  logoText?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  period: string;
  honors?: string;
  frenchEquivalent?: string;
  description: string;
  thesis?: string;
  modules?: string[];
  skillsGained: string[];
  logoText?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  dateOrStatus: string;
  verified: boolean;
  badgeUrl?: string;
  verifyUrl?: string;
}

export interface RecruiterFastTrack {
  headline: string;
  badgeText: string;
  availability: string;
  noticePeriod: string;
  contractType: string;
  targetRole: string;
  locationShort: string;
  locationDetails: string;
  workRightsShort: string;
  workAuthorization: string;
  relocationNote: string;
  languagesShort: string;
  languages: string;
  topHighlights: {
    title: string;
    description: string;
  }[];
  slackPitch: string;
}

export interface PipelineNode {
  id: string;
  title: string;
  category: string;
  tech: string;
  specs: string;
  role: string;
  baselineNote: string;
  optimizedNote: string;
  icon: string;
}

export interface PipelineBenchmark {
  metric: string;
  baselineValue: string;
  optimizedValue: string;
  improvement: string;
  detail: string;
}
