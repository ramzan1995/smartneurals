import React from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  { num: '01', title: 'Application Review', desc: 'We review every application within 5 business days. No automated filtering — a human reads your application.', icon: 'DocumentTextIcon' },
  { num: '02', title: 'Technical Screen (45 min)', desc: 'A focused conversation about your verification experience. No whiteboard puzzles — just real verification scenarios.', icon: 'ChatBubbleLeftRightIcon' },
  { num: '03', title: 'Technical Assignment', desc: 'A take-home assignment on a small DUT. Typically 4–6 hours. We pay for your time if you complete it.', icon: 'CodeBracketIcon' },
  { num: '04', title: 'Team Interview', desc: 'Meet the team you\'d work with. Cultural fit and collaboration style. Both sides decide if it\'s the right match.', icon: 'UserGroupIcon' },
  { num: '05', title: 'Offer', desc: 'We move quickly. Offer within 48 hours of the final interview. Negotiation is expected and welcome.', icon: 'CheckBadgeIcon' },
];

export default function HiringProcess() {
  return (
    <section className="py-20 bg-background border-t border-border">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">How We Hire</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            The <span className="text-gradient-cyan">Hiring Process</span>
          </h2>
          <p className="text-muted-foreground mt-3 text-sm max-w-xl mx-auto">No mystery. Here&apos;s exactly what happens after you apply.</p>
        </div>
        <div className="space-y-4">
          {steps.map((s, i) => (
            <div key={s.num} className="flex gap-5 group">
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-border group-hover:border-primary/50 transition-all z-10 relative" style={{ background: '#0A1628' }}>
                  <Icon name={s.icon as 'DocumentTextIcon'} size={20} className="text-primary" />
                </div>
                {i < steps.length - 1 && <div className="w-px flex-1 mt-2" style={{ background: 'linear-gradient(to bottom, rgba(0,191,255,0.3), transparent)' }} />}
              </div>
              <div className="flex-1 glass-dark rounded-xl p-5 border border-border group-hover:border-primary/30 transition-all duration-300 mb-4">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-mono text-primary">{s.num}</span>
                  <h3 className="font-bold text-foreground text-sm">{s.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}