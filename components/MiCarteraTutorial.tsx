'use client';

import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Smartphone,
  HandCoins,
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
  CheckCircle2,
  Share2,
  Camera,
  BellRing,
  Lock,
} from 'lucide-react';

interface TutorialStep {
  number: number;
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
  screenTitle: string;
  renderPreview: () => React.ReactNode;
}

const STEPS: TutorialStep[] = [
  {
    number: 1,
    tag: 'Descarga e Instalación',
    title: 'Descarga e instala el APK oficial en tu Android',
    summary:
      'Mi cartera se instala directamente en tu teléfono Android sin necesidad de Play Store ni suscripciones. Al abrirla cuentas de inmediato con 30 días gratis con todas las funciones activas.',
    bullets: [
      'Toca el botón "Descargar Mi cartera APK" en esta página para obtener Mi-Cartera-v1.0.0.apk.',
      'Abre el archivo descargado desde tus notificaciones o la carpeta Descargas de tu celular.',
      'Si Android pide permiso de "Instalar apps desconocidas" para Chrome, actívalo y regresa.',
      'Si Google Play Protect muestra un aviso, toca "Más detalles" → "Instalar de todas formas". El APK está firmado oficialmente por Solución Digital 360.',
    ],
    screenTitle: 'Instalación Android',
    renderPreview: () => (
      <div className="space-y-3 text-left">
        <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-900 text-white font-black flex items-center justify-center text-sm shrink-0">
            MC
          </div>
          <div>
            <div className="font-bold text-slate-900 text-sm">Mi-Cartera-v1.0.0.apk</div>
            <div className="text-[11px] text-slate-500">16.8 MB · Firmado por Solución Digital 360</div>
          </div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
          <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-indigo-600" />
            Pasos rápidos en tu teléfono
          </div>
          <ol className="text-[11px] text-slate-600 space-y-1.5 list-decimal pl-4">
            <li>Toca el archivo descargado.</li>
            <li>Permite instalar desde Chrome (solo 1 vez).</li>
            <li>Pulsa <strong>Instalar</strong> y luego <strong>Abrir</strong>.</li>
          </ol>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-[11px] text-emerald-800 font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          30 días gratis activos al instante · Sin tarjeta ni clave
        </div>
      </div>
    ),
  },
  {
    number: 2,
    tag: 'Configuración Inicial',
    title: 'Crea tu cartera o explora la Cartera Demo',
    summary:
      'Al abrir Mi cartera por primera vez defines el nombre de tu negocio, tu moneda, tu porcentaje de rédito mensual base (por defecto 10%, totalmente modificable) y la frecuencia de cobro.',
    bullets: [
      'Captura el nombre de tu cartera, tu teléfono y el porcentaje mensual base (ej. 10%, 8%, 15%).',
      'Si prefieres ver ejemplos antes de capturar clientes reales, pulsa "Probar con Cartera Demo".',
      'Desde Más → Mis carteras → Editar puedes subir tu logotipo para que aparezca en todos tus comprobantes de WhatsApp.',
    ],
    screenTitle: 'Bienvenida',
    renderPreview: () => (
      <div className="space-y-2.5 text-left">
        <div className="text-center py-1">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-900 text-white mx-auto flex items-center justify-center mb-1.5">
            <HandCoins className="w-5 h-5" />
          </div>
          <div className="font-extrabold text-slate-900 text-sm">Configura tu cartera</div>
        </div>
        <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2 text-[11px]">
          <div>
            <div className="text-slate-400 font-semibold">Nombre de la cartera</div>
            <div className="font-bold text-slate-800 border-b border-slate-100 pb-1">Mi Cartera Principal</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-indigo-50 rounded-lg p-2">
              <div className="text-slate-500 text-[10px]">Rédito base</div>
              <div className="font-extrabold text-indigo-700 text-sm">10% mensual</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-2">
              <div className="text-slate-500 text-[10px]">Frecuencia</div>
              <div className="font-bold text-slate-800 text-sm">Quincenal</div>
            </div>
          </div>
          <div className="w-full py-2 rounded-lg bg-indigo-600 text-white text-center font-bold">
            Crear mi cartera y comenzar
          </div>
        </div>
      </div>
    ),
  },
  {
    number: 3,
    tag: 'Tablero Principal',
    title: 'Controla tu dinero en calle y próximos cobros',
    summary:
      'La pantalla de Inicio te da una radiografía en vivo de tu cartera: cuánto capital tienes prestado, cuántos réditos faltan por cobrar, cuánto has cobrado este mes y quién está vencido.',
    bullets: [
      '4 indicadores clave en tiempo real: Capital en calle, Rédito por cobrar, Cobrado este mes y Préstamos vencidos.',
      'Accesos rápidos de 1 toque para Nuevo préstamo, Cobrar pago y Clientes.',
      'Lista automática de cobros vencidos y próximos a vencer en los siguientes 7 días.',
    ],
    screenTitle: 'Inicio',
    renderPreview: () => (
      <div className="space-y-2.5 text-left">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-xl p-2.5 border border-slate-200">
            <div className="text-[10px] text-slate-500">Capital en calle</div>
            <div className="font-extrabold text-indigo-700 text-sm">$23,000.00</div>
          </div>
          <div className="bg-white rounded-xl p-2.5 border border-slate-200">
            <div className="text-[10px] text-slate-500">Rédito por cobrar</div>
            <div className="font-extrabold text-amber-600 text-sm">$2,140.00</div>
          </div>
          <div className="bg-white rounded-xl p-2.5 border border-slate-200">
            <div className="text-[10px] text-slate-500">Cobrado este mes</div>
            <div className="font-extrabold text-emerald-600 text-sm">$4,800.00</div>
          </div>
          <div className="bg-white rounded-xl p-2.5 border border-slate-200">
            <div className="text-[10px] text-slate-500">Vencidos</div>
            <div className="font-extrabold text-red-600 text-sm">1 préstamo</div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-2.5 border border-slate-200 space-y-1.5">
          <div className="text-[11px] font-bold text-slate-800">Cobros vencidos y próximos</div>
          <div className="flex items-center justify-between text-[11px] border-t border-slate-100 pt-1.5">
            <div>
              <div className="font-bold text-slate-900">Laura Patricia Gómez</div>
              <div className="text-[10px] text-slate-500">PR-0002 · 10% quincenal</div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-bold text-[10px]">Vencido 4d</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: 4,
    tag: 'Nuevo Préstamo',
    title: 'Registra préstamos con tasa modificable y quincenas',
    summary:
      'Al otorgar un préstamo eliges al cliente (o lo registras ahí mismo), defines el capital, ajustas el porcentaje mensual (5%, 8%, 10%, 15% o el que acuerden) y seleccionas si paga el rédito mensual o en 2 quincenas.',
    bullets: [
      'Ejemplo: $1,000.00 al 8% mensual ($80/mes) en forma Quincenal calcula automáticamente $40.00 por quincena.',
      'Soporta "Rédito periódico sobre saldo" (si abona a capital baja su siguiente rédito) y "Plazo fijo en cuotas".',
      'Muestra el resumen en vivo antes de guardar: rédito mensual, pago por periodo y mora diaria estimada.',
    ],
    screenTitle: 'Nuevo préstamo',
    renderPreview: () => (
      <div className="space-y-2 text-left text-[11px]">
        <div className="bg-white rounded-xl p-3 border border-slate-200 space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Capital</span>
            <span className="font-extrabold text-slate-900">$1,000.00</span>
          </div>
          <div className="flex gap-1.5">
            {['5%', '8%', '10%', '15%'].map((r) => (
              <span
                key={r}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  r === '8%' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {r}
              </span>
            ))}
          </div>
          <div className="text-[10px] text-slate-500">Cobro: <strong className="text-slate-800">Quincenal (2 pagos/mes)</strong></div>
        </div>
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-2.5 space-y-1">
          <div className="font-bold text-indigo-800 text-[11px]">Resumen en vivo</div>
          <div className="flex justify-between"><span>Rédito mensual (8%)</span><strong>$80.00 / mes</strong></div>
          <div className="flex justify-between text-indigo-700"><span>Pago quincenal</span><strong>$40.00 / quincena</strong></div>
        </div>
      </div>
    ),
  },
  {
    number: 5,
    tag: 'Cobros, Comprobantes y Foto INE',
    title: 'Cobra pagos, manda recibos por WhatsApp y guarda el INE',
    summary:
      'Desde el detalle de cada préstamo registras abonos (Automático, Solo rédito, Solo capital o Personalizado), envías comprobantes profesionales en imagen PNG por WhatsApp y adjuntas la foto del INE o pagaré.',
    bullets: [
      'Botón "Comprobante" para enviar tarjeta PNG del préstamo o recibo de cada pago con tu logotipo.',
      'Botón "Recordar cobro" para abrir WhatsApp con un mensaje cordial indicando rédito, mora y saldo.',
      'Sección "Foto de INE / Pagaré" con cámara o galería guardada 100% offline en tu teléfono.',
      'Si capturas un pago por error, puedes anularlo y los saldos se restauran automáticamente.',
    ],
    screenTitle: 'Detalle PR-0001',
    renderPreview: () => (
      <div className="space-y-2 text-left text-[11px]">
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 space-y-1.5">
          <div className="font-bold text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Pago de $40.00 registrado
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[10px]">
            <Share2 className="w-3 h-3" /> Enviar comprobante
          </div>
        </div>
        <div className="bg-white rounded-xl p-2.5 border border-slate-200 space-y-1.5">
          <div className="flex justify-between font-bold text-slate-900">
            <span>Saldo por liquidar</span>
            <span>$1,000.00</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className="py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-center font-bold text-[10px] flex items-center justify-center gap-1">
              <BellRing className="w-3 h-3" /> Recordar cobro
            </div>
            <div className="py-1.5 rounded-lg bg-slate-100 text-slate-700 text-center font-bold text-[10px] flex items-center justify-center gap-1">
              <Camera className="w-3 h-3" /> Foto INE / Pagaré
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: 6,
    tag: 'Clientes y Estados de Cuenta',
    title: 'Consulta el historial completo y envía Estados de Cuenta',
    summary:
      'En el módulo de Clientes filtras rápidamente quién tiene saldo, quién está vencido y quién está al corriente. Con un toque generas su Estado de Cuenta consolidado en Imagen PNG o PDF.',
    bullets: [
      'Consolida todos los préstamos activos, liquidados y pagos históricos de cada cliente en una sola vista.',
      'Envía el Estado de Cuenta en imagen PNG con tu logo directo a WhatsApp o expórtalo en PDF.',
      'Guarda teléfono, dirección, identificación y datos de aval/referencia.',
    ],
    screenTitle: 'Estado de cuenta',
    renderPreview: () => (
      <div className="space-y-2 text-left text-[11px]">
        <div className="bg-white rounded-xl p-3 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <div className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-indigo-600" /> Juan Carlos Méndez
            </div>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">Con saldo</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-slate-50 rounded-lg p-2">
              <div className="text-[10px] text-slate-500">Capital</div>
              <div className="font-extrabold text-slate-900">$10,000.00</div>
            </div>
            <div className="bg-amber-50 rounded-lg p-2">
              <div className="text-[10px] text-amber-700">Rédito</div>
              <div className="font-extrabold text-amber-700">$500.00</div>
            </div>
          </div>
          <div className="py-1.5 rounded-lg bg-indigo-50 text-indigo-700 text-center font-bold text-[10px]">
            Enviar estado de cuenta (imagen / PDF)
          </div>
        </div>
      </div>
    ),
  },
  {
    number: 7,
    tag: 'Reportes, Mora, PIN y Respaldos',
    title: 'Gráficas de ganancias, 3 modalidades de mora y seguridad total',
    summary:
      'Consulta tus reportes con gráficas de pastel (Ganancia en réditos vs. Capital recuperado), elige cómo cobrar la mora en Configuración, protege tu app con PIN y guarda respaldos ZIP en 1 clic.',
    bullets: [
      'Reportes por periodo (Hoy, 7 días, Este mes, Personalizado) con gráficas de pastel y exportación a PDF y CSV.',
      '3 modalidades de mora a elegir en Configuración: Interés sobre rédito vencido, Interés sobre capital pendiente o Sin mora.',
      'PIN de privacidad opcional (4 a 6 dígitos) y Respaldos ZIP + botón Limpiar base de datos para pruebas.',
      'Al terminar los 30 días gratis, activas tu licencia vitalicia ($800.00 MXN pago único) sin perder ningún registro.',
    ],
    screenTitle: 'Reportes y Ajustes',
    renderPreview: () => (
      <div className="space-y-2 text-left text-[11px]">
        <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-3">
          <div className="w-14 h-14 rounded-full border-[8px] border-emerald-500 border-t-indigo-600 border-r-indigo-600 shrink-0 flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-slate-700" />
          </div>
          <div className="space-y-1">
            <div className="font-bold text-slate-900">Gráficas y PDF</div>
            <div className="text-[10px] text-emerald-700 font-semibold">● Ganancia en réditos</div>
            <div className="text-[10px] text-indigo-700 font-semibold">● Capital recuperado</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-xl p-2 border border-slate-200 flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span className="text-[10px] font-bold text-slate-700">3 modos de mora</span>
          </div>
          <div className="bg-white rounded-xl p-2 border border-slate-200 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="text-[10px] font-bold text-slate-700">PIN + Respaldo ZIP</span>
          </div>
        </div>
      </div>
    ),
  },
];

export default function MiCarteraTutorial({ downloadUrl }: { downloadUrl?: string }) {
  const [idx, setIdx] = useState(0);
  const step = STEPS[idx]!;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
      {/* Encabezado y selector rápido de pasos */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Guía Interactiva Paso a Paso
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Cómo descargar, instalar y usar Mi cartera
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {STEPS.map((s, i) => (
            <button
              key={s.number}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                i === idx
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Paso {s.number}
            </button>
          ))}
        </div>
      </div>

      {/* Cuerpo: Explicación izquierda + Vista de celular derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
            <span>Paso {step.number} de {STEPS.length}</span>
            <span>·</span>
            <span>{step.tag}</span>
          </div>
          <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
            {step.title}
          </h4>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {step.summary}
          </p>
          <ul className="space-y-2.5 pt-1">
            {step.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Controles de navegación */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((v) => Math.max(0, v - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </button>
            {idx < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setIdx((v) => Math.min(STEPS.length - 1, v + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm cursor-pointer"
              >
                Siguiente paso <ChevronRight className="w-4 h-4" />
              </button>
            ) : downloadUrl ? (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
              >
                <Download className="w-4 h-4" /> Descargar Mi cartera APK (30 días gratis)
              </a>
            ) : null}
          </div>
        </div>

        {/* Vista previa tipo celular */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[300px] rounded-[28px] border-[6px] border-slate-900 bg-slate-100 shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-900 text-white px-4 py-3 flex items-center justify-between">
              <div>
                <div className="text-[9px] uppercase tracking-widest opacity-80">MI CARTERA</div>
                <div className="text-xs font-extrabold">{step.screenTitle}</div>
              </div>
              <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full">
                {step.number}/{STEPS.length}
              </span>
            </div>
            <div className="p-3.5 min-h-[250px] flex flex-col justify-center">
              {step.renderPreview()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
