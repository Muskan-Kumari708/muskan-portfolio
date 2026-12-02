import type {
  Achievement,
  ContactMessage,
  Education,
  PortfolioData,
  Profile,
  Project,
  SiteSettings,
  SkillCategory,
  Strength,
} from "@/types/portfolio";

type RecordLike = Record<string, unknown> & { _id?: unknown; createdAt?: unknown };

function idOf(record: RecordLike): string {
  return String(record._id ?? "");
}

function text(record: RecordLike, key: string): string {
  const value = record[key];
  return typeof value === "string" ? value : "";
}

function optionalText(record: RecordLike, key: string): string | undefined {
  const value = record[key];
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function number(record: RecordLike, key: string): number {
  const value = record[key];
  return typeof value === "number" ? value : 0;
}

function stringArray(record: RecordLike, key: string): string[] {
  const value = record[key];
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

export function serializeProfile(source: unknown): Profile {
  const record = (source ?? {}) as RecordLike;
  const rawStats = Array.isArray(record.stats) ? record.stats : [];
  return {
    name: text(record, "name"),
    role: text(record, "role"),
    summary: text(record, "summary"),
    email: text(record, "email"),
    phone: text(record, "phone"),
    location: text(record, "location"),
    linkedinUrl: text(record, "linkedinUrl"),
    githubUrl: text(record, "githubUrl"),
    resumeUrl: text(record, "resumeUrl"),
    imageUrl: text(record, "imageUrl"),
    stats: rawStats.map((item) => {
      const stat = item as RecordLike;
      return { label: text(stat, "label"), value: text(stat, "value") };
    }),
  };
}

export function serializeSettings(source: unknown): SiteSettings {
  const record = (source ?? {}) as RecordLike;
  const preference = record.themePreference;
  return {
    siteTitle: text(record, "siteTitle"),
    metaDescription: text(record, "metaDescription"),
    ogImageUrl: text(record, "ogImageUrl"),
    availableForWork: record.availableForWork === true,
    themePreference:
      preference === "dark" || preference === "system" ? preference : "light",
  };
}

export function serializeProject(source: unknown): Project {
  const record = (source ?? {}) as RecordLike;
  return {
    _id: idOf(record),
    title: text(record, "title"),
    description: text(record, "description"),
    ...(optionalText(record, "role") ? { role: optionalText(record, "role") } : {}),
    ...(optionalText(record, "impact") ? { impact: optionalText(record, "impact") } : {}),
    techTags: stringArray(record, "techTags"),
    features: stringArray(record, "features"),
    ...(optionalText(record, "liveUrl") ? { liveUrl: optionalText(record, "liveUrl") } : {}),
    ...(optionalText(record, "githubUrl")
      ? { githubUrl: optionalText(record, "githubUrl") }
      : {}),
    ...(optionalText(record, "imageUrl")
      ? { imageUrl: optionalText(record, "imageUrl") }
      : {}),
    featured: record.featured === true,
    order: number(record, "order"),
  };
}

export function serializeSkills(source: unknown): SkillCategory[] {
  if (!Array.isArray(source)) return [];
  return source.map((item) => {
    const record = item as RecordLike;
    const skills = Array.isArray(record.skills) ? record.skills : [];
    return {
      _id: idOf(record),
      name: text(record, "name"),
      order: number(record, "order"),
      skills: skills.map((skill) => {
        const entry = skill as RecordLike;
        return {
          _id: idOf(entry),
          name: text(entry, "name"),
          order: number(entry, "order"),
        };
      }),
    };
  });
}

export function serializeEducation(source: unknown): Education {
  const record = (source ?? {}) as RecordLike;
  return {
    _id: idOf(record),
    degree: text(record, "degree"),
    institution: text(record, "institution"),
    ...(optionalText(record, "affiliation")
      ? { affiliation: optionalText(record, "affiliation") }
      : {}),
    startYear: number(record, "startYear"),
    endYear: number(record, "endYear"),
    ...(optionalText(record, "description")
      ? { description: optionalText(record, "description") }
      : {}),
    order: number(record, "order"),
  };
}

export function serializeAchievement(source: unknown): Achievement {
  const record = (source ?? {}) as RecordLike;
  return { _id: idOf(record), text: text(record, "text"), order: number(record, "order") };
}

export function serializeStrength(source: unknown): Strength {
  const record = (source ?? {}) as RecordLike;
  return { _id: idOf(record), text: text(record, "text"), order: number(record, "order") };
}

export function serializeContactMessage(source: unknown): ContactMessage {
  const record = (source ?? {}) as RecordLike;
  const createdAt = record.createdAt;
  return {
    _id: idOf(record),
    name: text(record, "name"),
    email: text(record, "email"),
    message: text(record, "message"),
    read: record.read === true,
    createdAt:
      createdAt instanceof Date
        ? createdAt.toISOString()
        : typeof createdAt === "string"
          ? createdAt
          : "",
  };
}

export function serializePortfolioParts(input: {
  profile: unknown;
  settings: unknown;
  projects: unknown;
  skills: unknown;
  education: unknown;
  achievements: unknown;
  strengths: unknown;
}): PortfolioData {
  return {
    profile: serializeProfile(input.profile),
    settings: serializeSettings(input.settings),
    projects: Array.isArray(input.projects) ? input.projects.map(serializeProject) : [],
    skills: serializeSkills(input.skills),
    education: Array.isArray(input.education)
      ? input.education.map(serializeEducation)
      : [],
    achievements: Array.isArray(input.achievements)
      ? input.achievements.map(serializeAchievement)
      : [],
    strengths: Array.isArray(input.strengths)
      ? input.strengths.map(serializeStrength)
      : [],
  };
}
