import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrainingHero from '@/app/training/components/TrainingHero';
import CoursesSection from '@/app/training/components/CoursesSection';
import CurriculumSection from '@/app/training/components/CurriculumSection';
import PlacementSection from '@/app/training/components/PlacementSection';
import TestimonialsSection from '@/app/training/components/TestimonialsSection';
import EnrollSection from '@/app/training/components/EnrollSection';

export default function TrainingPage() {
  return (
    <main id="main-content" className="bg-background overflow-x-hidden">
      <Header />
      <TrainingHero />
      <CoursesSection />
      <CurriculumSection />
      <PlacementSection />
      <TestimonialsSection />
      <EnrollSection />
      <Footer />
    </main>
  );
}