# 🚀 Solución Digital 360 — Plataforma Web SaaS & Catálogo Estático (SSG)

Bienvenido al repositorio oficial de **Solución Digital 360**, un sitio web dinámico, rápido y optimizado para SEO desarrollado con **Next.js 14+ (App Router)**, **TypeScript** y **Tailwind CSS**, diseñado para desplegarse de manera 100% estática (SSG) en **Vercel**.

---

## 🛠️ Tecnologías Principales

- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript (Tipado estricto)
- **Estilos:** Tailwind CSS (Vanilla CSS & tokens optimizados)
- **Iconografía:** `lucide-react`
- **Base de Datos & Persistencia:** Supabase (PostgreSQL con Row Level Security) para contadores de descargas en vivo
- **Generación de Contenido:** SSG (Static Site Generation mediante `generateStaticParams`)
- **Imágenes & Assets:** Componentes de imagen nativos con preservación de escala nativa 1:1

---

## 📁 Estructura del Proyecto

```text
Solucion Digital 360/
├── app/
│   ├── layout.tsx                  # Layout raíz (HTML5, Fuentes Inter, Metadatos SEO)
│   ├── globals.css                 # CSS global con directivas de Tailwind CSS
│   ├── page.tsx                    # Página principal / Catálogo de Sistemas y Herramientas Gratuitas
│   ├── quienes-somos/page.tsx      # Página institucional "Quiénes Somos"
│   ├── contacto/page.tsx           # Página de canales de contacto directo y WhatsApp
│   ├── privacidad/page.tsx         # Aviso de privacidad y seguridad de datos locales
│   ├── terminos/page.tsx           # Términos y condiciones, licencias y periodos de prueba
│   ├── api/
│   │   ├── downloads/route.ts      # API Route para registro y persistencia de descargas (Supabase + Local)
│   │   └── keepalive/route.ts      # Ping de liveness 24/7 para prevenir suspensión de Supabase
│   ├── herramientas/
│   │   ├── nitro-pdf/page.tsx      # Tutorial HD nativo y descarga de Nitro PDF Pro
│   │   ├── office-2019/page.tsx    # Guía oficial y descarga de Microsoft Office 2019 Profesional
│   │   ├── filmora/page.tsx        # Suite completa de edición y descarga de Wondershare Filmora
│   │   └── yt-downloader/page.tsx  # Descarga y especificaciones de YT Downloader v2.0
│   └── sistemas/
│       └── [slug]/
│           └── page.tsx            # Página dinámica SSG de producto (generateStaticParams, notFound)
├── .agents/
│   └── rules/
│       └── despliegue.md           # Regla operativa para despliegues a producción con confirmación
├── AGENTS.md                       # Directivas y protocolo estandarizado para agentes de IA
├── components/
│   ├── Navbar.tsx                  # Barra de navegación superior con menú responsivo
│   ├── Footer.tsx                  # Pie de página unificado con enlaces institucionales y legales
│   ├── HerramientasGratuitas.tsx   # Grid interactivo con física magnética (Nitro, Office, Filmora, YT Downloader)
│   ├── NitroDownloadBox.tsx        # Descarga, contador dinámico y modal de Nitro PDF Pro
│   ├── OfficeDownloadBox.tsx       # Descarga, contador dinámico y modal de Office 2019
│   ├── FilmoraDownloadBox.tsx      # Descarga, contador dinámico y modal de Wondershare Filmora
│   ├── YTDownloaderDownloadBox.tsx # Descarga, contador dinámico y modal de YT Downloader
│   ├── FacebookReelEmbed.tsx       # Reproductor y visor oficial de Facebook Reel para video demostración
│   ├── DownloadCtaCard.tsx         # Tarjeta CTA con botones de acción y marcador dinámico
│   ├── ScreenshotShowcase.tsx      # Galería interactiva auto-play de capturas HD con modal Lightbox 1:1
│   ├── SupportedCategories.tsx     # Módulo multirrubro (Celulares, Tablets, PC, Smart TV, etc.)
│   ├── LanAndRolesSection.tsx      # Sección clara de Conexión LAN por QR, PWA y Roles RBAC
│   ├── CurrencySelector.tsx        # Selector interactivo para 20 países y tipos de moneda
│   ├── FaqAccordion.tsx            # Acordeón interactivo de preguntas frecuentes
│   └── YoutubeEmbed.tsx            # Tarjeta de enlace al Canal Oficial @SoluciónDigital360
├── data/
│   ├── sistemas.ts                 # Fuente de verdad estática: Interfaz TypeScript y array de sistemas
│   └── downloads.json              # Persistencia de contadores de descargas (Taller, Gym, Nitro, Office, Filmora, YT)
├── public/
│   ├── logo.png                    # Logotipo oficial de Solución Digital 360
│   ├── diseno.png                  # Imagen ilustrativa limpia del Hero Section
│   ├── nitro-pdf-icon.png          # Imagotipo oficial cuadrado de Nitro PDF Pro
│   ├── nitro-pdf-logo.png          # Logotipo completo transparente de Nitro PDF
│   ├── office-2019-icon.png        # Imagotipo 3D oficial transparente de Microsoft Office
│   ├── office-2019-logo.png        # Logotipo completo oficial de Office 2019
│   ├── office-2019-suite.png       # Suite oficial de aplicaciones Office (Word, Excel, Outlook, PPT)
│   ├── filmora-icon.png            # Imagotipo oficial cuadrado de Wondershare Filmora
│   ├── filmora-logo.png            # Logotipo completo oficial de Filmora
│   ├── yt-downloader-icon.svg      # Imagotipo oficial neón de YT Downloader
│   ├── yt-downloader-preview.png   # Captura oficial en alta resolución de la app YT Downloader
│   ├── yt-downloader-reel-cover.jpg # Portada oficial en alta resolución del video Reel de Facebook
│   └── taller/                     # Capturas de pantalla reales en alta resolución
├── package.json                    # Scripts y dependencias del proyecto
├── tailwind.config.js              # Configuración de temas y colores Tailwind
├── tsconfig.json                   # Configuración de TypeScript con alias @/*
├── HISTORIAL.md                    # Registro cronológico detallado de versiones y cambios
└── README.md                       # Guía de arquitectura y mantenimiento del sistema
```

---

## ⚙️ Arquitectura y Mecanismo de Datos (SSG)

### 1. Fuente de Verdad (`data/sistemas.ts`)
Toda la información de los sistemas (precios, descripciones, módulos, requisitos, FAQs y estado) se gestiona desde el archivo `data/sistemas.ts`. 

- **Interfaz `Sistema`**: Define la estructura TypeScript estricta para garantizar que ningún atributo quede indefinido.
- **Función `getSistemaBySlug(slug: string)`**: Permite consultar el objeto de cada producto en tiempo de compilación o ejecución.

