// Blog posts. Body is trusted, hand-written HTML rendered inside .blog-content.
// Internal links use absolute /tr/... paths.

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** <title> tag — keep under ~60 characters */
  metaTitle: string;
  /** meta description — keep under ~155 characters */
  description: string;
  excerpt: string;
  keywords: string[];
  category: string;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  html: string;
  faq: BlogFaq[];
  related: { label: string; href: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'sefakoy-lgs-kursu-secerken-dikkat-edilmesi-gerekenler',
    title: 'Sefaköy LGS Kursu Seçerken Dikkat Edilmesi Gereken 8 Kriter',
    metaTitle: 'Sefaköy LGS Kursu Seçimi: 8 Kriter | Sefaköy Final',
    description:
      "Sefaköy ve Küçükçekmece'de LGS kursu ararken nelere bakmalı? Sınıf mevcudu, deneme sistemi, rehberlik ve etüt imkânlarıyla doğru LGS dershanesini seçin.",
    excerpt:
      "Çocuğunuz için Sefaköy'de LGS kursu ararken sınıf mevcudundan deneme sistemine, rehberlikten kütüphane imkânına kadar karar vermeden önce kontrol etmeniz gereken 8 kriter.",
    keywords: ['Sefaköy LGS kursu', 'Sefaköy LGS dershanesi', 'Küçükçekmece LGS kursu', 'LGS hazırlık', '8. sınıf LGS kursu', 'Halkalı LGS kursu'],
    category: 'LGS',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    readingMinutes: 7,
    image: '/okul2/okul-sinif.jpg',
    imageAlt: 'Sefaköy Final LGS kursu sınıfında ders işleyen öğrenciler',
    html: `
<p>LGS, ortaokulun dört yılında edinilen bilgiyi tek bir günde, sınırlı sürede ölçen bir sınav. Bu yüzden hangi <strong>Sefaköy LGS kursu</strong> ya da <strong>Küçükçekmece LGS dershanesi</strong> ile çalışacağınız, çocuğunuzun hem netlerini hem de sınav sürecindeki motivasyonunu doğrudan etkiler. Aşağıda, kayıt yaptırmadan önce bir velinin mutlaka sorması gereken 8 kriteri bir araya getirdik.</p>

<h2>LGS nasıl bir sınav? Kısa bir hatırlatma</h2>
<p>LGS iki oturumdan oluşur. Sözel bölümde Türkçe, T.C. İnkılap Tarihi ve Atatürkçülük, Din Kültürü ve Ahlak Bilgisi ile yabancı dil; sayısal bölümde Matematik ve Fen Bilimleri soruları yer alır. Toplam 90 sorudan oluşan sınavda <strong>3 yanlış 1 doğruyu götürür</strong>. Bu yapı, yalnızca konu bilgisini değil; zaman yönetimini, dikkat ve doğru strateji ile soru seçmeyi de kritik hâle getirir. İyi bir LGS kursu bu üç beceriyi birlikte çalıştırmalıdır.</p>

<h2>1. Sınıf mevcudu ve öğrenciye ayrılan zaman</h2>
<p>Kalabalık sınıflarda öğretmenin her öğrencinin eksiğini görmesi zorlaşır. Görüşmede sınıfların kaç kişilik olduğunu mutlaka sorun. Sefaköy Final'de standart sınıfların yanında, <a href="/tr/services/8-sinif-vip">8. Sınıf VIP programında 5-8 kişilik sınıflar</a> ve yıl boyunca kullanılabilen 40 saat özel ders hakkı bulunur.</p>

<h2>2. Düzenli ve analizli deneme sistemi</h2>
<p>Deneme sınavı sayısı tek başına bir şey ifade etmez; önemli olan her denemeden sonra yapılan analizdir. Hangi konuda kaç net kaybedildiği, hangi soru tipinde zaman harcandığı öğrenciyle ve veliyle paylaşılmalıdır. <a href="/tr/services/8-sinif">8. sınıf programımızda</a> haftada bir deneme yapılır, sınava son üç ay kala bu sayı haftada üçe çıkar. Tüm sınıflara açık <a href="/tr/services/deneme-kulubu">Deneme Kulübü</a> ise LGS formatında düzenli pratik sağlar.</p>

<h2>3. Birebir soru çözümü ve etüt imkânı</h2>
<p>Derste anlaşılmayan bir konu, sorulamadığı için birikerek büyür. Kursun birebir soru çözüm saatleri olup olmadığını, öğrencinin sorusunu ne zaman ve kime sorabileceğini öğrenin. Ders saatleri dışındaki bu destek, özellikle matematik ve fen bilimlerinde netleri belirgin şekilde artırır.</p>

<h2>4. Sessiz çalışma alanı: kütüphane</h2>
<p>Evde dikkat dağıtan pek çok unsur vardır. Kursta düzenli, sessiz ve denetimli bir çalışma ortamı olması, öğrencinin günlük çalışma alışkanlığı kazanmasını kolaylaştırır. Sefaköy Final'in <strong>Baykuş Kütüphanesi haftanın 7 günü 08:30–19:00</strong> saatleri arasında öğrencilere açıktır.</p>

<h2>5. Rehberlik ve psikolojik destek</h2>
<p>LGS yılı, 13-14 yaşındaki bir öğrenci için yoğun bir dönemdir. Sınav kaygısı, motivasyon düşüşü ve verimsiz çalışma, akademik eksikler kadar sonucu etkiler. Kurumda düzenli <a href="/tr/rehberlik">rehberlik görüşmeleri</a>, dikkat ve tanıma testleri ile veli bilgilendirmeleri yapılıp yapılmadığını sorun.</p>

<h2>6. Öğretmen kadrosu ve süreklilik</h2>
<p>Yıl ortasında öğretmen değişikliği, öğrencinin ritmini bozar. Kadronun deneyimini, branş öğretmenlerinin LGS formatına hâkimiyetini ve öğretmenlerin kurumda ne kadar süredir çalıştığını öğrenin.</p>

<h2>7. Geçmiş yılların sonuçları</h2>
<p>Kurumun önceki yıllarda hangi liselere öğrenci yerleştirdiğini görmek, en somut göstergelerden biridir. <a href="/tr/derecelerimiz">Derecelerimiz sayfasında</a> LGS ve YKS'de derece yapan öğrencilerimizi inceleyebilirsiniz.</p>

<h2>8. Ulaşım kolaylığı ve güvenli konum</h2>
<p>Haftada birkaç gün kursa gidip gelen bir ortaokul öğrencisi için mesafe önemlidir. Sefaköy Final, <strong>Kartaltepe Mahallesi Halkalı Caddesi</strong> üzerinde; Sefaköy, Halkalı, Atakent, Kanarya ve Bahçelievler'den kolayca ulaşılabilen bir konumdadır.</p>

<h2>LGS hazırlığına hangi sınıfta başlanmalı?</h2>
<p>LGS soruları 8. sınıf müfredatından gelse de soruların büyük bölümü okuduğunu anlama, yorumlama ve işlem becerisine dayanır. Bu beceriler bir yılda değil, yıllar içinde gelişir. Bu yüzden <a href="/tr/services/5-sinif">5.</a>, <a href="/tr/services/6-sinif">6.</a> ve <a href="/tr/services/7-sinif">7. sınıf programlarıyla</a> temeli erken atmak, 8. sınıfı tekrar ve deneme yılına dönüştürür.</p>

<h2>Sonuç</h2>
<p>Doğru LGS kursu; küçük sınıflar, analizli denemeler, birebir destek, düzenli rehberlik ve güçlü bir çalışma ortamını bir arada sunar. Kararınızı vermeden önce kurumu ziyaret edin, sınıfları görün ve öğretmenlerle tanışın. Sefaköy Final'de <strong>ücretsiz ön görüşme</strong> için bize <a href="/tr/contact">iletişim sayfamızdan</a> ulaşabilir ya da <a href="/tr/bursluluk">bursluluk sınavı başvurusu</a> yapabilirsiniz.</p>
`,
    faq: [
      {
        q: "Sefaköy'de LGS kursuna kaçıncı sınıfta başlamak gerekir?",
        a: "En verimli dönem 5-7. sınıflardır. Bu yıllarda okuma-anlama ve temel matematik becerisi güçlendirilirse 8. sınıf tekrar ve deneme yılı olarak geçer. 8. sınıfta başlayan öğrenciler için de yoğunlaştırılmış program ve VIP sınıf seçenekleri vardır.",
      },
      {
        q: 'LGS kursunda haftada kaç deneme yapılmalı?',
        a: 'Yıl içinde haftada bir deneme ve her denemeden sonra konu bazlı analiz idealdir. Sınava son üç ay kala deneme sayısının haftada üçe çıkarılması, öğrencinin sınav temposuna alışmasını sağlar.',
      },
      {
        q: 'Sefaköy Final LGS kursunda sınıflar kaç kişilik?',
        a: '8. Sınıf VIP programında sınıflar 5-8 kişiliktir. Standart program sınıf mevcutları için kurumumuzu arayarak güncel bilgi alabilirsiniz: 0 212 601 15 00.',
      },
    ],
    related: [
      { label: '8. Sınıf LGS Programı', href: '/services/8-sinif' },
      { label: '8. Sınıf VIP', href: '/services/8-sinif-vip' },
      { label: 'Deneme Kulübü', href: '/services/deneme-kulubu' },
    ],
  },
  {
    slug: 'kucukcekmece-yks-kursu-tyt-ayt-calisma-plani',
    title: "Küçükçekmece'de YKS Hazırlık: TYT-AYT Çalışma Planı ve Doğru Kurs Seçimi",
    metaTitle: 'Küçükçekmece YKS Kursu: TYT-AYT Çalışma Planı',
    description:
      "Küçükçekmece ve Sefaköy'de YKS kursu arayanlar için TYT-AYT çalışma planı, 12. sınıf ve mezun hazırlık stratejisi ve kurs seçerken bakılması gerekenler.",
    excerpt:
      "TYT ve AYT'ye hazırlanan 12. sınıf ve mezun öğrenciler için dönem dönem çalışma planı, deneme stratejisi ve Küçükçekmece'de YKS kursu seçerken dikkat edilecek noktalar.",
    keywords: ['Küçükçekmece YKS kursu', 'Sefaköy YKS kursu', 'TYT AYT kursu', 'YKS hazırlık', 'mezun kursu Sefaköy', '12. sınıf YKS hazırlık'],
    category: 'YKS',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    readingMinutes: 8,
    image: '/okul2/okul-giris.jpg',
    imageAlt: 'Küçükçekmece Sefaköy Final YKS kursu bina girişi',
    html: `
<p>YKS, üniversite hayalinin tek bir sınav haftasonuna sığdığı bir maraton. Doğru bir plan ve düzenli takip olmadan uzun hazırlık süreci kolayca dağılır. Bu yazıda <strong>Küçükçekmece YKS kursu</strong> ya da <strong>Sefaköy YKS dershanesi</strong> arayan 12. sınıf ve mezun öğrenciler için dönem dönem uygulanabilir bir TYT-AYT çalışma planı ve kurs seçerken dikkat edilmesi gerekenleri paylaşıyoruz.</p>

<h2>YKS'nin yapısı: TYT, AYT ve YDT</h2>
<p>YKS üç oturumdan oluşur. <strong>TYT (Temel Yeterlilik Testi)</strong> tüm adaylar için zorunludur; Türkçe, Sosyal Bilimler, Temel Matematik ve Fen Bilimleri testlerini içerir. <strong>AYT (Alan Yeterlilik Testi)</strong> sayısal, eşit ağırlık ve sözel puan türlerinde alana özgü soruları kapsar. <strong>YDT</strong> ise yabancı dil puanı için girilir. TYT puanının yerleştirme puanına etkisi düşünüldüğünde, TYT'yi ihmal edip yalnızca AYT'ye yüklenmek sık yapılan bir hatadır.</p>

<h2>Dönem dönem YKS çalışma planı</h2>

<h3>Eylül – Aralık: Temel ve konu tamamlama</h3>
<ul>
<li>TYT Türkçe ve Temel Matematik'e her gün düzenli zaman ayırın; paragraf ve problem soruları süreklilik ister.</li>
<li>AYT konularında okulda işlenen konuları kursta pekiştirin, eksik kalan 11. sınıf konularını bu dönemde kapatın.</li>
<li>Haftada bir genel deneme ile başlangıç seviyenizi ölçün.</li>
</ul>

<h3>Ocak – Mart: Yoğun soru çözümü</h3>
<ul>
<li>Konu anlatımını azaltıp soru çözüm oranını artırın.</li>
<li>Deneme analizinde en çok net kaybettiğiniz 3 konuyu belirleyip haftalık plana ekleyin.</li>
<li>Branş denemeleriyle zayıf derslere odaklanın.</li>
</ul>

<h3>Nisan – Sınav: Deneme ve tekrar dönemi</h3>
<ul>
<li>Deneme sayısını haftada üçe çıkarın ve sınav saatlerinde çözün.</li>
<li>Yeni konuya başlamak yerine tekrar ve yanlış defteri üzerinden çalışın.</li>
<li>Uyku ve beslenme düzenini sınav saatine göre ayarlayın.</li>
</ul>

<h2>12. sınıf mı, mezun mu? Programlar nasıl farklılaşır?</h2>
<p>12. sınıf öğrencisi okul ile YKS hazırlığını birlikte yürütür; mezun öğrencinin ise tüm günü hazırlığa ayrılır. Bu nedenle programlar da farklıdır:</p>
<ul>
<li><a href="/tr/services/12-sinif">12. Sınıf programı</a>: haftada 16 saat ders ve 6 saat birebir soru çözümü, haftalık deneme (son üç ayda haftada üç).</li>
<li><a href="/tr/services/mezun">Mezun programı</a>: hafta içi 4 gün, haftada 18 saat ders ve 9 saat birebir soru çözümü, düzenli deneme ve bireysel rehberlik.</li>
</ul>
<p>9, 10 ve 11. sınıf öğrencileri için ise <a href="/tr/services/9-sinif">9.</a>, <a href="/tr/services/10-sinif">10.</a> ve <a href="/tr/services/11-sinif">11. sınıf programları</a> okul başarısını desteklerken YKS temelini erken atmayı hedefler.</p>

<h2>Küçükçekmece'de YKS kursu seçerken nelere bakmalı?</h2>
<ol>
<li><strong>Birebir soru çözümü:</strong> Haftalık programda kaç saat birebir destek olduğunu sorun.</li>
<li><strong>Deneme ve analiz:</strong> Denemelerin sonuçları konu bazında raporlanıyor mu?</li>
<li><strong>Çalışma ortamı:</strong> Ders dışı saatlerde sessiz bir kütüphane var mı? Sefaköy Final'in Baykuş Kütüphanesi haftanın 7 günü 08:30–19:00 açıktır.</li>
<li><strong>Rehberlik:</strong> Tercih döneminde ve yıl boyunca bireysel <a href="/tr/rehberlik">rehberlik desteği</a> veriliyor mu?</li>
<li><strong>Sonuçlar:</strong> Kurumun önceki yıllarda öğrenci yerleştirdiği üniversiteler hangileri? <a href="/tr/derecelerimiz">Derecelerimiz</a> sayfasından inceleyebilirsiniz.</li>
<li><strong>Konum:</strong> Her gün gidilecek bir kurum için ulaşım süresi önemlidir. Sefaköy, Halkalı, Atakent ve Kanarya'dan kolay ulaşım büyük avantaj sağlar.</li>
</ol>

<h2>Sık yapılan 4 YKS hatası</h2>
<ul>
<li>TYT'yi son aylara bırakmak.</li>
<li>Deneme çözüp analiz yapmamak.</li>
<li>Kaynak sayısını artırıp tekrarı azaltmak.</li>
<li>Sınav kaygısını ve uyku düzenini önemsememek.</li>
</ul>

<h2>Sonuç</h2>
<p>YKS başarısı; düzenli bir plan, ölçülebilir deneme takibi ve öğrenciyi yalnız bırakmayan bir eğitim ortamının birleşimidir. Sefaköy Final olarak Küçükçekmece'de 12. sınıf ve mezun öğrencilere TYT-AYT hazırlığında yol arkadaşlığı yapıyoruz. Program detayları ve kayıt için <a href="/tr/contact">bizimle iletişime geçin</a> ya da <a href="/tr/bursluluk">bursluluk sınavına başvurun</a>.</p>
`,
    faq: [
      {
        q: 'YKS hazırlığına ne zaman başlanmalı?',
        a: "İdeal olan 11. sınıfta temel konuları tamamlayıp 12. sınıfa soru çözümü ve deneme ağırlıklı başlamaktır. 12. sınıfta veya mezun olarak başlayan öğrenciler için yoğunlaştırılmış programlar ile hedefe ulaşmak mümkündür.",
      },
      {
        q: 'TYT mi daha önemli, AYT mi?',
        a: 'Her ikisi de yerleştirme puanını etkiler. TYT tüm adaylar için zorunludur ve temel becerileri ölçer; AYT ise alan puanını belirler. Dengeli bir planda TYT çalışmaları yıl boyunca sürdürülmelidir.',
      },
      {
        q: 'Sefaköy Final mezun programında haftada kaç saat ders var?',
        a: 'Mezun programı hafta içi 4 gün olup haftada 18 saat ders ve 9 saat birebir soru çözümü içerir; düzenli deneme sınavları ve bireysel rehberlikle desteklenir.',
      },
    ],
    related: [
      { label: '12. Sınıf YKS Programı', href: '/services/12-sinif' },
      { label: 'Mezun Programı', href: '/services/mezun' },
      { label: '11. Sınıf Programı', href: '/services/11-sinif' },
    ],
  },
  {
    slug: 'ozel-ogretim-kursu-mu-ozel-ders-mi',
    title: 'Özel Öğretim Kursu mu, Özel Ders mi? Sefaköy ve Halkalı Velileri İçin Rehber',
    metaTitle: 'Özel Öğretim Kursu mu Özel Ders mi? | Sefaköy',
    description:
      "Sefaköy ve Halkalı'da çocuğunuz için özel öğretim kursu mu, özel ders mi daha uygun? Avantajlar, maliyet ve verim açısından karşılaştırmalı veli rehberi.",
    excerpt:
      'Dershane (özel öğretim kursu) ile birebir özel ders arasında kararsız kalan veliler için; verim, sosyal ortam, deneme takibi ve maliyet açısından karşılaştırma.',
    keywords: ['Sefaköy özel öğretim kursu', 'Sefaköy dershane', 'Halkalı dershane', 'Sefaköy özel ders', 'Küçükçekmece özel öğretim kursu', 'ilkokul ödev desteği Sefaköy'],
    category: 'Veli Rehberi',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    readingMinutes: 6,
    image: '/okul/okul.jpeg',
    imageAlt: 'Sefaköy Final Özel Öğretim Kursu binası',
    html: `
<p>Çocuğunun akademik başarısını desteklemek isteyen pek çok veli aynı soruyla karşılaşır: <strong>Özel öğretim kursu (dershane) mi, yoksa birebir özel ders mi?</strong> İki modelin de güçlü yanları var. Doğru seçim; öğrencinin yaşına, hedef sınavına, çalışma alışkanlığına ve eksiklerinin ne kadar yaygın olduğuna bağlıdır. Bu rehberde Sefaköy, Halkalı ve Küçükçekmece'deki veliler için iki seçeneği karşılaştırıyoruz.</p>

<h2>Özel öğretim kursu nedir?</h2>
<p>Özel öğretim kursları, Milli Eğitim Bakanlığı'na bağlı olarak faaliyet gösteren; LGS, YKS ve okul derslerine yönelik grup eğitimi veren kurumlardır. Halk arasında "dershane" olarak bilinirler. <strong>Sefaköy Final Özel Öğretim Kursu</strong>, ABD Eğitim Kurumları bünyesinde ilkokuldan mezun grubuna kadar tüm kademelerde eğitim verir.</p>

<h2>Özel öğretim kursunun avantajları</h2>
<ul>
<li><strong>Bütüncül program:</strong> Tüm dersler planlı bir müfredatla, aynı kurum çatısı altında ilerler.</li>
<li><strong>Deneme ve sıralama:</strong> Düzenli deneme sınavları sayesinde öğrenci kendi seviyesini akranlarıyla kıyaslayabilir.</li>
<li><strong>Rehberlik:</strong> Akademik takip, sınav kaygısı ve hedef belirleme için <a href="/tr/rehberlik">rehberlik servisi</a> desteği.</li>
<li><strong>Çalışma ortamı:</strong> Kütüphane ve etüt imkânlarıyla evde zor kazanılan çalışma disiplini.</li>
<li><strong>Motivasyon:</strong> Aynı hedefe çalışan arkadaş ortamı, öğrenciyi olumlu yönde etkiler.</li>
<li><strong>Maliyet:</strong> Ders saati başına düşen maliyet, birebir özel derse göre genellikle daha düşüktür.</li>
</ul>

<h2>Özel dersin avantajları</h2>
<ul>
<li><strong>Tam kişiselleştirme:</strong> Ders hızı ve içeriği tamamen öğrenciye göre ayarlanır.</li>
<li><strong>Belirli eksiklere odak:</strong> Tek bir derste ya da konuda yaşanan sorun hızla çözülür.</li>
<li><strong>Esnek zaman:</strong> Program öğrencinin takvimine göre planlanabilir.</li>
</ul>

<h2>Karşılaştırma tablosu</h2>
<table>
<thead><tr><th>Kriter</th><th>Özel Öğretim Kursu</th><th>Özel Ders</th></tr></thead>
<tbody>
<tr><td>Tüm derslerin planlı takibi</td><td>Var</td><td>Genellikle tek ders</td></tr>
<tr><td>Deneme sınavı ve analiz</td><td>Düzenli</td><td>Ayrıca planlanmalı</td></tr>
<tr><td>Rehberlik desteği</td><td>Var</td><td>Genellikle yok</td></tr>
<tr><td>Kişiselleştirme</td><td>Orta-yüksek (küçük sınıflarda)</td><td>Çok yüksek</td></tr>
<tr><td>Saat başı maliyet</td><td>Daha düşük</td><td>Daha yüksek</td></tr>
</tbody>
</table>

<h2>Hangi durumda hangisi?</h2>
<h3>Özel öğretim kursu daha uygun, eğer…</h3>
<ul>
<li>Öğrenci LGS veya YKS gibi tüm dersleri kapsayan bir sınava hazırlanıyorsa,</li>
<li>Düzenli çalışma alışkanlığı henüz oturmamışsa,</li>
<li>Deneme takibi ve rehberlik desteğine ihtiyaç varsa.</li>
</ul>
<h3>Özel ders daha uygun, eğer…</h3>
<ul>
<li>Eksik tek bir derste ya da birkaç konudaysa,</li>
<li>Öğrenci grup ortamında soru sormaktan çekiniyorsa,</li>
<li>Kısa sürede belirli bir konunun kapatılması gerekiyorsa.</li>
</ul>

<h2>En iyi sonuç: ikisini birlikte kullanmak</h2>
<p>Pek çok öğrenci için en verimli model, kurs programını temel alıp eksik kalan konular için birebir destek eklemektir. Sefaköy Final'de grup derslerinin yanında birebir soru çözüm saatleri, <a href="/tr/services/8-sinif-vip">8. Sınıf VIP programında 40 saat özel ders hakkı</a> ve ayrı bir <a href="/tr/services/ozel-ders">özel ders programı</a> bulunur. İlkokul öğrencileri için ise hafta içi 5 gün süren <a href="/tr/services/ilkokul-grubu">okul ve ödev desteği</a> sunuyoruz.</p>

<h2>Sonuç</h2>
<p>Özel öğretim kursu ile özel ders birbirinin rakibi değil, tamamlayıcısıdır. Çocuğunuzun ihtiyacını doğru tespit etmek için önce bir ön görüşme ve seviye belirleme yapmanızı öneririz. Sefaköy Final'de ücretsiz ön görüşme için <a href="/tr/contact">iletişim sayfamızdan</a> randevu alabilir veya 0 212 601 15 00 numaralı telefondan bize ulaşabilirsiniz.</p>
`,
    faq: [
      {
        q: 'Özel öğretim kursu ile dershane aynı şey mi?',
        a: 'Evet. Günlük dilde "dershane" olarak bilinen kurumlar, MEB mevzuatında özel öğretim kursu olarak faaliyet gösterir.',
      },
      {
        q: 'Sefaköy Final hangi sınıflara eğitim veriyor?',
        a: 'İlkokul (1-4. sınıf) okul ve ödev desteği, 5-8. sınıf LGS hazırlık, 9-12. sınıf YKS hazırlık ve mezun programları ile özel ders ve deneme kulübü hizmetleri sunuyoruz.',
      },
      {
        q: 'Kursa ek olarak özel ders almak gerekir mi?',
        a: 'Her öğrenci için gerekli değildir. Kurs programındaki birebir soru çözüm saatleri çoğu eksik için yeterlidir; belirli bir derste ciddi eksik varsa kısa süreli özel ders desteği önerilir.',
      },
    ],
    related: [
      { label: 'Özel Ders', href: '/services/ozel-ders' },
      { label: 'İlkokul Grubu', href: '/services/ilkokul-grubu' },
      { label: 'Tüm Programlar', href: '/services' },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
