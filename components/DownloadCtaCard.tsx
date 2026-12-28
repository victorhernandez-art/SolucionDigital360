'use client';

import { useState, useEffect } from 'react';
import { 
  Download, 
  ShieldCheck, 
  MessageSquare, 
  Users, 
  Globe,
  Gift,
  Clock
} from 'lucide-react';

interface DownloadCtaCardProps {
  sistemaNombre: string;
  whatsappUrl: string;
  megaLink?: string;
  isTallerSystem?: boolean;
  downloadUrl?: string;
  sistemaSlug?: string;
  esGratis?: boolean;
  precio?: string;
  etiquetaPrecio?: string;
}

export default function DownloadCtaCard({
  sistemaNombre,
  whatsappUrl,
  megaLink = "https://mega.nz",
  isTallerSystem = true,
  downloadUrl,
  sistemaSlug,
  esGratis = false,
  precio,
  etiquetaPrecio
}: DownloadCtaCardProps) {
  const isGym = sistemaSlug?.includes('gimnasio') || sistemaNombre.toLowerCase().includes('gimnasio') || sistemaNombre.toLowerCase().includes('gym');
  const isCotizador = sistemaSlug?.includes('cotiza') || sistemaNombre.toLowerCase().includes('cotiza');
  const isMiCartera = sistemaSlug === 'mi-cartera-prestamos-android' || sistemaNombre.toLowerCase().includes('mi cartera');
  const isInventario360 = sistemaSlug === 'inventario-360-android' || sistemaNombre.toLowerCase().includes('inventario 360');
  const baseCount = isGym ? 375 : (isCotizador || isMiCartera || isInventario360 ? 0 : 30);
  const storageKey = isGym
    ? 'sd360_downloads_gym'
    : isCotizador
    ? 'sd360_downloads_cotizador'
    : isMiCartera
    ? 'sd360_downloads_micartera'
    : isInventario360
    ? 'sd360_downloads_inventario360'
    : 'sd360_downloads_taller';

  // Estado para el contador de descargas (inicia en baseCount o valor guardado)
  const [downloadCount, setDownloadCount] = useState<number>(baseCount);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  // Sincronizar contador: primero desde localStorage local y luego validando con servidor
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (isCotizador && (parsed > 0 || isNaN(parsed))) {
          localStorage.removeItem(storageKey);
          setDownloadCount(0);
        } else if (!isGym && !isCotizador && !isMiCartera && !isInventario360 && (parsed > 100 || isNaN(parsed) || parsed < 30)) {
          // Limpiar caché vieja de 540 para FixPOS Pro e inicializar en la base oficial de 30
          localStorage.setItem(storageKey, '30');
          setDownloadCount(30);
        } else if (!isNaN(parsed) && parsed >= baseCount) {
          setDownloadCount(parsed);
        }
      }
    } catch {
      // Ignorar si localStorage no está disponible
    }

    const slugParam = isCotizador ? 'cotizador' : (sistemaSlug || (isGym ? 'sistema-gestion-gimnasios' : 'sistema-gestion-tecnicos'));
    fetch(`/api/downloads?sistema=${slugParam}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.count === 'number') {
          setDownloadCount(data.count);
          try {
            localStorage.setItem(storageKey, data.count.toString());
          } catch {}
        }
      })
      .catch((err) => {
        console.error('Error al sincronizar descargas:', err);
      });
  }, [sistemaSlug, isGym, storageKey, baseCount, isCotizador]);

  // Escuchar eventos globales de incremento (ej. clic en el botón superior del encabezado)
  useEffect(() => {
    const handleExternalDownload = (e: Event) => {
      const customEvent = e as CustomEvent<{
        sistema?: string;
        count?: number;
        delta?: number;
        authoritative?: boolean;
      }>;
      const targetSlug = isCotizador ? 'cotizador' : (sistemaSlug || (isGym ? 'sistema-gestion-gimnasios' : 'sistema-gestion-tecnicos'));
      if (!customEvent.detail?.sistema || customEvent.detail.sistema === targetSlug) {
        setDownloadCount((prev) => {
          let updated = prev;
          if (customEvent.detail?.authoritative && typeof customEvent.detail?.count === 'number') {
            updated = customEvent.detail.count;
          } else if (typeof customEvent.detail?.count === 'number') {
            updated = Math.max(prev, customEvent.detail.count);
          } else if (typeof customEvent.detail?.delta === 'number') {
            updated = prev + customEvent.detail.delta;
          } else {
            updated = prev + 1;
          }
          try {
            localStorage.setItem(storageKey, updated.toString());
          } catch {}
          return updated;
        });
      }
    };

    window.addEventListener('sd360_download_incremented', handleExternalDownload);
    return () => window.removeEventListener('sd360_download_incremented', handleExternalDownload);
  }, [isCotizador, isGym, sistemaSlug, storageKey]);

  const defaultTallerDownload = "https://github.com/victorhernandez-art/taller/releases/download/v1.4.0/FixPOS-Pro-Setup-1.4.0.exe";
  const finalDownloadLink = downloadUrl || (isTallerSystem ? defaultTallerDownload : megaLink);

  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);

    const slugParam = isCotizador ? 'cotizador' : (sistemaSlug || (isGym ? 'sistema-gestion-gimnasios' : 'sistema-gestion-tecnicos'));

    // 1. Incremento visual inmediato y notificación global
    const nextCount = downloadCount + 1;
    setDownloadCount(nextCount);
    try {
      localStorage.setItem(storageKey, nextCount.toString());
    } catch {}

    window.dispatchEvent(
      new CustomEvent('sd360_download_incremented', {
        detail: { sistema: slugParam, count: nextCount },
      })
    );

    // 2. Abrir la descarga directa inmediatamente
    window.open(finalDownloadLink, '_blank');

    // 3. Registrar en backend
    try {
      const slugParam = isCotizador ? 'cotizador' : (sistemaSlug || (isGym ? 'sistema-gestion-gimnasios' : 'sistema-gestion-tecnicos'));
      const res = await fetch('/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sistema: slugParam })
      });
      const data = await res.json();
      if (data && typeof data.count === 'number') {
        setDownloadCount(data.count);
        try {
          localStorage.setItem(storageKey, data.count.toString());
        } catch {}
      }
    } catch (err) {
      console.error('Error al guardar incremento de descarga:', err);
    } finally {
      setTimeout(() => {
        setIsDownloading(false);
      }, 1500);
    }
  };

  const hasDirectDownload = !!downloadUrl || isTallerSystem;

  const whatsappPruebaMsg = encodeURIComponent(
    isGym
      ? `Hola, descargué GymWeb (Plan Gratis hasta 20 socios) y quiero que me ayudes a instalarlo gratis por WhatsApp en 10 min en mi gimnasio.`
      : esGratis 
      ? `Hola, acabo de descargar el "${sistemaNombre}". Quisiera consultarles una duda / soporte sobre el sistema.`
      : isMiCartera
      ? `Hola, descargué "Mi cartera" (App Android) y quiero información para activar mi licencia vitalicia ($1,500.00 MXN pago único).`
      : `Hola, acabo de descargar el "${sistemaNombre}". Quisiera solicitar mi clave de prueba gratuita por 7 días para comenzar a evaluar el sistema en mi taller.`
  );
  const whatsappPruebaUrl = `https://wa.me/529611209361?text=${whatsappPruebaMsg}`;

  return (
    <section id="adquirir" className="bg-white text-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl shadow-slate-200/60 relative overflow-hidden text-center space-y-7 border-2 border-slate-200/90">
      {/* Barra superior de acento con gradiente elegante */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />
      
      {/* Sutiles reflejos de fondo suaves para estética premium */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-80 h-80 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-72 h-72 bg-emerald-50/60 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-3xl mx-auto space-y-4 relative z-10">
        {/* Badges superiores limpios y legibles (solo sistemas de pago) */}
        {!esGratis && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 text-emerald-800 text-xs sm:text-sm font-bold tracking-wide uppercase bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Licencia Vitalicia + 6 Meses de Soporte Técnico Gratis</span>
            </div>
          </div>
        )}

        {/* Título equilibrado, sobrio y con alto contraste */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
          {isCotizador
            ? `¿Listo para transformar la imagen de tu negocio con ${sistemaNombre}?`
            : isTallerSystem
            ? `¿Listo para ordenar tu taller técnico con ${sistemaNombre}?`
            : isGym
            ? 'Empieza GRATIS hoy y evita que entren socios sin pagar'
            : `¿Listo para potenciar y transformar tu negocio con ${sistemaNombre}?`}
        </h2>

        {/* Bloque de Información de Precio y Compra Internacional */}
        {esGratis ? (
          isGym ? (
            <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-5 sm:p-6 text-left shadow-sm mt-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Empieza gratis hoy y crece a tu ritmo</span>
                </h3>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Sin vencimiento
                </span>
              </div>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                Descarga GymWeb y pruébalo con todas las funciones activas: <strong className="text-slate-900 font-semibold">lector de huella USB (DigitalPersona y ZKTeco), tickets y cobros por WhatsApp, tienda en recepción y Turnos de Caja con Arqueo Ciego</strong>. Sin tarjeta ni claves; cuando necesites socios ilimitados, activas tu licencia definitiva conservando el 100% de tus datos.
              </p>
            </div>
          ) : (
            <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-5 sm:p-6 text-left shadow-sm mt-4">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 flex flex-wrap items-center gap-2">
                  <Gift className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Software 100% Gratuito y Libre de Licencias:</span>
                  <span className="text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-lg font-bold text-base sm:text-lg border border-emerald-200">
                    Descarga Gratuita Oficial
                  </span>
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 font-medium">
                  Obsequio exclusivo cortesía de Solución Digital 360. Sin rentas mensuales, suscripciones ni costos ocultos.
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 sm:p-6 text-left shadow-sm mt-4">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 flex flex-wrap items-center gap-2">
                <Globe className="w-5 h-5 text-indigo-600 shrink-0" />
                <span>Precio internacional de referencia:</span>
                <span className="text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-lg font-mono text-base sm:text-lg border border-emerald-200">
                  {precio ? `${precio} en México` : '$1,500.00 MXN en México'}
                </span>
                {etiquetaPrecio && (
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded-md border border-emerald-300">
                    {etiquetaPrecio}
                  </span>
                )}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1.5 font-medium">
                Pago único. Sin mensualidades ni cobros recurrentes.
              </p>
            </div>
          </div>
        )}

        {/* Bloque: Prueba Gratis con Acceso Completo (en GymWeb ya va unificado arriba para evitar repetición) */}
        {esGratis ? (
          !isGym && (
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-5 text-left space-y-2 shadow-sm mt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                {isInventario360
                  ? 'App Android Oficial (.apk) — Lista para Vender sin Internet'
                  : 'Instalador Autónomo para Windows (Listo para Cotizar)'}
              </h4>
              <span className="text-xs font-bold text-blue-700 bg-blue-100/90 px-2.5 py-0.5 rounded-full border border-blue-200 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Uso Permanente e Ilimitado
              </span>
            </div>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              {isInventario360 ? (
                <>
                  Descarga el archivo APK oficial firmado por Solución Digital 360 directamente en tu celular Android. <strong className="text-slate-900 font-semibold">Controla inventario, vende en 1 toque sin códigos, lleva créditos y abonos por dependencia, y comparte tickets y estados de cuenta en imagen PNG con tu logotipo y datos bancarios por WhatsApp.</strong>
                </>
              ) : (
                <>
                  Descarga el instalador directamente en tu equipo. Incluye motor PHP portable y base de datos SQLite integrada; no requiere XAMPP, MySQL ni configuraciones de servidor. <strong className="text-slate-900 font-semibold">Emite cotizaciones en PDF con tu logo, exporta a Excel (.xlsx) con fórmulas dinámicas, controla clientes y cotiza desde tu teléfono móvil mediante código QR.</strong>
                </>
              )}
            </p>
          </div>
          )
        ) : (
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-5 text-left space-y-2 shadow-sm mt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                {isTallerSystem 
                  ? "Prueba FixPOS Pro Gratis por 7 Días con todas sus funciones habilitadas."
                  : isMiCartera
                  ? "Prueba Gratuita de 30 Días con Todas las Funciones Activas"
                  : "Úsalo GRATIS hasta 20 socios — Sin fecha límite"}
              </h4>
              <span className="text-xs font-bold text-blue-700 bg-blue-100/90 px-2.5 py-0.5 rounded-full border border-blue-200 font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {isMiCartera ? 'Acceso Total 30 Días' : isGym ? 'Sin Fecha Límite' : 'Acceso Total 7 Días'}
              </span>
            </div>
            <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
              {isTallerSystem ? (
                <>
                  Sin tarjeta de crédito, sin compromisos y con la posibilidad de conservar todos tus registros al activar tu licencia definitiva. <strong className="text-slate-900 font-semibold">Puedes registrar órdenes reales, capturar clientes, probar el cobro en caja e imprimir tickets</strong> para comprobar con total tranquilidad que se adapta al 100% a tu taller antes de adquirir la licencia vitalicia.
                </>
              ) : isMiCartera ? (
                <>
                  Prueba la aplicación completa en tu celular Android durante <strong className="text-slate-900 font-semibold">30 días totalmente gratis</strong> sin ingresar clave ni tarjeta. <strong className="text-slate-900 font-semibold">Registra clientes, otorga préstamos a rédito (mensual o quincenal), cobra pagos, envía comprobantes con tu logo por WhatsApp y revisa tus ganancias en reportes PDF</strong> conservando el 100% de tus datos al activar tu licencia vitalicia de $1,500.00 MXN.
                </>
              ) : (
                <>
                  Descarga GymWeb y úsalo gratis con hasta <strong className="text-slate-900 font-semibold">20 socios activos sin límite de tiempo</strong>, sin tarjeta y sin pedir claves. <strong className="text-slate-900 font-semibold">Controla entradas con lector de huella USB, manda cobros por WhatsApp y cuadra tu caja diaria</strong>; cuando necesites socios ilimitados, solo nos escribes por WhatsApp conservando todos tus registros.
                </>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Botones CTA Prominentes y Marcador de Descargas al lado */}
      <div className="relative z-10 max-w-4xl mx-auto pt-2">
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          {/* CTA 1: Descargar Instalador */}
          {hasDirectDownload && (
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex-1 sm:flex-initial min-w-[220px] sm:min-w-[250px] min-h-[58px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-80 shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all text-sm sm:text-base group cursor-pointer text-center"
            >
              <Download className={`w-5 h-5 shrink-0 ${isDownloading ? 'animate-bounce' : 'group-hover:translate-y-0.5'} transition-transform`} />
              <span className="leading-tight">
                {isGym
                  ? "Descargar GymWeb Gratis"
                  : isInventario360
                  ? "Descargar INVENTARIO 360 APK"
                  : esGratis
                  ? "Descargar Cotizador Gratis"
                  : isMiCartera
                  ? "Descargar Mi cartera APK"
                  : "Descargar Instalador"}
              </span>
            </button>
          )}

          {/* Marcador Premium Rediseñado al lado del Botón de Descarga */}
          {(isTallerSystem || hasDirectDownload || isGym) && (
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-400/30 shadow-md shadow-slate-950/15 min-h-[58px] select-none transition-all">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0 text-indigo-300">
                <Users className="w-4 h-4" />
              </div>
              <div className="text-left pr-1">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-white tracking-tight font-mono">
                    {downloadCount.toLocaleString()}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-300 block leading-tight">
                  Descargas del Instalador
                </span>
              </div>
            </div>
          )}

          {/* CTA 2: WhatsApp */}
          <a
            href={isTallerSystem || isGym ? whatsappPruebaUrl : whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial min-w-[220px] sm:min-w-[250px] min-h-[58px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-lg shadow-emerald-600/25 hover:shadow-emerald-600/35 transition-all text-sm sm:text-base text-center"
          >
            <MessageSquare className="w-5 h-5 shrink-0" />
            <span className="leading-tight">
              {isGym
                ? "Te lo instalo gratis por WhatsApp en 10 min"
                : esGratis
                ? "Soporte por WhatsApp"
                : isMiCartera
                ? "Activar Licencia por WhatsApp"
                : isTallerSystem
                ? "Solicitar Clave de Prueba"
                : "Solicitar Prueba o Demo"}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
