"use server";

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "invalid"; message: string }
  | { status: "unconfigured" }
  | { status: "error" };

const limits = { name: 120, email: 200, phone: 40, inquiry: 60, message: 5000 };

// Hosting platforms cap request bodies at around 4.5 MB, so attachments stay
// under that. next.config.ts allows server actions this size.
const MAX_ATTACHMENT = 4 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".step", ".stp"];

const INQUIRY_TYPES = [
  "Freelance design",
  "Client project",
  "Internship or job",
  "Collaboration",
  "Other",
];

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

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Resend returned ${res.status}: ${await res.text()}`);
  }
}

// Sends the message to Suhayl's inbox through Resend (https://resend.com) and
// a confirmation to the sender. Needs RESEND_API_KEY and CONTACT_TO_EMAIL;
// without them the form falls back to opening the visitor's email app.
export async function sendContactMessage(
  _prev: ContactState,
  data: FormData,
): Promise<ContactState> {
  // Hidden field that people never fill in; bots usually do.
  if (String(data.get("company") ?? "") !== "") return { status: "sent" };

  const name = field(data, "name");
  const email = field(data, "email");
  const phone = field(data, "phone");
  const inquiry = field(data, "inquiry");
  const message = field(data, "message");

  if (!name || !message) {
    return { status: "invalid", message: "Please add your name and a message." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "invalid", message: "Please enter a valid email address." };
  }
  if (!INQUIRY_TYPES.includes(inquiry)) {
    return { status: "invalid", message: "Please choose an inquiry type." };
  }

  const file = data.get("attachment");
  const attachment = file instanceof File && file.size > 0 ? file : null;
  if (attachment) {
    const lower = attachment.name.toLowerCase();
    if (!ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
      return { status: "invalid", message: "Attachments must be a PDF or STEP file." };
    }
    if (attachment.size > MAX_ATTACHMENT) {
      return { status: "invalid", message: "Attachments must be 4 MB or smaller." };
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return { status: "unconfigured" };

  // A verified sending domain is needed to email anyone other than the
  // Resend account owner, so the confirmation is only sent when one is set.
  const verifiedFrom = process.env.CONTACT_FROM_EMAIL;
  const from = verifiedFrom ?? "SUNEX LAB Website <onboarding@resend.dev>";

  const rows = [
    ["From", `${name} <${email}>`],
    ["Phone / WhatsApp", phone || "Not given"],
    ["Inquiry type", inquiry],
    ...(attachment ? [["Attachment", attachment.name]] : []),
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`;
  const html = `
    ${rows.map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join("")}
    <hr />
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
  `;

  try {
    await sendEmail(apiKey, {
      from,
      to: [to],
      reply_to: email,
      subject: `[Website] ${inquiry} from ${name}`,
      text,
      html,
      ...(attachment && {
        attachments: [
          {
            filename: attachment.name,
            content: Buffer.from(await attachment.arrayBuffer()).toString("base64"),
          },
        ],
      }),
    });
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { status: "error" };
  }

  if (verifiedFrom) {
    try {
      await sendEmail(apiKey, {
        from: verifiedFrom,
        to: [email],
        reply_to: to,
        subject: "Thanks for getting in touch with SUNEX LAB",
        text: `Hi ${name},\n\nThanks for your message. I've received it and will reply by email soon.\n\nSuhayl Hashim Mohammed\nSUNEX LAB`,
      });
    } catch (err) {
      // The owner already has the message; a failed confirmation is not fatal.
      console.error("Contact form: confirmation failed", err);
    }
  }

  return { status: "sent" };
}
