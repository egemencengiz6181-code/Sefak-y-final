'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { PANEL_COOKIE, checkPassword, isLoggedIn, sessionToken } from '@/lib/panel-auth';
import { deleteSubmission, setSubmissionStatus } from '@/lib/submissions';

export async function login(formData: FormData) {
  const password = String(formData.get('password') ?? '');
  const token = sessionToken();
  if (!token || !checkPassword(password)) redirect('/panel?hata=1');

  (await cookies()).set(PANEL_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/panel',
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect('/panel');
}

export async function logout() {
  (await cookies()).delete({ name: PANEL_COOKIE, path: '/panel' });
  redirect('/panel');
}

export async function toggleStatus(formData: FormData) {
  if (!(await isLoggedIn())) redirect('/panel');
  const id = Number(formData.get('id'));
  const next = formData.get('status') === 'arandi' ? 'arandi' : 'yeni';
  if (Number.isInteger(id)) await setSubmissionStatus(id, next);
  revalidatePath('/panel');
}

export async function removeSubmission(formData: FormData) {
  if (!(await isLoggedIn())) redirect('/panel');
  const id = Number(formData.get('id'));
  if (Number.isInteger(id)) await deleteSubmission(id);
  revalidatePath('/panel');
}
