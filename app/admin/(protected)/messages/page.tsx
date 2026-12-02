import { Mail } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";

export default function AdminMessagesPage() {
  return (
    <>
      <AdminPageHeader
        title="Messages"
        description="This page explains contact message delivery. It does not display or save message records."
      />
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          <Mail aria-hidden="true" size={21} />
        </span>
        <h2 className="mt-5 text-xl font-semibold">Contact messages arrive by email</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
          Real messages submitted through the public contact form are sent via Resend to your configured notification email. They are not stored on this server or shown in an admin inbox.
        </p>
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Check your email inbox and spam folder for incoming messages.
        </p>
      </section>
    </>
  );
}
