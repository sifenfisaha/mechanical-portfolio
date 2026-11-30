"use server";

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "invalid"; message: string }
  | { status: "unconfigured" }
  | { status: "error" };

const limits = { name: 120, email: 200, subject: 200, message: 5000 };

function field(data: FormData, key: keyof typeof limits) {
  return String(data.get(key) ?? "").trim().slice(0, limits[key]);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Sends the message to Suhayl's inbox through Resend (https://resend.com).
// Needs RESEND_API_KEY and CONTACT_TO_EMAIL; without them the form falls
// back to opening the visitor's email app.
export async function sendContactMessage(
  _prev: ContactState,
  data: FormData,
): Promise<ContactState> {
  // Hidden field that people never fill in; bots usually do.
  if (String(data.get("company") ?? "") !== "") return { status: "sent" };

  const name = field(data, "name");
  const email = field(data, "email");
  const subject = field(data, "subject");
  const message = field(data, "message");

  if (!name || !subject || !message) {
    return { status: "invalid", message: "Please fill in every field." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "invalid", message: "Please enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return { status: "unconfigured" };

  const from =
    process.env.CONTACT_FROM_EMAIL ?? "SUNEX LAB Website <onboarding@resend.dev>";

  const html = `
    <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <hr />
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Website] ${subject}`,
        text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      return { status: "error" };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { status: "error" };
  }
}
