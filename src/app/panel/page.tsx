import Link from 'next/link';
import { isLoggedIn } from '@/lib/panel-auth';
import { isDbConfigured, listSubmissions, type Submission } from '@/lib/submissions';
import { login, logout, removeSubmission, toggleStatus } from './actions';
import { FORM_TYPES, formatDate, formatValue, labelFor } from './labels';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<{ tur?: string; hata?: string }>;

function LoginForm({ error }: { error: boolean }) {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form action={login} className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 space-y-5">
        <h1 className="text-2xl font-bold text-center">Başvuru Paneli</h1>
        <p className="text-sm text-neutral-500 text-center">Sefaköy Final</p>
        <input
          type="password"
          name="password"
          placeholder="Şifre"
          required
          autoFocus
          className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:border-[#E21F26] outline-none"
        />
        {error && <p className="text-sm text-[#E21F26]">Şifre hatalı.</p>}
        <button className="w-full py-3 rounded-xl bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold">
          Giriş Yap
        </button>
      </form>
    </main>
  );
}

function Card({ s }: { s: Submission }) {
  const done = s.status === 'arandi';
  const entries = Object.entries(s.data ?? {}).filter(([, v]) => formatValue(v).trim() !== '');
  return (
    <div className={`bg-white rounded-2xl border p-5 space-y-4 ${done ? 'border-neutral-200 opacity-70' : 'border-[#E21F26]/30 shadow-sm'}`}>
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-900 text-white">
            {FORM_TYPES[s.form_type] ?? s.form_type}
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${done ? 'bg-green-100 text-green-700' : 'bg-red-100 text-[#E21F26]'}`}>
            {done ? 'Arandı' : 'Yeni'}
          </span>
          <span className="text-xs text-neutral-500">{formatDate(s.created_at)}</span>
        </div>
        <div className="flex items-center gap-2">
          <form action={toggleStatus}>
            <input type="hidden" name="id" value={s.id} />
            <input type="hidden" name="status" value={done ? 'yeni' : 'arandi'} />
            <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-neutral-300 hover:bg-neutral-100">
              {done ? 'Yeni olarak işaretle' : 'Arandı olarak işaretle'}
            </button>
          </form>
          <form action={removeSubmission}>
            <input type="hidden" name="id" value={s.id} />
            <button className="text-xs font-semibold px-3 py-1.5 rounded-lg text-neutral-500 hover:text-[#E21F26] hover:bg-red-50">
              Sil
            </button>
          </form>
        </div>
      </div>

      <div>
        <div className="text-lg font-bold">{s.name || '—'}</div>
        {s.phone && (
          <a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`} className="text-[#E21F26] font-semibold">
            {s.phone}
          </a>
        )}
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
        {entries.map(([k, v]) => (
          <div key={k} className={k === 'message' || k === 'request' || k === 'projectDetail' ? 'sm:col-span-2' : ''}>
            <dt className="text-neutral-500">{labelFor(k)}</dt>
            <dd className="font-medium whitespace-pre-line break-words">{formatValue(v)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default async function PanelPage({ searchParams }: { searchParams: SearchParams }) {
  const { tur, hata } = await searchParams;

  if (!process.env.ADMIN_PASSWORD) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-center">
        <p>Panel henüz kurulmadı: Vercel’de <code>ADMIN_PASSWORD</code> tanımlı değil.</p>
      </main>
    );
  }
  if (!(await isLoggedIn())) return <LoginForm error={hata === '1'} />;

  const filter = tur && tur in FORM_TYPES ? tur : undefined;
  let rows: Submission[] = [];
  let loadError = '';
  if (!isDbConfigured()) {
    loadError = 'Veritabanı bağlı değil: Vercel’de SUPABASE_URL ve SUPABASE_SECRET_KEY tanımlı olmalı.';
  } else {
    try {
      rows = await listSubmissions(filter);
    } catch (e) {
      console.error('[Panel] list error:', e);
      loadError = 'Başvurular yüklenemedi. Supabase tablosunun oluşturulduğundan emin olun.';
    }
  }
  const newCount = rows.filter((r) => r.status !== 'arandi').length;

  const tabs: [string | undefined, string][] = [[undefined, 'Tümü'], ...Object.entries(FORM_TYPES)];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Başvuru Paneli</h1>
          <p className="text-sm text-neutral-500">
            {rows.length} başvuru · <span className="text-[#E21F26] font-semibold">{newCount} yeni</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={`/panel/export${filter ? `?tur=${filter}` : ''}`}
            className="text-sm font-semibold px-4 py-2 rounded-xl bg-neutral-900 text-white hover:bg-neutral-700"
          >
            Excel’e indir
          </a>
          <form action={logout}>
            <button className="text-sm font-semibold px-4 py-2 rounded-xl border border-neutral-300 hover:bg-white">Çıkış</button>
          </form>
        </div>
      </header>

      <nav className="flex flex-wrap gap-2">
        {tabs.map(([key, label]) => (
          <Link
            key={label}
            href={key ? `/panel?tur=${key}` : '/panel'}
            className={`text-sm font-semibold px-4 py-2 rounded-full ${filter === key ? 'bg-[#E21F26] text-white' : 'bg-white border border-neutral-200 hover:border-[#E21F26]/50'}`}
          >
            {label}
          </Link>
        ))}
      </nav>

      {loadError ? (
        <p className="bg-red-50 text-[#E21F26] rounded-xl p-4">{loadError}</p>
      ) : rows.length === 0 ? (
        <p className="text-neutral-500 text-center py-20">Henüz başvuru yok.</p>
      ) : (
        <div className="space-y-4">
          {rows.map((s) => (
            <Card key={s.id} s={s} />
          ))}
        </div>
      )}
    </main>
  );
}
