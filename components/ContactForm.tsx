"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsApp } from "./icons";
import { EmailText } from "./Email";

// Submissions go to Formspree, which emails them to TAGCO. The form ID is
// public by design. NEXT_PUBLIC_FORM_ENDPOINT can override it per environment.
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formspree.io/f/xgayovwr";

// Google reCAPTCHA v3 site key (public). Its secret key is pasted into the
// Formspree form's custom reCAPTCHA setting. Leave empty to send without it.
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6Lejb0MuAAAAAIqpw-hdFG0nTohyaxB_WPTISh0K";

type Grecaptcha = { ready: (cb: () => void) => void; execute: (key: string, opts: { action: string }) => Promise<string> };

function recaptchaToken(): Promise<string | null> {
  const g = (window as unknown as { grecaptcha?: Grecaptcha }).grecaptcha;
  if (!RECAPTCHA_SITE_KEY || !g) return Promise.resolve(null);
  return new Promise((resolve) => {
    g.ready(() => {
      g.execute(RECAPTCHA_SITE_KEY, { action: "submit" }).then(resolve, () => resolve(null));
    });
  });
}

const enquiryTypes = ["Request a quote", "Partnership or subcontracting", "Careers", "Other"];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");

  const summary = () => {
    const data = new FormData(formRef.current!);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    return {
      subject: `${get("type") || "Enquiry"} from ${get("name") || "website visitor"}`,
      body: [
        `Name: ${get("name")}`,
        get("company") ? `Company: ${get("company")}` : null,
        `Email: ${get("email")}`,
        get("phone") ? `Phone: ${get("phone")}` : null,
        `Enquiry: ${get("type")}`,
        "",
        get("message"),
      ]
        .filter((line) => line !== null)
        .join("\n"),
    };
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    setStatus("sending");
    setErrorText("");
    const data = new FormData(form);
    // Formspree uses _subject as the email subject; replies go to the "email" field.
    data.append("_subject", `Website: ${summary().subject}`);
    try {
      // Invisible spam check: Formspree verifies this token with the custom reCAPTCHA secret.
      const token = await recaptchaToken();
      if (token) data.append("g-recaptcha-response", token);
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        const messages: string[] = (json?.errors ?? []).map((e: { message?: string }) => e.message).filter(Boolean);
        setErrorText(messages.map((m) => m.replace(/\.?$/, ".")).join(" "));
        throw new Error(String(res.status));
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const sendWhatsApp = () => {
    const form = formRef.current!;
    if (!form.reportValidity()) return;
    const { body } = summary();
    window.open(whatsappLink(`Hello TAGCO,\n\n${body}`), "_blank", "noopener,noreferrer");
  };

  const field = "w-full min-h-12 rounded-xl border border-line bg-white px-4 text-base text-ink placeholder:text-slate focus:border-navy focus:outline-none";
  const label = "flex flex-col gap-2 text-sm font-medium text-ink";

  if (status === "sent") {
    return (
      <div role="status" className="rounded-3xl bg-surface p-8 sm:p-10">
        <p className="text-2xl font-medium text-navy">Message sent</p>
        <p className="mt-3 leading-relaxed text-muted">Thanks for getting in touch. Our team will reply within one working day.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-navy underline underline-offset-4">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <>
    {RECAPTCHA_SITE_KEY && (
      <Script src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`} strategy="afterInteractive" />
    )}
    <form ref={formRef} onSubmit={onSubmit} noValidate={false} className="grid gap-5 sm:grid-cols-2">
      {/* Spam trap: hidden from people, filled by bots */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className={label}>
        Full name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Company <span className="sr-only">(optional)</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className={label}>
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className={label}>
        Phone
        <input name="phone" type="tel" autoComplete="tel" placeholder="+966" className={field} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        Enquiry type
        <select name="type" className={field} defaultValue={enquiryTypes[0]}>
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Project details
        <textarea name="message" required rows={6} className={`${field} min-h-40 resize-y py-3`} placeholder="Location, type of building, size and timeline" />
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="min-h-12 rounded-full bg-navy px-7 font-medium text-white transition-colors hover:bg-navy-deep disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <button
          type="button"
          onClick={sendWhatsApp}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-6 font-medium text-ink transition-colors hover:border-[#25D366]"
        >
          <WhatsApp className="size-5 text-[#25D366]" />
          Send on WhatsApp
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700 sm:col-span-2">
          {errorText ? `The message didn't send: ${errorText}` : "The message didn't send. Check your connection and try again,"} You can also email us at <EmailText /> or use WhatsApp.
        </p>
      )}
      <p className="text-xs text-muted sm:col-span-2">
        By sending this form you agree to our <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.
        {RECAPTCHA_SITE_KEY && (
          <>
            {" "}This form is protected by reCAPTCHA; Google&apos;s{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">privacy policy</a> and{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">terms</a> apply.
          </>
        )}
      </p>
    </form>
    </>
  );
}
