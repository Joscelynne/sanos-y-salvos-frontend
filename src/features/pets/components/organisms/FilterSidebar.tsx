import React from 'react';
import { Clock, Filter, MoreHorizontal } from 'lucide-react';
import { FilterItem } from '../molecules/FilterItem';
import { Button } from '@/src/shared/components/atoms/Button';

export const FilterSidebar: React.FC = () => {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-[#FAF8F5] rounded-2xl p-6 sticky top-28">
        <h2 className="text-2xl font-bold text-primary mb-1">Filtros</h2>
        <p className="text-sm text-muted-foreground mb-6">Encuentra a tu compañero</p>
        
        <div className="space-y-2 mb-8">
          <FilterItem 
            label="Perros" 
            icon={<span className="text-lg">🐾</span>} 
            isActive 
          />
          <FilterItem 
            label="Gatos" 
            icon={<span className="text-lg">🐱</span>} 
          />
          <FilterItem 
            label="Otros" 
            icon={<MoreHorizontal size={18} />} 
          />
          <FilterItem 
            label="Recientes" 
            icon={<Clock size={18} />} 
          />
        </div>
        
        <Button className="w-full font-bold">
          Aplicar Filtros
        </Button>
      </div>
    </aside>
  );
};
