import { z } from "zod";
import { fallbackPortfolio } from "@/lib/data";

const statSchema = z.object({
  label: z.string().trim().max(120),
  value: z.string().trim().max(80),
});

export const profileDemoSchema = z.object({
  name: z.string().trim().min(1).max(120),
  role: z.string().trim().min(1).max(160),
  summary: z.string().trim().max(5000),
  email: z.email(),
  phone: z.string().trim().max(40),
  location: z.string().trim().max(180),
  linkedinUrl: z.string().trim().max(2048),
  githubUrl: z.string().trim().max(2048),
  resumeUrl: z.string().trim().max(2048),
  imageUrl: z.string().trim().max(2048),
  stats: z.array(statSchema).max(12),
});

export const settingsDemoSchema = z.object({
  siteTitle: z.string().trim().min(1).max(160),
  metaDescription: z.string().trim().max(320),
  ogImageUrl: z.string().trim().max(2048),
  availableForWork: z.boolean(),
  themePreference: z.enum(["light", "dark", "system"]),
});

const projectSchema = z.object({
  _id: z.string().trim().min(1).max(120),
  title: z.string().trim().min(1).max(180),
  description: z.string().trim().max(5000),
  role: z.string().trim().max(180),
  impact: z.string().trim().max(1000),
  techTags: z.array(z.string().trim().min(1).max(80)).max(40),
  features: z.array(z.string().trim().min(1).max(500)).max(40),
  liveUrl: z.string().trim().max(2048),
  githubUrl: z.string().trim().max(2048),
  imageUrl: z.string().trim().max(2048),
  featured: z.boolean(),
  order: z.number().int().min(0).max(1000),
});

export const projectsDemoSchema = z.array(projectSchema).max(50);

const skillSchema = z.object({
  _id: z.string().trim().min(1).max(120),
  name: z.string().trim().min(1).max(100),
  order: z.number().int().min(0).max(1000),
});

const skillCategorySchema = z.object({
  _id: z.string().trim().min(1).max(120),
  name: z.string().trim().min(1).max(120),
  order: z.number().int().min(0).max(1000),
  skills: z.array(skillSchema).max(100),
});

export const skillsDemoSchema = z.array(skillCategorySchema).max(50);

const educationSchema = z.object({
  _id: z.string().trim().min(1).max(120),
  degree: z.string().trim().min(1).max(180),
  institution: z.string().trim().min(1).max(240),
  affiliation: z.string().trim().max(240),
  startYear: z.number().int().min(1900).max(2200),
  endYear: z.number().int().min(1900).max(2200),
  description: z.string().trim().max(2000),
  order: z.number().int().min(0).max(1000),
});

export const educationDemoSchema = z.array(educationSchema).max(50);

const achievementSchema = z.object({
  _id: z.string().trim().min(1).max(120),
  text: z.string().trim().min(1).max(1000),
  order: z.number().int().min(0).max(1000),
});

export const achievementsDemoSchema = z.array(achievementSchema).max(100);

export const demoStorageKeys = {
  profile: "portfolio-admin-demo-profile-v1",
  settings: "portfolio-admin-demo-settings-v1",
  projects: "portfolio-admin-demo-projects-v1",
  skills: "portfolio-admin-demo-skills-v1",
  education: "portfolio-admin-demo-education-v1",
  achievements: "portfolio-admin-demo-achievements-v1",
} as const;

export const defaultDemoProfile = profileDemoSchema.parse(fallbackPortfolio.profile);
export const defaultDemoSettings = settingsDemoSchema.parse(fallbackPortfolio.settings);
export const defaultDemoProjects = projectsDemoSchema.parse(
  fallbackPortfolio.projects.map((project) => ({
    ...project,
    role: project.role ?? "",
    impact: project.impact ?? "",
    liveUrl: project.liveUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    imageUrl: project.imageUrl ?? "",
  })),
);
export const defaultDemoSkills = skillsDemoSchema.parse(fallbackPortfolio.skills);
export const defaultDemoEducation = educationDemoSchema.parse(
  fallbackPortfolio.education.map((item) => ({
    ...item,
    affiliation: item.affiliation ?? "",
    description: item.description ?? "",
  })),
);
export const defaultDemoAchievements = achievementsDemoSchema.parse(
  fallbackPortfolio.achievements,
);
