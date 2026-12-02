"use client";

import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { useLocalDemoData } from "@/components/admin/useLocalDemoData";
import {
  defaultDemoEducation,
  demoStorageKeys,
  educationDemoSchema,
} from "@/lib/admin-demo-data";

type EducationDraft = (typeof defaultDemoEducation)[number];

export function EducationDemoPage() {
  const store = useLocalDemoData(
    demoStorageKeys.education,
    educationDemoSchema,
    defaultDemoEducation,
  );

  function updateEntry(index: number, patch: Partial<EducationDraft>) {
    store.setDraft((current) =>
      current.map((entry, entryIndex) =>
        entryIndex === index ? { ...entry, ...patch } : entry,
      ),
    );
  }

  return (
    <>
      <AdminPageHeader
        title="Education"
        description="Edit sample education entries and their dates."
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
                _id: `demo-education-${Date.now()}`,
                degree: "New qualification",
                institution: "",
                affiliation: "",
                startYear: new Date().getFullYear(),
                endYear: new Date().getFullYear(),
                description: "",
                order: current.length,
              }])}
              type="button"
            >
              Add education
            </button>
          </div>
          {store.draft.map((entry, index) => (
            <section
              aria-labelledby={`education-heading-${index}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6"
              key={entry._id}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold" id={`education-heading-${index}`}>
                  Education {index + 1}
                </h2>
                <button
                  aria-label={`Remove ${entry.degree}`}
                  className="min-h-10 rounded-lg px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-300 dark:hover:bg-rose-950"
                  onClick={() => store.setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                  type="button"
                >
                  Remove
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id={`education-degree-${index}`} label="Degree or qualification" value={entry.degree} onChange={(value) => updateEntry(index, { degree: value })} maxLength={180} required />
                <FormField id={`education-institution-${index}`} label="Institution" value={entry.institution} onChange={(value) => updateEntry(index, { institution: value })} maxLength={240} required />
                <FormField id={`education-affiliation-${index}`} label="Affiliation" value={entry.affiliation ?? ""} onChange={(value) => updateEntry(index, { affiliation: value })} maxLength={240} />
                <div className="grid grid-cols-2 gap-3">
                  <FormField id={`education-start-${index}`} label="Start year" type="number" value={entry.startYear} onChange={(value) => updateEntry(index, { startYear: Number(value) })} />
                  <FormField id={`education-end-${index}`} label="End year" type="number" value={entry.endYear} onChange={(value) => updateEntry(index, { endYear: Number(value) })} />
                </div>
                <div className="sm:col-span-2">
                  <FormField id={`education-description-${index}`} label="Description" value={entry.description ?? ""} onChange={(value) => updateEntry(index, { description: value })} maxLength={2000} multiline />
                </div>
              </div>
            </section>
          ))}
          <DemoSaveActions status={store.status} onSave={store.save} onReset={store.reset} />
        </div>
      )}
    </>
  );
}
