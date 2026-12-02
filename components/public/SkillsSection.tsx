import type { SkillCategory } from "@/types/portfolio";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/public/SectionHeading";

export function SkillsSection({ categories }: { categories: SkillCategory[] }) {
  return (
    <section className="bg-slate-50 py-20 sm:py-28 dark:bg-slate-900/40" id="skills">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="Tools I use to bring ideas to life"
            description="A growing toolkit across frontend, backend, and the foundations of computer science."
          />
        </Reveal>
        {categories.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Reveal key={category._id}>
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950">
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                    {category.name}
                  </h3>
                  {category.skills.length ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <li
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                          key={skill._id}
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Skills will appear here.</p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState title="Skills coming soon" description="Technical skills will appear here." />
        )}
      </div>
    </section>
  );
}
