'use client';
import React from 'react';
import { Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useLeadForm } from '../lib/useLeadForm';
import Honeypot from './Honeypot';
import { FieldError, SmsConsent } from './LeadFormParts';

// Lead form shown in the hero of each service page. Leads are tagged with the
// service they came from so the team knows which page converted.
const EMPTY = { name: '', email: '', phone: '', monthlyCollection: '', message: '' };

const ServiceHeroForm = ({ service, title, subtitle }) => {
  const lead = useLeadForm({
    formName: `Service Page: ${service}`,
    initialValues: EMPTY,
    required: ['name', 'email', 'phone'],
    toPayload: (v) => ({ ...v, service }),
  });

  const fieldClass =
    'w-full h-11 rounded-xl bg-[#F4F7FA] border-gray-200 text-[#003366] placeholder:text-gray-400 focus:bg-white focus:border-[#008080] focus:ring-[#008080]/20';

  return (
    <div className="bg-white rounded-3xl shadow-2xl ring-1 ring-black/5 p-6 sm:p-7">
      <h2 className="text-2xl sm:text-[1.6rem] font-bold text-[#003366] text-center leading-tight">{title}</h2>
      <p className="text-gray-500 text-center mt-1.5 mb-5">{subtitle}</p>

      <form {...lead.formProps} className="space-y-3">
        <Honeypot />
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="shf-name" className="sr-only">Name</label>
            <Input id="shf-name" {...lead.field('name')} placeholder="Name" autoComplete="name" required className={fieldClass} />
            <FieldError {...lead.errorFor('name')} />
          </div>
          <div>
            <label htmlFor="shf-email" className="sr-only">Email</label>
            <Input id="shf-email" type="email" {...lead.field('email')} placeholder="Email" autoComplete="email" required className={fieldClass} />
            <FieldError {...lead.errorFor('email')} />
          </div>
        </div>

        <div>
          <label htmlFor="shf-phone" className="sr-only">Phone number</label>
          <Input id="shf-phone" type="tel" {...lead.field('phone')} placeholder="Phone Number" autoComplete="tel" required className={fieldClass} />
          <FieldError {...lead.errorFor('phone')} />
        </div>

        <div>
          <label htmlFor="shf-collection" className="sr-only">Average monthly collection</label>
          <Input id="shf-collection" {...lead.field('monthlyCollection')} placeholder="Average Monthly Collection" className={fieldClass} />
        </div>

        <div>
          <label htmlFor="shf-message" className="sr-only">Message</label>
          <Textarea
            id="shf-message"
            {...lead.field('message')}
            placeholder="Message"
            rows={3}
            maxLength={5000}
            className="w-full rounded-xl bg-[#F4F7FA] border-gray-200 text-[#003366] placeholder:text-gray-400 focus:bg-white focus:border-[#008080] focus:ring-[#008080]/20 resize-none"
          />
        </div>

        <SmsConsent className="!text-[11px]" />

        <Button
          type="submit"
          disabled={lead.isSubmitting}
          className="w-full h-12 bg-[#50C878] hover:bg-[#45b56a] text-white font-semibold text-base rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#50C878]/30 disabled:opacity-70"
        >
          {lead.isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Sending...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Send
              <Send className="w-4 h-4" />
            </span>
          )}
        </Button>
      </form>
    </div>
  );
};

export default ServiceHeroForm;
