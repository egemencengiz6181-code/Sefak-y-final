import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const PANEL_COOKIE = 'sf_panel';

/** Cookie value derived from the password, so changing ADMIN_PASSWORD logs everyone out. */
function token(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return createHmac('sha256', pw).update('sefakoy-panel-v1').digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function checkPassword(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  return !!pw && safeEqual(input, pw);
}

export function sessionToken(): string | null {
  return token();
}

export async function isLoggedIn(): Promise<boolean> {
  const expected = token();
  if (!expected) return false;
  const value = (await cookies()).get(PANEL_COOKIE)?.value;
  return !!value && safeEqual(value, expected);
}
