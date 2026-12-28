import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  CheckCircle, 
  AlertTriangle, 
  Terminal, 
  MessageSquare, 
  ShoppingBag, 
  ArrowLeft,
  ShieldCheck,
  Zap,
  WifiOff,
  QrCode,
  Lock,
  Printer,
  XCircle,
  CheckCircle2,
  PhoneCall,
  Download,
  ExternalLink,
  RefreshCw,
  Fingerprint
} from 'lucide-react';
import { sistemas, getSistemaBySlug } from '@/data/sistemas';
import FaqAccordion from '@/components/FaqAccordion';
import YoutubeEmbed from '@/components/YoutubeEmbed';
import ScreenshotShowcase from '@/components/ScreenshotShowcase';
import CurrencySelector from '@/components/CurrencySelector';
import SupportedCategories from '@/components/SupportedCategories';
import LanAndRolesSection from '@/components/LanAndRolesSection';
import DownloadCtaCard from '@/components/DownloadCtaCard';
import DemoDownloadButton from '@/components/DemoDownloadButton';
import HeaderDownloadButton from '@/components/HeaderDownloadButton';
import GymCoreBenefits from '@/components/GymCoreBenefits';
import GymCashShiftCard from '@/components/GymCashShiftCard';
import GymExcelMigrationCard from '@/components/GymExcelMigrationCard';
import GymPricingPlans from '@/components/GymPricingPlans';
import GymVsSaasComparison from '@/components/GymVsSaasComparison';
import GymTestimonialsSection from '@/components/GymTestimonialsSection';
import FixPosVsSaasComparison from '@/components/FixPosVsSaasComparison';
import MiCarteraTutorial from '@/components/MiCarteraTutorial';
import Inventario360Tutorial from '@/components/Inventario360Tutorial';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface SistemaPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return sistemas.filter((s) => !s.proximamente).map((sistema) => ({
    slug: sistema.slug,
  }));
}

export async function generateMetadata({ params }: SistemaPageProps): Promise<Metadata> {
  const sistema = getSistemaBySlug(params.slug);
  if (!sistema || sistema.proximamente) {
    return {
      title: 'Sistema no encontrado | Solución Digital 360',
    };
  }

  return {
    title: `${sistema.nombre} | Solución Digital 360`,
    description: sistema.descripcionCorta,
  };
}

