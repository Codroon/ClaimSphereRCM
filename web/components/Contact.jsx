'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Send, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { companyInfo } from '../data/mock';
import { useLeadForm } from '../lib/useLeadForm';
import Honeypot from './Honeypot';
import { FieldError, SmsConsent } from './LeadFormParts';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const lead = useLeadForm({
    formName: 'Schedule Consultation',
    initialValues: { name: '', email: '', phone: '', company: '', message: '' },
    required: ['name', 'email'],
  });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    { icon: Phone, label: 'Call Us', value: companyInfo.phone, href: `tel:${companyInfo.phone}` },
    { icon: Mail, label: 'Email Us', value: companyInfo.email, href: `mailto:${companyInfo.email}` },
    { icon: MapPin, label: 'Visit Us', value: companyInfo.address, href: '#' }
  ];

  const benefits = [
    'Free consultation with RCM experts',
    'Custom solutions for your practice',
    'No obligation assessment',
    'Response within 24 hours'
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gray-50 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#003366]/5 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Content */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}>
            <div className="inline-flex items-center gap-2 bg-[#008080]/10 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[#008080] rounded-full"></span>
              <span className="text-[#008080] text-sm font-semibold">Get Started</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#003366] mb-6 leading-tight">
              Ready to Optimize Your
              <span className="text-[#008080]"> Revenue Cycle?</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Schedule a free consultation with our RCM experts. We will analyze your current processes
              and show you how ClaimSphere can help maximize your revenue.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#50C878]/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-[#50C878]" />
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#008080]/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#003366] to-[#008080] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">{item.label}</div>
                    <div className="font-semibold text-[#003366] group-hover:text-[#008080] transition-colors">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10">
              <h3 className="text-2xl font-bold text-[#003366] mb-2">Schedule Your Consultation</h3>
              <p className="text-gray-600 mb-8">Fill out the form and we will get back to you within 24 hours.</p>

              <form {...lead.formProps} className="space-y-5">
                <Honeypot />
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="hc-name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <Input
                      id="hc-name"
                      {...lead.field('name')}
                      placeholder="John Smith"
                      required
                      autoComplete="name"
                      className="w-full h-12 rounded-xl border-gray-200 focus:border-[#008080] focus:ring-[#008080]/20"
                    />
                    <FieldError {...lead.errorFor('name')} />
                  </div>
                  <div>
                    <label htmlFor="hc-email" className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <Input
                      id="hc-email"
                      type="email"
                      {...lead.field('email')}
                      placeholder="john@practice.com"
                      required
                      autoComplete="email"
                      className="w-full h-12 rounded-xl border-gray-200 focus:border-[#008080] focus:ring-[#008080]/20"
                    />
                    <FieldError {...lead.errorFor('email')} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="hc-phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <Input
                      id="hc-phone"
                      type="tel"
                      {...lead.field('phone')}
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
                      className="w-full h-12 rounded-xl border-gray-200 focus:border-[#008080] focus:ring-[#008080]/20"
                    />
                    <FieldError {...lead.errorFor('phone')} />
                  </div>
                  <div>
                    <label htmlFor="hc-company" className="block text-sm font-medium text-gray-700 mb-2">Practice/Company</label>
                    <Input
                      id="hc-company"
                      {...lead.field('company')}
                      placeholder="Your Practice Name"
                      autoComplete="organization"
                      className="w-full h-12 rounded-xl border-gray-200 focus:border-[#008080] focus:ring-[#008080]/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="hc-message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <Textarea
                    id="hc-message"
                    {...lead.field('message')}
                    placeholder="Tell us about your practice and how we can help..."
                    rows={4}
                    maxLength={5000}
                    className="w-full rounded-xl border-gray-200 focus:border-[#008080] focus:ring-[#008080]/20 resize-none"
                  />
                </div>

                <SmsConsent />

                <Button
                  type="submit"
                  disabled={lead.isSubmitting}
                  className="w-full h-14 bg-[#50C878] hover:bg-[#45b56a] text-white font-semibold text-lg rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#50C878]/30 disabled:opacity-70"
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
                    <span className="flex items-center gap-2">
                      Schedule Consultation
                      <Send className="w-5 h-5" />
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
