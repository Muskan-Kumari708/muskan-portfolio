"use client";

import { useEffect, useState } from "react";
import { AdminPageHeader, DemoLoading, DemoSaveActions } from "@/components/admin/AdminPageHeader";
import { FormField } from "@/components/admin/FormField";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type SkillCategoryDraft = {
  id: string;
  name: string;
  sort_order: number;
  skills: { id: string; name: string; sort_order: number }[];
};

export function SkillsDemoPage() {
  const [draft, setDraft] = useState<SkillCategoryDraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function loadSkills() {
    setLoading(true);
    setStatus("");
    const supabase = createSupabaseBrowserClient();
    const [categoriesResult, skillsResult] = await Promise.all([
      supabase.from("skill_categories").select("*").order("sort_order"),
      supabase.from("skills").select("*").order("sort_order"),
    ]);
    if (categoriesResult.error) {
      setStatus(categoriesResult.error.message);
    } else if (skillsResult.error) {
      setStatus(skillsResult.error.message);
    } else {
      setDraft((categoriesResult.data ?? []).map((category) => ({
        id: category.id,
        name: category.name,
        sort_order: category.sort_order,
        skills: (skillsResult.data ?? [])
          .filter((skill) => skill.category_id === category.id)
          .map((skill) => ({ id: skill.id, name: skill.name, sort_order: skill.sort_order })),
      })));
    }
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadSkills(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  async function saveSkills() {
    setStatus("Saving…");
    const supabase = createSupabaseBrowserClient();
    const [categoryRows, skillRows] = await Promise.all([
      supabase.from("skill_categories").select("id"),
      supabase.from("skills").select("id"),
    ]);

    const categoryIds = draft.map((category) => category.id);
    const skillIds = draft.flatMap((category) => category.skills.map((skill) => skill.id));

    const { error: categoriesError } = await supabase.from("skill_categories").upsert(
      draft.map((category, index) => ({ id: category.id, name: category.name, sort_order: index })),
    );
    if (categoriesError) {
      setStatus(categoriesError.message);
      return;
    }

    const skillsToSave = draft.flatMap((category) =>
      category.skills.map((skill, skillIndex) => ({
        id: skill.id,
        category_id: category.id,
        name: skill.name,
        sort_order: skillIndex,
      })),
    );
    if (skillsToSave.length) {
      const { error: skillsError } = await supabase.from("skills").upsert(skillsToSave);
      if (skillsError) {
        setStatus(skillsError.message);
        return;
      }
    }

    const removedSkillIds = (skillRows.data ?? []).map((row) => row.id).filter((id) => !skillIds.includes(id));
    if (removedSkillIds.length) {
      const { error } = await supabase.from("skills").delete().in("id", removedSkillIds);
      if (error) {
        setStatus(error.message);
        return;
      }
    }

    const removedCategoryIds = (categoryRows.data ?? []).map((row) => row.id).filter((id) => !categoryIds.includes(id));
    if (removedCategoryIds.length) {
      const { error } = await supabase.from("skill_categories").delete().in("id", removedCategoryIds);
      if (error) {
        setStatus(error.message);
        return;
      }
    }
    setStatus("Saved to Supabase.");
  }

  function parseSkillLines(categoryIndex: number, value: string) {
    setDraft((current) => current.map((category, index) => index === categoryIndex ? {
      ...category,
      skills: value.split(/\r?\n/).map((name) => name.trim()).filter(Boolean).map((name, skillIndex) => ({
        id: `skill-${crypto.randomUUID()}-${skillIndex}`,
        name,
        sort_order: skillIndex,
      })),
    } : category));
  }

  return (
    <>
      <AdminPageHeader title="Skills" description="Manage live skill categories and skill items." />
      {loading ? <DemoLoading /> : (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button className="min-h-11 rounded-xl border border-slate-300 px-4 text-sm font-semibold" disabled={draft.length >= 50} onClick={() => setDraft((current) => [...current, { id: `category-${crypto.randomUUID()}`, name: "New category", sort_order: current.length, skills: [] }])} type="button">Add category</button>
          </div>
          {draft.map((category, index) => (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6" key={category.id}>
              <div className="mb-5 flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold">Skill group {index + 1}</h2>
                <button className="min-h-10 rounded-lg px-3 text-sm font-semibold text-rose-700" onClick={() => setDraft((current) => current.filter((_, itemIndex) => itemIndex !== index))} type="button">Remove</button>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField id={`skill-category-name-${index}`} label="Category name" value={category.name} onChange={(value) => setDraft((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, name: value } : item))} maxLength={120} required />
                <FormField id={`skill-category-items-${index}`} label="Skills (one per line)" value={category.skills.map((skill) => skill.name).join("\n")} onChange={(value) => parseSkillLines(index, value)} maxLength={8000} multiline />
              </div>
            </section>
          ))}
          <DemoSaveActions status={status} onSave={() => void saveSkills()} onReset={() => void loadSkills()} />
        </div>
      )}
    </>
  );
}
