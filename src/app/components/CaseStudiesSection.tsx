'use client';
import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const cases = [
{
  slug: 'ai-accelerator-verification',
  title: 'AI Accelerator Verification',
  client: 'Stealth AI Startup',
  category: 'VaaS',
  outcome: '98.7% functional coverage achieved in 12 weeks',
  tags: ['UVM', 'SystemVerilog', 'Coverage Closure'],
  img: "https://images.unsplash.com/photo-1660479504495-dde182618c25",
  imgAlt: 'Circuit board with blue LED lights on dark background, close-up of semiconductor components',
  color: '#00BFFF'
},
{
  slug: 'automotive-soc-asil-b',
  title: 'Automotive SoC — ASIL-B',
  client: 'Tier-1 Automotive Partner',
  category: 'ISO 26262',
  outcome: 'Full ISO 26262 ASIL-B sign-off, 0 DV escapes',
  tags: ['ISO 26262', 'Assertion-Based', 'FPGA Proto'],
  img: "https://images.unsplash.com/photo-1662800230995-7569c72fd24d",
  imgAlt: 'Modern automotive dashboard with blue digital display, dark cockpit interior with illuminated controls',
  color: '#4169E1'
},
{
  slug: 'riscv-cpu-compliance',
  title: 'Custom RISC-V CPU Compliance',
  client: 'RISC-V Startup, Bangalore',
  category: 'RISC-V Lab',
  outcome: 'Full ISA compliance + 3 custom extensions validated',
  tags: ['RISC-V ISA', 'Privileged Spec', 'Custom Extensions'],
  img: "https://img.rocket.new/generatedImages/rocket_gen_img_1f5760768-1769457139868.png",
  imgAlt: 'Abstract digital circuit pattern with glowing blue nodes on dark background representing processor architecture',
  color: '#00E5FF'
},
{
  slug: 'chiplet-interface-verification',
  title: 'Chiplet Interface Verification',
  client: 'Fabless Design House',
  category: 'VaaS',
  outcome: 'UCIe protocol verification, 4-chiplet system validated',
  tags: ['Chiplet', 'UCIe', 'Multi-Die'],
  img: "https://img.rocket.new/generatedImages/rocket_gen_img_10f78de69-1772462070548.png",
  imgAlt: 'Macro photograph of semiconductor chip with metallic interconnects on dark substrate, blue tinted lighting',
  color: '#00BFFF'
}];


export default function CaseStudiesSection() {
  return (
    <section id="case-studies" className="py-12 md:py-20 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary mb-2 sm:mb-3 block">Case Studies</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-foreground">
              Projects That <span className="text-gradient-cyan">Shipped</span>
            </h2>
          </div>
          <Link href="/case-studies" className="text-xs font-mono text-primary uppercase tracking-wider hover:underline flex items-center gap-2 flex-shrink-0">
            View All Case Studies <Icon name="ArrowRightIcon" size={14} />
          </Link>
        </div>

        {/* Mobile: vertical stack, Tablet: 2-col grid, Desktop: horizontal scroll */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:hidden">
          {cases?.map((c) =>
          <Link
            key={c?.title}
            href={`/case-studies/${c?.slug}`}
            className="glass-dark rounded-xl border border-border group hover:border-primary/40 transition-all duration-500 overflow-hidden flex flex-col"
            aria-label={`Read case study: ${c?.title}`}>

              <div className="relative h-44 sm:h-48 overflow-hidden">
                <AppImage
                src={c?.img}
                alt={c?.imgAlt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px" />

                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0.4) 60%, transparent 100%)' }} />
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 text-xs font-mono px-2 sm:px-3 py-1 rounded-full border" style={{ color: c?.color, borderColor: `${c?.color}40`, background: `${c?.color}15` }}>
                  {c?.category}
                </span>
              </div>
              <div className="p-4 sm:p-5 flex flex-col flex-1">
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">{c?.title}</h3>
                <p className="text-xs text-muted-foreground font-mono mb-3">{c?.client}</p>
                <div className="flex items-start gap-2 mb-4 p-3 rounded-lg" style={{ background: `${c?.color}10`, border: `1px solid ${c?.color}20` }}>
                  <Icon name="CheckCircleIcon" size={14} style={{ color: c?.color }} className="flex-shrink-0 mt-0.5" variant="solid" />
                  <span className="text-xs text-foreground/80 font-mono leading-relaxed">{c?.outcome}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {c?.tags?.map((t) =>
                <span key={t} className="text-xs px-2 py-1 rounded font-mono border border-border text-muted-foreground">{t}</span>
                )}
                </div>
                <span className="mt-auto text-xs font-mono text-primary uppercase tracking-wider flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-300 py-1">
                  Read Case Study <Icon name="ArrowRightIcon" size={12} />
                </span>
              </div>
            </Link>
          )}
        </div>

        {/* Desktop: horizontal scroll carousel */}
        <div
          className="hidden lg:flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory -mx-6 px-6"
          tabIndex={0}
          role="region"
          aria-label="Case studies carousel — scroll horizontally to view all"
        >
          {cases?.map((c) =>
          <Link
            key={c?.title}
            href={`/case-studies/${c?.slug}`}
            className="min-w-[380px] glass-dark rounded-xl border border-border snap-center group hover:border-primary/40 transition-all duration-500 overflow-hidden flex-shrink-0 flex flex-col"
            aria-label={`Read case study: ${c?.title}`}>

              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={c?.img}
                alt={c?.imgAlt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                sizes="380px" />

                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.9) 0%, rgba(10,22,40,0.4) 60%, transparent 100%)' }} />
                <span className="absolute top-4 left-4 text-xs font-mono px-3 py-1 rounded-full border" style={{ color: c?.color, borderColor: `${c?.color}40`, background: `${c?.color}15` }}>
                  {c?.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">{c?.title}</h3>
                <p className="text-xs text-muted-foreground font-mono mb-3">{c?.client}</p>
                <div className="flex items-start gap-2 mb-4 p-3 rounded-lg" style={{ background: `${c?.color}10`, border: `1px solid ${c?.color}20` }}>
                  <Icon name="CheckCircleIcon" size={14} style={{ color: c?.color }} className="flex-shrink-0 mt-0.5" variant="solid" />
                  <span className="text-xs text-foreground/80 font-mono leading-relaxed">{c?.outcome}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {c?.tags?.map((t) =>
                <span key={t} className="text-xs px-2 py-0.5 rounded font-mono border border-border text-muted-foreground">{t}</span>
                )}
                </div>
                <span className="mt-auto text-xs font-mono text-primary uppercase tracking-wider flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-300">
                  Read Case Study <Icon name="ArrowRightIcon" size={12} />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>);

}