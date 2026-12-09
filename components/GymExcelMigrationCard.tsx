'use client';

import { FileSpreadsheet, ShieldCheck, Zap, Upload } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: FileSpreadsheet,
    iconStyle: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    text: 'Compatible con tus archivos Excel (.xlsx) y plantillas listas para llenar.',
  },
  {
    icon: ShieldCheck,
    iconStyle: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    text: 'Vista previa inteligente que detecta duplicados y errores antes de importar.',
  },
  {
    icon: Zap,
    iconStyle: 'bg-amber-100 text-amber-700 border-amber-200',
    text: 'Empieza a operar hoy mismo sin perder tu base actual.',
  },
];

export default function GymExcelMigrationCard() {
  return (
    <section
      aria-labelledby="gym-excel-migration-title"
      className="relative bg-white border border-emerald-200/90 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden"
    >
      {/* Barra superior sutil de acento Excel / esmeralda */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Columna Izquierda: Título y mensaje persuasivo */}
        <div className="lg:col-span-7 space-y-3.5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
            <Upload className="w-3.5 h-3.5 text-emerald-600" />
            <span>Importación Masiva desde Excel (.xlsx)</span>
          </div>

          <h2
            id="gym-excel-migration-title"
            className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug"
          >
            ¿Ya llevas tu gimnasio en Excel? Migra en minutos, no en días
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            ¿Tienes 200 o más socios en una hoja de cálculo? No tienes que capturarlos uno por uno. Sube tu archivo{' '}
            <strong className="text-slate-900">Excel (.xlsx)</strong> o usa nuestra plantilla oficial para importar tus{' '}
            <strong className="text-slate-900">socios, membresías, inventario de productos e historial de pagos</strong> en 3 pasos, con vista previa antes de guardar y respaldo automático de seguridad.
          </p>
        </div>

        {/* Columna Derecha: 3 Puntos clave compactos */}
        <div className="lg:col-span-5 space-y-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/80"
              >
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${item.iconStyle}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
