'use client';
// Shared behaviour for every lead form on the site: values, checks before
// sending, the submission itself, and the messages the visitor sees.
//
//   const lead = useLeadForm({ formName, initialValues, required, ... });
//   <form {...lead.formProps}>
//     <Honeypot />
//     <Input {...lead.field('email')} />
//     <FieldError {...lead.errorFor('email')} />
//
// What the visitor experiences:
//   - Empty required fields, or an email / phone that isn't valid: a red
//     message under each problem field, the cursor jumps to the first one,
//     and nothing is sent. Each message clears as soon as that field is edited.
//   - While sending: the button shows a spinner and can't be pressed twice.
//   - Sent: a "Thank you" toast, and the form empties.
//   - Not sent (no connection, server or email problem, too many tries): a
//     toast with the reason and a "Call us" button. What they typed stays.

import { useId, useState } from 'react';
import { toast } from 'sonner';
import { submitLead } from './submitLead';
import { validateLead } from './leadValidation';
import { companyInfo } from './site';

const TEL = `tel:${companyInfo.phone.replace(/[^\d+]/g, '')}`;

const DEFAULT_SUCCESS = {
  title: 'Thank you! We received your request.',
  description: "We'll be in touch within 24 hours. A confirmation email is on its way to your inbox.",
};

export function useLeadForm({
  formName,
  initialValues,
  required = [],
  toPayload = (values) => values,
  success = DEFAULT_SUCCESS,
  onSuccess,
}) {
  const uid = useId();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errorId = (name) => `${uid}-${name}-error`;

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleChange = (e) => setValue(e.target.name, e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    // Captured now: React clears e.currentTarget after the first await.
    const form = e.currentTarget;

    const found = validateLead(values, required);
    if (Object.keys(found).length) {
      setErrors(found);
      // Move to the first field (in page order) that needs fixing.
      const first = [...form.querySelectorAll('[name], [data-field]')].find(
        (el) => found[el.getAttribute('data-field') || el.getAttribute('name')]
      );
      first?.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      await submitLead(formName, toPayload(values), form);
      toast.success(success.title, { description: success.description, duration: 8000 });
      setValues(initialValues);
      onSuccess?.();
    } catch (err) {
      toast.error("Your request wasn't sent", {
        description: err?.message || 'Something went wrong. Please try again.',
        duration: 12000,
        action: { label: 'Call us', onClick: () => { window.location.href = TEL; } },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const invalid = (name) =>
    errors[name]
      ? { 'aria-invalid': true, 'aria-describedby': errorId(name) }
      : { 'aria-invalid': undefined, 'aria-describedby': undefined };

  return {
    values,
    errors,
    isSubmitting,
    setValue,
    formProps: { onSubmit: handleSubmit, noValidate: true },
    // Props for a text input or textarea.
    field: (name) => ({ name, value: values[name] ?? '', onChange: handleChange, ...invalid(name) }),
    // Props for a control that isn't a plain input (a dropdown, the first
    // checkbox of a group): marks it invalid and lets it receive focus.
    control: (name) => ({ 'data-field': name, ...invalid(name) }),
    errorFor: (name) => ({ id: errorId(name), message: errors[name] }),
  };
}
