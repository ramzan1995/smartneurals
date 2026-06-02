import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
{
  name: 'Vikram Iyer',
  role: 'Design Verification Engineer',
  company: 'AI Chip Startup, San Jose',
  quote: 'The UVM Mastery program is the real deal. I had done multiple online courses before but nothing prepared me for industry work like this. The project on the actual DUT was invaluable.',
  img: "https://img.rocket.new/generatedImages/rocket_gen_img_1b686b60e-1763292151580.png",
  imgAlt: 'Professional headshot of Indian male engineer in his late 20s with short hair, professional attire',
  batch: 'Batch 3 — UVM Mastery'
},
{
  name: 'Sneha Pillai',
  role: 'Verification Engineer',
  company: 'Automotive SoC Firm, Munich',
  quote: 'Deepa\'s teaching style is exceptional. The ARM verification program got me my first international role. The ISO 26262 content was exactly what my employer needed.',
  img: "https://img.rocket.new/generatedImages/rocket_gen_img_1066e8c71-1763301274987.png",
  imgAlt: 'Professional headshot of Indian female engineer in her mid-20s, smiling confidently, professional background',
  batch: 'Batch 2 — ARM Verification'
},
{
  name: 'Arun Chandrasekhar',
  role: 'RISC-V Verification Engineer',
  company: 'RISC-V Startup, Bangalore',
  quote: 'SNS placed me within 6 weeks of completing the RISC-V program. The side-channel security module was something no other course even mentions. Highly specialized and worth every rupee.',
  img: "https://img.rocket.new/generatedImages/rocket_gen_img_15a0ea664-1763296536479.png",
  imgAlt: 'Professional headshot of South Indian male engineer in his early 30s, confident expression, casual professional',
  batch: 'Batch 1 — RISC-V Verification'
}];


export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-background border-t border-border overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Student Outcomes</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            From Training to <span className="text-gradient-cyan">Industry</span>
          </h2>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x snap-mandatory">
          {testimonials?.map((t) =>
          <div key={t?.name} className="min-w-[320px] md:min-w-[420px] glass-dark rounded-xl p-8 border border-border snap-center hover:border-primary/40 transition-all duration-300 flex-shrink-0 flex flex-col justify-between">
              <div>
                <div className="text-primary mb-4 opacity-60">
                  <Icon name="ChatBubbleBottomCenterTextIcon" size={24} />
                </div>
                <p className="text-foreground/80 font-light italic leading-relaxed text-base mb-6">&ldquo;{t?.quote}&rdquo;</p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/30 flex-shrink-0">
                    <AppImage src={t?.img} alt={t?.imgAlt} width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">{t?.name}</p>
                    <p className="text-xs text-muted-foreground font-mono">{t?.role}</p>
                    <p className="text-xs text-primary font-mono">{t?.company}</p>
                  </div>
                </div>
                <span className="text-xs px-3 py-1 rounded-full border border-primary/30 text-primary font-mono">{t?.batch}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}