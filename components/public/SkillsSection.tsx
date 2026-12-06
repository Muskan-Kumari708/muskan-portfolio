import type { SkillCategory } from "@/types/portfolio";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/public/SectionHeading";

export function SkillsSection({ categories }: { categories: SkillCategory[] }) {
  return (
    <section className="bg-slate-50 py-8 sm:py-16 dark:bg-slate-900/40" id="skills">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="Tools I use to bring ideas to life"
          />
        </Reveal>
        {categories.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Reveal key={category._id}>
                <article className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg dark:border-slate-800 dark:bg-slate-950">
                  <h3 className="text-lg font-light leading-tight text-slate-950 dark:text-white">
                    {category.name}
                  </h3>
                  {category.skills.length ? (
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <li
                          className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[13px] leading-normal font-light text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-800 dark:hover:bg-blue-950/60 dark:hover:text-blue-200"
                          key={skill._id}
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm font-light text-slate-500 dark:text-slate-400">Skills will appear here.</p>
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
