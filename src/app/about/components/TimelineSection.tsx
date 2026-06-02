import React from 'react';
import Icon from '@/components/ui/AppIcon';

const milestones = [
  { year: '2021', title: 'Founded in Kochi', desc: 'Smart Neural Solutions LLP established with a focus on semiconductor verification services for Indian startups.', icon: 'BuildingOfficeIcon' },
  { year: '2022', title: 'RISC-V Lab & First Projects', desc: 'Established India\'s dedicated RISC-V verification and compliance lab; completed first ASIL-B automotive SoC verification projects.', icon: 'CommandLineIcon' },
  { year: '2023', title: 'Training Program Starts', desc: 'Launched advanced UVM mastery training with the first batch of 20 engineers, 18 placed globally.', icon: 'AcademicCapIcon' },
  { year: '2024', title: '10+ Projects Delivered', desc: 'Crossed the 10 verification project milestone. Expanded to serve clients in the US, UK, and Europe.', icon: 'TrophyIcon' },
];

export default function TimelineSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Our Journey</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            Built <span className="text-gradient-cyan">Year by Year</span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 group">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center border border-border group-hover:border-primary/50 transition-all duration-300 z-10 relative" style={{ background: 'rgba(10,22,40,1)' }}>
                    <Icon name={m.icon as 'BuildingOfficeIcon'} size={22} className="text-primary" />
                  </div>
                </div>
                <div className="flex-1 glass-dark rounded-xl p-5 border border-border group-hover:border-primary/30 transition-all duration-300 mb-2">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-primary font-bold">{m.year}</span>
                    <h3 className="font-bold text-foreground">{m.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}