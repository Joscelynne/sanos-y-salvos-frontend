import React from 'react';
import { cn } from '@/src/shared/components/atoms/Button';

export type BadgeVariant = 'perdido' | 'encontrado' | 'avistamiento';

interface BadgeProps {
  variant: BadgeVariant;
  className?: string;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ variant, className, children }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold text-white shadow-sm",
        {
          "bg-[#D33A3A]": variant === 'perdido',
          "bg-[#4F8B60]": variant === 'encontrado',
          "bg-[#5B504D]": variant === 'avistamiento',
        },
        className
      )}
    >
      {children}
    </span>
  );
};
