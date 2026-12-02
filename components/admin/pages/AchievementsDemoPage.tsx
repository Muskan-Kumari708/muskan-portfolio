"use client";

import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { useLocalDemoData } from "@/components/admin/useLocalDemoData";
import {
  achievementsDemoSchema,
  defaultDemoAchievements,
  demoStorageKeys,
} from "@/lib/admin-demo-data";

type AchievementDraft = (typeof defaultDemoAchievements)[number];

export function AchievementsDemoPage() {
  const store = useLocalDemoData(
    demoStorageKeys.achievements,
    achievementsDemoSchema,
    defaultDemoAchievements,
  );

  function updateAchievement(index: number, patch: Partial<AchievementDraft>) {
    store.setDraft((current) =>
      current.map((achievement, achievementIndex) =>
        achievementIndex === index ? { ...achievement, ...patch } : achievement,
      ),
    );
  }

  return (
    <>
      <AdminPageHeader title="Achievements" description="Edit the sample achievement list used in the portfolio." />
      {!store.ready ? (
        <DemoLoading />
      ) : (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:hover:bg-slate-900"
              disabled={store.draft.length >= 100}
              onClick={() => store.setDraft((current) => [...current, {
                _id: `demo-achievement-${Date.now()}`,
                text: "New achievement",
                order: current.length,
              }])}
              type="button"
            >
              Add achievement
            </button>
          </div>
          {store.draft.map((achievement, index) => (
            <section
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-end sm:p-6"
              key={achievement._id}
            >
              <div className="min-w-0 flex-1">
                <FormField id={`achievement-${index}`} label={`Achievement ${index + 1}`} value={achievement.text} onChange={(value) => updateAchievement(index, { text: value })} maxLength={1000} multiline required />
              </div>
              <button
                aria-label={`Remove achievement ${index + 1}`}
                className="min-h-11 shrink-0 rounded-xl px-3 text-sm font-semibold text-rose-700 hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:text-rose-300 dark:hover:bg-rose-950"
                onClick={() => store.setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                type="button"
              >
                Remove
              </button>
            </section>
          ))}
          <DemoSaveActions status={store.status} onSave={store.save} onReset={store.reset} />
        </div>
      )}
    </>
  );
}
