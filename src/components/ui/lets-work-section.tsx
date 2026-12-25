'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MessageCircle, Mail, Send, Loader2, CheckCircle2, ChevronDown } from 'lucide-react';
import { showSuccessPopup } from '@/components/shared/SuccessPopup';
import { trackLead } from '@/lib/track-lead';
import KvkkNotice from '@/components/shared/KvkkNotice';
import { SITE } from '@/config/site';

export default function LetsWorkSection() {
  const t = useTranslations('LetsWork');
  const ct = useTranslations('Contact');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const set = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact', ...form }),
      });
      if (res.ok) await trackLead({ phone: form.phone, email: form.email });
      setSent(true);
      showSuccessPopup();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#E21F26]/40 focus:border-[#E21F26] rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/25 outline-none transition-all";

  return (
    <section className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          {/* CTA panel — always dark so it reads as the page's closing moment */}
          <div className="relative w-full overflow-hidden rounded-[40px] bg-[#0b0b14] px-6 py-20 md:py-28 mb-10">
            <Image
              src="/okul/okul.jpeg"
              alt="Sefaköy Final LGS Dershanesi sınıfı"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover opacity-25"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/40 via-[#0b0b14]/80 to-[#2E3192]/60" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/10 mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">
                  {t('available')}
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-[1.05] mb-6 text-white">
                {t('title')}
              </h2>

              <p className="text-lg md:text-2xl text-white/60 font-light mb-12 max-w-2xl">
                {t('subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center">
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="group inline-flex items-center gap-3 px-9 py-4 rounded-full bg-[#E21F26] hover:bg-[#BE1821] text-white font-semibold transition-all hover:scale-105 active:scale-95 shadow-[0_10px_40px_-10px_rgba(226,31,38,0.8)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{t('cta')}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showForm ? 'rotate-180' : ''}`} />
                </button>

                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group min-w-0"
                >
                  <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-all shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <span className="text-sm sm:text-base truncate">{SITE.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Inline contact form — CSS transition */}
          <div className={`form-reveal w-full max-w-xl${showForm ? ' open' : ''}`}>
                <div className="bg-white dark:bg-[#0a0514] border border-[#E21F26]/20 rounded-3xl p-8 shadow-[0_0_60px_rgba(226,31,38,0.15)] text-left">
                  {sent ? (
                    <div className="flex flex-col items-center py-8 gap-4 text-center">
                      <div className="w-16 h-16 rounded-full bg-[#E21F26]/20 border border-[#E21F26]/30 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-[#E21F26]" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{ct('form.success_title')}</h3>
                      <p className="text-sm text-slate-500 dark:text-white/40">{ct('form.success_text')}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input required className={inputCls} placeholder={ct('form.name_placeholder')} value={form.name} onChange={e => set('name', e.target.value)} />
                        <input required type="email" className={inputCls} placeholder={ct('form.email_placeholder')} value={form.email} onChange={e => set('email', e.target.value)} />
                      </div>
                      <input type="tel" className={inputCls} placeholder={ct('form.phone_placeholder')} value={form.phone} onChange={e => set('phone', e.target.value)} />
                      <textarea rows={4} className={`${inputCls} resize-none`} placeholder={ct('form.message_placeholder')} value={form.message} onChange={e => set('message', e.target.value)} />
                      <KvkkNotice />
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E21F26] hover:bg-[#BE1821] disabled:opacity-40 text-white font-semibold text-sm transition-all hover:scale-[1.02] active:scale-95"
                      >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                        {loading ? ct('form.sending') : ct('form.send')}
                      </button>
                    </form>
                  )}
                </div>
              </div>
        </div>
      </div>

    </section>
  );
}

