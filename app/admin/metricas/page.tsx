'use client';

import { useEffect, useState } from 'react';
import { Activity, Lock, RefreshCw, Smartphone, Users, Calendar, Database } from 'lucide-react';

interface AppMetric {
  app: string;
  totalInstalls: number;
  activeToday: number;
  active7d: number;
  active30d: number;
  totalOpens: number;
  byVersion: Record<string, number>;
  lastActivity: string | null;
}

interface MetricsResponse {
  source: 'supabase' | 'local';
  updatedAt: string;
  apps: AppMetric[];
}

const APP_NAMES: Record<string, string> = {
  inventario360: 'INVENTARIO 360 (Android)',
  micartera: 'Mi Cartera (Android)',
  cotizador: 'Cotizador PDF (Windows)',
};

export default function AdminMetricasPage() {
  const [key, setKey] = useState('');
  const [authed, setAuthed] = useState(false);
  const [data, setData] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async (secret: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/app-ping?key=${encodeURIComponent(secret)}`, { cache: 'no-store' });
      if (res.status === 401) {
        setAuthed(false);
        setError('Clave incorrecta.');
        return;
      }
      if (!res.ok) throw new Error('Error al consultar métricas');
      const json = (await res.json()) as MetricsResponse;
      setData(json);
      setAuthed(true);
      sessionStorage.setItem('sd360_metrics_key', secret);
    } catch {
      setError('No se pudo cargar el panel. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem('sd360_metrics_key');
    if (saved) {
      setKey(saved);
      void load(saved);
    }
  }, []);

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Métricas de Apps</h1>
              <p className="text-xs text-slate-500">Panel privado · Solución Digital 360</p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void load(key.trim());
            }}
            className="space-y-3"
          >
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Clave de administrador"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading || !key.trim()}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Verificando...' : 'Entrar al panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Usuarios Activos de tus Apps</h1>
            <p className="text-sm text-slate-500">
              Conteo anónimo de celulares únicos que abren tus aplicaciones (sin datos personales).
            </p>
          </div>
          <div className="flex items-center gap-2">
            {data && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
                  data.source === 'supabase'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                {data.source === 'supabase' ? 'Conectado a Supabase' : 'Modo respaldo local'}
              </span>
            )}
            <button
              type="button"
              onClick={() => void load(key)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Actualizar
            </button>
          </div>
        </div>

        {data && data.apps.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-2">
            <Smartphone className="w-10 h-10 text-slate-400 mx-auto" />
            <h2 className="text-lg font-bold text-slate-800">Aún no hay instalaciones registradas</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              En cuanto alguien abra INVENTARIO 360 v1.1.9 (o superior) con conexión a internet, aparecerá aquí automáticamente.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {data?.apps.map((app) => (
              <div key={app.app} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">{APP_NAMES[app.app] ?? app.app}</h2>
                    {app.lastActivity && (
                      <p className="text-xs text-slate-500">
                        Última actividad: {new Date(app.lastActivity).toLocaleString('es-MX')}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                    {app.totalOpens} aperturas registradas
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700">
                      <Smartphone className="w-4 h-4" /> Instalaciones totales
                    </div>
                    <div className="text-3xl font-extrabold text-blue-950 mt-1">{app.totalInstalls}</div>
                  </div>
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                      <Activity className="w-4 h-4" /> Activos hoy
                    </div>
                    <div className="text-3xl font-extrabold text-emerald-950 mt-1">{app.activeToday}</div>
                  </div>
                  <div className="rounded-2xl bg-indigo-50 border border-indigo-100 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700">
                      <Users className="w-4 h-4" /> Últimos 7 días
                    </div>
                    <div className="text-3xl font-extrabold text-indigo-950 mt-1">{app.active7d}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-100 border border-slate-200 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <Calendar className="w-4 h-4" /> Últimos 30 días
                    </div>
                    <div className="text-3xl font-extrabold text-slate-900 mt-1">{app.active30d}</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Distribución por versión</h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(app.byVersion)
                      .sort((a, b) => b[1] - a[1])
                      .map(([ver, count]) => (
                        <span
                          key={ver}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
                        >
                          <span>v{ver}</span>
                          <span className="px-2 py-0.5 rounded-md bg-blue-600 text-white">{count}</span>
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
