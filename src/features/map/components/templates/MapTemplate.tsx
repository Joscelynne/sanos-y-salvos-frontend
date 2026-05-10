import React from 'react';
import { Header } from '@/src/shared/components/organisms/Header';
import { MapViewer, MarkerData } from '../organisms/MapViewer';

interface MapTemplateProps {
  markers: MarkerData[];
  center: { lat: number; lng: number };
}

export const MapTemplate: React.FC<MapTemplateProps> = ({ markers, center }) => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8 relative h-[calc(100vh-80px)]">
        <div className="w-full h-full bg-muted/20 rounded-2xl p-2 md:p-4 border border-muted/50">
          <div className="mb-4">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Mapa de Reportes</h1>
            <p className="text-muted-foreground">Explora las últimas ubicaciones de mascotas perdidas y encontradas.</p>
          </div>
          <div className="w-full h-[calc(100%-80px)]">
            <MapViewer markers={markers} center={center} />
          </div>
        </div>
      </main>
    </div>
  );
};
