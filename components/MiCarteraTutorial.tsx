'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Pause,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  Film,
  Layers,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface TutorialStep {
  number: number;
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
  image: string;
}

const STEPS: TutorialStep[] = [
  {
    number: 1,
    tag: 'Descarga y Bienvenida',
    title: 'Instala el APK y configura tu cartera en 1 minuto',
    summary:
      'Descarga Mi-Cartera-v1.0.1.apk en tu celular Android, acepta la instalación oficial de Solución Digital 360 y comienza tus 30 días gratis definiendo tu tasa mensual base (10% por defecto, modificable) o probando la Cartera Demo.',
    bullets: [
      'Al abrir el APK descargado, permite instalar desde Chrome si Android lo solicita y toca "Instalar de todas formas".',
      'Captura tu nombre de cartera, moneda, porcentaje de rédito mensual base y frecuencia.',
      'Incluye botón "Probar con Cartera Demo" para explorar con clientes y préstamos de ejemplo.',
    ],
    image: '/mi-cartera/step-1-bienvenida.png',
  },
  {
    number: 2,
    tag: 'Tablero Principal',
    title: 'Controla tu capital en calle y cobros pendientes',
    summary:
      'Desde la pantalla de Inicio ves en tiempo real tu capital prestado, réditos por cobrar, lo cobrado en el mes, préstamos vencidos y alertas de próximos cobros.',
    bullets: [
      '4 indicadores en vivo: Capital en calle, Rédito por cobrar, Cobrado este mes y Vencidos.',
      'Accesos rápidos de 1 toque para Nuevo préstamo, Cobrar pago y Clientes.',
      'Listado automático de préstamos vencidos y próximos a vencer en los siguientes 7 días.',
    ],
    image: '/mi-cartera/step-2-inicio.png',
  },
  {
    number: 3,
    tag: 'Nuevo Préstamo',
    title: 'Otorga préstamos con tasa modificable y quincenas',
    summary:
      'Elige al cliente (o créalo ahí mismo), define el monto, ajusta el porcentaje mensual (5%, 8%, 10%, 15% o personalizado) y decide si cobra el rédito mensual o dividido en 2 quincenas.',
    bullets: [
      'Ejemplo real en pantalla: $1,000.00 al 8% mensual ($80/mes) en forma Quincenal = $40.00 por quincena.',
      'Modalidad Rédito periódico sobre saldo (si abona a capital baja el siguiente rédito) o Plazo fijo.',
      'Resumen en vivo antes de guardar con rédito mensual, pago por periodo y mora diaria estimada.',
    ],
    image: '/mi-cartera/step-3-nuevo-prestamo.png',
  },
  {
    number: 4,
    tag: 'Detalle, Mora, Comprobantes y Foto INE',
    title: 'Cobra pagos, manda comprobantes WhatsApp y guarda el INE',
    summary:
      'En cada préstamo ves el cálculo exacto de mora diaria si hay atraso, registras pagos (Automático, Solo rédito, Capital o Personalizado), envías comprobantes PNG con tu logo y guardas foto del INE o pagaré.',
    bullets: [
      'Botón "Comprobante" para enviar tarjeta PNG del préstamo o recibo de pago directo a WhatsApp.',
      'Botón "Recordar cobro" que abre WhatsApp con un recordatorio cordial listo para enviar.',
      'Cámara integrada para adjuntar foto del INE, pagaré o garantía dentro del préstamo.',
    ],
    image: '/mi-cartera/step-4-detalle-prestamo.png',
  },
  {
    number: 5,
    tag: 'Clientes y Estado de Cuenta',
    title: 'Consulta saldos y envía Estados de Cuenta en imagen o PDF',
    summary:
      'Cada cliente tiene su expediente consolidado con todos sus préstamos activos, liquidados y pagos históricos. Envía su Estado de Cuenta en imagen PNG con tu logotipo o en PDF con un toque.',
    bullets: [
      'Filtros rápidos: Todos, Con saldo, Vencidos y Sin adeudo.',
      'Estado de cuenta consolidado listo para compartir por WhatsApp (imagen PNG o PDF).',
      'Registra teléfono, dirección, identificación y datos de aval/referencia.',
    ],
    image: '/mi-cartera/step-5-estado-cuenta.png',
  },
  {
    number: 6,
    tag: 'Reportes con Gráficas',
    title: 'Analiza tus ganancias reales con gráficas de pastel y PDF',
    summary:
      'Filtra tus resultados por Hoy, Últimos 7 días, Este mes, Mes anterior o fechas personalizadas. Visualiza en gráficas de pastel tu cartera al corriente vs. mora y tus ganancias en réditos vs. capital recuperado.',
    bullets: [
      'Gráficas tipo dona claras y precisas en pantalla.',
      'Desglose de cobros por forma de pago (Efectivo, Transferencia, Tarjeta).',
      'Exportación instantánea a Reporte PDF profesional y hoja CSV/Excel.',
    ],
    image: '/mi-cartera/step-6-reportes.png',
  },
  {
    number: 7,
    tag: 'Configuración, 3 Modos de Mora y PIN',
    title: 'Adapta la mora a tu criterio y protege tu cartera con PIN',
    summary:
      'Elige en Configuración cómo cobrar los días de atraso (interés sobre rédito vencido, interés diario sobre capital o sin mora), activa un PIN de privacidad y respalda todo en archivo ZIP.',
    bullets: [
      '3 modalidades de mora configurables según el criterio de cada prestamista.',
      'PIN de privacidad opcional (4 a 6 dígitos) y Respaldos ZIP portables.',
      'Al terminar tus 30 días gratis, activas tu licencia vitalicia ($1,500.00 MXN pago único) sin perder ningún dato.',
    ],
    image: '/mi-cartera/step-7-configuracion.png',
  },
];

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function MiCarteraTutorial({ downloadUrl }: { downloadUrl?: string }) {
  const [mode, setMode] = useState<'video' | 'steps'>('video');
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleVideoPlay = () => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (!v || !a) return;
    if (v.paused) {
      if (v.duration && v.currentTime >= v.duration - 0.3) {
        v.currentTime = 0;
        a.currentTime = 0;
      } else {
        a.currentTime = v.currentTime;
      }
      a.muted = muted;
      a.volume = 1;
      // Al dar Play, siempre arranca el audio automáticamente junto con el video
      void a.play().catch(() => undefined);
      void v.play().catch(() => undefined);
      setVideoPlaying(true);
    } else {
      v.pause();
      a.pause();
      setVideoPlaying(false);
    }
  };

  const toggleMute = () => {
    const a = audioRef.current;
    const next = !muted;
    setMuted(next);
    if (a) {
      a.muted = next;
      if (!next && videoPlaying && a.paused && videoRef.current) {
        a.currentTime = videoRef.current.currentTime;
        void a.play().catch(() => undefined);
      }
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    const a = audioRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const nextTime = frac * v.duration;
    v.currentTime = nextTime;
    if (a) a.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  useEffect(() => {
    if (mode !== 'video') {
      videoRef.current?.pause();
      audioRef.current?.pause();
      setVideoPlaying(false);
    }
  }, [mode]);

  useEffect(() => {
    if (mode !== 'steps' || !playing) return;
    const t = setInterval(() => {
      setIdx((v) => (v + 1) % STEPS.length);
    }, 5500);
    return () => clearInterval(t);
  }, [mode, playing]);

  const step = STEPS[idx]!;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
      {/* Encabezado y switch Video Real vs Tutorial Interactivo */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Demostración Real en Celular
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Video Real y Tutorial Paso a Paso de Mi cartera
          </h3>
        </div>

        <div className="inline-flex bg-slate-100 p-1 rounded-2xl self-start md:self-auto">
          <button
            type="button"
            onClick={() => {
              setMode('video');
              setPlaying(false);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'video' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Film className="w-4 h-4" /> Video Real
          </button>
          <button
            type="button"
            onClick={() => setMode('steps')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'steps' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" /> Paso a Paso (7 pantallas)
          </button>
        </div>
      </div>

      {mode === 'video' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Marco de celular con el VIDEO REAL de la app + audio automático al dar Play */}
          <div className="lg:col-span-5 flex flex-col items-center gap-3">
            <div className="w-full max-w-[310px] rounded-[36px] border-[8px] border-slate-900 bg-slate-950 shadow-2xl overflow-hidden relative">
              <div className="h-5 bg-slate-900 flex items-center justify-center">
                <div className="w-16 h-1.5 rounded-full bg-slate-700" />
              </div>
              <div className="relative">
                <video
                  ref={videoRef}
                  className="w-full h-auto block bg-slate-950 cursor-pointer"
                  muted
                  playsInline
                  preload="metadata"
                  poster="/mi-cartera/step-1-bienvenida.png"
                  onClick={toggleVideoPlay}
                  onLoadedMetadata={() => {
                    if (videoRef.current?.duration) setDuration(videoRef.current.duration);
                  }}
                  onTimeUpdate={() => {
                    if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
                  }}
                  onEnded={() => {
                    audioRef.current?.pause();
                    setVideoPlaying(false);
                  }}
                >
                  <source src="/mi-cartera/demo-mi-cartera.webm" type="video/webm" />
                </video>

                {!videoPlaying && (
                  <button
                    type="button"
                    onClick={toggleVideoPlay}
                    aria-label="Reproducir demostración con audio"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/35 hover:bg-slate-950/45 transition-colors cursor-pointer"
                  >
                    <span className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/30">
                      <Play className="w-7 h-7 ml-1" />
                    </span>
                    <span className="mt-3 px-3.5 py-1.5 rounded-full bg-slate-950/80 text-white text-xs font-bold">
                      Ver video tutorial con audio
                    </span>
                  </button>
                )}
              </div>

              {/* Controles unificados (Play/Pausa + Progreso clicable + Tiempo + Volumen) */}
              <div className="bg-slate-900 px-3 py-2.5 flex items-center gap-2 text-white">
                <button
                  type="button"
                  onClick={toggleVideoPlay}
                  aria-label={videoPlaying ? 'Pausar' : 'Reproducir'}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                >
                  {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <div
                  onClick={handleSeek}
                  className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden cursor-pointer"
                  title="Saltar a este punto"
                >
                  <div
                    className="h-full bg-indigo-400 transition-all duration-150"
                    style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono text-slate-300 shrink-0">
                  {formatSec(currentTime)}/{formatSec(duration)}
                </span>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Activar audio' : 'Silenciar'}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    !muted ? 'bg-emerald-500 text-white' : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {!muted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
              </div>
              <audio ref={audioRef} src="/mi-cartera/demo-mi-cartera-audio.mp3" preload="auto" />
            </div>
          </div>

          {/* Explicación y accesos rápidos */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <Smartphone className="w-4 h-4" /> Recorrido grabado directo desde la app real
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              Mira cómo funciona Mi cartera en tu teléfono Android
            </h4>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              En este recorrido real puedes ver desde la pantalla de bienvenida y la carga de la Cartera Demo, hasta el registro de un préstamo al <strong>8% mensual en 2 quincenas ($40.00)</strong>, el cálculo automático de mora diaria, el Estado de Cuenta por cliente, las gráficas de pastel en Reportes y las 3 modalidades de mora en Configuración.
            </p>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                Cómo instalarla en tu Android en 30 segundos:
              </div>
              <ol className="text-sm text-slate-700 space-y-1.5 list-decimal pl-5">
                <li>Toca <strong>Descargar Mi cartera APK</strong> y abre el archivo descargado.</li>
                <li>Si Android solicita permiso para instalar desde Chrome, actívalo (solo 1 vez).</li>
                <li>Si aparece Play Protect, toca <strong>Más detalles → Instalar de todas formas</strong>. ¡Listo! Disfruta tus <strong>30 días gratis</strong>.</li>
              </ol>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {downloadUrl && (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                >
                  <Download className="w-4 h-4" /> Descargar Mi cartera APK (30 días gratis)
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  setMode('steps');
                  setIdx(0);
                  setPlaying(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Play className="w-4 h-4 text-indigo-600" /> Ver guía interactiva paso a paso
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Selector de pasos + botón Play/Pausa */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {STEPS.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => {
                    setIdx(i);
                    setPlaying(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    i === idx ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Paso {s.number}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pausar presentación' : 'Reproducir automático'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Marco de celular con CAPTURA REAL HD */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[300px] rounded-[36px] border-[8px] border-slate-900 bg-slate-950 shadow-2xl overflow-hidden">
                <div className="h-5 bg-slate-900 flex items-center justify-center">
                  <div className="w-16 h-1.5 rounded-full bg-slate-700" />
                </div>
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Explicación del paso */}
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

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => {
                    setPlaying(false);
                    setIdx((v) => Math.max(0, v - 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Anterior
                </button>
                {idx < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setIdx((v) => Math.min(STEPS.length - 1, v + 1));
                    }}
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
          </div>
        </div>
      )}
    </div>
  );
}
