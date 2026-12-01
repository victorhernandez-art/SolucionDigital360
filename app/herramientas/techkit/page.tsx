import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TechKitDownloadBox from '@/components/TechKitDownloadBox';
import HeaderDownloadButton from '@/components/HeaderDownloadButton';
import YoutubeEmbed from '@/components/YoutubeEmbed';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Activity,
  Trash2,
  FolderCog,
  Shield,
  Globe,
  RefreshCw,
  Wrench,
  Usb,
  Moon,
  Sparkles,
  FolderDown,
  PlayCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'TechKit v1.0.0 — Suite de Diagnóstico, Optimización y Reparación de Windows | Solución Digital 360',
  description:
    'Descarga gratis TechKit v1.0.0 para Windows: limpia archivos temporales, monitorea el rendimiento, optimiza privacidad, diagnostica red, repara Windows y recupera memorias USB con virus sin usar comandos.',
};

const DOWNLOAD_TECHKIT_URL =
  'https://github.com/victorhernandez-art/SolucionDigital360/releases/download/TechKit/TechKit.exe';

const MODULOS = [
  {
    icon: Cpu,
    bg: 'bg-blue-50 text-blue-600',
    titulo: 'Info del Sistema',
    subtitulo: 'Inventario completo de hardware y SO',
    descripcion:
      'Consulta al instante procesador, memoria RAM, almacenamiento, placa base, versión exacta de Windows y arquitectura de tu equipo.',
  },
  {
    icon: Activity,
    bg: 'bg-indigo-50 text-indigo-600',
    titulo: 'Rendimiento en Vivo',
    subtitulo: 'Monitoreo en tiempo real',
    descripcion:
      'Supervisa el consumo de CPU, RAM y discos en vivo para identificar cuellos de botella y procesos que alientan tu computadora.',
  },
  {
    icon: Trash2,
    bg: 'bg-emerald-50 text-emerald-600',
    titulo: 'Limpieza del Sistema',
    subtitulo: 'Libera espacio de forma segura',
    descripcion:
      'Elimina archivos temporales de Windows, caché acumulada, papelera y residuos de navegadores para recuperar gigabytes en segundos.',
  },
  {
    icon: FolderCog,
    bg: 'bg-amber-50 text-amber-600',
    titulo: 'Limpieza de Registro',
    subtitulo: 'Mantenimiento del Registro de Windows',
    descripcion:
      'Detecta y limpia entradas obsoletas o rotas del registro para mantener la estabilidad del sistema operativo sin complicaciones.',
  },
  {
    icon: Shield,
    bg: 'bg-purple-50 text-purple-600',
    titulo: 'Privacidad',
    subtitulo: 'Control de telemetría de Windows',
    descripcion:
      'Desactiva telemetría innecesaria, rastreo en segundo plano y funciones intrusivas de Windows con interruptores claros de 1 clic.',
  },
  {
    icon: Globe,
    bg: 'bg-sky-50 text-sky-600',
    titulo: 'Diagnóstico de Red',
    subtitulo: 'Solución de fallos de Internet y DNS',
    descripcion:
      'Ejecuta pruebas de conectividad, limpia la caché DNS, renueva IP y restablece adaptadores de red cuando tu conexión falla.',
  },
  {
    icon: RefreshCw,
    bg: 'bg-teal-50 text-teal-600',
    titulo: 'Windows Update',
    subtitulo: 'Gestión y reparación de actualizaciones',
    descripcion:
      'Limpia la caché de Windows Update y repara componentes bloqueados cuando las actualizaciones se quedan congeladas o marcan error.',
  },
  {
    icon: Wrench,
    bg: 'bg-orange-50 text-orange-600',
    titulo: 'Reparación de Windows',
    subtitulo: 'SFC / DISM sin escribir comandos',
    descripcion:
      'Ejecuta herramientas oficiales de verificación y reparación de archivos dañados de Windows desde una interfaz visual guiada.',
  },
  {
    icon: Usb,
    bg: 'bg-rose-50 text-rose-600',
    titulo: 'Reparar USB con Virus',
    subtitulo: 'Recupera archivos ocultos',
    descripcion:
      'Elimina virus de accesos directos (.lnk, autorun.inf y carpetas ocultas) en memorias USB y restaura todos tus documentos visibles.',
  },
];

