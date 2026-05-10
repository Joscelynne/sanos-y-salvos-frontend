import React from 'react';
import Link from 'next/link';
import { cn } from '../atoms/Button';

interface NavItemProps {
  href: string;
  label: string;
  isActive?: boolean;
}

export const NavItem: React.FC<NavItemProps> = ({ href, label, isActive }) => {
  return (
    <Link
      href={href}
      className={cn(
        "text-foreground/80 hover:text-primary transition-colors font-medium px-1 py-2 relative",
        isActive && "text-primary"
      )}
    >
      {label}
      {isActive && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
      )}
    </Link>
  );
};
