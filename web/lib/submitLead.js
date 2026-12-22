// Shared lead-form submission. Every form on the site (hero, who-are-we,
// home contact, contact page, pricing modal, service pages) posts here, and
// /api/lead emails the lead to the team and a confirmation to the visitor via
// Resend. `formName` tells the team which form it came from.
//
// Pass the <form> element as the third argument so the honeypot field
// (<Honeypot />, which every form must render) goes along with the data.

export const HONEYPOT_NAME = 'hp_check';

export async function submitLead(formName, data, form) {
  // Read the honeypot synchronously: React clears e.currentTarget after the
  // handler's first await.
  const hp = form?.elements?.namedItem?.(HONEYPOT_NAME)?.value || '';

  const response = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ formName, page: window.location.pathname, hp, data }),
  });

  if (!response.ok) {
    const { error } = await response.json().catch(() => ({}));
    throw new Error(error || 'Submission failed');
  }
  return response.json();
}

// Consistent SMS/marketing consent copy, required for the client's SMS
// compliance, so every form that collects a phone number must render it.
export const SMS_CONSENT_NOTE =
  'By providing your phone number and submitting this form, you agree to receive SMS messages from ClaimSphere RCM LLC. Message and data rates may apply. Message frequency varies. Reply STOP to opt out, HELP for help.';
