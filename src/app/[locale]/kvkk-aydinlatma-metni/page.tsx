import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { SITE, DEFAULT_OG_IMAGE } from '@/config/site';

const TITLE = 'KVKK Aydınlatma Metni | Sefaköy Final Özel Öğretim Kursu';
const DESCRIPTION =
  '6698 sayılı KVKK kapsamında Sefaköy Final Özel Öğretim Kursu kişisel veri işleme amaçları, hukuki sebepleri, aktarım ve ilgili kişi hakları.';
const UPDATED = '2026-12-05';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const url = `${SITE.origin}/${locale}/kvkk-aydinlatma-metni`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url, languages: { tr: `${SITE.origin}/tr/kvkk-aydinlatma-metni` } },
    openGraph: { title: TITLE, description: DESCRIPTION, url, locale: 'tr_TR', images: [DEFAULT_OG_IMAGE] },
    twitter: { title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
  };
}

const HTML = `
<p>Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun ("<strong>KVKK</strong>") 10. maddesi ile Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu sıfatıyla <strong>${SITE.legalName}</strong> ("<strong>Kurum</strong>") tarafından hazırlanmıştır. Kurum, ${SITE.parentOrg} bünyesinde faaliyet göstermektedir.</p>

<h2>1. İşlenen Kişisel Veriler</h2>
<p>Web sitemiz (<a href="${SITE.origin}">${SITE.origin.replace('https://', '')}</a>), telefon, e-posta ve yüz yüze görüşmeler aracılığıyla aşağıdaki kişisel veriler işlenebilmektedir:</p>
<ul>
<li><strong>Kimlik bilgileri:</strong> Öğrenci ve veli adı soyadı.</li>
<li><strong>İletişim bilgileri:</strong> Telefon numarası, e-posta adresi, adres bilgisi.</li>
<li><strong>Eğitim bilgileri:</strong> Öğrencinin sınıfı, okulu, ilgilendiği program, sınav tercihleri ve bursluluk sınavı tarihi.</li>
<li><strong>Talep bilgileri:</strong> İletişim ve başvuru formlarına yazdığınız mesaj ve notlar.</li>
<li><strong>İşlem güvenliği bilgileri:</strong> IP adresi, tarayıcı bilgisi, erişim tarih ve saati gibi teknik kayıtlar.</li>
</ul>
<p>18 yaşından küçük öğrencilere ait kişisel veriler, veli veya yasal temsilci tarafından ya da onların bilgisi dahilinde paylaşılmalıdır.</p>

<h2>2. Kişisel Verilerin İşlenme Amaçları</h2>
<ul>
<li>Bilgi, ön görüşme, kayıt ve bursluluk sınavı taleplerinizin alınması, değerlendirilmesi ve size dönüş yapılması,</li>
<li>Eğitim ve öğretim hizmetlerinin planlanması ve yürütülmesi,</li>
<li>Öğrenci ve veli ile iletişim faaliyetlerinin yürütülmesi,</li>
<li>Özel öğretim kurumlarına ilişkin mevzuattan doğan yükümlülüklerin yerine getirilmesi,</li>
<li>Web sitesinin güvenliğinin sağlanması ve kötüye kullanımın önlenmesi,</li>
<li>Açık rızanızın bulunması halinde eğitim programları, kampanyalar ve etkinlikler hakkında bilgilendirme yapılması.</li>
</ul>

<h2>3. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi</h2>
<p>Kişisel verileriniz; web sitemizdeki iletişim, bilgi alma, ön görüşme ve bursluluk başvuru formları, telefon, e-posta ve yüz yüze görüşmeler aracılığıyla, kısmen veya tamamen otomatik yollarla toplanmaktadır. Bu veriler KVKK'nın 5. maddesinde belirtilen;</p>
<ul>
<li>Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (md. 5/2-c),</li>
<li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi (md. 5/2-ç),</li>
<li>İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati (md. 5/2-f),</li>
<li>Gerekli hallerde açık rızanız (md. 5/1)</li>
</ul>
<p>hukuki sebeplerine dayanılarak işlenmektedir.</p>

<h2>4. Kişisel Verilerin Aktarılması</h2>
<p>Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak;</p>
<ul>
<li>Bağlı bulunduğumuz ${SITE.parentOrg} ile,</li>
<li>Yetkili kamu kurum ve kuruluşları (Milli Eğitim Bakanlığı ve bağlı birimleri dahil) ile mevzuatın gerektirdiği ölçüde,</li>
<li>Web sitesi barındırma, veri tabanı ve e-posta hizmeti aldığımız iş ortakları ve hizmet sağlayıcılarla</li>
</ul>
<p>paylaşılabilir. Web sitemizin barındırma ve form altyapısı yurt dışında sunucuları bulunan hizmet sağlayıcılar üzerinden çalıştığından, form aracılığıyla ilettiğiniz veriler KVKK'nın 9. maddesinde öngörülen uygun güvenceler (standart sözleşme vb.) çerçevesinde veya açık rızanıza dayanılarak yurt dışına aktarılabilir.</p>

<h2>5. Saklama Süresi</h2>
<p>Kişisel verileriniz, işlenme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı süreleri boyunca saklanır; bu sürelerin sona ermesiyle silinir, yok edilir veya anonim hale getirilir. Kayıtla sonuçlanmayan bilgi ve başvuru talepleri, en geç 2 yıl içinde silinir.</p>

<h2>6. İlgili Kişi Olarak Haklarınız (KVKK md. 11)</h2>
<p>Kurumumuza başvurarak;</p>
<ul>
<li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
<li>İşlenmişse buna ilişkin bilgi talep etme,</li>
<li>İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
<li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
<li>Eksik veya yanlış işlenmiş olması halinde düzeltilmesini isteme,</li>
<li>KVKK'nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
<li>Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
<li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
<li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
</ul>
<p>haklarına sahipsiniz.</p>

<h2>7. Başvuru Yöntemi</h2>
<p>Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak; kimliğinizi tespit edici bilgilerle birlikte yazılı olarak <strong>${SITE.address}</strong> adresine iletebilir veya <a href="mailto:${SITE.email}">${SITE.email}</a> adresine e-posta gönderebilirsiniz. Başvurularınız, talebin niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi halinde Kişisel Verileri Koruma Kurulu tarafından belirlenen tarifedeki ücret alınabilir.</p>

<p>Web sitesi kullanımına ilişkin ayrıntılar için <a href="/tr/gizlilik-politikasi">Gizlilik Politikası</a> sayfamızı inceleyebilirsiniz.</p>
`;

export default function KvkkPage() {
  return <LegalPage eyebrow="Yasal Bilgilendirme" title="KVKK Aydınlatma Metni" updated={UPDATED} html={HTML} />;
}
