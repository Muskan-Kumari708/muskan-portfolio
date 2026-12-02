"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { ZodType } from "zod";

interface LocalDemoData<T> {
  data: T;
  draft: T;
  setDraft: Dispatch<SetStateAction<T>>;
  ready: boolean;
  status: string;
  save: () => boolean;
  reset: () => boolean;
}

export function useLocalDemoData<T>(
  key: string,
  schema: ZodType<T>,
  defaults: T,
): LocalDemoData<T> {
  const [data, setData] = useState(defaults);
  const [draft, setDraft] = useState(defaults);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(key);
        if (saved !== null) {
          const parsed = schema.safeParse(JSON.parse(saved) as unknown);
          if (parsed.success) {
            setData(parsed.data);
            setDraft(parsed.data);
          } else {
            setStatus("Saved browser data is invalid. Defaults are shown; saving will replace it.");
          }
        }
      } catch {
        setStatus("Saved browser data could not be read. Defaults are shown.");
      } finally {
        setReady(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [defaults, key, schema]);

  function save(): boolean {
    const parsed = schema.safeParse(draft);
    if (!parsed.success) {
      setStatus("Some values are invalid. Please review the form; nothing was saved.");
      return false;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(parsed.data));
      setData(parsed.data);
      setDraft(parsed.data);
      setStatus("Saved in this browser.");
      return true;
    } catch {
      setStatus("The browser could not save these changes. Check local storage space and settings.");
      return false;
    }
  }

  function reset(): boolean {
    try {
      window.localStorage.setItem(key, JSON.stringify(defaults));
      setData(defaults);
      setDraft(defaults);
      setStatus("Demo values restored in this browser.");
      return true;
    } catch {
      setStatus("The browser could not save the reset values.");
      return false;
    }
  }

  return { data, draft, setDraft, ready, status, save, reset };
}
