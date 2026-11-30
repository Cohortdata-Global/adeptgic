// Form submissions go to Netlify Forms, which stores each entry and emails it to the address set in
// Netlify → Forms → Form notifications (info@adeptgic.com). Each form also exists as a hidden static copy in
// index.html so Netlify can detect it at deploy time.
export const ENQUIRY_EMAIL = "info@adeptgic.com";

export type SendState = "idle" | "sending" | "sent" | "error";

/** Posts a form to Netlify Forms. Resolves true on success. */
export async function sendForm(form: HTMLFormElement, formName: string, subject: string): Promise<boolean> {
  const data = new FormData(form);
  data.set("form-name", formName);
  data.set("subject", subject);
  const body = new URLSearchParams(data as unknown as Record<string, string>).toString();
  try {
    const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
    return res.ok;
  } catch {
    return false;
  }
}

/** A mailto link carrying the form's contents, offered if sending fails. */
export function mailtoFrom(form: HTMLFormElement, subject: string) {
  const lines = [...new FormData(form).entries()].filter(([k, v]) => k !== "bot-field" && String(v).trim()).map(([k, v]) => `${k}: ${v}`);
  return `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
