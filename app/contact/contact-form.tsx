"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { contact } from "../_data/site";
import { sendContactMessage, type ContactState } from "./actions";

const fieldClass =
  "mt-2 w-full rounded-[6px] border border-line bg-page px-4 py-3 text-[14px] text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent";

const MAX_ATTACHMENT = 4 * 1024 * 1024;

// Opens the visitor's own email app with everything pre-filled. Used only
// when the server isn't set up to send email yet.
function openMailApp(email: string, data: FormData) {
  const phone = String(data.get("phone") ?? "");
  const body = [
    String(data.get("message")),
    "",
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    ...(phone ? [`Phone / WhatsApp: ${phone}`] : []),
  ].join("\n");
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(
    `${data.get("inquiry")} enquiry`,
  )}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ email }: { email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const lastData = useRef<FormData | null>(null);
  const [fileError, setFileError] = useState("");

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

  const note = fileError || {
    idle: "Your message goes straight to my inbox, and I'll reply by email.",
    sent: "Thanks, your message has been sent. I'll get back to you soon.",
    invalid: state.status === "invalid" ? state.message : "",
    unconfigured: `Your email app should now open. If it doesn't, email ${email} directly. Attachments can be added there.`,
    error: `Something went wrong sending your message. Please try again or email ${email} directly.`,
  }[state.status];
  const isError =
    Boolean(fileError) || state.status === "error" || state.status === "invalid";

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
          Name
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
          Email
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
        <label className="block text-[13px] font-medium">
          Phone or WhatsApp <span className="font-normal text-muted">(optional)</span>
          <input
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            placeholder="+251 ..."
            className={fieldClass}
          />
        </label>
        <label className="block text-[13px] font-medium">
          Inquiry type
          <select
            name="inquiry"
            required
            defaultValue=""
            className={`${fieldClass} appearance-none`}
          >
            <option value="" disabled>
              Choose one
            </option>
            {contact.inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
      </div>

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

      <label className="mt-5 block text-[13px] font-medium">
        Attachment <span className="font-normal text-muted">(optional, PDF or STEP, up to 4 MB)</span>
        <input
          name="attachment"
          type="file"
          accept=".pdf,.step,.stp,application/pdf"
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            if (file && file.size > MAX_ATTACHMENT) {
              setFileError("That file is larger than 4 MB. Please attach a smaller one or email it directly.");
              e.currentTarget.value = "";
            } else {
              setFileError("");
            }
          }}
          className={`${fieldClass} cursor-pointer file:mr-4 file:cursor-pointer file:rounded-[4px] file:border-0 file:bg-accent file:px-3 file:py-1.5 file:text-[12px] file:font-semibold file:text-accent-ink`}
        />
      </label>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p
          className={`max-w-[380px] text-[12px] ${
            state.status === "sent" && !fileError
              ? "font-medium text-accent-text"
              : isError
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
          className="swap-yellow cursor-pointer rounded-[6px] px-6 py-3 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : contact.cta.button}
        </button>
      </div>
    </form>
  );
}
