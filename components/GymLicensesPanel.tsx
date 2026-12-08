'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  KeyRound,
  Copy,
  Check,
  MessageSquare,
  Upload,
  ShieldCheck,
  AlertCircle,
  Trash2,
  Database,
  History,
  FileKey2,
  PackagePlus,
  Search,
} from 'lucide-react';

export interface LicensePrefill {
  gymNombre: string;
  pcId: string;
  nonce: number;
}

interface LicenseHistoryRow {
  id: string;
  created_at: string;
  gym_nombre: string | null;
  tipo: 'vitalicia' | 'modulo';
  modulo: string | null;
  vigencia_dias: number | null;
  fecha_expiracion: string | null;
  pc_id: string;
  clave: string;
}

interface GeneratedResult {
  tipo: 'vitalicia' | 'modulo';
  gym_nombre: string | null;
  pc_id: string;
  clave: string;
  modulo?: string | null;
  vigencia_dias?: number | null;
  fecha_expiracion?: string | null;
}

interface GymLicensesPanelProps {
  adminKey: string;
  prefill?: LicensePrefill | null;
}

const PRESET_MODULES = [
  { code: 'MOD-BALANCE-MENSUAL', label: 'MOD-BALANCE-MENSUAL — Balance Mensual, Gastos y Ganancia Neta' },
  { code: 'MOD-RESPALDO-NUBE', label: 'MOD-RESPALDO-NUBE — Respaldos Automáticos en la Nube' },
  { code: 'CUSTOM', label: 'Otro código de módulo personalizado...' },
];

const VIGENCIA_OPTIONS = [
  { value: 0, label: 'Permanente (Sin fecha de vencimiento)' },
  { value: 30, label: '30 días' },
  { value: 90, label: '90 días' },
  { value: 180, label: '180 días' },
  { value: 365, label: '365 días (1 año)' },
];

