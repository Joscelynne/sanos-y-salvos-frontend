import React from 'react';
import { FileText, Share2, Heart } from 'lucide-react';
import { StepCard } from '../molecules/StepCard';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-24 border-t border-muted">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Cómo funciona</h2>
        <p className="text-muted-foreground text-lg">
          Tres sencillos pasos para ayudar a un amigo peludo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StepCard
          icon={<FileText size={32} strokeWidth={1.5} />}
          title="1. Reporta"
          description="Crea un perfil detallado de la mascota perdida o encontrada con fotos y ubicación."
          iconBgColor="bg-[#F8DCC9] text-[#8D4A27]"
        />
        
        <StepCard
          icon={<Share2 size={32} strokeWidth={1.5} />}
          title="2. Difunde"
          description="La comunidad cercana recibe alertas inmediatas para ayudar en la búsqueda."
          iconBgColor="bg-[#D1F2D9] text-[#2D7A4D]"
        />
        
        <StepCard
          icon={<Heart size={32} strokeWidth={1.5} />}
          title="3. Reencuentra"
          description="Conecta de forma segura para organizar el feliz reencuentro."
          iconBgColor="bg-[#E4DAD5] text-[#5C4D44]"
        />
      </div>
    </section>
  );
};
