'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { CheckCircle2, X } from 'lucide-react';

const EVENT = 'form-success';

/** Herhangi bir formdan çağır: ekranda "Başvurunuz alınmıştır" pop-up'ı açılır. */
export function showSuccessPopup() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(EVENT));
}

const TEXT = {
  tr: {
    title: 'Başvurunuz alınmıştır!',
    message: 'Teşekkür ederiz. Ekibimiz en kısa sürede sizinle iletişime geçecektir.',
    ok: 'Tamam',
  },
  en: {
    title: 'Your application has been received!',
    message: 'Thank you. Our team will contact you as soon as possible.',
    ok: 'OK',
  },
};

export default function SuccessPopup() {
  const locale = useLocale();
  const t = locale === 'en' ? TEXT.en : TEXT.tr;
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onSuccess = () => setOpen(true);
    window.addEventListener(EVENT, onSuccess);
    return () => window.removeEventListener(EVENT, onSuccess);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const timer = setTimeout(close, 6000);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(timer);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-[300] bg-black/60 modal-fade" onClick={close} />
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="success-popup-title"
        className="fixed inset-0 z-[301] flex items-center justify-center px-4 pointer-events-none modal-pop"
      >
        <div className="pointer-events-auto relative w-full max-w-sm bg-white dark:bg-[#0f0f13] rounded-[32px] border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden text-center">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#E21F26] via-[#E65F5F] to-[#2E3192]" />
          <button
            onClick={close}
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-slate-500 dark:text-white/50"
            aria-label={locale === 'en' ? 'Close' : 'Kapat'}
          >
            <X className="w-4 h-4" />
          </button>
          <div className="px-8 pt-10 pb-8 space-y-4">
            <div className="success-pop mx-auto w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <h3 id="success-popup-title" className="text-2xl font-bold text-slate-900 dark:text-white">
              {t.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-white/50">{t.message}</p>
            <button
              onClick={close}
              autoFocus
              className="w-full mt-2 py-3.5 rounded-2xl bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold transition-colors shadow-[0_0_20px_rgba(226,31,38,0.3)]"
            >
              {t.ok}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
