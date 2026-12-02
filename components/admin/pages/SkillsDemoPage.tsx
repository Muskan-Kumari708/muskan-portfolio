"use client";

import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { useLocalDemoData } from "@/components/admin/useLocalDemoData";
import {
  defaultDemoSkills,
  demoStorageKeys,
  skillsDemoSchema,
} from "@/lib/admin-demo-data";

type SkillCategoryDraft = (typeof defaultDemoSkills)[number];

function parseSkillLines(value: string): SkillCategoryDraft["skills"] {
  return value
    .split(/\r?\n/)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name, order) => ({ _id: `demo-skill-${order}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, name, order }));
}

export function SkillsDemoPage() {
  const store = useLocalDemoData(
    demoStorageKeys.skills,
    skillsDemoSchema,
    defaultDemoSkills,
  );

  function updateCategory(index: number, patch: Partial<SkillCategoryDraft>) {
    store.setDraft((current) =>
      current.map((category, categoryIndex) =>
        categoryIndex === index ? { ...category, ...patch } : category,
      ),
    );
  }

  return (
    <>
      <AdminPageHeader
        title="Skills"
        description="Edit each skill group. Enter one skill per line to keep names easy to scan."
      />
      {!store.ready ? (
        <DemoLoading />
      ) : (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:hover:bg-slate-900"
              disabled={store.draft.length >= 50}
              onClick={() => store.setDraft((current) => [...current, {
                _id: `demo-skill-category-${Date.now()}`,
                name: "New category",
                order: current.length,
                skills: [],
              }])}
              type="button"
            >
              Add category
            </button>
          </div>
          {store.draft.map((category, index) => (
            <section
              aria-labelledby={`skills-heading-${index}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              key={category._id}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold" id={`skills-heading-${index}`}>
                  Skill group {index + 1}
                </h2>
                <button
                  aria-label={`Remove ${category.name} skill group`}
                  className="min-h-10 rounded-lg px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-300 dark:hover:bg-rose-950"
                  onClick={() => store.setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                  type="button"
                >
                  Remove
                </button>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField id={`skill-category-name-${index}`} label="Category name" value={category.name} onChange={(value) => updateCategory(index, { name: value })} maxLength={120} required />
                <FormField
                  id={`skill-category-items-${index}`}
                  label="Skills (one per line)"
                  value={category.skills.map((skill) => skill.name).join("\n")}
                  onChange={(value) => updateCategory(index, { skills: parseSkillLines(value) })}
                  maxLength={8000}
                  multiline
                />
              </div>
            </section>
          ))}
          <DemoSaveActions status={store.status} onSave={store.save} onReset={store.reset} />
        </div>
      )}
    </>
  );
}
