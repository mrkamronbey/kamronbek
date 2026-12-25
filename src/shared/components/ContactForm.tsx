"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { sendContactEmail, type ContactState } from "@/app/actions/contact";

const initial: ContactState = { status: "idle" };

const label = "mb-1.5 block text-[14px] font-medium";
const input =
  "w-full rounded-lg border border-field bg-canvas px-4 py-3 text-[16px] text-content placeholder:text-muted outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const ts = useTranslations("contact.status");
  const [state, action, pending] = useActionState(sendContactEmail, initial);
  // React resets the form after every action; on failure, hand the typed values back.
  const v = state.values;

  return (
    <form action={action} className="space-y-4">
      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        <div>
          <label htmlFor="cf-name" className={label}>{t("name_label")} *</label>
          <input id="cf-name" name="name" required autoComplete="name" defaultValue={v?.name} placeholder={t("name_ph")} className={input} />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>{t("email_label")} *</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" defaultValue={v?.email} placeholder={t("email_ph")} className={input} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-subject" className={label}>{t("subject_label")}</label>
        <input id="cf-subject" name="subject" defaultValue={v?.subject} placeholder={t("subject_ph")} className={input} />
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>{t("message_label")} *</label>
        <textarea id="cf-message" name="message" required rows={5} defaultValue={v?.message} placeholder={t("message_ph")} className={`${input} resize-y`} />
      </div>

      <div role="status">
        {state.messageKey && (
          <p className={`flex items-center gap-2 text-[15px] ${state.status === "success" ? "text-success" : "text-danger"}`}>
            {state.status === "success" ? <CheckCircle size={16} aria-hidden /> : <AlertCircle size={16} aria-hidden />}
            {ts(state.messageKey)}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 text-[15px] font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending && <Loader2 size={16} className="animate-spin" aria-hidden />}
        {pending ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
