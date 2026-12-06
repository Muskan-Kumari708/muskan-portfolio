import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import type { Profile, SiteSettings } from "@/types/portfolio";
import { ProfileImage } from "@/components/public/ProfileImage";
import { SafeExternalLink } from "@/components/public/SafeExternalLink";

interface HeroProps {
  profile: Profile;
  settings: SiteSettings;
}

export function Hero({ profile, settings }: HeroProps) {
  const intro = profile.summary.split(/\n\s*\n/)[0] || profile.summary;

  return (
    <section
      className="relative isolate overflow-hidden bg-white dark:bg-slate-950"
      id="home"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-36 -top-48 size-[34rem] rounded-full bg-blue-100/70 blur-3xl dark:bg-blue-950/40" />
        <div className="absolute -left-48 bottom-0 size-[28rem] rounded-full bg-indigo-100/60 blur-3xl dark:bg-indigo-950/30" />
      </div>
      <div className="home-hero-grid mx-auto grid max-w-6xl items-center gap-4 px-5 py-8 pt-14 sm:px-8 sm:py-16 md:pt-24 lg:min-h-[calc(100svh-4.5625rem)] lg:grid-cols-[1fr_0.9fr] lg:items-stretch lg:gap-4 lg:pt-28 lg:pb-16">
        <div className="home-hero-copy order-1 lg:order-1">
          {settings.availableForWork ? (
            <div className="home-hero-availability mb-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-800 sm:mb-7 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
              <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
              Currently Interning
            </div>
          ) : null}
          <p className="text-base font-semibold text-blue-700 dark:text-blue-300">
            Hello, I&apos;m
          </p>
          <h1 className="mt-2 max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-4xl dark:text-white">
            {profile.name}
          </h1>
          <p className="mt-1 text-base font-medium leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
            {profile.role}
          </p>
          <p className="home-hero-summary mt-2 line-clamp-4 max-w-2xl text-left text-lg font-light leading-7 text-slate-600 sm:line-clamp-none dark:text-slate-300">
            {intro}
          </p>
          <p className="home-hero-location mt-2 inline-flex items-center gap-2 text-sm font-medium leading-normal text-slate-500 dark:text-slate-400">
            <MapPin aria-hidden="true" size={17} />
            {profile.location}
          </p>

          <div className="home-hero-actions mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 sm:mt-8 sm:gap-x-5">
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-600 px-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-5"
              href="#contact"
            >
              Get in Touch <ArrowUpRight aria-hidden="true" size={17} />
            </a>
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300"
              href="#projects"
            >
              View Projects <ArrowDown aria-hidden="true" size={16} />
            </a>
            {profile.resumeUrl ? (
              <a
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:text-blue-300"
                download
                href={profile.resumeUrl}
              >
                Download Resume <Download aria-hidden="true" size={16} />
              </a>
            ) : null}
          </div>

          <div className="home-hero-socials mt-5 flex items-center gap-3 sm:mt-7">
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

          <dl className="home-hero-stats mt-9 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
            {profile.stats.map((stat) => (
              <div
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm backdrop-blur transition duration-300 hover:scale-[1.02] hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80"
                key={`${stat.value}-${stat.label}`}
              >
                <dt className="text-xs font-medium leading-normal text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="home-hero-image relative order-2 mx-auto w-full max-w-[17rem] sm:max-w-sm lg:order-2 lg:flex lg:h-full lg:max-w-md lg:flex-col">
          <div className="absolute -inset-3 rotate-3 rounded-[2.3rem] bg-gradient-to-br from-blue-200 via-indigo-100 to-cyan-100 dark:from-blue-900 dark:via-indigo-950 dark:to-cyan-950" />
          <div className="relative rounded-[2rem] bg-white p-2 shadow-lg shadow-slate-900/10 transition duration-300 hover:scale-[1.03] hover:shadow-2xl dark:bg-slate-900 lg:flex lg:flex-1 lg:flex-col">
            <ProfileImage className="lg:h-full lg:aspect-auto" name={profile.name} src={profile.imageUrl} />
          </div>
          <div className="home-hero-focus-card group absolute -bottom-5 -left-5 hidden rounded-2xl shadow-xl transition-transform duration-300 hover:scale-105 sm:block">
            <div
              aria-hidden="true"
              className="rainbow-glow pointer-events-none absolute -inset-7 rounded-[2rem] blur-2xl"
            />
            <div className="relative rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs font-medium leading-normal text-slate-500 dark:text-slate-400">Focused on</p>
              <p className="mt-1 text-sm font-semibold leading-normal text-slate-900 dark:text-white">
                {profile.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
