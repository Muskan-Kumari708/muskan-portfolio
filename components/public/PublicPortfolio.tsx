// Composes all visible sections of the public portfolio page.
import type { PortfolioData } from "@/types/portfolio";
import { Navbar } from "@/components/public/Navbar";
import { Hero } from "@/components/public/Hero";
import { AboutSection } from "@/components/public/AboutSection";
import { EducationSection } from "@/components/public/EducationSection";
import { SkillsSection } from "@/components/public/SkillsSection";
import { ProjectsSection } from "@/components/public/ProjectsSection";
import { AchievementsSection } from "@/components/public/AchievementsSection";
import { ContactSection } from "@/components/public/ContactSection";
import { Footer } from "@/components/public/Footer";
import { ScrollControls } from "@/components/public/ScrollControls";

export function PublicPortfolio({ data }: { data: PortfolioData }) {
  return (
    <>
      <a
        className="sr-only z-[100] rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        href="#main-content"
      >
        Skip to content
      </a>
      <Navbar />
      <ScrollControls />
      <main id="main-content">
        <Hero profile={data.profile} settings={data.settings} />
        <AboutSection profile={data.profile} />
        <EducationSection items={data.education} />
        <SkillsSection categories={data.skills} />
        <ProjectsSection projects={data.projects} />
        <AchievementsSection
          achievements={data.achievements}
          strengths={data.strengths}
        />
        <ContactSection profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </>
  );
}
