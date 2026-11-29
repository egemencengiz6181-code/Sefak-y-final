import { MapPin, Navigation, Phone } from 'lucide-react';

const ADDRESS = 'Kartaltepe Mahallesi Halkalı Caddesi 2. Orkide Sokak, No: 2, Küçükçekmece/İstanbul';
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

export default function LocationMap() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24" aria-labelledby="location-heading">
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-5">
        <div className="rounded-[32px] bg-[#0b0b14] relative overflow-hidden p-8 md:p-10 flex flex-col justify-between">
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#E21F26]/40 via-transparent to-[#2E3192]/50" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-4">Konum</p>
            <h2 id="location-heading" className="text-3xl font-bold tracking-tight text-white mb-6">Bizi ziyaret edin</h2>
            <p className="flex gap-3 text-white/80 leading-relaxed">
              <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#ff6b70]" />
              {ADDRESS}
            </p>
            <a href="tel:+902126011500" className="mt-4 flex gap-3 text-white/80 hover:text-white transition-colors">
              <Phone className="w-5 h-5 shrink-0 text-[#ff6b70]" />
              0 212 601 15 00
            </a>
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-10 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 font-semibold hover:bg-white/90 transition-colors"
          >
            <Navigation className="w-4 h-4" />
            Yol tarifi al
          </a>
        </div>

        <div className="rounded-[32px] overflow-hidden border border-black/[0.07] dark:border-white/10 h-[360px] lg:h-[440px] bg-black/[0.03]">
          <iframe
            src="https://maps.google.com/maps?q=Kartaltepe+Mahallesi+Halkal%C4%B1+Caddesi+2.+Orkide+Sokak%2C+No%3A+2%2C+K%C3%BC%C3%A7%C3%BCk%C3%A7ekmece%2F%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sefaköy Final LGS Dershanesi konumu"
          />
        </div>
      </div>
    </section>
  );
}
