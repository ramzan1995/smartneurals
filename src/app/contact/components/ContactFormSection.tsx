'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

export default function ContactFormSection() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '', email: '', company: '', phone: '',
    service: '', designType: '', timeline: '', message: '',
    newsletter: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error: insertError } = await supabase.from('contact_inquiries').insert({
        name: form.name,
        email: form.email,
        company: form.company,
        phone: form.phone,
        service: form.service,
        design_type: form.designType,
        timeline: form.timeline,
        message: form.message,
        newsletter: form.newsletter,
        status: 'new',
      });
      if (insertError) throw insertError;
      const params = new URLSearchParams({
        type: 'contact',
        name: form.name,
        email: form.email,
        service: form.service,
      });
      router.push(`/confirmation?${params.toString()}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit inquiry. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <section className="py-14 sm:py-16 bg-card border-t border-border">
      <div className="container max-w-3xl mx-auto px-4 sm:px-6">
        <form onSubmit={handleSubmit} className="glass-dark rounded-2xl p-5 sm:p-8 border border-border space-y-5 sm:space-y-6">
          {error && (
            <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-mono" role="alert">{error}</div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-name">Full Name *</label>
              <input id="contact-name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="Rajesh Kumar" autoComplete="name" />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-email">Work Email *</label>
              <input id="contact-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="rajesh@startup.com" autoComplete="email" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-company">Company</label>
              <input id="contact-company" type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="Your Startup / Company" autoComplete="organization" />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-phone">Phone</label>
              <input id="contact-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="+91 98765 43210" autoComplete="tel" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-service">Service of Interest *</label>
              <select id="contact-service" required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
                <option value="">Select a service</option>
                <option value="vaas">Verification-as-a-Service</option>
                <option value="riscv">RISC-V Verification &amp; Compliance Lab</option>
                <option value="training">Training Programs</option>
                <option value="consulting">Consulting / Architecture Review</option>
                <option value="other">Other / Not Sure</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-design">Design Type</label>
              <select id="contact-design" value={form.designType} onChange={(e) => setForm({ ...form, designType: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
                <option value="">Select design type</option>
                <option value="ai">AI Accelerator</option>
                <option value="automotive">Automotive SoC (ISO 26262)</option>
                <option value="riscv">RISC-V CPU</option>
                <option value="chiplet">Chiplet-Based Design</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-timeline">Timeline</label>
            <select id="contact-timeline" value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })}
              className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors">
              <option value="">When do you need to start?</option>
              <option value="asap">ASAP — within 2 weeks</option>
              <option value="1month">Within 1 month</option>
              <option value="3months">Within 3 months</option>
              <option value="planning">Planning phase — 6+ months</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="contact-message">Project Details</label>
            <textarea id="contact-message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="Tell us about your DUT, verification challenges, and what you need from us..." />
          </div>

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="newsletter"
              checked={form.newsletter}
              onChange={(e) => setForm({ ...form, newsletter: e.target.checked })}
              className="w-5 h-5 accent-primary mt-0.5 flex-shrink-0 cursor-pointer"
            />
            <label htmlFor="newsletter" className="text-xs text-muted-foreground font-mono cursor-pointer leading-relaxed">
              Subscribe to SNS technical updates — verification insights, RISC-V news, and industry analysis.
            </label>
          </div>

          <button type="submit" disabled={submitting}
            className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors hover:shadow-[0_0_30px_rgba(0,191,255,0.4)] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px]">
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>Send Inquiry <Icon name="ArrowRightIcon" size={14} /></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}