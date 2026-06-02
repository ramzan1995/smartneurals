'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { createClient } from '@/lib/supabase/client';

export default function EnrollSection() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', program: '', background: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const programLabels: Record<string, string> = {
    uvm: 'UVM Mastery (12 Weeks)',
    arm: 'ARM System-Level Verification (8 Weeks)',
    riscv: 'RISC-V Verification (10 Weeks)',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error: insertError } = await supabase.from('training_enrollments').insert({
        name: form.name,
        email: form.email,
        phone: form.phone,
        program: form.program,
        background: form.background,
        status: 'pending',
      });
      if (insertError) throw insertError;
      const params = new URLSearchParams({
        type: 'enrollment',
        name: form.name,
        email: form.email,
        program: programLabels[form.program] || form.program,
      });
      router.push(`/confirmation?${params.toString()}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit application. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <section id="enroll" className="py-16 sm:py-20 bg-card border-t border-border">
      <div className="container max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Enrollment</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-foreground">
            Apply for a <span className="text-gradient-cyan">Program</span>
          </h2>
          <p className="text-muted-foreground mt-3 text-sm">We review all applications and respond within 48 hours.</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-dark rounded-xl p-5 sm:p-8 border border-border space-y-4 sm:space-y-5">
          {error && (
            <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-mono" role="alert">{error}</div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="enroll-name">Full Name *</label>
              <input
                id="enroll-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="Arjun Nair"
                autoComplete="name"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="enroll-email">Email *</label>
              <input
                id="enroll-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="arjun@company.com"
                autoComplete="email"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="enroll-phone">Phone</label>
              <input
                id="enroll-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
                placeholder="+91 98765 43210"
                autoComplete="tel"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="enroll-program">Program *</label>
              <select
                id="enroll-program"
                required
                value={form.program}
                onChange={(e) => setForm({ ...form, program: e.target.value })}
                className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              >
                <option value="">Select a program</option>
                <option value="uvm">UVM Mastery (12 Weeks)</option>
                <option value="arm">ARM System-Level Verification (8 Weeks)</option>
                <option value="riscv">RISC-V Verification (10 Weeks)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2" htmlFor="enroll-background">Current Background</label>
            <textarea
              id="enroll-background"
              rows={3}
              value={form.background}
              onChange={(e) => setForm({ ...form, background: e.target.value })}
              className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors resize-none"
              placeholder="Briefly describe your current experience with SystemVerilog / UVM / verification..."
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-colors flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px]"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>Submit Application <Icon name="ArrowRightIcon" size={14} /></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}