# Yol Defteri — günlük iyileştirme planı

Amaç: Google'dan gelen gösterim ve tıklamayı artırmak, Google'a zarar verecek
hiçbir şey yapmadan. Her gün **en fazla bir** madde uygulanır, build + kontrol
geçmeden yayınlanmaz, yapılan iş aşağıdaki "Günlük kayıt"a yazılır.

## Dokunma listesi (deney ve güvenlik)

- **/tr/mesafe/[çift] başlıkları ve açıklamaları — 2026-12-08'e kadar dokunma.**
  A/B başlık deneyi sürüyor (grup kuralı: slug karakter kodları toplamı tek → B).
  Taban: A TO %0,091, B TO %0,094. Karşılaştırma 2026-11-17 sonrası verilerle.
- **/tr/gunubirlik/[şehir] başlıkları — 2026-12-08'e kadar dokunma** (2026-11-18'de
  "X'e Yakın Yerler" olarak değişti; etkisi ölçülüyor).
- Aynı gün birden fazla SEO değişikliği yapma (hangisinin işe yaradığı ayırt edilemez).
- Sunucu gerektiren hiçbir şey ekleme: ISR/revalidate, middleware/proxy, route
  handler, `next.config` redirects/headers. Site Cloudflare Pages'te statik
  (bkz. CLOUDFLARE.md). Dosya sayısı 19.000'i geçmemeli.
- Uydurma veri yok: km/süre/fiyat/yer bilgisi yalnızca projedeki gerçek veriden.
- Sayfa silme, URL değiştirme, toplu noindex, toplu yönlendirme yok.
- Gizli/aldatıcı SEO yok: gizli metin, anahtar kelime doldurma, otomatik üretilmiş
  ince sayfa, ücretli dofollow link.

## Sıradaki işler (öncelik sırasıyla)

Durum: `[ ]` bekliyor, `[x]` yapıldı (tarih ve commit ile).

1. [x] **Sitemap lastmod doğruluğu** (2026-11-19, baae5c2). 1.297 URL'nin lastmod'u 2026-10-01'de kalmış;
   rota/günübirlik sayfaları Kasım'da değişti. lastmod'u sayfanın gerçek son
   değişikliğinden üret (scripts/generate-content-dates.ts ya da git geçmişi).
   Doğru lastmod, değişen sayfaların daha hızlı yeniden taranmasını sağlar.
   Gerçek neden: Cloudflare sığ klonunda `git log` hepsine son commit gününü veriyordu
   (1.898 URL de 2026-11-18). Artık src/lib/data/sitemapDates.json okunuyor; içerik
   dosyaları değişince push öncesi `npx tsx scripts/generate-sitemap-dates.ts` çalıştır.
2. [x] **(2026-11-20: 8610948 ve 9dff171 ile yapılmış, doğrulandı)** Görsel boyutları (hız).** Kapak görselindeki `wikimediaSrcSet`'i bölge
   kartları, ilçe sayfası kapakları ve diğer Wikimedia görsellerine uygula;
   Unsplash kart görsellerinde `w=` parametresiyle srcset. Ekran dışı görseller
   `loading="lazy"`. Lighthouse mobil şehir sayfası LCP hedefi < 4 sn.
2b. [x] **(2026-11-20: 8610948 ile yapılmış: preconnect + CityHero sizes; yeniden Lighthouse ölçümü hâlâ yapılmadı)** Kapak görseli LCP (ölçüm 2026-11-18, Lighthouse mobil, canlı):** İstanbul
   şehir sayfası 75 puan, LCP 6,2 sn (önce 72 / 7,2 sn); Beşiktaş ilçe 81, LCP 5,0 sn.
   LCP dökümü: TTFB 0,7 sn, yükleme gecikmesi 1,8 sn, indirme 3,2 sn. Mobil (DPR 1,75)
   srcset'ten 960px'i seçiyor (166 KB). Yapılacak: (a) layout'a
   `<link rel="preconnect" href="https://upload.wikimedia.org">`, (b) CityHero `sizes`
   değerini mobilde 500px seçilecek şekilde ayarla (görsel zaten %65 karartılmış).
   Sonra aynı iki sayfayı yeniden ölç.
3. [x] **(9dff171, IntersectionObserver ile zaten yapılmış)** Harita tembel yükleme (hız).** Şehir sayfasındaki OpenStreetMap haritası
   açılışta ~15 kutucuk indiriyor; harita görünür alana gelince ya da tıklanınca yüklensin.