```typescript
export interface Sistema {
  slug: string;
  nombre: string;
  precio: string;
  descripcionCorta: string;
  videoYoutubeId: string;
  problemaQueResuelve: string;
  funciones: string[];
  requisitos: string[];
  faq: FAQItem[];
  esGratis: boolean;
}
```

### 2. Generación Estática de Rutas (`app/sistemas/[slug]/page.tsx`)
- **`generateStaticParams()`**: Consulta `sistemas` en `data/sistemas.ts` para prerrenderizar automáticamente las páginas dinámicas durante el comando `next build`. Esto garantiza velocidad instantánea y compatibilidad total con los CDN de Vercel.
- **`notFound()`**: Redirige a la página 404 si un usuario intenta ingresar a una URL cuyo slug no existe en la data.

---

## 🎨 Lineamientos de Diseño y Guía de Estilo

Para mantener una experiencia visual profesional de nivel **SaaS**, se deben respetar las siguientes directivas:

1. **Paleta de Colores:**
   - Fondo: `bg-slate-50`
   - Textos: `text-slate-900` (encabezados) y `text-slate-600` (cuerpo)
   - Color Primario Marca: `blue-600`
   - Color Acento Sistema Taller: `indigo-600`
   - Color Acento WhatsApp / CTAs: `emerald-500` (hover `emerald-600`)

2. **Sin Iconos de Estrellas ni Recuadros en Texto:**
   - Queda prohibido el uso de iconos decorativos tipo estrella (`Sparkles`).
   - Los bloques de texto explicativo (como las garantías o notas de evaluación demo) deben presentarse en texto fluido y limpio sin recuadros encerrados.

3. **Imágenes en Nitidez Nativa 1:1:**
   - En las capturas de pantalla de interfaces, evitar el uso de clases que fuercen el estiramiento (`w-full` en contenedores más grandes que la resolución nativa) para evitar la borrosidad o pixelado de textos pequeños.
   - Usar `max-w-full h-auto object-contain` y el atributo `unoptimized` donde aplique para conservar nitidez perfecta.

4. **Contactos Oficiales:**
   - **WhatsApp Directo:** `https://wa.me/529611209361`
   - **Teléfono de Asesoría:** `+52 961 120 9361` (`tel:+529611209361`)

5. **Precios y Periodo de Prueba:**
   - **FixPOS Pro:** `$1,500.00 MXN` (Oferta con precio anterior `$3,500.00 MXN` tachado / Licencia Vitalicia + 6 Meses de Soporte Técnico Gratis).
   - **Periodo de Prueba:** Prueba FixPOS Pro Gratis por 7 Días con todas sus funciones habilitadas (sin tarjeta de crédito, sin compromisos y con la posibilidad de conservar todos tus registros al activar tu licencia definitiva).
   - **Marcador de Descargas:** La tarjeta CTA final ([components/DownloadCtaCard.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/DownloadCtaCard.tsx)) incluye el contador dinámico persistente que inicia en **30 Descargas del Instalador** (gestionado vía Supabase y API `/api/downloads`), incrementando de manera real y consecutiva en cada descarga.

---

## 🚀 Cómo Agregar un Nuevo Sistema al Catálogo

Cualquier desarrollador o agente que retome el proyecto puede añadir un nuevo software o herramienta al sitio web siguiendo estos simples pasos:

1. Abre el archivo [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts).
2. Agrega un nuevo objeto al array `sistemas` con los atributos requeridos (`slug`, `nombre`, `precio`, `descripcionCorta`, `videoYoutubeId`, `problemaQueResuelve`, `funciones`, `requisitos`, `faq`, `esGratis`).
3. Guarda el archivo. Next.js generará automáticamente la tarjeta en el catálogo principal (`/`) y la página de detalle correspondiente en `/sistemas/[nuevo-slug]`.

---

## 📝 Control de Modificaciones del Sistema (Changelog)

### 📌 Versión 1.5.33 — Diciembre 2026 (Actualización Reciente)
- **🎁 Estrategia Freemium en GymWeb (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`, `components/GymPricingPlans.tsx`, `components/GymVsSaasComparison.tsx`, `components/GymCashShiftCard.tsx`, `components/DownloadCtaCard.tsx`):**
  - Se eliminó el precio visible de `$2,000 MXN` en catálogo y ficha de producto para presentar **GymWeb** como sistema **`Gratis`** para empezar (hasta 20 socios sin fecha límite), derivando la activación de socios ilimitados directamente a WhatsApp.

### 📌 Versión 1.5.32 — Diciembre 2026
- **🏋️ Actualización Oficial de GymWeb v2.7.2 (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`, `components/GymCoreBenefits.tsx`, `components/GymVsSaasComparison.tsx`, `components/GymCashShiftCard.tsx`, `components/GymPricingPlans.tsx`):**
  - Nuevo instalador oficial `v2.7.2` con soporte biométrico nativo incluido para **HID DigitalPersona U.are.U 4500** y **ZKTeco ZK9500** (detección automática en menos de 1 segundo) y nuevo módulo gratuito **Turnos de Caja con Arqueo Ciego** (desglose Efectivo/Tarjeta/Transferencia, retiros de caja, ticket con logotipo por WhatsApp y opción de desactivarlo en 1 clic desde Configuración).

### 📌 Versión 1.5.31 — Diciembre 2026
- **🔐 Actualización de Clave de Administrador de `/admin/metricas` (`lib/adminAuth.ts`, `/api/app-ping`, `/api/gym-cloud`, `/api/gym-licenses`):**
  - Cambio de contraseña administrativa con validación centralizada mediante hash `SHA-256` + `timingSafeEqual` (sin contraseña en texto plano en el repositorio).

### 📌 Versión 1.5.30 — Diciembre 2026
- **🔢 Corrección de Doble Conteo en Descargas (`DownloadCtaCard.tsx`, `HeaderDownloadButton.tsx`, `GymPricingPlans.tsx` y cajas de herramientas):**
  - Se eliminó el incremento doble (`+2` por clic) en el evento `sd360_download_incremented`, garantizando exactamente **`+1` por descarga** desde cualquier botón (superior, planes o CTA inferior) y sincronizando el marcador con el valor real del servidor.

