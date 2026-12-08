'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Ban,
  Calendar,
  CheckCircle2,
  Cloud,
  Database,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldAlert,
  Smartphone,
  Unlock,
  Users,
  ChevronRight,
} from 'lucide-react';
import GymCloudPanel, { GymCloudResponse } from '@/components/GymCloudPanel';
import GymLicensesPanel, { LicensePrefill } from '@/components/GymLicensesPanel';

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
  const [gymCloud, setGymCloud] = useState<GymCloudResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Navegación compacta tipo Dashboard: 'resumen' | 'gym-cloud' | 'gym-licenses' | 'app:<slug>'
  const [activeTab, setActiveTab] = useState<string>('resumen');
  const [licensePrefill, setLicensePrefill] = useState<LicensePrefill | null>(null);
  const [deviceSearch, setDeviceSearch] = useState('');
  const [deviceFilter, setDeviceFilter] = useState<'todos' | 'activo' | 'bloqueado'>('todos');

  const handleOpenLicenseFromCloud = (gym: { gymNombre: string; pcId: string }) => {
    setLicensePrefill({
      gymNombre: gym.gymNombre,
      pcId: gym.pcId,
      nonce: Date.now(),
    });
    setActiveTab('gym-licenses');
  };

  const loadAll = async (secret: string) => {
    setLoading(true);
    setError(null);
    try {
      const [appRes, gymRes] = await Promise.all([
        fetch(`/api/app-ping?key=${encodeURIComponent(secret)}`, { cache: 'no-store' }),
        fetch(`/api/gym-cloud?key=${encodeURIComponent(secret)}`, { cache: 'no-store' }),
      ]);

      if (appRes.status === 401 || gymRes.status === 401) {
        setAuthed(false);
        setError('Clave incorrecta.');
        return;
      }

      if (!appRes.ok) throw new Error('Error al consultar métricas');
      const appJson = (await appRes.json()) as MetricsResponse;
      setData(appJson);

      const gymJson = (await gymRes.json().catch(() => null)) as GymCloudResponse | null;
      if (gymJson) setGymCloud(gymJson);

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
        device.block_message ||
          'El acceso a esta aplicación ha sido suspendido. Contacta a Solución Digital 360 por WhatsApp para reactivarla.',
      );
      if (input === null) return;
      msg = input;
    } else {
      if (
        !window.confirm(
          `¿Desbloquear el dispositivo ${device.device_model || device.install_id.slice(0, 8)}?`,
        )
      ) {
        return;
      }
    }

    setBusyId(`${app}::${device.install_id}`);
    try {
      const res = await fetch(`/api/app-ping?key=${encodeURIComponent(key)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          app,
          install_id: device.install_id,
          blocked: nextBlocked,
          block_message: msg,
        }),
      });
      if (!res.ok) throw new Error('Error al actualizar bloqueo');
      await loadAll(key);
    } catch {
      alert('No se pudo cambiar el estado del dispositivo. Verifica la conexión con Supabase.');
    } finally {
      setBusyId(null);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('sd360_metrics_key');
    setAuthed(false);
    setKey('');
    setData(null);
    setGymCloud(null);
  };

  useEffect(() => {
    const saved = sessionStorage.getItem('sd360_metrics_key');
    if (saved) {
      setKey(saved);
      void loadAll(saved);
    }
  }, []);

  const apps = data?.apps ?? [];
  const selectedApp = useMemo(() => {
    if (!activeTab.startsWith('app:')) return null;
    const slug = activeTab.slice(4);
    return apps.find((a) => a.app === slug) ?? null;
  }, [activeTab, apps]);

  const totalMobileInstalls = useMemo(
    () => apps.reduce((sum, a) => sum + a.totalInstalls, 0),
    [apps],
  );
  const totalMobileActiveToday = useMemo(
    () => apps.reduce((sum, a) => sum + a.activeToday, 0),
    [apps],
  );
  const totalMobileBlocked = useMemo(
    () => apps.reduce((sum, a) => sum + a.blockedCount, 0),
    [apps],
  );

  const filteredDevices = useMemo(() => {
    if (!selectedApp) return [];
    const q = deviceSearch.trim().toLowerCase();
    return selectedApp.devices.filter((d) => {
      if (deviceFilter === 'activo' && d.blocked) return false;
      if (deviceFilter === 'bloqueado' && !d.blocked) return false;
      if (!q) return true;
      return (
        (d.device_model || '').toLowerCase().includes(q) ||
        d.install_id.toLowerCase().includes(q) ||
        d.version.toLowerCase().includes(q) ||
        (d.os_version || '').toLowerCase().includes(q)
      );
    });
  }, [selectedApp, deviceSearch, deviceFilter]);

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900">Panel de Control</h1>
              <p className="text-xs text-slate-500">Métricas y Respaldos · Solución Digital 360</p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void loadAll(key.trim());
            }}
            className="space-y-3"
          >
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Clave de administrador"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              autoFocus
            />
            {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading || !key.trim()}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Verificando...' : 'Entrar al dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const gymKpis = gymCloud?.kpis ?? { total: 0, activos: 0, graciaOPorVencer: 0, pausados: 0 };

  const currentHeading =
    activeTab === 'resumen'
      ? 'Resumen General'
      : activeTab === 'gym-cloud'
      ? 'GYMPRO Nube ($100/mes)'
      : activeTab === 'gym-licenses'
      ? 'Licencias GYMPRO'
      : selectedApp
      ? APP_NAMES[selectedApp.app] ?? selectedApp.app
      : 'Panel de Control';

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col lg:flex-row">
      {/* SIDEBAR FIJO EN ESCRITORIO */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-slate-950 text-slate-100 border-r border-slate-800 p-4 justify-between sticky top-0 h-screen">
        <div className="space-y-6">
          <div className="px-2 pt-1 space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Solución Digital 360
            </div>
            <div className="text-lg font-extrabold text-white tracking-tight">
              Panel de Control
            </div>
          </div>

          <nav className="space-y-1.5" aria-label="Secciones del panel">
            <button
              type="button"
              onClick={() => setActiveTab('resumen')}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                activeTab === 'resumen'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span className="truncate">Resumen General</span>
              </span>
            </button>

            <div className="pt-3 pb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Servicios en la Nube
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('gym-cloud')}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                activeTab === 'gym-cloud'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Cloud className="w-4 h-4 shrink-0 text-emerald-400" />
                <span className="truncate">GYMPRO Nube</span>
              </span>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-800 text-slate-200">
                {gymKpis.total}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('gym-licenses')}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                activeTab === 'gym-licenses'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <KeyRound className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="truncate">Licencias GYMPRO</span>
              </span>
            </button>

            <div className="pt-3 pb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Apps Registradas
            </div>

            {apps.length === 0 ? (
              <div className="px-3 py-2 text-xs text-slate-500">Sin apps aún</div>
            ) : (
              apps.map((app) => {
                const tabKey = `app:${app.app}`;
                const isSelected = activeTab === tabKey;
                return (
                  <button
                    key={app.app}
                    type="button"
                    onClick={() => {
                      setActiveTab(tabKey);
                      setDeviceSearch('');
                      setDeviceFilter('todos');
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Smartphone className="w-4 h-4 shrink-0 text-sky-400" />
                      <span className="truncate">{APP_NAMES[app.app] ?? app.app}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-800 text-slate-200">
                      {app.totalInstalls}
                    </span>
                  </button>
                );
              })
            )}
          </nav>
        </div>

        <div className="space-y-2.5 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2 px-2 text-xs text-emerald-400 font-semibold">
            <Database className="w-3.5 h-3.5 shrink-0" />
            <span>{data?.source === 'supabase' ? 'Supabase conectado' : 'Respaldo local'}</span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL COMPACTA */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* TOPBAR STICKY */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {currentHeading}
              </h1>
              {data?.updatedAt && (
                <p className="text-[11px] text-slate-500">
                  Actualizado: {new Date(data.updatedAt).toLocaleTimeString('es-MX')}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                  data?.source === 'supabase'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                <Database className="w-3 h-3" />
                {data?.source === 'supabase' ? 'Supabase' : 'Local'}
              </span>

              <button
                type="button"
                onClick={() => void loadAll(key)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Actualizar</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-300 text-slate-600 text-xs font-bold"
                aria-label="Cerrar sesión"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* NAVEGACIÓN MÓVIL / TABLET EN PILLS */}
          <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto pt-3 pb-0.5">
            <button
              type="button"
              onClick={() => setActiveTab('resumen')}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
                activeTab === 'resumen'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              Resumen
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gym-cloud')}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
                activeTab === 'gym-cloud'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              GYMPRO Nube ({gymKpis.total})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gym-licenses')}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
                activeTab === 'gym-licenses'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              Licencias GYMPRO
            </button>
            {apps.map((app) => {
              const tabKey = `app:${app.app}`;
              return (
                <button
                  key={app.app}
                  type="button"
                  onClick={() => {
                    setActiveTab(tabKey);
                    setDeviceSearch('');
                    setDeviceFilter('todos');
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold ${
                    activeTab === tabKey
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {APP_NAMES[app.app] ?? app.app} ({app.totalInstalls})
                </button>
              );
            })}
          </div>
        </header>

        {/* CONTENIDO DINÁMICO SEGÚN PESTAÑA ACTIVA */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-5">
          {data && data.hasExtendedCols === false && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Faltan columnas extendidas en app_installations:</strong> ejecuta el{' '}
                <code>ALTER TABLE</code> en Supabase para activar modelo y bloqueo remoto.
              </div>
            </div>
          )}

          {/* VISTA 1: RESUMEN GENERAL (Compacto: Apps arriba en tarjetas clicables + GYMPRO Nube abajo) */}
          {activeTab === 'resumen' && (
            <div className="space-y-5">
              {/* Tarjetas resumen de Apps conectadas (compactas, clic para abrir detalle) */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {apps.map((app) => (
                  <div
                    key={app.app}
                    className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:border-indigo-300 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                          <Smartphone className="w-3.5 h-3.5" /> App Activa
                        </div>
                        <h2 className="text-base font-extrabold text-slate-900 truncate mt-0.5">
                          {APP_NAMES[app.app] ?? app.app}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab(`app:${app.app}`);
                          setDeviceSearch('');
                          setDeviceFilter('todos');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold shrink-0 cursor-pointer"
                      >
                        <span>Administrar</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="rounded-xl bg-blue-50/70 p-2">
                        <div className="text-lg font-extrabold text-blue-950">{app.totalInstalls}</div>
                        <div className="text-[10px] font-bold text-blue-700">Installs</div>
                      </div>
                      <div className="rounded-xl bg-emerald-50/70 p-2">
                        <div className="text-lg font-extrabold text-emerald-950">{app.activeToday}</div>
                        <div className="text-[10px] font-bold text-emerald-700">Hoy</div>
                      </div>
                      <div className="rounded-xl bg-indigo-50/70 p-2">
                        <div className="text-lg font-extrabold text-indigo-950">{app.active7d}</div>
                        <div className="text-[10px] font-bold text-indigo-700">7 días</div>
                      </div>
                      <div className="rounded-xl bg-rose-50/70 p-2">
                        <div className="text-lg font-extrabold text-rose-950">{app.blockedCount}</div>
                        <div className="text-[10px] font-bold text-rose-700">Bloq.</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(app.byVersion).map(([ver, count]) => (
                          <span
                            key={ver}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono font-semibold"
                          >
                            v{ver} ({count})
                          </span>
                        ))}
                      </div>
                      <span>{app.totalOpens} aperturas</span>
                    </div>
                  </div>
                ))}

                {/* Tarjeta resumen rápida de métricas globales */}
                <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      Estado Global
                    </div>
                    <h2 className="text-base font-extrabold mt-0.5">
                      Ecosistema Solución Digital 360
                    </h2>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-white/10 p-2">
                      <div className="text-lg font-extrabold">{totalMobileInstalls}</div>
                      <div className="text-[10px] text-slate-300 font-semibold">Apps</div>
                    </div>
                    <div className="rounded-xl bg-white/10 p-2">
                      <div className="text-lg font-extrabold text-emerald-400">{totalMobileActiveToday}</div>
                      <div className="text-[10px] text-slate-300 font-semibold">Activos hoy</div>
                    </div>
                    <div className="rounded-xl bg-white/10 p-2">
                      <div className="text-lg font-extrabold text-amber-300">{gymKpis.activos}</div>
                      <div className="text-[10px] text-slate-300 font-semibold">Nube Act.</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/10">
                    <span>Bloqueados apps: {totalMobileBlocked}</span>
                    <span>En gracia nube: {gymKpis.graciaOPorVencer}</span>
                  </div>
                </div>
              </div>

              {/* Sección/Tarjeta GYMPRO (Windows) — Control de Respaldos en la Nube ($100/mes) */}
              <GymCloudPanel
                data={gymCloud}
                adminKey={key}
                onRefresh={() => loadAll(key)}
                onOpenLicense={handleOpenLicenseFromCloud}
              />
            </div>
          )}

          {/* VISTA 2: SOLO GYMPRO NUBE ($100/mes) */}
          {activeTab === 'gym-cloud' && (
            <GymCloudPanel
              data={gymCloud}
              adminKey={key}
              onRefresh={() => loadAll(key)}
              onOpenLicense={handleOpenLicenseFromCloud}
            />
          )}

          {/* VISTA 3: LICENCIAS GYMPRO */}
          {activeTab === 'gym-licenses' && (
            <GymLicensesPanel adminKey={key} prefill={licensePrefill} />
          )}

          {/* VISTA 3: DETALLE DE APP ESPECÍFICA (INVENTARIO 360, Mi Cartera, etc.) */}
          {selectedApp && (
            <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {APP_NAMES[selectedApp.app] ?? selectedApp.app}
                  </h2>
                  {selectedApp.lastActivity && (
                    <p className="text-xs text-slate-500">
                      Última actividad: {new Date(selectedApp.lastActivity).toLocaleString('es-MX')}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {selectedApp.blockedCount > 0 && (
                    <span className="text-xs font-bold bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-full">
                      {selectedApp.blockedCount} bloqueado(s)
                    </span>
                  )}
                  <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                    {selectedApp.totalOpens} aperturas
                  </span>
                </div>
              </div>

              {/* 4 KPI compactos */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl bg-blue-50 border border-blue-100 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-700">
                    <Smartphone className="w-3.5 h-3.5" /> Instalaciones totales
                  </div>
                  <div className="text-2xl font-extrabold text-blue-950 mt-1">
                    {selectedApp.totalInstalls}
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                    <Activity className="w-3.5 h-3.5" /> Activos hoy
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-950 mt-1">
                    {selectedApp.activeToday}
                  </div>
                </div>
                <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-700">
                    <Users className="w-3.5 h-3.5" /> Últimos 7 días
                  </div>
                  <div className="text-2xl font-extrabold text-indigo-950 mt-1">
                    {selectedApp.active7d}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100 border border-slate-200 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                    <Calendar className="w-3.5 h-3.5" /> Últimos 30 días
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 mt-1">
                    {selectedApp.active30d}
                  </div>
                </div>
              </div>

              {/* Versiones + Buscador + Filtro */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase text-slate-400 mr-1">
                    Versiones:
                  </span>
                  {Object.entries(selectedApp.byVersion)
                    .sort((a, b) => b[1] - a[1])
                    .map(([ver, count]) => (
                      <span
                        key={ver}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
                      >
                        <span>v{ver}</span>
                        <span className="px-1.5 py-0.5 rounded bg-indigo-600 text-white text-[10px]">
                          {count}
                        </span>
                      </span>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={deviceSearch}
                      onChange={(e) => setDeviceSearch(e.target.value)}
                      placeholder="Buscar modelo o ID..."
                      className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  {(
                    [
                      { id: 'todos', label: 'Todos' },
                      { id: 'activo', label: 'Activos' },
                      { id: 'bloqueado', label: 'Bloqueados' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setDeviceFilter(f.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        deviceFilter === f.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tabla de dispositivos con scroll interno */}
              <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-[54vh] overflow-y-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase border-b border-slate-200 sticky top-0 z-10">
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
                    {filteredDevices.map((d) => {
                      const isBusy = busyId === `${selectedApp.app}::${d.install_id}`;
                      return (
                        <tr key={d.install_id} className={d.blocked ? 'bg-red-50/40' : 'hover:bg-slate-50/70'}>
                          <td className="py-2.5 px-3">
                            <div className="font-bold text-slate-900">
                              {d.device_model || 'Modelo pendiente'}
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono">
                              {[d.os_version || d.platform, `ID ${d.install_id.slice(0, 8)}`].join(' · ')}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 font-mono font-semibold text-slate-700">
                            v{d.version}
                          </td>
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
                              onClick={() => void toggleBlock(selectedApp.app, d)}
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
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
