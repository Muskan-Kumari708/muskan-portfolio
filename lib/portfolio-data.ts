import { cache } from "react";
import { fallbackPortfolio } from "@/lib/data";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { PortfolioData } from "@/types/portfolio";

export const getPortfolioData = cache(async (): Promise<PortfolioData> => {
  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return fallbackPortfolio;
  }

  const [
    profileResult,
    settingsResult,
    projectsResult,
    categoriesResult,
    skillsResult,
    educationResult,
    achievementsResult,
    strengthsResult,
  ] = await Promise.all([
    supabase.from("profile").select("*").eq("id", 1).maybeSingle(),
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    supabase.from("projects").select("*").order("sort_order"),
    supabase.from("skill_categories").select("*").order("sort_order"),
    supabase.from("skills").select("*").order("sort_order"),
    supabase.from("education").select("*").order("sort_order"),
    supabase.from("achievements").select("*").order("sort_order"),
    supabase.from("strengths").select("*").order("sort_order"),
  ]);

  const results = [
    profileResult,
    settingsResult,
    projectsResult,
    categoriesResult,
    skillsResult,
    educationResult,
    achievementsResult,
    strengthsResult,
  ];

  if (results.some((result) => result.error)) {
    console.error(
      "Supabase portfolio load failed",
      results
        .filter((result) => result.error)
        .map((result) => result.error),
    );
    return fallbackPortfolio;
  }

  const profileRow = profileResult.data;
  const settingsRow = settingsResult.data;
  if (!profileRow || !settingsRow) {
    return fallbackPortfolio;
  }

  const projects = (projectsResult.data ?? []).map((row) => ({
    _id: row.id,
    title: row.title,
    description: row.description,
    role: row.role,
    impact: row.impact,
    techTags: row.tech_tags ?? [],
    features: row.features ?? [],
    liveUrl: row.live_url,
    githubUrl: row.github_url,
    imageUrl: row.image_url,
    featured: row.featured,
    order: row.sort_order,
  }));

  const skills = (categoriesResult.data ?? []).map((category) => ({
    _id: category.id,
    name: category.name,
    order: category.sort_order,
    skills: (skillsResult.data ?? [])
      .filter((skill) => skill.category_id === category.id)
      .map((skill) => ({
        _id: skill.id,
        name: skill.name,
        order: skill.sort_order,
      })),
  }));

  return {
    profile: {
      name: profileRow.name,
      role: profileRow.role,
      summary: profileRow.summary,
      email: profileRow.email,
      phone: profileRow.phone,
      location: profileRow.location,
      linkedinUrl: profileRow.linkedin_url,
      githubUrl: profileRow.github_url,
      resumeUrl: profileRow.resume_url,
      imageUrl: profileRow.image_url,
      stats: profileRow.stats ?? [],
    },
    settings: {
      siteTitle: settingsRow.site_title,
      metaDescription: settingsRow.meta_description,
      ogImageUrl: settingsRow.og_image_url,
      availableForWork: settingsRow.available_for_work,
      themePreference: settingsRow.theme_preference,
    },
    projects,
    skills,
    education: (educationResult.data ?? []).map((row) => ({
      _id: row.id,
      degree: row.degree,
      institution: row.institution,
      affiliation: row.affiliation,
      startYear: row.start_year,
      endYear: row.end_year,
      description: row.description,
      order: row.sort_order,
    })),
    achievements: (achievementsResult.data ?? []).map((row) => ({
      _id: row.id,
      text: row.text,
      order: row.sort_order,
    })),
    strengths: (strengthsResult.data ?? []).map((row) => ({
      _id: row.id,
      text: row.text,
      order: row.sort_order,
    })),
  };
});