### 📌 Versión 1.5.29 — Diciembre 2026
- **📦 Instalador Oficial de GymWeb Actualizado a `v2.7.0` (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`):**
  - Actualizada la URL de descarga en todos los botones de GymWeb a `Instalador_GymWeb_Windows_v2.7.0.zip` (release `v2.6.9`, 206.6 MB, SHA-256 `5cbb38f65882b674b8630c943d76b790ed0bdf3a5753c2aab909ba97bd929702`, HTTP 200 OK verificado) y etiquetas de versión a **`v2.7.0`**.

### 📌 Versión 1.5.28 — Diciembre 2026
- **▶️ Etiqueta de Tutorial de Instalación en YouTube en GymWeb (`app/sistemas/[slug]/page.tsx`):**
  - Se añadió debajo del reproductor demo un acceso directo en estilo YouTube hacia el video oficial de instalación paso a paso y funcionamiento detallado (`https://www.youtube.com/watch?v=bkRAztASgNY`).

### 📌 Versión 1.5.27 — Diciembre 2026
- **✍️ Tipografía Global Legible para Títulos (`app/layout.tsx`, `tailwind.config.js`, `app/globals.css`, `components/Navbar.tsx`, `app/sistemas/[slug]/page.tsx`):**
  - Integración de **`Plus Jakarta Sans`** (títulos) e **`Inter`** (textos) con `next/font/google`, ajustando peso (`700`), interlineado (`1.26`–`1.36`) y `letter-spacing` (`-0.008em`) en todos los encabezados del sitio para evitar letras e interlineados pegados.

### 📌 Versión 1.5.26 — Diciembre 2026
- **🎬 Video Demo Oficial Nativo (MP4) en GymWeb (`app/sistemas/[slug]/page.tsx`, `public/gym/demo-gymweb.mp4`):**
  - Reemplazo del video de YouTube por reproductor HTML5 nativo sin anuncios con el nuevo demo oficial (`V.2.6.8`) optimizado con `faststart` y portada generada automáticamente.

### 📌 Versión 1.5.25 — Diciembre 2026
- **📊 Tarjeta de Importación Masiva desde Excel (`.xlsx`) en GymWeb (`components/GymExcelMigrationCard.tsx`, `app/sistemas/[slug]/page.tsx`):**
  - Bloque destacado de migración rápida para gimnasios con 100–200+ socios en Excel: importación en 3 pasos con plantillas oficiales, vista previa inteligente de duplicados/errores y respaldo automático de seguridad.

### 📌 Versión 1.5.24 — Diciembre 2026
- **📦 Instalador Oficial de GymWeb Actualizado a `v2.6.8` (`data/sistemas.ts`, `app/sistemas/[slug]/page.tsx`):**
  - Todos los botones de descarga y badges de versión en `/sistemas/sistema-gestion-gimnasios` ahora apuntan al release **`v2.6.8`** (`Instalador_GymWeb_Windows_v2.6.8.zip`, 206.55 MB, SHA-256 verificado).

### 📌 Versión 1.5.23 — Diciembre 2026
- **🔑 Generador de Licencias GYMPRO en `/admin/metricas` (`app/api/gym-licenses/route.ts`, `components/GymLicensesPanel.tsx`, `components/GymCloudPanel.tsx`):**
  - Nueva sección **Licencias GYMPRO** con 2 pestañas: **Licencia Vitalicia** (`HMAC-SHA256` en backend) y **Módulo Adicional** (`GYMMOD1` firmado con `RSASSA-PKCS1-v1_5` SHA-256 desde llave RSA `.xml` local o variable de entorno del servidor).
  - Copia rápida de clave y mensaje listo para WhatsApp, historial de licencias generadas y botón `Licencia` en cada fila de **GYMPRO Nube** con autorrelleno de Gimnasio y PC ID.

### 📌 Versión 1.5.22 — Diciembre 2026
- **📊 Dashboard `/admin/metricas` + Control de Respaldos en la Nube de GYMPRO (`app/api/gym-cloud/route.ts`, `components/GymCloudPanel.tsx`, `app/admin/metricas/page.tsx`):**
  - Nueva API server-side conectada a `public.gym_cloud_subscriptions` en Supabase (sin exponer la `service_role` key en el cliente) con acciones de interruptor `Activar / Pausar`, botón `+30 días` inteligente y notas.
  - Rediseño del panel en formato dashboard con barra lateral/pestañas, buscadores, filtros y vista compacta para **INVENTARIO 360** y **GYMPRO (Windows) — Control de Respaldos en la Nube ($100/mes)**.

### 📌 Versión 1.5.21 — Diciembre 2026
- **👆 Lector de Huella Recomendado en GymWeb (`app/sistemas/[slug]/page.tsx`):**
  - Tarjeta destacada debajo del video especificando compatibilidad lista para usar con **HID DigitalPersona U.are.U 4500 (USB, luz azul)** y alternativa inmediata con Clave PIN, código de barras o tarjeta RFID.

### 📌 Versión 1.5.20 — Diciembre 2026
- **🧹 Depuración Comercial y Estética en GymWeb y Sitio Completo (`page.tsx`, `GymPricingPlans.tsx`, `GymCoreBenefits.tsx`, `data/sistemas.ts` y herramientas):**
  - Eliminación de todas las referencias al módulo adicional *Balance Mensual* para mostrar exclusivamente funciones incluidas en la Licencia Vitalicia de `$2,000.00 MXN`.
  - Eliminación de la sección de carrusel 3D (`Gym3DFeatureCards`) en GymWeb y retiro global de todos los iconos `Sparkles` (estrellas estilo IA) en todo el sitio.

### 📌 Versión 1.5.19 — Diciembre 2026
- **🎯 Rediseño de Conversión en Página de Venta de GymWeb (`/sistemas/sistema-gestion-gimnasios`):**
  - H1 enfocado en el dolor del dueño, video demostrativo arriba del pliegue, reemplazo total de prueba de 7 días por **Plan Gratis hasta 20 socios sin fecha límite** con 2 CTA directos (*Descargar Gratis* + *Instalación gratis por WhatsApp en 10 min*).
  - Nuevos componentes: `GymCoreBenefits.tsx` (3 beneficios clave), `GymPricingPlans.tsx` (Plan Gratis $0 vs. Licencia Vitalicia $2,000 MXN), `GymVsSaasComparison.tsx` (comparativa vs. rentas anuales) y `GymTestimonialsSection.tsx` (prueba social para 3 testimonios).
  - Eliminación de jerga técnica en `Gym3DFeatureCards.tsx` y `data/sistemas.ts`, conservando intacto `CurrencySelector` (20 países).

### 📌 Versión 1.5.18 — Diciembre 2026
- **💰 Actualización de Precio de GymWeb (`data/sistemas.ts`):**
  - Se actualizó el precio de licencia vitalicia de **GymWeb** de `$1,500.00 MXN` a **`$2,000.00 MXN`** en catálogo principal, detalle de producto, tarjeta CTA y preguntas frecuentes.

### 📌 Versión 1.5.17 — Diciembre 2026
- **📦 Instalador Oficial de GymWeb Actualizado a `v2.6.7` (`data/sistemas.ts` y `app/sistemas/[slug]/page.tsx`):**
  - Enlace de descarga directa actualizado al release `v2.6.7` (`Instalador_GymWeb_Windows_v2.6.zip`, 189.85 MB) y banner de versión actualizado a **`V.2.6.7`** (balance mensual, gastos y ganancia neta).
  - Ajuste responsivo del encabezado (`xl:flex-row`) para evitar recorte de la tarjeta de precio en pantallas medianas.

### 📌 Versión 1.5.16 — Diciembre 2026
- **📱 Nueva App Android en Catálogo: INVENTARIO 360 (`sistemas.ts`, `Inventario360Tutorial.tsx`, `app/sistemas/[slug]/page.tsx`):**
  - Se publicó **INVENTARIO 360 — App Android de Inventario, Ventas y Créditos** (`/sistemas/inventario-360-android`) como descarga gratuita oficial (`v1.1.6`, SHA-256 verificado en GitHub Releases).
  - Componente interactivo con **Video Real narrado en español (`es-MX-JorgeNeural`, 2 min 28 s)** y modo **Paso a Paso con 7 capturas HD reales**, mostrando comprobante PNG real para WhatsApp, cuadrícula de venta rápida, créditos por dependencia/abonos y datos bancarios.
  - Contador de descargas dedicado (`inventario360_downloads` en `app/api/downloads/route.ts`).

### 📌 Versión 1.5.15 — Diciembre 2026
- **🤖 Despliegue Automático CI/CD a DigitalOcean (`.github/workflows/deploy.yml`):**
  - Automatización vía GitHub Actions por SSH en cada `git push` a `main`: carga NVM, compila Next.js y reinicia PM2 (`solucion360`) sin intervención manual en el servidor.

### 📌 Versión 1.5.14 — Diciembre 2026
- **🎬 Video Tutorial en Office 2016 y 2013 (`app/herramientas/office-2016/page.tsx`):**
  - Se conectó el video tutorial oficial de YouTube (`https://www.youtube.com/watch?v=kqnh0MMU-9E`) reemplazando el bloque de *"Próximamente en YouTube"*.

### 📌 Versión 1.5.13 — Diciembre 2026
- **🛠️ Nueva Herramienta Gratuita — TechKit v1.0.0:**
  - Tarjeta en el catálogo de Herramientas Gratuitas y página dedicada `/herramientas/techkit` con video tutorial oficial en YouTube (`zowaBGRYz4s`), guía de los 9 módulos de optimización/reparación de Windows y descarga oficial de `TechKit.exe` (GitHub Releases con hash SHA-256 verificado).
  - Doble botón de descarga sincronizado en tiempo real con el contador persistente `techkit_downloads` en `/api/downloads` y Supabase, más inclusión en `/sitemap.xml`.

### 📌 Versión 1.5.12 — Diciembre 2026
- **🚀 Producción en DigitalOcean (`https://solucion360.viccom.com.mx`):**
  - Migración del entorno principal de producción a Droplet de DigitalOcean (Nginx + HTTPS Certbot + PM2 en puerto `3005`), actualizando `AGENTS.md` y `.agents/rules/despliegue.md`.
- **🔎 SEO y Protección contra Bots (`app/sitemap.ts`, `app/robots.ts`, `app/layout.tsx`):**
  - Generación automática de `/sitemap.xml` y `/robots.txt` con bloqueo de bots rastreadores/scrapers agresivos y exclusión de `/api/`.
  - Configuración de `metadataBase`, `canonical`, `openGraph` y directivas de indexación para Google en `app/layout.tsx`.

### 📌 Versión 1.5.10 — Noviembre 2026
- **⚡ Botón Superior de Descarga en FixPOS Pro y GymWeb:**
  - Integración del botón de descarga superior junto al bloque de precio en `/sistemas/sistema-gestion-tecnicos` y `/sistemas/sistema-gestion-gimnasios`.
  - Sincronización en tiempo real del contador de descargas: pulsar cualquiera de los dos botones (arriba o abajo) incrementa inmediatamente el marcador numérico en vivo (+1).
- **🧹 Eliminación de Leyendas Secundarias al Pie:**
  - Depuración completa de textos redundantes al pie de las tarjetas de descarga en `components/DownloadCtaCard.tsx`.

### 📌 Versión 1.5.9 — Noviembre 2026
- **⚡ Botón Superior de Descarga en Todas las Herramientas Gratuitas:**
  - Incorporación del botón de descarga directa en el encabezado de todas las herramientas gratuitas: Nitro PDF Pro, Office 2019, Office 2016 / 2013, Filmora y YT Downloader.
- **🔄 Sincronización en Tiempo Real del Marcador de Descargas:**
  - Comunicación bidireccional entre el botón superior e inferior mediante eventos `sd360_download_incremented`.
  - Al pulsar cualquiera de los dos botones de descarga en la página, el contador se incrementa instantáneamente en pantalla (+1) y persiste en Supabase.
- **🛠️ Corrección en `/api/downloads`:**
  - Inclusión de `cotizador_downloads` en la persistencia local de respaldo.

### 📌 Versión 1.5.8 — Noviembre 2026
- **⚡ Botón de Descarga Superior Inmediato para Cotizador (`HeaderDownloadButton.tsx` y `page.tsx`):**
  - Implementación de botón directo al lado del título principal en `/sistemas/generador-cotizaciones-pdf` para permitir descarga rápida al ingresar.
  - Diseño limpio y minimalista en el botón superior (sin leyendas secundarias debajo).
  - Disponibilidad de descarga en dos puntos clave de la página: encabezado superior y tarjeta final `DownloadCtaCard`.
- **🧹 Eliminación de Textos Incompatibles al Final de la Página (`DownloadCtaCard.tsx`):**
  - Se eliminaron las notas sobre coordinación de compra por WhatsApp y claves de prueba de 7 días con gestión de socios en sistemas gratuitos (`esGratis`).
  - El pie de seguridad y compra ahora se reserva exclusivamente para los sistemas comerciales de pago.

### 📌 Versión 1.5.7 — Noviembre 2026
- **📦 Actualización y Verificación de Enlaces Oficiales de Descarga en GitHub Releases:**
  - **Office 2016:** `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2016/OFFICE.2016.PERPETUO.rar` (820.1 MB - Verificado HTTP 200 OK).
  - **Office 2013:** `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2013/OFFICE.2013.PERPETUO.rar` (709.1 MB - Verificado HTTP 200 OK).
- **🎨 Rediseño Cromático de Office 2016 y 2013 (Rojo Exclusivo para YouTube):**
  - Sustitución de acentos rojos por índigo corporativo y profesional en:
    - Tarjeta del catálogo principal (`components/HerramientasGratuitas.tsx`).
    - Encabezado, insignias de estado, tarjeta comparativa y círculos de pasos 1, 2 y 3 (`app/herramientas/office-2016/page.tsx`).
    - Caja de descarga y botón de acción de Office 2016 (`components/OfficeDualDownloadBox.tsx`).
  - Botón desbloqueado en el modal unificado a verde esmeralda (`bg-emerald-600`), comunicando éxito y confianza.
  - El color rojo oficial (`#FF0000`) se conserva estrictamente para la identidad y botones de suscripción a YouTube.

### 📌 Versión 1.5.6 — Noviembre 2026
- **📦 Nueva Tarjeta Unificada para Microsoft Office 2016 y Office 2013:**
  - Integración en una sola tarjeta dentro del catálogo de herramientas gratuitas (`/herramientas/office-2016`).
  - Nuevo componente dual interactivo `components/OfficeDualDownloadBox.tsx` con dos botones independientes de descarga:
    - **Botón 1:** Descargar Office 2016 (.RAR) con contador independiente (base 185) y candado Sub2Unlock (10s).
    - **Botón 2:** Descargar Office 2013 (.RAR) con contador independiente (base 150) y candado Sub2Unlock (10s).
  - Enlaces oficiales configurados hacia GitHub Releases:
    - Office 2016: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2016/OFFICE.2016.PERPETUO.rar`
    - Office 2013: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2013/OFFICE.2013.PERPETUO.rar`
  - Guía única de instalación y tabla comparativa de selección según el rendimiento del equipo.

### 📌 Versión 1.5.5 — Noviembre 2026
- **🏷️ Actualización de Precio Promocional GymWeb & Etiqueta "Solo por este mes":**
  - Ajuste del precio oficial de GymWeb a `$1,500.00 MXN` (precio anterior tachado de `$3,500.00 MXN`).
  - Integración del atributo `etiquetaPrecio: "Solo por este mes"` visible en:
    - Tarjeta del catálogo principal (`/`) junto a `Único pago`.
    - Encabezado de la página de detalle (`/sistemas/sistema-gestion-gimnasios` y `/sistemas/sistema-gestion-tecnicos`).
    - Tarjeta CTA de conversión y descarga (`DownloadCtaCard`) en la sección de precio internacional de referencia.
    - Sincronización en preguntas frecuentes (FAQ) de ambos sistemas.

### 📌 Versión 1.5.4 — Noviembre 2026
- **🔓 Unificación del Candado `Sub2Unlock` (10 Segundos) y Optimización de Dimensiones en las 4 Herramientas Gratuitas:**
  - Eliminación de la persistencia de desbloqueo en `localStorage` en [components/OfficeDownloadBox.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/OfficeDownloadBox.tsx) para garantizar que el modal inicie siempre bloqueado en cada apertura.
  - Implementación del flujo obligatorio de 2 pasos (`1. Suscribirme en YouTube para desbloquear` + temporizador de verificación de 10 segundos) en [components/NitroDownloadBox.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/NitroDownloadBox.tsx), [components/FilmoraDownloadBox.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/FilmoraDownloadBox.tsx) y [components/YTDownloaderDownloadBox.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/YTDownloaderDownloadBox.tsx).
  - Ajuste de tamaño y márgenes verticales del modal (`max-w-md`, `max-h-[88vh]`, espaciado compacto) para visualización completa sin recortes en pantallas de laptop y escritorio.
  - Migración del despliegue de producción en Vercel a cuenta dedicada independiente (`victor-8be5`) manteniendo el dominio oficial `https://solucion-digital360.vercel.app`.

### 📌 Versión 1.5.3 — Octubre 2026
- **🏷️ Actualización de Precio Promocional FixPOS Pro:**
  - Ajuste del precio oficial de FixPOS Pro de `$2,000.00 MXN` a `$1,500.00 MXN` (manteniendo el precio original de `$3,500.00 MXN` tachado).
  - Sincronización en la tarjeta del catálogo principal (`/`), encabezado de detalle (`/sistemas/sistema-gestion-tecnicos`), bloque de precio internacional y comparativa SaaS.
  - Dinamización de la propiedad `precio` en `DownloadCtaCard.tsx` para reflejar el valor correspondiente a cada sistema.

### 📌 Versión 1.5.2 — Octubre 2026
- **🎬 Video Tutorial Oficial de Cotizador Autónomo & Conteo de Vistas:**
  - Actualización del video oficial (`OEZBpynrqO8`) para el sistema Cotizador en [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts).
  - Conectado al reproductor oficial nativo de YouTube en `/sistemas/generador-cotizaciones-pdf`, garantizando conteo de reproducciones en el canal `@SoluciónDigital360`.

### 📌 Versión 1.5.1 — Octubre 2026
- **🎬 Video Tutorial Oficial de FixPOS Pro & Conteo de Métricas en YouTube:**
  - Integración del video oficial de demostración y tutorial (`iXte4oZQQyo`) para FixPOS Pro en [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts).
  - Optimización técnica de [components/YoutubeEmbed.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/YoutubeEmbed.tsx) mediante el reproductor nativo embebido oficial de YouTube (sin autoplay artificial forzado, con `enablejsapi=1`, permisos completos de sandbox y relación 16:9), garantizando que las reproducciones iniciadas por los usuarios se contabilicen al 100% en las métricas de YouTube Analytics del canal `@SoluciónDigital360`.
  - Inclusión de botones de acceso directo: *"Ver directamente en YouTube"* y enlace al canal oficial.

### 📌 Versión 1.5.0 — Octubre 2026: FixPOS Pro — Arquitectura Empresarial de 8 Módulos & Comparativa vs SaaS

### 📌 Versión 1.4.8 — Octubre 2026
- **🧹 GymWeb — Tarjeta de Catálogo Limpia (Showcase 3D Exclusivo en Detalle):**
  - Remoción definitiva de las cartas 3D de la tarjeta del catálogo en [app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx) para preservar la uniformidad de altura y legibilidad.
  - El escaparate de cartas 3D se mantiene activo en la página de producto (`/sistemas/sistema-gestion-gimnasios`).

### 📌 Versión 1.4.7 — Octubre 2026
- **📐 GymWeb — Escalado a Gran Formato de Cartas 3D:**
  - Ampliación sustancial de las dimensiones del escaparate 3D (`Gym3DFeatureCards.tsx`): hasta 820px de ancho y 580px de alto en pantallas de escritorio, con contenedor `max-w-5xl`.
  - Las capturas de pantalla se aprecian a gran tamaño y con nitidez inmediata, manteniendo el pase fluido por clic y el zoom opcional.

### 📌 Versión 1.4.6 — Octubre 2026
- **✨ GymWeb — Rediseño Limpio y Ampliado de Cartas 3D (Sin Marco de Fondo):**
  - Eliminación del marco/contenedor exterior oscuro en [components/Gym3DFeatureCards.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/Gym3DFeatureCards.tsx) para maximizar el tamaño de las capturas en pantalla.
  - Presentación 100% limpia de la baraja 3D dentro de la tarjeta de GymWeb ([app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx)), conservando el mecanismo de pase tridimensional al hacer clic, badge distintivo, indicador minimalista y zoom lightbox.

### 📌 Versión 1.4.5 — Octubre 2026
- **🧹 GymWeb — Restauración de Tarjeta Limpia en Catálogo Principal:**
  - Remoción del showcase 3D dentro de la tarjeta de catálogo en [app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx) para preservar la simetría y diseño limpio de la cuadrícula.
  - El escaparate 3D interactivo (`Gym3DFeatureCards.tsx`) permanece centralizado en la página de detalle del sistema (`/sistemas/sistema-gestion-gimnasios`).

### 📌 Versión 1.4.4 — Octubre 2026
- **🃏 GymWeb — Showcase Interactivo 3D Estilo Cartas (Nuevas Funciones Implementadas):**
  - Integración en la tarjeta de GymWeb en [app/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/page.tsx) y en su página de detalle de un escaparate interactivo 3D tipo baraja de cartas ([components/Gym3DFeatureCards.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/Gym3DFeatureCards.tsx)).
  - Contiene las 3 nuevas funciones con la tercera imagen como la primera:
    1. **Login Glassmorphism:** Acceso moderno oscuro con fondo ambiental y diseño translúcido.
    2. **Control de Socios & WhatsApp:** Directorio, difusiones y control de cuentas por cobrar.
    3. **Servidor LAN & QR:** Acceso multi-dispositivo por Wi-Fi sin internet.
  - Incluye perspectiva 3D, navegación por tabs y modal lightbox para ampliar cada captura en alta resolución.

### 📌 Versión 1.4.3 — Octubre 2026
- **📥 Cotizador — Actualización del Enlace del Instalador Autónomo (.exe):**
  - Enlace del botón *Descargar Cotizador Gratis* actualizado en [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts) al nuevo release en GitHub: `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v1.0/Instalador_Cotizador.exe`.
  - Actualización de la respuesta en la sección de Preguntas Frecuentes (FAQ) indicando el nombre oficial del archivo instalador.

### 📌 Versión 1.4.2 — Octubre 2026
- **📶 GymWeb — Nuevo Módulo 9: Red Local (LAN) y Sincronización en Tiempo Real:**
  - Agregado en [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts) a *Módulos y Funciones Incluidas*: conexión de otros dispositivos por red local (QR / dirección de acceso) para realizar cambios, con guardado en tiempo real en la página principal del sistema.

### 📌 Versión 1.4.1 — Octubre 2026
- **🏋️ GymWeb — Actualización del Instalador a v2.6:**
  - Enlace del botón *Descargar Instalador* actualizado en [data/sistemas.ts](file:///c:/xampp/htdocs/Solucion%20Digital%20360/data/sistemas.ts) a `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/v2.6.1/Instalador_GymWeb_Windows_v2.6.zip`.

### 📌 Versión 1.4.0 — Octubre 2026
- **📥 Corrección de Enlace de Descarga Office 2019 a Release Original (.RAR):**
  - Actualización del enlace oficial de descarga a `https://github.com/victorhernandez-art/sistema-gimnasio/releases/download/Office2019/OfficeLicenciaOriginal2019.rar` en [app/herramientas/office-2019/page.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/app/herramientas/office-2019/page.tsx).
  - Adaptación de la etiqueta del botón en [components/OfficeDownloadBox.tsx](file:///c:/xampp/htdocs/Solucion%20Digital%20360/components/OfficeDownloadBox.tsx) a `Descargar Gratis (.RAR)` y de las instrucciones de descompresión para reflejar el formato .RAR con WinRAR / 7-Zip.

### 📌 Versión 1.3.9 — Octubre 2026
- **🎨 Homogeneización Visual a Fondo Gris Claro & Reproducción Directa en Facebook:**
  - Sustitución de los fondos oscuros por un tono gris suave (`bg-slate-100/90`, `border-slate-200`) y tipografía oscura de alta legibilidad en la sección de demostración en video y vista previa de la app.
  - Reproductor con enlace directo y oficial a Facebook que resuelve el bloqueo por derechos de autor de Reels musicales, permitiendo reproducir el video demostración sin pantallas negras ni avisos de error.

### 📌 Versión 1.3.8 — Octubre 2026
- **🎨 Identidad Visual — Favicon Oficial e Icono de Pestaña (.ico & .png):**
  - Isotipo tecnológico oficial de Solución Digital 360 (engranaje azul y circuito digital verde) procesado en alta resolución con transparencia.
  - Generación de `public/favicon.ico`, `public/icon.png` (512x512), `public/icon-192.png` y `public/apple-icon.png` (180x180).
  - Configuración explícita en metadatos de Next.js (`app/layout.tsx`) para visualización instantánea y nítida en la pestaña de todos los navegadores (Chrome, Safari, Firefox, Edge) y móviles.

### 📌 Versión 1.3.7 — Octubre 2026
- **🏋️ GymWeb — Cobertura Multi-País (20 Países), Moneda Local & LADA Automática, Tickets por WhatsApp y Ventas a Crédito:**
  - **Módulo de Países y Monedas:** Cobertura de 20 países (México, Argentina, Colombia, Chile, Perú, Ecuador, Guatemala, Costa Rica, Panamá, Honduras, El Salvador, Nicaragua, República Dominicana, Bolivia, Paraguay, Uruguay, Venezuela, Puerto Rico, España y Estados Unidos).
  - **Autoselección de Moneda y LADA:** Al seleccionar el país en el apartado de Configuración de GymWeb, el sistema autoconfigura en automático el símbolo real de la moneda local en precios y comprobantes, junto con la LADA telefónica internacional oficial para WhatsApp.
  - **Componente Visual Dedicado (`GymCardCountriesPreview.tsx`):** Selector desplegable interactivo integrado en la tarjeta del catálogo principal (`app/page.tsx`) con estética idéntica al sistema y badges informativos.
  - **Tickets por WhatsApp:** Envío con 1 clic del comprobante digital de pago de membresía o de venta de producto directamente al socio.
  - **Ventas a Crédito:** Capacidad para otorgar productos o membresías a crédito, con seguimiento de saldo deudor y generación de reportes de la cuenta individual por socio.
  - **Página de Detalle (`/sistemas/sistema-gestion-gimnasios`):** Selector interactivo `CurrencySelector.tsx` habilitado para GymWeb con desglose de símbolos, banderas y prefijos internacionales.

### 📌 Versión 1.3.6 — Octubre 2026
- **🎵 Nueva Herramienta Gratuita: YT Downloader v2.0:**
  - Nueva tarjeta interactiva en Herramientas Gratuitas (`#herramientas-gratuitas`) con imagotipo neón musical (`/yt-downloader-icon.svg`), aura rose/fucsia y física magnética.
  - Reorganización responsiva del catálogo de herramientas a 4 columnas simétricas (`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`).
  - Nueva página dedicada (`/herramientas/yt-downloader`) con showcase visual de la interfaz (`/yt-downloader-preview.png`), video demostración oficial en formato Reel de Facebook (`FacebookReelEmbed.tsx`), guía de instalación con resolución de pantalla azul de Windows SmartScreen, flujo de uso en 6 pasos y funciones especiales (selector de estilo musical, detección de duplicados y cola de 3 descargas simultáneas).
  - Componente de descarga directa (`YTDownloaderDownloadBox.tsx`) conectado al instalador oficial alojado en Google Drive, con contador dinámico en tiempo real y modal de suscripción a YouTube / venta cruzada a SaaS.
  - Persistencia de métricas en backend (`/api/downloads`) con 245 descargas base.

### 📌 Versión 1.3.5 — Octubre 2026
- **🎬 Módulo Oficial de Wondershare Filmora:**
  - Nueva tarjeta interactiva en Herramientas Gratuitas (`#herramientas-gratuitas`) con imagotipo oficial (`/filmora-icon.png`), aura teal y física magnética.
  - Nueva página dedicada (`/herramientas/filmora`) con cobertura de herramientas de edición tradicional, animación con keyframes, chroma key, tracking, curvas de velocidad, LUTs 3D y grabador de pantalla integrado.
  - Componente de descarga directa con release oficial `Filmora.rar` y modal de suscripción a YouTube.
  - Soporte de métricas en backend (`/api/downloads`) con 195 descargas base.

### 📌 Versión 1.3.4 — Octubre 2026
- **🎨 Identidad Visual Oficial de Nitro PDF Pro & Microsoft Office 2019:**
  - Ajuste y optimización del logotipo de Nitro PDF (`/nitro-pdf-icon.png` y `/nitro-pdf-logo.png`).
  - Extracción y renderizado transparente del imagotipo oficial 3D de Microsoft Office (`/office-2019-icon.png`, `/office-2019-logo.png` y `/office-2019-suite.png`).
  - Integración en las tarjetas de Herramientas Gratuitas (`#herramientas-gratuitas`) con física magnética, animación continua de levitación y auras luminosas acordes a cada identidad de marca.
  - Actualización de las páginas tutoriales oficiales correspondientes.

### 📌 Versión 1.3.3 — Octubre 2026
- **🗄️ Persistencia de Descargas con Supabase & Sistema Anti-Pausa 24/7:**
  - Base de datos en la nube (PostgreSQL + RLS) y cron de GitHub Actions cada 3 días para mantener la instancia activa.

### 📌 Versión 1.3.2 — Octubre 2026
- **🧹 Limpieza Visual en Módulo Office 2019:**
  - Retiro del banner inferior en la tarjeta principal para evitar duplicidad y mantener el mensaje de suscripción enfocado exclusivamente dentro del modal de descarga.

### 📌 Versión 1.3.1 — Octubre 2026
- **📢 Optimización de Redacción en Llamado a la Acción (Office 2019):**
  - Ajuste del mensaje persuasivo tanto en el modal como en la tarjeta de descarga para incentivar la suscripción y avisar de futuros programas y de la meta de Office 2021.

### 📌 Versión 1.3.0 — Octubre 2026
- **✨ Iconos Animados e Interactivos en Tarjetas Gratuitas:**
  - Lógica interactiva en JavaScript (`components/HerramientasGratuitas.tsx`) con efecto magnético en hover, cálculo dinámico de posición y rotación 3D.
  - Levitación continua suave (`.animate-icon-float`) y aura de pulso luminoso en reposo.
  - Iconografía corporativa y profesional (`FileCheck2`, `LayoutGrid`, `Calculator`), sin estrellas ficticias para preservar la seriedad y prestigio de la marca.

### 📌 Versión 1.2.9 — Octubre 2026
- **🚀 Incentivo de Crecimiento & Suscripción en Módulo Office 2019:**
  - Banner promocional de comunidad en la tarjeta de descarga: llamado a compartir y suscribirse al canal con la promesa de publicar *Office 2021 totalmente gratis con Licencia original*.
  - Llamado destacado en el modal de agradecimiento directamente sobre el botón de suscripción a YouTube (`@SoluciónDigital360`) para potenciar la viralidad y captación de suscriptores.

### 📌 Versión 1.2.8 — Octubre 2026
- **💻 Módulo Office 2019 Profesional — Video Tutorial YouTube & Descarga:**
  - Nueva ruta `/herramientas/office-2019` con reproductor oficial de YouTube (ID `L1HGFcqHDsI`).
  - Tarjeta en catálogo actualizada a Office 2019 Profesional.
  - Componente de descarga interactiva `components/OfficeDownloadBox.tsx` con modal de agradecimiento, suscripción al canal y venta cruzada (`/#sistemas`).
  - Descargo de responsabilidad oficial orientado a licencias legítimas.

### 📌 Versión 1.2.7 — Septiembre 2026
- **🎁 Modal Interactivo de Descarga & Venta Cruzada:**
  - Lógica de doble acción en "Descargar Gratis": abre el instalador y despliega el modal en la pestaña actual.
  - Botón de suscripción directa a YouTube y tarjeta de venta cruzada hacia los sistemas comerciales (`/#sistemas`).
  - Módulo con 4 categorías completas de capacidades en Nitro PDF Pro.

### 📌 Versión 1.2.6 — Septiembre 2026
- **📄 Módulo Nitro PDF Pro — Video Tutorial, Descarga & Analítica:**
  - Nueva ruta `/herramientas/nitro-pdf` con reproductor nativo HTML5 conectado a video oficial en GitHub Releases (`Nitro.PDF.mp4`).
  - Marcador de descargas dinámico en tiempo real (`components/NitroDownloadBox.tsx`) con persistencia e incremento al hacer clic.
  - Tarjeta de descargo de responsabilidad oficial para Solución Digital 360.
  - Enlace de descarga oficial al instalador Enterprise x64 (`Nitro.PDF.Pro.14.41.0.15.x64.Enterprise.rar`).

### 📌 Versión 1.5.0 — Octubre 2026: FixPOS Pro — Arquitectura Empresarial de 8 Módulos & Comparativa vs SaaS
- **🏛️ Arquitectura Oficial de 8 Módulos Empresariales:** Actualización técnica de FixPOS Pro (`data/sistemas.ts`) con los 8 módulos oficiales (Recepción Express & Blindaje Contractual, Inspección Pericial & Cámara Remota QR, Mesa de Control por Serie/IMEI, Centro Multiformato de Impresión & Notificaciones, POS con Deducción de Refacciones, Inteligencia Financiera con Devengo COGS, Control de Turnos & Corte Z con Auditoría Ciega, y Bóveda Local de Datos en Escritorio).
- **⚖️ Tabla Comparativa FixPOS Pro vs. SaaS:** Componente `components/FixPosVsSaasComparison.tsx` con análisis de 6 criterios estratégicos en formato responsivo.
- **🏷️ Corrección de Clasificación & Textos:** Eliminación de la etiqueta errónea "Sistema SaaS Profesional" en favor de sus sellos oficiales ("100% Offline", "Red LAN & QR", "Licencia Vitalicia") y depuración del texto de plantillas de diagnóstico en el encabezado de categorías.
- **🃏 Galería Dinámica 3D Interactiva & 5 Capturas Oficiales v1.4.0:** Integración de baraja de capturas 3D con halo cian, navegación por clic, controles y visor Lightbox en alta definición (100% nítida, sin capas ni desvanecidos oscuros superpuestos para total legibilidad de la interfaz).
- **🔓 Flujo Sub2Unlock en Office 2019:** Rediseño del modal de descarga con desbloqueo en 2 pasos condicionado a suscripción en YouTube con cuenta regresiva de 10s y persistencia en `localStorage`.
- **🏋️ Eliminación de Capa Oscura en Galería 3D de Gimnasio:** Remoción del degradado superpuesto en `Gym3DFeatureCards.tsx` para garantizar nitidez total de las capturas de GymWeb sin interferencias visuales.
- **🎨 Optimización Cromática en YT Downloader:** Sustitución de textos y badges en tonos rojos por índigo, violeta y esmeralda para evitar apariencia de error; reservando el rojo exclusivamente para la identidad oficial de YouTube.
- **📥 Botón de Descarga & Marcador Dinámico:** Habilitación del instalador oficial Windows v1.4.0 (`FixPOS-Pro-Setup-1.4.0.exe`) con contador dinámico consecutivo iniciando en +30 descargas sincronizado en Supabase.
- **📺 Enlace a Canal Oficial de YouTube:** Redirección elegante al canal `@SoluciónDigital360` en lo que se sube el video tutorial oficial.

### 📌 Versión 1.2.5 — Septiembre 2026
- **🆓 Nueva Sección: Herramientas de Apoyo Gratuitas:**
  - Nuevo componente `components/HerramientasGratuitas.tsx` integrado en la página principal debajo del catálogo.
  - 3 tarjetas gratuitas: Calculadora de Costos de Taller, Plantilla de Control de Asistencia y Generador de Cotizaciones Básico.
  - Diseño diferenciado con borde degradado verde, badges outline y micro-animaciones.
  - Enlace directo a 'Herramientas Gratis' incorporado en Navbar (desktop y móvil) y Footer.

### 📌 Versión 1.2.4 — Septiembre 2026
- **⚡ Corrección y Persistencia del Contador de Descargas:**
  - **Persistencia en Navegador (localStorage):** Implementación de guardado local inmediato (`sd360_downloads_gym` / `sd360_downloads_taller`) para que el contador visual nunca descienda o se reinicie a 364 al recargar la página.
  - **Debounce de 1.5s:** Se permite registrar descargas consecutivas sin bloquear permanentemente el botón tras la primera acción.
  - **Soporte Híbrido Supabase en API (`/api/downloads`):** Integración con `@/lib/supabase` para persistencia en base de datos PostgreSQL en la nube, con tolerancia a la naturaleza de solo lectura de Vercel Serverless.

### 📌 Versión 1.2.3 — Septiembre 2026
- **🏋️ GymWeb (Sistema de Gimnasios):**
  - **Contador Dinámico de Descargas Rediseñado:** Posicionado estratégicamente al lado del botón *Descargar Instalador* con diseño premium oscuro, indicador luminoso verde de actividad en tiempo real y contador visible **`+364 Descargas del Instalador`** para maximizar la prueba social.
  - **Simplificación del Bloque de Precio:** Se retiró el texto secundario de aclaración de moneda para ofrecer una presentación más limpia, directa y enfocada en la propuesta de valor.
  - **Persistencia y API:** Endpoint `app/api/downloads/route.ts` y almacenamiento `data/downloads.json` actualizados para gestionar contadores independientes por sistema (`gimnasio_downloads` y `taller_demo_downloads`), incrementando de manera real cada vez que un usuario hace clic en *Descargar Instalador*.
  - **Mensajería WhatsApp Contextual:** Mensaje predeterminado de solicitud de clave adaptado a `"mi gimnasio"` de forma automática.

### 📌 Versión 1.2.2 — Septiembre 2026
- **Sistema de Gestión de Citas y Agendamiento Online:**
  - **Precio oficial:** Configurado en **`$1,500.00 MXN`** bajo esquema de *Único pago*.
  - **Estado desactivado (`proximamente: true`):** Muestra badge `Próximamente`, precio visible y botón deshabilitado `Próximamente Disponible`. La ruta `/sistemas/sistema-gestion-citas` se mantiene inactiva (404 controlado) mientras concluye su desarrollo.
- **GymWeb (Sistema de Gimnasios v2.1):**
  - **Enlace de descarga directa:** Instalador oficial Windows v2.1 alojado en GitHub Releases (`Instalador_GymWeb_Windows_v2.5.zip`).
  - **Prueba Gratuita:** Actualizado periodo de prueba a **7 días** con todas las funciones activas.
  - **Video Demostrativo:** Integración de reproductor de video de YouTube (ID: `bkRAztASgNY`) con portada limpia, escala amplia y sin transparencias oscuras.
  - **Optimización de CTA:** Retiro del botón de llamada para maximizar conversiones enfocadas en descarga directa y contacto WhatsApp.
- **Infraestructura de Despliegue Vercel:**
  - Configuración correcta de Framework Preset a `Next.js` en Vercel.
  - Prerrenderizado estático SSG de todas las páginas institucionales y productos activos.
  - URL oficial en producción: **[https://solucion-digital360.vercel.app](https://solucion-digital360.vercel.app)**.

---

## 🗄️ Persistencia de Descargas con Supabase & Sistema Anti-Pausa

El sistema cuenta con un motor de conteo de descargas centralizado en la nube:

1. **Base de Datos en Supabase (PostgreSQL):**
   - Tabla `downloads` con registros para cada herramienta y sistema (`nitro_pdf_downloads`, `office_2019_downloads`, `gimnasio_downloads`, `taller_demo_downloads`).
   - Políticas RLS (Row Level Security) que permiten lectura e incremento público legítimo vía Anon Key.
   - Conexión configurada en `lib/supabase.ts` y gestionada a través de la ruta `/api/downloads`.
2. **Protección Anti-Pausa 24/7 (Keep-Alive):**
   - Flujo automático en `.github/workflows/keepalive.yml` que ejecuta un ping REST a Supabase cada 3 días.
   - Previene la suspensión automática por inactividad de 7 días del plan gratuito de Supabase, manteniendo el servicio activo permanentemente sin costos.

---

## 💻 Comandos del Proyecto

### Iniciar Servidor de Desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en el navegador.

### Compilar para Producción (Vercel Build)
```bash
npm run build
```

### Probar la Compilación de Producción Localmente
```bash
npm start
```

---

## 📄 Licencia y Propiedad
Desarrollado para **Solución Digital 360**. Todos los derechos reservados.

