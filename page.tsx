'use client';

import Navigation from '@/components/landing/Navigation';
import HeroSection from '@/components/landing/HeroSection';
import AboutSection from '@/components/landing/AboutSection';
import RoomsSection from '@/components/landing/RoomsSection';
import TerritorySection from '@/components/landing/TerritorySection';
import PricesSection from '@/components/landing/PricesSection';
import BookingSection from '@/components/landing/BookingSection';
import FooterSection from '@/components/landing/FooterSection';
import SectionDivider from '@/components/landing/SectionDivider';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SectionDivider variant="turquoise" />
        <RoomsSection />
        <SectionDivider variant="wave" />
        <TerritorySection />
        <PricesSection />
        <SectionDivider variant="honey" />
        <BookingSection />
      </main>
      <FooterSection />
    </div>
  );
}