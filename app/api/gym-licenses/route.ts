import { NextRequest, NextResponse } from 'next/server';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { supabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const ADMIN_KEY = process.env.METRICS_ADMIN_KEY || 'sd360-metricas';
const GYMPRO_HMAC_SECRET = process.env.GYMPRO_HMAC_SECRET || 'SistemaGymPro2025-OficialSalt!XZ9k';
const LOCAL_HISTORY_FILE = path.join(process.cwd(), 'data', 'gym_licenses_history.json');

export interface LicenseHistoryRecord {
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

function cleanPcId(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function toBase64Url(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64ToBase64Url(b64: string): string {
  return b64.replace(/\s+/g, '').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function getTodayMexicoYmd(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.slice(0, 10).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** Obtiene la llave privada RSA desde variable de entorno si está configurada en el servidor. */
function getServerRsaKeyRaw(): string | null {
  const rawXml = process.env.GYMPRO_RSA_PRIVATE_KEY_XML?.trim();
  if (rawXml) return rawXml;

  const rawXmlB64 = process.env.GYMPRO_RSA_PRIVATE_KEY_XML_B64?.trim();
  if (rawXmlB64) {
    try {
      return Buffer.from(rawXmlB64, 'base64').toString('utf8').trim();
    } catch {
      return null;
    }
  }

  const rawPem = process.env.GYMPRO_RSA_PRIVATE_KEY_PEM?.trim();
  if (rawPem) return rawPem.replace(/\\n/g, '\n');

  return null;
}

/** Convierte una llave privada RSA en formato .NET XML (<RSAKeyValue>) o PEM en crypto.KeyObject. */
function parseRsaPrivateKey(rawKey: string): crypto.KeyObject {
  const trimmed = rawKey.trim();

  if (trimmed.includes('-----BEGIN')) {
    return crypto.createPrivateKey({ key: trimmed, format: 'pem' });
  }

  if (trimmed.includes('<RSAKeyValue')) {
    const extractTag = (tag: string): string | null => {
      const match = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'i').exec(trimmed);
      return match ? match[1].trim() : null;
    };

    const modulus = extractTag('Modulus');
    const exponent = extractTag('Exponent');
    const d = extractTag('D');
    const p = extractTag('P');
    const q = extractTag('Q');
    const dp = extractTag('DP');
    const dq = extractTag('DQ');
    const inverseQ = extractTag('InverseQ');

    if (!modulus || !exponent || !d || !p || !q || !dp || !dq || !inverseQ) {
      throw new Error(
        'El archivo XML RSA no contiene todos los componentes privados requeridos (Modulus, Exponent, P, Q, DP, DQ, InverseQ, D).',
      );
    }

    const jwk: crypto.JsonWebKey = {
      kty: 'RSA',
      n: base64ToBase64Url(modulus),
      e: base64ToBase64Url(exponent),
      d: base64ToBase64Url(d),
      p: base64ToBase64Url(p),
      q: base64ToBase64Url(q),
      dp: base64ToBase64Url(dp),
      dq: base64ToBase64Url(dq),
      qi: base64ToBase64Url(inverseQ),
    };

    return crypto.createPrivateKey({ key: jwk, format: 'jwk' });
  }

  throw new Error('Formato de llave RSA no reconocido. Sube un archivo .xml (<RSAKeyValue>) o .pem válido.');
}

function readLocalHistory(): LicenseHistoryRecord[] {
  try {
    if (fs.existsSync(LOCAL_HISTORY_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_HISTORY_FILE, 'utf8'));
      if (Array.isArray(parsed)) return parsed as LicenseHistoryRecord[];
    }
  } catch {
    // ignorar error local
  }
  return [];
}

function writeLocalHistory(rows: LicenseHistoryRecord[]): void {
  try {
    const dir = path.dirname(LOCAL_HISTORY_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_HISTORY_FILE, JSON.stringify(rows.slice(0, 500), null, 2), 'utf8');
  } catch {
    // ignorar si es solo lectura
  }
}

async function saveHistoryRecord(record: LicenseHistoryRecord): Promise<'supabase' | 'local'> {
  let savedIn: 'supabase' | 'local' = 'local';

  if (supabase) {
    try {
      const { error } = await supabase.from('gym_licenses_history').insert({
        id: record.id,
        created_at: record.created_at,
        gym_nombre: record.gym_nombre,
        tipo: record.tipo,
        modulo: record.modulo,
        vigencia_dias: record.vigencia_dias,
        fecha_expiracion: record.fecha_expiracion,
        pc_id: record.pc_id,
        clave: record.clave,
      });
      if (!error) savedIn = 'supabase';
    } catch {
      // fallback local abajo
    }
  }

  const localRows = readLocalHistory();
  writeLocalHistory([record, ...localRows.filter((r) => r.id !== record.id)]);

  return savedIn;
}

async function loadHistory(): Promise<{ source: 'supabase' | 'local'; records: LicenseHistoryRecord[] }> {
  let source: 'supabase' | 'local' = 'local';
  const supabaseRows: LicenseHistoryRecord[] = [];

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('gym_licenses_history')
        .select('id, created_at, gym_nombre, tipo, modulo, vigencia_dias, fecha_expiracion, pc_id, clave')
        .order('created_at', { ascending: false })
        .limit(200);
      if (!error && Array.isArray(data)) {
        supabaseRows.push(...(data as LicenseHistoryRecord[]));
        source = 'supabase';
      }
    } catch {
      // fallback local
    }
  }

  const merged = new Map<string, LicenseHistoryRecord>();
  for (const row of [...readLocalHistory(), ...supabaseRows]) {
    merged.set(row.id, row);
  }

  const records = Array.from(merged.values()).sort((a, b) =>
    b.created_at.localeCompare(a.created_at),
  );

  return { source, records };
}

/** GET /api/gym-licenses?key=... -> Estado de llave RSA del servidor + historial de licencias generadas. */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const hasServerRsaKey = Boolean(getServerRsaKeyRaw());
  const { source, records } = await loadHistory();

  return NextResponse.json({
    ok: true,
    hasServerRsaKey,
    historySource: source,
    history: records,
  });
}

/** POST /api/gym-licenses?key=... -> Genera Licencia Vitalicia (HMAC-SHA256) o Módulo Adicional (RSA-SHA256). */
export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const tipo = body?.tipo === 'modulo' ? 'modulo' : 'vitalicia';
    const rawPcId = typeof body?.pc_id === 'string' ? body.pc_id : '';
    const gymNombre =
      typeof body?.gym_nombre === 'string' && body.gym_nombre.trim()
        ? body.gym_nombre.trim().slice(0, 120)
        : null;

    const cleanId = cleanPcId(rawPcId);
    if (cleanId.length < 8) {
      return NextResponse.json(
        { ok: false, error: 'El Hardware PC ID es inválido o demasiado corto (se esperan 32 caracteres alfanuméricos).' },
        { status: 400 },
      );
    }

    const nowIso = new Date().toISOString();

    // 1. LICENCIA VITALICIA: GYM-XXXX-XXXX-XXXX-XXXX (HMAC-SHA256)
    if (tipo === 'vitalicia') {
      const hex = crypto
        .createHmac('sha256', GYMPRO_HMAC_SECRET)
        .update(cleanId, 'utf8')
        .digest('hex')
        .toUpperCase();

      const first16 = hex.slice(0, 16);
      const clave = `GYM-${first16.slice(0, 4)}-${first16.slice(4, 8)}-${first16.slice(8, 12)}-${first16.slice(12, 16)}`;

      const record: LicenseHistoryRecord = {
        id: crypto.randomUUID(),
        created_at: nowIso,
        gym_nombre: gymNombre,
        tipo: 'vitalicia',
        modulo: null,
        vigencia_dias: null,
        fecha_expiracion: null,
        pc_id: cleanId,
        clave,
      };

      const savedIn = await saveHistoryRecord(record);

      return NextResponse.json({
        ok: true,
        tipo: 'vitalicia',
        pc_id: cleanId,
        gym_nombre: gymNombre,
        clave,
        savedIn,
        record,
      });
    }

    // 2. MÓDULO ADICIONAL: GYMMOD1.<payload_b64url>.<firma_b64url> (RSASSA-PKCS1-v1_5 + SHA-256)
    const rawModule = typeof body?.modulo === 'string' ? body.modulo.trim().toUpperCase() : '';
    const cleanModule = rawModule.replace(/[^A-Z0-9_-]/g, '');
    if (!cleanModule || cleanModule.length < 3) {
      return NextResponse.json(
        { ok: false, error: 'Especifica un código de módulo válido (ejemplo: MOD-BALANCE-MENSUAL).' },
        { status: 400 },
      );
    }

    const vigenciaDias =
      typeof body?.vigencia_dias === 'number' && Number.isFinite(body.vigencia_dias) && body.vigencia_dias > 0
        ? Math.floor(body.vigencia_dias)
        : 0;

    const uploadedRsaKey = typeof body?.rsa_key_xml === 'string' && body.rsa_key_xml.trim() ? body.rsa_key_xml : null;
    const rawRsaKey = uploadedRsaKey || getServerRsaKeyRaw();

    if (!rawRsaKey) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Falta la llave privada RSA (.xml). Cárgala en el formulario o configúrala en la variable de entorno GYMPRO_RSA_PRIVATE_KEY_XML del servidor.',
        },
        { status: 400 },
      );
    }

    let privateKey: crypto.KeyObject;
    try {
      privateKey = parseRsaPrivateKey(rawRsaKey);
    } catch (parseErr: unknown) {
      const msg = parseErr instanceof Error ? parseErr.message : 'Llave privada RSA inválida.';
      return NextResponse.json({ ok: false, error: msg }, { status: 400 });
    }

    let expDate: string | null = null;
    const payloadObj: Record<string, string> = {
      pc: cleanId,
      module: cleanModule,
      edition: 'v1',
    };
    if (vigenciaDias > 0) {
      expDate = addDaysYmd(getTodayMexicoYmd(), vigenciaDias);
      payloadObj.exp = expDate;
    }

    const payloadJson = JSON.stringify(payloadObj);
    const payloadB64Url = toBase64Url(Buffer.from(payloadJson, 'utf8'));

    // RSASSA-PKCS1-v1_5 con SHA-256 sobre el JSON exacto
    const signer = crypto.createSign('RSA-SHA256');
    signer.update(payloadJson, 'utf8');
    signer.end();
    const signature = signer.sign({
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_PADDING,
    });
    const sigB64Url = toBase64Url(signature);

    const clave = `GYMMOD1.${payloadB64Url}.${sigB64Url}`;

    const record: LicenseHistoryRecord = {
      id: crypto.randomUUID(),
      created_at: nowIso,
      gym_nombre: gymNombre,
      tipo: 'modulo',
      modulo: cleanModule,
      vigencia_dias: vigenciaDias > 0 ? vigenciaDias : null,
      fecha_expiracion: expDate,
      pc_id: cleanId,
      clave,
    };

    const savedIn = await saveHistoryRecord(record);

    return NextResponse.json({
      ok: true,
      tipo: 'modulo',
      pc_id: cleanId,
      gym_nombre: gymNombre,
      modulo: cleanModule,
      vigencia_dias: vigenciaDias > 0 ? vigenciaDias : null,
      fecha_expiracion: expDate,
      payload_json: payloadJson,
      clave,
      savedIn,
      record,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error generando la licencia';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

/** DELETE /api/gym-licenses?key=...&id=... -> Elimina un registro de prueba del historial. */
export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key') || '';
  const id = searchParams.get('id') || '';

  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (!id) {
    return NextResponse.json({ ok: false, error: 'missing_id' }, { status: 400 });
  }

  if (supabase) {
    try {
      await supabase.from('gym_licenses_history').delete().eq('id', id);
    } catch {
      // ignorar si la tabla aún no existe
    }
  }

  const localRows = readLocalHistory().filter((r) => r.id !== id);
  writeLocalHistory(localRows);

  return NextResponse.json({ ok: true });
}
