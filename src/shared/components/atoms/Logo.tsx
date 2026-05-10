import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <span className="text-2xl font-bold text-primary tracking-tight">
        Sanos y Salvos
      </span>
    </Link>
  );
};
