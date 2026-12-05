import { Link } from '@/navigation';
import { cn } from '@/lib/utils';

/** Form altı KVKK bilgilendirmesi — tüm başvuru formlarında kullanılır. */
export default function KvkkNotice({ className }: { className?: string }) {
  return (
    <p className={cn('text-xs leading-relaxed text-foreground/60', className)}>
      Formu göndererek kişisel verilerinizin{' '}
      <Link href="/kvkk-aydinlatma-metni" target="_blank" className="underline underline-offset-2 hover:text-[#E21F26]">
        KVKK Aydınlatma Metni
      </Link>{' '}
      ve{' '}
      <Link href="/gizlilik-politikasi" target="_blank" className="underline underline-offset-2 hover:text-[#E21F26]">
        Gizlilik Politikası
      </Link>{' '}
      kapsamında, talebinize dönüş yapılması amacıyla işlenmesini kabul etmiş olursunuz.
    </p>
  );
}
