import { NextRequest, NextResponse } from 'next/server';
import { isLoggedIn } from '@/lib/panel-auth';
import { listSubmissions } from '@/lib/submissions';
import { FORM_TYPES, formatDate, formatValue, labelFor } from '../labels';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function cell(v: string): string {
  // Neutralise spreadsheet formulas and quote for CSV.
  const safe = /^[=+\-@]/.test(v) ? `'${v}` : v;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  if (!(await isLoggedIn())) return new NextResponse('Yetkisiz', { status: 401 });

  const tur = req.nextUrl.searchParams.get('tur') ?? undefined;
  const filter = tur && tur in FORM_TYPES ? tur : undefined;
  const rows = await listSubmissions(filter);

  const keys: string[] = [];
  for (const r of rows) for (const k of Object.keys(r.data ?? {})) if (!keys.includes(k)) keys.push(k);

  const header = ['Tarih', 'Form', 'Durum', 'Ad Soyad', 'Telefon', ...keys.map(labelFor)];
  const lines = rows.map((r) =>
    [
      formatDate(r.created_at),
      FORM_TYPES[r.form_type] ?? r.form_type,
      r.status === 'arandi' ? 'Arandı' : 'Yeni',
      r.name ?? '',
      r.phone ?? '',
      ...keys.map((k) => formatValue(r.data?.[k])),
    ]
      .map(cell)
      .join(';')
  );

  // BOM + semicolons so Turkish Excel opens it with correct characters/columns.
  const csv = '﻿' + [header.map(cell).join(';'), ...lines].join('\r\n');
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="basvurular-${filter ?? 'tumu'}-${date}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
