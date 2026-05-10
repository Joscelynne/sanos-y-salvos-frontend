import React from 'react';
import { cn } from '@/src/shared/components/atoms/Button';

interface FilterItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  label: string;
  isActive?: boolean;
}

export const FilterItem: React.FC<FilterItemProps> = ({ icon, label, isActive, className, ...props }) => {
  return (
    <button
      className={cn(
        "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors cursor-pointer text-sm font-medium",
        isActive 
          ? "bg-muted text-foreground" 
          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
        className
      )}
      {...props}
    >
      {icon && <span className={cn(isActive ? "text-primary" : "text-muted-foreground")}>{icon}</span>}
      {label}
    </button>
  );
};
