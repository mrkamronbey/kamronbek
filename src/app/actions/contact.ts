"use server";

import { Resend } from "resend";
import { PERSON } from "@/shared/site";

export type ContactStatus = "idle" | "success" | "error";

export interface ContactState {
  status: ContactStatus;
  /** Translation key under the `contact.status` namespace (resolved on the client). */
  messageKey?: "required" | "not_configured" | "failed" | "success";
  /** What the visitor typed, returned on failure so nothing is lost. */
  values?: { name: string; email: string; subject: string; message: string };
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendContactEmail(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const read = (key: string) => String(formData.get(key) ?? "").trim();
  const values = {
    name: read("name"),
    email: read("email"),
    subject: read("subject"),
    message: read("message"),
  };
  const { name, email, subject, message } = values;

  if (!name || !email || !message) {
    return { status: "error", messageKey: "required", values };
  }

  if (!process.env.RESEND_API_KEY) {
    return { status: "error", messageKey: "not_configured", values };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    // Resend reports API failures in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from:    "portfolio@sunnatoff.dev",
      to:      PERSON.email,
      replyTo: email,
      subject: `[Portfolio] ${subject || name}`,
      html: `
        <h2>Yangi xabar — Sunnatoff.dev Portfolio</h2>
        <p><strong>Ism:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${subject ? `<p><strong>Mavzu:</strong> ${escapeHtml(subject)}</p>` : ""}
        <hr/>
        <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
      `,
    });
    if (error) {
      console.error("Contact email failed:", error);
      return { status: "error", messageKey: "failed", values };
    }
    return { status: "success", messageKey: "success" };
  } catch (error) {
    console.error("Contact email failed:", error);
    return { status: "error", messageKey: "failed", values };
  }
}
