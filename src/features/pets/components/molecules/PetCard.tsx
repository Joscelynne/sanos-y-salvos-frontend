import React from 'react';
import Image from 'next/image';
import { MapPin, User, AlertTriangle, Eye, CheckCircle } from 'lucide-react';
import { Badge, BadgeVariant } from '../atoms/Badge';

export interface PetCardProps {
  id: string;
  name: string;
  breed: string;
  location: string;
  reportInfo: string;
  reportInitial: string;
  reportInitialColor: string;
  status: BadgeVariant;
  imageUrl: string;
}

const getStatusIcon = (status: BadgeVariant) => {
  switch (status) {
    case 'perdido': return <AlertTriangle size={14} strokeWidth={2.5} />;
    case 'avistamiento': return <Eye size={14} strokeWidth={2.5} />;
    case 'encontrado': return <CheckCircle size={14} strokeWidth={2.5} />;
  }
};

const getStatusLabel = (status: BadgeVariant) => {
  switch (status) {
    case 'perdido': return 'Perdido';
    case 'avistamiento': return 'Avistamiento';
    case 'encontrado': return 'Encontrado';
  }
};

export const PetCard: React.FC<PetCardProps> = ({
  name,
  breed,
  location,
  reportInfo,
  reportInitial,
  reportInitialColor,
  status,
  imageUrl
}) => {
  const isLost = status === 'perdido';

  return (
    <div className={`flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${isLost ? 'border-2 border-dashed border-blue-400' : 'border border-muted'}`}>
      
      {/* Image Container */}
      <div className="relative w-full aspect-square">
        <Image
          src={imageUrl}
          alt={`Foto de ${name}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3">
          <Badge variant={status}>
            {getStatusIcon(status)}
            {getStatusLabel(status)}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
        
        <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
          <span className="text-xs">🐾</span>
          <span className="text-sm font-medium">{breed}</span>
        </div>
        
        <div className="flex items-start gap-2 text-muted-foreground mb-4">
          <MapPin size={16} className="mt-0.5 shrink-0" />
          <span className="text-sm leading-tight">{location}</span>
        </div>
        
        <div className="mt-auto pt-4 border-t border-muted flex items-center gap-2">
          <div 
            className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-foreground shrink-0"
            style={{ backgroundColor: reportInitialColor }}
          >
            {reportInitial}
          </div>
          <span className="text-sm font-medium text-foreground truncate">{reportInfo}</span>
        </div>
      </div>
    </div>
  );
};
