'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    q: 'How quickly can you start a verification project?',
    a: 'For most projects, we can start within 2–4 weeks of contract signing. We keep a small pipeline to ensure we can onboard new clients quickly. For urgent projects, reach out directly and we\'ll see what\'s possible.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes — most of our clients are international. We work in IST (UTC+5:30) but maintain overlap hours with US and European teams. Remote collaboration tools (Slack, Jira, GitHub) are central to how we work.',
  },
  {
    q: 'What is your typical engagement duration?',
    a: 'Project-based engagements typically run 8–16 weeks depending on DUT complexity and coverage goals. Embedded team arrangements are ongoing. We\'re transparent about scope and timelines from day one.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Absolutely. We sign mutual NDAs before any technical discussions. Your IP is your most valuable asset — we treat it accordingly.',
  },
  {
    q: 'Can you work with our existing testbench infrastructure?',
    a: 'Yes. We can extend existing UVM environments, migrate from older methodologies, or build fresh. We\'ll do a brief architecture review at the start to understand what you have.',
  },
  {
    q: 'What EDA tools do you use?',
    a: 'We work with Synopsys VCS, Cadence Xcelium, and Siemens EDA Questa for simulation. For formal verification: Cadence JasperGold and Siemens Questa Formal. We can adapt to your existing tool licenses and support mixed-tool environments.',
  },
];

export default function ContactFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-card border-t border-border">
      <div className="container max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Pre-Sales FAQ</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            Common <span className="text-gradient-cyan">Questions</span>
          </h2>
        </div>
        <div className="space-y-3">
          {faqs?.map((faq, i) => (
            <div key={i} className={`glass-dark rounded-xl border transition-all duration-300 overflow-hidden ${open === i ? 'border-primary/40' : 'border-border hover:border-primary/20'}`}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left gap-4"
              >
                <span className="font-semibold text-foreground text-sm">{faq?.q}</span>
                <Icon
                  name="PlusIcon"
                  size={18}
                  className={`text-muted-foreground flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-45 text-primary' : ''}`}
                />
              </button>
              {open === i && (
                <div className="px-5 pb-5 border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq?.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}