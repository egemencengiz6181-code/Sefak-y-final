
/**
 * Minimal Supabase (PostgREST) client for the form_submissions table.
 * Server-only: it uses the secret key, which must never reach the browser.
 */

export type FormType = 'scholarship' | 'analysis' | 'contact' | 'landing';

export interface Submission {
  id: number;
  created_at: string;
  form_type: FormType;
  name: string | null;
  phone: string | null;
  data: Record<string, unknown>;
  status: 'yeni' | 'arandi';
}

const TABLE = 'form_submissions';

function config() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url, key } : null;
}

export function isDbConfigured(): boolean {
  return config() !== null;
}

async function request(path: string, init: RequestInit = {}): Promise<Response> {
  const cfg = config();
  if (!cfg) throw Object.assign(new Error('Supabase not configured'), { code: 'NO_DB' });

  const headers: Record<string, string> = {
    apikey: cfg.key,
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string>),
  };
  // Legacy service_role keys are JWTs and also go in Authorization;
  // the newer sb_secret_ keys only need the apikey header.
  if (cfg.key.startsWith('eyJ')) headers.Authorization = `Bearer ${cfg.key}`;

  const res = await fetch(`${cfg.url}/rest/v1/${path}`, { ...init, headers, cache: 'no-store' });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw Object.assign(new Error(`Supabase ${res.status}: ${body.slice(0, 200)}`), {
      code: `DB_${res.status}`,
    });
  }
  return res;
}

export async function insertSubmission(row: {
  form_type: FormType;
  name?: string | null;
  phone?: string | null;
  data: Record<string, unknown>;
}): Promise<void> {
  await request(TABLE, {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify(row),
  });
}

export async function listSubmissions(formType?: string): Promise<Submission[]> {
  const params = new URLSearchParams({ select: '*', order: 'created_at.desc', limit: '2000' });
  if (formType) params.set('form_type', `eq.${formType}`);
  const res = await request(`${TABLE}?${params}`);
  return (await res.json()) as Submission[];
}

export async function setSubmissionStatus(id: number, status: Submission['status']): Promise<void> {
  await request(`${TABLE}?id=eq.${id}`, {
    method: 'PATCH',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
  });
}

export async function deleteSubmission(id: number): Promise<void> {
  await request(`${TABLE}?id=eq.${id}`, { method: 'DELETE' });
}
