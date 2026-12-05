import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const LOCAL_FILE = path.join(process.cwd(), 'data', 'app_installations.json');
const ADMIN_KEY = process.env.METRICS_ADMIN_KEY || 'sd360-metricas';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

interface InstallRecord {
  app: string;
  install_id: string;
  version: string;
  platform: string;
  first_seen_at: string;
  last_seen_at: string;
  opens_count: number;
}

function readLocal(): InstallRecord[] {
  try {
    if (fs.existsSync(LOCAL_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_FILE, 'utf-8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignorar error de lectura local
  }
  return [];
}

function writeLocal(rows: InstallRecord[]): void {
  try {
    const dir = path.dirname(LOCAL_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_FILE, JSON.stringify(rows, null, 2), 'utf-8');
  } catch {
    // entorno de solo lectura
  }
}

function upsertLocal(app: string, installId: string, version: string, platform: string, now: string): void {
  const rows = readLocal();
  const idx = rows.findIndex((r) => r.app === app && r.install_id === installId);
  if (idx >= 0) {
    rows[idx] = {
      ...rows[idx],
      version,
      platform,
      last_seen_at: now,
      opens_count: (rows[idx].opens_count || 1) + 1,
    };
  } else {
    rows.push({
      app,
      install_id: installId,
      version,
      platform,
      first_seen_at: now,
      last_seen_at: now,
      opens_count: 1,
    });
  }
  writeLocal(rows);
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

/** Recibe un pulso anónimo de uso (sin datos personales) desde las apps móviles/escritorio. */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const app = typeof body?.app === 'string' ? body.app.trim().toLowerCase().slice(0, 40) : '';
    const installId = typeof body?.install_id === 'string' ? body.install_id.trim().slice(0, 80) : '';
    const version = typeof body?.version === 'string' ? body.version.trim().slice(0, 24) : '0.0.0';
    const platform = typeof body?.platform === 'string' ? body.platform.trim().toLowerCase().slice(0, 20) : 'android';

    if (!/^[a-z0-9_-]{2,40}$/.test(app) || installId.length < 8) {
      return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400, headers: CORS_HEADERS });
    }

    const now = new Date().toISOString();
    let storedIn: 'supabase' | 'local' = 'local';

    // 1. Intentar guardar en Supabase si la tabla app_installations existe
    if (supabase) {
      try {
        const { data: existing, error: readErr } = await supabase
          .from('app_installations')
          .select('opens_count, first_seen_at')
          .eq('app', app)
          .eq('install_id', installId)
          .maybeSingle();

        if (!readErr) {
          const nextOpens = (existing?.opens_count ?? 0) + 1;
          const { error: upsertErr } = await supabase.from('app_installations').upsert(
            {
              app,
              install_id: installId,
              version,
              platform,
              first_seen_at: existing?.first_seen_at ?? now,
              last_seen_at: now,
              opens_count: nextOpens,
            },
            { onConflict: 'app,install_id' },
          );
          if (!upsertErr) storedIn = 'supabase';
        }
      } catch {
        // respaldo local abajo
      }
    }

    // 2. Respaldo local en disco (garantiza que nunca se pierdan métricas)
    if (storedIn === 'local') {
      upsertLocal(app, installId, version, platform, now);
    }

    return NextResponse.json({ ok: true, storedIn }, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500, headers: CORS_HEADERS });
  }
}

/** Devuelve estadísticas agregadas para el panel privado /admin/metricas. */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const supabaseRows: InstallRecord[] = [];
  let source: 'supabase' | 'local' = 'local';

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('app_installations')
        .select('app, install_id, version, platform, first_seen_at, last_seen_at, opens_count')
        .limit(10000);
      if (!error && Array.isArray(data)) {
        supabaseRows.push(...(data as InstallRecord[]));
        source = 'supabase';
      }
    } catch {
      // fallback a local
    }
  }

  // Combinar registros de Supabase con cualquier respaldo local (evita que se oculten pings guardados en local)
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
      totalOpens: number;
      byVersion: Record<string, number>;
      lastActivity: string | null;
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
        totalOpens: 0,
        byVersion: {},
        lastActivity: null,
      });
    entry.totalInstalls += 1;
    entry.totalOpens += r.opens_count || 1;
    entry.byVersion[r.version] = (entry.byVersion[r.version] ?? 0) + 1;

    const lastMs = new Date(r.last_seen_at).getTime();
    const diff = nowMs - lastMs;
    if (diff <= dayMs) entry.activeToday += 1;
    if (diff <= 7 * dayMs) entry.active7d += 1;
    if (diff <= 30 * dayMs) entry.active30d += 1;
    if (!entry.lastActivity || r.last_seen_at > entry.lastActivity) entry.lastActivity = r.last_seen_at;
  }

  return NextResponse.json({
    source,
    updatedAt: new Date().toISOString(),
    apps: Object.values(byApp).sort((a, b) => b.totalInstalls - a.totalInstalls),
  });
}
