"use client";

import React, { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';

export interface MarkerData {
  id: string;
  lat: number;
  lng: number;
  title: string;
  type: 'perdido' | 'encontrado' | 'avistamiento';
}

interface MapViewerProps {
  markers: MarkerData[];
  center: { lat: number; lng: number };
}

export const MapViewer: React.FC<MapViewerProps> = ({ markers, center }) => {
  const [selectedMarker, setSelectedMarker] = useState<MarkerData | null>(null);

  // Using an empty string for the API key in development if not provided
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  const getPinColor = (type: MarkerData['type']) => {
    switch (type) {
      case 'perdido': return '#D33A3A'; // Red
      case 'encontrado': return '#4F8B60'; // Green
      case 'avistamiento': return '#5B504D'; // Dark Gray
      default: return '#8D4A27'; // Primary Brown
    }
  };

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-sm border border-muted relative">
      {!apiKey && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg text-sm font-medium shadow-md">
          Aviso: Modo desarrollo. Configura tu API Key en .env.local
        </div>
      )}
      <APIProvider apiKey={apiKey}>
        <Map
          defaultZoom={13}
          defaultCenter={center}
          mapId="sanos-y-salvos-map"
          disableDefaultUI={false}
          gestureHandling="greedy"
        >
          {markers.map((marker) => (
            <AdvancedMarker
              key={marker.id}
              position={{ lat: marker.lat, lng: marker.lng }}
              onClick={() => setSelectedMarker(marker)}
              title={marker.title}
            >
              <Pin
                background={getPinColor(marker.type)}
                borderColor="white"
                glyphColor="white"
                scale={1.2}
              />
            </AdvancedMarker>
          ))}

          {selectedMarker && (
            <InfoWindow
              position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
              onCloseClick={() => setSelectedMarker(null)}
            >
              <div className="p-1 max-w-[200px]">
                <h3 className="font-bold text-foreground text-sm mb-1">{selectedMarker.title}</h3>
                <p className="text-xs text-muted-foreground capitalize font-medium">
                  Estado: <span style={{ color: getPinColor(selectedMarker.type) }}>{selectedMarker.type}</span>
                </p>
              </div>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>
    </div>
  );
};
