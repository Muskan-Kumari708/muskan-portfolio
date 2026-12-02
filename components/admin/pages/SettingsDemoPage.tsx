"use client";

import {
  AdminPageHeader,
  DemoLoading,
  DemoSaveActions,
} from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { useLocalDemoData } from "@/components/admin/useLocalDemoData";
import {
  defaultDemoSettings,
  demoStorageKeys,
  settingsDemoSchema,
} from "@/lib/admin-demo-data";

type SettingsDraft = typeof defaultDemoSettings;

export function SettingsDemoPage() {
  const store = useLocalDemoData(
    demoStorageKeys.settings,
    settingsDemoSchema,
    defaultDemoSettings,
  );

  function update<K extends keyof SettingsDraft>(key: K, value: SettingsDraft[K]) {
    store.setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Edit sample SEO and availability values. These settings are not used by the public website."
      />
      {!store.ready ? (
        <DemoLoading />
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <FormField id="settings-title" label="Site title" value={store.draft.siteTitle} onChange={(value) => update("siteTitle", value)} maxLength={160} required />
            </div>
            <div className="sm:col-span-2">
              <FormField id="settings-description" label="Meta description" value={store.draft.metaDescription} onChange={(value) => update("metaDescription", value)} maxLength={320} multiline />
            </div>
            <FormField id="settings-og-image" label="Open Graph image URL" value={store.draft.ogImageUrl} onChange={(value) => update("ogImageUrl", value)} maxLength={2048} />
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100" htmlFor="settings-theme">
                Preferred theme
              </label>
              <select
                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                id="settings-theme"
                onChange={(event) => update("themePreference", event.target.value as SettingsDraft["themePreference"])}
                value={store.draft.themePreference}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
            <label className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 px-4 text-sm font-medium dark:border-slate-700 sm:col-span-2">
              <input
                checked={store.draft.availableForWork}
                className="size-4 accent-blue-600"
                onChange={(event) => update("availableForWork", event.target.checked)}
                type="checkbox"
              />
              Show availability in the sample profile
            </label>
          </div>
          <DemoSaveActions status={store.status} onSave={store.save} onReset={store.reset} />
        </div>
      )}
    </>
  );
}
