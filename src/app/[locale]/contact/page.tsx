'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Mail, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import Reveal from '@/components/shared/Reveal';
import { showSuccessPopup } from '@/components/shared/SuccessPopup';
import { trackLead } from '@/lib/track-lead';

import LocationMap from '@/components/shared/LocationMap';
import KvkkNotice from '@/components/shared/KvkkNotice';
import { SITE } from '@/config/site';
const LetsWorkSection = dynamic(() => import('@/components/ui/lets-work-section'), { ssr: false, loading: () => <div className="h-64" /> });

const INITIAL = { name: '', email: '', subject: '', message: '' };

export default function ContactPage() {
  const t = useTranslations('Contact');
  const [form, setForm] = useState(INITIAL);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (key: keyof typeof INITIAL, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('request failed');
      await trackLead({ email: form.email });
      setForm(INITIAL);
      setStatus('sent');
      showSuccessPopup();
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-5 py-4 rounded-2xl bg-black/[0.03] dark:bg-white/5 border border-black/10 dark:border-white/10 focus:border-[#E21F26] focus:bg-white dark:focus:bg-white/10 outline-none transition-colors text-sm';

  return (
    <div className="min-h-screen pt-40 pb-24 relative overflow-hidden bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <Reveal
            as="h1"
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-slate-900 dark:text-white leading-tight"
          >
            {t('title')}
          </Reveal>
          <Reveal
            as="p"
            delay={100}
            className="text-xl text-foreground/60 max-w-2xl mx-auto font-light"
          >
            {t('subtitle')}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal direction="left" delay={200}>
            <div className="space-y-4">
              <div className="flex gap-5 items-start group p-6 rounded-[28px] bg-white dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/10">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#E21F26]/10 flex items-center justify-center transition-colors group-hover:bg-[#E21F26]/20">
                  <MapPin className="w-6 h-6 text-[#E21F26]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t('info.address')}</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">
                    Kartaltepe Mahallesi Halkalı Caddesi 2. Orkide Sokak, No: 2, Küçükçekmece/İstanbul
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start group p-6 rounded-[28px] bg-white dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/10">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#E21F26]/10 flex items-center justify-center transition-colors group-hover:bg-[#E21F26]/20">
                  <Phone className="w-6 h-6 text-[#E21F26]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t('info.phone')}</h3>
                  <div className="space-y-2">
                    <a href="tel:+902126011500" className="block text-foreground/60 font-light hover:text-[#E21F26] transition-colors">
                      0 212 601 15 00
                    </a>
                    <a href="tel:+905493880884" className="block text-foreground/60 font-light hover:text-[#E21F26] transition-colors">
                      0 549 388 08 84
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex gap-5 items-start group p-6 rounded-[28px] bg-white dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/10">
                <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#E21F26]/10 flex items-center justify-center transition-colors group-hover:bg-[#E21F26]/20">
                  <Mail className="w-6 h-6 text-[#E21F26]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{t('info.email')}</h3>
                  <div className="space-y-2">
                    <a href={`mailto:${SITE.email}`} className="text-foreground/60 font-light leading-relaxed hover:text-[#E21F26] transition-colors block break-all">
                      {SITE.email}
                    </a>
                    <a href={`mailto:${SITE.emailAlt}`} className="text-foreground/60 font-light leading-relaxed hover:text-[#E21F26] transition-colors block break-all">
                      {SITE.emailAlt}
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-[28px] bg-white dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/10">
                <h3 className="text-lg font-semibold mb-3">Yasal Bilgiler</h3>
                <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 text-sm">
                  <dt className="text-foreground/50">Yasal unvan</dt>
                  <dd className="text-foreground/80 font-medium">{SITE.legalName}</dd>
                  <dt className="text-foreground/50">Kurum grubu</dt>
                  <dd>
                    <a href={SITE.parentProfileUrl} target="_blank" rel="noopener" className="text-foreground/80 underline underline-offset-2 hover:text-[#E21F26]">{SITE.parentOrg}</a>
                  </dd>
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal
            direction="right"
            delay={200}
            className="p-6 sm:p-10 rounded-[32px] bg-white dark:bg-white/[0.03] border border-black/[0.07] dark:border-white/10 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.25)] relative"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-sm font-medium text-foreground/60 ml-1">{t('form.name')}</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-sm font-medium text-foreground/60 ml-1">{t('form.email')}</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-sm font-medium text-foreground/60 ml-1">{t('form.subject')}</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => set('subject', e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-medium text-foreground/60 ml-1">{t('form.message')}</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <KvkkNotice />

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-5 bg-[#E21F26] hover:bg-[#BE1821] disabled:opacity-60 text-white font-medium rounded-2xl transition-all shadow-[0_0_20px_rgba(226,31,38,0.3)] hover:shadow-[0_0_30px_rgba(226,31,38,0.5)] flex items-center justify-center gap-2 group"
              >
                {status === 'sending' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : status === 'sent' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : null}
                {status === 'sent' ? 'Mesajınız Alındı' : t('form.send')}
                {status === 'idle' && <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
              </button>

              {status === 'error' && (
                <p role="alert" className="text-sm text-[#E21F26] text-center">
                  Mesaj gönderilemedi. Lütfen tekrar deneyin veya bizi arayın.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>

      {/* Harita ve CTA */}
      <LocationMap />
      <LetsWorkSection />
    </div>
  );
}
