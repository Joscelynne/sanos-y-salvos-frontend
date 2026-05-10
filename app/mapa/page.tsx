import { MapTemplate } from '@/src/features/map/components/templates/MapTemplate';
import { MarkerData } from '@/src/features/map/components/organisms/MapViewer';

// Example coordinates for Mexico City / generic center
const MAP_CENTER = { lat: 19.4326, lng: -99.1332 };

const mockMapData: MarkerData[] = [
  {
    id: '1',
    lat: 19.4350,
    lng: -99.1400,
    title: 'Max - Beagle Mix',
    type: 'perdido',
  },
  {
    id: '2',
    lat: 19.4280,
    lng: -99.1300,
    title: 'Mishi - Gato Naranja',
    type: 'encontrado',
  },
  {
    id: '3',
    lat: 19.4400,
    lng: -99.1250,
    title: 'Blanquito - Poodle',
    type: 'avistamiento',
  },
  {
    id: '4',
    lat: 19.4200,
    lng: -99.1450,
    title: 'Luna - Siamés',
    type: 'perdido',
  }
];

export default function MapaPage() {
  return <MapTemplate markers={mockMapData} center={MAP_CENTER} />;
}
