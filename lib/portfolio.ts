import { unstable_cache } from "next/cache";
import { AchievementModel } from "@/models/Achievement";
import { EducationModel } from "@/models/Education";
import { ProfileModel } from "@/models/Profile";
import { ProjectModel } from "@/models/Project";
import { SiteSettingsModel } from "@/models/SiteSettings";
import { SkillCategoryModel } from "@/models/SkillCategory";
import { StrengthModel } from "@/models/Strength";
import { connectDB } from "@/lib/db";
import { fallbackPortfolio } from "@/lib/data";
import { serializePortfolioParts } from "@/lib/serializers";
import type { PortfolioData } from "@/types/portfolio";

const readCachedPortfolio = unstable_cache(
  async (): Promise<PortfolioData> => {
    try {
      await connectDB();
      const [profile, settings, projects, skills, education, achievements, strengths] =
        await Promise.all([
          ProfileModel.findOne({ key: "main" }).lean().exec(),
          SiteSettingsModel.findOne({ key: "main" }).lean().exec(),
          ProjectModel.find().sort({ order: 1 }).lean().exec(),
          SkillCategoryModel.find().sort({ order: 1 }).lean().exec(),
          EducationModel.find().sort({ order: 1 }).lean().exec(),
          AchievementModel.find().sort({ order: 1 }).lean().exec(),
          StrengthModel.find().sort({ order: 1 }).lean().exec(),
        ]);

      if (!profile || !settings) return fallbackPortfolio;

      return serializePortfolioParts({
        profile,
        settings,
        projects,
        skills,
        education,
        achievements,
        strengths,
      });
    } catch (error) {
      console.error("Unable to load portfolio data from MongoDB.", error);
      return fallbackPortfolio;
    }
  },
  ["portfolio-data-v1"],
  { revalidate: 3600, tags: ["portfolio"] },
);

export async function getPortfolioData(): Promise<PortfolioData> {
  return readCachedPortfolio();
}
