import { Code2, Mail, MapPin } from "lucide-react";
import type { Profile } from "@/types/portfolio";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/public/SectionHeading";

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section className="bg-slate-50 py-8 sm:py-16 dark:bg-slate-900/40" id="about">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
          <div>
            <Reveal>
              <SectionHeading eyebrow="A little about me" title="Building with curiosity and care" className="mb-5" />
            </Reveal>
            <Reveal>
              <div className="space-y-4 text-justify text-base font-light leading-relaxed text-slate-600 dark:text-slate-300">
                {profile.summary.split(/\n\s*\n/).map((paragraph, index) => (
                  <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal className="grid gap-2 lg:mt-8">
            {[
              { icon: Code2, label: "Role", detail: profile.role },
              { icon: MapPin, label: "Location", detail: profile.location },
              { icon: Mail, label: "Email", detail: profile.email },
            ].map(({ icon: Icon, label, detail }) => (
              <div
                className="flex min-w-0 items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:scale-[1.02] hover:shadow-lg dark:border-slate-800 dark:bg-slate-950"
                key={label}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold leading-tight text-slate-900 dark:text-white">{label}</h3>
                  <p className="mt-1 break-words text-sm leading-normal text-slate-500 dark:text-slate-400">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
