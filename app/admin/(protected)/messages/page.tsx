"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { AdminPageHeader, DemoLoading } from "@/components/admin/AdminPageHeader";
import { deleteMessage, updateMessageReadStatus } from "@/lib/admin-messages";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type ContactMessage = {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  async function loadMessages() {
    setLoading(true);
    setStatus("");
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("messages")
      .select("id,name,email,message,read,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      setStatus(error.message);
      setMessages([]);
    } else {
      setMessages(data ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => void loadMessages(), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  async function setReadStatus(id: number, read: boolean) {
    setStatus("Updating…");
    const supabase = createSupabaseBrowserClient();
    const { error } = await updateMessageReadStatus(supabase, id, read);

    if (error) {
      setStatus(error.message);
      return;
    }

    setMessages((current) =>
      current.map((message) => (message.id === id ? { ...message, read } : message)),
    );
    setStatus(read ? "Marked as read." : "Marked as unread.");
  }

  async function removeMessage(id: number) {
    setStatus("Deleting…");
    const supabase = createSupabaseBrowserClient();
    const { error } = await deleteMessage(supabase, id);
    if (error) {
      setStatus(error.message);
      return;
    }
    setMessages((current) => current.filter((message) => message.id !== id));
    setStatus("Message deleted.");
  }

  const unreadCount = messages.filter((message) => !message.read).length;

  return (
    <>
      <AdminPageHeader
        title="Messages"
        description="Review real contact submissions, then mark each message read or unread."
      />
      {loading ? (
        <DemoLoading />
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {messages.length} total · {unreadCount} unread
            </p>
            <button
              className="min-h-10 rounded-xl border border-slate-300 px-4 text-sm font-semibold"
              onClick={() => void loadMessages()}
              type="button"
            >
              Refresh
            </button>
          </div>
          {status ? (
            <p aria-live="polite" className="text-sm text-slate-600 dark:text-slate-300" role="status">
              {status}
            </p>
          ) : null}
          {messages.length === 0 ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                <Mail aria-hidden="true" size={21} />
              </span>
              <h2 className="mt-4 text-lg font-semibold">No messages yet</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                New contact form submissions will appear here.
              </p>
            </section>
          ) : (
            messages.map((message) => (
              <article
                className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${
                  message.read
                    ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                    : "border-blue-300 bg-blue-50/60 dark:border-blue-800 dark:bg-blue-950/30"
                }`}
                key={message.id}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold">{message.name}</h2>
                      {!message.read ? (
                        <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
                          Unread
                        </span>
                      ) : null}
                    </div>
                    <a className="mt-1 block text-sm text-blue-700 hover:underline dark:text-blue-300" href={`mailto:${message.email}`}>
                      {message.email}
                    </a>
                  </div>
                  <time className="text-xs text-slate-500 dark:text-slate-400" dateTime={message.created_at}>
                    {new Date(message.created_at).toLocaleString()}
                  </time>
                </div>
                <p className="mt-4 whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-200">
                  {message.message}
                </p>
                <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <button
                    className="min-h-10 rounded-xl border border-slate-300 px-4 text-sm font-semibold"
                    onClick={() => void setReadStatus(message.id, !message.read)}
                    type="button"
                  >
                    Mark {message.read ? "unread" : "read"}
                  </button>
                  <button
                    className="min-h-10 rounded-xl px-4 text-sm font-semibold text-rose-700"
                    onClick={() => void removeMessage(message.id)}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </>
  );
}
