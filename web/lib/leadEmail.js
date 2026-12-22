// Server-only: turns a website form submission into the two emails the lead
// route sends through Resend.
//
//   1. A notification to the ClaimSphere team, with every field the visitor
//      filled in. Replying to it replies to the visitor.
//   2. A confirmation to the visitor: "we received it, we'll be in touch",
//      plus a table of what they sent. Anyone can type someone else's address
//      into the form, so that copy is made safe to send to a stranger: links
//      and email addresses are removed, long text is cut short, and a phone
//      number only appears if it looks like one. The team copy keeps
//      everything as typed.

import { companyInfo, SITE_URL } from "./site";
import { services } from "../data/services";

// Every field any form sends, in the order it should appear in the
// notification. Anything not listed here is dropped.
const FIELDS = [
  ["name", "Name", 120],
  ["firstName", "First name", 60],
  ["lastName", "Last name", 60],
  ["email", "Email", 254],
  ["phone", "Phone", 40],
  ["practiceName", "Practice name", 160],
  ["company", "Practice / company", 160],
  ["numberOfDoctors", "Number of doctors", 20],
  ["specialty", "Specialty", 80],
  ["service", "Service", 80],
  ["solutions", "Solutions of interest", 600],
  ["monthlyCollection", "Average monthly collection", 60],
  ["problems", "Problems selected", 1000],
  ["comments", "Comments", 5000],
  ["message", "Message", 5000],
];
const MULTILINE = new Set(["comments", "message", "problems"]);

const SERVICE_TITLES = new Set(services.map((s) => s.title));

// Loose on purpose: the browser already checks type="email". This only stops
// junk and anything that could smuggle extra recipients or headers.
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

function clean(value, max, multiline) {
  if (Array.isArray(value)) value = value.join(", ");
  if (typeof value === "number") value = String(value);
  if (typeof value !== "string") return "";
  // Drop control characters; keep newlines only in free-text fields.
  value = multiline
    ? value.replace(/\r\n?/g, "\n").replace(/[^\S\n]+/g, " ").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    : value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ");
  value = value.trim();
  return value.length > max ? `${value.slice(0, max)}…` : value;
}

/**
 * Validate and normalise a submission. Returns { lead } or { error }.
 * `lead.fields` is a list of { key, label, value } for the filled-in fields.
 */
export function parseLead(body) {
  if (!body || typeof body !== "object") return { error: "Invalid request." };

  const formName = clean(body.formName, 120, false);
  if (!formName) return { error: "Invalid request." };

  const data = body.data && typeof body.data === "object" ? body.data : {};
  const values = {};
  for (const [key, , max] of FIELDS) {
    const v = clean(data[key], max, MULTILINE.has(key));
    if (v) values[key] = v;
  }

  if (!values.email || !EMAIL_RE.test(values.email)) {
    return { error: "Please enter a valid email address." };
  }

  // Only trust a service name that is one of ours (it ends up in the
  // confirmation email).
  if (values.service && !SERVICE_TITLES.has(values.service)) delete values.service;

  const fullName =
    values.name || [values.firstName, values.lastName].filter(Boolean).join(" ");

  return {
    lead: {
      formName,
      page: clean(body.page, 200, false),
      email: values.email,
      fullName,
      service: values.service,
      fields: FIELDS.filter(([key]) => values[key]).map(([key, label]) => ({ key, label, value: values[key] })),
    },
  };
}

// ---- Shared bits ---------------------------------------------------------

const NAVY = "#003366";
const TEAL = "#008080";
const GREEN = "#50C878";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const addressLine = () => {
  const a = companyInfo.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
};

function layout(innerHtml, preheader) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F4F7FA;">
<span style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F7FA;padding:24px 12px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
      <tr><td style="background:${NAVY};padding:22px 28px;">
        <span style="font-size:20px;font-weight:bold;color:#ffffff;">Claim<span style="color:${GREEN};">Sphere</span> RCM</span>
      </td></tr>
      <tr><td style="padding:28px;font-size:15px;line-height:1.6;">
        ${innerHtml}
      </td></tr>
      <tr><td style="padding:18px 28px;background:#F4F7FA;font-size:12px;line-height:1.5;color:#6b7280;">
        ${escapeHtml(companyInfo.legalName)} · ${escapeHtml(addressLine())}<br>
        ${escapeHtml(companyInfo.phone)} · <a href="${SITE_URL}" style="color:${TEAL};">claimspherercm.com</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

// A two-column label/value table, used by both emails.
function fieldTable(rows) {
  const body = rows
    .map(
      ({ label, value }) => `<tr>
        <td width="190" style="width:190px;padding:8px 12px 8px 0;vertical-align:top;color:#6b7280;border-bottom:1px solid #eef1f4;">${escapeHtml(label)}</td>
        <td style="padding:8px 0;vertical-align:top;border-bottom:1px solid #eef1f4;">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
      </tr>`
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">${body}</table>`;
}

function submittedAt() {
  // (dateStyle/timeStyle can't be combined with timeZoneName, hence the parts.)
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Denver",
    timeZoneName: "short",
  }).format(new Date());
}

// ---- 1. Notification to the team -----------------------------------------

