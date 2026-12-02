import { loadEnvConfig } from "@next/env";
import type { UpdateWriteOpResult } from "mongoose";
import { AchievementModel } from "@/models/Achievement";
import { EducationModel } from "@/models/Education";
import { ProfileModel } from "@/models/Profile";
import { ProjectModel } from "@/models/Project";
import { SiteSettingsModel } from "@/models/SiteSettings";
import { SkillCategoryModel } from "@/models/SkillCategory";
import { StrengthModel } from "@/models/Strength";
import { connectDB } from "@/lib/db";
import { fallbackPortfolio } from "@/lib/data";

loadEnvConfig(process.cwd());

type SeedOperation = () => Promise<UpdateWriteOpResult>;

async function reportCollection(
  name: string,
  operations: SeedOperation[],
): Promise<void> {
  const results = await Promise.all(operations.map((operation) => operation()));
  const inserted = results.reduce((total, result) => total + result.upsertedCount, 0);
  const skipped = results.length - inserted;
  console.info(`${name}: inserted ${inserted}, skipped ${skipped}`);
}

async function seed(): Promise<void> {
  await connectDB();

  const { profile, settings } = fallbackPortfolio;
  await reportCollection("Profile", [
    () => ProfileModel.updateOne(
      { key: "main" },
      { $setOnInsert: { key: "main", ...profile } },
      { upsert: true },
    ).exec(),
  ]);
  await reportCollection("SiteSettings", [
    () => SiteSettingsModel.updateOne(
      { key: "main" },
      { $setOnInsert: { key: "main", ...settings } },
      { upsert: true },
    ).exec(),
  ]);

  await reportCollection(
    "Project",
    fallbackPortfolio.projects.map((project) => {
      const { _id: key, ...values } = project;
      return () =>
        ProjectModel.updateOne(
          { key },
          { $setOnInsert: { key, ...values } },
          { upsert: true },
        ).exec();
    }),
  );

  await reportCollection(
    "SkillCategory",
    fallbackPortfolio.skills.map((category) => {
      const { _id: key, ...values } = category;
      const skills = values.skills.map((skill) => {
        const { _id: skillKey, ...skillValues } = skill;
        return { key: skillKey, ...skillValues };
      });
      return () =>
        SkillCategoryModel.updateOne(
          { key },
          { $setOnInsert: { key, ...values, skills } },
          { upsert: true },
        ).exec();
    }),
  );

  await reportCollection(
    "Education",
    fallbackPortfolio.education.map((entry) => {
      const { _id: key, ...values } = entry;
      return () =>
        EducationModel.updateOne(
          { key },
          { $setOnInsert: { key, ...values } },
          { upsert: true },
        ).exec();
    }),
  );

  await reportCollection(
    "Achievement",
    fallbackPortfolio.achievements.map((entry) => {
      const { _id: key, ...values } = entry;
      return () =>
        AchievementModel.updateOne(
          { key },
          { $setOnInsert: { key, ...values } },
          { upsert: true },
        ).exec();
    }),
  );

  await reportCollection(
    "Strength",
    fallbackPortfolio.strengths.map((entry) => {
      const { _id: key, ...values } = entry;
      return () =>
        StrengthModel.updateOne(
          { key },
          { $setOnInsert: { key, ...values } },
          { upsert: true },
        ).exec();
    }),
  );
}

seed()
  .catch((error: unknown) => {
    const detail = error instanceof Error ? error.message : "Unknown error";
    console.error(`Seed failed: ${detail}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    const mongoose = await import("mongoose");
    await mongoose.default.disconnect();
  });