4. [x] **(8610948 ile yapılmış)** Günübirlik sayfalarına ItemList yapılandırılmış verisi.** Durak listesi
   (ad, sayfa URL'si) `ItemList` JSON-LD olarak; içerik zaten sayfada görünür.
5. [x] **(mesafe/[pair] sayfasında zaten var: 'X'ten N şehre mesafe tablosu →')** Rota sayfasından şehir mesafe tablosuna bağlantı.** Şehir tabloları
   (/tr/mesafe/sehir/X) TO %0,86 ile rota sayfalarının ~10 katı; her rota
   sayfasından iki şehrin tablosuna görünür bağlantı (yoksa ekle).
6. [x] **(2026-11-20: incelendi, değişiklik yok; GSC 28 gün 8,92 B gösterim, 16 tık, konum 9,1; sorgular 'X havalimanı Y kaç km' ve başlık zaten 'Kaç Km, Kaç Dk?' içeriyor; 2 hafta sonra yeniden bak)** Havalimanı sayfaları içerik kontrolü.** 48 sayfa, 6.665 gösterim, TO %0,18.
   Hangi sorgulardan geldiğine bak (GSC), başlık/açıklama sorguyla eşleşiyor mu.
   (Deney dışı sayfa türü; tek seferde değiştir, sonra 2 hafta ölç.)
6b. [x] **(2026-12-10, b80a5cc)** **2026-12-10 ve sonrası: kapak görselleri yerel WebP (hız) — kullanıcı onayladı (2026-12-09).**
   Hazır yerel dal `hiz-gorsel` (f3c1bb1): 102 şehir/ilçe/bölge kapağı public/img/kapak/<ad>-480/-720/-960.webp,
   cityImages.ts yerel yolları döndürür (`coverSrcSet`, OG/JSON-LD için `absoluteImageUrl`), _headers'ta 30 gün önbellek,
   layout'tan Wikimedia preconnect kaldırıldı. Önizlemede doğrulandı (kırık görsel yok). Yapılacak: cloudflare-statik'e
   `git merge --no-ff hiz-gorsel` (çakışma beklenmiyor; çıkarsa DUR), `npx tsc --noEmit`, push (main + ogrenci-turlari).
   Canlı kontrol: https://www.yoldefterim.com.tr/img/kapak/kastamonu-960.webp 200 ve image/webp; /tr/bolgeler/karadeniz/kastamonu
   HTML'inde kapak `src="/img/kapak/kastamonu-960.webp"`, og:image mutlak URL. Sonra (aynı gün değil, ertesi gün) İstanbul şehir
   sayfasında Lighthouse mobil LCP ölç (önce 6,2 sn) ve buraya yaz.
   Ölçüm (2026-12-11, PageSpeed Insights, /tr/bolgeler/marmara/istanbul): mobil LCP 2,3 sn (önce 6,2 sn), performans 97; masaüstü LCP 0,5 sn, 98.
6c. [x] **(2026-12-12, d6be908)** **2026-12-12 ve sonrası: rota sayfalarında kaynak + veri tarihi — kullanıcı onayladı (2026-12-09).**
   Hazır yerel dal `veri-tarihi` (4ac2d0d), yalnızca src/app/[locale]/mesafe/[pair]/page.tsx: net cevap cümlesinin altında
   küçük satır "Kaynak: mesafe ve süre, OpenStreetMap yol ağı üzerinde OSRM rota motoruyla hesaplandı · Veri tarihi: 1 Ekim 2026.
   Gerçek süre trafik, yol çalışması ve molalara göre değişir." Tarih sitemapDates.json'daki distanceCache.json tarihinden
   (sitemap lastmod ile aynı, elle tarih yok). Başlık/açıklama değişmez. Önizlemede doğrulandı. Yapılacak: `git merge --no-ff veri-tarihi`
   (çakışma beklenmiyor; çıkarsa DUR), tsc, push. Canlı kontrol: /tr/mesafe/ankara-kastamonu'da "Veri tarihi" ve `<time datetime="2026-10-01">`.
   Not: eski plandaki "12 Ara: H1 ve girişte iki yön" ayrıca yapılmayacak — net cevap cümlesi (12-09) dönüş yönünü zaten veriyor; H1'e ters yön eklemek anahtar kelime doldurma olur.
6d. [x] **(2026-12-14, b3e0bf2)** **2026-12-14 ve sonrası: "X'e en yakın iller" cevabı + yanlış "en uzak şehir" düzeltmesi (madde 10 analizinden, 2026-12-09).**
   HAZIR: yerel dal `en-yakin-iller` (f0ce9f8), yalnızca src/app/[locale]/mesafe/sehir/[city]/page.tsx; kullanıcı onayladı (2026-12-09),
   önizlemede doğrulandı (Konya: "...Nevşehir (Kapadokya) 234 km...", en uzak il Hakkari; Diyarbakır: "en uzak" yok, kutuda "3 saate kadar 5 il";
   Antalya: Fethiye → "Muğla (Fethiye)"; /en sayfası değişmedi). Yapılacak: `git merge --no-ff en-yakin-iller` (çakışma çıkarsa DUR), tsc, push.
   Canlı kontrol: /tr/mesafe/sehir/konya'da "karayoluyla en yakın iller" ve /tr/mesafe/sehir/diyarbakir'da "En uzak" geçmemeli.
   Aşağıdaki ayrıntılar dalın yaptığı işin tarifidir:
   Neden: GSC son 28 gün, "yakın" içeren 386 sorgu / 4.712 gösterim / 28 tık, konum 5–7 ("konyaya yakın iller", "diyarbakıra en yakın il",
   "istanbul'a en yakın şehir"...). Gösterimin ~%65'i /tr/mesafe/sehir/X'e, ~%35'i /tr/gunubirlik/X'e gidiyor. "en uzak" 61 sorgu / 742 gösterim.
   Sorunlar (src/app/[locale]/mesafe/sehir/[city]/page.tsx):
   (a) "En yakın" kutusu ve SSS il olmayan yerleri de sayıyor: Konya'nın 4. yakını "Kapadokya", Antalya'nınkiler arasında Kaş/Fethiye,
       Denizli'de Marmaris. "En yakın il" sorusuna il olmayan yer cevap olmamalı.
   (b) Bazı tablolar eksik (Diyarbakır 19, Denizli 20, Isparta 16, Hatay 16, Şırnak 18, Balıkesir 16 satır; tam olanlar 84):
       "Diyarbakır'dan en uzak şehir: İstanbul" yanlış (Edirne daha uzak). Eksik tabloda "en uzak" iddiası yanlış bilgi.
   Yapılacak (tek dosya, gerçek veri):
   - İl eşleme: `CITY_CODES[slug][0]` = bağlı il (src/lib/data/cityCodes.ts, 81 benzersiz il). Ad karşılaştırmasında aksan normalize et
     (veride "Hakkari", CITY_CODES'ta "Hakkâri"). Muğla/Nevşehir/Bartın/Karabük ayrı satır değil; Bodrum/Marmaris/Kapadokya/Amasra/Safranbolu
     ile temsil ediliyor → listede "Kapadokya (Nevşehir)" biçiminde göster (mesafe merkeze değil o yere, etiket bunu dürüstçe söylüyor).
     Bir il birden çok satırla temsil ediliyorsa (Muğla: Bodrum, Marmaris, Fethiye...) yalnızca en yakını say.
   - H1'in altına tek net cümle (yalnız tr): "{X}'e karayoluyla en yakın iller: A (N km), B (N km), C, D, E." — il bazında ilk 5.
     SSS "en yakın şehir" sorusu → "{X}'e en yakın il hangisi?", cevap il bazında ilk; ardından "en yakın iller: …".
   - "En uzak" kutusu ve SSS'si yalnızca tablo 81 ilin hepsini (eşlemeyle) kapsıyorsa gösterilir (2026-12-09: İstanbul/Konya/Antalya
     tam, 84 satır; Diyarbakır, Denizli, Isparta, Hatay, Şırnak, Balıkesir eksik). Eksikse kutuda "3 saatte: N il" göster, SSS'den çıkar.
   - Başlık/açıklama DEĞİŞMEZ (deneyle karışmasın). tsc, önizlemede /tr/mesafe/sehir/konya (Kapadokya listede yok) ve
     /tr/mesafe/sehir/diyarbakir ("en uzak" görünmüyor) kontrol et, push. Ölçüm: 2026-12-28'de "*yakın" filtresiyle TO/konum, öncesi: 28 tık/4.712.
6e. [ ] **2026-12-21 ve sonrası: Uludağ turunda geçmiş 19-20 Aralık bilgisini temizle (SEO değişikliği sayılmaz, aynı gün başka işle yapılabilir).**
   src/lib/data/tours.ts: dates'ten 2026-12-19 satırını sil; `hotels` (Aralık fiyat listesi) ve `hotelsLabel`'ı kaldır; summary/intro'daki
   "19-20 Aralık ve" ifadesini çıkar; Ocak otellerini (Anemon 4.999, Ramada 5.999) dates[].hotels'ten tur geneli `hotels`'e taşı;
   included/program'daki "(19-20 Aralık)" etiketli iki maddeyi sil. Ocak fiyatları 2026-12-09'da afişten girildi.
   tsc, push; canlıda /tr/turlar/istanbul-cikisli-uludag-turu'da yalnızca "9-10 Ocak 2027" görünmeli.
6f. [x] **(2026-12-11 kullanıcının "şimdi" isteğiyle erken yayın: 56c609e)** **2026-12-15 ve sonrası: zayıf 19 kapak görselinin yenilenmesi + kapakta fotoğrafçı/lisans — kullanıcı onayladı (2026-12-10).**
   Hazır yerel dal `kapak-yenile` (7557834). Kullanıcı Gemini ile yapay zekâ görseli önerdi; gerçek yerlerin yapay görseli yanıltıcı
   olacağı için (gezi sitesi, güven, Google görselleri) Commons'tan gerçek, serbest lisanslı fotoğraf seçildi, her birinin yeri dosya
   açıklamasından doğrulandı. Yenilenen: alacati, ankara (Anıtkabir), ardahan (kale), denizli (Pamukkale), duzce, gokceada (Kardamos),
   hatay (Hatay Arkeoloji Müzesi mozaiği — 2023 depremi öncesi Antakya manzarası kaldırıldı), karaman (kale), kars (kale), kas (liman),
   kirikkale (Nur Camii), kirsehir, kutahya (kale ve şehir), samsun (sahil), sariyer (Rumelihisarı), siirt (çarşı), tekirdag (müze),
   usak (Sebaste), yalova (sahil). Dosyalar `<slug>-v2-*.webp` (aynı ad 30 gün önbellekli olduğundan üzerine yazılmadı), eski 57 dosya silindi.
   Yeni: src/lib/data/coverCredits.json (102 kaynağın yazar/lisans/sayfa bilgisi, scripts/fetch-cover-credits.ts), şehir ve ilçe kapağının
   sağ üstünde "Fotoğraf: Yazar · Lisans · Wikimedia Commons" bağlantısı (CC lisansı atıf ister). Önizlemede Ankara doğrulandı.
   Yapılacak: `git merge --no-ff kapak-yenile` (çakışma çıkarsa DUR), tsc, push. Canlı kontrol: /img/kapak/ankara-v2-960.webp 200 image/webp;
   /tr/bolgeler/ic-anadolu/ankara HTML'inde "Fotoğraf: Diego Delso". Kahramanmaraş ve Kilis için iyi aday bulunamadı, değişmedi.
7. [ ] **Ortaklık (affiliate) entegrasyonu** — kullanıcı Travelpayouts (Trip.com
   otel, GetYourGuide tur) ve DiscoverCars hesaplarını açıp kimliklerini verince.
   Bağlantılar `rel="sponsored nofollow"`, sayfada "Ortaklık bağlantısı" notu.
8. [x] **(2026-12-07 değerlendirildi, 2026-12-08 yayın: d3e0b09 — B kazandı, TO %0,127 vs %0,101, z=4,65; deney kodu kaldırıldı)** **2026-12-08 sonrası: A/B başlık deneyi değerlendirmesi.** GSC'den
   /tr/mesafe/ sayfaları (17 Kasım sonrası) dışa aktar, gruplara ayır, TO
   karşılaştır; anlamlı fark varsa kazananı tüm sayfalara uygula, deney kodunu kaldır.
9. [x] **(2026-12-08: analiz, değişiklik yok)** **2026-12-08 sonrası: günübirlik başlık etkisi** (gösterim/TO, 17 Kasım öncesi-sonrası).
   Sonuç (GSC, /tr/gunubirlik/ filtresi, 11'er gün): 31 Eki–10 Kas 21 tık / 585 gösterim / TO %3,6 / konum 7,4 →
   23 Kas–3 Ara 36 tık / 2.960 gösterim / TO %1,2 / konum 7,0. Gösterim ~5 kat (site geneli ~2 kat), tık +%71;
   TO düşüşü yeni ve geniş "X'e yakın yerler" sorgularından. Karar: "X'e Yakın Yerler" başlıkları kalıyor.
10. [x] **(2026-12-09 analiz → madde 6d)** **Kısa ve uzun vadeli içerik fikirleri** (deneyler bittikten sonra, veriyle):
    GSC'de gösterimi olup sayfası olmayan sorgu kalıpları (ör. "X'e yakın tatil
    yerleri", havalimanı-ilçe çiftleri) — yalnızca gerçek veriyle cevaplanabilenler.

## Günlük kayıt

- 2026-11-18: Plan oluşturuldu. Bugün yapılanlar: günübirlik "yakın yerler"
  başlıkları (5077101), GA4 (964d39f), kapak görseli srcset + Arapça OG (44ff864),
  Bing'e site eklendi, GSC'de 4xx doğrulaması başlatıldı, build önbelleği açıldı.
- 2026-11-18: Instagram/TikTok (@yoldefterim.tr) footer, Hakkımızda, İletişim'e
  eklendi; Organization JSON-LD'ye `sameAs` (liste: src/lib/social.ts).
- 2026-11-18: DiscoverCars ortaklığı (kimlik `yoldefterim`): havalimanı sayfaları ve
  şehir sayfası havalimanı bölümünde kiralık araç kutusu (src/components/CarRentalOffer.tsx),
  rel="sponsored nofollow", açık ortaklık notu. Travelpayouts Drive script'i
  REDDEDİLDİ (tıklamaları ele geçiriyor, kendini gizliyor) — siteye ekleme.
  Bekleyen: GetYourGuide ve Trip.com ortaklık kimlikleri.
- 2026-11-18: **İlçe rehberleri başladı** — İstanbul Fatih, Beşiktaş, Kadıköy
  (src/lib/data/districtGuides/istanbul.ts). Analiz: mevcut 14 ilçe sayfası 28 günde
  257 gösterim, ort. konum 65, 0 tık; nedenleri ince içerik + şehir sayfasından hiç
  link olmaması. Yapılanlar: ilçeye özel bölümler (semtler, ne yenir, nasıl gidilir,
  ipuçları, ideal süre), İstanbul'a 19 gerçek yer (OSM koordinatlı), ilçe filtresi
  artık adresle de eşleşiyor, şehir sayfasına "İlçe ve Semt Rehberleri" bölümü.
  **Ölçüm:** 2026-12-02'de bu 3 sayfanın gösterim/konumuna bak; iyiyse sıradaki
  parti: Beyoğlu, Üsküdar, Sarıyer, Adalar → sonra diğer büyükşehirler
  (İzmir Konak/Karşıyaka, Ankara Çankaya, Antalya Muratpaşa/Kaleiçi). Kural:
  partide en fazla 3-4 ilçe, işletme adı yok, fiyat/saat yok, koordinat OSM'den.
- 2026-11-18: **2. parti taslağı hazırlandı** (2026-11-25 kullanıcı isteğiyle yayına alındı, ölçüm beklenmeden) — git dalı `ilce-parti-2`
  (Beyoğlu, Üsküdar, Sarıyer, Adalar; 26 yeni yer, build temiz). 2026-12-02 ölçümü
  iyiyse: `git merge ilce-parti-2` → build → push. Kötüyse önce şablonu düzelt.
- 2026-11-19: Sağlık temiz (tüm URL 200, www 301, API 200, GA4 kimliği pakette; çerez onayına bağlı olduğundan HTML'de yok). Cloudflare son derlemeler başarılı. GSC son 7 gün (11-17'ye kadar): 592 tık, 467 B gösterim, TO %0,13, trend yukarı (günlük tık 58→85-100). Yapılan: sitemap lastmod düzeltmesi (baae5c2), canlıda 1.898 URL gerçek tarihlerle (Ağu–Kas). Sıradaki: madde 2b (preconnect + CityHero sizes).

- 2026-11-20: Sağlık temiz (tüm URL 200, www 301, API 200; GA4 çerez onayına bağlı, HTML'de yok). Cloudflare derlemeleri başarılı (biri sürüyordu, başka oturum push etmiş). GSC son 7 gün (11-12→11-18): 627 tık, ~494 B gösterim, TO %0,13, günlük tık 71→93, trend yukarı. Yapılan: dal origin/main'e fast-forward (9 commit). Plan eskimişti: madde 2-5 başka oturumlarda yapılmış, işaretlendi. Madde 6 analiz edildi, site değişikliği yok. Sıradaki: 7 (GetYourGuide/Trip.com kimliği bekleniyor), 8-9 tarih 2026-12-08.

- 2026-11-21: Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, ed351e9 öncesi; Chrome'daki Cloudflare oturumu başka hesapta, panelden bakılamadı). GSC son 7 gün (11-13→11-19): 661 tık, ~523 B gösterim, TO %0,13, konum ~7,2; günlük tık 88→105, gösterim 71 B→83 B, trend yukarı. Yapılan: site değişikliği yok — açık maddeler ya kullanıcı girdisi bekliyor (7: GetYourGuide/Trip.com kimliği) ya da tarihli (8-9: 2026-12-08; 10: deneyler sonrası). Sıradaki: 2026-12-02 ilçe rehberi ölçümü, 2026-12-08 deney değerlendirmeleri.

- 2026-11-22: Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, ea09c4a; Chrome'daki Cloudflare oturumu yine başka hesapta). GitHub'da eski Vercel kontrolü "Account is blocked" ile başarısız — site Cloudflare'de, canlıya etkisi yok. GSC son 7 gün (11-14→11-20): 659 tık, ~539 B gösterim, TO %0,12, konum 7,2; gösterim 72 B→88 B/gün, tık 85-105/gün, trend gösterimde yukarı, tıkta yatay. Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (+ uygunsa `ilce-parti-2` birleştirme), 2026-12-08 deney değerlendirmeleri.

- 2026-11-23: Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 1096def; eski Vercel kontrolü yine başarısız, etkisiz). GSC son 7 gün (11-15→11-21): 655 tık, ~552 B gösterim, TO %0,12; 28 gün konum 7,4. Gösterim 73 B→86-88 B/gün yukarı, tık 85-105/gün yatay. Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7: GetYourGuide/Trip.com kimliği) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (+ uygunsa `ilce-parti-2`), 2026-12-08 deney değerlendirmeleri.

- 2026-11-24: Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 7f428d4; eski Vercel kontrolü yine başarısız, etkisiz). GSC henüz yenilenmedi, son gün yine 11-21: son 7 gün (11-15→11-21) 655 tık, ~552 B gösterim, TO %0,12; 28 gün 1,68 B tık, 1,45 Mn gösterim, konum 7,4. Gösterim 73 B→86-88 B/gün yukarı, tık 85-105/gün yatay. Yapılan: site değişikliği yok, açık maddeler kullanıcı girdisi (7) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (+ uygunsa `ilce-parti-2`), 2026-12-08 deney değerlendirmeleri.
- 2026-11-25: **AdSense onaylandı, otomatik reklamlar açıldı** (pub-8816248752189045, kimlik
  doğrulandı). Ayarlar: banner + multiplex açık, sayfa başına en fazla 6 reklam, reklamlar
  arası en az 780px, sabit (anchor) reklam yalnız altta, yan sütun açık, **vinyet (tam ekran)
  KAPALI**, amaç odaklı biçimler kapalı. Site tarafı zaten hazırdı: ads.txt, doğrulama meta
  etiketi, AdSlot (15 sayfa türü) çerez onayından sonra yükleniyor. Temiz Chrome testinde
  reklam isteği 200 döndü. Ölçüm: 1-2 hafta sonra Search Console'da konum/TO düşüşü ve
  Lighthouse CLS kontrol et; sorun varsa reklam sayısını azalt.

- 2026-11-25 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare paneli bu kez doğru hesapta açıldı: production f50322d derlemesi başarılı; 2. ilçe partisi (Beyoğlu, Üsküdar, Sarıyer, Adalar) canlıda 200 ve sitemap'te (önizleme derlemesi production'dan önce sıraya girdiği için ~10 dk 404 kaldı). Yerel build 8.798 dosya. GSC son 7 gün (11-17→11-23): 663 tık, ~578 B gösterim, TO %0,11; 28 gün 1,82 B tık, 1,57 Mn gösterim, konum 7,4. Gösterim 74 B→83-88 B/gün yukarı, tık 85-105/gün yatay. Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7: GetYourGuide/Trip.com kimliği) ya da tarih (8-10: 2026-12-08) bekliyor. Not: AdSense ve 2. ilçe partisi aynı gün yayına girdi; 2026-12-02 ilçe ölçümünde 7 sayfayı birlikte değerlendir, AdSense etkisini konum/TO'da ayrıca izle.
- 2026-11-25: AdSense canlı testi (temiz mobil Chrome): mesafe sayfasında 1 dolu reklam +
  alt sabit reklam, İstanbul sayfasında 2 dolu reklam; ana sayfada reklam yok (AdSlot yok).
  Alt sabit reklam "dinamik" modda ekranın yarısını kaplıyordu → "Dinamik sabit reklamlara
  izin ver" KAPATILDI (küçük şerit kalır).

