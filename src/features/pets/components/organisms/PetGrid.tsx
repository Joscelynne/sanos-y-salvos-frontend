import React from 'react';
import { PetCard, PetCardProps } from '../molecules/PetCard';

interface PetGridProps {
  pets: PetCardProps[];
}

export const PetGrid: React.FC<PetGridProps> = ({ pets }) => {
  return (
    <div className="flex-1">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Mascotas Perdidas y Encontradas
        </h1>
        <p className="text-muted-foreground text-lg">
          Ayuda a reunir a estas mascotas con sus familias.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <PetCard key={pet.id} {...pet} />
        ))}
      </div>
    </div>
  );
};
