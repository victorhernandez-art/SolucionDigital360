'use client';

import { Fingerprint, MessageCircle, ShieldCheck } from 'lucide-react';

const BENEFITS = [
  {
    icon: Fingerprint,
    accentBg: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
    badge: 'Cero colados en entrada',
    title: 'Lector de Huella USB',
    description:
      'Cada socio pone su dedo al entrar y el sistema te avisa al instante si está al corriente o tiene membresía vencida. Ya incluye controladores oficiales listos para usar con HID DigitalPersona U.are.U 4500 y ZKTeco ZK9500 (detección automática en menos de 1 segundo).',
  },
  {
    icon: MessageCircle,
    accentBg: 'bg-emerald-50 text-emerald-600 border-emerald-200/80',
    badge: 'Cobra a tiempo en 1 clic',
    title: 'Cobranza Automática por WhatsApp',
    description:
      'Envía tickets de pago y recordatorios a socios por vencer o con adeudo directo a su WhatsApp con el nombre y logo de tu gimnasio, sin copiar números ni escribir mensajes.',
  },
  {
    icon: ShieldCheck,
    accentBg: 'bg-amber-50 text-amber-600 border-amber-200/80',
    badge: 'Cuadra cada peso del día',
    title: 'Control de Caja y Cero Robos',
    description:
      'Destaca con los nuevos Turnos de Caja con Arqueo Ciego: separación automática de Efectivo, Tarjeta y Transferencia, registro de retiros de caja y envío del ticket de corte con logotipo directo al WhatsApp del dueño.',
  },
];

export default function GymCoreBenefits() {
  return (
    <section aria-labelledby="gym-beneficios-clave" className="space-y-6">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
          Lo que realmente cuida tu dinero
        </span>
        <h2
          id="gym-beneficios-clave"
          className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight"
        >
          3 controles clave que detienen las fugas desde el primer día
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {BENEFITS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${item.accentBg}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {item.badge}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
