// POST /api/lead: every form on the site submits here (via lib/submitLead.js).
//
// For each lead it sends, through Resend:
//   1. a notification to the team inbox (LEAD_NOTIFY_TO), reply-to = the visitor
//   2. a confirmation to the visitor, reply-to = the team inbox
//
// Environment variables (set in Vercel > Project > Settings > Environment
// Variables; see .env.example):
//   RESEND_API_KEY   required. Without it, production returns 503; `next dev`
//                    just logs the emails to the terminal.
//   LEAD_FROM        sender, on the domain verified in Resend.
//                    Default: "ClaimSphere RCM <info@claimspherercm.com>"
//   LEAD_NOTIFY_TO   who gets the lead (comma-separate several).
//                    Default: info@claimspherercm.com
//   LEAD_REPLY_TO    where the visitor's replies go. Default: info@claimspherercm.com

import { companyInfo } from "@/lib/site";
import { parseLead, notificationEmail, confirmationEmail } from "@/lib/leadEmail";

const RESEND_URL = "https://api.resend.com/emails";
const MAX_BODY_BYTES = 20_000;

const env = (name, fallback) => (process.env[name] || "").trim() || fallback;
const list = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);

// ---- Best-effort rate limit ----------------------------------------------
// Per server instance, so not a hard guarantee, but it stops a single script
// from using the form to fire confirmation emails at random addresses.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// ---- Resend ----------------------------------------------------------------

async function sendEmail(apiKey, payload) {
  const res = await fetch(RESEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": "claimsphere-web/1.0",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend responded ${res.status}: ${detail.slice(0, 500)}`);
  }
  return res.json();
}

const fail = (status, error) => Response.json({ error }, { status });

export async function POST(request) {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";

  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return fail(413, "Your message is too long. Please shorten it and try again.");
    }
    body = JSON.parse(raw);
  } catch {
    return fail(400, "Invalid request.");
  }

  // Honeypot: real visitors never see this field, bots fill it in. Pretend it
  // worked so they don't retry.
  if (typeof body?.hp === "string" && body.hp.trim()) return Response.json({ ok: true });

  const { lead, error } = parseLead(body);
  if (error) return fail(400, error);

  if (rateLimited(ip)) {
    return fail(429, "Too many submissions. Please try again later or call us directly.");
  }

  const from = env("LEAD_FROM", `${companyInfo.name} <${companyInfo.email}>`);
  const notifyTo = list(env("LEAD_NOTIFY_TO", companyInfo.email));
  const replyTo = env("LEAD_REPLY_TO", companyInfo.email);
  const notification = { from, to: notifyTo, reply_to: lead.email, ...notificationEmail(lead) };
  const confirmation = { from, to: [lead.email], reply_to: replyTo, ...confirmationEmail(lead) };

  const apiKey = env("RESEND_API_KEY", "");
  if (!apiKey) {
    if (process.env.NODE_ENV === "development") {
      console.info("[lead] RESEND_API_KEY not set; emails not sent (dev only):\n%s\n\n%s",
        `To: ${notification.to.join(", ")}\nSubject: ${notification.subject}\n\n${notification.text}`,
        `To: ${confirmation.to.join(", ")}\nSubject: ${confirmation.subject}\n\n${confirmation.text}`);
      return Response.json({ ok: true });
    }
    console.error("[lead] RESEND_API_KEY is not set; lead from %s was NOT delivered.", lead.formName);
    return fail(503, "Our form is temporarily unavailable. Please call or email us.");
  }

  // The team notification is the part that matters: if it fails, tell the
  // visitor so they can retry or call.
  try {
    await sendEmail(apiKey, notification);
  } catch (err) {
    console.error("[lead] Notification email failed (%s): %s", lead.formName, err.message);
    return fail(502, "We couldn't send your request. Please try again or call us directly.");
  }

  // The lead is safe at this point; a failed confirmation is only logged.
  try {
    await sendEmail(apiKey, confirmation);
  } catch (err) {
    console.error("[lead] Confirmation email failed (%s): %s", lead.formName, err.message);
  }

  return Response.json({ ok: true });
}
