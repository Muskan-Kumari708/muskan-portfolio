"use client";

import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { useLocalDemoData } from "@/components/admin/useLocalDemoData";
import {
  defaultDemoProjects,
  demoStorageKeys,
  projectsDemoSchema,
} from "@/lib/admin-demo-data";

type ProjectDraft = (typeof defaultDemoProjects)[number];

function splitLines(value: string): string[] {
  return value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
}

function splitTags(value: string): string[] {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

export function ProjectsDemoPage() {
  const store = useLocalDemoData(
    demoStorageKeys.projects,
    projectsDemoSchema,
    defaultDemoProjects,
  );

  function updateProject(index: number, patch: Partial<ProjectDraft>) {
    store.setDraft((current) =>
      current.map((project, projectIndex) =>
        projectIndex === index ? { ...project, ...patch } : project,
      ),
    );
  }

  function addProject() {
    const id = `demo-project-${Date.now()}`;
    store.setDraft((current) => [
      ...current,
      {
        _id: id,
        title: "New project",
        description: "",
        role: "",
        impact: "",
        techTags: [],
        features: [],
        liveUrl: "",
        githubUrl: "",
        imageUrl: "",
        featured: false,
        order: current.length,
      },
    ]);
  }

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Edit the sample project list. Tags are comma-separated; enter one feature per line."
      />
      {!store.ready ? (
        <DemoLoading />
      ) : (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:hover:bg-slate-900"
              disabled={store.draft.length >= 50}
              onClick={addProject}
              type="button"
            >
              Add project
            </button>
          </div>
          {store.draft.map((project, index) => (
            <section
              aria-labelledby={`project-heading-${index}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              key={project._id}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold" id={`project-heading-${index}`}>
                  Project {index + 1}
                </h2>
                <button
                  aria-label={`Remove ${project.title}`}
                  className="min-h-10 rounded-lg px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-300 dark:hover:bg-rose-950"
                  onClick={() => store.setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                  type="button"
                >
                  Remove
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id={`project-title-${index}`} label="Title" value={project.title} onChange={(value) => updateProject(index, { title: value })} maxLength={180} required />
                <FormField id={`project-role-${index}`} label="Role" value={project.role ?? ""} onChange={(value) => updateProject(index, { role: value })} maxLength={180} />
                <div className="sm:col-span-2">
                  <FormField id={`project-description-${index}`} label="Description" value={project.description} onChange={(value) => updateProject(index, { description: value })} maxLength={5000} multiline />
                </div>
                <FormField id={`project-impact-${index}`} label="Impact" value={project.impact ?? ""} onChange={(value) => updateProject(index, { impact: value })} maxLength={1000} />
                <FormField id={`project-tags-${index}`} label="Technology tags" value={project.techTags.join(", ")} onChange={(value) => updateProject(index, { techTags: splitTags(value) })} maxLength={2000} />
                <div className="sm:col-span-2">
                  <FormField id={`project-features-${index}`} label="Features (one per line)" value={project.features.join("\n")} onChange={(value) => updateProject(index, { features: splitLines(value) })} maxLength={6000} multiline />
                </div>
                <FormField id={`project-live-${index}`} label="Live URL" value={project.liveUrl ?? ""} onChange={(value) => updateProject(index, { liveUrl: value })} maxLength={2048} />
                <FormField id={`project-github-${index}`} label="GitHub URL" value={project.githubUrl ?? ""} onChange={(value) => updateProject(index, { githubUrl: value })} maxLength={2048} />
                <FormField id={`project-image-${index}`} label="Image URL" value={project.imageUrl ?? ""} onChange={(value) => updateProject(index, { imageUrl: value })} maxLength={2048} />
                <label className="flex min-h-11 items-center gap-3 self-end rounded-xl border border-slate-200 px-3.5 text-sm font-medium dark:border-slate-700">
                  <input
                    checked={project.featured}
                    className="size-4 accent-blue-600"
                    onChange={(event) => updateProject(index, { featured: event.target.checked })}
                    type="checkbox"
                  />
                  Featured project
                </label>
              </div>
            </section>
          ))}
          <DemoSaveActions status={store.status} onSave={store.save} onReset={store.reset} />
        </div>
      )}
    </>
  );
}
