"use client";

import React, { useState } from 'react';
import { Button } from '@/src/shared/components/atoms/Button';

interface ReportFormState {
  title: string;
  description: string;
  fechaSuceso: string;
  contacto: string;
  fechaCreador: string;
}

export const ReportForm: React.FC = () => {
  const [form, setForm] = useState<ReportFormState>({
    title: '',
    description: '',
    fechaSuceso: '',
    contacto: '',
    fechaCreador: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Por ahora solo mostramos en consola; el backend vendrá después.
    console.log('Reporte enviado (frontend):', form);
    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-card border border-muted/50 rounded-2xl p-6 md:p-8">
      <h2 className="text-2xl font-bold mb-2">Reportar mascota</h2>
      <p className="text-muted-foreground mb-6">Completa los datos del reporte. El envío actual es sólo frontend.</p>

      {submitted ? (
        <div className="p-4 bg-green-50 border border-green-200 rounded-md">Reporte preparado localmente. (Ver consola)</div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Título del reporte</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-md border border-muted/60 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Ej: Perro perdido - Collares rojo"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Descripción</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full rounded-md border border-muted/60 bg-background px-3 py-2 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe lo que viste o la información que tengas"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Fecha del suceso</label>
              <input
                type="date"
                name="fechaSuceso"
                value={form.fechaSuceso}
                onChange={handleChange}
                className="w-full rounded-md border border-muted/60 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Fecha del creador</label>
              <input
                type="date"
                name="fechaCreador"
                value={form.fechaCreador}
                onChange={handleChange}
                className="w-full rounded-md border border-muted/60 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contacto</label>
            <input
              name="contacto"
              value={form.contacto}
              onChange={handleChange}
              className="w-full rounded-md border border-muted/60 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Teléfono, correo o información de contacto"
              required
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit">Enviar reporte</Button>
            <Button type="button" variant="outline" onClick={() => setForm({ title: '', description: '', fechaSuceso: '', contacto: '', fechaCreador: '' })}>
              Limpiar
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ReportForm;
