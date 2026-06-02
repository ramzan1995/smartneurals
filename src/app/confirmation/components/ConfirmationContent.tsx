'use client';
import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface ConfirmationConfig {
  title: string;
  subtitle: string;
  details: { label: string; value: string }[];
  nextSteps: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export default function ConfirmationContent() {
  const params = useSearchParams();
  const type = params.get('type') || 'contact';
  const name = params.get('name') || '';
  const email = params.get('email') || '';
  const service = params.get('service') || '';
  const program = params.get('program') || '';
  const role = params.get('role') || '';

  const serviceLabels: Record<string, string> = {
    vaas: 'Verification-as-a-Service',
    riscv: 'RISC-V Verification & Compliance Lab',
    training: 'Training Programs',
    consulting: 'Consulting / Architecture Review',
    other: 'General Inquiry',
  };

  const configs: Record<string, ConfirmationConfig> = {
    contact: {
      title: 'Inquiry Received',
      subtitle: 'Our verification team will review your project details and respond within 24 hours.',
      details: [
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Service', value: serviceLabels[service] || service || 'General Inquiry' },
      ],
      nextSteps: [
        'Our team reviews your inquiry and matches it to the right specialist',
        'You receive a preliminary assessment email within 24 hours',
        'A 30-minute discovery call is scheduled at your convenience',
        'We provide a detailed proposal and engagement plan',
      ],
      ctaLabel: 'Back to Home',
      ctaHref: '/homepage',
      secondaryLabel: 'Explore Services',
      secondaryHref: '/services',
    },
    application: {
      title: 'Application Submitted',
      subtitle: 'Our talent team will review your application and reach out within 5 business days.',
      details: [
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Role Applied', value: role || 'Open Position' },
      ],
      nextSteps: [
        'Your application is reviewed by our hiring team',
        'Shortlisted candidates are contacted within 5 business days',
        'A technical screening call is scheduled',
        'Final interviews and offer stage',
      ],
      ctaLabel: 'View All Openings',
      ctaHref: '/careers#jobs',
      secondaryLabel: 'Back to Home',
      secondaryHref: '/homepage',
    },
    enrollment: {
      title: 'Application Received',
      subtitle: 'Our training team will review your application and contact you within 48 hours.',
      details: [
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Program', value: program || 'Training Program' },
      ],
      nextSteps: [
        'Your application is reviewed by our training coordinators',
        'You receive a confirmation email with program details within 48 hours',
        'An orientation call is scheduled to discuss prerequisites and schedule',
        'Enrollment is confirmed and course materials are shared',
      ],
      ctaLabel: 'Explore Training',
      ctaHref: '/training',
      secondaryLabel: 'Back to Home',
      secondaryHref: '/homepage',
    },
  };

  const config = configs[type] || configs.contact;

  return (
    <section className="py-24 px-4">
      <div className="container max-w-2xl mx-auto">
        {/* Success Icon */}
        <div className="text-center mb-10">
          <div className="relative inline-flex items-center justify-center mb-6">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-150" />
            <div className="relative w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Icon name="CheckCircleIcon" size={40} className="text-primary" variant="solid" />
            </div>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-primary block mb-3">Confirmed</span>
          <h1 className="text-4xl font-extrabold tracking-tighter text-foreground mb-3">{config.title}</h1>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md mx-auto">{config.subtitle}</p>
        </div>

        {/* Submitted Details */}
        <div className="glass-dark rounded-xl border border-border p-6 mb-6">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Submission Details</h2>
          <div className="space-y-3">
            {config.details.filter(d => d.value).map((detail) => (
              <div key={detail.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{detail.label}</span>
                <span className="text-sm font-medium text-foreground">{detail.value}</span>
              </div>
            ))}
            <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Reference ID</span>
              <span className="text-xs font-mono text-primary">{`SNS-${Date.now().toString(36).toUpperCase()}`}</span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="glass-dark rounded-xl border border-border p-6 mb-8">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-4">What Happens Next</h2>
          <ol className="space-y-3">
            {config.nextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary font-bold mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-muted-foreground leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Contact note */}
        <div className="text-center mb-8">
          <p className="text-xs font-mono text-muted-foreground">
            Questions? Reach us at{' '}
            <a href="mailto:contact@sneurals.com" className="text-primary hover:underline">
              contact@sneurals.com
            </a>
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href={config.ctaHref}
            className="px-8 py-3 bg-primary text-primary-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:bg-accent transition-colors text-center"
          >
            {config.ctaLabel}
          </Link>
          <Link
            href={config.secondaryHref}
            className="px-8 py-3 border border-border text-muted-foreground font-bold text-xs tracking-widest uppercase rounded-sm hover:border-primary/40 hover:text-foreground transition-colors text-center"
          >
            {config.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
