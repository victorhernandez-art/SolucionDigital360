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
    title: 'Instala el APK y configura tu negocio en 1 minuto',
    summary:
      'Descarga inventario360-1.1.10.apk en tu celular Android, acepta la instalación oficial de Solución Digital 360 y crea tu primer negocio o explora con un Negocio DEMO que puedes eliminar cuando quieras.',
    bullets: [
      '100% gratuito, sin registro de cuentas, sin publicidad y sin rentas mensuales.',
      'Incluye botón "Explorar con un negocio DEMO" con productos y ventas de ejemplo, eliminable sin afectar tus datos reales.',
      'Funciona completamente sin internet; toda tu información vive en tu teléfono.',
    ],
    image: '/inventario-360/step-1-bienvenida.png',
  },
  {
    number: 2,
    tag: 'Tablero Principal',
    title: 'Controla tus ventas, existencias y saldos por cobrar',
    summary:
      'Desde la pantalla de Inicio consultas al instante las ventas del día, ingresos, ganancia bruta estimada, alertas de stock bajo, agotados y el total por cobrar a tus clientes.',
    bullets: [
      'Indicadores en vivo: Ventas de hoy, Ingresos, Ganancia bruta estimada, Stock bajo, Agotados y Por cobrar.',
      'Accesos rápidos de 1 toque a Nueva venta, Clientes y crédito, Registrar producto, Inventario y Escáner.',
      'Gráfica de ventas de los últimos 7 días y alertas automáticas de reabastecimiento.',
    ],
    image: '/inventario-360/step-2-inicio.png',
  },
  {
    number: 3,
    tag: 'Punto de Venta Rápido',
    title: 'Vende con 1 toque sin pegar códigos de barras ni QR',
    summary:
      'En Nueva Venta tienes una cuadrícula visual con foto, filtros por categoría y los productos más vendidos primero. Ideal para botanas, tamales, papelería o abarrotes, además de escáner con cámara y pitido.',
    bullets: [
      'Cuadrícula de venta rápida: un toque suma al carrito y muestra cuántas piezas llevas.',
      'Escáner con cámara integrado (códigos de barras y QR propio) con pitido de confirmación y protección anti-duplicados.',
      'Soporta descuentos por producto o generales, efectivo con cálculo de cambio, transferencia, tarjeta y venta a crédito.',
    ],
    image: '/inventario-360/step-3-venta-rapida.png',
  },
  {
    number: 4,
    tag: 'Comprobantes para WhatsApp',
    title: 'Envía tickets modernos en imagen PNG directos al chat',
    summary:
      'Al confirmar una venta el inventario se descuenta automáticamente y se genera un comprobante moderno con tu logotipo, teléfono y datos bancarios para transferencia, listo para verse al instante en WhatsApp.',
    bullets: [
      'Se comparte como imagen PNG de alta legibilidad que el cliente ve directo en el chat sin abrir archivos PDF.',
      'Incluye logotipo de tu negocio, folio, fecha, productos, total destacado y tus datos bancarios para transferencia.',
      'También permite guardar el comprobante en PDF o cancelar ventas devolviendo existencias automáticamente.',
    ],
    image: '/inventario-360/step-4-ticket-whatsapp.png',
  },
  {
    number: 5,
    tag: 'Créditos, Dependencias y Abonos',
    title: 'Vende a crédito por área y lleva abonos hasta $0.00',
    summary:
      'Organiza a tus clientes por dependencia o área (escuelas, oficinas, departamentos), vende fiado con o sin pago inicial, registra abonos parciales y envía su Estado de Cuenta con productos y pagos en imagen PNG.',
    bullets: [
      'Filtro por Dependencia/Área + buscador por nombre para encontrar clientes al instante al vender a crédito.',
      'Los abonos descuentan primero las compras más antiguas hasta dejar el saldo en $0.00 (con anulación por error).',
      'Comprobante de abono y Estado de Cuenta detallado (productos + abonos) en imagen PNG para WhatsApp.',
    ],
    image: '/inventario-360/step-5-credito-abonos.png',
  },
  {
    number: 6,
    tag: 'Reportes y Valoración',
    title: 'Analiza ganancias, métodos de pago y valor de tu inventario',
    summary:
      'Consulta tus resultados por Hoy, Ayer, 7 días, Este mes, Mes anterior o fechas personalizadas. Revisa ganancia bruta, crédito otorgado, abonos cobrados y exporta todo a PDF o Excel (CSV).',
    bullets: [
      'Resumen de ventas con costo histórico de mercancía y ganancia bruta estimada.',
      'Sección dedicada de Crédito y abonos: crédito otorgado, abonos cobrados y saldo por cobrar hoy.',
      'Valoración de inventario por categoría, productos sin movimiento y exportación a PDF y CSV/Excel.',
    ],
    image: '/inventario-360/step-6-reportes.png',
  },
  {
    number: 7,
    tag: 'Personalización y Respaldos',
    title: 'Personaliza tu logotipo, datos bancarios y respalda tus datos',
    summary:
      'Configura varios negocios en el mismo teléfono, agrega tu logotipo, banco y número de cuenta/tarjeta para tus tickets, crea respaldos portables (.i360bak) y recibe avisos automáticos de nuevas versiones.',
    bullets: [
      'Datos para transferencia (Banco, Cuenta/Tarjeta/CLABE y Titular) visibles debajo del teléfono en cada ticket.',
      'Respaldos completos (.i360bak) con fotos y base de datos que puedes guardar en Drive o WhatsApp.',
      'Comprobación automática de nuevas versiones desde GitHub Releases sin perder ninguno de tus datos.',
    ],
    image: '/inventario-360/step-7-configuracion.png',
  },
];

function formatSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function Inventario360Tutorial({ downloadUrl }: { downloadUrl?: string }) {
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
      // Al dar Play, arranca automáticamente el audio en español junto con el video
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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Demostración Real en Celular
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Video Real y Tutorial Paso a Paso de INVENTARIO 360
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
              mode === 'video' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Film className="w-4 h-4" /> Video Real
          </button>
          <button
            type="button"
            onClick={() => setMode('steps')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              mode === 'steps' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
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
                  poster="/inventario-360/step-1-bienvenida.png"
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
                  <source src="/inventario-360/demo-inventario-360.webm" type="video/webm" />
                </video>

                {!videoPlaying && (
                  <button
                    type="button"
                    onClick={toggleVideoPlay}
                    aria-label="Reproducir demostración con audio"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/35 hover:bg-slate-950/45 transition-colors cursor-pointer"
                  >
                    <span className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl ring-4 ring-white/30">
                      <Play className="w-7 h-7 ml-1" />
                    </span>
                    <span className="mt-3 px-3.5 py-1.5 rounded-full bg-slate-950/80 text-white text-xs font-bold">
                      Ver video tutorial con audio
                    </span>
                  </button>
                )}
              </div>

              {/* Controles unificados */}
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
                    className="h-full bg-blue-400 transition-all duration-150"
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
              <audio ref={audioRef} src="/inventario-360/demo-inventario-360-audio.mp3" preload="auto" />
            </div>
          </div>

          {/* Explicación y accesos rápidos */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Smartphone className="w-4 h-4" /> Recorrido grabado directo desde la app real
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              Mira cómo funciona INVENTARIO 360 en tu teléfono Android
            </h4>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              En este recorrido real verás desde la creación rápida de tu negocio o el modo DEMO, hasta la <strong>cuadrícula de venta rápida sin códigos</strong>, el envío del <strong>comprobante PNG real directo al chat de WhatsApp</strong>, el control de <strong>créditos y abonos por dependencia</strong>, los reportes PDF/Excel y la personalización de tu logotipo y datos bancarios para transferencia.
            </p>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                Cómo instalarla en tu Android en 30 segundos:
              </div>
              <ol className="text-sm text-slate-700 space-y-1.5 list-decimal pl-5">
                <li>Toca <strong>Descargar INVENTARIO 360 APK</strong> y abre el archivo descargado.</li>
                <li>Si Android solicita permiso para instalar desde Chrome, actívalo (solo 1 vez).</li>
                <li>Si aparece Play Protect, toca <strong>Más detalles → Instalar de todas formas</strong>. ¡Listo! Empieza a vender sin internet.</li>
              </ol>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {downloadUrl && (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                >
                  <Download className="w-4 h-4" /> Descargar INVENTARIO 360 APK (Gratis)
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
                <Play className="w-4 h-4 text-blue-600" /> Ver guía interactiva paso a paso
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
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
                    i === idx ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[300px] rounded-[36px] border-[8px] border-slate-900 bg-slate-950 shadow-2xl overflow-hidden">
                <div className="h-5 bg-slate-900 flex items-center justify-center">
                  <div className="w-16 h-1.5 rounded-full bg-slate-700" />
                </div>
                <img src={step.image} alt={step.title} className="w-full h-auto block" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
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
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-sm cursor-pointer"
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
                    <Download className="w-4 h-4" /> Descargar INVENTARIO 360 APK (Gratis)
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
