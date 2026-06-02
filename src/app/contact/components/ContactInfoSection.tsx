import React from 'react';
import Icon from '@/components/ui/AppIcon';

const info = [
  { icon: 'MapPinIcon', label: 'Location', value: 'Kochi, Kerala, India', sub: 'Available for global remote engagements' },
  { icon: 'EnvelopeIcon', label: 'Email', value: 'contact@sneurals.com', sub: 'Response within 24 hours' },
  { icon: 'ClockIcon', label: 'Business Hours', value: 'Mon–Fri, 9 AM – 6 PM IST', sub: 'Flexible for international clients' },
];

export default function ContactInfoSection() {
  return (
    <section className="py-16 bg-background border-t border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {info.map((i) => (
            <div key={i.label} className="glass-dark rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300 text-center group">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/30" style={{ background: 'rgba(0,191,255,0.08)' }}>
                <Icon name={i.icon as 'MapPinIcon'} size={22} className="text-primary group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground block mb-1">{i.label}</span>
              <p className="font-bold text-foreground text-sm mb-1">{i.value}</p>
              <p className="text-xs text-muted-foreground">{i.sub}</p>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="glass-dark rounded-xl border border-border h-48 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-40" />
            <div className="relative z-10 text-center">
              <Icon name="MapPinIcon" size={32} className="text-primary mx-auto mb-2 animate-pulse" />
              <p className="text-sm font-bold text-foreground">Kochi, Kerala, India</p>
              <p className="text-xs text-muted-foreground font-mono mt-1">Smart Neural Solutions LLP</p>
            </div>
            {/* Decorative circuit lines */}
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 800 200" preserveAspectRatio="none">
              <path d="M0,100 L100,100 L120,80 L200,80 L220,100 L400,100 L420,120 L600,120 L620,100 L800,100" fill="none" stroke="#00BFFF" strokeWidth="1" />
              <circle cx="120" cy="80" r="3" fill="#00BFFF" />
              <circle cx="220" cy="100" r="3" fill="#00BFFF" />
              <circle cx="420" cy="120" r="3" fill="#00BFFF" />
              <circle cx="620" cy="100" r="3" fill="#00BFFF" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}