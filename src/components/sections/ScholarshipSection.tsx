import ScholarshipForm from './ScholarshipForm';

/** Home-page block for the scholarship exam application form. */
export default function ScholarshipSection() {
  return (
    <section id="bursluluk" className="py-24 px-6 relative scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-4 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">Bursluluk Sınavı</h2>
          <p className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight text-slate-900 dark:text-white">
            Bursluluk Başvuru Formu
          </p>
          <p className="text-foreground/50 max-w-xl mx-auto">
            16 – 17 Ocak tarihlerinde yapılacak bursluluk sınavımız için yerinizi şimdi ayırtın.
          </p>
        </div>
        <ScholarshipForm />
      </div>
    </section>
  );
}
