'use client';

import { useState } from 'react';
import { CheckCircle2, Download, MessageSquare, Gift, ShieldCheck } from 'lucide-react';

interface GymPricingPlansProps {
  downloadUrl: string;
  whatsappInstallUrl: string;
  whatsappBuyUrl: string;
}

export default function GymPricingPlans({
  downloadUrl,
  whatsappInstallUrl,
  whatsappBuyUrl,
}: GymPricingPlansProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadFree = async () => {
    if (isDownloading) return;
    setIsDownloading(true);

    window.open(downloadUrl, '_blank');

    const storageKey = 'sd360_downloads_gym';
    const slugParam = 'sistema-gestion-gimnasios';

    let optimisticCount: number | null = null;
    try {
      const stored = localStorage.getItem(storageKey);
      const parsed = stored ? parseInt(stored, 10) : NaN;
      if (!isNaN(parsed)) {
        optimisticCount = parsed + 1;
        localStorage.setItem(storageKey, optimisticCount.toString());
      }
    } catch {}

    window.dispatchEvent(
      new CustomEvent('sd360_download_incremented', {
        detail:
          optimisticCount !== null
            ? { sistema: slugParam, count: optimisticCount }
            : { sistema: slugParam, delta: 1 },
      }),
    );

    try {
      const res = await fetch('/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sistema: slugParam }),
      });
      const data = await res.json();
      if (data && typeof data.count === 'number') {
        try {
          localStorage.setItem(storageKey, data.count.toString());
        } catch {}
        window.dispatchEvent(
          new CustomEvent('sd360_download_incremented', {
            detail: { sistema: slugParam, count: data.count, authoritative: true },
          }),
        );
      }
    } catch (err) {
      console.error('Error al registrar descarga de GymWeb:', err);
    } finally {
      setTimeout(() => setIsDownloading(false), 1500);
    }
  };

  return (
    <section id="planes" aria-labelledby="gym-planes-titulo" className="space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-2.5">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200">
          <Gift className="w-3.5 h-3.5 text-emerald-600" />
          Empieza hoy sin pagar nada
        </span>
        <h2
          id="gym-planes-titulo"
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
        >
          Descárgalo y úsalo gratis hoy mismo
        </h2>
        <p className="text-slate-600 text-sm sm:text-base">
          Empieza con el <strong className="text-slate-900">Plan Gratis sin fecha límite (hasta 20 socios)</strong> con todas las funciones activas. Cuando tu gimnasio crezca, activas socios ilimitados conservando el 100% de tus datos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
        {/* TARJETA 1: PLAN GRATIS (PROTAGONISTA) */}
        <div className="bg-white border-2 border-emerald-400/90 rounded-3xl p-6 sm:p-8 shadow-lg shadow-emerald-950/5 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500 text-white shadow-sm">
                Empieza Aquí · Gratis
              </span>
              <span className="text-xs font-semibold text-slate-500">Sin tarjeta · Sin clave</span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">Plan Gratis</h3>
              <p className="text-sm text-slate-600 mt-1">
                Descarga, instala y prueba el sistema real en tu recepción sin pagar nada y sin límite de tiempo.
              </p>
            </div>

            <div className="flex items-baseline gap-2 pb-4 border-b border-slate-100">
              <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">$0</span>
              <span className="text-sm font-bold text-emerald-700">MXN · Para siempre</span>
            </div>

            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Hasta 20 socios activos</strong> — sin fecha límite ni vencimiento.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Control de entradas con <strong className="text-slate-900">Lector de Huella USB</strong>, código o búsqueda rápida.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Envío de tickets y avisos de cobro por <strong className="text-slate-900">WhatsApp en 1 clic</strong>.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Turnos de Caja y Arqueo Ciego</strong> (Efectivo, Tarjeta, Transferencia), visitas de día y tienda en recepción.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">100% Offline</strong>: funciona aunque se vaya el internet.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleDownloadFree}
              disabled={isDownloading}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-indigo-600/25 transition-all cursor-pointer disabled:opacity-80"
            >
              <Download className={`w-5 h-5 shrink-0 ${isDownloading ? 'animate-bounce' : ''}`} />
              <span>{isDownloading ? 'Iniciando Descarga...' : 'Descargar GymWeb Gratis'}</span>
            </button>

            <a
              href={whatsappInstallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs sm:text-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Te lo instalo gratis por WhatsApp en 10 min</span>
            </a>
          </div>
        </div>

        {/* TARJETA 2: ESCALA A SOCIOS ILIMITADOS CUANDO CREZCAS */}
        <div className="relative bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white border-2 border-indigo-500/60 rounded-3xl p-6 sm:p-8 shadow-xl shadow-indigo-950/20 flex flex-col justify-between space-y-6 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-56 h-56 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-5 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-indigo-500/30 text-indigo-200 border border-indigo-400/40">
                Para Gimnasios en Crecimiento
              </span>
              <span className="text-xs font-bold text-emerald-300">Sin mensualidades</span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white">Socios Ilimitados</h3>
              <p className="text-sm text-slate-300 mt-1">
                ¿Ya superaste los 20 socios activos? Activa tu licencia definitiva cuando estés listo, sin perder un solo registro.
              </p>
            </div>

            <div className="pb-4 border-b border-white/10">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Licencia Definitiva
                </span>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Pago único · Sin rentas
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Cotiza directamente por WhatsApp cuando tu gimnasio necesite superar los 20 socios.
              </p>
            </div>

            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Socios ilimitados</strong> (conservando el 100% de tus datos del Plan Gratis).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Todo lo del Plan Gratis</strong>: Huella USB, WhatsApp en 1 clic, créditos y caja diaria.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Turnos de Caja con Arqueo Ciego y permisos por usuario</strong> (Dueño vs. Recepcionista) para evitar robos.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Respaldos en 1 clic</strong>, gráficas interactivas y reportes exportables a Excel.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Instalación remota gratis</strong> + 6 meses de soporte técnico directo por WhatsApp.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 pt-2 relative z-10">
            <a
              href={whatsappBuyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all"
            >
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>Consultar activación ilimitada por WhatsApp</span>
            </a>

            <a
              href={whatsappInstallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-xs sm:text-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Te lo instalo gratis por WhatsApp en 10 min</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
