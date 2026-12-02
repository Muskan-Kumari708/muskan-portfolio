export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> };

export interface Stat {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  role: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeUrl: string;
  imageUrl: string;
  stats: Stat[];
}

export interface SiteSettings {
  siteTitle: string;
  metaDescription: string;
  ogImageUrl: string;
  availableForWork: boolean;
  themePreference: "light" | "dark" | "system";
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  role?: string;
  impact?: string;
  techTags: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  featured: boolean;
  order: number;
}

export interface SkillCategory {
  _id: string;
  name: string;
  order: number;
  skills: { _id: string; name: string; order: number }[];
}

export interface Education {
  _id: string;
  degree: string;
  institution: string;
  affiliation?: string;
  startYear: number;
  endYear: number;
  description?: string;
  order: number;
}

export interface Achievement {
  _id: string;
  text: string;
  order: number;
}

export interface Strength {
  _id: string;
  text: string;
  order: number;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface PortfolioData {
  profile: Profile;
  settings: SiteSettings;
  projects: Project[];
  skills: SkillCategory[];
  education: Education[];
  achievements: Achievement[];
  strengths: Strength[];
}

export interface DashboardStats {
  projects: number;
  skills: number;
  education: number;
  achievements: number;
  strengths: number;
  messages: number;
  read: number;
  unread: number;
  recentMessages: ContactMessage[];
}
