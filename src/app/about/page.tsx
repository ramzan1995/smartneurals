import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from '@/app/about/components/AboutHero';
import MissionSection from '@/app/about/components/MissionSection';
import TeamSection from '@/app/about/components/TeamSection';
import TechStackSection from '@/app/about/components/TechStackSection';
import TimelineSection from '@/app/about/components/TimelineSection';

export default function AboutPage() {
  return (
    <main id="main-content" className="bg-background overflow-x-hidden">
      <Header />
      <AboutHero />
      <MissionSection />
      <TechStackSection />
      <TeamSection />
      <TimelineSection />
      <Footer />
    </main>
  );
}