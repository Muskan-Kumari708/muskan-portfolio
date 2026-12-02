import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import type { Profile, SiteSettings } from "@/types/portfolio";
import { ProfileImage } from "@/components/public/ProfileImage";
import { SafeExternalLink } from "@/components/public/SafeExternalLink";

interface HeroProps {
  profile: Profile;
  settings: SiteSettings;
}

export function Hero({ profile, settings }: HeroProps) {
  const intro = profile.summary.split(/(?<=\.)\s/)[0] || profile.summary;

  return (
    <section
      className="relative isolate overflow-hidden bg-white dark:bg-slate-950"
      id="home"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-36 -top-48 size-[34rem] rounded-full bg-blue-100/70 blur-3xl dark:bg-blue-950/40" />
        <div className="absolute -left-48 bottom-0 size-[28rem] rounded-full bg-indigo-100/60 blur-3xl dark:bg-indigo-950/30" />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-28">
        <div className="order-2 lg:order-1">
          {settings.availableForWork ? (
            <div className="mb-7 inline-flex min-h-10 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
              Available for Internship
            </div>
          ) : null}
          <p className="text-base font-semibold text-blue-700 dark:text-blue-300">
            Hello, I&apos;m
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
            {profile.name}
          </h1>
          <p className="mt-5 text-xl font-medium leading-8 text-slate-700 sm:text-2xl dark:text-slate-200">
            {profile.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
            {intro}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            <MapPin aria-hidden="true" size={17} />
            {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              href="#contact"
            >
              Get in Touch <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300"
              href="#projects"
            >
              View Projects <ArrowDown aria-hidden="true" size={16} />
            </a>
            {profile.resumeUrl ? (
              <a
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300"
                download
                href={profile.resumeUrl}
              >
                Download Resume <Download aria-hidden="true" size={16} />
              </a>
            ) : null}
          </div>

          <div className="mt-7 flex items-center gap-3">
            {profile.linkedinUrl.startsWith("https://") ? (
              <SafeExternalLink
                aria-label="LinkedIn profile"
                className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                href={profile.linkedinUrl}
              >
                <Linkedin aria-hidden="true" size={18} />
              </SafeExternalLink>
            ) : null}
            {profile.githubUrl.startsWith("https://") ? (
              <SafeExternalLink
                aria-label="GitHub profile"
                className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                href={profile.githubUrl}
              >
                <Github aria-hidden="true" size={18} />
              </SafeExternalLink>
            ) : null}
          </div>

          <dl className="mt-11 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
            {profile.stats.map((stat) => (
              <div
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
                key={`${stat.value}-${stat.label}`}
              >
                <dt className="text-xs font-medium leading-5 text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-md">
          <div className="absolute -inset-3 rotate-3 rounded-[2.3rem] bg-gradient-to-br from-blue-200 via-indigo-100 to-cyan-100 dark:from-blue-900 dark:via-indigo-950 dark:to-cyan-950" />
          <div className="relative rounded-[2rem] bg-white p-2 shadow-2xl shadow-slate-900/10 dark:bg-slate-900">
            <ProfileImage name={profile.name} src={profile.imageUrl} />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Focused on</p>
            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
              {profile.role}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
