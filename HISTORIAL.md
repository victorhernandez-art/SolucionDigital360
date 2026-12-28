# 📜 Historial de Cambios y Registro de Versiones (Changelog)
## Solución Digital 360 — Plataforma Web SaaS

## 📌 Versión 1.5.33 — Diciembre 2026: Nueva Estrategia Comercial Freemium de GymWeb (Sistema Gratis Hasta 20 Socios Sin Precio Visible)
- **🎁 Posicionamiento 100% Gratuito para Empezar (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`, `components/GymPricingPlans.tsx`, `components/GymVsSaasComparison.tsx`, `components/GymCashShiftCard.tsx`, `components/DownloadCtaCard.tsx`):**
  - Se eliminó por completo la referencia visible al precio de `$2,000.00 MXN` y `$3,500.00 MXN` en el catálogo principal y en toda la página de GymWeb (`/sistemas/sistema-gestion-gimnasios`).
  - GymWeb ahora se presenta en el catálogo principal con insignia **`Gratis`** (`esGratis: true`, `precio: "Gratis"`) para maximizar descargas y adopción real con hasta 20 socios sin límite de tiempo; el escalamiento a socios ilimitados se cotiza directamente por WhatsApp cuando el cliente ya domina el sistema.

## 📌 Versión 1.5.32 — Diciembre 2026: Actualización Oficial de GymWeb a v2.7.2 (Turnos de Caja con Arqueo Ciego + Soporte Dual DigitalPersona y ZKTeco ZK9500)
- **📦 Nuevo Instalador Oficial v2.7.2 (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`, `components/GymPricingPlans.tsx`):**
  - Actualizado `downloadUrl` al release oficial `v.2.7.2` (`Instalador_GymWeb_Windows_v2.7.2.zip`, `216.81 MB`, SHA-256 `f9df01608f92e993d1ba8b2ac321a24a2708b79d8fd3ab1af56b4d63e82ce121`).
  - Actualizadas todas las insignias de versión a **`v2.7.2`**, destacando el nuevo módulo incluido gratis **Turnos de Caja y Arqueo Ciego** (desglose Efectivo/Tarjeta/Transferencia y ticket con logotipo por WhatsApp) y la compatibilidad dual con **HID DigitalPersona U.are.U 4500 y ZKTeco ZK9500**.
- **✨ Actualización Completa de Conversión en `/sistemas/sistema-gestion-gimnasios` (`components/GymCoreBenefits.tsx`, `components/GymVsSaasComparison.tsx`, `components/GymCashShiftCard.tsx`, `app/sistemas/[slug]/page.tsx`):**
  - Actualizadas las tarjetas de **Lector de Huella USB** (controladores oficiales listos para usar con DigitalPersona U.are.U 4500 y ZKTeco ZK9500 en menos de 1 segundo) y **Control de Caja y Cero Robos** (Turnos de Caja con Arqueo Ciego, desglose por método de pago, retiros y ticket con logotipo por WhatsApp).
  - Actualizada la comparativa frente a sistemas SaaS con soporte biométrico dual incluido sin cuotas extra y nueva fila dedicada a **Turnos de Caja y Arqueo Ciego** (desactivable en 1 clic desde Configuración).
  - Agregada la tarjeta destacada **`GymCashShiftCard.tsx`** aclarando que los Turnos de Caja con Arqueo Ciego vienen incluidos gratis en el Plan Gratis y en la Licencia Vitalicia de $2,000 MXN (y son opcionales desde Configuración).

## 📌 Versión 1.5.31 — Diciembre 2026: Cambio de Contraseña y Validación Segura SHA-256 en `/admin/metricas`
- **🔐 Autenticación Centralizada Sin Texto Plano (`lib/adminAuth.ts`, `app/api/app-ping/route.ts`, `app/api/gym-cloud/route.ts`, `app/api/gym-licenses/route.ts`):**
  - Se reemplazó la contraseña predeterminada anterior del panel `/admin/metricas` por la nueva clave configurada por el administrador, validada mediante hash `SHA-256` con sal y comparación en tiempo constante (`crypto.timingSafeEqual`) para evitar exponerla en texto plano dentro del repositorio.
  - Se mantiene soporte prioritario para la variable de entorno `METRICS_ADMIN_KEY` en servidor.

## 📌 Versión 1.5.30 — Diciembre 2026: Corrección de Doble Conteo (+2) en Marcadores de Descargas
- **🔢 Incremento Exacto (+1 por clic) en Todo el Sitio (`DownloadCtaCard.tsx`, `HeaderDownloadButton.tsx`, `GymPricingPlans.tsx` y cajas de herramientas):**
  - Se corrigió el error en el listener `sd360_download_incremented` que aplicaba `Math.max(prev + 1, count)` tanto al recibir su propio evento como al recibir la segunda notificación tras la respuesta del servidor, causando que cada descarga sumara `+2` en pantalla y en `localStorage`.
  - Ahora el listener aplica el valor recibido de forma idempotente (`Math.max(prev, count)` para actualización optimista y valor exacto `authoritative` del backend tras `POST /api/downloads`), y la sincronización inicial (`GET /api/downloads`) toma el conteo real del servidor como fuente de verdad para corregir cualquier caché previa inflada.

