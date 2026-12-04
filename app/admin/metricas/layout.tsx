import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Métricas de Apps | Solución Digital 360',
  robots: { index: false, follow: false },
};

export default function AdminMetricasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
