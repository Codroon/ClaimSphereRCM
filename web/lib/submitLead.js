// Shared lead-form submission. Every form on the site (hero, who-are-we,
// home contact, contact page, pricing modal, service pages) posts here through
// lib/useLeadForm.js, and /api/lead emails the lead to the team and a
// confirmation to the visitor via Resend. `formName` tells the team which
// form it came from.
//
// Pass the <form> element as the third argument so the honeypot field
// (<Honeypot />, which every form must render) goes along with the data.
//
// Throws an Error whose message is written for the visitor, so the form can
// show it as is.

export const HONEYPOT_NAME = 'hp_check';

const TIMEOUT_MS = 30_000;

export async function submitLead(formName, data, form) {
  // Read the honeypot synchronously: React clears e.currentTarget after the
  // handler's first await.
  const hp = form?.elements?.namedItem?.(HONEYPOT_NAME)?.value || '';

  let response;
  try {
    response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ formName, page: window.location.pathname, hp, data }),
      signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(TIMEOUT_MS) : undefined,
    });
  } catch (err) {
    throw new Error(
      err?.name === 'TimeoutError'
        ? 'This is taking longer than it should. Please try again in a moment, or call us.'
        : "We couldn't reach our server. Please check your internet connection and try again."
    );
  }

  if (!response.ok) {
    // The API explains the problem in { error }; anything else (an HTML error
    // page, say) gets a general message.
    const { error } = await response.json().catch(() => ({}));
    throw new Error(error || 'Something went wrong on our side. Please try again, or call us.');
  }
  return response.json().catch(() => ({ ok: true }));
}
