"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, User } from 'lucide-react';
import { Logo } from '../atoms/Logo';
import { NavItem } from '../molecules/NavItem';
import { Button } from '../atoms/Button';

export const Header: React.FC = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-muted bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Logo />
        
        <nav className="hidden md:flex items-center gap-8">
          <NavItem href="/" label="Inicio" isActive={pathname === '/'} />
          <NavItem href="/mascotas" label="Mascotas" isActive={pathname?.startsWith('/mascotas')} />
          <NavItem href="/mapa" label="Mapa" isActive={pathname?.startsWith('/mapa')} />
        </nav>
        
        <div className="flex items-center gap-4">
          <Link href="/reportar">
            <Button variant="primary" className="hidden sm:inline-flex rounded-full px-6">
              Reportar
            </Button>
          </Link>
          
          <button className="p-2 text-foreground/80 hover:text-primary transition-colors cursor-pointer">
            <Bell size={24} />
          </button>
          
          <button className="p-2 text-foreground/80 hover:text-primary transition-colors cursor-pointer">
            <User size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

