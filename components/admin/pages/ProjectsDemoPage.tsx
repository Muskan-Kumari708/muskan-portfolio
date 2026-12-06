"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { AdminPageHeader, DemoLoading, DemoSaveActions } from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type ProjectDraft = {
  id: string;
  title: string;
  description: string;
  role: string;
  impact: string;
  tech_tags: string[];
  features: string[];
  live_url: string;
  github_url: string;
  image_url: string;
  featured: boolean;
  sort_order: number;
};

export function ProjectsDemoPage() {
  const [draft, setDraft] = useState<ProjectDraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function loadProjects() {
    setLoading(true);
    setStatus("");
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.from("projects").select("*").order("sort_order");
    if (error) setStatus(error.message);
    setDraft((data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      role: row.role,
      impact: row.impact,
      tech_tags: row.tech_tags ?? [],
      features: row.features ?? [],
      live_url: row.live_url,
      github_url: row.github_url,
      image_url: row.image_url,
      featured: row.featured,
      sort_order: row.sort_order,
    })));
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadProjects(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  function update(index: number, patch: Partial<ProjectDraft>) {
    setDraft((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item));
  }

  async function saveProjects() {
    setStatus("Saving…");
    const supabase = createSupabaseBrowserClient();
    const { data: existing } = await supabase.from("projects").select("id");
    const currentIds = draft.map((item) => item.id);
    const removedIds = (existing ?? []).map((item) => item.id).filter((id) => !currentIds.includes(id));

    const { error: upsertError } = await supabase.from("projects").upsert(
      draft.map((item, index) => ({ ...item, sort_order: index })),
      { onConflict: "id" },
    );
    if (upsertError) {
      setStatus(upsertError.message);
      return;
    }
    if (removedIds.length) {
      const { error: deleteError } = await supabase.from("projects").delete().in("id", removedIds);
      if (deleteError) {
        setStatus(deleteError.message);
        return;
      }
    }
    setStatus("Saved to Supabase.");
  }

  async function uploadImage(index: number, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Uploading…");
    const supabase = createSupabaseBrowserClient();
    const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const path = `projects/${draft[index].id}-${Date.now()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("project-images").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (uploadError) {
      setStatus(uploadError.message);
      return;
    }
    const { data } = supabase.storage.from("project-images").getPublicUrl(path);
    update(index, { image_url: data.publicUrl });
    setStatus("Image uploaded. Save projects to apply the URL.");
  }

  function addProject() {
    setDraft((current) => [...current, {
      id: `project-${crypto.randomUUID()}`,
      title: "New project",
      description: "",
      role: "",
      impact: "",
      tech_tags: [],
      features: [],
      live_url: "",
      github_url: "",
      image_url: "",
      featured: false,
      sort_order: current.length,
    }]);
  }

  return (
    <>
      <AdminPageHeader title="Projects" description="Create, update, remove and upload images for live projects." />
      {loading ? <DemoLoading /> : (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold" disabled={draft.length >= 50} onClick={addProject} type="button">Add project</button>
          </div>
          {draft.map((project, index) => (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6" key={project.id}>
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold">Project {index + 1}</h2>
                <button className="min-h-10 rounded-lg px-3 text-sm font-semibold text-rose-700" onClick={() => setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))} type="button">Remove</button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id={`project-title-${index}`} label="Title" value={project.title} onChange={(value) => update(index, { title: value })} maxLength={180} required />
                <FormField id={`project-role-${index}`} label="Role" value={project.role} onChange={(value) => update(index, { role: value })} maxLength={180} />
                <div className="sm:col-span-2"><FormField id={`project-description-${index}`} label="Description" value={project.description} onChange={(value) => update(index, { description: value })} maxLength={5000} multiline /></div>
                <FormField id={`project-impact-${index}`} label="Impact" value={project.impact} onChange={(value) => update(index, { impact: value })} maxLength={1000} />
                <FormField id={`project-tags-${index}`} label="Technology tags" value={project.tech_tags.join(", ")} onChange={(value) => update(index, { tech_tags: value.split(",").map((item) => item.trim()).filter(Boolean) })} maxLength={2000} />
                <div className="sm:col-span-2"><FormField id={`project-features-${index}`} label="Features (one per line)" value={project.features.join("\n")} onChange={(value) => update(index, { features: value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean) })} maxLength={6000} multiline /></div>
                <FormField id={`project-live-${index}`} label="Live URL" value={project.live_url} onChange={(value) => update(index, { live_url: value })} maxLength={2048} />
                <FormField id={`project-github-${index}`} label="GitHub URL" value={project.github_url} onChange={(value) => update(index, { github_url: value })} maxLength={2048} />
                <FormField id={`project-image-${index}`} label="Image URL" value={project.image_url} onChange={(value) => update(index, { image_url: value })} maxLength={2048} />
                <label className="flex flex-col gap-2 self-end text-sm font-semibold">Project image
                  <input accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml" className="min-h-11 rounded-xl border border-slate-300 px-3 py-2" onChange={(event) => void uploadImage(index, event)} type="file" />
                </label>
                <label className="flex min-h-11 items-center gap-3 self-end rounded-xl border border-slate-200 px-3.5 text-sm font-medium dark:border-slate-700">
                  <input checked={project.featured} className="size-4 accent-blue-600" onChange={(event) => update(index, { featured: event.target.checked })} type="checkbox" />
                  Featured project
                </label>
              </div>
            </section>
          ))}
          <DemoSaveActions status={status} onSave={() => void saveProjects()} onReset={() => void loadProjects()} />
        </div>
      )}
    </>
  );
}
