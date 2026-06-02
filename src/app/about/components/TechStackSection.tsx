import React from 'react';

const techs = [
  { cat: 'Verification Languages', items: ['SystemVerilog (IEEE 1800)', 'UVM (IEEE 1800.2-2020)', 'Verilog (IEEE 1364)', 'VHDL (IEEE 1076)'] },
  { cat: 'Methodologies', items: ['UVM (IEEE 1800.2)', 'Assertion-Based Verification', 'Formal Verification', 'Coverage-Driven Verification'] },
  { cat: 'Tools & EDA', items: ['Synopsys VCS', 'Cadence Xcelium', 'Siemens EDA Questa', 'FPGA Prototyping'] },
  { cat: 'Domains', items: ['AI Accelerators', 'Automotive SoCs', 'RISC-V CPUs', 'Chiplet Designs'] },
  { cat: 'Standards', items: ['ISO 26262 (Automotive)', 'RISC-V ISA', 'UCIe 1.1', 'AMBA AXI/AHB/APB'] },
  { cat: 'Post-Silicon', items: ['FPGA Emulation', 'Bring-up Support', 'Silicon Debug', 'Validation Planning'] },
];

export default function TechStackSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Technical Expertise</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            Our <span className="text-gradient-cyan">Technology Stack</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {techs?.map((t) => (
            <div key={t?.cat} className="glass-dark rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300">
              <h3 className="text-xs font-mono uppercase tracking-widest text-primary mb-4">{t?.cat}</h3>
              <div className="flex flex-wrap gap-2">
                {t?.items?.map((item) => (
                  <span key={item} className="text-sm px-3 py-1.5 rounded-lg border border-border text-foreground/80 font-mono hover:border-primary/40 hover:text-primary transition-colors cursor-default">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}