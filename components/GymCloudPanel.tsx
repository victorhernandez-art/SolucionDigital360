'use client';

import { useMemo, useState } from 'react';
import {
  Cloud,
  CheckCircle2,
  Clock,
  PauseCircle,
  CalendarPlus,
  Search,
  HardDrive,
  Building2,
  StickyNote,
  AlertTriangle,
  KeyRound,
} from 'lucide-react';

export interface GymCloudRecord {
  pc_id: string;
  gym_nombre: string | null;
  version: string | null;
  activo: boolean;
  fecha_vencimiento: string | null;
  dias_gracia: number;
  ultimo_respaldo: string | null;
  ultimo_archivo: string | null;
  tamano_bytes: number | null;
  ultima_conexion: string | null;
  notas: string | null;
  estado: 'activo' | 'gracia' | 'pausado';
  dias_restantes: number | null;
  dias_gracia_restantes: number | null;
  por_vencer: boolean;
  vencido_fuera_gracia: boolean;
  fecha_limite_gracia: string | null;
}

export interface GymCloudResponse {
  ok: boolean;
  source?: string;
  today?: string;
  updatedAt?: string;
  error?: string;
  kpis: {
    total: number;
    activos: number;
    graciaOPorVencer: number;
    pausados: number;
  };
  gyms: GymCloudRecord[];
}

interface GymCloudPanelProps {
  data: GymCloudResponse | null;
  adminKey: string;
  onRefresh: () => Promise<void>;
  onOpenLicense?: (gym: { gymNombre: string; pcId: string }) => void;
}

