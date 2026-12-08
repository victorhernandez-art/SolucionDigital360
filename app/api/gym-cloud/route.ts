import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const ADMIN_KEY = process.env.METRICS_ADMIN_KEY || 'sd360-metricas';
const SELECT_COLS =
  'pc_id, gym_nombre, version, activo, fecha_vencimiento, dias_gracia, ultimo_respaldo, ultimo_archivo, tamano_bytes, ultima_conexion, notas';

export interface GymCloudRow {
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
}

export interface GymCloudComputed extends GymCloudRow {
  estado: 'activo' | 'gracia' | 'pausado';
  dias_restantes: number | null;
  dias_gracia_restantes: number | null;
  por_vencer: boolean;
  vencido_fuera_gracia: boolean;
  fecha_limite_gracia: string | null;
}

/** Fecha actual en formato YYYY-MM-DD (zona horaria México). */
function getTodayYmd(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/** Suma días calendario exactos a una fecha YYYY-MM-DD sin errores de zona horaria. */
function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.slice(0, 10).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** Diferencia exacta en días calendario: targetYmd - baseYmd. */
function diffDaysYmd(targetYmd: string, baseYmd: string): number {
  const [ty, tm, td] = targetYmd.slice(0, 10).split('-').map(Number);
  const [by, bm, bd] = baseYmd.slice(0, 10).split('-').map(Number);
  const tMs = Date.UTC(ty, tm - 1, td);
  const bMs = Date.UTC(by, bm - 1, bd);
  return Math.round((tMs - bMs) / (24 * 60 * 60 * 1000));
}

function enrichRow(raw: GymCloudRow, today: string): GymCloudComputed {
  const diasGracia = typeof raw.dias_gracia === 'number' && raw.dias_gracia >= 0 ? raw.dias_gracia : 5;
  const vencYmd = raw.fecha_vencimiento ? raw.fecha_vencimiento.slice(0, 10) : null;
  const fechaLimiteGracia = vencYmd ? addDaysYmd(vencYmd, diasGracia) : null;
  const diasRestantes = vencYmd ? diffDaysYmd(vencYmd, today) : null;

  if (!raw.activo) {
    return {
      ...raw,
      dias_gracia: diasGracia,
      fecha_vencimiento: vencYmd,
      estado: 'pausado',
      dias_restantes: diasRestantes,
      dias_gracia_restantes: null,
      por_vencer: false,
      vencido_fuera_gracia: diasRestantes !== null && diasRestantes < -diasGracia,
      fecha_limite_gracia: fechaLimiteGracia,
    };
  }

  if (diasRestantes !== null) {
    if (diasRestantes < -diasGracia) {
      return {
        ...raw,
        dias_gracia: diasGracia,
        fecha_vencimiento: vencYmd,
        estado: 'pausado',
        dias_restantes: diasRestantes,
        dias_gracia_restantes: 0,
        por_vencer: false,
        vencido_fuera_gracia: true,
        fecha_limite_gracia: fechaLimiteGracia,
      };
    }

    if (diasRestantes < 0) {
      return {
        ...raw,
        dias_gracia: diasGracia,
        fecha_vencimiento: vencYmd,
        estado: 'gracia',
        dias_restantes: diasRestantes,
        dias_gracia_restantes: diasGracia + diasRestantes,
        por_vencer: false,
        vencido_fuera_gracia: false,
        fecha_limite_gracia: fechaLimiteGracia,
      };
    }

    return {
      ...raw,
      dias_gracia: diasGracia,
      fecha_vencimiento: vencYmd,
      estado: 'activo',
      dias_restantes: diasRestantes,
      dias_gracia_restantes: null,
      por_vencer: diasRestantes <= 5,
      vencido_fuera_gracia: false,
      fecha_limite_gracia: fechaLimiteGracia,
    };
  }

  return {
    ...raw,
    dias_gracia: diasGracia,
    fecha_vencimiento: vencYmd,
    estado: 'activo',
    dias_restantes: null,
    dias_gracia_restantes: null,
    por_vencer: false,
    vencido_fuera_gracia: false,
    fecha_limite_gracia: null,
  };
}

/** GET /api/gym-cloud?key=... -> Lista suscripciones y KPIs desde Supabase (server-side). */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const today = getTodayYmd();

  try {
    const { data, error } = await supabase
      .from('gym_cloud_subscriptions')
      .select(SELECT_COLS)
      .order('ultima_conexion', { ascending: false, nullsFirst: false })
      .limit(2000);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: error.message,
          code: error.code,
          today,
          updatedAt: new Date().toISOString(),
          kpis: { total: 0, activos: 0, graciaOPorVencer: 0, pausados: 0 },
          gyms: [],
        },
        { status: 500 },
      );
    }

    const rows = ((data as GymCloudRow[]) || []).map((r) => enrichRow(r, today));

    const kpis = {
      total: rows.length,
      activos: rows.filter((r) => r.estado === 'activo').length,
      graciaOPorVencer: rows.filter((r) => r.estado === 'gracia' || r.por_vencer).length,
      pausados: rows.filter((r) => r.estado === 'pausado').length,
    };

    return NextResponse.json({
      ok: true,
      source: 'supabase',
      today,
      updatedAt: new Date().toISOString(),
      kpis,
      gyms: rows,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error interno';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

/** PATCH /api/gym-cloud?key=... -> Activar/Pausar, sumar +30 días o actualizar notas. */
export async function PATCH(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const pcId = typeof body?.pc_id === 'string' ? body.pc_id.trim() : '';
    const action = typeof body?.action === 'string' ? body.action.trim() : '';

    if (!pcId || !action) {
      return NextResponse.json({ ok: false, error: 'missing_fields' }, { status: 400 });
    }

    const today = getTodayYmd();

    if (action === 'toggle') {
      const nextActivo = !!body?.activo;
      const { data, error } = await supabase
        .from('gym_cloud_subscriptions')
        .update({ activo: nextActivo })
        .eq('pc_id', pcId)
        .select(SELECT_COLS)
        .maybeSingle();

      if (error) {
        return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
      }
      if (!data) {
        return NextResponse.json({ ok: false, error: 'not_found' }, { status: 404 });
      }

      return NextResponse.json({
        ok: true,
        gym: enrichRow(data as GymCloudRow, today),
      });
    }

    if (action === 'add30') {
      const { data: current, error: readErr } = await supabase
        .from('gym_cloud_subscriptions')
        .select('pc_id, fecha_vencimiento')
        .eq('pc_id', pcId)
        .maybeSingle();

      if (readErr) {
        return NextResponse.json({ ok: false, error: readErr.message }, { status: 500 });
      }
      if (!current) {
        return NextResponse.json({ ok: false, error: 'not_found' }, { status: 404 });
      }

      const currentVenc =
        typeof current.fecha_vencimiento === 'string' && current.fecha_vencimiento.length >= 10
          ? current.fecha_vencimiento.slice(0, 10)
          : null;

      // Suma 30 días desde hoy o desde la fecha vigente si aún no vence
      const baseDate = currentVenc && currentVenc > today ? currentVenc : today;
      const nextFechaVencimiento = addDaysYmd(baseDate, 30);

      const { data: updated, error: updErr } = await supabase
        .from('gym_cloud_subscriptions')
        .update({
          activo: true,
          fecha_vencimiento: nextFechaVencimiento,
        })
        .eq('pc_id', pcId)
        .select(SELECT_COLS)
        .maybeSingle();

      if (updErr) {
        return NextResponse.json({ ok: false, error: updErr.message }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        fecha_vencimiento: nextFechaVencimiento,
        gym: updated ? enrichRow(updated as GymCloudRow, today) : null,
      });
    }

    if (action === 'notes') {
      const notas =
        typeof body?.notas === 'string' && body.notas.trim()
          ? body.notas.trim().slice(0, 500)
          : null;

      const { data, error } = await supabase
        .from('gym_cloud_subscriptions')
        .update({ notas })
        .eq('pc_id', pcId)
        .select(SELECT_COLS)
        .maybeSingle();

      if (error) {
        return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
      }

      return NextResponse.json({
        ok: true,
        gym: data ? enrichRow(data as GymCloudRow, today) : null,
      });
    }

    return NextResponse.json({ ok: false, error: 'invalid_action' }, { status: 400 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error interno';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
