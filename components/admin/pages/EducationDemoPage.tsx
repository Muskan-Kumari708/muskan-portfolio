"use client";

import { useEffect, useState } from "react";
import { AdminPageHeader, DemoLoading, DemoSaveActions } from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type Entry = { id: string; degree: string; institution: string; affiliation: string; start_year: number; end_year: number; description: string; sort_order: number };

export function EducationDemoPage() {
  const [draft, setDraft] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function load() {
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.from("education").select("*").order("sort_order");
    if (error) setStatus(error.message);
    setDraft((data ?? []).map((row) => ({ id: row.id, degree: row.degree, institution: row.institution, affiliation: row.affiliation, start_year: row.start_year, end_year: row.end_year, description: row.description, sort_order: row.sort_order })));
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  async function save() {
    setStatus("Saving…");
    const supabase = createSupabaseBrowserClient();
    const { data: existing } = await supabase.from("education").select("id");
    const ids = draft.map((item) => item.id);
    const removed = (existing ?? []).map((item) => item.id).filter((id) => !ids.includes(id));
    const { error } = await supabase.from("education").upsert(draft.map((item, index) => ({ ...item, sort_order: index })));
    if (error) { setStatus(error.message); return; }
    if (removed.length) {
      const deleted = await supabase.from("education").delete().in("id", removed);
      if (deleted.error) { setStatus(deleted.error.message); return; }
    }
    setStatus("Saved to Supabase.");
  }

  function update(index: number, patch: Partial<Entry>) {
    setDraft((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item));
  }

  return (
    <>
      <AdminPageHeader title="Education" description="Manage live education entries and dates." />
      {loading ? <DemoLoading /> : <div className="space-y-5">
        <div className="flex justify-end"><button className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold" onClick={() => setDraft((current) => [...current, { id: `education-${crypto.randomUUID()}`, degree: "New qualification", institution: "", affiliation: "", start_year: new Date().getFullYear(), end_year: new Date().getFullYear(), description: "", sort_order: current.length }])} type="button">Add education</button></div>
        {draft.map((entry, index) => (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6" key={entry.id}>
            <div className="mb-5 flex justify-between"><h2 className="text-lg font-semibold">Education {index + 1}</h2><button className="text-sm font-semibold text-rose-700" onClick={() => setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))} type="button">Remove</button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id={`education-degree-${index}`} label="Degree" value={entry.degree} onChange={(value) => update(index, { degree: value })} required />
              <FormField id={`education-institution-${index}`} label="Institution" value={entry.institution} onChange={(value) => update(index, { institution: value })} required />
              <FormField id={`education-affiliation-${index}`} label="Affiliation" value={entry.affiliation} onChange={(value) => update(index, { affiliation: value })} />
              <div className="grid grid-cols-2 gap-3"><FormField id={`education-start-${index}`} label="Start year" type="number" value={entry.start_year} onChange={(value) => update(index, { start_year: Number(value) })} /><FormField id={`education-end-${index}`} label="End year" type="number" value={entry.end_year} onChange={(value) => update(index, { end_year: Number(value) })} /></div>
              <div className="sm:col-span-2"><FormField id={`education-description-${index}`} label="Description" value={entry.description} onChange={(value) => update(index, { description: value })} multiline /></div>
            </div>
          </section>
        ))}
        <DemoSaveActions status={status} onSave={() => void save()} onReset={() => void load()} />
      </div>}
    </>
  );
}
