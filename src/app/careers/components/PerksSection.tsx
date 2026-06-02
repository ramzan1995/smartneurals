import React from 'react';
import Icon from '@/components/ui/AppIcon';

const perks = [
  { icon: 'ComputerDesktopIcon', title: 'Top-Tier Hardware', desc: 'High-end workstation + dual monitors. EDA tool licenses for your domain.' },
  { icon: 'BookOpenIcon', title: 'Learning Budget', desc: '₹50,000/year for conferences, courses, and certifications.' },
  { icon: 'HomeIcon', title: 'Remote-Friendly', desc: 'Most roles are hybrid or fully remote. Results matter, not hours.' },
  { icon: 'HeartIcon', title: 'Health Coverage', desc: 'Comprehensive health insurance for you and family.' },
  { icon: 'ClockIcon', title: 'Flexible Hours', desc: 'Core hours overlap with clients. Rest of the day is yours to manage.' },
  { icon: 'TrophyIcon', title: 'Performance Bonuses', desc: 'Quarterly bonuses tied to project outcomes and client satisfaction.' },
];

export default function PerksSection() {
  return (
    <section className="py-20 bg-card border-t border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Benefits</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            What You <span className="text-gradient-cyan">Get</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {perks.map((p) => (
            <div key={p.title} className="glass-dark rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300 group flex gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border border-primary/30" style={{ background: 'rgba(0,191,255,0.08)' }}>
                <Icon name={p.icon as 'ComputerDesktopIcon'} size={18} className="text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm mb-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}