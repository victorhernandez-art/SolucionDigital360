'use client';

import { Receipt, EyeOff, MessageCircle, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: EyeOff,
    iconStyle: 'bg-amber-100 text-amber-700 border-amber-200',
    text: 'Arqueo ciego para recepcionistas: declaran el monto real sin ver el total esperado en sistema.',
  },
  {
    icon: Receipt,
    iconStyle: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    text: 'Separación automática de Efectivo, Tarjeta y Transferencia, más registro de retiros de caja.',
  },
  {
    icon: MessageCircle,
    iconStyle: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    text: 'Ticket visual de corte con tu logotipo listo para enviar directo al WhatsApp del dueño.',
  },
];

export default function GymCashShiftCard() {
  return (
    <section
      aria-labelledby="gym-cash-shift-title"
      className="relative bg-white border border-amber-200/90 rounded-3xl p-6 sm:p-8 shadow-sm overflow-hidden"
    >
      {/* Barra superior sutil de acento caja / seguridad */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-500" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Columna Izquierda: Título, descripción y aclaración de inclusión gratis + opcional */}
        <div className="lg:col-span-7 space-y-3.5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
            <Receipt className="w-3.5 h-3.5 text-amber-600" />
            <span>Novedad v2.7.2 · Turnos de Caja y Arqueo Ciego</span>
          </div>

          <h2
            id="gym-cash-shift-title"
            className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug"
          >
            Cuadra cada turno de recepción sin fugas, aunque no estés presente
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Activa <strong className="text-slate-900">Turnos de Caja con Arqueo Ciego</strong> para que tus recepcionistas abran y cierren turno reportando lo que realmente recibieron. GymWeb separa automáticamente{' '}
            <strong className="text-slate-900">Efectivo, Tarjeta y Transferencia</strong>, registra retiros de caja y genera un ticket de corte con tu logotipo para enviarlo directo al WhatsApp del dueño.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Incluido 100% gratis desde el día 1 (sin planes Pro ni cobros extra)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>Opcional: desactívalo en 1 clic en Configuración si atiendes tú solo</span>
            </span>
          </div>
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
