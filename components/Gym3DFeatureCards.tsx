'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Maximize2, X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

export interface GymFeatureCard {
  id: string;
  tag: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
}

const gymFeatures: GymFeatureCard[] = [
  {
    id: 'login',
    tag: 'Control por Usuario',
    title: 'Acceso con Contraseña para Dueño y Recepción',
    badge: 'Permisos y Cero Robos',
    description: 'Cada empleado entra con su propio usuario y contraseña. Solo el dueño puede ver ganancias totales, editar cobros o eliminar movimientos en caja.',
    image: '/gym/gym-login.png',
    alt: 'Pantalla de acceso por usuario para dueño y recepcionistas en GymWeb'
  },
  {
    id: 'socios',
    tag: 'Cobranza y Deudores',
    title: 'Directorio de Socios y Avisos por WhatsApp',
    badge: 'WhatsApp en 1 Clic',
    description: 'Filtra al instante quién está vencido o tiene saldo pendiente, manda recordatorios y comprobantes de pago por WhatsApp en 1 clic y exporta listas a Excel.',
    image: '/gym/gym-socios.png',
    alt: 'Control de socios con cobranza por WhatsApp y deudores en GymWeb'
  },
  {
    id: 'red-lan',
    tag: 'Control desde tu Celular',
    title: 'Conecta tu Celular o Tablet por Wi-Fi',
    badge: '100% Sin Internet',
    description: 'Escanea un código QR desde tu celular Android o iPhone dentro del gimnasio para registrar visitas, cobrar y revisar tu caja en vivo sin necesitar internet.',
    image: '/gym/gym-red-lan.png',
    alt: 'Conexión desde celular por Wi-Fi y código QR en GymWeb'
  }
];

interface Gym3DFeatureCardsProps {
  isDetailPage?: boolean;
}

