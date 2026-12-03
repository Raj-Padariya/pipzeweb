"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Glyph } from "@/components/art/Art";
import { lightCard } from "@/components/inner/FundingFeesArt";
import { company, contactForm } from "@/content/company";

const input =
  "w-full rounded-xl border border-line bg-surface-muted px-4 text-sm text-ink placeholder:text-muted/70 transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-300/60 focus:outline-none";

function Field({ label, required, children, wide }: { label: string; required?: boolean; children: ReactNode; wide?: boolean }) {
  return (
    <label className={`flex flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <span className="text-xs font-semibold text-ink">
        {label}
        {required && <span className="text-brand-700"> *</span>}
      </span>
      {children}
    </label>
  );
}

// No backend: a valid submission opens the visitor's mail app addressed to support, then shows a confirmation.
export function ContactForm({ variant = "full" }: { variant?: "full" | "short" }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = variant === "full" ? `${get("firstName")} ${get("lastName")}` : get("name");
    const lines = [`Name: ${name}`, `Email: ${get("email")}`];
    if (get("phone")) lines.push(`Phone: ${get("phone")}`);
    if (get("country")) lines.push(`Country: ${get("country")}`);
    lines.push("", get("message"));
    const subject = variant === "full" ? get("subject") : `Website enquiry from ${name}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className={`flex flex-col items-center p-8 text-center sm:p-12 ${lightCard}`}>
        <span className="grid size-16 place-items-center rounded-full bg-gold-400 text-brand-950 shadow-[0_18px_36px_-12px_rgb(253_206_42/0.8)]">
          <Glyph name="check" className="size-8" strokeWidth={2.4} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-ink">Thank you!</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Your email app should now open with your message to <span className="font-semibold text-ink">{company.email}</span>. Send it from there and we&apos;ll get back to
          you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 inline-flex h-11 items-center rounded-full border border-ink/20 px-6 text-sm font-semibold text-ink transition hover:border-gold-400/60 hover:bg-gold-400/10"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`p-6 sm:p-8 ${lightCard}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        {variant === "full" ? (
          <>
            <Field label="First Name" required>
              <input name="firstName" required autoComplete="given-name" maxLength={60} className={`h-12 ${input}`} />
            </Field>
            <Field label="Last Name" required>
              <input name="lastName" required autoComplete="family-name" maxLength={60} className={`h-12 ${input}`} />
            </Field>
          </>
        ) : (
          <Field label="Name" required>
            <input name="name" required autoComplete="name" maxLength={120} className={`h-12 ${input}`} />
          </Field>
        )}
        <Field label="Email Address" required>
          <input name="email" type="email" required autoComplete="email" maxLength={120} className={`h-12 ${input}`} />
        </Field>
        <Field label="Phone Number">
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} className={`h-12 ${input}`} />
        </Field>
        {variant === "full" ? (
          <Field label="Subject" required>
            <input name="subject" required maxLength={120} className={`h-12 ${input}`} />
          </Field>
        ) : (
          <Field label="Country">
            <input name="country" autoComplete="country-name" maxLength={60} className={`h-12 ${input}`} />
          </Field>
        )}
        <Field label="Message" required wide>
          <textarea name="message" required rows={5} maxLength={2000} className={`resize-y py-3 ${input}`} />
        </Field>
      </div>

      {variant === "full" && (
        <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" required className="mt-1 size-4 shrink-0 accent-brand-700" />
          <span>
            I agree to the{" "}
            <a href={contactForm.privacyHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline-offset-2 hover:underline">
              Privacy Policy
            </a>{" "}
            and consent to being contacted regarding my inquiry.
          </span>
        </label>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-8 text-base font-semibold text-brand-950 shadow-[0_10px_24px_-12px_rgb(253_206_42/0.9)] transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:w-auto"
      >
        Send Message
        <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
