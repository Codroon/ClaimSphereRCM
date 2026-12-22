// Small pieces every lead form shares (see lib/useLeadForm.js).

// The red message under a field that needs fixing. Renders nothing when the
// field is fine. `dark` is for forms on the navy background.
export function FieldError({ id, message, dark = false }) {
  if (!message) return null;
  return (
    <p id={id} className={`mt-1.5 text-xs font-medium ${dark ? 'text-red-300' : 'text-red-600'}`}>
      {message}
    </p>
  );
}

// SMS consent notice. Required for the client's SMS compliance, so every form
// that collects a phone number must render it, just above its submit button.
export function SmsConsent({ dark = false, className = '' }) {
  return (
    <p className={`text-xs leading-relaxed ${dark ? 'text-white/55' : 'text-gray-500'} ${className}`}>
      By providing your phone number and submitting this form, you agree to receive SMS
      messages from ClaimSphere RCM LLC. Message and data rates may apply. Message frequency
      varies. Reply <strong>STOP</strong> to opt out, <strong>HELP</strong> for help. See our{' '}
      <a
        href="/privacy-policy"
        className={dark ? 'text-white/80 underline hover:text-white' : 'text-[#008080] hover:underline'}
      >
        Privacy Policy
      </a>
      .
    </p>
  );
}
