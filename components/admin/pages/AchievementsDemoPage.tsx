"use client";

import { useEffect, useState } from "react";
import { AdminPageHeader, DemoLoading, DemoSaveActions } from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type Entry = { id: string; text: string; sort_order: number };

export function AchievementsDemoPage() {
  const [draft, setDraft] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function load() {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.from("achievements").select("*").order("sort_order");
    if (error) setStatus(error.message);
    setDraft((data ?? []).map((row) => ({ id: row.id, text: row.text, sort_order: row.sort_order })));
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  async function save() {
    setStatus("Saving…");
    const supabase = createSupabaseBrowserClient();
    const { data: existing } = await supabase.from("achievements").select("id");
    const ids = draft.map((item) => item.id);
    const removed = (existing ?? []).map((item) => item.id).filter((id) => !ids.includes(id));
    const { error } = await supabase.from("achievements").upsert(draft.map((item, index) => ({ id: item.id, text: item.text, sort_order: index })));
    if (error) { setStatus(error.message); return; }
    if (removed.length) {
      const deleted = await supabase.from("achievements").delete().in("id", removed);
      if (deleted.error) { setStatus(deleted.error.message); return; }
    }
    setStatus("Saved to Supabase.");
  }

  return (
    <>
      <AdminPageHeader title="Achievements & certifications" description="Manage live achievements and certification details." />
      {loading ? <DemoLoading /> : <div className="space-y-5">
        <div className="flex justify-end"><button className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold" onClick={() => setDraft((current) => [...current, { id: `achievement-${crypto.randomUUID()}`, text: "New achievement", sort_order: current.length }])} type="button">Add achievement</button></div>
        {draft.map((achievement, index) => (
          <section className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6" key={achievement.id}>
            <div className="min-w-0 flex-1"><FormField id={`achievement-${index}`} label={`Achievement ${index + 1}`} value={achievement.text} onChange={(value) => setDraft((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, text: value } : item))} multiline required /></div>
            <button className="self-end text-sm font-semibold text-rose-700" onClick={() => setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))} type="button">Remove</button>
          </section>
        ))}
        <DemoSaveActions status={status} onSave={() => void save()} onReset={() => void load()} />
      </div>}
    </>
  );
}
