import Image from "next/image";
import { ArrowUpRight, Github, Layers3 } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { EmptyState } from "@/components/shared/EmptyState";
import { Reveal } from "@/components/shared/Reveal";
import { SafeExternalLink } from "@/components/public/SafeExternalLink";
import { SectionHeading } from "@/components/public/SectionHeading";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section className="bg-white py-8 sm:py-16 dark:bg-slate-950" id="projects">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects built to solve real problems"
          />
        </Reveal>
        {projects.length ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <Reveal key={project._id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <div className="relative flex aspect-[16/6] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-800 dark:via-blue-950/60 dark:to-indigo-950/60">
                    {project.imageUrl ? (
                      <Image
                        alt={`${project.title} preview`}
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        src={project.imageUrl}
                      />
                    ) : (
                      <div aria-hidden="true" className="flex items-center justify-center text-blue-700/70 dark:text-blue-300/70">
                        <Layers3 size={36} strokeWidth={1.3} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div>
                      <h3 className="text-xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white">
                        {project.title}
                      </h3>
                      {project.role ? (
                        <p className="mt-1.5 text-sm font-medium text-blue-700 dark:text-blue-300">
                          {project.role}
                        </p>
                      ) : null}
                      <p className="mt-2 text-left text-sm font-light leading-normal text-slate-600 sm:text-justify dark:text-slate-300">
                        {project.description}
                      </p>
                      {project.impact ? (
                        <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                          {project.impact}
                        </p>
                      ) : null}
                    </div>
                    {project.features.length ? (
                      <ul className="mt-4 space-y-1.5 text-sm leading-normal text-slate-600 dark:text-slate-300">
                        {project.features.map((feature) => (
                          <li className="flex gap-2.5" key={feature}>
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-600" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {project.techTags.length ? (
                      <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">
                        {project.techTags.map((tag) => (
                          <li
                            className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            key={tag}
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="mt-auto flex flex-wrap gap-3 pt-5">
                      {project.liveUrl ? (
                        <SafeExternalLink
                          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                          href={project.liveUrl}
                        >
                          Live Demo <ArrowUpRight aria-hidden="true" size={16} />
                        </SafeExternalLink>
                      ) : null}
                      {project.githubUrl ? (
                        <SafeExternalLink
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-500 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                          href={project.githubUrl}
                        >
                          <Github aria-hidden="true" size={16} /> Source code
                        </SafeExternalLink>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <EmptyState title="Projects coming soon" description="Selected projects will appear here." />
        )}
      </div>
    </section>
  );
}
