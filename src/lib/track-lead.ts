import { SITE } from '@/config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

interface LeadUserData {
  phone_sha256_e164?: string;
  phone_sha256_digits?: string;
  email_sha256?: string;
  email_sha256_google?: string;
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** "0532 123 45 67", "532…", "+90 532…", "0090532…" → "905321234567"; null if unusable. */
function phoneDigits(raw: string): string | null {
  let d = raw.replace(/\D/g, '');
  const international = raw.trim().startsWith('+') || d.startsWith('00');
  if (d.startsWith('00')) d = d.slice(2);
  if (international && !d.startsWith('90')) return d.length >= 8 && d.length <= 15 ? d : null;
  if (d.startsWith('90') && d.length > 11) d = d.slice(2);
  if (d.startsWith('0')) d = d.slice(1);
  return d.length === 10 ? `90${d}` : null;
}

async function hashUserData(phone?: string, email?: string): Promise<LeadUserData> {
  const out: LeadUserData = {};

  const digits = phone ? phoneDigits(phone) : null;
  if (digits) {
    out.phone_sha256_e164 = await sha256(`+${digits}`);
    out.phone_sha256_digits = await sha256(digits);
  }

  const mail = email?.replace(/\s/g, '').toLowerCase();
  if (mail) {
    const at = mail.lastIndexOf('@');
    const domain = mail.slice(at + 1);
    const isGmail = domain === 'gmail.com' || domain === 'googlemail.com';
    out.email_sha256 = await sha256(mail);
    out.email_sha256_google = await sha256(
      isGmail ? `${mail.slice(0, at).replace(/\./g, '')}@${domain}` : mail
    );
  }
  return out;
}

/**
 * Pushes `generate_lead` to GTM. Call only after the API confirmed the
 * submission, and await it before any redirect. Only hashes reach the
 * dataLayer — never the raw phone, e-mail, name or message.
 * Never throws: tracking must not break a form.
 */
export async function trackLead({ phone, email }: { phone?: string; email?: string }): Promise<void> {
  try {
    // crypto.subtle is missing outside secure contexts; still count the lead.
    const lead_user_data = await hashUserData(phone, email).catch(() => ({}));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ lead_user_data: null }); // clear the previous lead's data
    window.dataLayer.push({ event: 'generate_lead', kurum: SITE.brand, lead_user_data });
  } catch (err) {
    console.error('[trackLead]', err);
  }
}
