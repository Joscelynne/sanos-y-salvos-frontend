import React from 'react';
import { Header } from '@/src/shared/components/organisms/Header';
import ReportForm from '../organisms/ReportForm';

export const ReportTemplate: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="w-full bg-muted/20 rounded-2xl p-4 md:p-6 border border-muted/50">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Página de Reportar</h1>
            <p className="text-muted-foreground">Rellena los datos del reporte para la mascota.</p>
          </div>

          <ReportForm />
        </div>
      </main>
    </div>
  );
};

export default ReportTemplate;
