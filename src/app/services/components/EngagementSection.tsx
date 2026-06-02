import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const models = [
  {
    name: 'Project-Based',
    desc: 'Fixed-scope verification projects with defined deliverables. Ideal for new DUT verification or specific feature verification.',
    features: ['Defined scope & timeline', 'Fixed deliverables', 'Milestone-based billing'],
    icon: 'ClipboardDocumentListIcon',
    recommended: false,
  },
  {
    name: 'Embedded Team',
    desc: 'Our engineers work as part of your team, integrated into your Jira/GitHub workflow. The most effective model for ongoing projects.',
    features: ['Full team integration', 'Flexible scope', 'Ongoing partnership'],
    icon: 'UserGroupIcon',
    recommended: true,
  },
  {
    name: 'Consulting',
    desc: 'Expert guidance on verification strategy, testbench architecture, or coverage methodology. Perfect for teams that need direction, not execution.',
    features: ['Architecture review', 'Methodology guidance', 'Training & mentoring'],
    icon: 'ChatBubbleLeftRightIcon',
    recommended: false,
  },
];

export default function EngagementSection() {
  return (
    <section className="py-20 bg-card border-t border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">How We Work</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            Engagement <span className="text-gradient-cyan">Models</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {models.map((m) => (
            <div key={m.name} className={`rounded-xl p-6 border transition-all duration-300 flex flex-col relative overflow-hidden ${m.recommended ? 'border-primary/50 glow-cyan' : 'glass-dark border-border hover:border-primary/30'}`}
              style={m.recommended ? { background: 'linear-gradient(135deg, #0F2040, #0A1E3A)' } : {}}>
              {m.recommended && (
                <div className="absolute top-4 right-4 text-xs font-mono px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-bold">Recommended</div>
              )}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border border-primary/30" style={{ background: 'rgba(0,191,255,0.1)' }}>
                <Icon name={m.icon as 'ClipboardDocumentListIcon'} size={22} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{m.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{m.desc}</p>
              <ul className="space-y-2">
                {m.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                    <Icon name="CheckCircleIcon" size={12} className="text-primary flex-shrink-0" variant="solid" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors hover:shadow-[0_0_30px_rgba(0,191,255,0.4)]">
            Start the Conversation <Icon name="ArrowRightIcon" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}