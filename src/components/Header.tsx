'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const serviceLinks = [
  { label: 'Verification-as-a-Service', href: '/services', desc: 'AI/Automotive/RISC-V SoC verification' },
  { label: 'RISC-V Verification & Compliance Lab', href: '/services', desc: 'ISA compliance & custom CPU validation' },
  { label: 'Training Programs', href: '/training', desc: 'UVM Mastery & ARM system verification' },
];

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', dropdown: serviceLinks },
  { label: 'Training', href: '/training' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
];

export default function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-border' : ''}`}
        style={{ background: scrolled ? 'rgba(10,22,40,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none' }}
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-3 flex-shrink-0 min-h-[44px]">
            <div className="w-9 h-9 rounded-lg overflow-hidden border border-primary/30 flex-shrink-0">
              <AppImage
                src="/assets/images/SNS_LOGO-03-1777070345592.jpg"
                alt="Smart Neural Solutions LLP logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-extrabold text-foreground text-sm tracking-tight leading-tight block">Smart Neural Solutions</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks?.map((link) =>
              link?.dropdown ? (
                <div
                  key={link?.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-sm min-h-[44px] ${pathname === link?.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    aria-label={`${link?.label} — expand submenu`}
                  >
                    {link?.label}
                    <Icon name="ChevronDownIcon" size={14} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 mt-1 w-80 glass-dark border border-border rounded-xl overflow-hidden shadow-2xl" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                      {link?.dropdown?.map((d) => (
                        <Link
                          key={d?.label}
                          href={d?.href}
                          className="flex flex-col p-4 hover:bg-primary/5 transition-colors border-b border-border last:border-0 min-h-[60px] justify-center"
                          onClick={() => setServicesOpen(false)}
                        >
                          <span className="text-sm font-semibold text-foreground">{d?.label}</span>
                          <span className="text-xs text-muted-foreground font-mono mt-0.5">{d?.desc}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link?.label}
                  href={link?.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-sm min-h-[44px] flex items-center ${pathname === link?.href ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {link?.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="hidden md:flex items-center gap-2 px-5 py-2 bg-primary text-primary-foreground text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-accent transition-colors min-h-[44px]"
            >
              Get Started
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Icon name="Bars3Icon" size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[100] flex flex-col"
          style={{ background: 'rgba(10,22,40,0.98)', backdropFilter: 'blur(20px)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-border flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-primary/30 flex-shrink-0">
                <AppImage src="/assets/images/SNS_LOGO-03-1777070345592.jpg" alt="Smart Neural Solutions logo" width={36} height={36} className="w-full h-full object-cover" />
              </div>
              <span className="font-extrabold text-foreground text-sm">Smart Neural Solutions</span>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-muted-foreground hover:text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close navigation menu"
            >
              <Icon name="XMarkIcon" size={24} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-1" aria-label="Mobile navigation">
            {navLinks?.map((link) => (
              <div key={link?.label}>
                <Link
                  href={link?.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center px-4 py-4 text-lg font-semibold rounded-xl transition-colors min-h-[56px] ${pathname === link?.href ? 'text-primary bg-primary/10' : 'text-foreground hover:bg-muted'}`}
                >
                  {link?.label}
                </Link>
                {link?.dropdown && (
                  <div className="pl-4 mt-1 space-y-1">
                    {link?.dropdown?.map((d) => (
                      <Link
                        key={d?.label}
                        href={d?.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center px-4 py-3 text-sm text-muted-foreground hover:text-primary transition-colors rounded-lg min-h-[48px]"
                      >
                        {d?.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="px-4 sm:px-6 pb-8 flex-shrink-0">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full text-center py-4 bg-primary text-primary-foreground font-bold tracking-widest uppercase rounded-sm text-sm min-h-[56px]"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </>
  );
}