export default function TechKitPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col justify-between">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        {/* Breadcrumb y Navegación de regreso */}
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Link
            href="/#herramientas-gratuitas"
            className="inline-flex items-center gap-1.5 hover:text-blue-600 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a Herramientas Gratuitas</span>
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-slate-800 font-semibold truncate">TechKit v1.0.0</span>
        </div>

        {/* Encabezado Principal */}
        <div className="text-center sm:text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200/80 shadow-sm">
            <Wrench className="w-3.5 h-3.5 text-blue-600" />
            <span>Herramienta Propia Gratuita · Suite Todo en Uno para Windows</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 max-w-3xl">
              <div className="hidden sm:flex p-2 bg-white border border-slate-200 rounded-2xl shadow-sm shrink-0 items-center justify-center">
                <Image
                  src="/icon.png"
                  alt="TechKit — Solución Digital 360"
                  width={56}
                  height={56}
                  className="w-12 h-12 object-contain"
                  unoptimized
                />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  TechKit — Diagnóstico, Optimización y Reparación de Windows
                </h1>
                <p className="text-xs font-bold text-blue-600 mt-1 uppercase tracking-wider">
                  Versión 1.0.0 Oficial · Desarrollado por Solución Digital 360
                </p>
              </div>
            </div>

            <div className="shrink-0 flex justify-center lg:justify-end">
              <HeaderDownloadButton
                targetModalEvent="sd360_open_modal_techkit"
                sistemaSlug="techkit"
                sistemaNombre="TechKit v1.0.0"
                label="Descargar TechKit Gratis"
                sublabel="Ejecutable Windows (.EXE · 26 MB) · 100% Sin Costo"
                color="blue"
              />
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Una suite de escritorio diseñada para técnicos y usuarios de Windows que reúne en un solo lugar{' '}
            <strong className="text-slate-900">9 módulos esenciales de mantenimiento, diagnóstico, privacidad y reparación</strong>.
            Limpia el sistema, monitorea el rendimiento, diagnostica la red, repara Windows y recupera memorias USB dañadas por virus —{' '}
            <strong className="text-slate-900">sin necesidad de escribir comandos</strong> y con soporte nativo para{' '}
            <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
              <Moon className="w-3.5 h-3.5 text-blue-600" /> Modo Claro y Modo Oscuro
            </span>.
          </p>
        </div>

        {/* Video Tutorial Oficial en YouTube */}
        <section aria-labelledby="video-tutorial-techkit" className="space-y-4">
          <div className="text-center sm:text-left space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
              <PlayCircle className="w-4 h-4" />
              <span>Video Tutorial Oficial en YouTube</span>
            </div>
            <h2 id="video-tutorial-techkit" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Conoce TechKit v1.0.0 en Acción Paso a Paso
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
              Mira el recorrido completo de todos los módulos, cómo ejecutar la limpieza y cómo reparar Windows o memorias USB de forma segura.
            </p>
          </div>

          <YoutubeEmbed
            videoId="zowaBGRYz4s"
            title="Video Tutorial Oficial de TechKit v1.0.0 — Solución Digital 360"
          />
        </section>

        {/* Caja de Descarga Principal */}
        <TechKitDownloadBox downloadUrl={DOWNLOAD_TECHKIT_URL} />

        {/* ========================================================================= */}
        {/* 🛠️ LOS 9 MÓDULOS DE TECHKIT v1.0.0                                       */}
        {/* ========================================================================= */}
        <section aria-labelledby="modulos-techkit-titulo" className="space-y-6">
          <div className="text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Sparkles className="w-4 h-4" />
              <span>9 Módulos Integrados</span>
            </div>
            <h2 id="modulos-techkit-titulo" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Todo lo que Incluye TechKit en una Sola Ventana
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
              Navegación lateral intuitiva con acceso directo a cada herramienta de soporte técnico y mantenimiento preventivo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MODULOS.map((modulo) => {
              const Icon = modulo.icon;
              return (
                <div
                  key={modulo.titulo}
                  className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow space-y-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${modulo.bg} shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {modulo.titulo}
                      </h3>
                      <p className="text-xs text-slate-500">{modulo.subtitulo}</p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {modulo.descripcion}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 📥 CÓMO EJECUTAR TECHKIT EN WINDOWS                                       */}
        {/* ========================================================================= */}
        <section aria-labelledby="pasos-uso-techkit" className="space-y-6">
          <div className="text-center sm:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600">
              <FolderDown className="w-4 h-4" />
              <span>Guía Rápida de Inicio</span>
            </div>
            <h2 id="pasos-uso-techkit" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Cómo Descargar y Ejecutar TechKit en Windows
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Paso 1 */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <h3 className="font-bold text-slate-900 text-base">Descargar el Archivo</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Descarga el ejecutable oficial{' '}
                <code className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60 font-mono text-xs font-semibold">
                  TechKit.exe
                </code>{' '}
                (26.2 MB) desde cualquiera de los dos botones de descarga de esta página.
              </p>
            </div>

            {/* Paso 2: SmartScreen */}
            <div className="bg-sky-50/80 border border-sky-200 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-sky-200 text-sky-800 font-bold text-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <h3 className="font-bold text-slate-900 text-base">Aviso de SmartScreen</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Si Windows muestra la ventana <em>&quot;Windows protegió su PC&quot;</em>, haz clic en{' '}
                <strong>&quot;Más información&quot;</strong> y luego en <strong>&quot;Ejecutar de todas formas&quot;</strong>.
              </p>
            </div>

            {/* Paso 3: Ejecutar como Administrador */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <h3 className="font-bold text-slate-900 text-base">Ejecutar como Administrador</h3>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Haz clic derecho sobre <strong>TechKit.exe</strong> → <strong>&quot;Ejecutar como administrador&quot;</strong> y selecciona cualquier módulo del panel izquierdo para comenzar.
              </p>
            </div>
          </div>
        </section>

        {/* Requisitos del Sistema */}
        <section className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Requisitos del Sistema para TechKit v1.0.0</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span><strong>Sistema Operativo:</strong> Windows 10 u 11 (64 bits)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span><strong>Permisos:</strong> Cuenta con privilegios de Administrador</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span><strong>Memoria RAM:</strong> 2 GB mínimo (4 GB recomendado)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span><strong>Almacenamiento:</strong> 50 MB libres (no requiere dependencias externas)</span>
            </li>
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
