import { PetsTemplate } from '@/src/features/pets/components/templates/PetsTemplate';
import { PetCardProps } from '@/src/features/pets/components/molecules/PetCard';

const mockPets: PetCardProps[] = [
  {
    id: '1',
    name: 'Max',
    breed: 'Beagle Mix',
    location: 'Parque Central, Zona 4',
    reportInfo: 'Dueño: Carlos M.',
    reportInitial: 'C',
    reportInitialColor: '#BEE7D3', // Light green
    status: 'perdido',
    imageUrl: '/beagle.png',
  },
  {
    id: '2',
    name: 'Mishi (Desconocido)',
    breed: 'Gato Naranja',
    location: 'Av. Las Américas, esq. Calle 12',
    reportInfo: 'Reporta: Laura G.',
    reportInitial: 'L',
    reportInitialColor: '#F5D0A9', // Light orange
    status: 'encontrado',
    imageUrl: '/cat.png',
  },
  {
    id: '3',
    name: 'Blanquito',
    breed: 'Poodle',
    location: 'Cerca del supermercado La Unión',
    reportInfo: 'Reporta: Anonimo',
    reportInitial: 'A',
    reportInitialColor: '#E6E6E6', // Light gray
    status: 'avistamiento',
    imageUrl: '/hero_dog.png', // Reusing hero dog
  },
  {
    id: '4',
    name: 'Luna',
    breed: 'Siamés',
    location: 'Residencial Los Pinos',
    reportInfo: 'Dueño: María F.',
    reportInitial: 'M',
    reportInitialColor: '#BEE7D3',
    status: 'perdido',
    imageUrl: '/cat.png', // Reusing cat
  }
];

export default function MascotasPage() {
  return <PetsTemplate pets={mockPets} />;
}