function cleanPcIdPreview(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function buildWhatsAppMessage(res: GeneratedResult): string {
  const saludo = res.gym_nombre
    ? `Hola *${res.gym_nombre}* 👋`
    : 'Hola 👋';

  if (res.tipo === 'vitalicia') {
    return [
      `${saludo}, aquí tienes tu *Licencia Vitalicia oficial de GymPro*:`,
      '',
      `🔑 *Clave de activación:*`,
      `\`${res.clave}\``,
      '',
      `💻 *PC ID vinculado:* ${res.pc_id}`,
      '',
      '📋 *Cómo activarla en 30 segundos:*',
      '1. Abre GymPro en tu computadora.',
      '2. Entra a *Configuración → Licencia*.',
      '3. Pega la clave y haz clic en *Activar Licencia*.',
      '',
      '¡Gracias por tu confianza! Cualquier duda estoy a la orden por aquí. — *Solución Digital 360*',
    ].join('\n');
  }

  const vigenciaTxt = res.fecha_expiracion
    ? `Vigente hasta: *${res.fecha_expiracion}* (${res.vigencia_dias} días)`
    : 'Vigencia: *Permanente (Sin vencimiento)*';

  return [
    `${saludo}, aquí tienes tu clave oficial para activar el módulo *${res.modulo}* en *GymPro*:`,
    '',
    `🧩 *Módulo:* ${res.modulo}`,
    `📅 ${vigenciaTxt}`,
    `💻 *PC ID vinculado:* ${res.pc_id}`,
    '',
    `🔑 *Clave del módulo (copia todo el texto completo):*`,
    `\`${res.clave}\``,
    '',
    '📋 *Cómo activarlo:*',
    '1. Abre GymPro como Administrador.',
    '2. Entra a *Configuración → Módulos Adicionales*.',
    '3. Pega la clave completa y pulsa *Activar Módulo*.',
    '',
    '¡Gracias por tu preferencia! — *Solución Digital 360*',
  ].join('\n');
}

export default function GymLicensesPanel({ adminKey, prefill }: GymLicensesPanelProps) {
  const [subTab, setSubTab] = useState<'vitalicia' | 'modulo'>('vitalicia');

  // Campos compartidos
  const [gymNombre, setGymNombre] = useState('');
  const [pcId, setPcId] = useState('');
  const [prefillBanner, setPrefillBanner] = useState<string | null>(null);

  // Campos de Módulo Adicional
  const [selectedPreset, setSelectedPreset] = useState('MOD-BALANCE-MENSUAL');
  const [customModule, setCustomModule] = useState('');
  const [vigenciaDias, setVigenciaDias] = useState<number>(0);

  // Llave privada RSA .xml (local en memoria o desde servidor)
  const [hasServerRsaKey, setHasServerRsaKey] = useState<boolean>(false);
  const [localRsaXml, setLocalRsaXml] = useState<string>('');
  const [localRsaFileName, setLocalRsaFileName] = useState<string>('');

  // Estado de generación y resultado
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  // Historial
  const [history, setHistory] = useState<LicenseHistoryRow[]>([]);
  const [historySource, setHistorySource] = useState<'supabase' | 'local'>('local');
  const [historySearch, setHistorySearch] = useState('');
  const [copiedHistoryId, setCopiedHistoryId] = useState<string | null>(null);

  const loadMetaAndHistory = async () => {
    try {
      const res = await fetch(`/api/gym-licenses?key=${encodeURIComponent(adminKey)}`, {
        cache: 'no-store',
      });
      if (!res.ok) return;
      const json = await res.json();
      setHasServerRsaKey(Boolean(json.hasServerRsaKey));
      if (json.historySource) setHistorySource(json.historySource);
      if (Array.isArray(json.history)) setHistory(json.history);
    } catch {
      // silencioso
    }
  };

  useEffect(() => {
    void loadMetaAndHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminKey]);

  // Relleno automático cuando el usuario hace clic en "🔑 Licencia" desde GYMPRO Nube
  useEffect(() => {
    if (!prefill) return;
    setGymNombre(prefill.gymNombre || '');
    setPcId(prefill.pcId || '');
    setResult(null);
    setErrorMsg(null);
    setPrefillBanner(
      `Datos cargados desde GYMPRO Nube: ${prefill.gymNombre || 'Gimnasio'} (${prefill.pcId.slice(0, 12)}...)`,
    );
  }, [prefill]);

  const cleanedId = useMemo(() => cleanPcIdPreview(pcId), [pcId]);

  const activeModuleCode = selectedPreset === 'CUSTOM' ? customModule.trim().toUpperCase() : selectedPreset;

  const handleRsaFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (!text.includes('<RSAKeyValue') && !text.includes('-----BEGIN')) {
        setErrorMsg('El archivo seleccionado no parece una llave privada RSA (.xml o .pem).');
        return;
      }
      setLocalRsaXml(text);
      setLocalRsaFileName(file.name);
      setErrorMsg(null);
    } catch {
      setErrorMsg('No se pudo leer el archivo de llave privada.');
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setCopiedKey(false);
    setCopiedMsg(false);

    if (cleanedId.length < 8) {
      setErrorMsg('Ingresa un Hardware PC ID válido (normalmente de 32 caracteres alfanuméricos).');
      return;
    }

    if (subTab === 'modulo') {
      if (!activeModuleCode || activeModuleCode.length < 3) {
        setErrorMsg('Ingresa un código de módulo válido (ej. MOD-BALANCE-MENSUAL).');
        return;
      }
      if (!hasServerRsaKey && !localRsaXml) {
        setErrorMsg('Carga tu archivo de llave privada RSA (.xml) para firmar el módulo.');
        return;
      }
    }

    setGenerating(true);
    try {
      const payload: Record<string, unknown> = {
        tipo: subTab,
        gym_nombre: gymNombre.trim() || undefined,
        pc_id: cleanedId,
      };

      if (subTab === 'modulo') {
        payload.modulo = activeModuleCode;
        payload.vigencia_dias = vigenciaDias;
        if (localRsaXml) {
          payload.rsa_key_xml = localRsaXml;
        }
      }

      const res = await fetch(`/api/gym-licenses?key=${encodeURIComponent(adminKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || 'No se pudo generar la licencia.');
        return;
      }

      setResult({
        tipo: json.tipo,
        gym_nombre: json.gym_nombre ?? null,
        pc_id: json.pc_id,
        clave: json.clave,
        modulo: json.modulo ?? null,
        vigencia_dias: json.vigencia_dias ?? null,
        fecha_expiracion: json.fecha_expiracion ?? null,
      });

      await loadMetaAndHistory();
    } catch {
      setErrorMsg('Error de conexión con el servidor al generar la clave.');
    } finally {
      setGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onSuccess();
    }
  };

  const handleDeleteHistory = async (id: string) => {
    if (!window.confirm('¿Eliminar este registro del historial de licencias?')) return;
    try {
      const res = await fetch(
        `/api/gym-licenses?key=${encodeURIComponent(adminKey)}&id=${encodeURIComponent(id)}`,
        { method: 'DELETE' },
      );
      if (res.ok) {
        setHistory((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignorar
    }
  };

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return history;
    return history.filter(
      (h) =>
        (h.gym_nombre || '').toLowerCase().includes(q) ||
        h.pc_id.toLowerCase().includes(q) ||
        (h.modulo || '').toLowerCase().includes(q) ||
        h.clave.toLowerCase().includes(q),
    );
  }, [history, historySearch]);

  const whatsappPreview = result ? buildWhatsAppMessage(result) : '';

  return (
    <div className="space-y-5">
      {/* TARJETA PRINCIPAL DEL GENERADOR */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-5">
        {/* Encabezado y Pestañas */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                Generador Oficial de Licencias GYMPRO
              </h2>
              <p className="text-xs text-slate-500">
                Generación 100% en backend protegido · Sin exponer secretos en el navegador
              </p>
            </div>
          </div>

          {/* Selector de 2 Pestañas */}
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start md:self-auto">
            <button
              type="button"
              onClick={() => {
                setSubTab('vitalicia');
                setErrorMsg(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                subTab === 'vitalicia'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Licencia Vitalicia</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSubTab('modulo');
                setErrorMsg(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                subTab === 'modulo'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PackagePlus className="w-3.5 h-3.5" />
              <span>Módulo Adicional</span>
            </button>
          </div>
        </div>

        {prefillBanner && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 flex items-center justify-between gap-2">
            <span>{prefillBanner}</span>
            <button
              type="button"
              onClick={() => setPrefillBanner(null)}
              className="text-emerald-600 hover:text-emerald-900 font-bold cursor-pointer"
            >
              Ocultar
            </button>
          </div>
        )}

        {/* LAYOUT EN 2 COLUMNAS: FORMULARIO IZQUIERDA + RESULTADO DERECHA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* FORMULARIO */}
          <form onSubmit={handleGenerate} className="lg:col-span-6 space-y-4">
            {/* Nombre del Gimnasio */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Nombre del Gimnasio <span className="text-slate-400 font-normal">(opcional, para WhatsApp e historial)</span>
              </label>
              <input
                type="text"
                value={gymNombre}
                onChange={(e) => setGymNombre(e.target.value)}
                placeholder="Ej. Gimnasio Iron Force"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Hardware PC ID */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700">
                  Hardware PC ID <span className="text-slate-400 font-normal">(32 caracteres)</span>
                </label>
                <span
                  className={`text-[11px] font-mono font-bold ${
                    cleanedId.length === 32
                      ? 'text-emerald-600'
                      : cleanedId.length > 0
                      ? 'text-amber-600'
                      : 'text-slate-400'
                  }`}
                >
                  {cleanedId.length} / 32
                </span>
              </div>
              <input
                type="text"
                value={pcId}
                onChange={(e) => setPcId(e.target.value)}
                placeholder="Pega aquí el Hardware PC ID del equipo"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs sm:text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              {pcId && cleanedId !== pcId && (
                <p className="text-[11px] text-slate-500 font-mono truncate">
                  ID limpio: <span className="text-slate-800 font-semibold">{cleanedId}</span>
                </p>
              )}
            </div>

            {/* CAMPOS EXCLUSIVOS DE MÓDULO ADICIONAL */}
            {subTab === 'modulo' && (
              <>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Código de Módulo</label>
                  <select
                    value={selectedPreset}
                    onChange={(e) => setSelectedPreset(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {PRESET_MODULES.map((m) => (
                      <option key={m.code} value={m.code}>
                        {m.label}
                      </option>
                    ))}
                  </select>

                  {selectedPreset === 'CUSTOM' && (
                    <input
                      type="text"
                      value={customModule}
                      onChange={(e) => setCustomModule(e.target.value.toUpperCase())}
                      placeholder="Ej. MOD-MI-MODULO"
                      className="w-full mt-2 px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Vigencia</label>
                  <select
                    value={vigenciaDias}
                    onChange={(e) => setVigenciaDias(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {VIGENCIA_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Llave Privada RSA .xml */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800">
                      <FileKey2 className="w-4 h-4 text-indigo-600" />
                      Llave Privada RSA (.xml)
                    </span>
                    {hasServerRsaKey ? (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">
                        Configurada en servidor
                      </span>
                    ) : localRsaFileName ? (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-700">
                        Cargada: {localRsaFileName}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                        Requerida para firmar
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{localRsaFileName ? 'Cambiar archivo .xml' : 'Cargar archivo .xml'}</span>
                      <input
                        type="file"
                        accept=".xml,.pem,.txt"
                        onChange={(e) => void handleRsaFileUpload(e)}
                        className="hidden"
                      />
                    </label>
                    {localRsaFileName && (
                      <button
                        type="button"
                        onClick={() => {
                          setLocalRsaXml('');
                          setLocalRsaFileName('');
                        }}
                        className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                      >
                        Quitar archivo
                      </button>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500 leading-snug">
                    {hasServerRsaKey
                      ? 'El servidor ya cuenta con GYMPRO_RSA_PRIVATE_KEY_XML. No necesitas subir archivo salvo que quieras usar otra llave.'
                      : 'Sube tu archivo .xml (se mantiene solo en memoria de esta sesión) o guárdalo en GYMPRO_RSA_PRIVATE_KEY_XML en tu Droplet.'}
                  </p>
                </div>
              </>
            )}

            {errorMsg && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={generating || cleanedId.length < 8}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-extrabold text-sm shadow-md shadow-indigo-600/20 transition-all cursor-pointer disabled:opacity-50"
            >
              <KeyRound className="w-4 h-4" />
              <span>
                {generating
                  ? 'Generando clave...'
                  : subTab === 'vitalicia'
                  ? 'Generar Licencia Vitalicia (GYM-...)'
                  : 'Firmar y Generar Módulo (GYMMOD1...)'}
              </span>
            </button>
          </form>

          {/* BLOQUE DE RESULTADO Y ENVÍO RÁPIDO */}
          <div className="lg:col-span-6">
            {!result ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-8 text-center space-y-2">
                <KeyRound className="w-9 h-9 text-slate-300 mx-auto" />
                <h3 className="text-sm font-extrabold text-slate-700">
                  Aquí aparecerá tu clave lista para enviar
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {subTab === 'vitalicia'
                    ? 'Pega el Hardware PC ID del gimnasio y genera su clave vitalicia GYM-XXXX-XXXX-XXXX-XXXX con mensaje listo para WhatsApp.'
                    : 'Selecciona el módulo, la vigencia y firma con tu llave privada RSA (.xml) para obtener la clave GYMMOD1.'}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    {result.tipo === 'vitalicia'
                      ? 'Licencia Vitalicia Generada'
                      : `Módulo ${result.modulo} Firmado`}
                  </span>
                  {result.fecha_expiracion && (
                    <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">
                      Vence: {result.fecha_expiracion}
                    </span>
                  )}
                </div>

                {/* Caja con la clave generada */}
                <div className="rounded-xl bg-slate-950 text-emerald-300 p-3.5 font-mono text-xs sm:text-sm break-all select-all border border-slate-800 shadow-inner">
                  {result.clave}
                </div>

                {/* Botones de copia rápida */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      void copyToClipboard(result.clave, () => {
                        setCopiedKey(true);
                        setTimeout(() => setCopiedKey(false), 2000);
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    {copiedKey ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedKey ? '¡Clave copiada!' : 'Copiar Clave'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      void copyToClipboard(whatsappPreview, () => {
                        setCopiedMsg(true);
                        setTimeout(() => setCopiedMsg(false), 2000);
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    {copiedMsg ? <Check className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                    <span>{copiedMsg ? '¡Mensaje copiado!' : 'Copiar mensaje para WhatsApp'}</span>
                  </button>
                </div>

                {/* Vista previa compacta del mensaje de WhatsApp */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Vista previa del mensaje de WhatsApp:
                  </span>
                  <pre className="whitespace-pre-wrap text-[11px] leading-relaxed bg-white border border-slate-200 rounded-xl p-3 text-slate-700 font-sans max-h-44 overflow-y-auto">
                    {whatsappPreview}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* HISTORIAL DE LICENCIAS GENERADAS (CONTROL DE VENTAS) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Historial de Licencias Generadas ({history.length})
            </h3>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
              <Database className="w-3 h-3" />
              {historySource === 'supabase' ? 'Supabase' : 'Archivo local'}
            </span>
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="Buscar gimnasio, módulo o PC ID..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {filteredHistory.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">
            Aún no hay licencias registradas en el historial. Cada clave que generes se guardará aquí automáticamente.
          </p>
        ) : (
          <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-72 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase border-b border-slate-200 sticky top-0 z-10">
                <tr>
                  <th className="py-2 px-3">Fecha</th>
                  <th className="py-2 px-3">Gimnasio</th>
                  <th className="py-2 px-3">Tipo / Módulo</th>
                  <th className="py-2 px-3">PC ID</th>
                  <th className="py-2 px-3 text-right">Clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredHistory.map((h) => (
                  <tr key={h.id} className="hover:bg-slate-50/70">
                    <td className="py-2 px-3 text-slate-600 whitespace-nowrap">
                      {new Date(h.created_at).toLocaleString('es-MX', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-2 px-3 font-bold text-slate-900">
                      {h.gym_nombre || <span className="text-slate-400 font-normal">Sin nombre</span>}
                    </td>
                    <td className="py-2 px-3 whitespace-nowrap">
                      {h.tipo === 'vitalicia' ? (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          Vitalicia
                        </span>
                      ) : (
                        <div className="flex flex-col gap-0.5">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 w-fit">
                            {h.modulo}
                          </span>
                          <span className="text-[10px] text-slate-500">
                            {h.fecha_expiracion ? `Vence ${h.fecha_expiracion}` : 'Permanente'}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="py-2 px-3 font-mono text-slate-600" title={h.pc_id}>
                      {h.pc_id.slice(0, 12)}…
                    </td>
                    <td className="py-2 px-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            void copyToClipboard(h.clave, () => {
                              setCopiedHistoryId(h.id);
                              setTimeout(() => setCopiedHistoryId(null), 1800);
                            })
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                          title={h.clave}
                        >
                          {copiedHistoryId === h.id ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedHistoryId === h.id ? 'Copiada' : 'Copiar'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteHistory(h.id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          title="Eliminar registro"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
