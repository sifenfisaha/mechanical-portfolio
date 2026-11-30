"use client";

import { useActionState, useEffect, useRef } from "react";
import { contact } from "../_data/site";
import { sendContactMessage, type ContactState } from "./actions";

const fieldClass =
  "mt-2 w-full rounded-[6px] border border-line bg-page px-4 py-3 text-[14px] text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none";

// Opens the visitor's own email app with everything pre-filled. Used only
// when the server isn't set up to send email yet.
function openMailApp(email: string, data: FormData) {
  const body = [
    String(data.get("message")),
    "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
  ].join("\n");
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(
    String(data.get("subject")),
  )}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ email }: { email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const lastData = useRef<FormData | null>(null);

  const [state, action, pending] = useActionState(
    async (prev: ContactState, data: FormData) => {
      lastData.current = data;
      return sendContactMessage(prev, data);
    },
    { status: "idle" },
  );

  useEffect(() => {
    if (state.status === "sent") formRef.current?.reset();
    if (state.status === "unconfigured" && lastData.current) {
      openMailApp(email, lastData.current);
    }
  }, [state, email]);

  const note = {
    idle: "Your message goes straight to my inbox, and I'll reply by email.",
    sent: "Thanks, your message has been sent. I'll get back to you soon.",
    invalid: state.status === "invalid" ? state.message : "",
    unconfigured: `Your email app should now open. If it doesn't, email ${email} directly.`,
    error: `Something went wrong sending your message. Please try again or email ${email} directly.`,
  }[state.status];

  return (
    <form
      ref={formRef}
      action={action}
      className="relative flex h-full flex-col overflow-hidden rounded-[10px] border border-line bg-panel p-7 sm:p-9"
    >
      {/* Honeypot: hidden from people, often filled in by spam bots. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-px opacity-0"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[13px] font-medium">
          Full Name
          <input
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClass}
          />
        </label>
        <label className="block text-[13px] font-medium">
          Email Address
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="mt-5 block text-[13px] font-medium">
        Subject
        <input
          name="subject"
          required
          maxLength={200}
          placeholder="What would you like to discuss?"
          className={fieldClass}
        />
      </label>

      <label className="mt-5 flex flex-1 flex-col text-[13px] font-medium">
        Message
        <textarea
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder="Tell me about your idea, project or opportunity."
          className={`${fieldClass} min-h-[160px] flex-1 resize-y`}
        />
      </label>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p
          className={`max-w-[360px] text-[12px] ${
            state.status === "sent"
              ? "font-medium text-accent-text"
              : state.status === "error" || state.status === "invalid"
                ? "font-medium text-red-600"
                : "text-muted"
          }`}
          aria-live="polite"
        >
          {note}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="swap-yellow cursor-pointer rounded-[6px] px-6 py-3 text-[13px] font-semibold disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : contact.cta.button}
        </button>
      </div>
    </form>
  );
}