export default function Gym3DFeatureCards({ isDetailPage = false }: Gym3DFeatureCardsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [modalImage, setModalImage] = useState<GymFeatureCard | null>(null);

  const activeFeature = gymFeatures[activeIndex];

  // Cerrar modal al presionar tecla ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCardClick = (clickedIndex: number) => {
    if (clickedIndex === activeIndex) {
      // Si hace clic en la carta frontal, pasa fluidamente a la siguiente
      setActiveIndex((prev) => (prev + 1) % gymFeatures.length);
    } else {
      // Si hace clic en una carta lateral, la trae al frente
      setActiveIndex(clickedIndex);
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gymFeatures.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gymFeatures.length - 1 : prev - 1));
  };

  return (
    <div className={`w-full select-none ${isDetailPage ? 'max-w-5xl mx-auto py-6 md:py-8' : 'my-3'}`}>
      {/* Encabezado elegante y espacioso */}
      <div className="flex items-center justify-between mb-4 md:mb-6 px-1 sm:px-2">
        <div className="inline-flex items-center gap-2">
          <Sparkles className={`${isDetailPage ? 'w-5 h-5 text-cyan-600' : 'w-3.5 h-3.5 text-cyan-600'}`} />
          <h3 className={`${isDetailPage ? 'text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight' : 'text-xs sm:text-sm font-bold text-slate-800'}`}>
            {isDetailPage ? 'Así se ve GymWeb en tu recepción' : 'Vistas Reales del Sistema'}
          </h3>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`${isDetailPage ? 'text-xs sm:text-sm font-medium text-slate-500' : 'text-[11px] font-semibold text-slate-400'} mr-1 hidden sm:inline`}>
            Clic para pasar ({activeIndex + 1}/{gymFeatures.length})
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              aria-label="Anterior función"
              title="Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              aria-label="Siguiente función"
              title="Siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Escenario 3D con capturas 100% nítidas (SIN capa oscura superpuesta ni desvanecidos) */}
      <div className={`relative w-full ${isDetailPage ? 'h-[360px] sm:h-[460px] md:h-[540px] lg:h-[580px]' : 'h-60 sm:h-72'} flex items-center justify-center [perspective:1400px]`}>
        {gymFeatures.map((feature, idx) => {
          const isCurrent = idx === activeIndex;
          const diff = (idx - activeIndex + gymFeatures.length) % gymFeatures.length;

          // Posicionamiento 3D estilo baraja / cartas a gran escala
          let transformStyle = '';
          let zIndex = 10;
          let opacity = 'opacity-65 hover:opacity-90';

          if (diff === 0) {
            // Carta activa al frente, centrada y en tamaño protagonista
            transformStyle = 'translate-x-0 translate-y-0 scale-100 rotate-0 [transform:translateZ(50px)]';
            zIndex = 30;
            opacity = 'opacity-100';
          } else if (diff === 1) {
            // Carta derecha en perspectiva
            transformStyle = isDetailPage
              ? 'translate-x-12 sm:translate-x-24 md:translate-x-36 translate-y-3 md:translate-y-4 scale-[0.88] rotate-6 sm:rotate-7 [transform:translateZ(10px)]'
              : 'translate-x-7 sm:translate-x-12 translate-y-2 scale-[0.88] rotate-6 [transform:translateZ(10px)]';
            zIndex = 20;
          } else {
            // Carta izquierda en perspectiva
            transformStyle = isDetailPage
              ? '-translate-x-12 sm:-translate-x-24 md:-translate-x-36 translate-y-3 md:translate-y-4 scale-[0.88] -rotate-6 sm:-rotate-7 [transform:translateZ(10px)]'
              : '-translate-x-7 sm:-translate-x-12 translate-y-2 scale-[0.88] -rotate-6 [transform:translateZ(10px)]';
            zIndex = 15;
          }

          return (
            <div
              key={feature.id}
              onClick={() => handleCardClick(idx)}
              className={`absolute ${
                isDetailPage 
                  ? 'w-[92%] sm:w-[86%] md:w-[82%] max-w-[820px]' 
                  : 'w-[88%] sm:w-[84%] max-w-[420px]'
              } aspect-[16/10] rounded-2xl md:rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out border-2 ${
                isCurrent
                  ? 'border-cyan-400 shadow-[0_16px_45px_rgba(6,182,212,0.45)] ring-2 md:ring-4 ring-cyan-400/30'
                  : 'border-slate-800 shadow-xl hover:border-cyan-500/60'
              } ${transformStyle} ${opacity}`}
              style={{ zIndex }}
            >
              {/* Contenedor limpio: SIN CAPA OSCURA NI GRADIENTE SUPERPUESTO */}
              <div className="relative w-full h-full bg-slate-900 group/card">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  className="object-contain sm:object-cover object-top transition-transform duration-500 group-hover/card:scale-102"
                  sizes="(max-width: 768px) 100vw, 900px"
                  priority={idx === 0}
                />

                {/* Badge en esquina superior izquierda */}
                <div className={`absolute ${isDetailPage ? 'top-4 left-4 px-3.5 py-1.5 text-xs sm:text-sm' : 'top-2.5 left-2.5 px-2.5 py-1 text-[10px] sm:text-[11px]'} rounded-xl bg-slate-950/85 backdrop-blur-md border border-cyan-400/40 font-bold text-white flex items-center gap-2 shadow-lg`}>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>{feature.badge}</span>
                </div>

                {/* Botón para ampliar captura en alta resolución */}
                {isCurrent && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalImage(feature);
                    }}
                    className={`absolute ${isDetailPage ? 'top-4 right-4 p-2.5' : 'top-2.5 right-2.5 p-1.5'} rounded-xl bg-slate-950/85 hover:bg-cyan-600 text-white border border-white/20 backdrop-blur-md transition-all shadow-lg hover:scale-110`}
                    title="Ampliar captura en pantalla completa"
                  >
                    <Maximize2 className={`${isDetailPage ? 'w-5 h-5' : 'w-3.5 h-3.5'}`} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detalle de la Función Activa: claro, legible y sin tapar la captura */}
      <div className="text-center mt-4 sm:mt-6 px-4 max-w-2xl mx-auto transition-all duration-300">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-cyan-100 text-cyan-800 border border-cyan-200 mb-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span>{activeFeature.tag} • {activeFeature.badge}</span>
        </div>
        <h4 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          {activeFeature.title}
        </h4>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
          {activeFeature.description}
        </p>
      </div>

      {/* Indicadores de navegación interactivos (Pills/Dots) */}
      <div className={`flex items-center justify-center gap-2.5 ${isDetailPage ? 'mt-4' : 'mt-2.5'}`}>
        {gymFeatures.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            className={`transition-all duration-300 rounded-full ${
              isDetailPage 
                ? (i === activeIndex ? 'w-10 sm:w-12 h-2.5 bg-cyan-500 shadow-sm shadow-cyan-500/50' : 'w-3 h-2.5 bg-slate-300 hover:bg-slate-400')
                : (i === activeIndex ? 'w-7 h-1.5 bg-cyan-500' : 'w-2 h-1.5 bg-slate-300 hover:bg-slate-400')
            }`}
            aria-label={`Ver función ${i + 1}`}
          />
        ))}
      </div>

      {/* Modal / Lightbox de Pantalla Completa (100% Nítido y Limpio) */}
      {modalImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setModalImage(null)}
        >
          <div 
            className="relative w-full max-w-5xl bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del Modal */}
            <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-slate-800 bg-slate-950/80">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                    {modalImage.title}
                  </h3>
                  <p className="text-xs text-cyan-300 font-medium">
                    {modalImage.tag} • {modalImage.badge}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalImage(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors border border-slate-700"
                aria-label="Cerrar vista completa"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Imagen en Alta Resolución */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-slate-950 overflow-hidden">
              <Image
                src={modalImage.image}
                alt={modalImage.alt}
                fill
                className="object-contain"
                sizes="(max-width: 1400px) 100vw, 1400px"
                priority
              />
            </div>

            {/* Pie del Modal con Explicación Detallada */}
            <div className="p-5 sm:p-6 bg-slate-950/95 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                {modalImage.description}
              </p>
              <button
                type="button"
                onClick={() => setModalImage(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm transition-colors border border-slate-700 self-end sm:self-auto shrink-0"
              >
                Cerrar Vista
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
