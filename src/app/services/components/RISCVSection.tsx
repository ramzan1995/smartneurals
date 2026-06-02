import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const labServices = [
  { title: 'ISA Compliance Verification', desc: 'Full RISC-V ISA compliance testing against the official riscv-arch-test suite. Covers RV32I/RV64I base ISA and ratified standard extensions: M (Multiply), A (Atomic), F/D (Float), C (Compressed), V (Vector).', icon: 'CheckBadgeIcon' },
  { title: 'Privileged Spec Testing', desc: 'Machine mode (M), supervisor mode (S), and user mode (U) privilege level testing per the RISC-V Privileged Architecture specification. Interrupt handling, exception processing, and CSR validation.', icon: 'LockClosedIcon' },
  { title: 'Custom CPU Extensions Validation', desc: 'Validation of non-standard ISA extensions against the base ISA. Corner case analysis for pipeline interactions with custom instructions and RISC-V custom opcode space.', icon: 'WrenchScrewdriverIcon' },
  { title: 'Security & Side-Channel Testing', desc: 'Spectre/Meltdown-class vulnerability analysis (as disclosed by Kocher et al., 2018), timing side-channel assessment, and security property verification for RISC-V processors.', icon: 'ShieldExclamationIcon' },
];

const stats = [
  { val: '62.4B', label: 'RISC-V cores forecast by 2025 (Semico Research)' },
  { val: '1B+', label: 'NVIDIA RISC-V cores shipped in 2024' },
  { val: '10,000+', label: 'RISC-V ISA compliance test cases' },
];

export default function RISCVSection() {
  return (
    <section id="riscv" className="py-20 bg-background border-t border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest mb-3 block" style={{ color: '#4169E1' }}>Service 02</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            RISC-V Verification &<br /><span style={{ background: 'linear-gradient(135deg, #4169E1, #00BFFF)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>Compliance Lab</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            The RISC-V ecosystem is exploding. Verifying custom RISC-V processors requires deep expertise in pipeline interactions, corner cases, and custom extensions — exactly what we specialize in.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="glass-dark rounded-xl p-5 text-center border border-border">
              <span className="text-2xl font-extrabold block" style={{ background: 'linear-gradient(135deg, #4169E1, #00BFFF)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{s.val}</span>
              <span className="text-xs text-muted-foreground font-mono mt-1 block leading-tight">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {labServices.map((s) => (
            <div key={s.title} className="glass-dark rounded-xl p-6 border hover:border-secondary/40 transition-all duration-300 group flex gap-4" style={{ borderColor: 'rgba(65,105,225,0.2)' }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(65,105,225,0.1)', border: '1px solid rgba(65,105,225,0.3)' }}>
                <Icon name={s.icon as 'CheckBadgeIcon'} size={18} className="text-secondary group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 font-bold text-sm tracking-wider uppercase rounded-sm hover:shadow-lg transition-all" style={{ background: 'linear-gradient(135deg, #4169E1, #00BFFF)', color: '#0A1628' }}>
            Discuss Your RISC-V Project <Icon name="ArrowRightIcon" size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}