export default function SistemaDetailPage({ params }: SistemaPageProps) {
  const { slug } = params;
  const sistema = getSistemaBySlug(slug);

  if (!sistema || sistema.proximamente) {
    notFound();
  }

  const whatsappMensaje = encodeURIComponent(
    `Hola, me interesa adquirir el "${sistema.nombre}". Quisiera más información sobre la compra y demostración.`
  );
  const whatsappUrl = `https://wa.me/529611209361?text=${whatsappMensaje}`;

  const whatsappGymInstallUrl = `https://wa.me/529611209361?text=${encodeURIComponent(
    'Hola, quiero que me ayudes a instalar GymWeb GRATIS en 10 min por WhatsApp (Plan Gratis hasta 20 socios).'
  )}`;
  const whatsappGymBuyUrl = `https://wa.me/529611209361?text=${encodeURIComponent(
    'Hola, ya estoy usando GymWeb gratis y quiero información para activar socios ilimitados en mi gimnasio.'
  )}`;

  const isTallerSystem = sistema.slug === 'sistema-gestion-tecnicos';
  const isGymSystem = sistema.slug === 'sistema-gestion-gimnasios';
  const isMiCartera = sistema.slug === 'mi-cartera-prestamos-android';
  const isInventario360 = sistema.slug === 'inventario-360-android';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 md:space-y-16 w-full">
        {/* Breadcrumb de regreso */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Volver al Inicio / Catálogo</span>
          </Link>
        </div>
        
        {/* Encabezado Principal y Hero */}
        {isGymSystem ? (
          <section className="w-full space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Columna Izquierda: Dolor del dueño + Plan Gratis + 2 Botones Claros */}
              <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800 border border-indigo-200">
                    <Zap className="w-3.5 h-3.5 text-indigo-600" />
                    GymWeb v2.7.2
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <WifiOff className="w-3.5 h-3.5" /> 100% Offline
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> Gratis para Empezar · Sin Mensualidades
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-slate-900 tracking-[-0.01em] leading-[1.28]">
                  Evita que entren socios sin pagar: control con lector de huella y cobros por WhatsApp. Gratis para empezar, sin mensualidades.
                </h1>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Controla entradas en recepción, envía avisos y tickets por WhatsApp en 1 clic y cuadra tu caja diaria sin depender de internet.
                </p>

                {/* Banner destacado del Plan Gratis */}
                <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-extrabold shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Úsalo GRATIS sin fecha límite — Descarga y empieza hoy</span>
                </div>

                {/* 2 Botones Claros de Conversión */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                  {sistema.downloadUrl && (
                    <HeaderDownloadButton
                      downloadUrl={sistema.downloadUrl}
                      sistemaSlug={sistema.slug}
                      sistemaNombre={sistema.nombre}
                      label="Descargar GymWeb Gratis"
                      sublabel="Instalador Windows (.zip) · v2.7.2 · Sin fecha límite"
                      color="indigo"
                    />
                  )}
                  <a
                    href={whatsappGymInstallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 sm:py-4 rounded-2xl font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 shadow-xl shadow-emerald-600/25 transition-all text-sm sm:text-base text-center"
                  >
                    <MessageSquare className="w-5 h-5 shrink-0" />
                    <span className="leading-tight">Te lo instalo gratis por WhatsApp en 10 min</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                  <span>✓ Sin tarjeta ni vencimiento</span>
                  <span>✓ Todas las funciones activas desde el día 1</span>
                  <a href="#planes" className="text-indigo-600 font-bold hover:underline">
                    Ver qué incluye gratis ↓
                  </a>
                </div>
              </div>

              {/* Columna Derecha: Video Demostrativo Oficial Nativo (MP4) Arriba del Pliegue */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative bg-slate-950 rounded-2xl p-2 shadow-xl border border-slate-800 overflow-hidden">
                  <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-slate-800/80 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                      <span className="ml-1.5 text-[11px] font-mono text-slate-300 truncate">
                        Demo Oficial GymWeb v2.7.2
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/60 px-2 py-0.5 rounded-full shrink-0">
                      HD · Sin Anuncios
                    </span>
                  </div>

                  <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster="/gym/demo-gymweb-poster.jpg"
                      className="w-full h-full object-contain bg-black focus:outline-none"
                    >
                      <source src="/gym/demo-gymweb.mp4" type="video/mp4" />
                      Tu navegador no soporta la reproducción de video HTML5.
                    </video>
                  </div>
                </div>

                {/* Etiqueta YouTube: Video tutorial de instalación y funcionamiento detallado */}
                <a
                  href="https://www.youtube.com/watch?v=bkRAztASgNY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 px-4 py-3 rounded-2xl bg-red-50/90 hover:bg-red-100/80 border border-red-200/90 shadow-sm transition-all"
                >
                  <div className="flex items-center gap-3 text-left min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </span>
                    <div className="text-xs leading-snug">
                      <p className="font-bold text-slate-900">
                        ¿Quieres ver la instalación paso a paso y el funcionamiento a detalle?
                      </p>
                      <p className="text-red-700 font-medium">
                        Mira el video tutorial completo en nuestro canal de YouTube
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 group-hover:bg-red-700 text-white text-xs font-bold shrink-0 shadow-sm transition-colors">
                    <span>Ver en YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>

                {/* Nota Compacta de Versión V.2.7.0 con Pesa 3D */}
                <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 via-sky-50/80 to-emerald-50/70 p-3.5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div
                      className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-cyan-400/40 shrink-0 shadow-sm overflow-hidden"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 64 64"
                        className="w-7 h-7 animate-dumbbell-3d"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <linearGradient id="dbPlateOuter" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#67e8f9" />
                            <stop offset="45%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#1e40af" />
                          </linearGradient>
                          <linearGradient id="dbPlateSide" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#0e7490" />
                            <stop offset="100%" stopColor="#1e1b4b" />
                          </linearGradient>
                          <linearGradient id="dbChromeBar" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f8fafc" />
                            <stop offset="45%" stopColor="#94a3b8" />
                            <stop offset="100%" stopColor="#334155" />
                          </linearGradient>
                        </defs>
                        <rect x="4" y="27" width="5" height="10" rx="2" fill="url(#dbChromeBar)" />
                        <rect x="9" y="18" width="7" height="28" rx="3" fill="url(#dbPlateSide)" />
                        <rect x="8" y="18" width="6" height="28" rx="3" fill="url(#dbPlateOuter)" />
                        <rect x="16" y="13" width="8" height="38" rx="3.5" fill="url(#dbPlateSide)" />
                        <rect x="15" y="13" width="7" height="38" rx="3.5" fill="url(#dbPlateOuter)" />
                        <rect x="22" y="28" width="20" height="8" rx="2" fill="url(#dbChromeBar)" />
                        <rect x="41" y="13" width="8" height="38" rx="3.5" fill="url(#dbPlateSide)" />
                        <rect x="40" y="13" width="7" height="38" rx="3.5" fill="url(#dbPlateOuter)" />
                        <rect x="49" y="18" width="7" height="28" rx="3" fill="url(#dbPlateSide)" />
                        <rect x="48" y="18" width="6" height="28" rx="3" fill="url(#dbPlateOuter)" />
                        <rect x="55" y="27" width="5" height="10" rx="2" fill="url(#dbChromeBar)" />
                      </svg>
                    </div>
                    <div className="space-y-1 text-xs leading-relaxed text-slate-700 text-left">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          Versión Actual: V.2.7.2
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full font-semibold bg-indigo-100 text-indigo-800 border border-indigo-200">
                          Video Demo Actualizado
                        </span>
                      </div>
                      <p>
                        Incluye <strong className="text-slate-900">Turnos de Caja con Arqueo Ciego</strong>, <strong className="text-slate-900">Lector de Huella USB (DigitalPersona 4500 y ZKTeco ZK9500)</strong>, <strong className="text-slate-900">Importación Masiva desde Excel</strong> y tickets con logotipo por WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Lector de Huella Recomendado */}
                <div className="rounded-2xl border border-blue-200/90 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Fingerprint className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-700 text-left">
                      <h2 className="font-extrabold text-slate-900 text-sm">
                        Lectores de Huella Recomendados (Ya programados y listos para usar):
                      </h2>
                      <p>
                        <strong className="text-blue-700 font-bold">HID DigitalPersona U.are.U 4500 (USB, luz azul)</strong> y <strong className="text-blue-700 font-bold">ZKTeco ZK9500 (USB)</strong> — El instalador ya incluye ambos controladores oficiales con detección automática para registrar huellas e identificar socios en recepción en menos de 1 segundo.
                      </p>
                      <p className="text-slate-600 pt-1 border-t border-slate-100">
                        <strong className="text-slate-900">¿Aún no tienes lector?</strong> Puedes empezar hoy mismo usando <strong className="text-slate-800">Clave PIN, código de barras o tarjeta RFID</strong>, y conectar el lector cuando lo adquieras.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
        <section className="space-y-6 text-center md:text-left w-full">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            {sistema.esGratis ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                Herramienta Gratuita
              </span>
            ) : !isTallerSystem ? (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">
                <Zap className="w-3.5 h-3.5 text-indigo-600" />
                Sistema Profesional
              </span>
            ) : null}

            {isTallerSystem && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <WifiOff className="w-3.5 h-3.5" /> 100% Offline
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  <QrCode className="w-3.5 h-3.5" /> Red LAN & QR
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                  <Lock className="w-3.5 h-3.5" /> Licencia Vitalicia
                </span>
              </>
            )}

            {isMiCartera && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <WifiOff className="w-3.5 h-3.5" /> 100% Offline
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> App Android (.apk)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                  <Lock className="w-3.5 h-3.5" /> 30 Días Gratis · Licencia Vitalicia
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                  <RefreshCw className="w-3.5 h-3.5" /> Actualizaciones Automáticas
                </span>
              </>
            )}

            {isInventario360 && (
              <>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <WifiOff className="w-3.5 h-3.5" /> 100% Offline
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> App Android (.apk)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  <QrCode className="w-3.5 h-3.5" /> Ventas, Inventario y Créditos
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight min-w-0">
              {sistema.nombre}
            </h1>

            {/* Lado derecho: Botón de Descarga Superior + Tarjeta de Precio (o solo botón si es gratuito) */}
            {!sistema.esGratis ? (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                {sistema.downloadUrl && (
                  <HeaderDownloadButton
                    downloadUrl={sistema.downloadUrl}
                    sistemaSlug={sistema.slug}
                    sistemaNombre={sistema.nombre}
                    label={
                      isTallerSystem
                        ? "Descargar FixPOS Pro Demo"
                        : isMiCartera
                        ? "Descargar Mi cartera APK"
                        : "Descargar GymWeb Demo"
                    }
                    sublabel={
                      isTallerSystem
                        ? "Instalador Windows (.exe) · Prueba 7 Días"
                        : isMiCartera
                        ? "App Android (.apk) · Prueba 30 Días Gratis"
                        : "Instalador Windows (.zip) · v2.7.0 · Sin fecha límite"
                    }
                    color="indigo"
                  />
                )}
                <div className="shrink-0 text-center md:text-right bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">
                    {sistema.etiquetaPrecio ? `${sistema.etiquetaPrecio} · Único Pago` : 'Único Pago'}
                  </span>
                  <div className="flex items-baseline justify-center md:justify-end gap-2 my-0.5">
                    {sistema.precioAnterior && (
                      <span className="text-base text-slate-400 line-through font-semibold">
                        {sistema.precioAnterior}
                      </span>
                    )}
                    <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                      {sistema.precio}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 block">Sin mensualidades ni rentas</span>
                </div>
              </div>
            ) : sistema.downloadUrl ? (
              <div className="shrink-0 flex justify-center md:justify-end">
                <HeaderDownloadButton
                  downloadUrl={sistema.downloadUrl}
                  sistemaSlug={sistema.slug}
                  sistemaNombre={sistema.nombre}
                  label={isInventario360 ? "Descargar INVENTARIO 360 APK" : "Descargar Cotizador Gratis"}
                  sublabel={isInventario360 ? "App Android (.apk) · 100% Gratis" : "Instalador Windows (.exe) · 100% Sin Costo"}
                />
              </div>
            ) : null}
          </div>

          {/* Texto Informativo de Prueba Gratuita & Listo para Usar */}
          <div className="space-y-4 my-6 text-slate-700 text-base leading-relaxed max-w-4xl">
            {isInventario360 ? (
              <>
                <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    App Android 100% Gratuita y Sin Internet para tu Negocio.
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base font-medium">
                    Sin suscripciones, sin registro de cuentas y sin publicidad. Descarga el APK oficial de Solución Digital 360 y comienza a vender y controlar tu inventario en menos de 1 minuto.
                  </p>
                </div>

                <p>
                  <strong className="text-slate-900 font-semibold">INVENTARIO 360</strong> está diseñada para comerciantes, tienditas, papelerías, botanas, abarrotes y vendedores en oficinas o escuelas: vende en un toque desde su <strong className="text-slate-900 font-semibold">cuadrícula rápida con fotos</strong> o con el escáner de cámara, descuenta existencias al instante, controla <strong className="text-slate-900 font-semibold">ventas a crédito y abonos por dependencia</strong> y comparte tickets y estados de cuenta en imagen PNG directamente por WhatsApp con tu logotipo y datos bancarios para transferencia.
                </p>

                <p>
                  Funciona <strong className="text-slate-900 font-semibold">100% offline</strong> con base de datos SQLite local en tu teléfono, soporta múltiples negocios independientes, reportes PDF y Excel, respaldos portables y avisos automáticos de nuevas versiones.
                </p>
              </>
            ) : sistema.esGratis ? (
              <>
                <p>
                  <strong className="text-slate-900 font-semibold">{sistema.nombre}</strong> es un software profesional <strong className="text-slate-900 font-semibold">100% gratuito y sin costo</strong> desarrollado como un obsequio exclusivo por <strong className="text-slate-900 font-semibold">Solución Digital 360</strong> para ayudar a negocios, talleres y profesionales a formalizar sus presupuestos comerciales sin pagar costosas mensualidades.
                </p>

                <p>
                  Incluye todas las funciones completas: emite cotizaciones formales en PDF con el logotipo y datos fiscales de tu empresa, cálculo automático de impuestos / IVA por país, buscador en vivo de productos y servicios, clonación rápida de cotizaciones en 1 clic, exportación ejecutiva a Excel (.xlsx) con fórmulas dinámicas, y conexión multi-dispositivo por Wi-Fi mediante código QR.
                </p>

                <p>
                  La gran ventaja es que <strong className="text-slate-900 font-semibold">todo viene listo para usar</strong>: no necesitas configurar servidores, instalar XAMPP ni bases de datos complicadas. Simplemente descargas el instalador oficial, lo ejecutas en tu computadora con Windows y comienzas a cotizar de inmediato.
                </p>
              </>
            ) : isTallerSystem ? (
              <>
                <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    Prueba FixPOS Pro Gratis por 7 Días con todas sus funciones habilitadas.
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base font-medium">
                    Sin tarjeta de crédito, sin compromisos y con la posibilidad de conservar todos tus registros al activar tu licencia definitiva.
                  </p>
                </div>

                <p>
                  Evalúa el sistema directamente desde tu computadora con una <strong className="text-slate-900 font-semibold">prueba gratuita de 7 días con todas las funciones activas</strong> antes de adquirir la licencia. Puedes realizar operaciones con registros reales, capturar clientes, registrar reparaciones, usar el punto de venta y hasta imprimir tickets para que compruebes que se adapta al 100% a tus necesidades.
                </p>

                <p>
                  La gran ventaja es que <strong className="text-slate-900 font-semibold">todo viene listo para usar</strong>: no necesitas configurar servidores, instalar bases de datos ni realizar procesos técnicos complicados. Simplemente instalas el sistema, ingresas tu clave de prueba y comienzas a trabajar de inmediato.
                </p>
              </>
            ) : isMiCartera ? (
              <>
                <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    Prueba Mi cartera Gratis por 30 Días con todas sus funciones activas.
                  </h3>
                  <p className="text-slate-700 text-sm sm:text-base font-medium">
                    Sin tarjeta de crédito, sin claves iniciales y conservando el 100% de tus clientes, préstamos, pagos y configuraciones al activar tu licencia vitalicia de $1,500.00 MXN (pago único).
                  </p>
                </div>

                <p>
                  Evalúa la aplicación directamente desde tu teléfono Android durante <strong className="text-slate-900 font-semibold">30 días completos totalmente gratis</strong>: registra tus préstamos a rédito con porcentaje modificable (10%, 8%, 15% o personalizado), cobra mensual o en 2 quincenas, elige entre 3 modalidades de mora diaria, envía comprobantes con tu logo por WhatsApp y revisa tus ganancias en gráficas de pastel.
                </p>

                <p>
                  Funciona <strong className="text-slate-900 font-semibold">100% offline</strong> directamente en tu celular, sin rentas mensuales ni servidores externos, con PIN de privacidad, foto de INE/Pagaré, respaldos ZIP portables y <strong className="text-slate-900 font-semibold">actualizaciones automáticas de mejora</strong> que te avisan dentro de la propia app para actualizar en 1 toque conservando todos tus datos intactos.
                </p>
              </>
            ) : (
              <>
                <p>
                  Primero puedes probar el sistema directamente desde tu computadora con una <strong className="text-slate-900 font-semibold">prueba gratuita de 7 días con todas las funciones activas</strong> antes de adquirir la licencia. Puedes realizar operaciones con registros reales, capturar clientes, gestionar membresías o servicios, usar el punto de venta y hasta imprimir tickets para que compruebes que se adapta al 100% a tus necesidades.
                </p>

                <p>
                  Si el sistema cumple con tus expectativas y te convence su funcionamiento, se activa tu licencia vitalicia definitiva conservando todos tus datos intactos.
                </p>

                <p>
                  La gran ventaja es que <strong className="text-slate-900 font-semibold">todo viene listo para usar</strong>: no necesitas configurar servidores, instalar bases de datos ni realizar procesos técnicos complicados. Simplemente instalas el sistema, ingresas tu clave de prueba y comienzas a trabajar de inmediato.
                </p>
              </>
            )}
          </div>

          {!sistema.esGratis && (
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 shadow-lg shadow-emerald-600/20 transition-all text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isMiCartera ? 'Activar o Consultar por WhatsApp' : 'Solicitar Prueba de 7 Días'}</span>
              </a>
              <a
                href="#adquirir"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition-all text-sm shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 text-indigo-600" />
                <span>Ver Formas de Pago</span>
              </a>
            </div>
          )}</section>
        )}

        {/* MUESTRA INTERACTIVA DE CAPTURAS DE PANTALLA REALES (SOLO TALLER) */}
        {isTallerSystem && (
          <>
            <ScreenshotShowcase />
            <SupportedCategories />
            <LanAndRolesSection />
            <CurrencySelector systemName={sistema.nombre} />
          </>
        )}

        {/* BLOQUES DE CONVERSIÓN PARA GIMNASIO: 3 BENEFICIOS, TURNOS DE CAJA, IMPORTACIÓN EXCEL, PLANES, COMPARATIVA, TESTIMONIOS Y 20 PAÍSES */}
        {isGymSystem && (
          <>
            <GymCoreBenefits />
            <GymCashShiftCard />
            <GymExcelMigrationCard />
            <GymPricingPlans
              downloadUrl={sistema.downloadUrl || 'https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v2.6.9/Instalador_GymWeb_Windows_v2.7.0.zip'}
              whatsappInstallUrl={whatsappGymInstallUrl}
              whatsappBuyUrl={whatsappGymBuyUrl}
            />
            <GymVsSaasComparison />
            <GymTestimonialsSection />
            <CurrencySelector systemName="GymWeb" isGym={true} />
          </>
        )}

        {/* DEMOSTRACIÓN Y TUTORIALES (OTROS SISTEMAS; EN GYMWEB EL VIDEO ESTÁ ARRIBA DEL PLIEGUE) */}
        {!isGymSystem && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-indigo-600" />
              {isMiCartera || isInventario360 ? 'Demostración y Tutorial Interactivo Paso a Paso' : 'Demostraciones y Tutoriales en Video'}
            </h2>
            <span className="text-xs text-slate-500">
              {isMiCartera || isInventario360 ? 'Guía completa de instalación y uso' : 'Canal Oficial de YouTube'}
            </span>
          </div>

          {isMiCartera && <MiCarteraTutorial downloadUrl={sistema.downloadUrl} />}
          {isInventario360 && <Inventario360Tutorial downloadUrl={sistema.downloadUrl} />}

          {!isMiCartera && !isInventario360 && (
            <YoutubeEmbed
              videoId={sistema.videoYoutubeId}
              channelUrl={sistema.canalYoutubeUrl}
              title={`Demostración y Canal de YouTube de ${sistema.nombre}`}
            />
          )}
        </section>
        )}

        {/* TABLA COMPARATIVA ESTRATÉGICA: FIXPOS PRO VS SAAS (SOLO TALLER) */}
        {isTallerSystem && (
          <FixPosVsSaasComparison />
        )}

        {/* SECCIÓN: EL PROBLEMA QUE RESUELVE (EN GYMWEB YA SE ATACA ARRIBA CON H1 + 3 BENEFICIOS + COMPARATIVA) */}
        {!isGymSystem && (
        <section className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
          {/* Barra lateral de acento */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-orange-500 to-red-500" />

          <div className="pl-6 pr-6 py-6 sm:pl-8 sm:pr-8 sm:py-7 space-y-3">
            {/* Etiqueta */}
            <div className="inline-flex items-center gap-2 text-amber-600 font-bold text-sm bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>El Problema que Resuelve</span>
            </div>

            {/* Texto del problema */}
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-4xl">
              {sistema.problemaQueResuelve}
            </p>
          </div>
        </section>
        )}

        {/* SECCIÓN: FUNCIONES Y MÓDULOS PRINCIPALES */}
        <section className="space-y-8">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Módulos y Funciones Incluidas
            </h2>
            <p className="text-slate-600">
              Desglose detallado de las capacidades operativas del sistema.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sistema.funciones.map((funcion, index) => {
              const colonIndex = funcion.indexOf(': ');
              const hasSplit = colonIndex !== -1;
              const title = hasSplit ? funcion.substring(0, colonIndex) : `Módulo ${index + 1}`;
              const description = hasSplit ? funcion.substring(colonIndex + 2) : funcion;

              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 shrink-0 mt-0.5">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-slate-900 text-base leading-snug">
                      {title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECCIÓN: REQUISITOS TÉCNICOS */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="p-3 bg-slate-900 rounded-xl text-white">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Requisitos de Instalación e Infraestructura</h2>
              <p className="text-xs text-slate-500">Compatibilidad técnica garantizada</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sistema.requisitos.map((requisito, index) => (
              <div key={index} className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 text-slate-700 text-sm sm:text-base">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 mt-2 shrink-0" />
                <span>{requisito}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECCIÓN: PREGUNTAS FRECUENTES (FAQ) */}
        <section className="space-y-6">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Preguntas Frecuentes
            </h2>
            <p className="text-slate-600">
              Respuestas claras sobre la licencia vitalicia, instalación y soporte técnico.
            </p>
          </div>

          <FaqAccordion items={sistema.faq} />
        </section>

        {/* TARJETA CTA CON INFORMACIÓN DE PRECIOS, DESCARGAS Y BOTONES */}
        <DownloadCtaCard
          sistemaSlug={sistema.slug}
          sistemaNombre={sistema.nombre}
          whatsappUrl={whatsappUrl}
          isTallerSystem={isTallerSystem}
          megaLink="https://mega.nz"
          downloadUrl={sistema.downloadUrl}
          esGratis={sistema.esGratis}
          precio={sistema.precio}
          etiquetaPrecio={sistema.etiquetaPrecio}
        />

      </main>

      <Footer />
    </div>
  );
}
