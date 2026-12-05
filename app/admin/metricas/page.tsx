'use client';

import { useEffect, useState } from 'react';
import { Activity, Ban, Calendar, CheckCircle2, Database, Lock, RefreshCw, ShieldAlert, Smartphone, Unlock, Users } from 'lucide-react';

interface DeviceRow {
  install_id: string;
  version: string;
  platform: string;
  device_model: string | null;
  os_version: string | null;
  blocked: boolean;
  block_message: string | null;
  first_seen_at: string;
  last_seen_at: string;
  opens_count: number;
}

interface AppMetric {
  app: string;
  totalInstalls: number;
  activeToday: number;
  active7d: number;
  active30d: number;
  blockedCount: number;
  totalOpens: number;
  byVersion: Record<string, number>;
  lastActivity: string | null;
  devices: DeviceRow[];
}

interface MetricsResponse {
  source: 'supabase' | 'local';
  hasExtendedCols?: boolean;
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
  const [busyId, setBusyId] = useState<string | null>(null);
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

  const toggleBlock = async (app: string, device: DeviceRow) => {
    const nextBlocked = !device.blocked;
    let msg: string | undefined;
    if (nextBlocked) {
      const input = window.prompt(
        `¿Bloquear el dispositivo ${device.device_model || device.install_id.slice(0, 8)}?\n\nMensaje opcional que verá el usuario:`,
        device.block_message || 'El acceso a esta aplicación ha sido suspendido. Contacta a Solución Digital 360 por WhatsApp para reactivarla.',
      );
      if (input === null) return;
      msg = input;
    } else {
      if (!window.confirm(`¿Desbloquear el dispositivo ${device.device_model || device.install_id.slice(0, 8)}?`)) return;
    }

    setBusyId(`${app}::${device.install_id}`);
    try {
      const res = await fetch(`/api/app-ping?key=${encodeURIComponent(key)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ app, install_id: device.install_id, blocked: nextBlocked, block_message: msg }),
      });
      if (!res.ok) throw new Error('Error al actualizar bloqueo');
      await load(key);
    } catch {
      alert('No se pudo cambiar el estado del dispositivo. Verifica que las columnas nuevas existan en Supabase.');
    } finally {
      setBusyId(null);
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
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Usuarios Activos y Control de Apps</h1>
            <p className="text-sm text-slate-500">
              Dispositivos únicos, modelos de celular, versiones instaladas y control de bloqueo remoto.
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

        {data && data.hasExtendedCols === false && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Falta agregar las columnas de modelo y bloqueo en Supabase:</strong> ejecuta el `ALTER TABLE` en tu SQL Editor para activar el guardado de modelo de celular y el botón de Bloquear.
            </div>
          </div>
        )}

        {data && data.apps.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-2">
            <Smartphone className="w-10 h-10 text-slate-400 mx-auto" />
            <h2 className="text-lg font-bold text-slate-800">Aún no hay instalaciones registradas</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              En cuanto alguien abra tus aplicaciones con internet, aparecerán aquí automáticamente.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {data?.apps.map((app) => (
              <div key={app.app} className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">{APP_NAMES[app.app] ?? app.app}</h2>
                    {app.lastActivity && (
                      <p className="text-xs text-slate-500">
                        Última actividad: {new Date(app.lastActivity).toLocaleString('es-MX')}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {app.blockedCount > 0 && (
                      <span className="text-xs font-bold bg-red-50 text-red-700 border border-red-200 px-3 py-1 rounded-full">
                        {app.blockedCount} bloqueado(s)
                      </span>
                    )}
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                      {app.totalOpens} aperturas
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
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
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Versiones instaladas</h3>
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

                {/* Tabla de dispositivos registrados con modelo y botón de bloqueo */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Dispositivos registrados ({app.devices.length})
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                        <tr>
                          <th className="py-2.5 px-3">Dispositivo / Modelo</th>
                          <th className="py-2.5 px-3">Versión</th>
                          <th className="py-2.5 px-3">Aperturas</th>
                          <th className="py-2.5 px-3">Última actividad</th>
                          <th className="py-2.5 px-3">Estado</th>
                          <th className="py-2.5 px-3 text-right">Acción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {app.devices.map((d) => {
                          const isBusy = busyId === `${app.app}::${d.install_id}`;
                          return (
                            <tr key={d.install_id} className={d.blocked ? 'bg-red-50/40' : ''}>
                              <td className="py-2.5 px-3">
                                <div className="font-bold text-slate-900">
                                  {d.device_model || 'Modelo pendiente'}
                                </div>
                                <div className="text-[11px] text-slate-500 font-mono">
                                  {[d.os_version || d.platform, `ID ${d.install_id.slice(0, 8)}`].join(' · ')}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 font-mono font-semibold text-slate-700">v{d.version}</td>
                              <td className="py-2.5 px-3 font-mono text-slate-700">{d.opens_count}</td>
                              <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                                {new Date(d.last_seen_at).toLocaleString('es-MX')}
                              </td>
                              <td className="py-2.5 px-3">
                                {d.blocked ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">
                                    <Ban className="w-3 h-3" /> Bloqueado
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                                    <CheckCircle2 className="w-3 h-3" /> Activo
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 text-right">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void toggleBlock(app.app, d)}
                                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50 ${
                                    d.blocked
                                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                      : 'bg-red-50 hover:bg-red-100 text-red-700 border border-red-200'
                                  }`}
                                >
                                  {d.blocked ? <Unlock className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                                  {d.blocked ? 'Desbloquear' : 'Bloquear'}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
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
