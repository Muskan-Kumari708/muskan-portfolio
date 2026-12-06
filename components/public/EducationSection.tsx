import { GraduationCap } from "lucide-react";
import type { Education } from "@/types/portfolio";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/public/SectionHeading";

export function EducationSection({ items }: { items: Education[] }) {
  return (
    <section className="bg-white py-8 sm:py-16 dark:bg-slate-950" id="education">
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
              <Reveal className="relative pb-5 last:pb-0" key={item._id}>
                <span className="absolute -left-[3.25rem] top-1 flex size-10 items-center justify-center rounded-full border-4 border-white bg-blue-600 text-white shadow-sm dark:border-slate-950">
                  <GraduationCap aria-hidden="true" size={17} />
                </span>
                <article className="min-h-40 w-full rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-lg sm:p-6 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                    {item.startYear}–{item.endYear}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white">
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
                    <p className="mt-4 text-justify text-sm font-light leading-normal text-slate-600 dark:text-slate-300">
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
