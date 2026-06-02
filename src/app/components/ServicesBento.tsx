'use client';
import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const services = [
  {
    id: 'vaas',
    tag: '01 / VaaS',
    title: 'Verification-as-a-Service',
    subtitle: 'Semiconductor Industry',
    desc: 'Specialized verification partner for AI accelerator startups, Automotive SoCs (ISO 26262), RISC-V startups, and Chiplet-based designs.',
    features: ['SystemVerilog/UVM Testbench', 'Assertion-Based Verification', 'Coverage Closure', 'FPGA Prototyping'],
    icon: 'CpuChipIcon',
    accent: '#00BFFF',
    href: '/services',
  },
  {
    id: 'riscv',
    tag: '02 / RISC-V',
    title: 'RISC-V Verification & Compliance Lab',
    subtitle: 'ISA Compliance',
    desc: 'End-to-end RISC-V verification from ISA compliance to custom extension validation and security testing.',
    features: ['ISA Compliance Verification', 'Privileged Spec Testing', 'Custom CPU Extensions', 'Side-Channel Testing'],
    icon: 'CommandLineIcon',
    accent: '#4169E1',
    href: '/services',
  },
  {
    id: 'training',
    tag: '03 / Training',
    title: 'Advanced Verification Training',
    subtitle: 'UVM & ARM Mastery',
    desc: 'Real project-based learning with placement into global semiconductor startups.',
    features: ['UVM Mastery (not basics)', 'ARM System-Level Verification', 'Real Project Learning', 'Global Placement'],
    icon: 'AcademicCapIcon',
    accent: '#00E5FF',
    href: '/training',
  },
];

export default function ServicesBento() {
  return (
    <section className="py-16 sm:py-20 bg-background relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-10 sm:mb-12 text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">What We Do</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground">
            Three Pillars of <span className="text-gradient-cyan">Expertise</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            From testbench creation to RISC-V compliance to advanced training — we cover the full verification lifecycle.
          </p>
        </div>

        {/* Bento Grid — no fixed height to prevent CLS; auto rows on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          {/* VaaS Main — col-span-2 */}
          <div className="md:col-span-2 glass-dark rounded-xl p-6 sm:p-8 relative overflow-hidden group hover:border-primary/50 transition-all duration-500 border border-border flex flex-col justify-between min-h-[280px]">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.08) 0%, transparent 70%)' }} aria-hidden="true" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-primary uppercase tracking-widest">{services?.[0]?.tag}</span>
                <Icon name="CpuChipIcon" size={28} className="text-primary opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">{services?.[0]?.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{services?.[0]?.desc}</p>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {services?.[0]?.features?.map((f) => (
                  <span key={f} className="text-xs px-3 py-1 rounded-full border border-primary/30 text-primary font-mono">{f}</span>
                ))}
              </div>
              <Link href={services?.[0]?.href} className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider hover:gap-3 transition-all min-h-[44px] py-2">
                Learn More <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>

          {/* RISC-V Main — col-span-1, tall on md+ */}
          <div className="md:col-span-1 md:row-span-2 glass-dark rounded-xl p-5 sm:p-6 relative overflow-hidden group hover:border-secondary/50 transition-all duration-500 border border-border flex flex-col justify-between min-h-[260px]" style={{ borderColor: 'rgba(65,105,225,0.2)' }}>
            <div className="absolute bottom-0 left-0 w-full h-32 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(65,105,225,0.1), transparent)' }} aria-hidden="true" />
            <div>
              <span className="text-xs font-mono uppercase tracking-widest block mb-4" style={{ color: '#4169E1' }}>{services?.[1]?.tag}</span>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: 'rgba(65,105,225,0.15)' }}>
                <Icon name="CommandLineIcon" size={24} className="text-secondary" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">{services?.[1]?.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{services?.[1]?.desc}</p>
            </div>
            <div className="space-y-2">
              {services?.[1]?.features?.map((f) => (
                <div key={f} className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                  <span className="w-1 h-1 rounded-full bg-secondary flex-shrink-0" aria-hidden="true" />
                  {f}
                </div>
              ))}
              <Link href={services?.[1]?.href} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:gap-3 transition-all min-h-[44px] py-2" style={{ color: '#4169E1' }}>
                Explore Lab <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>

          {/* Training Main — col-span-1, tall on md+ */}
          <div className="md:col-span-1 md:row-span-2 rounded-xl p-5 sm:p-6 relative overflow-hidden group border border-accent/20 flex flex-col justify-between min-h-[260px]" style={{ background: 'linear-gradient(135deg, #0A1E3D 0%, #0F2840 50%, #0A1628 100%)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 70% 30%, rgba(0,229,255,0.08) 0%, transparent 60%)' }} aria-hidden="true" />
            <div className="relative z-10">
              <span className="text-xs font-mono uppercase tracking-widest text-accent block mb-4">{services?.[2]?.tag}</span>
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 border border-accent/30" style={{ background: 'rgba(0,229,255,0.1)' }}>
                <Icon name="AcademicCapIcon" size={24} className="text-accent" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3">{services?.[2]?.title}</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(232,244,255,0.7)' }}>{services?.[2]?.desc}</p>
            </div>
            <div className="relative z-10">
              <div className="space-y-2 mb-4">
                {services?.[2]?.features?.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs font-mono" style={{ color: 'rgba(232,244,255,0.6)' }}>
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {f}
                  </div>
                ))}
              </div>
              <Link href={services?.[2]?.href} className="inline-flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider hover:gap-3 transition-all min-h-[44px] py-2">
                View Programs <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>

          {/* VaaS Features card */}
          <div className="md:col-span-1 glass-dark rounded-xl p-5 sm:p-6 border border-border hover:border-primary/30 transition-all duration-300 flex flex-col justify-between min-h-[200px]">
            <div>
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-3">Key Targets</span>
              <div className="space-y-2">
                {['AI Accelerator Startups', 'Automotive SoCs (ISO 26262)', 'RISC-V Startups', 'Chiplet Designs']?.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Icon name="CheckCircleIcon" size={14} className="text-primary flex-shrink-0" variant="solid" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <Link href="/contact" className="mt-4 text-xs font-mono text-primary uppercase tracking-wider hover:underline inline-flex items-center min-h-[44px] py-2">
              Get a Quote →
            </Link>
          </div>

          {/* RISC-V Features card */}
          <div className="md:col-span-1 glass-dark rounded-xl p-5 sm:p-6 border border-border hover:border-secondary/30 transition-all duration-300 flex flex-col justify-between min-h-[200px]">
            <div>
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-3">Market Context</span>
              <div className="space-y-3">
                <div className="text-center p-3 rounded-lg" style={{ background: 'rgba(65,105,225,0.1)' }}>
                  <span className="text-2xl font-extrabold text-secondary block">62.4B</span>
                  <span className="text-xs text-muted-foreground font-mono">RISC-V Cores Forecast by 2025 (Semico Research)</span>
                </div>
                <div className="text-center p-3 rounded-lg" style={{ background: 'rgba(65,105,225,0.08)' }}>
                  <span className="text-2xl font-extrabold text-secondary block">1B+</span>
                  <span className="text-xs text-muted-foreground font-mono">NVIDIA RISC-V Cores Shipped (2024)</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}