import React from 'react';
import { Header } from '@/src/shared/components/organisms/Header';
import { FilterSidebar } from '../organisms/FilterSidebar';
import { PetGrid } from '../organisms/PetGrid';
import { PetCardProps } from '../molecules/PetCard';

interface PetsTemplateProps {
  pets: PetCardProps[];
}

export const PetsTemplate: React.FC<PetsTemplateProps> = ({ pets }) => {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8">
        <FilterSidebar />
        <PetGrid pets={pets} />
      </main>
    </>
  );
};
