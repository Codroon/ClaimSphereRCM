'use client';
import React from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useLeadForm } from '../lib/useLeadForm';
import Honeypot from './Honeypot';
import { FieldError, SmsConsent } from './LeadFormParts';

const EMPTY = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  practiceName: '',
  numberOfDoctors: '',
  specialty: '',
  solutions: [],
};

const specialties = [
  'Primary Care',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology',
  'Surgery',
  'Urgent Care',
  'Other',
];

const solutionsOptions = [
  'Medical Billing',
  'Medical Coding',
  'Revenue Cycle Management',
  'Credentialing',
  'Practice Consulting',
  'Denial Management',
  'Patient Collections',
  'Prior Authorization',
];

const inputClass =
  'w-full h-11 rounded-lg border-gray-200 focus:border-[#008080] focus:ring-[#008080]/20';

const Label = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 mb-2">
    {children} <span className="text-red-500">*</span>
  </label>
);

const PricingModal = ({ isOpen, onClose }) => {
  const lead = useLeadForm({
    formName: 'Pricing Inquiry',
    initialValues: EMPTY,
    required: ['firstName', 'lastName', 'phone', 'email', 'practiceName', 'numberOfDoctors', 'specialty', 'solutions'],
    toPayload: (v) => ({ ...v, solutions: v.solutions.join(', ') }),
    success: {
      title: 'Thank you! We received your pricing request.',
      description:
        "We'll be in touch within 24 hours with pricing for your practice. A confirmation email is on its way to your inbox.",
    },
    onSuccess: onClose,
  });
  const { solutions } = lead.values;

  const toggleSolution = (solution) => {
    lead.setValue(
      'solutions',
      solutions.includes(solution) ? solutions.filter((s) => s !== solution) : [...solutions, solution]
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#003366]">
            Get Custom Pricing
          </DialogTitle>
          <p className="text-gray-600 mt-2">
            Fill out the form below and our team will provide you with a customized pricing plan.
          </p>
        </DialogHeader>

        <form {...lead.formProps} className="space-y-5 mt-4">
          <Honeypot />
          {/* Name Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pm-firstName">First Name</Label>
              <Input id="pm-firstName" {...lead.field('firstName')} placeholder="John" required autoComplete="given-name" className={inputClass} />
              <FieldError {...lead.errorFor('firstName')} />
            </div>
            <div>
              <Label htmlFor="pm-lastName">Last Name</Label>
              <Input id="pm-lastName" {...lead.field('lastName')} placeholder="Smith" required autoComplete="family-name" className={inputClass} />
              <FieldError {...lead.errorFor('lastName')} />
            </div>
          </div>

          {/* Contact Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pm-phone">Phone Number</Label>
              <Input id="pm-phone" type="tel" {...lead.field('phone')} placeholder="(555) 000-0000" required autoComplete="tel" className={inputClass} />
              <FieldError {...lead.errorFor('phone')} />
            </div>
            <div>
              <Label htmlFor="pm-email">Email</Label>
              <Input id="pm-email" type="email" {...lead.field('email')} placeholder="john@practice.com" required autoComplete="email" className={inputClass} />
              <FieldError {...lead.errorFor('email')} />
            </div>
          </div>

          {/* Practice Info Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="pm-practiceName">Practice Name</Label>
              <Input id="pm-practiceName" {...lead.field('practiceName')} placeholder="Your Practice Name" required autoComplete="organization" className={inputClass} />
              <FieldError {...lead.errorFor('practiceName')} />
            </div>
            <div>
              <Label htmlFor="pm-numberOfDoctors">Number of Doctors</Label>
              <Input
                id="pm-numberOfDoctors"
                type="number"
                inputMode="numeric"
                {...lead.field('numberOfDoctors')}
                placeholder="e.g., 5"
                required
                min="1"
                className={inputClass}
              />
              <FieldError {...lead.errorFor('numberOfDoctors')} />
            </div>
          </div>

          {/* Specialty */}
          <div>
            <Label htmlFor="pm-specialty">Specialty</Label>
            <Select onValueChange={(v) => lead.setValue('specialty', v)} value={lead.values.specialty}>
              <SelectTrigger id="pm-specialty" {...lead.control('specialty')} className={inputClass}>
                <SelectValue placeholder="Select your specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError {...lead.errorFor('specialty')} />
          </div>

          {/* Solutions of Interest */}
          <fieldset>
            <legend className="block text-sm font-medium text-gray-700 mb-3">
              Solutions of Interest <span className="text-red-500">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {solutionsOptions.map((solution, i) => (
                <div key={solution} className="flex items-center space-x-2">
                  <Checkbox
                    id={`pm-solution-${i}`}
                    {...(i === 0 ? lead.control('solutions') : {})}
                    checked={solutions.includes(solution)}
                    onCheckedChange={() => toggleSolution(solution)}
                    className="border-gray-300 data-[state=checked]:bg-[#008080] data-[state=checked]:border-[#008080]"
                  />
                  <label htmlFor={`pm-solution-${i}`} className="text-sm text-gray-700 cursor-pointer">
                    {solution}
                  </label>
                </div>
              ))}
            </div>
            <FieldError {...lead.errorFor('solutions')} />
          </fieldset>

          <SmsConsent />

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={lead.isSubmitting}
            className="w-full h-12 bg-[#50C878] hover:bg-[#45b56a] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#50C878]/30 disabled:opacity-70"
          >
            {lead.isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Submitting...
              </span>
            ) : (
              'Get Custom Pricing'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PricingModal;
