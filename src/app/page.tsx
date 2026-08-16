import React from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { WhatIBuildSection } from '@/components/WhatIBuildSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { EngineeringToolkit } from '@/components/EngineeringToolkit';
import { ExperienceSection } from '@/components/ExperienceSection';
import { AchievementsSection } from '@/components/AchievementsSection';
import { CurrentlyBuilding } from '@/components/CurrentlyBuilding';
import { EngineeringJourney } from '@/components/EngineeringJourney';
import { EducationSection } from '@/components/EducationSection';
import { GithubSection } from '@/components/GithubSection';
import { ResumeCTA } from '@/components/ResumeCTA';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-editorial-bg text-charcoal flex flex-col font-sans">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <WhatIBuildSection />
        <SelectedWorkSection />
        <EngineeringToolkit />
        <ExperienceSection />
        <AchievementsSection />
        <CurrentlyBuilding />
        <EngineeringJourney />
        <EducationSection />
        <GithubSection />
        <ResumeCTA />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
