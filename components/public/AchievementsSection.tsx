import { Award, HeartHandshake } from "lucide-react";
import type { Achievement, Strength } from "@/types/portfolio";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/public/SectionHeading";

interface AchievementsSectionProps {
  achievements: Achievement[];
  strengths: Strength[];
}

export function AchievementsSection({
  achievements,
  strengths,
}: AchievementsSectionProps) {
  return (
    <section
      className="bg-slate-50 py-8 sm:py-16 dark:bg-slate-900/40"
      id="achievements"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Progress & perspective"
            title="Steady practice, lasting growth"
          />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:scale-[1.01] hover:shadow-lg sm:p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <Award aria-hidden="true" size={20} />
                </span>
                <h3 className="text-xl font-semibold leading-tight text-slate-950 dark:text-white">
                  Achievements
                </h3>
              </div>
              {achievements.length ? (
                <ul className="mt-5 space-y-3">
                  {achievements.map((achievement) => (
                    <li className="flex gap-3 text-left text-sm leading-normal text-slate-600 sm:text-justify dark:text-slate-300" key={achievement._id}>
                      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-blue-600" />
                      {achievement.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6">
                  <EmptyState title="Achievements coming soon" description="Milestones will appear here." />
                </div>
              )}
            </article>
          </Reveal>
          <Reveal>
            <article className="h-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:scale-[1.01] hover:shadow-lg sm:p-6 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  <HeartHandshake aria-hidden="true" size={20} />
                </span>
                <h3 className="text-xl font-semibold leading-tight text-slate-950 dark:text-white">
                  Strengths
                </h3>
              </div>
              {strengths.length ? (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {strengths.map((strength) => (
                    <li
                      className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium leading-normal text-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      key={strength._id}
                    >
                      {strength.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-6">
                  <EmptyState title="Strengths coming soon" description="Personal strengths will appear here." />
                </div>
              )}
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
