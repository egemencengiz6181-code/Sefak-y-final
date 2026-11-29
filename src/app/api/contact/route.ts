import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { insertSubmission, isDbConfigured, type FormType } from '@/lib/submissions';

// Declared here rather than via vercel.json "functions", whose glob has to
// match the compiled output and fails the deploy when it doesn't.
export const maxDuration = 30;
export const runtime = 'nodejs';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT ?? 465),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/** Escape user-supplied text before it is interpolated into the email HTML. */
function esc(value: unknown): string {
  if (value === undefined || value === null || value === '') return '—';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function rows(entries: [string, unknown][]): string {
  return `<table style="width: 100%; border-collapse: collapse;">${entries
    .map(
      ([label, value]) =>
        `<tr><td style="padding: 8px 0; color: #666; width: 160px; vertical-align: top;">${esc(
          label
        )}</td><td style="padding: 8px 0; color: #111;">${esc(value)}</td></tr>`
    )
    .join('')}</table>`;
}

function shell(heading: string, inner: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; color: #111; padding: 32px; border-radius: 16px; border: 1px solid #eee;">
      <h1 style="color: #E21F26; font-size: 22px; margin-bottom: 24px;">${heading}</h1>
      ${inner}
      <hr style="border: none; border-top: 1px solid #eee; margin: 32px 0;" />
      <p style="color: #999; font-size: 12px;">Sefaköy Final LGS Dershanesi — Web Sitesi Formu</p>
    </div>
  `;
}

const isSmtpConfigured = () => !!(process.env.SMTP_USER && process.env.SMTP_PASS);

function str(v: unknown): string | null {
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, 500) : null;
}

/** Normalises every form on the site into one row for the panel. */
function toRow(type: unknown, data: Record<string, unknown>) {
  let form_type: FormType = 'contact';
  if (type === 'scholarship') form_type = 'scholarship';
  else if (type === 'analysis') form_type = 'analysis';
  else if (typeof data.subject === 'string' && data.subject.startsWith('Reklam Formu')) form_type = 'landing';

  const name = form_type === 'scholarship' ? str(data.studentName) : str(data.name);
  const phone = form_type === 'scholarship' ? str(data.parentPhone) : str(data.phone);

  // Cap stored payload size so the endpoint can't be used to dump junk.
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data).slice(0, 30)) {
    clean[k.slice(0, 50)] = Array.isArray(v) ? v.slice(0, 30).map((x) => String(x).slice(0, 200)) : String(v ?? '').slice(0, 3000);
  }
  return { form_type, name, phone, data: clean };
}

export async function POST(req: NextRequest) {
  if (!isDbConfigured() && !isSmtpConfigured()) {
    console.error('[Contact API] Neither Supabase nor SMTP is configured');
    return NextResponse.json({ success: false, code: 'NOT_CONFIGURED' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, code: 'BAD_REQUEST' }, { status: 400 });
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { type, ...data } = body as Record<string, any>;

    let subject = '';
    let html = '';

    if (type === 'scholarship') {
      subject = `🎓 Bursluluk Başvurusu — ${data.studentName || 'İsimsiz'} — ${data.session || ''}`;
      html = shell(
        '🎓 Yeni Bursluluk Sınavı Başvurusu',
        rows([
          ['Sınav Tarihi', data.session],
          ['Öğrenci Ad Soyad', data.studentName],
          ['Öğrencinin Okulu', data.school],
          ['Öğrenci Cep', data.studentPhone],
          ['Öğrencinin Sınıfı', data.grade],
          ['Veli Ad Soyad', data.parentName],
          ['Veli Cep', data.parentPhone],
        ])
      );
    } else if (type === 'analysis') {
      subject = `📋 Yeni Ön Görüşme Talebi — ${data.path === 'existing' ? 'Kayıtlı Öğrenci Velisi' : 'Yeni Kayıt'}`;
      html = shell(
        '📋 Yeni Ön Görüşme Talebi',
        `
          <p style="color: #555; margin-bottom: 24px;"><strong style="color: #111;">Talep tipi:</strong> ${esc(
            data.path === 'existing' ? 'Kayıtlı öğrenci velisi' : 'Yeni kayıt'
          )}</p>
          ${
            data.path === 'existing'
              ? rows([
                  ['Web Sitesi', data.website],
                  ['Ad Soyad', data.name],
                  ['E-posta', data.email],
                  ['Telefon', data.phone],
                ])
              : rows([
                  ['İlgi Alanı / Sınıf', data.sector],
                  ['Detay', data.projectDetail],
                  ['İlgilenilen Programlar', (data.services || []).join(', ')],
                  ['Ad Soyad', data.name],
                  ['E-posta', data.email],
                  ['Telefon', data.phone],
                ])
          }
          <h2 style="color: #E21F26; font-size: 16px; margin-top: 24px;">Talep / Mesaj</h2>
          <p style="background: #faf7f7; padding: 16px; border-radius: 8px; color: #111; border-left: 3px solid #E21F26; white-space: pre-line;">${esc(
            data.request
          )}</p>
        `
      );
    } else {
      // Contact page, LetsWork section and the /form ad-campaign landing page.
      subject = data.subject
        ? `📝 ${data.subject}`
        : `💬 Yeni İletişim Mesajı — ${data.name || 'İsimsiz'}`;
      html = shell(
        data.subject ? `📝 ${esc(data.subject)}` : '💬 Yeni İletişim Mesajı',
        `
          ${rows([
            ['Ad Soyad', data.name],
            ['E-posta', data.email],
            ['Telefon', data.phone],
          ])}
          <h2 style="color: #E21F26; font-size: 16px; margin-top: 24px;">Mesaj</h2>
          <p style="background: #faf7f7; padding: 16px; border-radius: 8px; color: #111; border-left: 3px solid #E21F26; white-space: pre-line;">${esc(
            data.message
          )}</p>
        `
      );
    }

    // Save to the panel database and send the e-mail independently: the
    // submission counts as received if at least one of them works.
    const [db, mail] = await Promise.allSettled([
      isDbConfigured()
        ? insertSubmission(toRow(type, data))
        : Promise.reject(Object.assign(new Error('db off'), { code: 'NO_DB' })),
      isSmtpConfigured()
        ? transporter.sendMail({
            // Many SMTP servers reject a From address that differs from the
            // authenticated account, so send as the SMTP user.
            from: `"Sefaköy Final LGS Dershanesi" <${process.env.SMTP_USER}>`,
            to: process.env.CONTACT_TO ?? 'sefakoy.finalabd@gmail.com',
            subject,
            html,
          })
        : Promise.reject(Object.assign(new Error('smtp off'), { code: 'NO_SMTP' })),
    ]);

    const codeOf = (r: PromiseSettledResult<unknown>) =>
      r.status === 'rejected' ? ((r.reason as { code?: string })?.code ?? 'UNKNOWN') : 'OK';

    // Deliberately not logging `data` — it holds names, phone numbers and
    // e-mail addresses that should not end up in the platform logs.
    console.log('[Contact API]', subject, '| db:', codeOf(db), '| mail:', codeOf(mail));
    if (db.status === 'rejected' && codeOf(db) !== 'NO_DB') console.error('[Contact API] DB error:', db.reason);
    if (mail.status === 'rejected' && codeOf(mail) !== 'NO_SMTP') console.error('[Contact API] Mail error:', mail.reason);

    if (db.status === 'rejected' && mail.status === 'rejected') {
      return NextResponse.json(
        { success: false, code: `db:${codeOf(db)} mail:${codeOf(mail)}` },
        { status: 500 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[Contact API] Error:', err);
    // Only the short nodemailer error code (e.g. EAUTH, ECONNECTION) — never
    // the message, which can contain server details.
    const code = (err as { code?: string })?.code ?? 'UNKNOWN';
    return NextResponse.json({ success: false, code }, { status: 500 });
  }
}
