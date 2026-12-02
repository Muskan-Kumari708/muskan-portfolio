"use client";

import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { useLocalDemoData } from "@/components/admin/useLocalDemoData";
import {
  defaultDemoProfile,
  demoStorageKeys,
  profileDemoSchema,
} from "@/lib/admin-demo-data";

type ProfileDraft = typeof defaultDemoProfile;

export function ProfileDemoPage() {
  const store = useLocalDemoData(
    demoStorageKeys.profile,
    profileDemoSchema,
    defaultDemoProfile,
  );

  function update<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    store.setDraft((current) => ({ ...current, [key]: value }));
  }

  function updateStat(index: number, key: "label" | "value", value: string) {
    store.setDraft((current) => ({
      ...current,
      stats: current.stats.map((stat, statIndex) =>
        statIndex === index ? { ...stat, [key]: value } : stat,
      ),
    }));
  }

  return (
    <>
      <AdminPageHeader
        title="Profile"
        description="Edit the sample introduction and contact details used by the portfolio data."
      />
      {!store.ready ? (
        <DemoLoading />
      ) : (
        <form className="space-y-6" noValidate onSubmit={(event) => event.preventDefault()}>
          <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 sm:p-6">
            <FormField id="profile-name" label="Name" value={store.draft.name} onChange={(value) => update("name", value)} maxLength={120} required />
            <FormField id="profile-role" label="Role" value={store.draft.role} onChange={(value) => update("role", value)} maxLength={160} required />
            <div className="sm:col-span-2">
              <FormField id="profile-summary" label="Summary" value={store.draft.summary} onChange={(value) => update("summary", value)} maxLength={5000} multiline />
            </div>
            <FormField id="profile-email" label="Email" type="email" value={store.draft.email} onChange={(value) => update("email", value)} required />
            <FormField id="profile-phone" label="Phone" value={store.draft.phone} onChange={(value) => update("phone", value)} maxLength={40} />
            <FormField id="profile-location" label="Location" value={store.draft.location} onChange={(value) => update("location", value)} maxLength={180} />
            <FormField id="profile-linkedin" label="LinkedIn URL" value={store.draft.linkedinUrl} onChange={(value) => update("linkedinUrl", value)} maxLength={2048} />
            <FormField id="profile-github" label="GitHub URL" value={store.draft.githubUrl} onChange={(value) => update("githubUrl", value)} maxLength={2048} />
            <FormField id="profile-resume" label="Resume URL" value={store.draft.resumeUrl} onChange={(value) => update("resumeUrl", value)} maxLength={2048} />
            <FormField id="profile-image" label="Profile image URL" value={store.draft.imageUrl} onChange={(value) => update("imageUrl", value)} maxLength={2048} />
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">Profile statistics</h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Short values shown near the introduction.</p>
              </div>
              <button
                className="min-h-10 rounded-xl border border-slate-300 px-4 text-sm font-semibold hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:hover:bg-slate-800"
                onClick={() => update("stats", [...store.draft.stats, { label: "", value: "" }])}
                type="button"
              >
                Add statistic
              </button>
            </div>
            <div className="space-y-4">
              {store.draft.stats.map((stat, index) => (
                <div className="grid gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950 sm:grid-cols-[1fr_1fr_auto]" key={`${index}-${stat.label}`}>
                  <FormField id={`stat-label-${index}`} label="Label" value={stat.label} onChange={(value) => updateStat(index, "label", value)} maxLength={120} />
                  <FormField id={`stat-value-${index}`} label="Value" value={stat.value} onChange={(value) => updateStat(index, "value", value)} maxLength={80} />
                  <button
                    aria-label={`Remove statistic ${index + 1}`}
                    className="min-h-11 self-end rounded-xl px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-300 dark:hover:bg-rose-950"
                    onClick={() => update("stats", store.draft.stats.filter((_, statIndex) => statIndex !== index))}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </section>
          <DemoSaveActions status={store.status} onSave={store.save} onReset={store.reset} />
        </form>
      )}
    </>
  );
}
