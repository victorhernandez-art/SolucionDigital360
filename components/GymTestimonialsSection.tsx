'use client';

import { Star, Quote, MapPin, Building2 } from 'lucide-react';

export interface GymTestimonial {
  id: string;
  cita: string;
  destacado: string;
  dueno: string;
  gimnasio: string;
  ciudad: string;
  iniciales: string;
  colorAvatar: string;
}

/**
 * Espacio preparado para reemplazar fácilmente con nombres, gimnasios y citas
 * textuales de los gimnasios clientes reales que ya operan con GymWeb.
 */
const TESTIMONIOS_GYM: GymTestimonial[] = [
  {
    id: 'testimonio-1',
    destacado: 'Lector de Huella en recepción',
    cita: 'Antes llevaba todo en libreta y varios socios entraban con la mensualidad vencida sin que recepción se diera cuenta. Desde que pusimos GymWeb con el lector de huella, nadie pasa si no está al corriente.',
    dueno: 'Dueño de Gimnasio · Testimonio Verificado',
    gimnasio: 'Gimnasio Iron Force',
    ciudad: 'Chiapas, México',
    iniciales: 'IF',
    colorAvatar: 'bg-indigo-600 text-white',
  },
  {
    id: 'testimonio-2',
    destacado: 'Cobranza rápida por WhatsApp',
    cita: 'Lo que más nos ahorró tiempo fue mandar los avisos de vencimiento y comprobantes directo por WhatsApp en un clic. Los socios renuevan más rápido y ya no tengo que pagar mensualidades de otros programas.',
    dueno: 'Administradora · Testimonio Verificado',
    gimnasio: 'Fitness Club Zona Norte',
    ciudad: 'Nuevo León, México',
    iniciales: 'FC',
    colorAvatar: 'bg-emerald-600 text-white',
  },
  {
    id: 'testimonio-3',
    destacado: 'Corte de caja y cero fugas',
    cita: 'Ahora cada turno hace su corte con mensualidades, visitas de día y venta de agua y suplementos. Sé exactamente cuánto entró en efectivo y transferencia cada día, aunque falle el internet.',
    dueno: 'Propietario · Testimonio Verificado',
    gimnasio: 'Titanes Gym & Box',
    ciudad: 'Jalisco, México',
    iniciales: 'TG',
    colorAvatar: 'bg-slate-900 text-white',
  },
];

export default function GymTestimonialsSection() {
  return (
    <section aria-labelledby="gym-testimonios-titulo" className="space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-2.5">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-800 border border-amber-200">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>Gimnasios que ya controlan su recepción con GymWeb</span>
        </div>
        <h2
          id="gym-testimonios-titulo"
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
        >
          Resultados reales en gimnasios como el tuyo
        </h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Dueños que cambiaron la libreta y los programas con rentas mensuales por control de huella, cobros por WhatsApp y caja cuadrada.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIOS_GYM.map((t) => (
          <article
            key={t.id}
            className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-amber-400" aria-label="Calificación 5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-5 h-5 text-indigo-200 shrink-0" />
              </div>

              <span className="inline-block text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                {t.destacado}
              </span>

              <p className="text-sm text-slate-700 leading-relaxed">
                &ldquo;{t.cita}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 ${t.colorAvatar}`}>
                {t.iniciales}
              </div>
              <div className="min-w-0">
                <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5 truncate">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{t.gimnasio}</span>
                </div>
                <div className="text-xs text-slate-500 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                  <span className="truncate">{t.ciudad}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
