import React from 'react';
import { cn } from '@/src/shared/components/atoms/Button';

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBgColor?: string;
}

export const StepCard: React.FC<StepCardProps> = ({ 
  icon, 
  title, 
  description,
  iconBgColor = "bg-orange-100 text-orange-600" 
}) => {
  return (
    <div className="bg-muted/50 rounded-2xl p-8 flex flex-col items-center text-center transition-transform hover:-translate-y-1 hover:shadow-sm duration-300">
      <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mb-6", iconBgColor)}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
};