export function notificationEmail(lead) {
  const who = lead.fullName || lead.email;
  const subject = `New website lead: ${lead.formName} (${who})`.replace(/[\r\n]+/g, " ");
  const when = submittedAt();
  const pageUrl = lead.page && lead.page.startsWith("/") ? `${SITE_URL}${lead.page}` : "";

  const html = layout(
    `<p style="margin:0 0 6px;font-size:13px;color:${TEAL};font-weight:bold;text-transform:uppercase;letter-spacing:.04em;">New website lead</p>
     <h1 style="margin:0 0 18px;font-size:22px;color:${NAVY};">${escapeHtml(lead.formName)}</h1>
     ${fieldTable(lead.fields)}
     <p style="margin:18px 0 0;font-size:13px;color:#6b7280;">
       Submitted ${escapeHtml(when)}${pageUrl ? ` from <a href="${escapeHtml(pageUrl)}" style="color:${TEAL};">${escapeHtml(lead.page)}</a>` : ""}.<br>
       Reply to this email to answer ${escapeHtml(who)} directly.
     </p>`,
    `${lead.formName} from ${who}`
  );

  const text = [
    `New website lead: ${lead.formName}`,
    "",
    ...lead.fields.map(({ label, value }) => `${label}: ${value}`),
    "",
    `Submitted ${when}${pageUrl ? ` from ${pageUrl}` : ""}.`,
    `Reply to this email to answer ${who} directly.`,
  ].join("\n");

  return { subject, html, text };
}

// ---- 2. Confirmation to the visitor ----------------------------------------

function greetingName(fullName) {
  const first = (fullName || "").split(" ")[0];
  // Only a plain name makes it into the email; anything else (a link, a
  // sentence) gets a neutral greeting.
  // Letters, optionally joined by ' or - (O'Neil, Mary-Jane). No dots, so a
  // domain name can't pass as a first name.
  return first.length <= 30 && /^\p{L}+(?:['-]\p{L}+)*$/u.test(first) ? first : "there";
}

function topicFor(lead) {
  const f = lead.formName.toLowerCase();
  if (f.startsWith("pricing")) return "pricing request";
  if (f.startsWith("service page") && lead.service) return `request about ${lead.service}`;
  if (f.includes("consultation")) return "consultation request";
  return "message";
}

// Anything a mail app would turn into a clickable link: web addresses, email
// addresses and bare domain names (example.com).
const LINKISH_RE =
  /(?:https?:\/\/|www\.)\S+|[^\s@]+@[^\s@]+\.[a-z]{2,}\S*|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\b\S*/gi;
const PHONE_RE = /^\+?[\d\s().-]{7,25}(?:\s*(?:x|ext\.?)\s*\d{1,6})?$/i;
const VISITOR_TEXT_MAX = 500;
const VISITOR_LABELS = { problems: "Challenges you selected" };

// The visitor's copy of what they sent (see the note at the top of the file).
function visitorRows(lead) {
  return lead.fields.flatMap(({ key, label, value }) => {
    // Already validated, and it is the recipient's own address.
    if (key === "email") return [{ label, value }];
    if (key === "phone") return PHONE_RE.test(value) ? [{ label, value }] : [];
    // Cut first: the link check is then never run over a very long string.
    let v = value.length > VISITOR_TEXT_MAX ? `${value.slice(0, VISITOR_TEXT_MAX).trimEnd()}…` : value;
    v = v.replace(LINKISH_RE, "[link removed]");
    return [{ label: VISITOR_LABELS[key] || label, value: v }];
  });
}

export function confirmationEmail(lead) {
  const name = greetingName(lead.fullName);
  const topic = topicFor(lead);
  const subject = "Thanks for contacting ClaimSphere RCM";
  const rows = visitorRows(lead);

  const html = layout(
    `<p style="margin:0 0 16px;">Hi ${escapeHtml(name)},</p>
     <p style="margin:0 0 20px;">Thanks for getting in touch with ClaimSphere RCM. We received your ${escapeHtml(topic)}, and a member of our team will contact you within 24 hours.</p>
     <p style="margin:0 0 8px;font-size:13px;color:${TEAL};font-weight:bold;text-transform:uppercase;letter-spacing:.04em;">What you sent us</p>
     <div style="margin:0 0 20px;padding:4px 16px 8px;background:#F8FAFC;border:1px solid #eef1f4;border-radius:8px;">${fieldTable(rows)}</div>
     <p style="margin:0 0 16px;">If anything above needs correcting, or you'd like to talk sooner, call us at <a href="tel:${escapeHtml(companyInfo.phone.replace(/[^\d+]/g, ""))}" style="color:${TEAL};">${escapeHtml(companyInfo.phone)}</a> or simply reply to this email.</p>
     <p style="margin:0 0 4px;">We'll talk to you soon,</p>
     <p style="margin:0 0 22px;font-weight:bold;color:${NAVY};">The ClaimSphere RCM Team</p>
     <p style="margin:0;font-size:12px;color:#9ca3af;">You're receiving this because this email address was entered in a form on claimspherercm.com. If that wasn't you, you can ignore this message.</p>`,
    `We received your ${topic}. Our team will contact you within 24 hours.`
  );

  const text = [
    `Hi ${name},`,
    "",
    `Thanks for getting in touch with ClaimSphere RCM. We received your ${topic}, and a member of our team will contact you within 24 hours.`,
    "",
    "What you sent us:",
    ...rows.map(({ label, value }) => `${label}: ${value}`),
    "",
    `If anything above needs correcting, or you'd like to talk sooner, call us at ${companyInfo.phone} or simply reply to this email.`,
    "",
    "We'll talk to you soon,",
    "The ClaimSphere RCM Team",
    "",
    `${companyInfo.legalName} · ${addressLine()}`,
    SITE_URL,
    "",
    "You're receiving this because this email address was entered in a form on claimspherercm.com. If that wasn't you, you can ignore this message.",
  ].join("\n");

  return { subject, html, text };
}