function formatBytes(bytes: number | null): string {
  if (bytes === null || bytes === undefined || isNaN(bytes)) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(2)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

function formatDateShort(ymd: string | null): string {
  if (!ymd) return 'Sin fecha';
  const [y, m, d] = ymd.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return ymd;
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return dt.toLocaleDateString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function formatDateTime(iso: string | null): string {
  if (!iso) return 'Sin respaldo aún';
  const dt = new Date(iso);
  if (isNaN(dt.getTime())) return iso;
  return dt.toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function GymCloudPanel({ data, adminKey, onRefresh, onOpenLicense }: GymCloudPanelProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'todos' | 'activo' | 'gracia' | 'pausado'>('todos');
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const gyms = data?.gyms ?? [];
  const kpis = data?.kpis ?? { total: 0, activos: 0, graciaOPorVencer: 0, pausados: 0 };

  const filteredGyms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return gyms.filter((g) => {
      if (filter === 'activo' && g.estado !== 'activo') return false;
      if (filter === 'gracia' && !(g.estado === 'gracia' || g.por_vencer)) return false;
      if (filter === 'pausado' && g.estado !== 'pausado') return false;
      if (!q) return true;
      return (
        (g.gym_nombre || '').toLowerCase().includes(q) ||
        g.pc_id.toLowerCase().includes(q) ||
        (g.notas || '').toLowerCase().includes(q) ||
        (g.version || '').toLowerCase().includes(q)
      );
    });
  }, [gyms, search, filter]);

  const handleToggle = async (gym: GymCloudRecord) => {
    const nextActivo = !gym.activo;
    const label = gym.gym_nombre || gym.pc_id;
    const confirmed = window.confirm(
      nextActivo
        ? `¿Activar los respaldos en la nube para "${label}"?`
        : `¿Pausar los respaldos en la nube para "${label}"?`,
    );
    if (!confirmed) return;

    setBusyKey(`toggle::${gym.pc_id}`);
    try {
      const res = await fetch(`/api/gym-cloud?key=${encodeURIComponent(adminKey)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pc_id: gym.pc_id, action: 'toggle', activo: nextActivo }),
      });
      if (!res.ok) throw new Error('Error al cambiar estado');
      await onRefresh();
    } catch {
      alert('No se pudo actualizar el estado del gimnasio en Supabase.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleAdd30Days = async (gym: GymCloudRecord) => {
    const label = gym.gym_nombre || gym.pc_id;
    const confirmed = window.confirm(
      `¿Registrar pago mensual (+30 días) y activar respaldos en la nube para "${label}"?\n\nSi la fecha vigente aún no vence, se sumarán 30 días a partir de ${formatDateShort(gym.fecha_vencimiento)}; de lo contrario, se sumarán 30 días desde hoy.`,
    );
    if (!confirmed) return;

    setBusyKey(`add30::${gym.pc_id}`);
    try {
      const res = await fetch(`/api/gym-cloud?key=${encodeURIComponent(adminKey)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pc_id: gym.pc_id, action: 'add30' }),
      });
      if (!res.ok) throw new Error('Error al sumar 30 días');
      await onRefresh();
    } catch {
      alert('No se pudo aplicar la renovación de +30 días en Supabase.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleEditNotes = async (gym: GymCloudRecord) => {
    const input = window.prompt(
      `Notas internas para ${gym.gym_nombre || gym.pc_id}:`,
      gym.notas || '',
    );
    if (input === null) return;

    setBusyKey(`notes::${gym.pc_id}`);
    try {
      const res = await fetch(`/api/gym-cloud?key=${encodeURIComponent(adminKey)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pc_id: gym.pc_id, action: 'notes', notas: input }),
      });
      if (!res.ok) throw new Error('Error al guardar notas');
      await onRefresh();
    } catch {
      alert('No se pudieron guardar las notas.');
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
      {/* Encabezado de sección */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
            <Cloud className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight truncate">
              GYMPRO (Windows) — Control de Respaldos en la Nube ($100/mes)
            </h2>
            <p className="text-xs text-slate-500">
              Tabla <code className="font-mono text-slate-600">public.gym_cloud_subscriptions</code> · Renovación mensual + días de gracia
            </p>
          </div>
        </div>

        <span className="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
          Ingreso activo estimado: ${(kpis.activos * 100).toLocaleString('es-MX')} MXN/mes
        </span>
      </div>

      {data && !data.ok && data.error && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Error consultando gym_cloud_subscriptions:</strong> {data.error}
          </div>
        </div>
      )}

      {/* 4 Tarjetas KPI compactas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
            <Building2 className="w-3.5 h-3.5 text-slate-500" /> Gimnasios registrados
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{kpis.total}</div>
        </div>

        <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/80 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Respaldos activos
          </div>
          <div className="text-2xl font-extrabold text-emerald-950 mt-1">{kpis.activos}</div>
        </div>

        <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800">
            <Clock className="w-3.5 h-3.5 text-amber-600" /> En gracia / Por vencer
          </div>
          <div className="text-2xl font-extrabold text-amber-950 mt-1">{kpis.graciaOPorVencer}</div>
        </div>

        <div className="rounded-xl bg-rose-50/80 border border-rose-200/80 p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-700">
            <PauseCircle className="w-3.5 h-3.5 text-rose-600" /> Pausados
          </div>
          <div className="text-2xl font-extrabold text-rose-950 mt-1">{kpis.pausados}</div>
        </div>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar gimnasio, PC ID o nota..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'todos', label: `Todos (${kpis.total})` },
              { id: 'activo', label: `Activos (${kpis.activos})` },
              { id: 'gracia', label: `Gracia / Por vencer (${kpis.graciaOPorVencer})` },
              { id: 'pausado', label: `Pausados (${kpis.pausados})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tabla de Gimnasios */}
      {filteredGyms.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-8 text-center space-y-1.5">
          <Cloud className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-bold text-slate-700">
            {gyms.length === 0
              ? 'Aún no hay gimnasios registrados en Respaldos en la Nube'
              : 'Ningún gimnasio coincide con el filtro actual'}
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {gyms.length === 0
              ? 'Cuando una instalación de GYMPRO (Windows) se conecte a Supabase, aparecerá aquí con su PC ID, vencimiento y controles de activación.'
              : 'Prueba limpiando la búsqueda o seleccionando el filtro "Todos".'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-[52vh] overflow-y-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="py-2.5 px-3">Gimnasio + PC ID</th>
                <th className="py-2.5 px-3">Versión</th>
                <th className="py-2.5 px-3">Último respaldo + tamaño</th>
                <th className="py-2.5 px-3">Vencimiento (+gracia)</th>
                <th className="py-2.5 px-3">Estado</th>
                <th className="py-2.5 px-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredGyms.map((g) => {
                const isToggling = busyKey === `toggle::${g.pc_id}`;
                const isAdding30 = busyKey === `add30::${g.pc_id}`;
                const isBusy = isToggling || isAdding30 || busyKey === `notes::${g.pc_id}`;

                return (
                  <tr
                    key={g.pc_id}
                    className={
                      g.estado === 'pausado'
                        ? 'bg-rose-50/30'
                        : g.estado === 'gracia'
                        ? 'bg-amber-50/35'
                        : 'hover:bg-slate-50/70'
                    }
                  >
                    {/* Gimnasio + PC ID */}
                    <td className="py-2.5 px-3 align-top">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{g.gym_nombre || 'Gimnasio sin nombre'}</span>
                        <button
                          type="button"
                          onClick={() => void handleEditNotes(g)}
                          disabled={isBusy}
                          title={g.notas ? `Nota: ${g.notas} (clic para editar)` : 'Agregar nota'}
                          className={`p-1 rounded-md transition-colors cursor-pointer ${
                            g.notas
                              ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                              : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 truncate max-w-[220px]" title={g.pc_id}>
                        PC: {g.pc_id}
                      </div>
                      {g.ultima_conexion && (
                        <div className="text-[10px] text-slate-400">
                          Conexión: {formatDateTime(g.ultima_conexion)}
                        </div>
                      )}
                      {g.notas && (
                        <div className="text-[11px] text-amber-800 bg-amber-50/80 border border-amber-200/70 rounded-md px-2 py-0.5 mt-1 max-w-[240px] truncate" title={g.notas}>
                          {g.notas}
                        </div>
                      )}
                    </td>

                    {/* Versión */}
                    <td className="py-2.5 px-3 font-mono font-semibold text-slate-700 align-top whitespace-nowrap">
                      {g.version ? (g.version.startsWith('v') ? g.version : `v${g.version}`) : '—'}
                    </td>

                    {/* Último respaldo + tamaño */}
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      <div className="font-semibold text-slate-800">
                        {formatDateTime(g.ultimo_respaldo)}
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <HardDrive className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="font-mono font-semibold text-slate-700">
                          {formatBytes(g.tamano_bytes)}
                        </span>
                        {g.ultimo_archivo && (
                          <span className="text-slate-400 truncate max-w-[140px]" title={g.ultimo_archivo}>
                            · {g.ultimo_archivo}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Vencimiento (+días de gracia) */}
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      <div className="font-bold text-slate-800">
                        {formatDateShort(g.fecha_vencimiento)}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        +{g.dias_gracia} días de gracia
                        {g.fecha_limite_gracia ? ` (hasta ${formatDateShort(g.fecha_limite_gracia)})` : ''}
                      </div>
                      {g.dias_restantes !== null && (
                        <div
                          className={`text-[10px] font-bold mt-0.5 ${
                            g.estado === 'pausado'
                              ? 'text-rose-600'
                              : g.estado === 'gracia' || g.por_vencer
                              ? 'text-amber-700'
                              : 'text-emerald-700'
                          }`}
                        >
                          {g.dias_restantes > 0
                            ? `Faltan ${g.dias_restantes} día(s)`
                            : g.dias_restantes === 0
                            ? 'Vence hoy'
                            : g.estado === 'gracia'
                            ? `Vencido hace ${Math.abs(g.dias_restantes)}d · quedan ${g.dias_gracia_restantes}d de gracia`
                            : `Vencido hace ${Math.abs(g.dias_restantes)} día(s)`}
                        </div>
                      )}
                    </td>

                    {/* Estado */}
                    <td className="py-2.5 px-3 align-top whitespace-nowrap">
                      {g.estado === 'activo' ? (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                            <CheckCircle2 className="w-3 h-3" /> Activo
                          </span>
                          {g.por_vencer && (
                            <span className="block text-[10px] font-bold text-amber-700">
                              Por vencer pronto
                            </span>
                          )}
                        </div>
                      ) : g.estado === 'gracia' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                          <Clock className="w-3 h-3" /> En gracia
                        </span>
                      ) : (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
                            <PauseCircle className="w-3 h-3" /> Pausado
                          </span>
                          {g.vencido_fuera_gracia && g.activo && (
                            <span className="block text-[10px] font-bold text-rose-600">
                              Gracia agotada
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Acciones: Interruptor Activar / Pausar + Botón +30 días */}
                    <td className="py-2.5 px-3 align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        {/* Interruptor Activar / Pausar */}
                        <button
                          type="button"
                          role="switch"
                          aria-checked={g.activo}
                          disabled={isBusy}
                          onClick={() => void handleToggle(g)}
                          title={g.activo ? 'Pausar respaldos en la nube' : 'Activar respaldos en la nube'}
                          className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer disabled:opacity-50 ${
                            g.activo
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                              : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          <span
                            className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                              g.activo ? 'bg-emerald-600' : 'bg-slate-400'
                            }`}
                          >
                            <span
                              className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                                g.activo ? 'translate-x-3.5' : 'translate-x-0.5'
                              }`}
                            />
                          </span>
                          <span>{isToggling ? '...' : g.activo ? 'Activo' : 'Pausado'}</span>
                        </button>

                        {/* Botón +30 días */}
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleAdd30Days(g)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                          <span>{isAdding30 ? 'Guardando...' : '+30 días'}</span>
                        </button>

                        {/* Botón 🔑 Licencia: abre Licencias GYMPRO con datos prellenados */}
                        {onOpenLicense && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              onOpenLicense({
                                gymNombre: g.gym_nombre || '',
                                pcId: g.pc_id,
                              })
                            }
                            title="Generar licencia o módulo para este gimnasio"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                            <span>Licencia</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