## 📌 Versión 1.5.29 — Diciembre 2026: Actualización del Instalador Oficial de GymWeb a v2.7.0
- **📦 Nuevo Enlace Oficial del Instalador (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`):**
  - Se reemplazó `downloadUrl` en todos los botones de descarga de GymWeb (encabezado, tarjeta de Plan Gratis y CTA inferior) por `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v2.6.9/Instalador_GymWeb_Windows_v2.7.0.zip` (`206.6 MB`, SHA-256 `5cbb38f65882b674b8630c943d76b790ed0bdf3a5753c2aab909ba97bd929702`, HTTP `200 OK` verificado).
  - Se actualizaron las etiquetas visibles de versión en `/sistemas/sistema-gestion-gimnasios` de `v2.6.8` a **`v2.7.0`**.

## 📌 Versión 1.5.28 — Diciembre 2026: Etiqueta de Video Tutorial de Instalación en YouTube en GymWeb
- **▶️ Acceso Directo al Tutorial Completo (`app/sistemas/[slug]/page.tsx`):**
  - Se agregó una tarjeta/etiqueta destacada de YouTube justo debajo del video demo oficial en `/sistemas/sistema-gestion-gimnasios`, enlazando al video paso a paso de instalación y funcionamiento detallado (`https://www.youtube.com/watch?v=bkRAztASgNY`).

## 📌 Versión 1.5.27 — Diciembre 2026: Mejora Tipográfica Global (Plus Jakarta Sans + Inter) y Legibilidad de Títulos
- **✍️ Tipografía Moderna y Aireada en Todo el Sitio (`app/layout.tsx`, `tailwind.config.js`, `app/globals.css`, `components/Navbar.tsx`, `app/sistemas/[slug]/page.tsx`):**
  - Se integraron las fuentes oficiales **`Plus Jakarta Sans`** (para todos los títulos `h1`–`h4` y marca) e **`Inter`** (para cuerpo de texto y UI) mediante `next/font/google` (autoalojadas en el build, sin depender de `Segoe UI Black` en Windows).
  - Se ajustó globalmente el peso (`700`), el interlineado (`1.26`–`1.36`) y el espaciado entre letras (`-0.008em`) de todos los títulos para eliminar el efecto de líneas y letras pegadas.
  - Se refinó el tamaño y espaciado del titular principal `H1` de **GymWeb** para una lectura clara y balanceada en escritorio y móvil.

## 📌 Versión 1.5.26 — Diciembre 2026: Reemplazo de Video YouTube por Video Demo Oficial Nativo (MP4) en GymWeb
- **🎬 Reproductor Nativo HTML5 Sin Anuncios (`app/sistemas/[slug]/page.tsx`, `public/gym/demo-gymweb.mp4`):**
  - Se reemplazó el iframe de YouTube antiguo (`V.2.5`) en `/sistemas/sistema-gestion-gimnasios` por el nuevo video demostrativo oficial `Video_Demo_YouTube_GymWeb_16x9.mp4` optimizado para reproducción web inmediata (`H.264 + faststart` + imagen de portada `demo-gymweb-poster.jpg`).
  - Se actualizó la insignia compacta bajo el reproductor a **`Versión Actual: V.2.6.8 · Video Demo Actualizado`**.

## 📌 Versión 1.5.25 — Diciembre 2026: Bloque Destacado de Importación Masiva desde Excel (.xlsx) en GymWeb
- **📊 Nueva Tarjeta de Migración Rápida (`components/GymExcelMigrationCard.tsx` y `app/sistemas/[slug]/page.tsx`):**
  - Se agregó un bloque breve y destacado en `/sistemas/sistema-gestion-gimnasios` orientado a dueños de gimnasios que ya llevan su base en hojas de cálculo, destacando la importación masiva desde Excel (`.xlsx`) en 3 pasos (socios, membresías, inventario e historial de pagos), vista previa con detección de duplicados y respaldo automático de seguridad.

## 📌 Versión 1.5.24 — Diciembre 2026: Actualización del Instalador Oficial de GymWeb a v2.6.8
- **📦 Nuevo Instalador Oficial de GymWeb (`data/sistemas.ts` y `app/sistemas/[slug]/page.tsx`):**
  - Actualizado `downloadUrl` al nuevo release **`v2.6.8`**: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v2.6.8/Instalador_GymWeb_Windows_v2.6.8.zip` (`206.55 MB`, SHA-256 `a9a962b0cf595d2ecf0f994e30914fe00463e0657f5f3aceea31ef2390603de2`, HTTP 200 OK verificado).
  - Actualizadas todas las insignias y etiquetas de versión de GymWeb de `v2.6.7` a **`v2.6.8`** (encabezado, botón superior, tarjeta de Plan Gratis y bloque CTA inferior).

## 📌 Versión 1.5.23 — Diciembre 2026: Generador Oficial de Licencias GYMPRO en `/admin/metricas`
- **🔑 Nuevo Backend Seguro de Licencias (`app/api/gym-licenses/route.ts`):**
  - Protegido con la sesión de administrador (`METRICS_ADMIN_KEY`), sin exponer secretos en el navegador.
  - **Licencia Vitalicia (`GYM-XXXX-XXXX-XXXX-XXXX`):** Limpieza automática del Hardware PC ID (`A-Z0-9` en mayúsculas) y firma exacta `HMAC-SHA256`.
  - **Módulo Adicional (`GYMMOD1.<payload_b64url>.<firma_b64url>`):** Firma `RSASSA-PKCS1-v1_5` con `SHA-256` sobre el JSON oficial (`pc`, `module`, `edition`, y `exp` opcional según vigencia), soportando llave privada RSA en formato `.xml` (`<RSAKeyValue>`) cargada en el formulario o guardada en variable de entorno (`GYMPRO_RSA_PRIVATE_KEY_XML`).
  - Historial persistente de licencias generadas para control de ventas (Supabase `gym_licenses_history` con respaldo local automático en `data/gym_licenses_history.json`).
- **🖥️ Nueva Sección `Licencias GYMPRO` y Conexión con `GYMPRO Nube` (`components/GymLicensesPanel.tsx`, `components/GymCloudPanel.tsx`, `app/admin/metricas/page.tsx`):**
  - Formulario con 2 pestañas (*Licencia Vitalicia* y *Módulo Adicional*), botones **Copiar Clave** y **Copiar mensaje para WhatsApp** con instrucciones breves, e historial buscable.
  - Botón rápido `Licencia` en cada fila de **GYMPRO Nube** que cambia a `Licencias GYMPRO` rellenando automáticamente el Nombre del Gimnasio y el Hardware PC ID.

## 📌 Versión 1.5.22 — Diciembre 2026: Dashboard Rediseñado en `/admin/metricas` + Panel GYMPRO Respaldos en la Nube ($100/mes)
- **☁️ Nueva API Segura Server-Side (`app/api/gym-cloud/route.ts`):**
  - Conexión exclusiva desde servidor con `SUPABASE_SERVICE_ROLE_KEY` (sin exponer la llave secreta al navegador) hacia `public.gym_cloud_subscriptions`, protegida con `METRICS_ADMIN_KEY`.
  - Cálculo automático de estados (`Activo`, `En gracia`, `Pausado` y alertas `Por vencer`) considerando `fecha_vencimiento` y `dias_gracia` (por defecto 5 días).
  - Acciones `PATCH`: interruptor `Activar / Pausar` (`activo = true/false`), renovación rápida `+30 días` (sumando 30 días desde hoy o desde la fecha vigente si aún no vence y activando el servicio) y edición de notas.
- **📊 Rediseño en Dashboard Compacto (`app/admin/metricas/page.tsx` y `components/GymCloudPanel.tsx`):**
  - Sidebar lateral fija en escritorio y barra de pestañas en móvil para navegar al instante entre **Resumen General**, **GYMPRO Nube ($100/mes)** y cada app registrada (**INVENTARIO 360**, **Mi Cartera**, etc.) sin alargar la página verticalmente.
  - Nueva tarjeta/sección **GYMPRO (Windows) — Control de Respaldos en la Nube ($100/mes)** con sus 4 KPIs (*Gimnasios registrados*, *Respaldos activos*, *En gracia / Por vencer*, *Pausados*), buscador, filtros por estado y tabla con scroll interno.

## 📌 Versión 1.5.21 — Diciembre 2026: Bloque de Lector de Huella Recomendado (HID DigitalPersona U.are.U 4500) bajo el Video de GymWeb
- **👆 Especificación de Lector Biométrico (`app/sistemas/[slug]/page.tsx`):**
  - Se agregó debajo del video demostrativo en `/sistemas/sistema-gestion-gimnasios` la tarjeta de **Lector de Huella Recomendado (HID DigitalPersona U.are.U 4500 USB, luz azul)** con controlador oficial incluido y opción de arranque inmediato usando Clave PIN, código de barras o tarjeta RFID.

## 📌 Versión 1.5.20 — Diciembre 2026: Depuración Visual y Comercial de GymWeb (Sin Balance Mensual, Sin Carrusel 3D y Sin Iconos Sparkles)
- **🧹 Claridad Comercial en Licencia Vitalicia (`app/sistemas/[slug]/page.tsx`, `components/GymPricingPlans.tsx`, `components/GymCoreBenefits.tsx`, `data/sistemas.ts`):**
  - Se eliminaron todas las menciones al módulo adicional *Balance Mensual* (y control de gastos/ganancia neta) de la página de GymWeb para mostrar únicamente funciones 100% incluidas dentro del pago único de `$2,000.00 MXN`.
- **🎨 Estética Limpia y Auténtica (Sin Carrusel 3D en GymWeb ni Iconos `Sparkles`):**
  - Se eliminó la sección de carrusel 3D (`Gym3DFeatureCards`) de `/sistemas/sistema-gestion-gimnasios` para mantener un flujo más directo y enfocado a conversión.
  - Se eliminaron todos los iconos `Sparkles` (estrellas estilo IA) en todo el sitio (`app/` y `components/`) para una apariencia más sobria y profesional.

## 📌 Versión 1.5.19 — Diciembre 2026: Rediseño de Conversión en Página de Venta de GymWeb (Plan Gratis hasta 20 Socios)
- **🎯 Hero Arriba del Pliegue Orientado a Conversión (`app/sistemas/[slug]/page.tsx`):**
  - Nuevo titular principal (H1) enfocado en el dolor del dueño de gimnasio (*"Evita que entren socios sin pagar: control con lector de huella y cobros por WhatsApp. Pago único, sin mensualidades."*).
  - Video demostrativo de YouTube movido directamente arriba del pliegue junto al H1 con texto inicial conciso y nota compacta de `V.2.6.7`.
  - Reemplazo total de la prueba de 7 días / clave de prueba por **"Úsalo GRATIS hasta 20 socios — Sin fecha límite"** con dos CTA claros: *"Descargar Gratis (hasta 20 socios)"* y *"Te lo instalo gratis por WhatsApp en 10 min"*.
- **🧩 Nuevos Bloques de Venta y Confianza:**
  - `components/GymCoreBenefits.tsx`: Los 3 beneficios clave en los primeros segundos (*Lector de Huella USB*, *Cobranza Automática por WhatsApp* y *Control de Caja y Cero Robos*).
  - `components/GymPricingPlans.tsx`: Dos tarjetas de plan claras (*Plan Gratis $0 hasta 20 socios sin fecha límite* y *Licencia Vitalicia $2,000 MXN pago único con socios ilimitados y módulos opcionales como Balance Mensual*).
  - `components/GymVsSaasComparison.tsx`: Tabla comparativa *Otros sistemas con mensualidad ($7,200–$14,400/año y dependen de internet)* vs. *GymWeb ($2,000 MXN pago único, 100% offline)*.
  - `components/GymTestimonialsSection.tsx`: Sección de prueba social preparada para 3 testimonios reales de gimnasios.
- **🧹 Limpieza de Jerga Técnica y Consistencia (`components/Gym3DFeatureCards.tsx`, `components/DownloadCtaCard.tsx`, `data/sistemas.ts`):**
  - Eliminación de jerga técnica (*Glassmorphism*, *Autenticación corporativa*, *BCrypt*, *POS e-commerce*) y actualización de las preguntas frecuentes y CTA final al nuevo Plan Gratis hasta 20 socios, conservando el selector interactivo de 20 países.

## 📌 Versión 1.5.18 — Diciembre 2026: Actualización de Precio de GymWeb a $2,000.00 MXN
- **💰 Actualización de Tarifa en Catálogo, Detalle y FAQ (`data/sistemas.ts`):**
  - Se actualizó el precio vigente de **GymWeb — Sistema de Control y Gestión de Gimnasios** de `$1,500.00 MXN` a **`$2,000.00 MXN`** (pago único, licencia vitalicia), reflejándose en la tarjeta del catálogo principal, encabezado del detalle, tarjeta CTA inferior y sección de preguntas frecuentes.

## 📌 Versión 1.5.17 — Diciembre 2026: Actualización del Instalador Oficial de GymWeb a v2.6.7 y Ajuste Responsivo del Encabezado
- **📦 Nuevo Instalador Oficial de GymWeb (`data/sistemas.ts`):**
  - Se actualizó `downloadUrl` del release antiguo `v2.6.1` al nuevo release **`v2.6.7`**: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v2.6.7/Instalador_GymWeb_Windows_v2.6.zip` (`189.85 MB`, HTTP 200 OK verificado).
- **✨ Actualización de Aviso de Versión y Encabezado (`app/sistemas/[slug]/page.tsx`):**
  - Se actualizó la insignia y descripción del banner de GymWeb de `V.2.6.6` a **`V.2.6.7`** (incluyendo balance mensual, control de gastos y ganancia neta) y el subtítulo del botón superior.
  - Se ajustó el breakpoint responsivo del encabezado (`xl:flex-row`) para evitar el recorte horizontal de la tarjeta de precio en pantallas medianas.

## 📌 Versión 1.5.16 — Diciembre 2026: Publicación de INVENTARIO 360 (App Android Gratuita) con Tutorial Interactivo y Video Real
- **📱 Catálogo y Página de Detalle (`/sistemas/inventario-360-android`):**
  - Se incorporó **INVENTARIO 360 — App Android de Inventario, Ventas y Créditos** en `data/sistemas.ts`, `app/sistemas/[slug]/page.tsx` y `components/DownloadCtaCard.tsx` con enlace directo al APK oficial `v1.1.6` en GitHub Releases (SHA-256 verificado) y contador de descargas dedicado (`inventario360_downloads`).
- **🎬 Tutorial Interactivo con Video Real y 7 Capturas HD (`components/Inventario360Tutorial.tsx`):**
  - Video real grabado en navegador con intro oficial, recorrido completo de los 7 módulos (incluyendo comprobante PNG real para WhatsApp y personalización de datos bancarios) y narración sincronizada 1:1 con voz `es-MX-JorgeNeural`.
  - Modo paso a paso interactivo con 7 capturas HD reales en `public/inventario-360/`.

## 📌 Versión 1.5.15 — Diciembre 2026: Despliegue Automático (CI/CD) a DigitalOcean con GitHub Actions
- **🤖 Automatización de Despliegue (`.github/workflows/deploy.yml`):**
  - Se creó el flujo de GitHub Actions que se conecta por SSH al Droplet de DigitalOcean en cada `git push origin main` (o ejecución manual `workflow_dispatch`), carga Node/NVM, actualiza dependencias solo si cambió `package-lock.json`, compila Next.js (`npm run build`) y reinicia `pm2 restart solucion360`.
  - Protegido con `concurrency` para evitar compilaciones simultáneas en el Droplet de 1 GB RAM.

## 📌 Versión 1.5.14 — Diciembre 2026: Video Tutorial Oficial Conectado en Office 2016 y 2013
- **🎬 Integración de Video Tutorial de YouTube (`app/herramientas/office-2016/page.tsx`):**
  - Se reemplazó el aviso de *"Próximamente en YouTube"* por el reproductor embebido oficial `<YoutubeEmbed>` conectado al video `https://www.youtube.com/watch?v=kqnh0MMU-9E`.

## 📌 Versión 1.5.13 — Diciembre 2026: Nueva Herramienta Gratuita TechKit v1.0.0
- **🛠️ Nueva Tarjeta en Catálogo de Herramientas Gratuitas (`components/HerramientasGratuitas.tsx`):**
  - Se agregó la tarjeta de **TechKit — Optimización & Reparación de Windows** completando el grid simétrico de 6 herramientas gratuitas.
- **📄 Página Dedicada y Descarga Oficial (`app/herramientas/techkit/page.tsx` y `components/TechKitDownloadBox.tsx`):**
  - Integración del video tutorial oficial de YouTube (`https://www.youtube.com/watch?v=zowaBGRYz4s`).
  - Desglose de los 9 módulos incluidos: Info del Sistema, Rendimiento, Limpieza, Registro, Privacidad, Diagnóstico de Red, Windows Update, Reparación de Windows y Reparar USB.
  - Enlace oficial verificado en GitHub Releases (`TechKit.exe`, 26.22 MB, SHA-256 verificado).
  - Doble botón de descarga (encabezado superior y tarjeta principal) con modal Sub2Unlock y contador dinámico sincronizado en tiempo real con Supabase (`techkit_downloads` en `app/api/downloads/route.ts`).
  - Incorporación automática de `/herramientas/techkit` al mapa del sitio (`app/sitemap.ts`).

## 📌 Versión 1.5.12 — Diciembre 2026: Migración a DigitalOcean (`solucion360.viccom.com.mx`), Optimización SEO y Bloqueo de Bots Rastreadores
- **🚀 Migración a Producción en DigitalOcean:**
  - Nuevo dominio principal de producción con HTTPS (Certbot / Nginx + PM2 en puerto `3005`): `https://solucion360.viccom.com.mx`.
  - Actualización de las reglas operativas de despliegue en `AGENTS.md` y `.agents/rules/despliegue.md` apuntando al entorno principal de DigitalOcean.
- **🔎 SEO Técnico Completo (`app/sitemap.ts`, `app/robots.ts` y `app/layout.tsx`):**
  - Se creó `app/sitemap.ts` generando automáticamente `/sitemap.xml` con todas las rutas del catálogo, sistemas activos (`FixPOS Pro`, `GymWeb`, `Cotizador`), herramientas gratuitas y páginas institucionales bajo `https://solucion360.viccom.com.mx`.
  - Se creó `app/robots.ts` generando `/robots.txt` permitiendo la indexación a buscadores legítimos (Google, Bing, etc.), protegiendo `/api/` y bloqueando bots rastreadores/scrapers agresivos (`GPTBot`, `CCBot`, `Bytespider`, `ClaudeBot`, `AhrefsBot`, `SemrushBot`, `PetalBot`, etc.).
  - Se configuró `metadataBase`, `alternates.canonical`, `openGraph` (`es_MX`) y directivas `robots` en `app/layout.tsx`.

## 📌 Versión 1.5.11 — Noviembre 2026: Nota Importante de Actualización a Versión V.2.6.6 con Pesa Animada 3D sobre el Video Demo de GymWeb
- **✨ Aviso Destacado de Evolución de Versión en GymWeb (`app/sistemas/[slug]/page.tsx` y `app/globals.css`):**
  - Se incorporó un banner informativo justo encima del reproductor de YouTube en `/sistemas/sistema-gestion-gimnasios` con insignias visibles (`Versión Actual: V.2.6.6` y `Video Demo: V.2.5`) e icono SVG volumétrico de **pesa con animación 3D en perspectiva** (`animate-dumbbell-3d`).
  - Aclara a los prospectos que la demostración en video corresponde a la versión `V.2.5` y que actualmente el sistema ya cuenta con múltiples actualizaciones y mejoras en su versión `V.2.6.6`.

## 📌 Versión 1.5.10 — Noviembre 2026: Botones de Descarga Superior en FixPOS Pro y GymWeb & Depuración de Leyendas de Pie
- **⚡ Botones de Descarga Superior para Sistemas Comerciales (FixPOS Pro y GymWeb):**
  - Se incorporó el botón superior de descarga rápida (`HeaderDownloadButton`) junto a la tarjeta de precio en el encabezado de:
    - **FixPOS Pro** (`/sistemas/sistema-gestion-tecnicos`): `Descargar FixPOS Pro Demo` (`FixPOS-Pro-Setup-1.4.0.exe`).
    - **GymWeb** (`/sistemas/sistema-gestion-gimnasios`): `Descargar GymWeb Demo` (`Instalador_GymWeb_Windows_v2.6.zip`).
  - Al pulsar cualquiera de los dos botones (el botón superior del encabezado o el botón inferior en la tarjeta CTA), el contador y marcador de descargas en vivo se incrementa instantáneamente en pantalla (+1) sin recargar la página y sincroniza con Supabase y `localStorage`.
- **🧹 Eliminación Definitiva de Leyendas y Notas al Pie Innecesarias (`components/DownloadCtaCard.tsx`):**
  - Se eliminaron las leyendas de texto al pie de la tarjeta CTA sobre coordinación personal por WhatsApp y periodo de prueba/gestión de socios, logrando una interfaz 100% limpia, minimalista y profesional.

## 📌 Versión 1.5.9 — Noviembre 2026: Botón de Descarga Superior en Todas las Herramientas Gratuitas & Sincronización en Tiempo Real del Marcador
- **⚡ Extensión de Botón Superior de Descarga a Todas las Herramientas Gratuitas:**
  - Integración del botón superior de acceso rápido al lado del título principal en:
    - **Nitro PDF Pro** (`app/herramientas/nitro-pdf/page.tsx`): Botón temático naranja conectado con modal Sub2Unlock.
    - **Office 2019** (`app/herramientas/office-2019/page.tsx`): Botón temático azul conectado con modal Sub2Unlock.
    - **Office 2016 y 2013** (`app/herramientas/office-2016/page.tsx`): Botones dobles independientes (2016 índigo y 2013 ámbar).
    - **Wondershare Filmora** (`app/herramientas/filmora/page.tsx`): Botón temático verde azulado (teal).
    - **YT Downloader** (`app/herramientas/yt-downloader/page.tsx`): Botón temático rosa.
- **🔄 Sincronización Inmediata del Marcador en Tiempo Real:**
  - Se conectó el sistema de eventos globales (`sd360_download_incremented`) en todos los componentes de descarga (`DownloadCtaCard`, `NitroDownloadBox`, `OfficeDownloadBox`, `OfficeDualDownloadBox`, `FilmoraDownloadBox`, `YTDownloaderDownloadBox`, `HeaderDownloadButton`).
  - Al presionar **cualquiera de los dos botones de descarga** (el de arriba al inicio o el de abajo al final), el marcador numérico en pantalla refleja el incremento (+1) de forma instantánea sin necesidad de recargar la página.
- **🛠️ Corrección en API `/api/downloads`:**
  - Se agregó `cotizador_downloads` a la lectura de respaldo local `getLocalCounts()`.

## 📌 Versión 1.5.8 — Noviembre 2026: Botón de Descarga Superior en Cotizador & Depuración de Textos de Compra para Software Gratuito
- **⚡ Botón de Descarga Inmediata al Inicio de la Página (`components/HeaderDownloadButton.tsx` y `app/sistemas/[slug]/page.tsx`):**
  - Se creó el componente `HeaderDownloadButton` integrado junto al título principal en el encabezado de `/sistemas/generador-cotizaciones-pdf`.
  - Permite al usuario iniciar la descarga del instalador (`Instalador_Cotizador.exe`) de inmediato al ingresar a la página, además de mantener el segundo acceso al final de la página (ofreciendo ambas posibilidades).
  - Diseño minimalista y limpio del botón de descarga superior, retirando la leyenda secundaria inferior.
  - Incluye registro dinámico de descargas en la API `/api/downloads` y actualización en `localStorage`.
- **🧹 Eliminación de Textos Incompatibles al Final de la Página (`components/DownloadCtaCard.tsx`):**
  - Se eliminó el texto que mencionaba compra, entrega de accesos por WhatsApp y prueba de 7 días con gestión de socios en sistemas gratuitos (`esGratis`).
  - Las notas de compra y clave de prueba quedan condicionadas exclusivamente a los sistemas de pago comercial (`FixPOS Pro` y `GymWeb`).

## 📌 Versión 1.5.7 — Noviembre 2026: Reemplazo de Tonos Rojos por Índigo y Esmeralda en Office & URLs de GitHub Releases Validadas
- **📦 Actualización y Verificación de Enlaces Oficiales de Descarga en GitHub Releases:**
  - **Office 2016:** `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2016/OFFICE.2016.PERPETUO.rar` (820.1 MB - HTTP 200 OK verificado).
  - **Office 2013:** `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2013/OFFICE.2013.PERPETUO.rar` (709.1 MB - HTTP 200 OK verificado).
- **🎨 Rediseño Cromático de Office 2016 y 2013 (Eliminación de Apariencia de Error):**
  - **Catálogo de Herramientas Gratuitas (`components/HerramientasGratuitas.tsx`):**
    - Se reemplazaron los tonos rojos de la tarjeta de Office 2016 / 2013 por índigo corporativo (`text-indigo-600`, `bg-indigo-50/90`, `glow-indigo-400`, `border-indigo-200/80`), mejorando la diferenciación visual y limpieza de la tarjeta.
  - **Página de Office 2016 y 2013 (`app/herramientas/office-2016/page.tsx`):**
    - La insignia superior se modificó de rojo a índigo (`bg-indigo-50 text-indigo-700 border-indigo-200`).
    - La tarjeta comparativa técnica de Office 2016 ahora luce bordes y acentos índigo (`border-indigo-200/90`, `bg-indigo-100 text-indigo-700`).
    - Los indicadores circulares de los 3 pasos de instalación y las etiquetas de código (`.RAR`, `setup.exe`) se ajustaron a índigo (`bg-indigo-600 text-white`).
  - **Componente Dual de Descarga (`components/OfficeDualDownloadBox.tsx`):**
    - La tarjeta y el botón de Office 2016 se actualizaron de rojo a índigo (`bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-indigo-600/25`), eliminando cualquier sensación de alerta o error visual.
    - El botón desbloqueado del modal (Paso 2) ahora utiliza verde esmeralda (`bg-emerald-600 hover:bg-emerald-700`), comunicando éxito y seguridad al usuario.
    - **Uso Estricto del Color Rojo:** El rojo queda reservado exclusivamente para los elementos de marca del canal oficial de YouTube (botón de suscripción oficial `#FF0000` y enlaces al canal).

## 📌 Versión 1.5.6 — Noviembre 2026: Tarjeta Unificada para Microsoft Office 2016 y 2013 con Descarga Dual
- **💻 Tarjeta y Página Unificada de Office 2016 y Office 2013:**
  - Integración en una sola tarjeta dentro del catálogo de herramientas gratuitas (`components/HerramientasGratuitas.tsx`).
  - Creación del componente dual `components/OfficeDualDownloadBox.tsx` con dos bloques y botones de descarga dedicados para cada versión en `/herramientas/office-2016`.
  - Mecanismo `Sub2Unlock` en 2 pasos con verificación de 10 segundos condicionada a la suscripción al canal oficial `@SoluciónDigital360`.
  - Contadores dinámicos independientes vinculados con Supabase (`office_2016_downloads` y `office_2013_downloads`).
  - Enlaces de descarga configurados para GitHub Releases:
    - Office 2016: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2016/OFFICE.2016.PERPETUO.rar`
    - Office 2013: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2013/OFFICE.2013.PERPETUO.rar`
  - Guía única de instalación paso a paso común para ambas suites.

## 📌 Versión 1.5.5 — Noviembre 2026: Precio Promocional GymWeb a $1,500.00 MXN & Etiqueta "Solo por este mes"
- **🏷️ Actualización de Precio de GymWeb:**
  - Reducción del precio de Licencia Vitalicia de GymWeb a `$1,500.00 MXN` manteniendo su precio original de `$3,500.00 MXN` tachado.
- **⚡ Incorporación de Etiqueta Promocional "Solo por este mes":**
  - Implementación del campo `etiquetaPrecio` en `data/sistemas.ts` para GymWeb y FixPOS Pro.
  - Visualización en la tarjeta del catálogo principal (`app/page.tsx`) como `Solo por este mes · Único pago`.
  - Visualización en el encabezado de detalle de cada producto (`app/sistemas/[slug]/page.tsx`).
  - Integración en la tarjeta CTA de compra/descarga (`components/DownloadCtaCard.tsx`) junto al badge de precio de referencia.
  - Actualización de las respuestas en preguntas frecuentes (FAQ).

## 📌 Versión 1.5.4 — Noviembre 2026: Candado Sub2Unlock de 10s en Todas las Herramientas Gratuitas & Cuenta Vercel Dedicada
- **🔓 Verificación de Suscripción Siempre Activa en Office 2019 (`components/OfficeDownloadBox.tsx`):**
  - Se eliminó la persistencia en `localStorage` (`office_download_unlocked`) y se agregó el reinicio automático del candado al abrir el modal (`handleOpenModal`), asegurando que todo visitante visualice siempre el bloqueo inicial y la cuenta regresiva de 10 segundos tras hacer clic en el botón de suscripción a YouTube.
- **🚀 Extensión del Flujo Sub2Unlock (10s) a Nitro PDF Pro, Filmora y YT Downloader:**
  - Actualización de `components/NitroDownloadBox.tsx`, `components/FilmoraDownloadBox.tsx` y `components/YTDownloaderDownloadBox.tsx` con el mismo sistema de desbloqueo en 2 pasos:
    1. Paso 1: Botón de suscripción a `@SolucionDigital360?sub_confirmation=1` que inicia el contador de verificación de 10 segundos (`Verificando suscripción... (10s)`).
    2. Paso 2: Habilitación del botón verde de descarga directa tras completar la cuenta regresiva, registrando el incremento en vivo en Supabase (`/api/downloads`).
- **☁️ Migración a Cuenta Dedicada en Vercel:**
  - Vinculación del proyecto `solucion-digital360` en una cuenta independiente de Vercel (`victor-8be5`) conservando el dominio oficial `https://solucion-digital360.vercel.app` para aislar su cuota de recursos.
- **📐 Ajuste de Proporción y Márgenes del Modal de Descarga:**
  - Redimensión de los 4 modales (`max-w-md`, `max-h-[88vh] overflow-y-auto`, `p-5 sm:p-6`, `space-y-3.5`) para garantizar márgenes superiores e inferiores visibles en pantallas de laptop sin cortes.

## 📌 Versión 1.5.3 — Octubre 2026: Ajuste de Precio de Oferta de FixPOS Pro a $1,500.00 MXN
- **🏷️ Actualización de Precio Promocional para FixPOS Pro:**
  - Reducción del precio de oferta de Licencia Vitalicia de `$2,000.00 MXN` a `$1,500.00 MXN` (precio anterior tachado de `$3,500.00 MXN`).
  - Sincronización en la base de datos de sistemas (`data/sistemas.ts`), reflejando `$1,500.00 MXN` en el catálogo principal (`/`), en el encabezado de detalle (`/sistemas/sistema-gestion-tecnicos`) y en la sección de preguntas frecuentes (FAQ).
  - Actualización del bloque de comparativa *FixPOS Pro vs SaaS* (`components/FixPosVsSaasComparison.tsx`) a `$1,500 MXN`.
  - Dinamización de la propiedad `precio` en `DownloadCtaCard.tsx` y su propagación en `app/sistemas/[slug]/page.tsx` para reflejar con precisión el valor oficial de cada software.

## 📌 Versión 1.5.2 — Octubre 2026: Actualización del Video Tutorial de Cotizador Autónomo
- **🎬 Sustitución del Video Inactivo por Video Oficial Público en YouTube:**
  - Actualización del ID a `OEZBpynrqO8` (*"🚀 GRATIS SISTEMA PARA GENERAR COTIZACIONES"*) en la ficha técnica de Cotizador (`data/sistemas.ts`).
  - Habilitación del reproductor oficial de YouTube en `/sistemas/generador-cotizaciones-pdf`.
  - Integrado con el reproductor nativo oficial y enlaces directos, garantizando la contabilización de visualizaciones para el canal `@SoluciónDigital360`.

## 📌 Versión 1.5.1 — Octubre 2026: Video Tutorial Oficial de FixPOS Pro & Optimización de Métricas de YouTube
- **🎬 Integración del Video Tutorial Oficial de FixPOS Pro:**
  - Asignación del identificador de video oficial `iXte4oZQQyo` en la ficha técnica de FixPOS Pro (`data/sistemas.ts`).
  - Habilitación del reproductor en la página oficial del sistema (`/sistemas/sistema-gestion-tecnicos`) bajo la sección *Demostraciones y Tutoriales en Video*.
- **📊 Garantía Técnica de Contabilización de Reproducciones (YouTube Analytics):**
  - Refactorización de `components/YoutubeEmbed.tsx` para emplear el reproductor nativo embebido oficial de YouTube (`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1`).
  - Eliminación del autoplay forzado que el algoritmo antifraude de YouTube suele descartar o penalizar en las métricas de visualización.
  - El usuario detona la reproducción de forma directa y deliberada sobre el reproductor de YouTube, asegurando que toda visualización de más de 30 segundos sea registrada y sumada al canal `@SoluciónDigital360` y a las estadísticas de YouTube Studio bajo tráfico de fuentes externas.
  - Inclusión de botón de acción complementario para *"Ver directamente en YouTube"* y enlace oficial al canal.

## 📌 Versión 1.5.0 — Octubre 2026: FixPOS Pro — Arquitectura Empresarial de 8 Módulos & Comparativa Estratégica vs SaaS
- **🏛️ Integración de la Arquitectura Oficial de 8 Módulos Ejecutivos:**
  - Actualización integral de la ficha técnica de FixPOS Pro (`data/sistemas.ts`) estructurando los 8 bloques empresariales:
    1. *Módulo 1: Recepción Express & Blindaje Contractual* (Firma digital biométrica en pantalla, patrón gráfico 9 puntos, checklist preventivo certificado y autocompletado predictivo).
    2. *Módulo 2: Inspección Pericial & Cámara Remota por QR* (Escaneo instantáneo con cualquier smartphone, compresión inteligente WebP y auditoría fotográfica histórica antes/durante/después).
    3. *Módulo 3: Mesa de Control Operativo & Trazabilidad Técnica* (Tablero dinámico de estados, detección automática de historial por Serie/IMEI con alertas de garantía y bitácora inmutable).
    4. *Módulo 4: Centro Multiformato de Impresión & Notificaciones Digitales* (Tickets térmicos 80mm/58mm con Code 128 y QR, hojas membretadas carta con talón desprendible, etiquetas adhesivas continuas 80mm y compactas 40x30/50x30mm, y WhatsApp Web en 1 clic).
    5. *Módulo 5: Punto de Venta (POS) & Control de Refacciones e Insumos* (Lectores de código de barras USB, descuento de stock en órdenes de servicio computando el costo exacto de la pieza y semáforo anti-desabasto).
    6. *Módulo 6: Inteligencia Financiera & Principio de Devengo Proporcional (COGS)* (Cálculo de margen neto real sobre mano de obra, devengo contable en anticipos, gestión de cuentas por pagar a proveedores a crédito 7/15/30 días y reportes exportables a Excel/CSV).
    7. *Módulo 7: Control de Turnos, Arqueo Físico de Efectivo & Corte Z* (Apertura auditada con fondo de cambio, auditoría ciega comparando conteo físico contra flujo teórico y emisión de comprobante Corte Z con firmas).
    8. *Módulo 8: Seguridad Basada en Roles (RBAC) & Bóveda Local de Datos* (Rol Administrador vs Rol Técnico y Bóveda Local en el Escritorio inmune a desinstalaciones o formateos).
- **⚖️ Nueva Tabla Comparativa Estratégica: FixPOS Pro vs. Sistemas en la Nube (SaaS):**
  - Creación del componente `FixPosVsSaasComparison.tsx` con análisis detallado de 6 criterios clave (Modelo de Pago, Dependencia de Internet, Privacidad de Datos en Bóveda Local, Evidencia por Cámara QR, Costo Real de Refacciones COGS y Auditoría Ciega con Corte Z).
  - Diseño responsivo con tabla ejecutiva en escritorio y tarjetas estilizadas en móvil y tablet.
- **📺 Reemplazo Temporal de Video por Canal Oficial de YouTube:**
  - Configuración del canal oficial `https://www.youtube.com/@Soluci%C3%B3nDigital360` mediante banner interactivo con botón directo al canal en `YoutubeEmbed.tsx` en lo que se sube el video tutorial oficial.
- **✨ Renderizado Mejorado de Módulos:**
  - Enriquecimiento de la visualización en `app/sistemas/[slug]/page.tsx` para presentar títulos de módulos en negrita seguidos de la descripción técnica y ejecutiva.
- **⏱️ Unificación Oficial de la Prueba de 7 Días para FixPOS Pro:**
  - Actualización de los textos en la página de producto y tarjeta de descarga: *"Prueba FixPOS Pro Gratis por 7 Días con todas sus funciones habilitadas. Sin tarjeta de crédito, sin compromisos y con la posibilidad de conservar todos tus registros al activar tu licencia definitiva."*
- **📥 Botón de Descarga Directa y Marcador Inicial en 30 para FixPOS Pro:**
  - Habilitación del botón oficial *Descargar Instalador* en la tarjeta de conversión de FixPOS Pro (`DownloadCtaCard.tsx` y `data/sistemas.ts`), conectado directamente al ejecutable oficial: `https://github.com/victorhernandez-art/taller/releases/download/v1.4.0/FixPOS-Pro-Setup-1.4.0.exe`.
  - Configuración del marcador inicial persistente en **30 descargas** sincronizado en base de datos PostgreSQL de Supabase, `data/downloads.json` y `app/api/downloads/route.ts`.
  - Mecanismo consecutivo garantizado: cada descarga incrementa en vivo consecutivamente (31, 32, 33...) con actualización inmediata en frontend y base de datos.
- **🏷️ Corrección de Clasificación (Eliminación de Etiqueta SaaS en FixPOS Pro):**
  - Se eliminó el badge `Sistema SaaS Profesional` en la cabecera de FixPOS Pro (`app/sistemas/[slug]/page.tsx`), conservando exclusivamente las etiquetas oficiales que reflejan su naturaleza real: `100% Offline`, `Red LAN & QR` y `Licencia Vitalicia`.
- **📝 Depuración de Textos Comerciales:**
  - Se eliminó la mención a *"plantillas de diagnóstico"* en el encabezado de categorías multirrubro (`components/SupportedCategories.tsx`).
- **🃏 Galería Dinámica 3D Interactiva para FixPOS Pro (`components/ScreenshotShowcase.tsx`):**
  - Reemplazo de la demostración estática / automática de 2 columnas por una galería interactiva en formato baraja de cartas 3D con perspectiva CSS (`perspective: 1400px`), idéntica al diseño dinámico de GymWeb.
  - Actualización de las 5 capturas oficiales de FixPOS Pro v1.4.0 en alta definición: Recepción en 4 pasos, Punto de Venta con carrito, Contabilidad y Flujo de Caja COGS, Servidor LAN & QR y Login.
  - **100% Nitidez sin capas oscuras:** Eliminación de cualquier gradiente o capa superpuesta oscurecedora para garantizar máxima legibilidad y nitidez de todos los datos en pantalla. Detalle explicativo posicionado elegantemente debajo del escenario 3D.
- **🔓 Flujo Sub2Unlock en Modal de Descarga de Office 2019 (`components/OfficeDownloadBox.tsx`):**
  - Implementación de desbloqueo por suscripción en 2 pasos: se elimina la descarga automática inicial.
  - **Paso 1:** Botón de suscripción a YouTube (`sub_confirmation=1`) que detona la verificación.
  - **Paso 2:** Botón de descarga con cuenta regresiva de 10 segundos (*"Verificando suscripción... 10s"*) que cambia a estado activo verde al finalizar (*"✅ ¡Enlace desbloqueado! Descargar Office 2019"*).
  - **Persistencia en navegador:** Guardado del estado en `localStorage` (`office_download_unlocked: true`) para no obligar al usuario a repetir la espera en la misma sesión o recargas.
  - Preservación total del banner de metas Office 2021 y la tarjeta oscura de Soluciones Empresariales.
- **🏋️ Eliminación de Capa Oscura en Galería 3D de GymWeb (`components/Gym3DFeatureCards.tsx`):**
  - Se eliminó por completo el degradado oscurecedor superpuesto (`bg-gradient-to-t`) que tapaba la parte baja de las capturas de pantalla de gimnasio.
  - Reubicación de los datos informativos (tag, badge, título y descripción) en un bloque limpio y legible debajo del escenario 3D, con botones de paso rápido (`<` y `>`) en cabecera.
  - Capturas de pantalla 100% nítidas y despejadas para Login Glassmorphism, Socios con saldos deudores y Servidor LAN con código QR.
- **🎨 Optimización Cromática en YT Downloader (`app/herramientas/yt-downloader/page.tsx` & `components/YTDownloaderDownloadBox.tsx`):**
  - Sustitución de todos los textos, badges, bordes y viñetas en color rojo/rosa (`rose-600`, `rose-100`, etc.) por una paleta agradable y profesional en tonos índigo (`indigo-600`, `indigo-50`), violeta y esmeralda (`emerald-600`), eliminando la sensación visual de estado de error o advertencia para el usuario.
  - Se reservó el color rojo exclusivamente para la identidad oficial de YouTube: ícono de la marca (`#FF0000`) y botón de suscripción al canal oficial en el modal (`bg-red-600`).

---

## 📌 Versión 1.4.9 — Octubre 2026: Activación de FixPOS Pro (Gestión Técnica, POS & Red LAN)
- **🚀 Activación en Catálogo Principal (`app/page.tsx`):**
  - Cambio de estado a disponible (`proximamente: false`), habilitando el badge **`Premium`**, el precio de oferta vitalicia `$2,000.00 MXN` (con `$3,500.00 MXN` tachado) y el botón activo **`Ver Detalle del Sistema`**.
  - Renombrado oficial del software de servicio técnico a **`FixPOS Pro — Gestión Técnica, POS & Red LAN`**.
- **🌐 Generación y Despliegue de la Página de Detalle (`/sistemas/sistema-gestion-tecnicos`):**
  - Habilitación de la ruta estática oficial SSG en producción.
  - Sincronización del nombre FixPOS Pro en las secciones de comparativa, demostración interactiva (`ScreenshotShowcase`), categorías soportadas (`SupportedCategories`), conexión LAN (`LanAndRolesSection`) y selector de monedas (`CurrencySelector`).

---

## 📌 Versión 1.4.8 — Octubre 2026: GymWeb — Eliminación Definitiva del Showcase de la Tarjeta de Catálogo
- **🧹 Tarjeta Limpia y Homogénea en Catálogo:**
  - Se eliminó de forma definitiva el componente 3D de la tarjeta de catálogo en [app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx), dejando la tarjeta con su formato simétrico, precio y descripción ejecutiva.
- **🌟 Showcase 3D en Página de Detalle:**
  - El escaparate de cartas 3D a gran escala permanece activo y visible exclusivamente en la página de producto ([app/sistemas/[slug]/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/sistemas/%5Bslug%5D/page.tsx)).

---

## 📌 Versión 1.4.7 — Octubre 2026: GymWeb — Gran Formato y Escalado de Cartas 3D
- **📐 Aumento Significativo de Dimensiones Visuales:**
  - Se incrementó la escala del componente [components/Gym3DFeatureCards.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/Gym3DFeatureCards.tsx) aumentando el contenedor hasta `max-w-5xl`, la altura del escenario 3D hasta `580px` en pantallas de escritorio, y la carta frontal hasta `820px` de ancho máximo.
  - La separación angular y profundidad Z de las cartas laterales se amplió proporcionalmente (`translate-x-36`), permitiendo que el contenido de las capturas sea completamente legible sin necesidad de zoom.
  - Ajuste de tipografía a gran formato (`text-2xl` para títulos, badges destacados y puntos de navegación expandidos).

---

## 📌 Versión 1.4.6 — Octubre 2026: GymWeb — Rediseño Limpio y Ampliado de Cartas 3D (Sin Marco de Fondo)
- **✨ Eliminación del Marco de Fondo y Aumento de Escala:**
  - Se eliminó por completo el contenedor oscuro exterior, bordes pesados y cajas de texto redundantes en [components/Gym3DFeatureCards.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/Gym3DFeatureCards.tsx).
  - El escenario se centra 100% en la baraja de cartas 3D a mayor tamaño (`w-[88%]`, `aspect-[16/10]`), permitiendo apreciar las capturas nítidas y espaciosas directamente dentro de la tarjeta de GymWeb ([app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx)) y en su página de detalle.
- **🃏 Mecanismo Interactivo de Pase con Clic:**
  - Al hacer clic en la carta frontal, pasa fluidamente a la siguiente; al hacer clic en las cartas laterales, la seleccionada avanza al frente con su animación tridimensional y resplandor cian.
  - Se conserva el botón de lupa/zoom para ampliar en lightbox de pantalla completa y los indicadores minimalistas tipo píldora.

---

## 📌 Versión 1.4.5 — Octubre 2026: GymWeb — Restauración de Tarjeta Limpia en Catálogo y Centralización del Showcase 3D
- **🧹 Limpieza y Homogeneidad en Catálogo Principal (`app/page.tsx`):**
  - Se removió el bloque interactivo de la tarjeta de catálogo para mantener la cuadrícula simétrica, limpia y compacta.
  - La tarjeta vuelve a mostrar únicamente el título, precio, descripción resumida y botón de acceso al detalle.
- **🌟 Centralización en Página de Detalle (`/sistemas/sistema-gestion-gimnasios`):**
  - El componente 3D con las 3 cartas interactivas (`Gym3DFeatureCards.tsx`) y modal lightbox se conserva activo en la página de producto de GymWeb con ancho óptimo de visualización.

---

## 📌 Versión 1.4.4 — Octubre 2026: GymWeb — Showcase Interactivo 3D Estilo Cartas (Nuevas Funciones Implementadas)
- **🃏 Nuevas Funciones Implementadas en Formato 3D (Efecto Baraja / Cartas):**
  - Creación del componente especializado [components/Gym3DFeatureCards.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/Gym3DFeatureCards.tsx) integrado directamente en la tarjeta de GymWeb en el catálogo principal ([app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx)) y en la página de detalle ([app/sistemas/[slug]/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/sistemas/%5Bslug%5D/page.tsx)).
  - **Organización solicitada de las 3 imágenes oficiales:**
    1. **Carta 1 (Tercera imagen subida, colocada como primera):** `Pantalla de Acceso Glassmorphism` (`/gym/gym-login.png`) — Autenticación corporativa moderna con interfaz dark mode, diseño translúcido y fondo inmersivo.
    2. **Carta 2 (Primera imagen subida):** `Directorio y Control de Socios` (`/gym/gym-socios.png`) — Módulo de socios, filtros rápidos de saldo deudor, difusiones masivas por WhatsApp y exportación a Excel.
    3. **Carta 3 (Segunda imagen subida):** `Servidor de Red Local (LAN) & QR` (`/gym/gym-red-lan.png`) — Conexión multi-dispositivo por red Wi-Fi sin internet mediante código QR y sincronización en tiempo real.
  - **Física 3D y Efectos Visuales:**
    - Perspectiva 3D con elevación Z, rotación angular en abanico (`rotate-0`, `rotate-6`, `-rotate-6`) y sombras volumétricas neón cian.
    - Selector interactivo de cartas (tabs de 1 clic), flechas de navegación y badge animado con ping visual `Nuevas Funciones Implementadas`.
    - Modal Lightbox en pantalla completa para inspeccionar cada captura en resolución nativa con zoom y descripciones ampliadas.

---

## 📌 Versión 1.4.3 — Octubre 2026: Cotizador — Actualización del Enlace Oficial del Instalador
- **📥 Nuevo Enlace del Instalador Autónomo (.exe):**
  - El botón *Descargar Cotizador Gratis* en la página del sistema ([data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts)) ahora apunta al nuevo ejecutable publicado en GitHub Releases: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v1.0/Instalador_Cotizador.exe`.
  - Se sincronizó la respuesta en la sección de Preguntas Frecuentes (FAQ) para referenciar el nuevo nombre del instalador `Instalador_Cotizador.exe`.

---

## 📌 Versión 1.4.2 — Octubre 2026: GymWeb — Módulo 9 Red Local (LAN) y Sincronización en Tiempo Real
- **📶 Nuevo Módulo en Funciones Incluidas:**
  - Se agregó el Módulo 9 en [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts): otros dispositivos se conectan por red local (QR o dirección de acceso) para realizar cambios, y lo realizado se guarda en tiempo real en la página principal del sistema, sin internet.

---

## 📌 Versión 1.4.1 — Octubre 2026: GymWeb — Actualización del Instalador a v2.6
- **🏋️ Nuevo Enlace de Descarga:**
  - El botón *Descargar Instalador* de GymWeb ([data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts)) ahora apunta a `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v2.6.1/Instalador_GymWeb_Windows_v2.6.zip` (antes v2.5).

---

## 📌 Versión 1.4.0 — Octubre 2026: Corrección de Enlace de Descarga Office 2019 a Release Original (.RAR)
- **📥 Actualización de Enlace y Paquete de Descarga Oficial:**
  - Se corrigió la URL del botón de descarga en la página de Office 2019 ([app/herramientas/office-2019/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/herramientas/office-2019/page.tsx)), apuntando directamente al release oficial de GitHub: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2019/OfficeLicenciaOriginal2019.rar`.
- **🏷️ Coherencia de Interfaz y Guía de Instalación:**
  - Actualización del botón en [components/OfficeDownloadBox.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/OfficeDownloadBox.tsx) de `Descargar Gratis (.ZIP)` a `Descargar Gratis (.RAR)`.
  - Actualización de los pasos de instalación en la página tutorial para indicar la descompresión del archivo `.rar` con WinRAR o 7-Zip.

---

## 📌 Versión 1.3.9 — Octubre 2026: Corrección Visual a Fondo Gris Claro & Reproducción Directa de Video (YT Downloader)
- **🎨 Homogeneización Visual a Fondo Gris Claro:**
  - Sustitución de los fondos oscuros (`bg-slate-900`, `bg-slate-950`) en la sección de demostración de video ([components/FacebookReelEmbed.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/FacebookReelEmbed.tsx)), en el marco de vista previa de la app y en el marcador de descargas por un gris suave profesional (`bg-slate-100/90` con bordes `border-slate-200` y textos `text-slate-900` / `text-slate-700`).
- **🎬 Solución Definitiva de Reproducción de Video Reel de Facebook:**
  - Diagnóstico: Facebook bloquea la inserción embebida por iframe en videos que contienen canciones protegidas por derechos de autor (arrojando el error *"No disponible: Este video no se puede insertar porque podría incluir contenido que es propiedad de otra persona"*).
  - Solución: Se eliminó el iframe problemático y se integró un reproductor interactivo con portada HD que abre el video de manera directa y oficial en Facebook al pulsar sobre la miniatura o el botón destacado, permitiendo reproducir el video sin ningún bloqueo ni restricciones de copyright.

---

## 📌 Versión 1.3.8 — Octubre 2026: Favicon Oficial e Icono de Pestaña Web (.ico, .png & apple-icon)
- **🎨 Integración del Isotipo Oficial en la Pestaña del Navegador:**
  - **Recorte y Calibración del Isotipo:** Procesamiento de alta definición a partir del logotipo corporativo oficial (`media_1791592071080.png`), aislando el emblema circular tecnológico (engranaje azul y circuito tecnológico verde con micro-conexiones) con fondo transparente y proporción cuadrada perfecta 1:1.
  - **Generación de Formatos Multi-Resolución:**
    - `public/favicon.ico`: Formato estándar ICO con capas optimizadas para navegadores web de escritorio y móviles.
    - `public/icon.png`: Icono PNG de alta fidelidad 512x512 para pantallas Retina y PWA.
    - `public/icon-192.png`: Icono 192x192 para compatibilidad con dispositivos Android.
    - `public/apple-icon.png`: Icono táctil 180x180 para dispositivos Apple iOS y Safari.
  - **Configuración de Metadatos (`app/layout.tsx`):** Registro de `icons` en `metadata` vinculando `icon`, `shortcut` y `apple` para reconocimiento universal en todos los motores de renderizado.

---

## 📌 Versión 1.3.7 — Octubre 2026: GymWeb — Cobertura Multi-País (20 Países), Moneda Local & LADA Automática, Tickets por WhatsApp y Ventas a Crédito
- **🏋️ Módulo de Configuración Multi-País y Multimoneda Automática:**
  - **Soporte Oficial para 20 Países:** Integración de la lista completa e interactiva con los 20 países admitidos: México (`MX`, `$ MXN`, Lada `+52`), Argentina (`AR`, `$ ARS`, Lada `+54`), Colombia (`CO`, `$ COP`, Lada `+57`), Chile (`CL`, `$ CLP`, Lada `+56`), Perú (`PE`, `S/ PEN`, Lada `+51`), Ecuador (`EC`, `$ USD`, Lada `+593`), Guatemala (`GT`, `Q GTQ`, Lada `+502`), Costa Rica (`CR`, `₡ CRC`, Lada `+506`), Panamá (`PA`, `B/. PAB`, Lada `+507`), Honduras (`HN`, `L HNL`, Lada `+504`), El Salvador (`SV`, `$ USD`, Lada `+503`), Nicaragua (`NI`, `C$ NIO`, Lada `+505`), República Dominicana (`DO`, `RD$ DOP`, Lada `+1`), Bolivia (`BO`, `Bs BOB`, Lada `+591`), Paraguay (`PY`, `₲ PYG`, Lada `+595`), Uruguay (`UY`, `$U UYU`, Lada `+598`), Venezuela (`VE`, `Bs. VES`, Lada `+58`), Puerto Rico (`PR`, `$ USD`, Lada `+1`), España (`ES`, `€ EUR`, Lada `+34`) y Estados Unidos (`US`, `$ USD`, Lada `+1`).
  - **Autoselección de Moneda y LADA:** Especificación clara de que al seleccionar el país en el apartado de Configuración de GymWeb, el sistema autoconfigura en tiempo real el símbolo real de la moneda local en todos los precios y la LADA telefónica oficial asignada para envíos.
  - **Componente Visual Dedicado (`components/GymCardCountriesPreview.tsx`):** Selector interactivo integrado directamente dentro de la tarjeta de gimnasio en el catálogo principal (`app/page.tsx`), replicando fielmente la interfaz del módulo de configuración del sistema GymWeb.
- **📱 Tickets de Comprobante de Pago y Venta por WhatsApp:**
  - Incorporación en el Módulo 4 de Cobranza del envío directo vía WhatsApp de tickets de comprobantes de pago de membresías o ventas de productos con 1 solo clic.
- **💳 Ventas a Crédito y Reporte de Cuenta Individual por Socio:**
  - Opción para otorgar membresías y productos de la tienda a crédito, con control de saldos pendientes, registro de abonos y generación del reporte de la cuenta individual por cada socio (socios deudores).
- **🌐 Expansión en la Página de Detalle (`app/sistemas/sistema-gestion-gimnasios`):**
  - Módulo interactivo de países (`components/CurrencySelector.tsx`) habilitado en la vista de detalle con selector en vivo, tabla de banderas y desglose de LADA y símbolo de moneda local.

---

## 📌 Versión 1.3.6 — Octubre 2026: Nueva Herramienta Gratuita YT Downloader (Música y Videos de YouTube Sin Anuncios)
- **🎵 Integración Oficial de YT Downloader v2.0:**
  - **Nueva Tarjeta en Catálogo (`components/HerramientasGratuitas.tsx`):** Incorporación de la tarjeta interactiva *YT Downloader — Música & Videos Sin Anuncios*, con imagotipo neón musical (`yt-downloader-icon.svg`), aura luminosa fucsia/rose (`bg-rose-500`), física magnética reactiva al cursor y levitación continua.
  - **Reorganización a 4 Columnas:** Ajuste del grid a `grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6` garantizando una presentación simétrica y balanceada de las 4 herramientas disponibles.
  - **Nueva Página Dedicada (`app/herramientas/yt-downloader/page.tsx`):**
    - Showcase visual con mockup en marco oscuro de la captura real de la aplicación (`yt-downloader-preview.png`).
    - **🎬 Video Demostración Oficial (Facebook Reel Embed):** Integración de [`FacebookReelEmbed.tsx`](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/FacebookReelEmbed.tsx) con el reel oficial (`https://www.facebook.com/reel/2226372958286827`), portada nativa en alta definición (`yt-downloader-reel-cover.jpg`), reproductor interactivo 9:16 y botón de acceso directo a Facebook.
    - **⭐ Características Especiales:** Selector de estilo musical en barra superior (Norteño, Rock, Pop, DJ/Urbano o Auto), detección inteligente de duplicados para evitar uso innecesario de almacenamiento, y cola de descargas simultáneas de hasta 3 enlaces en paralelo.
    - **📥 Pasos para Instalar:** Ejecución de `SD360 YT Downloader Setup 2.0.0.exe`, resolución guiada de la pantalla azul de Windows SmartScreen ("Más información" -> "Ejecutar de todas formas"), asistente de selección de carpeta e instalación, y creación automática de accesos directos en Escritorio y Menú Inicio.
    - **🎵 Guía de Uso Rápido:** Flujo claro en 6 etapas: abrir app, configurar carpeta de descarga, pegar enlace de YouTube, buscar miniatura y datos, seleccionar formato (Audio MP3 o Video MP4) y descargar.
    - Tabla de requisitos del sistema recomendados para Windows 10 y 11 (64 bits).
  - **Módulo de Descarga (`components/YTDownloaderDownloadBox.tsx`):**
    - Enlace al instalador oficial ejecutable en Google Drive (`https://drive.google.com/file/d/1dOgcOtdbSb-3u89ZGnc5S8Foom7c_jAA/view?usp=sharing`).
    - Marcador dinámico en tiempo real sincronizado con API y almacenamiento local.
    - Modal de agradecimiento tras descarga invitando a la suscripción en el canal oficial de YouTube `@SoluciónDigital360` y venta cruzada a los SaaS comerciales (Taller y Gimnasios).
    - Botón de asistencia directa por WhatsApp preconfigurado.
  - **Persistencia en Backend (`app/api/downloads/route.ts` & `data/downloads.json`):** Registro de métricas con clave `yt_downloader_downloads` y 245 descargas base.

---

## 📌 Versión 1.3.5 — Octubre 2026: Módulo Oficial de Wondershare Filmora & Catálogo Gratuito Completo
- **🎬 Integración de Wondershare Filmora en Herramientas Gratuitas:**
  - **Nueva Tarjeta en Catálogo (`components/HerramientasGratuitas.tsx`):** Sustitución de la tarjeta previa por *Wondershare Filmora — Edición Profesional*, con imagotipo oficial (`filmora-icon.png`), halo luminoso verde azulado/teal (`bg-teal-400`), levitación continua y respuesta magnética al cursor.
  - **Nueva Página Dedicada (`app/herramientas/filmora/page.tsx`):** Cobertura completa de herramientas de edición tradicional (corte, división y ajuste magnético), animación avanzada (keyframes, curvas de velocidad y rastreo de movimiento), composición visual y sonora (chroma key, máscaras, pantalla dividida, mezcla y sincronización de audio) y corrección de color con LUTs 3D, titulación animada y grabador de pantalla.
  - **Módulo de Descarga (`components/FilmoraDownloadBox.tsx`):** Conectado al release oficial `Filmora.rar` en GitHub Releases, con marcador dinámico de descargas en tiempo real y modal de suscripción/venta cruzada.
  - **Persistencia en API (`app/api/downloads/route.ts` & `data/downloads.json`):** Registro de métricas con clave `filmora_downloads` y 195 descargas base.

---

## 📌 Versión 1.3.4 — Octubre 2026: Identidad Visual Oficial de Nitro PDF Pro y Microsoft Office 2019
- **🎨 Integración de Imagen y Logo Oficial de Nitro PDF:**
  - **Procesamiento y Calibración Gráfica:** Ajuste preciso de la imagen oficial de Nitro PDF, removiendo márgenes excedentes y generando versiones en alta definición con transparencia (`nitro-pdf-icon.png` y `nitro-pdf-logo.png`).
  - **Tarjeta en Herramientas Gratuitas (`components/HerramientasGratuitas.tsx`):** Sustitución del icono genérico por el imagotipo oficial de Nitro PDF con halo luminoso anaranjado, levitación continua y física magnética interactiva con JavaScript.
  - **Encabezado en Página Tutorial (`app/herramientas/nitro-pdf/page.tsx`):** Incorporación del logotipo corporativo y badge oficial junto al título principal para reforzar la presentación profesional de SaaS.
- **💼 Integración de Imagen y Logo Oficial de Microsoft Office 2019:**
  - **Extracción y Optimización de Activos:** Separación y renderizado en transparencia del imagotipo 3D oficial (`office-2019-icon.png`), el logotipo corporativo completo (`office-2019-logo.png`) y la suite de iconos Word, Excel, Outlook y PowerPoint (`office-2019-suite.png`).
  - **Tarjeta en Herramientas Gratuitas (`components/HerramientasGratuitas.tsx`):** Reemplazo del icono genérico de cuadrícula azul por el imagotipo oficial de Office con aura luminosa bermellón/rojo anaranjado (`#EA4125`), levitación suave y animación tridimensional magnética.
  - **Encabezado en Página Tutorial (`app/herramientas/office-2019/page.tsx`):** Badge oficial y logotipo integrado en el título principal.

---

## 📌 Versión 1.3.3 — Octubre 2026: Sincronización Global de Descargas con Supabase y Sistema Anti-Pausa 24/7
- **🗄️ Persistencia en la Nube con Supabase (PostgreSQL):**
  - **Diagnóstico previo:** En Vercel Serverless las funciones son efímeras y el sistema de archivos es de solo lectura; por tanto, los contadores de descargas se mantenían temporalmente en memoria local (`localStorage`), regresando al número base cada vez que un usuario borraba su caché o ingresaba desde otro dispositivo.
  - **Integración Nativa de Supabase (`lib/supabase.ts` y `app/api/downloads/route.ts`):** Conexión directa y tolerante a fallos configurada con URL y Anon Key pública blindada mediante Row Level Security (RLS) en la tabla `downloads`.
  - **Calibración de Marcadores Base:** Actualizados y sincronizados en la base de datos de producción:
    - **Nitro PDF:** 160 descargas base (superando el bloqueo anterior de 142).
    - **Office 2019:** 230 descargas base.
    - **GymWeb:** 375 descargas base.
    - **Taller Técnico:** 540 descargas base.
  - **Conteo Atómico en Tiempo Real:** Al hacer clic en descargar, la API ejecuta un `upsert` inmediato que guarda el incremento en Supabase y actualiza la interfaz de forma síncrona para todos los visitantes del mundo.
- **🛡️ Mecanismo Anti-Pausa 24/7 para Supabase (GitHub Actions):**
  - **Protección contra Inactividad de 7 Días:** Supabase Free Tier suspende proyectos que pasan 7 días continuos sin tráfico.
  - **Endpoint Keep-Alive (`app/api/keepalive/route.ts`):** Endpoint ligero que consulta la tabla `downloads` y confirma estado operativo.
  - **Cron Autónomo en GitHub Actions (`.github/workflows/keepalive.yml`):** Flujo de trabajo programado que envía un ping REST automático a Supabase cada 3 días, garantizando actividad permanente 24/7/365 sin depender de configuraciones complejas ni incurrir en costos.
  - **Estabilidad de Despliegue en Vercel:** Se retiró `vercel.json` para eliminar fallos del constructor de Vercel, permitiendo despliegues automáticos limpios e instantáneos vía Git.

---

## 📌 Versión 1.3.2 — Octubre 2026
- **🧹 Limpieza Visual en Tarjeta de Office 2019:**
  - Se eliminó el banner redundante de la tarjeta de descarga para evitar duplicidad, concentrando el llamado de suscripción y meta de Office 2021 de forma limpia y exclusiva dentro del modal interactivo de descarga.

---

## 📌 Versión 1.3.1 — Octubre 2026
- **📢 Optimización de Redacción en Llamado a la Acción (Office 2019):**
  - **Actualización de Mensaje en Modal y Tarjeta:** Ajustado al copy oficial persuasivo: *"Suscríbete y comparte para que estés enterado de los programas que estaré publicando. Si este canal sube a más suscriptores estaré subiendo Office 2021 totalmente gratis Licencia original."*

---

## 📌 Versión 1.3.0 — Octubre 2026
- **✨ Iconos Animados e Interactivos en Tarjetas Gratuitas (`components/HerramientasGratuitas.tsx`):**
  - **Física e Interactividad con JavaScript:** Subcomponente interactivo que detecta el movimiento del cursor (`onMouseMove`) con respuesta magnética tridimensional (inclinación, traslación suave y escala fluida).
  - **Animación Continua en Reposo:** Keyframe `.animate-icon-float` en `app/globals.css` con levitación orgánica y halo perimetral de pulso luminoso (`glow` temático por herramienta).
  - **Iconografía Profesional y de Prestigio:** Cero estrellas ni destellos ficticios. Se implementan iconos técnicos y sobrios acordes al software: `FileCheck2` (Nitro PDF), `LayoutGrid` (Office 2019) y `Calculator` (Generador de Cotizaciones).

---

## 📌 Versión 1.2.9 — Octubre 2026
- **🚀 Incentivo de Crecimiento & Suscripción en Módulo Office 2019:**
  - **Banner Promocional de Comunidad (Meta Office 2021):** Incorporado en la tarjeta de descarga con llamado a compartir y suscribirse al canal con la promesa de liberar *Office 2021 totalmente gratis con Licencia original*.
  - **Llamado en Modal de Agradecimiento:** Destacado visual arriba del botón de suscripción a YouTube (`@SoluciónDigital360`) para maximizar la conversión de usuarios que descargan el instalador.

---

## 📌 Versión 1.2.8 — Octubre 2026
- **💻 Módulo Office 2019 Profesional — Video Tutorial YouTube, Descarga & Modal:**
  - **Nueva ruta dedicada `/herramientas/office-2019`:** Página de aterrizaje completa con reproductor embebido de YouTube para el tutorial oficial (`L1HGFcqHDsI`).
  - **Módulo de Aplicaciones Incluidas:** Word, Excel, PowerPoint, Outlook y OneNote con iconos y estilos representativos.
  - **Caja de Descarga Interactiva (`components/OfficeDownloadBox.tsx`):** Doble acción que abre la descarga directa del archivo ZIP en GitHub Releases e inicia el modal de suscripción a YouTube y venta cruzada a sistemas (`/#sistemas`).
  - **Marcador Dinámico de Descargas:** Contador en tiempo real sincronizado con API `/api/downloads` y persistencia en `localStorage`.
  - **Descargo de Responsabilidad Legal:** Tarjeta de advertencia orientada al uso de licencias legítimas sin métodos de evasión de licencias.
  - **Tarjeta en Catálogo:** Actualización de la tarjeta 2 en la sección de herramientas gratuitas a *Office 2019 Profesional — Guía & Licencia*.

---

## 📌 Versión 1.2.7 — Septiembre 2026
- **🎁 Modal Interactivo de Descarga & Cross-Selling:**
  - **Doble acción en botón "Descargar Gratis":** Inicia la descarga directa en nueva pestaña y despliega de inmediato un modal centrado con fondo semitransparente.
  - **Suscripción a YouTube:** Botón destacado de YouTube con enlace oficial al canal `@SoluciónDigital360`.
  - **Banner de Venta Cruzada:** Tarjeta corporativa que enlaza a los sistemas administrativos y desarrollo a medida (`/#sistemas`).
  - **Accesibilidad:** Cierre del modal mediante botón X, tecla Escape y clic en el backdrop.
- **📄 Sección Completa de Funcionalidades de Nitro PDF Pro:**
  - Grid de 4 categorías: Trabajar con PDFs, Firmar y llenar documentos, Convertir archivos (con badges interactivos de Office) y Proteger documentos con contraseña.

---

## 📌 Versión 1.2.6 — Septiembre 2026
- **📄 Módulo Nitro PDF Pro — Video Tutorial, Descarga & Analítica:**
  - **Nueva ruta dedicada `/herramientas/nitro-pdf`:** Página de aterrizaje optimizada con reproductor nativo HTML5 con video oficial alojado en GitHub Releases CDN (`Nitro.PDF.mp4`, sin publicidad ni iframes).
  - **Marcador Dinámico de Descargas:** Componente `components/NitroDownloadBox.tsx` con indicador verde de actividad en tiempo real, persistencia local (`localStorage`) e incremento automático en base de datos al descargar.
  - **Descargo de Responsabilidad Oficial:** Tarjeta de advertencia legal con diseño personalizado para Solución Digital 360 (fines educativos/demostrativos).
  - **Enlace de Descarga Directa:** Instalador oficial conectado a GitHub Releases (`Nitro.PDF.Pro.14.41.0.15.x64.Enterprise.rar`).
  - **Actualización de Tarjeta en Catálogo:** Reemplazo de la tarjeta de calculadora por *Nitro PDF Pro — Guía & Descarga* con botón directo a la página.
  - **Guía de Instalación:** Paso a paso visual en 4 etapas, requisitos recomendados y botón de soporte vía WhatsApp.

---

## 📌 Versión 1.2.5 — Septiembre 2026
- **🆓 Nueva Sección: Herramientas de Apoyo Gratuitas:**
  - **Nuevo componente `components/HerramientasGratuitas.tsx`:** Sección visible en la página principal (`/`) debajo del catálogo de sistemas premium.
  - **3 tarjetas gratuitas:** Calculadora de Costos de Taller, Plantilla de Control de Asistencia y Generador de Cotizaciones Básico.
  - **Diseño diferenciado:** Borde superior degradado `emerald → teal → blue`, badges "Gratis" verde, botones outline `border-2 border-emerald-500` para no competir visualmente con los CTAs de pago.
  - **Micro-animaciones:** Punto pulsante `animate-ping` en el badge de sección, destello de fondo en hover de tarjeta e ícono con `scale-110` al pasar el cursor.
  - **Navegación unificada (Navbar y Footer):** Enlace directo a 'Herramientas Gratis' (`/#herramientas-gratuitas`) añadido en la barra superior (escritorio y móvil) y en el pie de página.
  - **Accesibilidad:** `aria-labelledby`, `aria-label` en cada botón e IDs únicos por herramienta.

---

## 📌 Versión 1.2.4 — Septiembre 2026
- **⚡ Corrección y Persistencia del Contador de Descargas:**
  - **Persistencia en Navegador (localStorage):** Implementación de almacenamiento local inmediato (`sd360_downloads_gym` / `sd360_downloads_taller`) para evitar que el contador se reinicie o descienda a 364 al recargar la página o volver a visitarla.
  - **Eliminación de Bloqueo Permanente:** Se sustituyó el flag estático de descarga única por un debounce de 1.5s, permitiendo registrar descargas sucesivas de prueba.
  - **Soporte Híbrido Supabase en API (`/api/downloads`):** Creación del módulo `@/lib/supabase` para persistencia en base de datos PostgreSQL en la nube, con tolerancia a entornos serverless de solo lectura (Vercel) y sincronización con el mayor valor registrado.

---

## 📌 Versión 1.2.3 — Septiembre 2026
- **🏋️ GymWeb (Sistema de Gimnasios):**
  - **Contador Dinámico de Descargas Rediseñado:** Posicionado directamente al lado del botón *Descargar Instalador* con estética oscura moderna, icono de comunidad, punto verde parpadeante de actividad en tiempo real y contador visible **`+364 Descargas del Instalador`**.
  - **Simplificación del Bloque de Precio:** Se retiró el texto secundario de aclaración de moneda para ofrecer una presentación más limpia, directa y enfocada en la propuesta de valor.
  - **Persistencia y API:** Endpoint `app/api/downloads/route.ts` y almacenamiento `data/downloads.json` actualizados para gestionar contadores independientes por sistema (`gimnasio_downloads` y `taller_demo_downloads`), incrementando de manera real cada vez que un usuario hace clic en *Descargar Instalador*.
  - **Mensajería WhatsApp Contextual:** Mensaje predeterminado de solicitud de clave adaptado a `"mi gimnasio"` de forma automática.

---

## 📌 Versión 1.2.2 — Septiembre 2026
- **📅 Sistema de Gestión de Citas y Agendamiento Online:**
  - **Precio actualizado:** Asignado a **`$1,500.00 MXN`** (*Único pago*).
  - **Desactivación temporal (`proximamente: true`):** El sistema permanece visible con su precio y badge *Próximamente*, pero con el botón *Próximamente Disponible* deshabilitado y su ruta `/sistemas/sistema-gestion-citas` protegida con 404 mientras se completa el desarrollo.
- **🏋️ GymWeb — Sistema de Control de Gimnasios (v2.1):**
  - **Enlace de descarga directo:** Configurado con la URL oficial de GitHub Releases (`Instalador_GymWeb_Windows_v2.5.zip`).
  - **Periodo de Prueba:** Actualizado a **7 días de prueba completa** sin restricciones de módulos.
  - **Video Demostrativo:** Integración con ID de YouTube `bkRAztASgNY`, tamaño optimizado amplio y preservación de portada original sin transparencias opacas.
  - **CTA:** Eliminado el botón secundario de llamada para concentrar la acción en descarga y prueba.
- **🚀 Infraestructura y Producción en Vercel:**
  - Ajuste de Framework Preset en Vercel a `Next.js`.
  - Despliegue en producción con éxito en **https://solucion-digital360.vercel.app**.

---

## 📌 Versión 1.2.1 — Septiembre 2026

### 🏋️ 1. Habilitación del Sistema de Control y Gestión de Gimnasios
- **Activación en el Catálogo:**
  - Se eliminó el estado *Próximamente* y se habilitó la tarjeta con el badge **`Premium`**.
  - Precio configurado en **`$2,000.00 MXN`** (oferta con precio anterior de `$3,500.00 MXN` tachado) bajo esquema de **Único Pago — Licencia Vitalicia**.
  - Botón habilitado: **`Ver Detalle del Sistema`** apuntando a `/sistemas/sistema-gestion-gimnasios`.
- **Página de Detalle SSG:**
  - Habilitación de la ruta estática `/sistemas/sistema-gestion-gimnasios` con descripción detallada de funciones (control de membresías, asistencias, POS suplementos, recordatorios WhatsApp), requisitos técnicos y preguntas frecuentes (FAQs).
  - Adaptación de la tarjeta final `DownloadCtaCard.tsx` y llamadas a la acción para solicitud de prueba de 3 días o compra personalizada por WhatsApp.

### 🔧 2. Sistema Taller v1.0 en Modo Desarrollo
- **Desactivación de la Card:**
  - Se configuró con `proximamente: true`.
  - Muestra la insignia **`Próximamente`**, indicador **`EN DESARROLLO`** y el botón deshabilitado **`Próximamente Disponible`**.

---

## 📌 Versión 1.2.0 — Agosto 2026

### 🎨 1. Navegación Global y Nuevas Secciones Institucionales
- **Componente `Navbar.tsx`:** Barra de navegación fija con efecto backdrop blur, logotipo oficial, menú responsivo para móviles y enlaces directos:
  - 🏠 **Inicio** (`/`)
  - 👥 **Quiénes Somos** (`/quienes-somos`)
  - 📞 **Contacto** (`/contacto`)
  - 🔒 **Aviso de Privacidad** (`/privacidad`)
  - 📄 **Términos y Condiciones** (`/terminos`)
  - 💬 **Botón directo de WhatsApp** (`+52 961 120 9361`).
- **Componente `Footer.tsx`:** Pie de página unificado con enlaces de navegación, redes de soporte, aviso legal y sello de seguridad.

### 💰 2. Estrategia de Precios, Oferta y Soporte Técnico
- **Precio Tachado de Oferta:**
  - Sistema Taller v1.0 ahora muestra su precio original tachado de **`$3,500.00 MXN`** rebajado a **`$2,000.00 MXN`** con la etiqueta visible **`Único Pago`**.
- **Soporte Técnico:** Actualizado en todo el sitio web a **6 Meses de Soporte Técnico Gratis + Licencia Vitalicia**.
- **Precios Internacionales:**
  - Incorporación de referencias claras para los 20 países disponibles (México: `$2,000.00 MXN`, Argentina: cotización en ARS por WhatsApp, Latinoamérica/EE.UU./España: moneda local o USDT).

### 🚀 3. Estrategia de Prueba de 3 Días (Full Features)
- **Sustitución del Demo limitado por Prueba de 3 Días:**
  - El cliente descarga el instalador y solicita una clave de prueba de 3 días con el sistema **100% activo** (sin marcas de agua ni restricciones de registros), lo que elimina la desconfianza antes de realizar el pago único.
- **Botones Homologados:**
  - Se homogeneizó el tamaño, altura (62px) y alineación de los 3 botones principales de conversión:
    1. 📥 **Descargar Instalador**
    2. 💬 **Solicitar Clave de Prueba**
    3. 📞 **Llamada de Asesoría**

### 📊 4. Contador de Descargas en Vivo y Persistencia
- **Punto de partida:** Inicializado en **`+526 Descargas del Instalador`**.
- **API y Persistencia:**
  - Archivo `data/downloads.json` y Endpoint `app/api/downloads/route.ts` (`GET` y `POST`).
  - Cada vez que un usuario hace clic en descargar, el contador se incrementa en vivo y se guarda permanentemente en el servidor para monitoreo del negocio.

### 🏷️ 5. Catálogo de Sistemas y Estado "Próximamente"
- **Sistema para Gimnasios (`sistema-gestion-gimnasios`):**
  - Configurado en el catálogo con badge **`Próximamente`** y botón **`Próximamente Disponible`** deshabilitado.
  - Descripción limpia enfocada en control de membresías, socios, suplementos y asistencias.
- **Generador de Cotizaciones PDF (`generador-cotizaciones-pdf`):**
  - Configurado en modo **`Próximamente`** con URL protegida (404 al intentar acceso directo).

### 📺 6. Canal Oficial de YouTube
- **Componente `YoutubeEmbed.tsx`:**
  - Sustitución de iframe placeholder por tarjeta oficial vinculada directamente al canal **`@SoluciónDigital360`** ([https://www.youtube.com/@SoluciónDigital360](https://www.youtube.com/@SoluciónDigital360)).

### 🌟 7. Rediseño Visual de la Tarjeta Final (`DownloadCtaCard.tsx`)
- **Fondo Claro y Profesional:** Se cambió el fondo oscuro original por un diseño blanco sobrio con bordes suaves, acentos de color y alto contraste tipográfico, optimizado para inspirar confianza y maximizar la tasa de conversión.

---

## 📌 Versión 1.0.0 — Versión Base
- Estructura inicial con Next.js 14 (App Router), TypeScript y Tailwind CSS.
- Módulos interactivos: Galería Lightbox 1:1, Selector de Divisas (20 países), Módulo Multirrubro, Acordeón de FAQs.
- Generación de rutas estáticas SSG (`app/sistemas/[slug]/page.tsx`).