- 2026-11-26 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 028abad; Chrome'daki Cloudflare oturumu yine başka hesapta; eski Vercel kontrolü başarısız, etkisiz). GSC son 7 gün (11-18→11-24): 676 tık, ~592 B gösterim, TO %0,11; 28 gün 1,89 B tık, 1,63 Mn gösterim, konum 7,3. Gösterim 76 B→83-88 B/gün yukarı, tık 86-105/gün yatay-hafif yukarı; AdSense (11-25) sonrası veri henüz yok. Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7: GetYourGuide/Trip.com kimliği) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (7 sayfa birlikte) + AdSense sonrası konum/TO kontrolü, 2026-12-08 deney değerlendirmeleri.

- 2026-11-27 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, a623535; Chrome'daki Cloudflare oturumu yine başka hesapta). GSC son 7 gün (11-19→11-25): 683 tık, ~603 B gösterim, TO %0,11; 28 gün 1,95 B tık, 1,69 Mn gösterim, konum 7,3. Gösterim 83-88 B/gün, tık 86-105/gün; AdSense (11-25) sonrası ilk gün 100 tık, 86 B gösterim — düşüş yok. Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7: GetYourGuide/Trip.com kimliği) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (7 sayfa) + AdSense sonrası konum/TO kontrolü, 2026-12-08 deney değerlendirmeleri.

