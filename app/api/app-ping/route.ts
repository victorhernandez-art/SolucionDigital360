import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const LOCAL_FILE = path.join(process.cwd(), 'data', 'app_installations.json');
const ADMIN_KEY = process.env.METRICS_ADMIN_KEY || 'sd360-metricas';
const DEFAULT_BLOCK_MSG =
  'El acceso a esta aplicación ha sido suspendido. Contacta a Solución Digital 360 por WhatsApp para reactivarla.';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

interface InstallRecord {
  app: string;
  install_id: string;
  version: string;
  platform: string;
  device_model?: string | null;
  os_version?: string | null;
  blocked?: boolean;
  block_message?: string | null;
  first_seen_at: string;
  last_seen_at: string;
  opens_count: number;
}

/** Extrae modelo de celular y versión de Android desde el User-Agent del WebView. */
function parseUserAgent(ua: string): { device_model: string | null; os_version: string | null } {
  const osMatch = /Android\s+([0-9.]+)/i.exec(ua);
  const os_version = osMatch ? `Android ${osMatch[1]}` : /Windows NT/i.test(ua) ? 'Windows' : /iPhone|iPad/i.test(ua) ? 'iOS' : null;
  // Formato típico Android WebView: (Linux; Android 14; SM-A546E Build/...) o (Linux; Android 13; CPH2551)
  const modelMatch = /Android\s+[0-9.]+;\s*([^;)]+?)(?:\s+Build\/|[;)])/i.exec(ua);
  let device_model = modelMatch ? modelMatch[1].trim() : null;
  if (device_model && /^(K|wv|Mobile|Linux|U)$/i.test(device_model)) device_model = null;
  return { device_model, os_version };
}

function readLocal(): InstallRecord[] {
  try {
    if (fs.existsSync(LOCAL_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_FILE, 'utf-8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignorar error local
  }
  return [];
}

function writeLocal(rows: InstallRecord[]): void {
  try {
    const dir = path.dirname(LOCAL_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_FILE, JSON.stringify(rows, null, 2), 'utf-8');
  } catch {
    // solo lectura
  }
}

function upsertLocal(
  app: string,
  installId: string,
  version: string,
  platform: string,
  device_model: string | null,
  os_version: string | null,
  now: string,
): { blocked: boolean; block_message: string | null } {
  const rows = readLocal();
  const idx = rows.findIndex((r) => r.app === app && r.install_id === installId);
  if (idx >= 0) {
    const prev = rows[idx];
    rows[idx] = {
      ...prev,
      version,
      platform,
      device_model: device_model || prev.device_model || null,
      os_version: os_version || prev.os_version || null,
      last_seen_at: now,
      opens_count: (prev.opens_count || 1) + 1,
    };
    writeLocal(rows);
    return { blocked: !!prev.blocked, block_message: prev.block_message ?? null };
  }
  rows.push({
    app,
    install_id: installId,
    version,
    platform,
    device_model,
    os_version,
    blocked: false,
    block_message: null,
    first_seen_at: now,
    last_seen_at: now,
    opens_count: 1,
  });
  writeLocal(rows);
  return { blocked: false, block_message: null };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

/** Recibe un pulso anónimo de uso y devuelve si ese dispositivo está bloqueado o activo. */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const app = typeof body?.app === 'string' ? body.app.trim().toLowerCase().slice(0, 40) : '';
    const installId = typeof body?.install_id === 'string' ? body.install_id.trim().slice(0, 80) : '';
    const version = typeof body?.version === 'string' ? body.version.trim().slice(0, 24) : '0.0.0';
    const platform = typeof body?.platform === 'string' ? body.platform.trim().toLowerCase().slice(0, 20) : 'android';
    const uaInfo = parseUserAgent(request.headers.get('user-agent') || '');
    const device_model =
      (typeof body?.device_model === 'string' && body.device_model.trim().slice(0, 80)) || uaInfo.device_model;
    const os_version =
      (typeof body?.os_version === 'string' && body.os_version.trim().slice(0, 40)) || uaInfo.os_version;

    if (!/^[a-z0-9_-]{2,40}$/.test(app) || installId.length < 8) {
      return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400, headers: CORS_HEADERS });
    }

    const now = new Date().toISOString();
    let storedIn: 'supabase' | 'local' = 'local';
    let blocked = false;
    let block_message: string | null = null;

    if (supabase) {
      try {
        const { data: existing, error: readErr } = await supabase
          .from('app_installations')
          .select('opens_count, first_seen_at, device_model, os_version, blocked, block_message')
          .eq('app', app)
          .eq('install_id', installId)
          .maybeSingle();

        if (!readErr) {
          blocked = !!existing?.blocked;
          block_message = existing?.block_message ?? null;
          const nextOpens = (existing?.opens_count ?? 0) + 1;
          const { error: upsertErr } = await supabase.from('app_installations').upsert(
            {
              app,
              install_id: installId,
              version,
              platform,
              device_model: device_model || existing?.device_model || null,
              os_version: os_version || existing?.os_version || null,
              blocked,
              block_message,
              first_seen_at: existing?.first_seen_at ?? now,
              last_seen_at: now,
              opens_count: nextOpens,
            },
            { onConflict: 'app,install_id' },
          );
          if (!upsertErr) storedIn = 'supabase';
        } else {
          // Si las columnas nuevas aún no se crean en Supabase, intentar upsert básico para no perder el ping
          const { data: basicExisting, error: basicReadErr } = await supabase
            .from('app_installations')
            .select('opens_count, first_seen_at')
            .eq('app', app)
            .eq('install_id', installId)
            .maybeSingle();
          if (!basicReadErr) {
            const { error: basicUpsertErr } = await supabase.from('app_installations').upsert(
              {
                app,
                install_id: installId,
                version,
                platform,
                first_seen_at: basicExisting?.first_seen_at ?? now,
                last_seen_at: now,
                opens_count: (basicExisting?.opens_count ?? 0) + 1,
              },
              { onConflict: 'app,install_id' },
            );
            if (!basicUpsertErr) storedIn = 'supabase';
          }
        }
      } catch {
        // respaldo local abajo
      }
    }

    if (storedIn === 'local') {
      const localState = upsertLocal(app, installId, version, platform, device_model, os_version, now);
      blocked = localState.blocked;
      block_message = localState.block_message;
    }

    return NextResponse.json(
      { ok: true, storedIn, blocked, block_message: blocked ? block_message || DEFAULT_BLOCK_MSG : null },
      { headers: CORS_HEADERS },
    );
  } catch {
    return NextResponse.json({ ok: false }, { status: 500, headers: CORS_HEADERS });
  }
}

