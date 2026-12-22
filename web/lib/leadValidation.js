// Field checks shared by the lead forms (in the browser) and /api/lead (on the
// server), so a form never lets through something the server then rejects.

// Loose on purpose: it only stops typos and anything that could smuggle extra
// recipients or headers into an email.
export const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

// 10 to 15 digits, written with the usual separators and an optional
// extension: (307) 555-0142, +1 307 555 0142, 307.555.0142 ext 12.
export function isValidPhone(value) {
  const m = String(value ?? '')
    .trim()
    .match(/^(\+?[\d\s().-]+?)(?:\s*(?:x|ext\.?)\s*\d{1,6})?$/i);
  if (!m) return false;
  const digits = m[1].replace(/\D/g, '').length;
  return digits >= 10 && digits <= 15;
}

// What the visitor sees under an empty required field.
const REQUIRED_MESSAGES = {
  name: 'Please enter your name.',
  firstName: 'Please enter your first name.',
  lastName: 'Please enter your last name.',
  email: 'Please enter your email address.',
  phone: 'Please enter your phone number.',
  practiceName: 'Please enter your practice name.',
  numberOfDoctors: 'Please enter the number of doctors.',
  specialty: 'Please choose your specialty.',
  solutions: 'Please select at least one solution.',
};

const isEmpty = (v) => (Array.isArray(v) ? v.length === 0 : !String(v ?? '').trim());

/**
 * Check a form's values. `required` lists the fields that must be filled in.
 * Email, phone and number of doctors are also checked for format whenever
 * they are filled in. Returns { field: message } for every problem found.
 */
export function validateLead(values, required = []) {
  const errors = {};
  for (const key of required) {
    if (isEmpty(values[key])) errors[key] = REQUIRED_MESSAGES[key] || 'This field is required.';
  }

  const email = String(values.email ?? '').trim();
  if (!errors.email && email && !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address, like name@practice.com.';
  }

  const phone = String(values.phone ?? '').trim();
  if (!errors.phone && phone && !isValidPhone(phone)) {
    errors.phone = 'Please enter a valid phone number, like (555) 123-4567.';
  }

  const doctors = String(values.numberOfDoctors ?? '').trim();
  if (!errors.numberOfDoctors && doctors && !/^[1-9]\d{0,3}$/.test(doctors)) {
    errors.numberOfDoctors = 'Please enter a whole number, 1 or more.';
  }

  return errors;
}
