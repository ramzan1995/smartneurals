import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const navColumns = [
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Training', href: '/training' },
      { label: 'Case Studies', href: '/case-studies' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
];

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: 'https://twitter.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-navy-900 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      {/* Top cyan glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" aria-hidden="true" />
      {/* Ambient glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative container max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── Main content ── */}
        <div className="pt-12 sm:pt-14 pb-8 sm:pb-10 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">

          {/* Brand column — spans 2 cols on lg */}
          <div className="col-span-2 lg:col-span-2 flex flex-col gap-5 sm:gap-6">
            <Link href="/homepage" className="flex items-center gap-3 w-fit group min-h-[44px]">
              <div className="w-11 h-11 rounded-xl overflow-hidden border border-cyan-400/30 group-hover:border-cyan-400/60 transition-all duration-300 glow-cyan shadow-lg shadow-cyan-500/10 flex-shrink-0">
                <AppImage
                  src="/assets/images/SNS_LOGO-03-1777070345592.jpg"
                  alt="Smart Neural Solutions LLP logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-extrabold text-foreground text-sm block leading-tight tracking-tight">Smart Neural Solutions LLP</span>
                <span className="text-xs text-cyan-400/70 font-mono tracking-wider mt-0.5 block">Imagination. Innovation. Technology.</span>
              </div>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-[280px]">
              Pioneering AI-driven semiconductor and embedded systems solutions — from RISC-V IP cores to automotive-grade neural inference engines.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5">
              {socials?.map((s) => (
                <a
                  key={s?.label}
                  href={s?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s?.label}
                  className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/8 transition-all duration-200 hover:shadow-sm hover:shadow-cyan-400/10 min-w-[44px] min-h-[44px]"
                >
                  {s?.icon}
                </a>
              ))}
            </div>

            {/* Location badge */}
            <div className="flex items-center gap-2 mt-auto">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-white/5 border border-border rounded-full px-3 py-1.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3 text-cyan-400/70" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                India · Est. 2021
              </span>
            </div>
          </div>

          {/* Nav columns */}
          {navColumns?.map((col) => (
            <div key={col?.heading} className="flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold text-cyan-400/80 uppercase tracking-[0.15em] pb-1 border-b border-border/50">
                {col?.heading}
              </span>
              <ul className="flex flex-col gap-1">
                {col?.links?.map((l) => (
                  <li key={l?.label}>
                    <Link
                      href={l?.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-all duration-200 hover:translate-x-1 inline-flex items-center gap-1.5 group min-h-[40px] py-1"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-cyan-400/60 transition-all duration-200 overflow-hidden" aria-hidden="true" />
                      {l?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Divider ── */}
        <div className="h-px bg-gradient-to-r from-transparent via-border/80 to-transparent" aria-hidden="true" />

        {/* ── Bottom bar ── */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground font-mono text-center sm:text-left">
            © {new Date()?.getFullYear()} Smart Neural Solutions LLP. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" aria-hidden="true" />
              <span className="text-xs text-muted-foreground font-mono">Systems operational</span>
            </div>
            <span className="hidden sm:block w-px h-3 bg-border" aria-hidden="true" />
            <span className="hidden sm:block text-xs text-muted-foreground/50 font-mono">v2.1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}