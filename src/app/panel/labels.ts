export const FORM_TYPES = {
  scholarship: 'Bursluluk',
  analysis: 'Ön Görüşme',
  contact: 'İletişim',
  landing: 'Reklam Formu',
} as const;

/** Turkish labels for the raw form field names stored in `data`. */
export const FIELD_LABELS: Record<string, string> = {
  session: 'Sınav Tarihi',
  studentName: 'Öğrenci Ad Soyad',
  school: 'Öğrencinin Okulu',
  studentPhone: 'Öğrenci Cep',
  grade: 'Sınıf',
  parentName: 'Veli Ad Soyad',
  parentPhone: 'Veli Cep',
  name: 'Ad Soyad',
  email: 'E-posta',
  phone: 'Telefon',
  subject: 'Konu',
  message: 'Mesaj',
  path: 'Talep Tipi',
  website: 'Web Sitesi',
  sector: 'İlgi Alanı / Sınıf',
  projectDetail: 'Detay',
  services: 'Programlar',
  request: 'Talep',
};

export function labelFor(key: string): string {
  return FIELD_LABELS[key] ?? key;
}

export function formatValue(v: unknown): string {
  if (Array.isArray(v)) return v.join(', ');
  if (v === null || v === undefined) return '';
  return String(v);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('tr-TR', {
    timeZone: 'Europe/Istanbul',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
