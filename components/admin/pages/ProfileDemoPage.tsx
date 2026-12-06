"use client";

import { useEffect, useState } from "react";
import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type ProfileDraft = {
  name: string;
  role: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  linkedin_url: string;
  github_url: string;
  resume_url: string;
  image_url: string;
  stats: { label: string; value: string }[];
};

const emptyProfile: ProfileDraft = {
  name: "",
  role: "",
  summary: "",
  email: "",
  phone: "",
  location: "",
  linkedin_url: "",
  github_url: "",
  resume_url: "",
  image_url: "",
  stats: [],
};

export function ProfileDemoPage() {
  const [draft, setDraft] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function loadProfile() {
    setLoading(true);
    setStatus("");
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("profile")
      .select("*")
      .eq("id", 1)
      .maybeSingle();
    if (error) {
      setStatus(error.message);
    } else if (data) {
      setDraft({
        name: data.name,
        role: data.role,
        summary: data.summary,
        email: data.email,
        phone: data.phone,
        location: data.location,
        linkedin_url: data.linkedin_url,
        github_url: data.github_url,
        resume_url: data.resume_url,
        image_url: data.image_url,
        stats: data.stats ?? [],
      });
    }
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadProfile(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  async function saveProfile() {
    setStatus("Saving…");
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("profile").upsert({
      id: 1,
      ...draft,
      updated_at: new Date().toISOString(),
    });
    setStatus(error ? error.message : "Saved to Supabase.");
  }

  function update<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <AdminPageHeader title="Profile" description="Update the live profile shown on the public portfolio." />
      {loading ? (
        <DemoLoading />
      ) : (
        <form className="space-y-6" noValidate onSubmit={(event) => event.preventDefault()}>
          <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 sm:p-6">
            <FormField id="profile-name" label="Name" value={draft.name} onChange={(value) => update("name", value)} maxLength={120} required />
            <FormField id="profile-role" label="Role" value={draft.role} onChange={(value) => update("role", value)} maxLength={160} required />
            <div className="sm:col-span-2">
              <FormField id="profile-summary" label="Summary" value={draft.summary} onChange={(value) => update("summary", value)} maxLength={5000} multiline />
            </div>
            <FormField id="profile-email" label="Email" type="email" value={draft.email} onChange={(value) => update("email", value)} required />
            <FormField id="profile-phone" label="Phone" value={draft.phone} onChange={(value) => update("phone", value)} maxLength={40} />
            <FormField id="profile-location" label="Location" value={draft.location} onChange={(value) => update("location", value)} maxLength={180} />
            <FormField id="profile-linkedin" label="LinkedIn URL" value={draft.linkedin_url} onChange={(value) => update("linkedin_url", value)} maxLength={2048} />
            <FormField id="profile-github" label="GitHub URL" value={draft.github_url} onChange={(value) => update("github_url", value)} maxLength={2048} />
            <FormField id="profile-resume" label="Resume URL" value={draft.resume_url} onChange={(value) => update("resume_url", value)} maxLength={2048} />
            <FormField id="profile-image" label="Profile image URL" value={draft.image_url} onChange={(value) => update("image_url", value)} maxLength={2048} />
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Profile statistics</h2>
              <button className="min-h-10 rounded-xl border border-slate-300 px-4 text-sm font-semibold" onClick={() => update("stats", [...draft.stats, { label: "", value: "" }])} type="button">
                Add statistic
              </button>
            </div>
            <div className="space-y-4">
              {draft.stats.map((stat, index) => (
                <div className="grid gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950 sm:grid-cols-[1fr_1fr_auto]" key={`${index}-${stat.label}`}>
                  <FormField id={`stat-label-${index}`} label="Label" value={stat.label} onChange={(value) => setDraft((current) => ({ ...current, stats: current.stats.map((item, itemIndex) => itemIndex === index ? { ...item, label: value } : item) }))} maxLength={120} />
                  <FormField id={`stat-value-${index}`} label="Value" value={stat.value} onChange={(value) => setDraft((current) => ({ ...current, stats: current.stats.map((item, itemIndex) => itemIndex === index ? { ...item, value } : item) }))} maxLength={80} />
                  <button className="min-h-11 self-end rounded-xl px-3 text-sm font-semibold text-rose-700" onClick={() => update("stats", draft.stats.filter((_, itemIndex) => itemIndex !== index))} type="button">Remove</button>
                </div>
              ))}
            </div>
          </section>
          <DemoSaveActions status={status} onSave={() => void saveProfile()} onReset={() => void loadProfile()} />
        </form>
      )}
    </>
  );
}
