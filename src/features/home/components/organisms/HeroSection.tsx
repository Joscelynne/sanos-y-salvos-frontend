import React from 'react';
import Image from 'next/image';
import { Button } from '@/src/shared/components/atoms/Button';

export const HeroSection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 pt-12 pb-24 md:pt-24 md:pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="flex flex-col gap-8 max-w-2xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            Reuniendo huellas<span className="text-primary">,</span><br/>
            devolviendo alegría
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
            Nuestra misión es ayudar a las mascotas perdidas a volver a casa. Conecta con la comunidad, reporta avistamientos y facilita reencuentros felices.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button size="lg" className="rounded-xl px-8 font-semibold">
              Reportar Mascota
            </Button>
            <Button variant="outline" size="lg" className="rounded-xl px-8 font-semibold">
              Explorar Mapa
            </Button>
          </div>
        </div>

        <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[600px] rounded-[2rem] overflow-hidden shadow-2xl">
          <Image
            src="/hero_dog.png"
            alt="Perro feliz al aire libre"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

      </div>
    </section>
  );
};
