// Single source of truth for the institution's legal / contact facts.
// Facts below match the institution's official page on the ABD Eğitim
// Kurumları group site (abdegitimkurumlari.com/kurumlarimiz/sefakoy-final).

export const SITE = {
  origin: 'https://www.sefakoyfinal.com',
  brand: 'Sefaköy Final',
  /** Yasal unvan */
  legalName: 'Sefaköy Final Özel Öğretim Kursu',
  /** Bağlı olduğu eğitim grubu */
  parentOrg: 'ABD Eğitim Kurumları',
  parentUrl: 'https://www.abdegitimkurumlari.com',
  /** Kurumun ABD Eğitim Kurumları sitesindeki resmi sayfası */
  parentProfileUrl: 'https://www.abdegitimkurumlari.com/kurumlarimiz/sefakoy-final',
  /** ABD Eğitim Kurumları alan adlı kurumsal e-posta */
  email: 'info@abdegitimkurumlari.com',
  /** Kursun doğrudan e-posta adresi (form bildirimleri buraya gelir) */
  emailAlt: 'sefakoy.finalabd@gmail.com',
  phone: '0 212 601 15 00',
  phoneHref: 'tel:+902126011500',
  phoneE164: '+902126011500',
  mobile: '0 549 388 08 84',
  mobileHref: 'tel:+905493880884',
  address: 'Kartaltepe Mahallesi Halkalı Caddesi 2. Orkide Sokak, No: 2, Küçükçekmece/İstanbul',
  streetAddress: 'Kartaltepe Mahallesi Halkalı Caddesi 2. Orkide Sokak No: 2',
  geo: { lat: 41.0043554, lng: 28.7982502 },
  instagram: [
    'https://www.instagram.com/sefakoy_final',
    'https://www.instagram.com/sefakoyfinallgs',
  ],
} as const;

/** Google Tag Manager container */
export const GTM_ID = 'GTM-KSCWDFL3';

/** Default social-share image (1200×630), used when a page has no own image. */
export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Sefaköy Final Özel Öğretim Kursu — Küçükçekmece, İstanbul',
};
