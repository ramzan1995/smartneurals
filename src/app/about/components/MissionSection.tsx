import React from 'react';
import Icon from '@/components/ui/AppIcon';

const pillars = [
  {
    icon: 'CpuChipIcon',
    title: 'Semiconductor Verification',
    desc: 'We partner with AI accelerator startups, automotive SoC companies, and RISC-V chip designers to provide expert verification services that close coverage and ship clean silicon.',
    accent: '#00BFFF',
  },
  {
    icon: 'BeakerIcon',
    title: 'RISC-V Compliance Lab',
    desc: 'India\'s dedicated RISC-V Verification & Compliance Lab — helping chip designers achieve RISC-V International compliance and accelerate time-to-market.',
    accent: '#4169E1',
  },
  {
    icon: 'AcademicCapIcon',
    title: 'Verification Education',
    desc: 'We train the next generation of design verification engineers with real project experience, not just theory — placing them in global semiconductor startups.',
    accent: '#00E5FF',
  },
];

export default function MissionSection() {
  return (
    <section className="py-20 bg-card border-y border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Our Mission</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            Three Dimensions of <span className="text-gradient-cyan">Impact</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="glass-dark rounded-xl p-8 border border-border hover:border-primary/30 transition-all duration-300 group flex flex-col">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 border" style={{ background: `${p.accent}10`, borderColor: `${p.accent}30` }}>
                <Icon name={p.icon as 'CpuChipIcon'} size={28} style={{ color: p.accent }} className="group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}