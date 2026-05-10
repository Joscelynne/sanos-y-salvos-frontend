import React from 'react';
import { Header } from '@/src/shared/components/organisms/Header';
import { HeroSection } from '../organisms/HeroSection';
import { HowItWorksSection } from '../organisms/HowItWorksSection';

export const HomeTemplate: React.FC = () => {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
      </main>
      
      {/* Footer can be added here later */}
      <footer className="py-8 text-center text-muted-foreground border-t border-muted">
        <p>© {new Date().getFullYear()} Sanos y Salvos. Todos los derechos reservados.</p>
      </footer>
    </>
  );
};
