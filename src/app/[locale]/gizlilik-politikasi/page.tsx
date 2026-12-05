import type { Metadata } from 'next';
import LegalPage from '@/components/shared/LegalPage';
import { SITE, DEFAULT_OG_IMAGE } from '@/config/site';

const TITLE = 'Gizlilik Politikası | Sefaköy Final Özel Öğretim Kursu';
const DESCRIPTION =
  'Sefaköy Final Özel Öğretim Kursu web sitesi gizlilik politikası: toplanan bilgiler, çerezler, üçüncü taraf hizmetler, güvenlik ve iletişim.';
const UPDATED = '2026-12-05';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const url = `${SITE.origin}/${locale}/gizlilik-politikasi`;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url, languages: { tr: `${SITE.origin}/tr/gizlilik-politikasi` } },
    openGraph: { title: TITLE, description: DESCRIPTION, url, locale: 'tr_TR', images: [DEFAULT_OG_IMAGE] },
    twitter: { title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
  };
}

const HTML = `
<p>Bu Gizlilik Politikası, <strong>${SITE.legalName}</strong> ("<strong>Kurum</strong>", "<strong>biz</strong>") tarafından işletilen <a href="${SITE.origin}">${SITE.origin.replace('https://', '')}</a> web sitesini ziyaret ettiğinizde ve sitedeki formları kullandığınızda bilgilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar. Kurum, ${SITE.parentOrg} bünyesinde faaliyet gösteren bir özel öğretim kursudur.</p>

<h2>1. Topladığımız Bilgiler</h2>
<h3>a) Sizin sağladığınız bilgiler</h3>
<p>İletişim, bilgi alma, ücretsiz ön görüşme ve bursluluk sınavı başvuru formlarını doldurduğunuzda; ad soyad, telefon numarası, e-posta adresi, öğrencinin sınıfı ve okulu, ilgilenilen program ve mesajınız gibi bilgileri bize iletirsiniz. Bu bilgileri yalnızca talebinize dönüş yapmak ve eğitim hizmetlerimiz hakkında bilgi vermek için kullanırız.</p>
<h3>b) Otomatik olarak toplanan bilgiler</h3>
<p>Siteyi ziyaret ettiğinizde, sunucularımız ve barındırma hizmet sağlayıcımız; IP adresi, tarayıcı türü, cihaz bilgisi, ziyaret edilen sayfalar ve erişim zamanı gibi teknik bilgileri güvenlik ve performans amacıyla kaydedebilir.</p>

<h2>2. Bilgileri Kullanma Amaçlarımız</h2>
<ul>
<li>Bilgi, kayıt ve başvuru taleplerinize yanıt vermek,</li>
<li>Bursluluk sınavı başvurularını almak ve sınav organizasyonunu yürütmek,</li>
<li>Eğitim programlarımızı tanıtmak ve hizmet kalitemizi geliştirmek,</li>
<li>Web sitesinin güvenliğini sağlamak, kötüye kullanımı ve spam başvuruları önlemek,</li>
<li>Yasal yükümlülüklerimizi yerine getirmek.</li>
</ul>
<p>Kişisel bilgileriniz <strong>satılmaz ve kiralanmaz</strong>; pazarlama amacıyla üçüncü kişilerle paylaşılmaz.</p>

<h2>3. Çerezler (Cookies) ve Benzeri Teknolojiler</h2>
<p>Sitemiz, temel işlevlerin çalışması için zorunlu teknolojiler kullanır. Örneğin açık/koyu tema tercihiniz tarayıcınızın yerel depolama alanında saklanır. Sitemizde reklam veya ölçümleme amaçlı üçüncü taraf hizmetler (örneğin Google Ads, Google Analytics) kullanılması halinde bu hizmetler kendi çerezlerini yerleştirebilir ve sitemizi ziyaretinize ilişkin bilgileri kendi gizlilik politikalarına uygun olarak işleyebilir. Google'ın verileri nasıl kullandığı hakkında bilgi için <a href="https://policies.google.com/technologies/partner-sites?hl=tr" target="_blank" rel="noopener">Google İş Ortağı Siteleri politikasını</a> inceleyebilirsiniz.</p>
<p>Çerezleri tarayıcı ayarlarınızdan dilediğiniz zaman silebilir veya engelleyebilirsiniz. Kişiselleştirilmiş Google reklamlarını <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google Reklam Ayarları</a> sayfasından kapatabilirsiniz.</p>

<h2>4. Üçüncü Taraf Hizmet Sağlayıcılar</h2>
<p>Web sitemizin çalışması için barındırma, veri tabanı ve e-posta gönderimi gibi hizmetleri güvenilir hizmet sağlayıcılardan alıyoruz. Bu sağlayıcılar, bilgilerinize yalnızca hizmeti sunmak için gerekli olduğu ölçüde ve gizlilik yükümlülüğü altında erişebilir. Sitemizde yer alan Google Haritalar, Instagram gibi harici bağlantılar kendi gizlilik politikalarına tabidir.</p>

<h2>5. Bilgi Güvenliği</h2>
<p>Bilgileriniz şifreli bağlantı (HTTPS) üzerinden iletilir. Form başvurularına yalnızca yetkili Kurum personeli parola korumalı bir panel üzerinden erişebilir. Yetkisiz erişim, kayıp ve kötüye kullanıma karşı makul teknik ve idari tedbirleri alıyoruz.</p>

<h2>6. Saklama Süresi</h2>
<p>Form bilgileri, talebinizin sonuçlandırılması için gerekli süre boyunca saklanır. Kayıtla sonuçlanmayan başvurular en geç 2 yıl içinde silinir. Kayıt olan öğrencilere ait bilgiler ise ilgili mevzuatta öngörülen süreler boyunca muhafaza edilir.</p>

<h2>7. Çocukların Gizliliği</h2>
<p>Hizmetlerimiz öğrencilere yönelik olsa da formların veli veya yasal temsilci tarafından ya da onların bilgisi dahilinde doldurulmasını rica ederiz. 18 yaşından küçük bir öğrenciye ait bilginin velisinin bilgisi dışında iletildiğini düşünüyorsanız bizimle iletişime geçin; ilgili kaydı sileriz.</p>

<h2>8. Haklarınız</h2>
<p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki haklarınız ve başvuru yöntemi <a href="/tr/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</a>'nde ayrıntılı olarak açıklanmıştır.</p>

<h2>9. Değişiklikler</h2>
<p>Bu politikayı gerektiğinde güncelleyebiliriz. Güncel metin her zaman bu sayfada, son güncelleme tarihiyle birlikte yayımlanır.</p>

<h2>10. İletişim</h2>
<p>Gizlilik politikamızla ilgili sorularınız için <a href="mailto:${SITE.email}">${SITE.email}</a> adresine e-posta gönderebilir, <a href="${SITE.phoneHref}">${SITE.phone}</a> numaralı telefondan bize ulaşabilir veya <strong>${SITE.address}</strong> adresini ziyaret edebilirsiniz.</p>
`;

export default function PrivacyPage() {
  return <LegalPage eyebrow="Yasal Bilgilendirme" title="Gizlilik Politikası" updated={UPDATED} html={HTML} />;
}
