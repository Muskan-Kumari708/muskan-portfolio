import { GraduationCap } from "lucide-react";
import type { Education } from "@/types/portfolio";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/public/SectionHeading";

export function EducationSection({ items }: { items: Education[] }) {
  return (
    <section className="bg-white py-20 sm:py-28 dark:bg-slate-950" id="education">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Learning, one step at a time"
            description="The academic foundation behind my work in computer science and software development."
          />
        </Reveal>
        {items.length ? (
          <div className="relative ml-3 border-l border-blue-200 pl-8 dark:border-blue-900">
            {items.map((item) => (
              <Reveal className="relative pb-6 last:pb-0" key={item._id}>
                <span className="absolute -left-[2.65rem] top-1 flex size-10 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-white shadow-sm dark:border-slate-950">
                  <GraduationCap aria-hidden="true" size={17} />
                </span>
                <article className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                    {item.startYear}–{item.endYear}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-slate-700 dark:text-slate-200">
                    {item.institution}
                  </p>
                  {item.affiliation ? (
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {item.affiliation}
                    </p>
                  ) : null}
                  {item.description ? (
                    <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState title="Education details coming soon" description="Education history will appear here." />
        )}
      </div>
    </section>
  );
}
