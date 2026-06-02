import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactHero from '@/app/contact/components/ContactHero';
import ContactFormSection from '@/app/contact/components/ContactFormSection';
import ContactInfoSection from '@/app/contact/components/ContactInfoSection';
import ContactFAQ from '@/app/contact/components/ContactFAQ';

export default function ContactPage() {
  return (
    <main id="main-content" className="bg-background overflow-x-hidden">
      <Header />
      <ContactHero />
      <ContactFormSection />
      <ContactInfoSection />
      <ContactFAQ />
      <Footer />
    </main>
  );
}