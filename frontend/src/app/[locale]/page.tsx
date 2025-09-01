'use client';

import { useAppSelector } from '@/store/hooks';
import HeroSection from '@/components/organisms/HeroSection';
import TeamSection from '@/components/organisms/TeamSection';
import ClientsSection from '@/components/organisms/ClientsSection';

export default function Home() {
  const { currentLocale } = useAppSelector((state) => state.language);
  
  return (
    <main>
      <HeroSection />
      
      {/* Team Section */}
      <TeamSection locale={currentLocale} />
      
      {/* Clients Section */}
      <ClientsSection showFeaturedOnly={true} limit={6} />
      
      {/* Other sections will go here */}
      <section className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-20">
          <h2 className="text-4xl font-bold text-brown-800 text-center mb-8">
            Coming Soon: More Sections
          </h2>
        </div>
      </section>
    </main>
  );
}