- 2026-12-01 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 05aa286; Chrome'da Cloudflare oturumu kapalı, giriş ekranı çıktı; eski Vercel kontrolü başarısız, etkisiz). GSC son 7 gün (11-23→11-29): 797 tık, ~650 B gösterim, TO %0,12; 28 gün 2,29 B tık, 1,94 Mn gösterim, konum 7,2. Belirgin yükseliş: tık 97→147/gün, gösterim 83 B→107 B/gün; AdSense sonrası düşüş yok. Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7: GetYourGuide/Trip.com kimliği) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (7 sayfa) + AdSense sonrası konum/TO kontrolü, 2026-12-08 deney değerlendirmeleri.

- 2026-12-01 (otomatik bakım, 2. çalışma): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 28a97d7; eski Vercel kontrolü başarısız, etkisiz). GSC yenilenmedi, son gün yine 11-29: son 7 gün (11-23→11-29) 797 tık, ~650 B gösterim, TO %0,12; 28 gün 2,29 B tık, 1,94 Mn gösterim, konum 7,2. Yükseliş sürüyor (tık 97→147/gün, gösterim 83 B→107 B/gün). Yapılan: site değişikliği yok — açık maddeler kullanıcı girdisi (7: GetYourGuide/Trip.com kimliği) ya da tarih (8-10: 2026-12-08) bekliyor. Sıradaki: 2026-12-02 ilçe rehberi ölçümü (7 sayfa) + AdSense sonrası konum/TO kontrolü, 2026-12-08 deney değerlendirmeleri.
- 2026-12-01: **GSC dışa aktarımı (son 3 ay) analizi.** Haftalık ortalama: 6-12 Kas 56 tık /
  49,5 bin gösterim/gün → 13-19 Kas 94 / 74,7 bin → 23-29 Kas **114 / 92,8 bin**, konum 7,33 → 7,09,
  TO ~%0,12 sabit. 29 Kas rekor: 147 tık, 107 bin gösterim. Sayfa türüne göre TO: rota çiftleri
  %0,11 (2,24 M gösterim; 4-5. sırada bile tık yok → Google'ın kendi mesafe kutusu, sıfır tık),
  şehir mesafe tabloları %0,72, günübirlik %2,26, "X'e yakın iller" sorguları %4,5 (18 Kas başlık
  değişikliği tutuyor). İlçe sayfaları henüz ilk 1000 sayfada yok (yeni). SEO denetimi
  (claude-seo, 25 Kas) kullanım limitine takıldı; yalnız findings/schema.md tamamlandı.
- 2026-12-01: **Çapraz iç bağlantılar** (kullanıcı onayıyla): şehir mesafe tablosu sayfalarına
  "X'e yakın yerler: günübirlik rotalar →" (günübirlik sayfası olan şehirlerde), ilçe sayfalarına
  bağlı şehrin günübirlik + mesafe tablosu bağlantıları. Başlık/açıklama değişmedi, rota (A/B)
  sayfalarına dokunulmadı. Ölçüm: ~2 hafta sonra günübirlik ve mesafe tablosu sayfalarının GSC'de
  görünen sayfa sayısı (önce: 24/78 ve 42/85) ve gösterimi.

- 2026-12-02 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde, çerez onayına bağlı). Cloudflare Pages son derleme başarılı (GitHub kontrolü, b8f63ab; eski Vercel kontrolü başarısız, etkisiz). GSC son 7 gün (11-24→11-30): 845 tık, ~666 B gösterim, TO %0,13, konum 7,2→6,9; tık 98→145-147/gün, gösterim 88 B→99-107 B/gün — yükseliş sürüyor, AdSense sonrası düşüş yok. **İlçe rehberi ölçümü (planlanan tarih):** /tr/bolgeler/marmara/istanbul/* 28 günde 49 gösterim, 0 tık, ort. konum 56 (Adalar 15 / 60,5; Beşiktaş 13 / 49,3; Fatih 9 / 42,2; Kadıköy 9 / 64,6; Beyoğlu 3 / 78,7; Üsküdar ve Sarıyer henüz yok). Önceki 257 gösterim/konum 65'e göre konum hafif iyi ama hacim çok düşük; karar: 3. parti (diğer büyükşehirler) şimdilik bekletilsin, 2026-12-16'da yeniden ölç. Yapılan: site değişikliği yok — madde 7 kullanıcı girdisi (GetYourGuide/Trip.com kimliği), 8-10 tarih (2026-12-08) bekliyor; dün çapraz iç bağlantılar yayınlandığı için aynı haftada ek SEO değişikliği de yapılmadı. Sıradaki: 2026-12-08 A/B ve günübirlik başlık değerlendirmeleri.

- 2026-12-03 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 669a18f; eski Vercel kontrolü başarısız, etkisiz). Çalışma ağacı `ogrenci-turlari` dalında bulundu (origin/main ile aynı commit), `cloudflare-statik`e geri alınıp origin/main'e fast-forward edildi. GSC son 7 gün (11-25→12-01): 879 tık, ~687 B gösterim, TO %0,13; 28 gün 2,48 B tık, 2,07 Mn gösterim, konum 7,2. Tık 100→132-147/gün, gösterim 86 B→99-109 B/gün; 1 Ara 109 B gösterimle rekor. Yükseliş sürüyor. Yapılan: site değişikliği yok — madde 7 kullanıcı girdisi (GetYourGuide/Trip.com kimliği), 8-10 tarih (2026-12-08) bekliyor. Sıradaki: 2026-12-08 A/B ve günübirlik başlık değerlendirmeleri; 2026-12-16 ilçe rehberi yeniden ölçümü.

- 2026-12-04 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 9bca7b2; Chrome'da Cloudflare oturumu kapalı, giriş ekranı çıktı; eski Vercel kontrolü başarısız, etkisiz). GSC yenilenmedi, son gün yine 12-01: son 7 gün (11-25→12-01) 879 tık, ~687 B gösterim, TO %0,13; 28 gün 2,48 B tık, 2,07 Mn gösterim, konum 7,2. Tık 100→132-147/gün, gösterim 86 B→99-109 B/gün; yükseliş sürüyor. Yapılan: site değişikliği yok — madde 7 kullanıcı girdisi (GetYourGuide/Trip.com kimliği), 8-10 tarih (2026-12-08) bekliyor. Sıradaki: 2026-12-08 A/B ve günübirlik başlık değerlendirmeleri; 2026-12-16 ilçe rehberi yeniden ölçümü.

- 2026-12-05 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 6834fbe; eski Vercel kontrolü başarısız, etkisiz). GSC son 7 gün (11-27→12-03): 946 tık, ~719 B gösterim, TO %0,13; 28 gün 2,7 B tık, 2,19 Mn gösterim, konum 7,2. Tık 116→127-159/gün (2 Ara 159 ile rekor), gösterim 96 B→98-109 B/gün; yükseliş sürüyor. Yapılan: site değişikliği yok — madde 7 kullanıcı girdisi (GetYourGuide/Trip.com kimliği), 8-10 tarih (2026-12-08) bekliyor. Sıradaki: 2026-12-08 A/B ve günübirlik başlık değerlendirmeleri; 2026-12-16 ilçe rehberi yeniden ölçümü.

- 2026-12-07 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, b4af3ea). GSC son gün 12-04 (kısmi: 100 tık, 47,9 B gösterim — eksik veri, düşüş sayılmadı). Tam günlerle son 7 gün (11-27→12-03): 946 tık, ~719 B gösterim, TO %0,13; 28 gün 2,74 B tık, 2,19 Mn gösterim, konum 7,2. Tık 116→127-159/gün, gösterim 96 B→97-109 B/gün; yükseliş yatay-yukarı sürüyor. Yapılan: site değişikliği yok — madde 7 kullanıcı girdisi (GetYourGuide/Trip.com kimliği), 8-10 tarih (2026-12-08 sonrası) bekliyor. Sıradaki: 2026-12-08'den sonra A/B ve günübirlik başlık değerlendirmeleri (GSC sayfa dışa aktarımı gerekir); 2026-12-16 ilçe rehberi yeniden ölçümü.

- 2026-12-07 (otomatik bakım, 2. çalışma): Sağlık temiz (tüm URL 200, yeni /tr/gunubirlik dahil ve sitemap'te; www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 21235a4; eski Vercel kontrolü başarısız, etkisiz). GSC son gün 12-05: son 7 gün (11-29→12-05) 876 tık, ~603 B gösterim; 28 gün 2,76 B tık, 2,18 Mn gösterim, konum 7,2. 4-5 Ara düşüşü sürüyor (100/66 tık, 47,9 B/33,7 B gösterim, TO %0,2, konum 8,0/7,3) — bilinen SERP daralması, site kaynaklı değil, geri alma yok. Yapılan: site değişikliği yok — bugün zaten /tr/gunubirlik ana sayfası (21235a4) yayınlandı (günde tek değişiklik kuralı); madde 7 kullanıcı girdisi, 8-10 tarih bekliyor. Sıradaki: 2026-12-08 sonrası A/B ve günübirlik başlık değerlendirmeleri (11-17→12-03 aralığıyla, 12-04 sonrası hariç); 2026-12-16 ilçe rehberi yeniden ölçümü.

- 2026-12-08 (otomatik bakım): Sağlık temiz (tüm URL 200, /tr/gunubirlik dahil; www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, d3e0b09; eski Vercel kontrolü başarısız, etkisiz). A/B kazananı B başlığı (rakamsız, "Yol Tarifi ve Yakıt Hesabı") bugün 09:16'da yayına girmiş, canlıda doğrulandı. GSC son gün 12-06: son 7 gün (11-30→12-06) 826 tık, ~525 B gösterim, TO %0,16; 28 gün 2,8 B tık, 2,16 Mn gösterim, konum 7,2. 4 Ara sonrası düşük gösterim sürüyor (12-06: 97 tık, 30 B gösterim, TO %0,32) — bilinen SERP daralması. Yapılan: madde 8 [x] işaretlendi (d3e0b09), madde 9 analiz edildi (günübirlik başlıkları gösterimi ~5 kat artırdı, kalıyor); bugün zaten B başlığı yayınlandığı için ek site değişikliği yok. Sıradaki: `net-cevap` dalı (2026-12-09 planlı), B başlığı etkisini ~2 hafta izle (12-04 sonrası SERP daralmasıyla karışık); 2026-12-16 ilçe rehberi yeniden ölçümü; madde 7 GetYourGuide/Trip.com kimliği bekliyor.

- 2026-12-09 (otomatik bakım): Sağlık temiz (tüm URL 200, /tr/gunubirlik dahil; www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, fa5abf7; eski Vercel kontrolü başarısız, etkisiz). GSC son gün 12-07: son 7 gün (12-01→12-07) 755 tık, ~453 B gösterim, TO %0,17, konum ~7,0-7,4; 4 Ara sonrası düşük gösterim sürüyor (5-7 Ara: 66/97/74 tık, 34 B/30 B/27 B gösterim) — bilinen SERP daralması, 12-07 kısmi olabilir. Yapılan: planlı `net-cevap` dalı yayınlandı (b45a2cf + a14f2b7) — /tr/mesafe/[çift] sayfalarında H1 altında tek cümlelik iki yönlü net cevap ("X ile Y arası karayoluyla N km; arabayla molasız yaklaşık S sürer. Y'den X'e dönüş yolu da yaklaşık aynı mesafededir."), sayılar kutucuklarla aynı gerçek veri; "aynı" → "yaklaşık aynı" (SSS ile tutarlı). Başlık/açıklama değişmedi. Build 8.819 dosya; canlıda doğrulandı. Madde 7 kullanıcı girdisi (GetYourGuide/Trip.com kimliği) beklediği için atlandı. Ölçüm: ~2 hafta sonra (2026-12-23) rota sayfalarında TO/konum ve AI Bakışı'nda alıntı; B başlığı (12-08) ile etkisi karışık, 12-04 sonrası SERP daralmasını hesaba kat. Sıradaki: 2026-12-16 ilçe rehberi yeniden ölçümü; madde 10 (veriyle içerik fikirleri) için GSC sorgu dışa aktarımı.
- 2026-12-09 (elle, kullanıcı sorusu): "Düşüş reklamdan sonra mı oldu?" incelendi — hayır. Reklam değişiklikleri 12-02 akşamı (npa=1 herkese, ana sayfa/bölgeler/rehberler yükleyicisi); AdSlot mesafe, günübirlik, bölgeler, havalimanı vb. sayfaların hepsinde aynı. GSC 6–8 Ara vs 30 Kas–2 Ara: /tr/mesafe gösterim 311 B → 74 B (%24), konum aynı (ör. ankara-yalova 5,5 → 5,5); aynı reklamı taşıyan /tr/gunubirlik %140, /tr/bolgeler %153. Düşüş yalnızca "kaç km" sorgularında → Google SERP'i (yol tarifi kutusu + AI Bakışı) daralttı. Reklam kaldırmak çözüm değil. Madde 6b (hız, `hiz-gorsel`) 12-10'a eklendi.
- 2026-12-09: Madde 10 analizi (GSC, son 28 gün, ilk 1000 sorgu): gösterimin %99,5'i "kaç km/arası/yol tarifi" (648k);
  geri kalan küçük. Kalıplar: "X'e (en) yakın il(ler)" 386 sorgu/4.712 gösterim/28 tık/konum 5–7; "en uzak şehir" 61/742;
  havalimanı km 122/910 (konum ~9, sayfalar var); "gezilecek yerler" 70/148 (değmez). Yeni sayfa türü gerekmiyor; mevcut
  /tr/mesafe/sehir/X sayfasında il dışı yerlerin "en yakın" sayılması ve eksik tablolarda yanlış "en uzak" bulundu → madde 6d (12-14).
- 2026-12-10 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 33ba69d; eski Vercel kontrolü başarısız, etkisiz). GSC'de son gün hâlâ 12-07 (veri gecikmesi): son 7 gün (12-01→12-07) 755 tık, ~453 B gösterim, TO %0,2, konum 7,1; 28 gün 2,82 B tık, 2,14 Mn gösterim, konum 7,2. 4 Ara sonrası düşük gösterim sürüyor (bilinen SERP daralması), yeni gün verisi yok. Yapılan: madde 6b — `hiz-gorsel` dalı birleştirildi (b80a5cc): 102 kapak yerel WebP (480/720/960), og:image mutlak URL, /img/kapak/* 30 gün önbellek. tsc/eslint temiz, build 9.127 dosya; canlıda doğrulandı. Not: layout'ta Wikimedia `dns-prefetch` duruyor (preconnect kalktı; durak görselleri hâlâ Wikimedia'dan, zararsız). Sıradaki: 2026-12-11 İstanbul şehir sayfasında Lighthouse mobil LCP ölçümü (önce 6,2 sn); 2026-12-12 madde 6c (`veri-tarihi`); 2026-12-14 madde 6d; madde 7 affiliate kimliği bekliyor.
- 2026-12-11 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 6460d83; eski Vercel kontrolü başarısız, etkisiz). GSC son gün 12-09: son 7 gün (12-03→12-09) 612 tık, ~295 B gösterim, TO %0,21, konum ~7,1-7,6 (8 Ara 7,6; 9 Ara 7,1); 7-9 Ara günlük 74 tık, 27-31 B gösterim — 4 Ara sonrası düşük seviye dengelendi, yeni düşüş yok. 28 gün 2,86 B tık / 2,1 Mn gösterim / konum 7,2. Yapılan: kod değişikliği yok — açık maddelerin hepsi tarihli (6c 12-12, 6d 12-14, 6f 12-15, 6e 12-21) ya da kullanıcı girdisi bekliyor (7). Planlı ölçüm yapıldı: İstanbul şehir sayfası mobil LCP 2,3 sn (önce 6,2 sn), performans 97 — 6b (yerel WebP) işe yaradı. Sıradaki: 2026-12-12 madde 6c (`veri-tarihi`).
- 2026-12-11: 6f (kapak-yenile) kullanıcı isteğiyle 15 Aralık yerine bugün yayınlandı (56c609e): 19 kapak Commons gerçek fotoğraf, şehir/ilçe kapağında fotoğrafçı ve lisans.
- 2026-12-12 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 21e9730; eski Vercel kontrolü başarısız, etkisiz). GSC bu çalışmada okunamadı: Claude in Chrome bağlı değildi (son bilinen: 12-03→12-09 612 tık, ~295 B gösterim, TO %0,21). Yapılan: madde 6c — `veri-tarihi` dalı birleştirildi (d6be908): /tr/mesafe/[çift] net cevabının altında "Kaynak: … OpenStreetMap yol ağı üzerinde OSRM … · Veri tarihi: 1 Ekim 2026" (`<time dateTime="2026-10-01">`, sitemapDates.json'dan). Başlık/açıklama değişmedi. tsc/eslint temiz, build 9.127 dosya; canlıda doğrulandı. Sıradaki: 2026-12-14 madde 6d (`en-yakin-iller`); 2026-12-21 madde 6e; 2026-12-23 net cevap/B başlığı ölçümü; madde 7 affiliate kimliği bekliyor.
- 2026-12-13 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, cea87dc). GSC son gün 12-11: son 7 gün (12-05→12-11) 578 tık, ~223 B gösterim, TO %0,26, konum 7,0-7,6; gösterim toparlanıyor (7 Ara 26,5 B → 11 Ara 37,8 B; tık 74 → 102), konum 7,0. 28 gün 2,89 B tık / 2,05 Mn gösterim / konum 7,2. Yapılan: kod değişikliği yok — açık maddeler tarihli (6d 12-14, 6e 12-21) ya da kullanıcı girdisi bekliyor (7). Sıradaki: 2026-12-14 madde 6d (`en-yakin-iller`).
- 2026-12-13 (kullanıcı isteği, elle): Site düzeni toplu güncellemesi (`site-duzen`; kullanıcı "hepsi tek seferde şimdi" dedi). Marka adı "Yol Defteri" olarak kaldı (kullanıcı kararı). Yapılan: çerez metninde "(varsa)" yerine Google Analytics ve AdSense açıkça yazıldı (5 dil); bülten metni, "Mezopotamya" ve ana sayfa H2'deki "85 şehir" yerine "85 destinasyon" (meta description değişmedi); footer Keşfet / Araçlar / Kurumsal olarak 3 sütuna bölündü ve Turlar eklendi; masaüstü menüye Havalimanı, mobil menüye Turlar ve Kayıtlarım eklendi; ana sayfaya arama kutusu (iki şehir yazınca mesafe sayfası önerir); "Karadeniz ile başla" yerine "Mesafe & Rota Hesapla" (/mesafe); hızlı şeritte Plaka Kodları yerine Gezi Rehberleri; şehir kartlarında etiketli rozetler (Durak · Bütçe · Yöresel Lezzet); popüler mesafeler 6 ulusal (İstanbul–İzmir/Ankara/Antalya, Ankara–Antalya, Bursa–İstanbul, Bodrum–İzmir) + 6 GSC çifti; listenin üstüne "Nereden → Nereye" seçici; rehber kartlarında rozetler (gün, tek km, okuma süresi); ana sayfadaki tur kutusu artık bitmemiş ilk tarihi gösteriyor. Eklenmeyenler: SearchAction (arama sonuçları sayfası yok), dil seçiciyi gizleme (5 dil yayında; iki kopya yalnızca farklı ekran boyutları için). Şablon denetimi (İzmir, İstanbul–İzmir, bir rehber): tek H1, canonical ve hreflang doğru, JSON-LD yerinde, boş alt metinler yalnızca yazılı bağlantı içindeki küçük resimler. tsc temiz; değişen dosyalarda yeni lint hatası yok (CookieConsentBanner'daki set-state-in-effect hatası eskiydi); build başarılı. Ölçüm notu: 16 ve 23 Aralık ölçümlerinde ana sayfa ve iç link etkisi bu değişiklikle karışır.
- 2026-12-13 (kullanıcı isteği, elle, ek düzeltme): Yeni tasarım/SEO değişikliği yok. (1) Çeviri: footer sütun başlıkları ve bağlantıları, bülten başlığı/yer tutucu/onay cümlesi, telif satırı (ru), görsel kaynak notu (ru), menüdeki "Havalimanı" ve "Tüm Bölgeler" artık 5 dilde (locales/*.json `footer` ve `nav.airports`/`nav.allRegions`); ana sayfa şehir kartında "Bütçe:" etiketi tüm dillerde. Ana sayfa arama kutusu, Nereden → Nereye ve rehber rozetleri bilinçli olarak yalnızca TR bölümlerinde. (2) Ana sayfa tur kutusu tarihi `TourNextDate` istemci bileşenine taşındı: derlemedeki tarih basılır, tarayıcı bugüne göre bitmemiş ilk tarihi seçer (useSyncExternalStore, hidrasyon uyumsuzluğu yok). (3) Masaüstü menüye Turlar eklendi. Ölçüm: 1024 px'te menü Havalimanı eklenmesiyle zaten 22 px taşıyordu (Turlar ile 103 px); 1024-1279 px arasında menü ikonları gizlenip aralık 16 px'e indirildi, taşma kalmadı (tr/de/ru/ar 1024 px ve tr 1280 px ölçüldü). Değişen dosyalarda eslint temiz, tsc temiz, build başarılı.
- 2026-12-14 (kullanıcı isteği, elle, `kalite-turu` dalı): Teknik kalite turu, 5 faz ayrı commit. Başlık/URL/ana sayfa yerleşimi ve aktif deneyler değişmedi (16/23 Aralık ölçümleri için). (1) d5e1d39: hidrasyon uyarıları sıfır (yakıt hesaplayıcı paylaşım adresi canonical'dan, telif yılı, localStorage okuyan 8 bileşen useSyncExternalStore'a); lint 551 → 0 (~500'ü .wrangler üretilmiş dosyalarıydı, yok sayıldı), tsc 0. Sahte "dolgu mekân" üreticisi (zaten kapalıydı) koddan silindi. (2) 823c91b: 1024-1279 px menüde arama ikon + açılır satır; 375/768/1024/1280/1440 px'te tr/de/ar/ru taşma yok (ru uzun başlık 11 px taşıyordu → başlıklarda kelime kırma); Arapçada 14 ok ikonu ve metin okları aynalanır; 89 "TR değilse İngilizce" arayüz metni locales `ui` bölümüne taşındı, de/ar/ru artık kendi dilinde. (3) 2097279: şehir hero'su sunucu bileşeni (LCP başlığı hidrasyondan bağımsız). Elle reklam kutusu yok (yalnızca Auto Ads), görsel öncelikleri zaten doğruydu. (5) 02756cb: 404 sayfası 5 dilde (arama + popüler şehir ve mesafeler, dil adresten okunur), Kayıtlarım boş durumunda "Nasıl çalışır?", kaydet düğmelerinde 5 dilli aria-label, metin kontrastı text-ink/35-60 → /65 (AA).
  (4) SEO denetimi (out/, 8.746 HTML; 1.910 dizine açık): eksik title/description/canonical/hreflang/x-default/og:image/twitter:card 0; yinelenen title 0, description 0; hreflang karşılıksız 0; geçersiz JSON-LD 0; H1 sayısı hatalı 0; sitemap 1.909 URL, hiçbiri noindex değil, hepsi dosyada var. Tek bulgu: /tr/bolgeler ve /tr/hakkimizda'da h1 → h3 atlaması.
  **4 il raporu (değişiklik yok):** Muğla, Nevşehir, Bartın, Karabük'ün kendi il sayfası yok; Bodrum/Marmaris/Fethiye (+Dalyan, Datça, Göcek… mesafe çiftleri), Kapadokya, Amasra ve Safranbolu sayfalarıyla karşılanıyor, plaka/il kodu eşlemesi var. Bu illerin adıyla gelen sorgular ("muğla gezilecek yerler", "nevşehir arası kaç km") bu sayfalara düşüyor; il sayfası açmak yeni URL demek → 23 Aralık sonrası, GSC sorgu hacmine bakılarak karar.
  **İç linkleme raporu (değişiklik yok; yalnızca <main> içi bağlantılar sayıldı):** mesafe 1.462 sayfa, ortanca 9 gelen bağlantı, 31'i sıfır — hepsi tatil beldesi × uzak il çiftleri (gaziantep-kemer, samsun-side, istanbul-side, istanbul-manavgat, adana-turgutreis…), yalnızca sitemap'ten ulaşılıyor. İlçe rehberleri (bolgeler/…/ilçe, 21 sayfa) ortanca 3, 9'u ≤2. Rehberlerden 5'i ≤2. /tr/plaka-kodlari, /tr/muzeler, /tr/plajlar, /tr/yoresel-lezzetler ana içerikten 0-1 bağlantı alıyor (yalnızca menü/footer).
  **Ölçüm Sonrası (23 Aralık+) öneri listesi:** a) 31 yetim mesafe sayfasına ilgili belde ve il sayfalarından bağlantı (ya da gereksizse sitemap dışı bırakma kararı); b) ilçe rehberlerine şehir sayfasında görünür "İlçeler" kutusu; c) /tr/bolgeler'de bölge kartı başlıkları h3 → h2 (hub sayfa, başlık yapısı) ve Hakkımızda değer kutuları; d) plaka-kodları/müzeler/plajlar/yöresel-lezzetler için ilgili şehir sayfalarından bağlam içi bağlantı; e) Muğla/Nevşehir/Bartın/Karabük il sayfası kararı (GSC verisiyle); f) yasal sayfaların (gizlilik, çerez, kullanım şartları) de/ar/ru çevirisi — hukuki metin, kullanıcı onayıyla; g) TourPromoBand sunucu anlık görüntüsü derleme tarihine bağlansın (tur bitip derleme yoksa bant geç kaybolur, küçük CLS).
- 2026-12-14 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, b629170; eski Vercel kontrolü başarısız, etkisiz). GSC son gün 12-12: son 7 gün (12-06→12-12) 613 tık, ~230 B gösterim, TO %0,27; günlük gösterim toparlanıyor (7 Ara 26,5 B → 12 Ara 41,4 B; tık 74 → 101). 28 gün 2,9 B tık / 2,02 Mn gösterim / konum 7,2. Yapılan: madde 6d — `en-yakin-iller` dalı birleştirildi (b3e0bf2, çakışma yok): /tr/mesafe/sehir/X'te H1 altında il bazında "karayoluyla en yakın iller" cümlesi (Konya: Karaman 111 km, Aksaray 152 km, Afyonkarahisar 227 km, Nevşehir (Kapadokya) 234 km, Isparta 241 km), SSS "en yakın il", eksik tablolarda "en uzak" gizli (Diyarbakır'da yok). Başlık/açıklama değişmedi. Not: gece 01:03'te yayınlanan `kalite-turu` teknik (başlık/URL değişmeden) olduğu için 6d bugün uygulandı. tsc/eslint temiz, build 9.130 dosya; canlıda doğrulandı (Cloudflare yayını ~15 dk sürdü). Ölçüm: 2026-12-28 "*yakın" sorguları (öncesi 28 tık/4.712 gösterim). Sıradaki: 2026-12-16 ilçe rehberi yeniden ölçümü; 2026-12-21 madde 6e; 2026-12-23 net cevap/B başlığı ölçümü ve kalite turu sonrası listesi; madde 7 affiliate kimliği bekliyor.
- 2026-12-15 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 2a19837). GSC yenilenmedi, son gün yine 12-12: son 7 gün (12-06→12-12) 613 tık, ~230 B gösterim, TO %0,27; günlük gösterim toparlanıyor (7 Ara 26,5 B → 12 Ara 41,4 B; tık 74 → 101). 28 gün 2,9 B tık / 2,02 Mn gösterim / konum 7,2. Yapılan: kod değişikliği yok — açık maddeler tarihli (6e 12-21) ya da kullanıcı girdisi bekliyor (7: GetYourGuide/Trip.com kimliği); dünkü 6d etkisi ölçülürken ek SEO değişikliği de yapılmadı. Sıradaki: 2026-12-16 ilçe rehberi yeniden ölçümü; 2026-12-21 madde 6e; 2026-12-23 net cevap/B başlığı ölçümü ve kalite turu sonrası listesi.
- 2026-12-16 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 666eb01). GSC son gün 12-14: son 7 gün (12-08→12-14) 657 tık, ~285,6 B gösterim, TO %0,23; gösterim toparlanması hızlandı (8 Ara 28 B → 13 Ara 51 B → 14 Ara 60,7 B; tık 74 → 118). 28 gün 2,92 B tık / 1,98 Mn gösterim / konum 7,2. **İlçe rehberi yeniden ölçümü (planlı):** /tr/bolgeler/marmara/istanbul/* 28 günde 254 gösterim (12-02'de 49), 0 tık, ort. konum 44,6 (önce 56): Adalar 99 / 51,2; Sarıyer 54 / 18,3; Kadıköy 31 / 51,9; Fatih 30 / 41,4; Beşiktaş 22 / 47,4; Beyoğlu 18 / 76,7; Üsküdar hâlâ yok. Hacim ~5 kat, konum iyileşiyor ama ilk sayfaya yalnızca Sarıyer yaklaştı ve tık yok → karar: 3. parti (diğer büyükşehirler) hâlâ bekletilsin; 23 Aralık sonrası listesindeki (b) "şehir sayfasında İlçeler kutusu" önce yapılsın, 2026-12-30'da yeniden ölç. Yapılan: kod değişikliği yok — açık maddeler tarihli (6e 12-21) ya da kullanıcı girdisi bekliyor (7: GetYourGuide/Trip.com kimliği). Sıradaki: 2026-12-21 madde 6e; 2026-12-23 net cevap/B başlığı ölçümü ve kalite turu sonrası listesi; 2026-12-28 "*yakın" ölçümü.
- 2026-12-17 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 828e0f9). **Not:** 02:37'de main'e elle 2 commit geldi (67fa90e teknik SEO/JSON-LD/marka "Yol Defterim"/ana sayfa-bölge-şehir-ilçe-günübirlik-mesafe hub başlık ve açıklama üreticileri, izmir/cesme ve antalya/kas → şehir rehberi 301, sitemap düzeni; 828e0f9 sitemap lastmod) — dal fast-forward edildi, çakışma yok. Bu geniş başlık değişikliği 12-17 sonrası GSC karşılaştırmalarını (6d "*yakın" 12-28, 23 Aralık ölçümleri) etkiler; değerlendirmede 12-16 ve öncesini taban al, 12-17+ etkisini ayrı oku. GSC son gün 12-15: son 7 gün (12-09→12-15) 729 tık, ~337,7 B gösterim, TO %0,22; toparlanma sürüyor (9 Ara 31,2 B → 15 Ara 80,1 B gösterim; tık 74 → 146). 28 gün 2,98 B tık / 1,99 Mn gösterim / konum 7,2. Yapılan: kod değişikliği yok — açık maddeler tarihli (6e 12-21) ya da kullanıcı girdisi bekliyor (7); bugün zaten büyük bir SEO yayını çıktığı için ek değişiklik yapılmadı. Sıradaki: 2026-12-21 madde 6e; 2026-12-23 net cevap/B başlığı ölçümü ve kalite turu sonrası listesi; 2026-12-28 "*yakın" ölçümü.
- 2026-12-18 (otomatik bakım): Sağlık temiz (tüm URL 200, www 301, API 200; GA4 kimliği JS paketinde). Cloudflare Pages son derleme başarılı (GitHub kontrolü, 7d2bb46). GSC son gün 12-16: son 7 gün (12-10→12-16) 840 tık, ~399 B gösterim, TO %0,21; toparlanma hızlandı (10 Ara 35,4 B → 16 Ara 92,6 B gösterim; tık 91 → 185, 16 Ara rekor tık). 28 gün 3,07 B tık / 2,01 Mn gösterim / konum 7,1. Not: 12-17 geniş başlık/açıklama yayını (67fa90e) etkisi henüz veride yok. Yapılan: kod değişikliği yok — açık maddeler tarihli (6e 12-21) ya da kullanıcı girdisi bekliyor (7: GetYourGuide/Trip.com kimliği); 12-17 yayınının etkisi ölçülürken ek SEO değişikliği yapılmadı. Sıradaki: 2026-12-21 madde 6e; 2026-12-23 net cevap/B başlığı ölçümü ve kalite turu sonrası listesi; 2026-12-28 "*yakın" ölçümü.
