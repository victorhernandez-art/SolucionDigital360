'use client';

import {
  Scale,
  DollarSign,
  WifiOff,
  Fingerprint,
  Receipt,
  MessageCircle,
  Lock,
  ShieldCheck,
  XCircle,
  CheckCircle2,
} from 'lucide-react';

interface GymComparisonRow {
  criterio: string;
  icono: React.ElementType;
  otros: string;
  otrosDetalle: string;
  gymweb: string;
  gymwebDetalle: string;
}

const COMPARISON_ROWS: GymComparisonRow[] = [
  {
    criterio: 'Costo anual',
    icono: DollarSign,
    otros: '$7,200 a $14,400 MXN cada año ($600 – $1,200/mes).',
    otrosDetalle:
      'Pagas renta de por vida. Si un mes no pagas la suscripción, te bloquean el acceso a tu negocio.',
    gymweb: 'Gratis hasta 20 socios (sin fecha límite ni mensualidades).',
    gymwebDetalle:
      'Empieza sin pagar nada y sin tarjeta. Cuando superes 20 socios, activas licencia definitiva de pago único sin rentas mensuales.',
  },
  {
    criterio: 'Si se cae el internet',
    icono: WifiOff,
    otros: 'Tu recepción se paraliza por completo.',
    otrosDetalle:
      'Al depender de la nube, si falla tu Wi-Fi o su servidor, no puedes cobrar ni revisar quién ya pagó.',
    gymweb: '100% Offline: trabaja sin internet todo el día.',
    gymwebDetalle:
      'Entradas con huella, cobros, tienda y corte de caja siguen funcionando rápido aunque no tengas señal.',
  },
  {
    criterio: 'Control con Huella USB',
    icono: Fingerprint,
    otros: 'Cobra cuotas extra o exige equipos costosos.',
    otrosDetalle:
      'Muchos sistemas cobran licencias adicionales para conectar lector biométrico o torniquete.',
    gymweb: 'Compatibilidad nativa incluida: DigitalPersona U.are.U 4500 y ZKTeco ZK9500 sin cuotas extra.',
    gymwebDetalle:
      'Controladores oficiales ya incluidos con detección automática en menos de 1 segundo para frenar accesos de socios vencidos.',
  },
  {
    criterio: 'Turnos de Caja y Arqueo Ciego',
    icono: Receipt,
    otros: 'Solo corte general o exigen planes Pro mucho más caros.',
    otrosDetalle:
      'Muestran el total esperado al empleado o te obligan a subir a suscripciones mensuales más costosas para controlar turnos.',
    gymweb: 'Incluido gratis desde el día 1 — con arqueo ciego y corte por WhatsApp.',
    gymwebDetalle:
      'Arqueo ciego para recepcionistas, desglose automático Efectivo/Tarjeta/Transferencia, retiros de caja y corte visual con tu logotipo directo al WhatsApp del dueño (y desactivable en 1 clic desde Configuración si atiendes tú solo).',
  },
  {
    criterio: 'Cobranza por WhatsApp',
    icono: MessageCircle,
    otros: 'Paquetes de mensajes de pago o proceso manual.',
    otrosDetalle:
      'Te cobran por paquete de notificaciones o te obligan a buscar socio por socio y escribir a mano.',
    gymweb: 'Avisos y tickets por WhatsApp en 1 clic sin costo extra.',
    gymwebDetalle:
      'Envía comprobantes de pago y recordatorios a socios por vencer o morosos directo desde tu PC.',
  },
  {
    criterio: 'Propiedad de tus socios y caja',
    icono: Lock,
    otros: 'Tu base de socios queda en servidores ajenos.',
    otrosDetalle:
      'Dependes de un tercero para exportar tu lista de clientes e historial de pagos.',
    gymweb: '100% en tu computadora con respaldo en 1 clic.',
    gymwebDetalle:
      'Tus socios, fotos y corte de caja siempre están bajo tu control; respalda en USB o Google Drive cuando quieras.',
  },
];

export default function GymVsSaasComparison() {
  return (
    <section
      aria-labelledby="gym-comparativa-titulo"
      className="space-y-8 bg-gradient-to-b from-white to-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-10 shadow-sm"
    >
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
          <Scale className="w-4 h-4 text-amber-600" />
          <span>Haz cuentas antes de pagar rentas eternas</span>
        </div>
        <h2
          id="gym-comparativa-titulo"
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
        >
          Otros sistemas con mensualidad vs. GymWeb
        </h2>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          ¿Por qué pagar <strong className="text-slate-900">$7,200 a $14,400 MXN cada año</strong> por un sistema que deja de funcionar si se va el internet, cuando puedes tener el tuyo de por vida?
        </p>
      </div>

      {/* Tabla Desktop */}
      <div className="hidden lg:block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-900 text-white">
              <th className="py-4 px-6 text-sm font-bold uppercase tracking-wider w-1/4">
                ¿Qué comparamos?
              </th>
              <th className="py-4 px-6 text-sm font-bold uppercase tracking-wider w-[37.5%] bg-slate-800/90 text-rose-300">
                Otros sistemas ($7,200 – $14,400/año)
              </th>
              <th className="py-4 px-6 text-sm font-bold uppercase tracking-wider w-[37.5%] bg-indigo-950 text-emerald-400">
                GymWeb (Gratis para empezar · Sin mensualidades)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {COMPARISON_ROWS.map((item, idx) => {
              const Icon = item.icono;
              return (
                <tr key={item.criterio} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="py-5 px-6 font-bold text-slate-900 align-top">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span>{item.criterio}</span>
                    </div>
                  </td>

                  <td className="py-5 px-6 text-slate-700 bg-rose-50/20 border-x border-slate-100 align-top">
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2 text-rose-700 font-semibold">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{item.otros}</span>
                      </div>
                      <p className="text-xs text-slate-500 pl-6 leading-relaxed">
                        {item.otrosDetalle}
                      </p>
                    </div>
                  </td>

                  <td className="py-5 px-6 text-slate-900 bg-emerald-50/30 align-top">
                    <div className="space-y-1.5">
                      <div className="flex items-start gap-2 text-emerald-800 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item.gymweb}</span>
                      </div>
                      <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                        {item.gymwebDetalle}
                      </p>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Tarjetas Móvil / Tablet */}
      <div className="lg:hidden space-y-4">
        {COMPARISON_ROWS.map((item) => {
          const Icon = item.icono;
          return (
            <div key={item.criterio} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3.5">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{item.criterio}</h3>
              </div>

              <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-3.5 space-y-1">
                <span className="text-[11px] font-bold text-rose-800 uppercase tracking-wider block">
                  Otros sistemas con mensualidad
                </span>
                <div className="flex items-start gap-2 text-rose-900 text-xs sm:text-sm font-semibold">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{item.otros}</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6 leading-relaxed">{item.otrosDetalle}</p>
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 space-y-1">
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                  GymWeb (Gratis para empezar · 100% Offline)
                </span>
                <div className="flex items-start gap-2 text-emerald-950 text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item.gymweb}</span>
                </div>
                <p className="text-[11px] text-slate-600 pl-6 leading-relaxed">{item.gymwebDetalle}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Resumen de ahorro */}
      <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-indigo-950">
              Empieza gratis hoy mismo y comprueba el ahorro en tu recepción
            </h4>
            <p className="text-xs sm:text-sm text-indigo-900/80">
              Instálalo sin costo ni tarjeta, evita desde el primer día entradas de socios vencidos y olvídate de pagar $7,200 a $14,400 MXN al año en rentas mensuales.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
