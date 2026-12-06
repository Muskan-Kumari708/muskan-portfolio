"use client";

import { useEffect, useState } from "react";
import { AdminPageHeader, DemoLoading, DemoSaveActions } from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type Settings = { site_title: string; meta_description: string; og_image_url: string; available_for_work: boolean; theme_preference: "light" | "dark" | "system" };

const empty: Settings = { site_title: "", meta_description: "", og_image_url: "", available_for_work: true, theme_preference: "light" };

export function SettingsDemoPage() {
  const [draft, setDraft] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function load() {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
    if (error) setStatus(error.message);
    if (data) setDraft({ site_title: data.site_title, meta_description: data.meta_description, og_image_url: data.og_image_url, available_for_work: data.available_for_work, theme_preference: data.theme_preference });
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  async function save() {
    setStatus("Saving…");
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("site_settings").upsert({ id: 1, ...draft });
    setStatus(error ? error.message : "Saved to Supabase.");
  }

  return (
    <>
      <AdminPageHeader title="Settings" description="Manage live SEO and availability settings." />
      {loading ? <DemoLoading /> : <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><FormField id="settings-title" label="Site title" value={draft.site_title} onChange={(value) => setDraft((current) => ({ ...current, site_title: value }))} maxLength={160} required /></div>
          <div className="sm:col-span-2"><FormField id="settings-description" label="Meta description" value={draft.meta_description} onChange={(value) => setDraft((current) => ({ ...current, meta_description: value }))} maxLength={320} multiline /></div>
          <FormField id="settings-og-image" label="Open Graph image URL" value={draft.og_image_url} onChange={(value) => setDraft((current) => ({ ...current, og_image_url: value }))} maxLength={2048} />
          <div><label className="mb-2 block text-sm font-semibold" htmlFor="settings-theme">Preferred theme</label><select className="min-h-11 w-full rounded-xl border px-3.5" id="settings-theme" onChange={(event) => setDraft((current) => ({ ...current, theme_preference: event.target.value as Settings["theme_preference"] }))} value={draft.theme_preference}><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select></div>
          <label className="flex min-h-12 items-center gap-3 rounded-xl border px-4 sm:col-span-2"><input checked={draft.available_for_work} className="size-4 accent-blue-600" onChange={(event) => setDraft((current) => ({ ...current, available_for_work: event.target.checked }))} type="checkbox" />Show availability</label>
        </div>
        <DemoSaveActions status={status} onSave={() => void save()} onReset={() => void load()} />
      </div>}
    </>
  );
}