/** Bloquea o desbloquea un dispositivo específico desde /admin/metricas. */
export async function PATCH(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const app = typeof body?.app === 'string' ? body.app.trim().toLowerCase() : '';
    const installId = typeof body?.install_id === 'string' ? body.install_id.trim() : '';
    const blocked = !!body?.blocked;
    const block_message =
      typeof body?.block_message === 'string' && body.block_message.trim()
        ? body.block_message.trim().slice(0, 240)
        : blocked
        ? DEFAULT_BLOCK_MSG
        : null;

    if (!app || !installId) {
      return NextResponse.json({ error: 'missing_fields' }, { status: 400 });
    }

    let updatedIn: 'supabase' | 'local' = 'local';
    if (supabase) {
      const { error } = await supabase
        .from('app_installations')
        .update({ blocked, block_message })
        .eq('app', app)
        .eq('install_id', installId);
      if (!error) updatedIn = 'supabase';
    }

    // También actualizar respaldo local si existía ahí
    const localRows = readLocal();
    const idx = localRows.findIndex((r) => r.app === app && r.install_id === installId);
    if (idx >= 0) {
      localRows[idx] = { ...localRows[idx], blocked, block_message };
      writeLocal(localRows);
    }

    return NextResponse.json({ ok: true, updatedIn, blocked, block_message });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

/** Devuelve estadísticas agregadas + lista de dispositivos para el panel privado /admin/metricas. */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const supabaseRows: InstallRecord[] = [];
  let source: 'supabase' | 'local' = 'local';
  let hasExtendedCols = true;

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('app_installations')
        .select('app, install_id, version, platform, device_model, os_version, blocked, block_message, first_seen_at, last_seen_at, opens_count')
        .limit(10000);
      if (!error && Array.isArray(data)) {
        supabaseRows.push(...(data as InstallRecord[]));
        source = 'supabase';
      } else {
        hasExtendedCols = false;
        const basic = await supabase
          .from('app_installations')
          .select('app, install_id, version, platform, first_seen_at, last_seen_at, opens_count')
          .limit(10000);
        if (!basic.error && Array.isArray(basic.data)) {
          supabaseRows.push(...(basic.data as InstallRecord[]));
          source = 'supabase';
        }
      }
    } catch {
      // fallback a local
    }
  }

  const merged = new Map<string, InstallRecord>();
  for (const r of [...readLocal(), ...supabaseRows]) {
    if (r.app === 'testdiag') continue;
    const k = `${r.app}::${r.install_id}`;
    const prev = merged.get(k);
    if (!prev || r.last_seen_at > prev.last_seen_at) merged.set(k, r);
  }
  const rows = Array.from(merged.values());

  const nowMs = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const byApp: Record<
    string,
    {
      app: string;
      totalInstalls: number;
      activeToday: number;
      active7d: number;
      active30d: number;
      blockedCount: number;
      totalOpens: number;
      byVersion: Record<string, number>;
      lastActivity: string | null;
      devices: Array<{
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
      }>;
    }
  > = {};

  for (const r of rows) {
    const entry =
      byApp[r.app] ??
      (byApp[r.app] = {
        app: r.app,
        totalInstalls: 0,
        activeToday: 0,
        active7d: 0,
        active30d: 0,
        blockedCount: 0,
        totalOpens: 0,
        byVersion: {},
        lastActivity: null,
        devices: [],
      });
    entry.totalInstalls += 1;
    entry.totalOpens += r.opens_count || 1;
    if (r.blocked) entry.blockedCount += 1;
    entry.byVersion[r.version] = (entry.byVersion[r.version] ?? 0) + 1;

    const lastMs = new Date(r.last_seen_at).getTime();
    const diff = nowMs - lastMs;
    if (diff <= dayMs) entry.activeToday += 1;
    if (diff <= 7 * dayMs) entry.active7d += 1;
    if (diff <= 30 * dayMs) entry.active30d += 1;
    if (!entry.lastActivity || r.last_seen_at > entry.lastActivity) entry.lastActivity = r.last_seen_at;

    entry.devices.push({
      install_id: r.install_id,
      version: r.version,
      platform: r.platform,
      device_model: r.device_model ?? null,
      os_version: r.os_version ?? null,
      blocked: !!r.blocked,
      block_message: r.block_message ?? null,
      first_seen_at: r.first_seen_at,
      last_seen_at: r.last_seen_at,
      opens_count: r.opens_count || 1,
    });
  }

  for (const entry of Object.values(byApp)) {
    entry.devices.sort((a, b) => b.last_seen_at.localeCompare(a.last_seen_at));
  }

  return NextResponse.json({
    source,
    hasExtendedCols,
    updatedAt: new Date().toISOString(),
    apps: Object.values(byApp).sort((a, b) => b.totalInstalls - a.totalInstalls),
  });
}
