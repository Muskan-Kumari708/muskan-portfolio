import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import type { Profile } from "@/types/portfolio";
import { SafeExternalLink } from "@/components/public/SafeExternalLink";

const footerLinks = [
  ["Home", "home"],
  ["About", "about"],
  ["Education", "education"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Achievements", "achievements"],
  ["Contact", "contact"],
] as const;

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a
              aria-label="Back to home"
              className="inline-flex size-11 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold text-white"
              href="#home"
            >
              MK
            </a>
            <p className="mt-4 max-w-sm text-justify text-sm font-light leading-normal text-slate-600 dark:text-slate-300">
              {profile.name} · {profile.role}
            </p>
            <div className="mt-4 flex gap-2">
              {profile.linkedinUrl.startsWith("https://") ? (
                <SafeExternalLink
                  aria-label="LinkedIn profile"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-white focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  href={profile.linkedinUrl}
                >
                  <Linkedin aria-hidden="true" size={17} />
                </SafeExternalLink>
              ) : null}
              {profile.githubUrl.startsWith("https://") ? (
                <SafeExternalLink
                  aria-label="GitHub profile"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-white focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  href={profile.githubUrl}
                >
                  <Github aria-hidden="true" size={17} />
                </SafeExternalLink>
              ) : null}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold leading-tight text-slate-900 dark:text-white">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map(([label, id]) => (
                <a
                  className="flex min-h-11 items-center text-sm text-slate-600 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-blue-300"
                  href={`#${id}`}
                  key={id}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-semibold leading-tight text-slate-900 dark:text-white">Let’s connect</h2>
            <a
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-blue-300"
              href={`mailto:${profile.email}`}
            >
              {profile.email} <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a className="flex min-h-11 items-center hover:text-blue-700 dark:hover:text-blue-300" href="#home">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
