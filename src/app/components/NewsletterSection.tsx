'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { supabase } from '@/lib/supabase/client';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: email.trim().toLowerCase(), source: 'Homepage' });

    if (error) {
      if (error.code === '23505') {
        // Unique violation — already subscribed
        setStatus('success');
      } else {
        setErrorMsg(error.message);
        setStatus('error');
      }
    } else {
      setStatus('success');
    }
    setEmail('');
  };

  return (
    <section className="py-16 bg-card border-t border-border">
      <div className="container max-w-4xl mx-auto px-4 text-center">
        <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/30" style={{ background: 'rgba(0,191,255,0.08)' }}>
          <Icon name="EnvelopeIcon" size={22} className="text-primary" />
        </div>
        <h2 className="text-3xl font-extrabold tracking-tighter text-foreground mb-3">
          Stay Updated on <span className="text-gradient-cyan">Verification Insights</span>
        </h2>
        <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto leading-relaxed">
          Technical articles on UVM, RISC-V, and semiconductor verification. No spam — only signal.
        </p>

        {status === 'success' ? (
          <div className="flex items-center justify-center gap-3 text-primary">
            <Icon name="CheckCircleIcon" size={20} variant="solid" />
            <span className="font-semibold">You&apos;re subscribed. Watch your inbox.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@company.com"
              className="flex-1 px-4 py-3 rounded-sm border border-border bg-input text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:border-primary font-mono transition-colors"
              required
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 bg-primary text-primary-foreground font-bold text-sm tracking-wider uppercase rounded-sm hover:bg-accent transition-colors flex items-center gap-2 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <Icon name="ArrowPathIcon" size={14} className="animate-spin" /> Subscribing…
                </>
              ) : (
                <>Subscribe <Icon name="ArrowRightIcon" size={14} /></>
              )}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="mt-3 text-xs text-red-400 font-mono">{errorMsg || 'Something went wrong. Please try again.'}</p>
        )}
      </div>
    </section>
  );
}