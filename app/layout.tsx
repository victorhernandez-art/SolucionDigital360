import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://solucion360.viccom.com.mx'),
  title: 'Solución Digital 360 - Software SaaS & Herramientas',
  description: 'Sistemas web y herramientas para optimizar la gestión y escalabilidad de tu negocio.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://solucion360.viccom.com.mx',
    siteName: 'Solución Digital 360',
    title: 'Solución Digital 360 - Software SaaS & Herramientas',
    description: 'Sistemas web y herramientas para optimizar la gestión y escalabilidad de tu negocio.',
    images: [
      {
        url: '/icon.png',
        width: 512,
        height: 512,
        alt: 'Solución Digital 360',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
