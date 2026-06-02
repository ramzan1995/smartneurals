import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const features = [
  { title: 'SystemVerilog/UVM Testbench Creation', desc: 'Reusable, scalable UVM testbenches (IEEE 1800.2-2020) built from scratch or extended from existing environments. Full agent, scoreboard, and reference model implementation per UVM methodology.', icon: 'CodeBracketIcon' },
  { title: 'Assertion-Based Verification (ABV)', desc: 'SVA assertions (IEEE 1800 SystemVerilog) for protocol compliance, functional correctness, and safety properties. Tightly integrated with simulation and formal verification tools.', icon: 'ShieldCheckIcon' },
  { title: 'Coverage Closure', desc: 'Systematic functional, code, and assertion coverage closure. We drive to 100% of the defined coverage model — not just 90%. Coverage metrics tracked per IEEE 1800 coverage constructs.', icon: 'ChartBarIcon' },
  { title: 'Emulation/FPGA Prototyping', desc: 'Accelerated verification on FPGA platforms (Xilinx/AMD, Intel/Altera). Critical for AI/ML accelerators and large SoCs where RTL simulation throughput is insufficient.', icon: 'CpuChipIcon' },
  { title: 'Post-Silicon Validation Planning', desc: 'Bridge the gap between pre-silicon verification and post-silicon bring-up. We plan and support the validation phase including silicon debug and lab correlation.', icon: 'DocumentMagnifyingGlassIcon' },
];

const targets = [
  { label: 'AI Accelerator Startups', icon: 'SparklesIcon', color: '#00BFFF' },
  { label: 'Automotive SoCs (ISO 26262)', icon: 'ShieldCheckIcon', color: '#4169E1' },
  { label: 'RISC-V Startups', icon: 'CommandLineIcon', color: '#00E5FF' },
  { label: 'Chiplet-Based Designs', icon: 'CubeTransparentIcon', color: '#00BFFF' },
];

export default function VaaSSection() {
  return (
    <section id="vaas" className="py-20 bg-card border-t border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-2/5 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-primary block">Service 01</span>
            <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
              Verification-as-a-<span className="text-gradient-cyan">Service</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We act as your embedded verification team. No hiring headache, no ramp-up time — just deep expertise
              applied to your DUT from day one. Perfect for startups that need to move fast without sacrificing quality.
            </p>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Who We Serve</p>
              {targets.map((t) => (
                <div key={t.label} className="flex items-center gap-3 glass-dark rounded-lg p-3 border border-border">
                  <Icon name={t.icon as 'SparklesIcon'} size={18} style={{ color: t.color }} />
                  <span className="text-sm font-medium text-foreground">{t.label}</span>
                </div>
              ))}
            </div>

            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-bold text-sm tracking-wider uppercase rounded-sm hover:bg-accent transition-colors">
              Start a Project <Icon name="ArrowRightIcon" size={14} />
            </Link>
          </div>

          <div className="lg:w-3/5 space-y-4">
            {features.map((f) => (
              <div key={f.title} className="glass-dark rounded-xl p-5 border border-border hover:border-primary/30 transition-all duration-300 group flex gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border border-primary/30" style={{ background: 'rgba(0,191,255,0.08)' }}>
                  <Icon name={f.icon as 'CodeBracketIcon'} size={18} className="text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">{f.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}