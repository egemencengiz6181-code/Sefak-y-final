'use client';

import { useState } from 'react';
import { CheckCircle2, CalendarDays } from 'lucide-react';
import { cn } from '@/lib/utils';
import { showSuccessPopup } from '@/components/shared/SuccessPopup';
import { trackLead } from '@/lib/track-lead';
import KvkkNotice from '@/components/shared/KvkkNotice';

export const EXAM_SESSIONS = [
  '9 Ocak Cumartesi 11.00',
  '9 Ocak Cumartesi 14.00',
  '10 Ocak Pazar 11.00',
  '10 Ocak Pazar 14.00',
] as const;

export const GRADES = [
  '(Gelecek yıl) 7. Sınıf',
  '(Gelecek yıl) 8. Sınıf',
  '(Gelecek yıl) 11. Sınıf',
  '(Gelecek yıl) 12. Sınıf',
] as const;

interface FormState {
  session: string;
  studentName: string;
  school: string;
  studentPhone: string;
  grade: string;
  parentName: string;
  parentPhone: string;
}

const INITIAL: FormState = {
  session: '',
  studentName: '',
  school: '',
  studentPhone: '',
  grade: '',
  parentName: '',
  parentPhone: '',
};

const inputCls =
  'w-full px-5 py-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#E21F26]/40 focus:border-[#E21F26] outline-none transition-all text-foreground';

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className={cn('block text-sm font-semibold ml-1 mb-2', required ? 'text-[#E21F26]' : 'text-[#E21F26]/60')}>
      {children}
      {required && ' *'}
    </label>
  );
}

function OptionGrid({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <label
            key={opt}
            className={cn(
              'flex items-center gap-3 px-4 py-3.5 rounded-2xl border cursor-pointer transition-all text-sm font-medium',
              active
                ? 'border-[#E21F26] bg-[#E21F26]/10 text-foreground'
                : 'border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-foreground/70 hover:border-[#E21F26]/40'
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={active}
              onChange={() => onChange(opt)}
              required
              className="accent-[#E21F26] w-4 h-4 shrink-0"
            />
            {opt}
          </label>
        );
      })}
    </div>
  );
}

export default function ScholarshipForm({ className }: { className?: string }) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const set = (key: keyof FormState, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const isValid =
    form.session &&
    form.studentName.trim() &&
    form.school.trim() &&
    form.grade &&
    form.parentName.trim() &&
    form.parentPhone.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'scholarship', ...form }),
      });
      if (!res.ok) throw new Error('request failed');
      await trackLead({ phone: form.parentPhone });
      setSuccess(true);
      showSuccessPopup();
      setForm(INITIAL);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        className={cn(
          'p-10 rounded-[32px] bg-white dark:bg-neutral-950 border border-black/10 dark:border-white/10 shadow-xl text-center space-y-5',
          className
        )}
      >
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto" />
        <h3 className="text-3xl font-bold text-foreground">Başvurunuz Alındı!</h3>
        <p className="text-foreground/60 max-w-md mx-auto">
          Bursluluk sınavı başvurunuz için teşekkür ederiz. En kısa sürede veli cep telefonundan sizinle iletişime
          geçeceğiz.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="text-sm font-semibold text-[#E21F26] hover:underline"
        >
          Yeni başvuru yap
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'p-6 sm:p-8 md:p-10 rounded-[32px] bg-white dark:bg-neutral-950 border border-black/10 dark:border-white/10 space-y-6 shadow-xl text-left',
        className
      )}
    >
      <div>
        <Label required>
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="w-4 h-4" /> Sınav Tarihi ve Saati
          </span>
        </Label>
        <OptionGrid name="session" options={EXAM_SESSIONS} value={form.session} onChange={(v) => set('session', v)} />
      </div>

      <div>
        <Label required>Öğrenci Ad Soyad</Label>
        <input
          type="text"
          required
          autoComplete="off"
          value={form.studentName}
          onChange={(e) => set('studentName', e.target.value)}
          className={inputCls}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <Label required>Öğrencinin Okulu</Label>
          <input
            type="text"
            required
            value={form.school}
            onChange={(e) => set('school', e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <Label>Öğrenci Cep</Label>
          <input
            type="tel"
            inputMode="tel"
            placeholder="05XX XXX XX XX"
            value={form.studentPhone}
            onChange={(e) => set('studentPhone', e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <Label required>Öğrencinin Sınıfı</Label>
        <OptionGrid name="grade" options={GRADES} value={form.grade} onChange={(v) => set('grade', v)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <Label required>Veli Ad Soyad</Label>
          <input
            type="text"
            required
            value={form.parentName}
            onChange={(e) => set('parentName', e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <Label required>Veli Cep</Label>
          <input
            type="tel"
            inputMode="tel"
            required
            placeholder="05XX XXX XX XX"
            value={form.parentPhone}
            onChange={(e) => set('parentPhone', e.target.value)}
            className={inputCls}
          />
        </div>
      </div>

      <p className="text-xs text-foreground/70 ml-1">(*) zorunlu alanlar</p>
      <KvkkNotice className="ml-1" />

      {error && (
        <p className="text-sm text-[#E21F26] ml-1">Bir hata oluştu. Lütfen tekrar deneyin.</p>
      )}

      <button
        type="submit"
        disabled={!isValid || loading}
        className="w-full py-5 bg-[#E21F26] hover:bg-[#BE1821] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-all shadow-[0_0_20px_rgba(226,31,38,0.3)] hover:shadow-[0_0_30px_rgba(226,31,38,0.5)] disabled:shadow-none"
      >
        {loading ? 'Gönderiliyor...' : 'Başvuruyu Gönder'}
      </button>
    </form>
  );
}
