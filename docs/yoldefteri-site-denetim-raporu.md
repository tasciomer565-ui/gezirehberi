# Yol Defteri — Site Denetim Raporu

**Test edilen sayfalar:** Ana sayfa, /bolgeler, /bolgeler/karadeniz/amasra, /bolgeler/ege, /bolgeler/ege/cesme, /hakkimizda, /iletisim, /gizlilik-politikasi
**Yöntem:** Gerçek kullanıcı gibi sayfa sayfa gezinme + kod/meta veri incelemesi + sektör standartlarıyla (Lonely Planet, TripAdvisor, Culture Trip, GoTürkiye, Gezimanya tarzı rakipler) kıyaslama.
**Not:** "100 popüler site" ifadesiyle tek tek 100 siteye tıklayıp rapor çıkaramadım (bu oturumda gerçekçi değil), ama bu kategorinin lider oyuncularındaki yerleşik best-practice'leri bildiğim kadarıyla eksik/öneri bölümüne yansıttım. Site testi kısmı ise gerçek, canlı sayfalardan çıkan somut bulgulardır.

---

## 🧭 UYGULAMA SIRASI VE ÇALIŞMA KURALI (Claude Code bu bölümü mutlaka okumalı)

### ⚠️ SABİT KURAL — HER MADDEDEN ÖNCE OKU
1. Aşağıdaki sırayı takip et, maddeleri sırayla uygula.
2. **Her maddeyi uyguladıktan hemen sonra, o maddeyle ilgili sayfayı/özelliği gerçekten test et** (ilgili URL'i aç, ilgili işlevi çalıştır, sonucu gözle doğrula). Varsayımla "çalışıyor olmalı" deyip geçme.
3. **Test sırasında en ufak bir sorun, beklenmeyen davranış, hata mesajı veya belirsizlik görürsen DUR.** Sıradaki maddeye geçme. Durumu net şekilde bize (kullanıcıya) bildir: ne yapmaya çalıştın, ne bekliyordun, ne oldu. Onay/yönlendirme gelmeden devam etme.
4. **Bazı maddeler gerçek bilgi, hesap onayı, API anahtarı veya kullanıcı kararı gerektirir — bunlar aşağıda `[B]` işaretiyle gösterildi.** Bir `[B]` maddesine geldiğinde durup ihtiyaç duyduğun bilgiyi/onayı bizden istemen **beklenen ve doğru davranıştır — bu bir eksiklik, hata veya "işi yarım bırakma" değildir.** Yanlış olan, o bilgiyi uydurmak, varsayılan/sahte bir değerle doldurup devam etmektir — bu tam olarak bu projede düzeltmeye çalıştığımız hatanın (şablon/sahte veri) kendisini yeniden üretmek olur. `[B]` maddesinde bekleyecek bir şey yoksa (örn. sadece "bu bilgiyi teyit eder misiniz" diye sorup devam edilebiliyorsa) bunu belirt; gerçekten bloklayıcıysa (örn. API anahtarı olmadan kod çalışmaz) orada tamamen dur.
5. Bir madde diğerine bağımlıysa (örn. madde 53-60 için gerçek bir API anahtarı gerekiyor) bu bağımlılık aşağıda ayrıca not edildi — sıralamayı bu yüzden değiştirme, bağımlılığı bekle.

### Uygulama Sırası (fazlar halinde, her faz kendi içinde sıralı)

**Faz 1 — Teşhis ve kritik buglar:** 1 (önce gerçek nedeni bul, sonra düzelt, sonra test et) → 145 (404 testi) → 139-140 (login sistemi ve FAQ kaynağını incele) → 4 → 6 → 5 → 7 `[B — gizlilik/login sisteminin gerçek durumu bize sorulmalı]` → 8
**Faz 2 — Temel doğru bilgiler:** 2 `[B — gerçek telefon numarasını bizden iste]` → 3 `[B — gerçek adresi bizden iste]`
**Faz 3 — SEO teknik borç:** 9 → 10 → 11 → 12 → 13 → 14 → 16 → 17 → 187-202
**Faz 4 — UX/Navigasyon:** 18-27
**Faz 5 — Güven/hukuki:** 28 `[B — marka/domain kararı bizim vereceğimiz bir şey]` → 29 `[B — görsel telifi/lisans kararı]` → 30 → 31 `[B — editör süreci gerçekten var mı, bize sor]`
**Faz 6 — Mesafe/Harita:** 53-60 `[B — Mapbox/Google API anahtarı bizden gelecek, bu olmadan bu fazı bitirme]`
**Faz 7 — Tasarım (animasyonsuz, madde 61-104):** 61-104 (özellikle 62 `[B — orijinal görsel teminini bizden iste]`)
**Faz 8 — İçerik zenginleştirme:** 146-154 → 155-163 (155 `[B — dizi çekim yeri verisi gerçek kaynaktan doğrulanmalı]`) → 164-171 (gerçek kamp verisi `[B]`) → 203-214 → 215-239 → 268-279
**Faz 9 — Uluslararası SEO:** 105-119 (çeviri taslağını Claude Code yazabilir, ama 105-109'daki nihai çeviri kalitesi `[B — native konuşmacı onayı istenmeli]`) → 120-121 → 110-113 `[B — Search Console/domain doğrulama adımı bizim onayımızı gerektirir]` → 181-186 `[B — Yandex Webmaster hesap doğrulaması]`
**Faz 10 — Büyüme/dağıtım (çoğunlukla `[B]` — insan/pazarlama emeği):** 82-85 → 91-95 (94 hariç hepsi kod, `[B]` kısmı sadece AdSense onayı: madde 134) → 86-90 `[B]` → 122-130 `[B]` → 240-254 `[B — affiliate başvuruları ve sosyal hesaplar bizim açacağımız şeyler]`
**Faz 11 — Erişilebilirlik/güvenlik/analitik:** 255-263 → 264-267 `[B — GA4/Search Console/Clarity hesaplarının açılması bizden]`
**Faz 12 — Kalan doğrulamalar:** 131 → 132 `[B — hukuki onay bizden istenmeli]` → 133-134 `[B — hesap açma/AdSense onayı bizden]` → 135-138 → 141-144

### ✅ İlerleme Durumu

**Faz 1 — TAMAMLANDI ve doğrulandı (hem tarayıcı hem curl ile):**
- Madde 1: SSR'a taşındı, ham HTML'de artık liste dolu geliyor.
- Madde 145: zaten sorunsuzdu, ek işlem gerekmedi.
- Madde 5: FAQ cevapları artık her zaman DOM'da, CSS ile aç/kapa.
- Madde 6: Gün 2/3 detayları artık SSR'da görünür, aynı desenle çözüldü.
- Madde 7 / 139-140: Sahte/güvensiz giriş sistemi tamamen kaldırıldı, hesapsız localStorage tabanlı basit isim sistemine geçildi — gizlilik politikasıyla artık gerçekten tutarlı.
- Madde 4: Hava durumu iç-tutarlılığı düzeltildi (sıcaklık-koşul uyumsuzluğu giderildi); uzun vadeli not (aylık iklim ortalamasına geçiş) kod içine bırakıldı, ileride ele alınacak.
- Madde 8: KVKK onay checkbox'ı hem bültende hem iletişim formunda eklendi, mevcut Gizlilik Politikası'ndaki KVKK bölümüne bağlandı.
- Bonus bulgu: Harita `BAILOUT_TO_CLIENT_SIDE_RENDERING` izi hata değil, Leaflet'in bilinçli `ssr:false` kullanımı — dokunulmadı, doğru.

**Sıradaki:** Faz 2 (madde 2-3, telefon/adres — `[B]`, kullanıcıdan bilgi bekleniyor).

**Faz 2 — TAMAMLANDI (kullanıcı bilgi sağladı, kod güncellendi ve doğrulandı):**
- Telefon: `+90 555 166 33 80`
- Adres: şehir düzeyinde, "Çanakkale, Türkiye" (tam adres bilinçli olarak paylaşılmadı, gizlilik tercihi)
- Değişiklik sadece `ContactForm.tsx`'te gerekliydi — 39 dosya taranıp footer/JSON-LD/meta veride başka sahte şirket bilgisi olmadığı doğrulandı. Curl + tarayıcı ile test edildi, eski sahte veri hiçbir yerde kalmamış.

**Faz 3 — TAMAMLANDI (bonus bulgularla birlikte):**
- Madde 10-13: Paylaşımlı `buildPageSocialMeta()` helper'ı yazıldı, tüm sayfalara (bölgeler, hakkımızda, iletişim, gizlilik, çerez, şehir/ilçe/bölge) doğru og:url/twitter etiketleri eklendi.
- Madde 11: `/bolgeler` sayfasına canonical eklendi.
- Madde 12: Title tekrarı ("Bölgeler \| Yol Defteri \| Yol Defteri") kök nedeniyle düzeltildi.
- Madde 9: **Canlı sitede doğrulandı — production gerçekten `www.yoldefterim.com.tr` üzerinden serviste** (web-fetch ile teyit edildi, www'suz istek www'ya yönleniyor). `SITE_URL` sabiti www'lı olacak şekilde güncellenmeli.
- Madde 14: Kök neden bulundu ama düzeltilemedi — Next.js'in kendi framework içi (`node_modules`) mekanizması, uygulama kodundan kaynaklanmıyor, kapsam dışı bırakıldı (doğru karar).
- Madde 16: Bonus bulgu — sitemap.xml'de ~1300+ sahte/yinelenen `?tab=` URL'i bulundu ve temizlendi (tab parametresi zaten hiç okunmuyordu).
- Madde 17/187-190/193-194: TouristAttraction, Organization, WebSite şemaları eklendi. SearchAction bilinçli olarak eklenmedi (gerçek bir arama sonuç sayfası olmadığı için "sahte veri" olurdu — doğru karar).
- Kapsam dışı bırakılanlar (doğru gerekçeyle): 191 (gerçek yorum sistemi bekliyor), 192 (gerçek lisans verisi gerekiyor), 195-200 (ayrı bir Lighthouse/performans işi, madde 135), 201 (mevcut değerler zaten makul).

**Faz 4 — TAMAMLANDI:**
- Madde 18: Mobil arama kutusu eklendi (masaüstünde zaten vardı, mobilde erişilemiyordu).
- Madde 19: Header'daki 3 bölgelik eksik menü, tüm 7 bölgeyi listeleyen dropdown'a çevrildi.
- Madde 20: Görsel breadcrumb bileşeni eklendi (önceden sadece görünmez JSON-LD vardı).
- Madde 21, 26, 27: İncelendi, zaten sorunsuz/doğru çalışıyor — düzeltme gerekmedi.
- Madde 23-25: Bilinçli olarak dokunulmadı (kod hatası değil, tasarım/ürün kararı — SABİT KURAL gereği doğru).
- **Madde 22 — büyük keşif:** "Tek dil var" tespiti yanlış çıktı, ama daha ciddi bir sorun bulundu → bkz. madde 283 (sahte çok dillilik: route/hreflang/sitemap var ama içerik çevrilmemiş, `lang="en"` sayfalar Türkçe içerik gösteriyor).

**Ara adım — çeviri sorunu için karar verildi:**
- Kısa vadeli önlem (uygulandı): `/en`, `/de`, `/ar` sayfalarına geçici `noindex` + hreflang'den bu diller geçici çıkarılıyor, gerçek çeviri gelince kaldırılacak.
- Uzun vadeli çözüm için karar: **DeepL (EN/DE, kalite önceliği) + Google Cloud Translation API (AR, DeepL desteklemiyor)**, build-time/batch çeviri + önbellek mimarisi, sadece curated veri (madde 34'teki sahte/placeholder 500 kayıt değil, gerçek ~10 kayıt/şehir) çevrilecek. Bu, API hesabı/ödeme gerektiren `[B]` bir görev — ayrı, takip edilen bir iş kalemi olarak zamanlaması sonraya bırakıldı (Faz 9 civarı).

**Faz 5 — TAMAMLANDI (28 ve 31 dahil, kullanıcı kararı verildi):**
- Madde 30: Gerçek, işlevsel bir çerez onay banner'ı eklendi — "Kabul Et"/"Reddet" eşit ağırlıkta (GDPR uyumlu, karanlık desen yok), tercih localStorage'da saklanıyor. AdSense/GA ileride eklenince kullanılacak `hasAnalyticsConsent()` altyapısı da hazırlandı.
- Bonus düzeltme: Test sırasında framer-motion animasyonunun bu ortamda donduğu (buton görünmez ama tıklanabilir kalıyor) tespit edildi, daha önce FAQ/gün kartlarında kullanılan güvenli CSS deseniyle değiştirildi — iyi bir tutarlılık örneği.
- Madde 143 (çerez politikasının kendi kendini yalanlayan cümlesi): düzeltildi, artık gerçek onay mekanizmasını doğru anlatıyor.
- Madde 29: Kod tabanında gerçek fotoğrafçı/lisans verisi hiç tutulmadığı için sahte per-görsel atıf uydurulmadı (doğru karar) — bunun yerine footer'a dürüst, genel bir kaynak notu eklendi ("Wikimedia Commons ve Unsplash kaynaklıdır"). Tam çözüm değil ama en azından "kaynak hiç yok" riski azaltıldı.
- Madde 28 `[B]`: Marka/domain kararı, kodla ilgisi yok — kullanıcı kararı verildi: gerçek 24 saatlik SLA yok, `ContactForm.tsx`'teki iddia taahhütsüz bir ifadeye çevrildi.
- Madde 31: Karar verildi ve uygulandı (yukarıya bakınız).

**Faz 6 — TAMAMLANDI (madde 53-60, tam kapsam):**
- Madde 58-59: "Yol Tarifi Al" (durak başına) ve "Tüm Rotayı Google Maps'te Aç" (gün başına) butonları eklendi — tamamen ücretsiz, API anahtarı gerektirmeyen Google Maps URL şeması, ulaşım modu otomatik seçiliyor.
- Madde 53: Koordinat altyapısı zaten mevcuttu, ek iş gerekmedi.
- Madde 54-57: Kullanıcı Mapbox hesabı açıp token sağladı. Server-side `/api/directions` route'u yazıldı (token gizli tutuluyor, `NEXT_PUBLIC_` öneki yok — tarayıcıya sızmıyor), 24 saatlik cache eklendi (ikinci istekte `cached:true` doğrulandı). Gerçek Mapbox verisiyle test edildi (Amasra→İstanbul: 428.3 km, ~5.7 saat — gerçekçi sonuç). Fallback mekanizması (madde 57) da doğrulandı: API başarısız olursa haversine tahminine dönüp "(yaklaşık)" etiketi gösteriyor, gerçek veri geldiğinde otomatik kayboluyor.
- Güvenlik: `.gitignore`'da `.env*` zaten vardı, token commit riski yok.

**Sıradaki:** Faz 7 (madde 61-104, animasyonsuz/statik premium tasarım).

**Faz 7 — TAMAMLANDI:**
- Bonus bulgu ve düzeltme: `globals.css`'te bölgeye özel renk paleti dark mode ile birleştiğinde çalışmıyordu — `:root[data-theme="dark"] [data-region="X"], @media (...) {...}` şeklindeki 7 kural geçersiz CSS'ti (seçici listesine virgülle `@media` bağlanamaz), tarayıcı tüm kuralı görmezden geliyordu. İki ayrı geçerli bloğa bölünerek düzeltildi, tarayıcıda doğrulandı (Karadeniz artık dark mode'da doğru yeşile geçiyor).
- Madde 64/101 (dark mode), 96 (bölgeye özel statik palet, düzeltmeden sonra), 99 (self-host tipografi), 65/102 (sadece hover'da kısa geçişler): İncelendi, zaten doğru/mevcut — ek iş gerekmedi.
- Madde 96 tamamlama: `/bolgeler/[region]` sayfasında eksik olan `data-region` attribute'u eklendi.
- Madde 98: Jenerik emoji (🏨🍽️📍🍴), sitede zaten kullanılan tutarlı lucide çizgi ikonlarıyla değiştirildi — tam istenen "bölgeye özel illüstre ikon seti" değil (bu gerçek bir tasarım/illüstrasyon işi, `[B]`), ama iyi bir ara adım.
- Kapsam dışı bırakılanlar (gerçek görsel/tasarım varlığı gerektiriyor, doğru karar): 62 (orijinal fotoğraf), 97 (color grading), 63/100 (whitespace, sübjektif), 103 (skeleton loading, büyük refactor), 104 (performans bütçesi, bir süreç maddesi).

**Faz 8 — KISMEN TAMAMLANDI (kod/altyapı kısmı bitti, içerik üretimi ayrı bir aşama olarak bekliyor):**
- Madde 275-277 (og:image eksikliği): `next/og`'un `ImageResponse` API'siyle (favicon'da zaten kullanılan desen) dinamik, markaya uygun bir varsayılan OG görseli eklendi — ana sayfa, Hakkımızda, İletişim, Gizlilik/Çerez Politikası artık doğru og:image'e sahip. Şehir/bölge sayfaları kendi gerçek fotoğraflarını kullanmaya devam ediyor, etkilenmedi.
- Madde 155, 164-171 (dizi/film çekim yeri, karavan/kamp vertical): Yapı kuruldu (tipler, `TravelStyleSections.tsx` bileşeni, şehir sayfasına entegrasyon), ama gerçek veri olmadığı için dürüst bir boş-durum mesajı gösteriyor ("henüz doğrulanmış veri eklenmedi") — madde 167'nin uyarısına tam uyumlu, sahte veri uydurulmadı.
- **Kapsam dışı bırakılan, gerçek içerik üretimi gerektiren kısımlar `[B]`:** Madde 146-154 (84 şehir/ilçe için nüfus/rakım/ünlü kişi gibi doğrulanmış veri gerekiyor), 268-274 (7 örnek cümle zaten taslak ama editör onayı bekliyor), 203-214/215-239/156-163 (sezonluk takvim, 25 vertical, viral takip — onlarca/yüzlerce kelimelik editöryel yazım gerektiriyor, tek oturumda kod değişikliği gibi yapılamaz).

**Faz 9a — TAMAMLANDI (çeviri altyapısı hazırlığı, API anahtarı öncesi):**
- **Karar/keşif:** DeepL Rusça'yı destekliyor (2020'den beri), Arapça'yı hiç desteklemiyor. Nihai plan: **EN/DE/RU → DeepL, AR → Google Cloud Translation.**
- **Önemli genişletme:** Rusya #1 turist kaynağı olduğu halde kod tabanında `ru` locale'i hiç yoktu — bu oturumda eklendi (i18n, Header, Footer, LanguageSwitcher, sitemap route'ları, `ru.json` sözlüğü). Artık 5 dil: tr/en/de/ar/ru.
- Çeviri pipeline mimarisi kuruldu (`src/lib/translation/`: DeepL + Google Translate provider'ları, sha256 içerik-hash'li cache, orkestratör) — API anahtarı yokken null dönüp crash etmiyor, anahtarlar gelince tetiklenmeye hazır.
- Yandex hazırlığı: verification meta etiketi ve çerez onayına bağlı Metrica script bileşeni kodlandı, env değişkenleri boş bırakıldı (gerçek kodlar `[B]`, kullanıcıdan gelecek).
- Madde 110-113'e (hreflang genişletme, dil bazlı sitemap) bilinçli olarak dokunulmadı — `ru` dahil hiçbir çevrilmemiş dil hâlâ noindex, madde 283'ün kararı korundu.
- **Bonus bulgu (dokunulmadı, onay bekliyor):** `translateDataText`'teki basit string-replace, kısa kelimeleri ("gün") daha uzun kelimelerin ("günlük") içinde de yanlışlıkla değiştiriyor (örn. "днейlük" gibi bozuk çıktı) — muhtemelen en/de/ar'da da mevcut, önceden fark edilmemiş bir hata.
- Test: `tsc`/`next build` temiz (539 sayfa), `/ru` route'ları curl+tarayıcıda doğrulandı, dil menüsünde Rusça seçeneği çalışıyor.

**Faz 9a devamı — gerçek DeepL çevirisi tetiklendi ve siteye bağlandı:**
- DeepL API anahtarı `.env.local`'e eklendi. Amasra ve İstanbul için EN/DE/RU'da gerçek çeviri üretildi (96-99 alan/şehir), içerik-hash'li cache'e yazıldı.
- `getTranslatedCity()` fonksiyonu yazılıp hem `generateMetadata` hem sayfa render'ına bağlandı — curated alanlar (title/summary/longDescription/tips/attraction-restaurant-accommodation açıklamaları) artık cache'te varsa gerçek çeviriyi gösteriyor.
- Curl + tarayıcı ile doğrulandı: `/en`, `/de`, `/ru` versiyonlarında gerçek, doğal çeviri (örn. Almanca'da "Reiseführer für Amasra – Das Fischerdorf").
- Kapsam dışı (bilinçli): İtinerary günlük plan başlıkları gibi bazı alanlar curated-field listesinde değil, hâlâ Türkçe/eski terim karışımı — hata değil, pipeline kapsamının dışında.
- **Bekleyen mimari karar:** Noindex hâlâ toptan uygulanıyor (tüm çevrilmemiş diller/şehirler dahil) — sadece 2 şehir gerçekten çevrildiği için, sayfa bazında koşullu indexlemeye geçiş kararı verildi (bkz. bir sonraki not).
- AR: Google Cloud Translation onayı bekleniyor `[B]`, geldiğinde tetiklenecek.

**Faz 9a devamı — sayfa bazlı koşullu noindex mimarisi:**
- `buildRobots(locale, contentTranslated?)` — opsiyonel ikinci parametre, verilirse locale-geneli varsayılanı ezip sayfa özelinde karar veriyor. `tr` istisnasız her zaman index.
- `cityHasTranslation(city, locale)` — cache'te title alanı var mı diye bakan güvenilir bir proxy fonksiyonu.
- Test edildi: Amasra/İstanbul'un en/de/ru'su artık `index,follow`; henüz çevrilmemiş 82 şehir ve tüm AR sayfaları hâlâ `noindex,follow`. `tr` baseline her zaman index.
- **Kapsam bilinçli olarak sadece robots meta ile sınırlı tutuldu** — hreflang ve sitemap.xml hâlâ sadece `tr` listeliyor, aynı `cityHasTranslation` mantığıyla genişletme kararı kullanıcıdan bekleniyor.

**Faz 9a tamamlandı — hreflang + sitemap de aynı mantığa bağlandı:**
- `buildAlternates()` artık sayfa bazlı ekstra dil kabul ediyor; `getTranslatedCitySlugs()` sitemap için toplu, verimli bir şekilde çevrilmiş şehirleri listeliyor.
- Test doğrulandı: Amasra `/en` hreflang bloğunda artık `tr, en, de, ru, x-default` (4 dil); henüz çevrilmemiş Safranbolu'da hâlâ sadece `tr, x-default`. Sitemap'te aynı fark birebir yansıyor.
- Robots + hreflang + sitemap üçü de artık **tek kaynak** (`cityHasTranslation`) fonksiyonuna bağlı — çelişkili sinyal riski yapısal olarak ortadan kalktı.
- **Sıradaki:** Batch çeviriyi öncelikli şehirlere (Kapadokya/Nevşehir, Antalya, Bodrum, Pamukkale, Trabzon/Uzungöl, Marmaris/Fethiye) genişletmek — kullanıcı onayı bekleniyor. AR hâlâ Google Cloud onayına bağlı `[B]`.

**Faz 9a — batch çeviri genişletildi (6 şehir):**
- Kapadokya, Antalya, Bodrum, Trabzon başarıyla EN/DE/RU'ya çevrildi (98/98/91/93 alan) — robots/hreflang/sitemap üçü de tutarlı doğrulandı. Toplam çevrilmiş şehir sayısı: 6 (Amasra, İstanbul, Kapadokya, Antalya, Bodrum, Trabzon).
- **Pamukkale ve Marmaris atlandı** — ikisi de gerçek `[city]` route'u değil (Pamukkale veri setinde hiç yok, Marmaris `mugla` adlı var olmayan bir üst şehre bağlı `[district]` kaydı). District-seviyeli çeviri pipeline'ı ayrı bir iş olarak ertelendi.
- **[YENİ, ÖNEMLİ BULGU] Madde 284: Pamukkale (UNESCO Dünya Mirası, Türkiye'nin en çok aranan turistik yerlerinden biri) veri setinde hiçbir şekilde mevcut değil** — ne şehir ne ilçe kaydı var. Bu, çeviriden önce gelen bir **içerik boşluğu**: önce Türkçe içerik/veri oluşturulmalı, sonra çeviri sırasına girebilir. `[B]`, gerçek içerik üretimi gerektiriyor.

**Faz 9a — NİHAİ DURUM (8 şehir tamamlandı):**
- Fethiye ve Çeşme de eklendi (gerçek `City` kaydı olan tek iki ek aday) — toplam **8 şehir** (Amasra, İstanbul, Kapadokya, Antalya, Bodrum, Trabzon, Fethiye, Çeşme) × EN/DE/RU'da gerçek çeviri, robots/hreflang/sitemap tutarlı doğrulandı.
- **[Madde 285 — yeni resmi katalog girdisi, veri mimarisi kalıbı]** Alanya, Marmaris, Selçuk/Efes, Ölüdeniz gibi çok bilinen turistik yerlerin hiçbiri bağımsız bir `City` kaydı değil: Alanya ve Marmaris `districts.ts`'te ilçe kaydı (Marmaris'in bağlı olduğu "Muğla" `City`'si ise hiç tanımlı değil — referans verilen üst kayıt eksik), Selçuk/Efes ve Ölüdeniz'in ise (Ölüdeniz'in Fethiye içinde bir alt-durak olarak geçmesi dışında) veri setinde hiçbir izi yok. Bu, tekil bir eksiklik değil, **tekrarlayan bir kalıp** — district-pipeline'ı kurulduğunda (ayrı bir iş) sistematik olarak gözden geçirilmesi gereken bir alan.
- AR: Google Cloud Translation onayı hâlâ bekleniyor `[B]`.

**Faz 10 — TAMAMLANDI (madde 82-95, kod ile yapılabilen kısım):**
- Madde 82 + bonus: FAQ'daki 5 şablon sorudan 3'ü (hediyelik, çocuklu-aile uygunluğu, ilk-kez-ziyaret — hiç curated veri yoktu) kaldırıldı, 2'si gerçek veriye bağlandı ("en popüler yerler" → gerçek attraction isimleri, "konaklama seçenekleri" → gerçek accommodation tipleri, yeni `getAccommodationTypeLabel` helper 5 dilde). Bkz. madde 286.
- Madde 84-85: `RelatedCities.tsx` — gerçek haversine mesafesine göre "Yakın Şehirler" ve gerçek bölge eşleşmesine göre "Diğer Şehirler" blokları eklendi.
- Madde 83: `/rehberler` liste + detay route mimarisi kuruldu, içerik boş/placeholder (kullanıcı dolduracak), veri geldiğinde otomatik indexlenir hale geliyor.
- Madde 91-94: `AdSlot.tsx` — Yandex ile birebir aynı gating deseni (env değişkeni + çerez onayı yoksa no-op). Gerçek test ID ile uçtan uca AdSense istek döngüsü doğrulandıktan sonra dürüstçe no-op durumuna geri döndürüldü.
- Madde 95: `lastModified: new Date()` sahte "şimdi" sinyali düzeltildi — artık gerçek git log tarihine bağlı, geçmiş yoksa (henüz commit'lenmemiş dosyalar) alan hiç yazılmıyor, uydurulmuyor.
- Atlanan (kullanıcı kararı): 86-90 (dağıtım kanalları — pazarlama/insan emeği, kod işi değil).
- Test: `tsc`/`next build` temiz, tüm değişiklikler curl + tarayıcı ile doğrulandı.

---

## 📌 REPO KURULUMU HATIRLATMASI
Rapor dosyası şu an Claude Code'un worktree'sinde bulunamıyor (her fazda mesaj olarak yapıştırılıyor). Bunu `E:\gezirehberi` içine kalıcı olarak kopyalamak (örn. `docs/site-denetim-raporu.md`), sonraki fazlarda tekrarı önler.

---

## ⏸️ BEKLEYEN, AYRI ELE ALINACAK GÜVENLİK GÜNCELLEMESİ

Faz 11 sırasında `npm audit`, `next@16.2.12 → 16.3.0` gerektiren 4 yüksek önem seviyeli güvenlik açığı buldu (`postcss`, `sharp` bağımlılıklarında, build-time araçlar — doğrudan çalışma zamanı saldırı yüzeyi değil, ama yine de ele alınmalı). Proje `AGENTS.md`'si bu Next.js sürümünü bilinçli olarak sabitlemiş — kör bir güncelleme yerine, **kararla ertelendi**: 539+ sayfalık, çok sayıda entegrasyonlu (Mapbox/DeepL/AdSlot/Yandex) bu proje boyutunda bir framework güncellemesi, ayrı ve tamamen buna ayrılmış bir oturumda, kapsamlı regresyon testiyle yapılmalı — mevcut faz akışının ortasında değil. **Takip görevi:** Faz dizisi bittikten sonra (veya uygun bir arada) `next@16.3.0`'a yükselt + tam regresyon testi (tsc/build/curl/tarayıcı, tüm ana akışlar). *(✅ ÇÖZÜLDÜ: `next@16.3.0`'a yükseltildi, yükseltme sırasında bonus olarak yeni bulunan bir açık (`glob-parent`, CVSS 7.5) de kapatıldı. Test: `npm audit` 0 yüksek/kritik açık, 5 audit script'i (`cities`/`hreflang`/`images` + 2 yeni) hepsi temiz, 15+ sayfa tipinde gerçek tarayıcı testi yapıldı, `tsc`/build temiz. Regresyon bulunmadı.)*

---

## Faz 11 — TAMAMLANDI (madde 255-267)

- **Klavye navigasyonu:** `PlaceDetailModal.tsx`/`Gallery.tsx`'e `role="dialog"`, `aria-modal`, Escape ile kapatma, açılışta close butonuna focus eklendi; Gallery'ye ayrıca ok tuşu navigasyonu.
- **Renk kontrastı (WCAG AA):** Matematiksel hesaplamayla `text-ink/40`(2.36:1)/`30`(1.85:1)/`50`(3.05:1) üçü de FAIL tespit edildi, 17 dosyada `text-ink/65`e (4.72:1, PASS) toplu düzeltildi.
- **Focus göstergeleri:** Tek tek yamak yerine `globals.css`'e global `:focus-visible` kuralı eklendi — mevcut ve gelecekteki tüm bileşenleri otomatik kapsıyor.
- **Form/spam koruması:** `ContactForm.tsx`'teki eksik `htmlFor`/`id` ilişkilendirmesi düzeltildi, honeypot alanı eklendi (gerçek CAPTCHA anahtarı yokken).
- **HTTPS/HSTS:** `next.config.ts`'e `Strict-Transport-Security` + `X-Content-Type-Options`/`X-Frame-Options`/`Referrer-Policy` eklendi.
- **264-267 (GA4/Search Console/Clarity, kod tarafı):** Yandex/AdSlot ile birebir aynı gating deseniyle hazırlandı, env/hesap gelince devreye girecek `[B]`.
- **Bağımlılık güvenlik taraması:** Bulundu, kullanıcı kararıyla ayrı bir göreve ertelendi (yukarıdaki bölüme bakınız).
- Test: `tsc`/`next build` temiz, tüm maddeler curl + tarayıcı ile doğrulandı.

---

## 🎉 12 FAZLIK PLAN TAMAMLANDI — Faz 12 özeti ve genel durum

## ✅ CANLI DOĞRULAMA (deploy sorunu çözüldükten sonra)

Uzun bir deploy dramından sonra (yanlış GitHub hesabına bağlı boş repo, collaborator daveti ile çözüldü) site nihayet canlıda doğrulandı. Amasra sayfasında bizzat teyit edilenler: boş liste bug'ı tamamen çözülmüş (500 kayıttan 24'ü gösteriliyor), FAQ gerçek veriye bağlı, Google Maps yol tarifi linkleri çalışıyor, Yakın Şehirler/Karavan-Kamp/Dizi-Film bölümleri doğru (dürüst boş-durum dahil), Kullanım Şartları sayfası ve og:image canlıda.

**Canlı doğrulamada bulunan 2 yeni sorun — ikisi de çözüldü:**

1. **Mapbox token'ı production'da kayıp** — kod tarafı sağlam (route kendi 503'ünü doğru döndürüyor), ama `MAPBOX_ACCESS_TOKEN` env değişkeni, repo taşıma/yeniden bağlama sürecinde production'dan silinmiş. **Kullanıcı aksiyonu gerekiyor `[B]`:** Vercel → Settings → Environment Variables → Production'a token'ı tekrar ekleyip yeniden deploy etmek gerekiyor (env değişkenleri sadece deploy anında bağlanır, mevcut deployment'a sonradan işlemez). Not: `DEEPL_API_KEY`'in de production'da olmaması sorun değil — çeviriler build zamanında üretilip commit'li cache dosyalarına yazılıyor, runtime'da API'ye ihtiyaç yok.
2. **[YENİ, DÜZELTİLDİ] Türkçe ek hatası — hem ünlü uyumu hem ünsüz benzeşmesi eksikti.** Otomatik üretilen FAQ/RelatedCities/TravelStyleSections metinlerinde "Amasra'de" (doğrusu "Amasra'da"), "Sinop'da" (doğrusu "Sinop'ta") gibi hatalar vardı — sadece ünlü uyumu düzeltilseydi ikinci hata (ünsüz benzeşmesi) kalırdı. Yeni `src/lib/turkish.ts` modülü iki kuralı da doğru uyguluyor, Türkçe locale ile küçük harfe çevirme dahil (Iğdır/İzmir "I/İ" ayrımı için kritik). 84 şehir + 7 bölgede test edildi, tamamı doğru. Commit `fda7617`, push edildi.
3. **Bonus not:** `npm run lint`'te 42 önceden var olan hata (curated olmayan eski dosyalarda `no-explicit-any`) tespit edildi ama bu oturumun değişiklikleriyle ilgisi yok (HEAD'de de aynı sayıda var), build'i etkilemiyor (Next 16 build sırasında ESLint çalıştırmıyor) — ayrı bir temizlik görevi olarak not düşüldü, acil değil.

---

**Faz 12 — TAMAMLANDI (madde 131, 135-138, 141-144 — planın son adımı):**
- Madde 131: `kullanim-sartlari/page.tsx` oluşturuldu (8 bölüm, Gizlilik Politikası ile aynı üslup), footer + sitemap'e eklendi.
- Madde 135-138 (gerçek Lighthouse ölçümü — **bu oturumda ilk kez yapıldı**, önceki tüm performans/erişilebilirlik önerileri kavramsaldı): Amasra'da gerçek mobil Lighthouse taraması yapıldı (yerel `next start` üzerinde, **Vercel'in gerçek CDN/edge ortamı değil** — bu fark açıkça not düşüldü, production'da tekrar ölçülmeli). Bulunan ve düzeltilen: 2 gözden kaçmış opacity değeri (`text-ink/35`, `/45`), 2 eksik `aria-label` (wishlist ikonu, sıralama select'i), 2 `aria-label`/görünen-metin uyuşmazlığı (dil seçici, itinerary tamamlama butonları — WCAG 2.5.3), `/tr/apple-icon` `/tr/icon` 404'ü (proxy.ts locale-redirect hariç tutmuyordu).
- **[BONUS, CİDDİ BULGU] Footer, dark mode'da kritik bir WCAG ihlali içeriyordu** — `bg-ink`/`text-paper`/`text-safran` tema-reaktif token'lar dark mode'da ters dönüyor, sonuç "safran-üzerinde-neredeyse-beyaz" (1.63:1 kontrast, WCAG AA'nın çok altında). Sabit/tema-bağımsız hex renklere geçirilerek düzeltildi, hem light hem dark modda tarayıcıda doğrulandı.
- Sonuç: **Lighthouse Accessibility 86→97, Best Practices 73→77, SEO 100** (değişmedi). Düzeltilmeyen (bilinçli, üçüncü parti sınırı): `target-size` (Leaflet marker'ı), `valid-source-maps`/`third-party-cookies` (Wikimedia CDN'i, kontrolümüz dışında).
- Madde 141-144: 375px mobilde yatay taşma yok, Faz 11 bulguları hâlâ geçerli doğrulandı.

### Genel durum
- **Kritik buglar (1-8), SEO teknik borç (9-17), UX/Navigasyon (18-27), Güven/Hukuki (28-31), Mesafe/Harita (53-60), Premium Tasarım (61-104), İçerik altyapısı (146-171, 275-279), Trafik/Ads mimarisi (82-95), Uluslararası SEO altyapısı (105-121, 181-186), Erişilebilirlik/Güvenlik/Analitik (255-267): hepsi tamamlandı.**
- **Gerçek çeviri:** 8 şehir × EN/DE/RU canlı (Amasra, İstanbul, Kapadokya, Antalya, Bodrum, Trabzon, Fethiye, Çeşme).
- **Bekleyen `[B]` maddeler:** AR çevirisi (Google Cloud onayı), AdSense/GA4/Search Console/Clarity/Yandex hesap açma+doğrulama, Next.js güvenlik güncellemesi (ayrı oturum), içerik boşlukları (Pamukkale/Alanya/Marmaris/Selçuk-Efes/Ölüdeniz — madde 284-285), `/rehberler` içeriği (madde 83), madde 146-154/268-274 (şehir bilgi kartları/meşhurdur cümleleri).
- **Önemli hatırlatma:** Bu oturumdaki Lighthouse ölçümü yerel ortamdaydı — **deploy sonrası gerçek production URL'inde tekrar ölçülmeli.**

---

## 🔴 KRİTİK / ACİL (öncelik 1 — para ve güven kaybettiren)

1. **Şehir sayfalarındaki tüm listeler boş geliyor.** Amasra ve Çeşme sayfalarında "Gezilecek Yerler / Nerede Yenir / Nerede Kalınır / Ne Yenir" filtre bölümü her ikisinde de **"0 kayıttan 0 adeti gösteriliyor / Aradığınız kriterlere uygun sonuç bulunamadı"** yazıyor. Üstte "📍 10 Gezilecek Yer, 🍽️ 10 Restoran, 🏨 10 Konaklama" diye veri olduğu iddia ediliyor ama liste render olmuyor. Bu, sitenin ana değer önerisinin (yer/restoran/otel rehberi) kullanıcıya **hiç görünmediği** anlamına geliyor. Muhtemel sebep: veri client-side fetch ediliyor ama filtre state'i başlangıçta yanlış/boş bir varsayılanla (örn. "harita sınırlarına göre filtrele" açık ve harita yüklenmeden sınır boş kalıyor) init ediliyor, ya da kategori enum'ları veritabanı değerleriyle eşleşmiyor. **En kritik madde budur, öncelik 1.** *(✅ GÜNCELLEME — Claude Code tarafından `curl` ile ham HTML üzerinden canlı doğrulandı: gerçek sorun "kullanıcı boş liste görüyor" değil, "sunucu tarafı render (SSR) çıktısı gerçekten boş, veri sadece client-side `useEffect` ile geliyor" — yani bu artık kullanıcı deneyimi değil, **doğrulanmış bir SEO/indexleme riski**. Bonus bulgu için madde 280'e bak.)*
2. **Sahte/placeholder telefon numarası:** İletişim sayfasında `+90 (212) 555 0100` yazıyor. "555 xxxx" formatı klasik dummy/test numarasıdır (filmlerdeki gibi), gerçek bir hat gibi durmuyor. Gerçek numarayla değiştirilmeli, yoksa hem güven kaybı hem de arayan olursa boşa çıkar.
3. **Adres tutarsızlığı:** İletişim sayfasında "Levent, Şişli / İstanbul" yazıyor. Levent, idari olarak Beşiktaş ilçesindedir, Şişli değil. Küçük ama "veri odaklı, şeffaf" iddiasıyla çelişen bir güven kırıcı detay.
4. **Meteorolojik olarak imkansız hava durumu verisi:** Çeşme'nin 3. gün rota kartında **"❄️ 19°C · karlı"** yazıyor — 19°C'de kar yağması mümkün değil. Karadeniz/Ege gibi sahil şehirlerinde de rastgele "sisli/yağmurlu/karlı" ikonları günlere dağıtılmış görünüyor, gerçek bir hava API'sine bağlı değil gibi duruyor. Bu tarz saçma veriler sitenin "güncel ve gerçekçi" iddiasını çürütüyor. Ya gerçek bir hava durumu API'sine bağlanılmalı ya da bu özellik "aylık ortalama iklim" bilgisine (ör. "Haziran'da ortalama 24°C, yağış az") çevrilmeli.
5. **SSS (FAQ) bölümünde sorular var, cevaplar yok.** Hem Amasra hem Çeşme'de 10 tane SSS sorusu listeleniyor ama hiçbirinde cevap metni görünmüyor (accordion kapalı da olsa DOM'da metin olması SEO için şart). Google bunu index'leyemiyorsa FAQ'nun SEO değeri sıfırlanır. Cevapların sayfa kaynağında (view-source) gerçekten var olup olmadığını kontrol et.
6. **Rota günleri (Gün 2, Gün 3) içerik göstermiyor.** Her iki test şehrinde de sadece "Günlük 1" durakları listeleniyor; Günlük 2 ve 3 kartlarında sadece başlık + hava durumu + bütçe var, 5 durağın detayı yok. Ya sekme geçişi JS ile client-side lazy-load oluyor (bu durumda SEO'ya girmiyor) ya da veri gerçekten eksik.
7. **Gizlilik Politikası ile ürün gerçekliği çelişiyor olabilir:** Politika "sunucularımızda hiçbir kişisel veri tutulmuyor, favoriler localStorage'da" diyor, ama header'da her sayfada bir **"Giriş" (Login)** linki var. Eğer gerçek bir üye/login sistemi varsa (e-posta+şifre, Google ile giriş vb.), bu politika eksik/yanıltıcı olur ve KVKK açısından risk oluşturur. Giriş sistemi gerçekten çalışıyorsa gizlilik politikasını güncelle; çalışmıyorsa header'dan kaldır.
8. **Bülten ve iletişim formlarında KVKK onay kutucuğu (checkbox) görünmüyor.** Türkiye'de e-bülten/pazarlama e-postası göndermek için açık rıza onay kutusu pratikte zorunlu kabul edilir; şu an sadece "e-posta" alanı var gibi duruyor. Hem bülten formunda hem iletişim formunda "KVKK Aydınlatma Metnini okudum, onaylıyorum" checkbox'ı ekle.

---

## 🟠 SEO ve TEKNİK SORUNLAR (öncelik 2)

9. **Canonical/www tutarsızlığı:** Site fiilen `www.yoldefterim.com.tr` üzerinden serviste ama `<link rel="canonical">` etiketleri `yoldefterim.com.tr` (www'suz) gösteriyor. Canonical, sayfanın fiilen servis edildiği URL ile birebir aynı olmalı — şu anki hali Google'a karışık sinyal gönderiyor.
10. **`og:url` meta etiketi her iç sayfada yanlış.** Bölgeler, Hakkımızda, İletişim, Gizlilik Politikası sayfalarının hepsinde `meta-og:url` hâlâ ana sayfayı (`/tr`) gösteriyor. WhatsApp/Facebook/Twitter'da bu sayfalar paylaşıldığında link önizlemesi yanlış URL'e gidebilir.
11. **Bazı sayfalarda canonical etiketi tamamen eksik.** `/bolgeler` (bölge listesi) sayfasında canonical satırı hiç yok; ama `/hakkimizda`, `/iletisim`, şehir sayfaları gibi diğer sayfalarda var. Tutarsız uygulama — tüm sayfa tiplerinde canonical zorunlu olmalı.
12. **Title/OG title'da site adı tekrarı bug'ı:** `/bolgeler` sayfasının `<title>` ve `og:title` değeri **"Bölgeler | Yol Defteri | Yol Defteri"** — site adı şablonda iki kere ekleniyor. Şablon fonksiyonunda muhtemelen hem sayfa hem layout seviyesinde site adı ekleniyor.
13. **`twitter:title` ve `twitter:description` neredeyse tüm iç sayfalarda güncellenmemiş, sabit ana sayfa metni kullanıyor** (ör. Amasra sayfasında bile twitter description hâlâ "Yol Defteri, Türkiye'yi tek seferde değil..." genel metni). Sadece OG etiketleri sayfaya özel, Twitter Card'lar özelleşmemiş — Twitter/X paylaşımlarında yanlış özet çıkar.
14. **`meta-next-size-adjust:` boş satır olarak sızıyor** — muhtemelen bir Next.js font/meta ayarının değeri boş kalmış, üretim çıktısında görünmemesi gereken bir teknik satır.
15. **Görsellerin bir kısmı doğrudan Wikimedia Commons'a hotlink ediliyor**, optimize/proxy edilmiyor (ör. Ege bölge sayfası `og:image` ve içerik görseli doğrudan `upload.wikimedia.org`'dan çekiliyor), bir kısmı ise `/_next/image` proxy'sinden geçiyor (Amasra, Çeşme içerik görselleri). Tutarsız görsel altyapısı: (a) performans farkı yaratır, (b) Wikimedia görseli kaldırır/taşırsa sayfan kırık görsel gösterir, (c) telif/atıf gereksinimleri sayfada hiçbir yerde belirtilmiyor.
16. **Sitemap.xml ve robots.txt'i doğrula.** `/tr/kayitlerim` sayfası "robots disallowed" olarak işaretli — bu kısmen doğru (kişisel/özel sayfa index'lenmemeli) ama tüm bölge+şehir sayfalarının sitemap.xml'de eksiksiz listelendiğinden ve `lastmod` tarihlerinin güncel olduğundan emin ol.
17. **Structured data (JSON-LD) eksik görünüyor.** FAQPage, TouristAttraction, LocalBusiness, BreadcrumbList gibi schema.org işaretlemeleri sayfa kaynağında tespit edilemedi. Bunlar olmadan Google'da zengin sonuç (rich snippet, SSS açılır kutusu, breadcrumb gösterimi) alma şansın çok düşük.

---

## 🟡 KULLANICI DENEYİMİ / NAVİGASYON (öncelik 2-3)

18. **Global arama kutusu yok.** 81 il + onlarca ilçe/kasabayı barındıran bir sitede header'da "şehir/bölge ara" kutusu olmaması büyük eksik. Kullanıcı "Kapadokya" ya da "Pamukkale" yazıp direkt sonuca gitmek ister, şu an sadece bölge > şehir tıklayarak gezmek zorunda.
19. **Header menüsünde sadece 3 bölge sabit (Karadeniz, Ege, Akdeniz), diğer 4 bölge (Marmara, İç Anadolu, Doğu Anadolu, Güneydoğu Anadolu) menüde yok**, sadece "Bölgeler" sayfasından erişilebiliyor. Tutarsız/eksik birincil navigasyon — ya 7 bölgeyi de mega-menüde göster ya da hiçbirini tekil göstermeyip sadece "Bölgeler" linkini bırak.
20. **Breadcrumb (Anasayfa > Bölge > Şehir) yok, sadece "Geri" butonu var.** Breadcrumb hem kullanıcı yönelimi hem SEO (breadcrumb rich snippet) için standart bir gereksinim.
21. **Header'da "tr" ifadesi ve dil seçici iki kere görünüyor** (muhtemelen mobil/masaüstü nav ikisi de DOM'da render olup biri gizlenmemiş). Kontrol edilmeli — hem düzensiz görünüm hem ekran okuyucular için gereksiz tekrar riski.
22. ~~**Tek dil (Türkçe) var, İngilizce versiyon yok.**~~ *(❌ GÜNCELLEME — bu tespit yanlış çıktı, Claude Code canlı production'da test etti: `/en`, `/de`, `/ar` route'ları, hreflang etiketleri, dil seçici ve sitemap girişleri (509 URL) gerçekten mevcut ve canlı. AMA çok daha ciddi bir sorun bulundu — bkz. madde 283: içerik gerçekte çevrilmemiş, sayfalar `lang="en"` diyip Türkçe içerik gösteriyor.)*
23. **Rota içi mesafe/süre bilgileri tutarsız formatta:** Amasra'da duraklar arası 0.2 km yürüyüş (kompakt kasaba), Çeşme'de aynı gün içinde 10 km, 13 km, 3.9 km arası araçla geçişler var ama "yürüyüş/sürüş" ayrımı her durakta net değil. Kullanıcı bu günün yürünebilir mi yoksa araç mı gerektirdiğini ilk bakışta anlayamıyor.
24. **"Rotayı Optimize Et" butonunun var olması, varsayılan sıranın optimize olmadığını itiraf ediyor.** İdealde ilk sunulan sıra zaten mantıklı/optimize olmalı, "optimize et" sadece kullanıcının kendi tercihine göre yeniden sıralama için ikinci bir seçenek olmalı.
25. **"Bütçe ve Harcama: 0 ₺" ve "0 rota paylaşıldı" gibi boş-durum (empty state) ekranları çok bariz ve motive edici değil.** Kullanıcıyı harekete geçirecek daha iyi bir boş-durum tasarımı (örn. "İlk harcamanı ekle", örnek/şablon rota gösterimi) düşünülmeli.
26. **"Sesli Dinle" özelliğinin gerçekten çalışıp çalışmadığı ve hangi TTS motorunu kullandığı belirsiz** — gerçek kullanıcı testinde manuel doğrulanmalı (tarayıcı native TTS mi, kayıtlı ses mi, hangi dillerde çalışıyor).
27. **"Yazdır / PDF" butonunun gerçek bir PDF üretip üretmediği, mobilde nasıl davrandığı test edilmeli.** Çoğu tarayıcıda `window.print()` ile yapılan basit çözümler kötü PDF çıktısı verir (görseller kesilir, header/footer tekrar eder).

---

## 🟢 GÜVEN, HUKUKİ VE MARKA RİSKLERİ

28. **Marka/domain karışıklığı riski:** `yoldefteri.com.tr` (senin sitenin "m" harfsiz hâli) tamamen farklı bir şirkete ait — İzmir merkezli bir **filo yönetim sistemi / KVKK veri sorumlusu** firması. İsim neredeyse birebir aynı (Yol Defteri / Yoldefteri), yazım hatası ya da kulaktan duyma aramalarda kullanıcılar yanlış siteye düşebilir. Uzun vadede: (a) `.com` ve diğer TLD'lerin senin adına alınıp alınmadığını kontrol et, (b) marka tescili düşün, (c) SEO'da "yol defteri seyahat" gibi net eşleşen anahtar kelimelerle bu karışıklığı azaltmaya çalış.
29. **Görsellerin telif/lisans durumu belgelenmemiş.** Wikimedia Commons görselleri genelde CC lisanslı olsa da atıf (attribution) gerektirebilir; Unsplash görselleri ticari kullanım şartlarına göre değişebilir. Sayfada hiçbir yerde görsel kaynağı/atıf/lisans notu yok. Bu, özellikle reklam (AdSense) ile para kazanan bir site için hukuki risktir — kendi çektiğin/satın aldığın görsellere geçiş planı yapılmalı.
30. **AdSense/DoubleClick çerezi kullanıldığı Gizlilik Politikası'nda yazıyor ama sitede görünür bir çerez onay banner'ı (cookie consent) test sırasında tespit edilemedi.** KVKK ve ilgili mevzuat, reklam/analiz çerezleri için açık onay mekanizması gerektirir. Gerçek tarayıcıda bir cookie banner çıkıp çıkmadığını mutlaka doğrula; yoksa ekle.
31. **"Editörlerimiz 24 saat içinde verileri doğrulamaktadır" iddiası** — gerçekten bir editör süreci/SLA var mı yoksa pazarlama dili mi, iç süreci buna göre kurgula (aksi halde kullanıcı güveni kırılır).

---

## 🔵 İÇERİK / VERİ KALİTESİ

32. Aynı gün içindeki duraklar arası mesafe hesaplarının gerçek harita verisiyle (Google Maps Distance Matrix / Mapbox Directions gibi) doğrulanmış olup olmadığı belirsiz — bazı rakamlar (Çeşme örneğinde 10 km/13 km/3.9 km karışık sıralı) mantıksal rota sırasına uymuyor gibi duruyor, "optimize edilmemiş" hissi veriyor.
33. Bütçe aralıkları ("Günlük 1.000-1.500 TL/kişi" gibi) hangi tarihte güncellendiği belirtilmiyor — "Hakkımızda" sayfası "sezonluk otomatik fiyat güncelleme motoru" iddia ediyor ama sayfada "Son güncelleme: [tarih]" gibi bir şeffaflık notu yok. Bu iddiayı kanıtlamak için her şehir sayfasına küçük bir "Fiyatlar en son [ay/yıl] güncellendi" etiketi eklenmeli.
34. Yöresel yemek, gezilecek yer sayılarının hemen hemen her şehirde birebir "10" olması (10 durak, 10 restoran, 10 konaklama, 10 yöresel yemek) şüpheli derecede yuvarlak ve tekrarlı görünüyor — gerçek/organik veri yerine şablon/placeholder veri izlenimi veriyor. Gerçek veriyle şehir başına farklı sayılar (bazısı 6, bazısı 23 gibi) olması hem daha inandırıcı hem de gerçeği yansıtır.

---

## 💡 REKABETTE GERİDE KALINAN / EKLENMESİ ÖNERİLEN ÖZELLİKLER

Kategori lideri sitelerde (Lonely Planet, TripAdvisor, Culture Trip, GetYourGuide, Google Travel, Rome2Rio, yerli örnekler: Gezimanya, TatilSepeti, Kaşif) yaygın olup Yol Defteri'nde eksik olan başlıklar:

35. **Gerçek kullanıcı yorumu / puanlama sistemi** (5 yıldız + yazılı yorum), sadece editör içeriği değil.
36. **Etkileşimli harita** — "🗺️ Haritayı Göster" butonu var ama gömülü/canlı harita (tüm duraklar pin'lenmiş, tıklanabilir) deneyimi net değil; Google Maps/Mapbox entegrasyonu ile "yakınımdaki" filtreleme.
37. **Otel/uçak/tur fiyat karşılaştırma ve rezervasyon entegrasyonu** (Booking.com, Etstur, Trivago, Skyscanner affiliate linkleri) — hem monetizasyon hem kullanıcı değeri açısından çok güçlü, şu an sitede yok.
38. **İki şehir karşılaştırma aracı** ("Amasra mı Safranbolu mu?" tarzı yan yana karşılaştırma).
39. **Kişiselleştirilmiş bütçe hesaplayıcı** — kişi sayısı, gece sayısı, konaklama segmenti (ekonomik/orta/lüks) girilince toplam maliyet tahmini.
40. **Yabancı turistler için pratik bilgiler:** vize durumu, para birimi çevirici, elektrik prizi tipi, en yakın havalimanından şehir merkezine ulaşım, acil durum numaraları.
41. **Erişilebilirlik bilgisi** (tekerlekli sandalye erişimi, engelli dostu mekanlar) ve **evcil hayvan dostu mekan/otel filtresi.**
42. **Yerel etkinlik takvimi** (festivaller, pazar günleri, mevsimlik etkinlikler) — "Ne zaman gitmeli" bölümünü somutlaştırır.
43. **"Yakındaki diğer şehirler" iç linkleme bloğu** — her şehir sayfasının altına "Amasra'ya yakın: Safranbolu, Bartın, Amasya" gibi öneri kutusu; hem SEO iç link gücü hem kullanıcı gezinme süresi artar.
44. **Gerçek zamanlı/aylık iklim grafiği** (ay ay ortalama sıcaklık/yağış çubuk grafiği) — mevcut "rastgele günlük hava durumu" özelliğinden çok daha güvenilir ve her zaman doğru.
45. **Kullanıcı hesabı + cihazlar arası senkron favoriler** (şu an sadece localStorage ise, telefon değiştiren/tarayıcı temizleyen kullanıcı tüm kayıtlarını kaybeder).
46. **Mobil uygulama veya en azından PWA (ana ekrana ekle, offline erişim)** — seyahat sırasında internet olmayan yerlerde (özellikle Doğu Anadolu/Karadeniz yaylaları) offline erişim çok değerli.
47. **Fiyat/veri güncellenme rozetleri** ("Bu bilgi 3 ay önce doğrulandı ✅") — şeffaflık iddiasını somutlaştırır.
48. **Sosyal paylaşım butonları** (WhatsApp, Instagram Story'e ekle) her şehir/rota sayfasında belirgin şekilde yok/az görünür.
49. **Gamification / rozet sistemi** ("7 bölgeden kaçını gezdin" ilerleme çubuğu) — kullanıcıyı siteye geri döndürür, sosyal paylaşım motivasyonu yaratır.
50. **Editöryel/blog içerik katmanı** (ör. "En iyi 10 Karadeniz yaylası", "Kış aylarında gidilecek 5 yer") — SEO'da uzun kuyruk trafiği yakalamak için şehir sayfalarından bağımsız blog/liste içerikleri şart, şu an sadece şehir sayfaları var.
51. **Fotoğraf galerisi kullanıcı katkılı (UGC)** — TripAdvisor/Google Maps'in en güçlü yanı budur, editör görselleri tek başına yetersiz kalabilir.
52. **"Bu bilgi yanlış/eski" hızlı bildirim butonu** her veri bloğunun yanında (sadece genel iletişim formu yerine, spesifik "bu fiyat yanlış" gibi context-aware bildirim) — veri kalitesini organik olarak yükseltir.

---

## 🗺️ MESAFE DOĞRULUĞU VE GOOGLE MAPS ENTEGRASYONU (yeni)

53. **Her durağa (restoran/otel/gezilecek yer) veritabanında kesin lat/lng koordinatı ekle** — sadece adres metni yeterli değil, mesafe hesaplaması buna ihtiyaç duyar.
54. **Mesafe/süreyi elle girmek yerine gerçek bir Directions API'sinden çek:** Mapbox Directions API (aylık cömert ücretsiz kota, başlangıç için önerilir), Google Directions/Distance Matrix API (aylık $200 ücretsiz kredi, sonrası ücretli, Cloud hesabı gerekir), veya OSRM (kendi sunucunda, tamamen ücretsiz ama DevOps yükü var).
55. **API sorgusunu her sayfa yüklemesinde değil, rota oluşturulduğunda/değiştiğinde bir kere yapıp sonucu veritabanına cache'le** (`mesafe_km`, `sure_dk`, `ulasim_modu` alanları) — hem maliyeti hem sayfa hızını korur. Senin ölçeğinde (cache'li, sınırlı sorgu) muhtemelen ücretsiz kotanın içinde kalırsın.
56. **Ulaşım modu (yürüyüş/araç) tahmin değil, API'den ayrı ayrı sorgulanmalı** (`mode=walking` ve `mode=driving`), gerçek süreye göre otomatik seçilmeli.
57. **API başarısız olursa fallback olarak haversine (kuş uçuşu) mesafe ×1.3 katsayı** kullanılabilir ama mutlaka **"yaklaşık"** etiketiyle gösterilmeli, kesin rakam gibi sunulmamalı.
58. **Her durak kartına "Yol Tarifi Al" butonu ekle** — tamamen ücretsiz, API anahtarı gerektirmeyen Google Maps URL şeması: `https://www.google.com/maps/dir/?api=1&origin=LAT1,LNG1&destination=LAT2,LNG2&travelmode=walking` (travelmode: driving/walking/bicycling/transit, sistemin hesapladığı moda göre otomatik seçilsin).
59. **Gün başlığına "Tüm Rotayı Google Maps'te Aç" butonu ekle** — waypoints ile çoklu durak: `https://www.google.com/maps/dir/?api=1&origin=LAT1,LNG1&destination=LAT5,LNG5&waypoints=LAT2,LNG2|LAT3,LNG3|LAT4,LNG4&travelmode=driving`. Bu, o günkü tüm durakları sırayla Maps'te açar; navigasyonu Google'a devrettiğin için kendi API maliyetin artmaz.
60. **Maliyet özeti:** Google Maps'e yönlendirme linki tamamen bedava. Arka planda mesafe/süre hesaplayan API'ler (Mapbox/Google) teorik olarak ücretli ama cache'li ve sınırlı sorgu sayısıyla muhtemelen ücretsiz kotada kalırsın — başlarken Mapbox'ı dene, kurulumu daha az bürokratik.

---

## ✨ SİTEYİ "PRENSİPLİ / PREMİUM" HALE GETİRMEK

Şu ana kadarki maddeler "kırık olanı düzelt" kategorisindeydi. Bunlar ise site zaten çalışır hale geldikten sonra, kullanıcıya "burası ciddi, güvenilir, kaliteli bir ürün" hissi verecek katmanlar. Premium hissi çoğunlukla büyük tek bir özellikten değil, tutarlılık + detaylara özenden gelir.

### A) Görsel kimlik ve tasarım tutarlılığı
61. **Tek, tutarlı bir görsel dil kur:** aynı tipografi ölçeği, aynı köşe yuvarlaklığı, aynı gölge/derinlik kullanımı her bileşende (kart, buton, badge) birebir tekrarlanmalı. Şu anki görsel karışıklığı (bazı görsel proxy'den, bazı direkt hotlink) kullanıcı fark etmese bile alt yapı tutarsızlığı üst yüzeye yansıyor (yükleme hızı farkları, bazı görsellerin daha düşük kalitede gelmesi gibi).
62. **Kendi çektiğin/satın aldığın orijinal fotoğraflara geç.** Stok/Wikimedia görselleri her seyahat sitesinde aynı — premium hissi "başka hiçbir yerde göremeyeceğin" görsellerden gelir. Bütçe kısıtlıysa en azından öne çıkan 7 bölge ve en popüler 15-20 şehir için profesyonel/lisanslı görsel setine yatırım yap.
63. **Boşluk (whitespace) kullanımını cömertleştir** — bilgi yoğun kartların (bütçe, ulaşım, süre) arasına nefes alacak boşluk bırakmak, "veri dökülmüş" hissi yerine "kürasyon yapılmış" hissi verir.
64. **Karanlık mod (dark mode)** ekle — hem modern/premium algısı hem de akşam/gece rota planlarken göz yorgunluğunu azaltır.
65. **Mikro-etkileşimler:** kaydet butonuna basınca ince bir animasyon, sayfa geçişlerinde yumuşak transition, buton hover'larında ince detaylar — bunlar tek tek küçük ama toplamda "özenli yapılmış" hissi yaratan şeyler.

### B) Güven ve şeffaflık sinyalleri
66. **Her veri bloğunun yanına "Son güncelleme: [tarih]" etiketi** — "veri odaklı, şeffaf" iddiasını somutlaştırır, madde 33'te bahsedilen fiyat güncelleme motorunu görünür kılar.
67. **"Doğrulanmış ✅" rozeti** — editör tarafından yerinde kontrol edilmiş mekanlar için, kullanıcıya hangi bilginin ne kadar taze/güvenilir olduğunu gösterir.
68. **Kaynak şeffaflığı:** "Bu veri Google Places + editör notlarından derlenmiştir" gibi kısa bir açıklama — algoritmik/otomatik toplanan veriyle editöryel içeriği ayırt ettirir, güven artırır.
69. **Gerçek isim ve yüzle "Hakkımızda" güçlendirmesi** — kurucu/editör ekibinin gerçek fotoğrafı ve kısa bio'su, anonim kurumsal dil yerine.
70. **Basında/sosyal medyada bahsedilme (varsa) rozetleri** ("Trendyol/Booking blog'unda önerildi" gibi) — sosyal ispat premium algıyı hızlandırır.

### C) İçerik derinliği ve editöryel kalite
71. **Şablon hissi veren tekrarlı yapıyı kır** — her şehirde "10 durak, 10 restoran, 10 yöresel yemek" gibi birebir aynı sayılar yerine, o şehre özgü gerçek sayılar ve gerçekten o şehre özel anlatım tonu (madde 34 ile bağlantılı). Premium seyahat rehberleri (Lonely Planet, Culture Trip) her şehri farklı bir "ses"le yazar, kopyala-yapıştır şablon hissi vermez.
72. **Uzman/yerel katkısı:** "Bu rehber [şehir]'de yaşayan bir editör tarafından hazırlandı" gibi bir ibare — otomatik/AI üretilmiş içerik hissini kırar.
73. **Sezon bazlı dinamik içerik:** kullanıcı hangi ayda ziyaret ederse o aya özel öneriler öne çıksın (örn. Kasım'da "bu ay az kalabalık, şu etkinlikler var" gibi bağlamsal mesaj) — statik değil, "seni tanıyor" hissi verir.
74. **Kısa video içerik (15-30 sn drone/atmosfer klipleri)** öne çıkan şehirlerde — görsel zenginlik + sosyal medyada organik paylaşılabilirlik.

### D) Performans ve teknik cila
75. **Sayfa yükleme hızını (Core Web Vitals) optimize et** — özellikle görsellerin lazy-load ve doğru boyutlandırılması; premium hissi genelde "hızlı ve akıcı" olmaktan gelir, yavaş bir site ne kadar güzel tasarlanmış olursa olsun ucuz hissettirir.
76. **İskelet yükleme (skeleton loading) ekranları** — veri yüklenirken boş beyaz ekran yerine şık placeholder kartlar göstermek, algılanan hızı ve kaliteyi artırır.
77. **404 ve hata sayfalarını özenle tasarla** — marka diliyle uyumlu, kullanıcıyı ana sayfaya/arama kutusuna yönlendiren şık bir 404 sayfası, teknik hataların bile premium hissettirilmesini sağlar.

### E) Kişiselleştirme ve "akıllı" hissi
78. **Basit bir öneri motoru:** "Amasra'yı beğendiysen, şunu da beğenebilirsin" (benzer profildeki şehirler) — Netflix/Spotify tarzı "seni anlıyor" hissi, çok karmaşık bir ML gerektirmeden basit kural tabanlı (aynı bölge + benzer bütçe segmenti) bile yapılabilir.
79. **Kullanıcı profili/tercihleri:** "Sahil mi dağ mı, tarih mi doğa mı" gibi 3-4 soruluk kısa bir tercih anketi, ana sayfada kişiye özel öneri sıralaması sunabilir.

### F) Monetizasyon — ama "zarif" şekilde
80. **Reklamları (AdSense) içerik akışını bozmayacak şekilde yerleştir** — premium hisseden siteler agresif banner/pop-up reklam kullanmaz, yerine editöryel içerikle uyumlu, az sayıda ve doğal yerleşimli affiliate linkler (otel/tur rezervasyonu gibi) tercih eder — hem daha fazla gelir hem daha az "ucuz site" hissi.
81. **Varsa bir "Premium/Pro" üyelik katmanı düşün** — reklamsız deneyim, indirilebilir offline PDF rehberler, öncelikli destek gibi somut faydalarla — hem ek gelir hem de "bu ürün ciddiye alınıyor" sinyali.

---

## 🚀 ORGANİK TRAFİK VE ADS GELİRİ ODAKLI BÜYÜME STRATEJİSİ

Asıl hedef "Ads'ten para kazanmak için yoğun organik trafik" olduğuna göre, önceki maddelerin çoğu zaten buna hizmet ediyor (boş listeler doldurulmadan, SEO teknik borcu temizlenmeden trafik gelmez). Ek olarak özellikle bu hedefe kilitli maddeler:

### A) Ölçek ve programatik SEO
82. **Uzun kuyruk anahtar kelime kapsamını genişlet:** her şehir için sadece 1 ana sayfa yerine, arama hacmi olan spesifik sorulara cevap veren alt sayfalar/bölümler üret — "[Şehir] gezilecek yerler", "[Şehir]'e nasıl gidilir", "[Şehir]'de kaç gün kalınır", "[Şehir] bütçe" gibi sorguların her biri ayrı bir Google araması demek; bunları tek sayfada H2 başlıklarıyla (zaten kısmen var) ama daha zengin, 300+ kelimelik gerçek cevaplarla destekle.
83. **Blog/liste içerik katmanı aç** (madde 50 ile bağlantılı) — "En iyi 10 Ege koyu", "Kasım ayında nereye gidilir" gibi editöryel liste yazıları arama hacmi çok yüksek, düşük rekabetli sorgulardır ve şehir sayfalarına iç link atarak onları da güçlendirir. Ads geliri açısından bu tip liste yazıları uzun scroll = daha fazla reklam gösterimi demektir.
84. **İç link yapısını (internal linking) sistematikleştir** — her şehir sayfasında "yakın şehirler", "aynı bölgeden diğer şehirler", "benzer bütçeli yerler" blokları; bu hem kullanıcının sitede daha çok sayfa gezmesini (= daha çok reklam gösterimi) hem de Google'a site içi otorite dağıtımını sağlar.
85. **Sayfa başına oturum süresini ve sayfa/oturum oranını artıracak "sonraki okuma" önerileri** — Ads geliri sayfa görüntüleme sayısına bağlı olduğu için, kullanıcıyı tek sayfada bırakmayıp siteye "bağımlı" gezindirecek öneri blokları kritik.

### B) Dağıtım kanalları (arama dışı organik trafik)
86. **Pinterest stratejisi** — seyahat kategorisinde Pinterest, Google'dan bağımsız devasa bir organik trafik kaynağıdır. Her şehir için dikey (2:3 oranlı), estetik, üzerinde metin olan "pin" görselleri üretip Pinterest'e düzenli yükle, her pin doğrudan ilgili şehir sayfasına linklesin.
87. **YouTube Shorts / Instagram Reels** — 15-30 saniyelik "bu şehirde 3 gün nasıl geçirilir" tarzı kısa videolar, açıklamada site linki; düşük maliyetli, yüksek geri dönüş potansiyelli bir kanal.
88. **Google Discover'a uygunluk** — büyük, yüksek kaliteli, 16:9 hero görselleri (Discover görsel kalitesine çok önem verir), tıklama tuzağı olmayan ama merak uyandıran başlıklar; Discover trafiği SEO sıralamasından bağımsız, çok yüksek hacimli ek bir organik kaynaktır ve mobil ağırlıklıdır (= mobil Ads geliri).
89. **E-posta bültenini gerçek bir geri getirme (retention) motoruna çevir** — "yeni eklenen 5 şehir", "bu ay gidilecek en iyi 3 yer" gibi düzenli (haftalık/aylık) içerikle mevcut kullanıcıyı tekrar siteye çekmek, yeni kullanıcı kazanmaktan çok daha ucuzdur.
90. **Backlink/otorite stratejisi** — yerel turizm blog'ları, seyahat forumları, Reddit/Ekşi Sözlük gibi platformlarda organik bahsedilme; otel/pansiyon sahipleriyle "bizi sitenizde link ile önerin, biz de sizi öne çıkaralım" tarzı karşılıklı işbirlikleri.

### C) AdSense gelirini optimize etme (ama politika ihlali riski olmadan)
91. **Ad yerleşimini içerik derinliğine göre planla** — uzun sayfalarda (şehir rehberi gibi) paragraflar arasına doğal reklam blokları serpiştir, ama "içeriği örten" veya "yanlışlıkla tıklattıran" yerleşimlerden kesinlikle kaçın — Google bu tür ihlallerde tüm siteyi askıya alabilir, bu da tüm gelir modelini sıfırlar.
92. **Auto ads yerine manuel + stratejik yerleşim dene** — genelde manuel yerleştirilmiş, içerikle uyumlu reklamlar hem RPM'i hem kullanıcı deneyimini Auto ads'e göre daha iyi dengeler.
93. **Sayfa hızını Ads geliri metriği olarak da düşün** — yavaş açılan sayfada reklam "viewability" (gerçekten görülme) oranı düşer, bu da doğrudan geliri düşürür; performans optimizasyonu (madde 75-77) sadece SEO değil, doğrudan Ads geliri meselesi.
94. **Mobilde reklam + tasarım dengesini özenle kur** — trafiğin büyük kısmı muhtemelen mobilden gelecek (seyahat araması mobil ağırlıklıdır), mobil sayfada reklam yoğunluğu ekranı boğmamalı, yoksa hem kullanıcı hemen çıkar (yüksek bounce rate SEO'yu da vurur) hem de Google page-experience sinyalleri kötüleşir.
95. **Sayfa/site genelinde "tazelik" sinyali ver** — düzenli yeni şehir eklemek, mevcut sayfaları güncellemek (madde 66'daki "son güncelleme" etiketiyle de örtüşüyor) Google'ın crawl sıklığını ve genel site otoritesini artırır, bu da daha fazla organik trafik demektir.

---

## 🎨 BÖLGEYE ÖZEL PREMIUM TASARIM (Ads'e ZARAR VERMEYEN versiyon)

Haklısın — animasyon riski gereksiz. Aşağıdaki teknikler **sıfıra yakın performans maliyetiyle** premium hissi verir çünkü hiçbiri sürekli çalışan animasyon/JS kütüphanesi/video içermiyor; hepsi ya tek seferlik statik tasarım kararı ya da tarayıcının zaten bedavaya yaptığı (GPU'da, ekstra hesaplama gerektirmeyen) basit geçişler.

96. **Her bölge için ayrı, statik bir renk paleti tanımla** (marka rengi/logo/header/footer sabit kalsın, sadece içerik alanı bölgeye göre temalansın): Ege/Akdeniz → turkuaz-beyaz-altın sarısı; Karadeniz → koyu yeşil-sis grisi; İç Anadolu → toprak tonları-turuncu; Doğu Anadolu → lacivert-beyaz; Güneydoğu Anadolu → taş sarısı-bakır. **Bu sadece CSS değişken/renk kodu değişimi** — performans maliyeti sıfır, dosya boyutuna hiç etkisi yok.
97. **Görselleri bölge temasına göre statik renk düzenlemesinden (color grading) geçir** — aynı fotoğrafı bile hafif turkuaz/altın/yeşil filtre ile bölgeye uygun hale getirmek. Bu, görsel işleme aşamasında (Photoshop/Lightroom/derleme script'i ile) **bir kere yapılıp kaydedilen statik bir dosya** — sayfada hiçbir ek yük, hiçbir JS/CSS animasyonu yok.
98. **Bölgeye özel statik ikon/illüstrasyon seti** — jenerik emoji (🏨🍽️📍) yerine her bölgenin karakterine uyan özel çizilmiş ince çizgi ikonlar (Karadeniz için yayla/çay yaprağı, Ege için zeytin dalı, Kapadokya için peribacası siluetı). SVG formatında birkaç KB'lık statik dosyalar — animasyonsuz, anlık yüklenir, marka kimliğini çok güçlü ayırt eder.
99. **Tipografi hiyerarşisini güçlendir** — başlıklarda karakterli bir premium serif/display font, gövdede okunaklı sans-serif. Performansı korumak için: fontu **kendi sunucunda barındır (self-host)**, sadece kullanılan karakter setini (Türkçe karakterler dahil) subset'le, `font-display: swap` kullan — bu şekilde harici font sunucusuna bağımlılık ve render-blocking riski olmadan tipografi yükseltmesi yapılır.
100. **Whitespace ve görsel hiyerarşiyi sıklaştır** — bilgi yoğun kartlar (bütçe, ulaşım, süre) arasında daha cömert boşluk, net başlık/alt başlık farkı. Bu tamamen CSS spacing/layout kararı, dosya boyutuna hiç dokunmaz.
101. **Statik dark mode** ekle — kullanıcı tercihine göre (`prefers-color-scheme` ile otomatik veya manuel toggle) renk şeması değişsin. Ekstra bir CSS değişken seti dışında sıfır performans maliyeti, JS gerekmez.
102. **Sadece hover/tap anında, tek seferlik ve çok kısa (150-200ms) geçişler kullan** — buton/kart üzerine gelince hafif gölge veya renk değişimi gibi. Bunlar `transform`/`opacity` ile yapıldığında tarayıcı GPU'sunda çalışır, **sürekli çalışan bir animasyon değildir**, sayfa yükünü hiç etkilemez. Bunun ötesine (otomatik oynayan, sürekli loop yapan, scroll'a bağlı hesaplama gerektiren hiçbir efekte) gitme.
103. **İskelet yükleme (skeleton loading)** — veri gelene kadar boş ekran yerine şık placeholder kartlar. Bu aslında algılanan hızı **artırır**, gerçek performansa hiç zarar vermez (zaten madde 76 ile aynı, burada da geçerli).
104. **Performans bütçesini koru, ölçmeye devam et** — her görsel/font eklemesinden sonra Google PageSpeed Insights skorunu kontrol et; yukarıdaki maddelerin hiçbiri normalde skoru düşürmez ama uygulama hatası (optimize edilmemiş büyük görsel, subset edilmemiş font) skoru kolayca bozabilir, bu yüzden kontrol alışkanlığı şart.

**Kaçınılması gerekenler (bilinçli olarak listeden çıkarıldı):** parallax scroll efektleri, video arka planlar, sürekli çalışan/loop yapan SVG animasyonları, scroll-tetiklemeli (Intersection Observer ile fade-in/kayma) içerik animasyonları, ağır JS animasyon kütüphaneleri (GSAP, Framer Motion gibi tüm sayfaya uygulanan versiyonları). Bunların hepsi görsel olarak etkileyici olsa da mobil cihazlarda (trafiğinin büyük kısmı muhtemelen mobil) pil/CPU tüketimini ve sayfa yükleme süresini artırır — bu da hem SEO sıralamasını hem reklam viewability oranını düşürür, yani doğrudan Ads gelirini vurur.

---

## 🌍 YABANCI TURİST ODAKLI SEO ÇALIŞMASI (asıl hedef kitle)

**Neden bu kadar kritik:** 2025 verilerine göre Türkiye'ye gelen turistlerde Rusya (6,9M), Almanya (6,75M), Birleşik Krallık (4,27M), İran (3,05M) ve Bulgaristan (2,8M) ilk sıralarda; ABD pazarı da %9,88 büyüyerek öne çıkıyor. Yabancı ziyaretçinin gecelik ortalama harcaması 114$ (yerli/yurt dışı yerleşik vatandaşta 64,4$) — yani turist kitlesi hem daha yüksek AdSense RPM'i (Tier 1 trafik) hem de booking/affiliate gelirinde çok daha değerli bir kitle. Bu iki sebepten yabancı turist trafiği gerçekten "asıl mesele" olmalı.

### A) Dil önceliklendirmesi (gerçek turist istatistiklerine göre)
105. **1. öncelik: İngilizce.** Hem İngiltere/ABD pazarının kendisi hem de neredeyse tüm milliyetlerin ortak ikinci dili olması nedeniyle ilk yapılacak tam ve kaliteli çeviri İngilizce olmalı — Google Translate kalitesinde değil, gerçek/profesyonel çeviri (makine çevirisi kalitesiz algılanırsa hem kullanıcı güvenini hem SEO'da içerik kalite sinyalini zedeler).
106. **2. öncelik: Almanca** — en istikrarlı, en yüksek hacimli ve en yüksek RPM potansiyelli pazarlardan biri (Tier 1'e yakın).
107. **3. öncelik: Rusça** — hacim olarak en büyük pazar; RPM Batı Avrupa kadar yüksek olmasa da devasa hacim nedeniyle mutlak gelir potansiyeli yüksek.
108. **4. öncelik: Farsça (İran pazarı, 3M+) ve Arapça (Körfez ülkeleri, hızlı büyüyen ve yüksek harcama gücüne sahip bir segment)** — rekabetin bu dillerde çok daha az olduğu, dolayısıyla SEO'da daha hızlı sıralama alınabilecek "düşük rekabet, yüksek fırsat" pazarlar.
109. **Her dil için ayrı, tam çevrilmiş sayfa yapısı kur** (alt dizin önerilir: `/en/`, `/de/`, `/ru/` — subdomain'e göre Google'da otorite paylaşımı ve yönetim kolaylığı açısından genelde daha iyi sonuç verir), makine çevirisiyle "hızlıca 7 dile çevir" yaklaşımından kaçın — kaliteli 2-3 dil, kalitesiz 7 dilden çok daha değerlidir.

### B) Uluslararası SEO teknik altyapısı
110. **`hreflang` etiketlerini doğru uygula** — her dil sayfası, diğer tüm dil versiyonlarına ve kendisine (self-referencing) `hreflang` ile işaret etmeli; bu olmadan Google hangi dildeki sayfayı hangi kullanıcıya göstereceğini karıştırır, en kötü ihtimalle yanlış dil sayfası yanlış ülkede sıralanır.
111. **Google Search Console'da her dil için ayrı performans takibi yap** — hangi ülkeden, hangi sorguyla, hangi dil sayfasına trafik geldiğini izlemeden bu stratejinin işe yarayıp yaramadığını bilemezsin.
112. **`.com.tr` uzantısının potansiyel algısını göz önünde bulundur** — Google artık ccTLD'yi eskisi kadar sert bir "sadece Türkiye" sinyali olarak kullanmasa da, uzun vadede uluslararası büyüme ciddiyse ek olarak bir `.com` alan adı alıp yönlendirme/marka koruması yapmak akıllıca olur.
113. **Her dil sayfası için ayrı XML sitemap ve doğru `og:locale`/`twitter` etiketleri** — bu, önceki bölümde bahsedilen "her sayfada aynı Türkçe twitter description" bug'ının (madde 13) uluslararası versiyonu olmasın diye özellikle kontrol edilmeli.

### C) Turist gözünden içerik uyarlaması (çeviriden çok daha fazlası)
114. **Fiyatları çoklu para biriminde göster** — sadece TL değil, kullanıcının IP/dil tercihine göre otomatik veya manuel seçilebilir USD/EUR/GBP karşılığı; turist "1.200 TL" gördüğünde kafasında hesap yapmak zorunda kalmamalı.
115. **Mesafe/sıcaklık birimlerini de yerelleştir** — km yanında mil, °C yanında °F seçeneği (özellikle ABD pazarı için).
116. **Turiste özel "pratik bilgiler" bloğu ekle** her şehir/bölge sayfasına: vize durumu (hangi ülke vatandaşının nasıl vize alacağı), en yakın havalimanından şehir merkezine ulaşım, elektrik prizi tipi, acil durum numaraları, bahşiş kültürü, pazarlık kültürü — bunlar Lonely Planet/Culture Trip gibi sitelerin en çok trafik çeken, en çok aranan içerik bloklarından.
117. **"Türkiye'de X mi güvenli mi?", "Türkiye'de içme suyu içilir mi?", "Ramazan'da restoranlar açık mı?"** gibi turistin gerçekten Google'a yazdığı, kaygı temelli soru-cevap içerikleri ekle — bunlar düşük rekabetli ama yüksek arama hacimli, dönüşüm gücü yüksek sorgulardır.
118. **Kaynak ülkeye göre içerik açısı farklılaştır** (aynı şehir sayfasını her dilde birebir çevirmek yerine ilgi alanına göre vurgu değiştir): Alman turist doğa yürüyüşü/kamp bilgisine, Rus turist plaj/aile oteli bütçesine, İngiliz turist tarih/gastronomiye, Körfez turisti helal yemek/aile dostu mekanlara daha çok değer verir — bu ince ama etkili bir kişiselleştirme katmanıdır.
119. **Sıcaklık/hava durumu bölümünü mutlaka gerçek/doğru veriye bağla** (madde 4'te bahsedilen "19°C'de kar" hatası uluslararası bir kullanıcının gözünde site güvenilirliğini yerle bir eder — yabancı turist, hiç bilmediği bir ülkede plan yaparken bu bilgiye gerçekten güveniyor, hata toleransı yerli kullanıcıdan bile daha düşük).

### D) Çok dilli "Sesli Oku" (TTS) özelliğinin genişletilmesi
120. **"Sesli Dinle" özelliğini her dil versiyonunda o dilin doğal, kaliteli TTS sesiyle çalıştır** — İngilizce/Almanca/Rusça'da makine çevirisi + jenerik robotik ses yerine, mümkünse doğal/nöral TTS motorları (Google Cloud TTS, ElevenLabs gibi) kullanılmalı; turist aracını kullanırken/yürürken dinlemek için bu özelliği tam olarak kullanacaksa ses kalitesi kritik.
121. **Sesli içeriği indirilebilir/offline dinlenebilir hale getir** (basit bir MP3 linki bile olur) — turist yurt dışı roaming'de data tasarrufu yaparken önceden indirdiği sesli rehberi dinleyebilsin, bu gerçek bir farklılaştırıcı özellik olur.

### E) Uluslararası dağıtım ve otorite kanalları
122. **Pinterest'i sadece Türkçe değil, İngilizce/Almanca panolarla da işlet** — "Cappadocia travel guide", "Turkey itinerary" gibi İngilizce aramalar Pinterest'te devasa hacimli ve rekabeti Google'a göre daha düşük.
123. **Reddit (r/Turkey, r/travel, r/IWantOut vb.) ve Quora'da organik/samimi cevaplar ver**, link spam değil gerçek değer katan cevaplar içinde doğal link — bu platformlar Google'da çok yüksek otoriteye sahip ve genelde SERP'in üst sıralarında çıkar, oradan gelen "gerçek insan tavsiyesi" linkleri de güven inşa eder.
124. **TripAdvisor forumlarında ve ilgili şehir alt forumlarında aktif, yardımsever bir varlık kur** — imzada/profilde site linki, doğrudan reklam değil.
125. **Expat/gezgin blog'larıyla karşılıklı link/işbirliği** (özellikle Türkiye'de yaşayan yabancı blogger'lar) — bu hem backlink hem de o blogger'ın kendi takipçisinden (tam hedef kitlen) organik trafik demek.
126. **YouTube Shorts/Instagram Reels'i İngilizce/Almanca alt yazıyla da yayınla** — aynı video içeriğini tekrar tekrar çekmene gerek yok, sadece alt yazı/açıklama dilini çoğalt.

### F) Güven (E-E-A-T) — yabancı kullanıcı için daha da kritik
127. **Yabancı dil sayfalarında da gerçek editör/yazar bilgisi göster** — bir yabancı, hiç tanımadığı bir ülkede "bu bilgiye güvenebilir miyim" sorusunu yerli kullanıcıdan çok daha fazla sorar; "Türkiye'de X yıldır yaşayan/seyahat eden ekibimiz tarafından hazırlandı" gibi bir ibare güven inşa eder.
128. **Yabancı dil sayfalarında da "son güncelleme tarihi" ve kaynak şeffaflığı göster** (madde 66-68 ile aynı mantık, ama uluslararası kullanıcı için daha da önemli çünkü kendi ülkesinde değil).

### G) Gelir tarafı: turist trafiğinin parayla buluşması
129. **AdSense'te yabancı dil sayfalarının reklam biriminin de o dile/pazara göre otomatik ayarlandığından emin ol** (AdSense genelde bunu otomatik yapar ama kontrol edilmeli) — bir önceki mesajda konuştuğumuz gibi bu trafik dilimi Tier 1/Tier 2 RPM'e girer, yani aynı sayfa görüntülemesi yerli trafiğe göre 3-10 kat daha değerli olabilir.
130. **Booking.com, GetYourGuide, Viator gibi uluslararası affiliate programlarını ekle** — bu platformlar USD/EUR bazlı komisyon öder ve tam olarak bu turist kitlesinin gerçekten satın alma niyetiyle geldiği anlarda (otel arama, tur arama) devreye girer; AdSense'in yanında ikinci, genelde daha yüksek gelirli bir gelir katmanı oluşturur.

---

## ⏳ HENÜZ TEST EDİLMEMİŞ / DOĞRULANMASI GEREKENLER (yeni eklenen boşluklar)

Bu bölümdeki maddeler, bu oturumda hiç değinilmemiş veya sadece varsayım seviyesinde kalmış gerçek boşluklardır — canlı sitede gerçek bir tarayıcı/araçla doğrulanması gerekiyor.

131. **"Kullanım Şartları / Şartlar ve Koşullar" sayfası sitede hiç yok.** Footer'da sadece Gizlilik Politikası ve Çerez Politikası var. AdSense onayı ve genel hukuki koruma için bu sayfa da eklenmeli.
132. **GDPR uyumluluğu ayrıca kontrol edilmeli.** Almanya/İngiltere gibi AB/İngiltere kaynaklı turist trafiği hedeflendiği için, sadece KVKK değil GDPR'a uygun çerez onayı gerekir — GDPR'da "reddet" butonu "kabul et" ile eşit boyut/görünürlükte olmalı, KVKK bu konuda bu kadar katı değil.
133. **Google Analytics / Google Search Console kurulu ve doğrulanmış mı, netleştir.** Bu olmadan hiçbir SEO/trafik kararı veriyle alınamaz — en temel altyapı parçası, öncelik olarak en başa alınmalı.
134. **AdSense hesabının onay durumu netleştirilmeli.** Hesap zaten onaylı mı, yoksa henüz başvurulmadı mı? Google onay sürecinde orijinal/dolu içerik arar — şu anki boş listeler (madde 1) düzelmeden başvuru yapılırsa red riski yüksek.
135. **Gerçek bir PageSpeed Insights/Lighthouse ölçümü bu oturumda hiç yapılmadı** — performansla ilgili tüm önerilerimiz kavramsal/genel prensiplere dayanıyor. Kritik buglar düzeltildikten sonra gerçek bir ölçüm yapılıp somut skor (LCP, CLS, INP) takip edilmeli.
136. **Gerçek bir mobil cihazda/farklı ekran boyutlarında (küçük telefon, tablet, katlanabilir) görsel test yapılmadı.** Bu oturumdaki inceleme HTML/metadata üzerinden yapıldı, gerçek responsive davranış ve dokunmatik etkileşim doğrulanmadı.
137. **Erişilebilirlik (WCAG) denetimi hiç yapılmadı** — ekran okuyucu uyumluluğu, klavye ile navigasyon, renk kontrast oranları test edilmedi.
138. **Güvenlik başlıkları kontrol edilmedi** (HTTPS zorunluluğu/HSTS, Content-Security-Policy gibi) — özellikle iletişim/bülten formu olan bir sitede temel bir güvenlik taraması yapılmalı.
139. **"Giriş"/"Kayıtlarım" sisteminin gerçekte nasıl çalıştığı hâlâ doğrulanamadı** — bu sayfa robots.txt tarafından engellendiği için bu oturumda hiç görülemedi. Gizlilik politikası tutarlılığı (madde 7) hâlâ açık bir soru işareti.
140. **FAQ cevaplarının gerçekten sayfa kaynağında (view-source) olup olmadığı hâlâ doğrulanmadı** — bu oturumda sadece görünürde cevap olmadığı tespit edildi, gerçek neden (JS lazy-load mu, veri eksikliği mi) netleştirilmedi.

---

## 🔎 İKİNCİ TUR İNCELEME — YENİ TESPİT EDİLEN BULGULAR (Marmara/İstanbul/Çerez Politikası)

Bu bölüm, önceki 140 maddenin dışında kalan, sonradan fark edilen yeni sorunlar için.

141. **İstanbul — sitenin en önemli sayfası — küçük bir kasabayla (Amasra) birebir aynı şablonik içerik derinliğinde (10 Gezilecek Yer, 10 Restoran, 10 Konaklama, 10 Yöresel Yemek).** Dünyanın en çok ziyaret edilen şehirlerinden biri, nüfusu birkaç bin olan bir Karadeniz kasabasıyla aynı sayıda mekanla listeleniyor. Bu, en büyük SEO/trafik/Ads geliri potansiyeli taşıyan sayfada en sığ içeriğin sunulması demek — büyük bir kaçırılmış fırsat. İçerik derinliği şehrin gerçek turistik önemine göre ölçeklenmeli (İstanbul, Kapadokya/Nevşehir, Antalya gibi "amiral gemisi" şehirlere 30-50+ mekan, küçük kasabalara 8-10 mekan gibi).
142. **İstanbul rotasında önerilen "araçla ulaşım" süreleri gerçekçi değil.** Mısır Çarşısı → Ayasofya (2,4 km, "~4 dk sürüş") → Topkapı Sarayı (3 km, "~6 dk sürüş") gibi hesaplamalar İstanbul'un yoğun trafiğini hiç hesaba katmıyor; üstelik bu güzergah (Sultanahmet-Eminönü tarihi yarımada) turistlerin normalde **yürüyerek** gezdiği, araçla gitmenin hem gereksiz hem de tek yönlü yollar/trafik yüzünden daha yavaş olabileceği bir bölge. Bu, madde 56'da bahsedilen "ulaşım modu otomatik/akıllı seçilmeli" ihtiyacının en çarpıcı, somut kanıtı — turistik yoğun merkezlerde varsayılan mod "yürüyüş" olmalı, İstanbul trafiği gerçek zamanlı hesaba katılmalı.
143. **Çerez Politikası sayfası, sitede gerçek bir çerez onay (consent) aracı OLMADIĞINI kendi metniyle doğruluyor.** Sayfa birebir şöyle diyor: "Tarayıcı ayarlarınızdan çerez izinlerini dilediğiniz zaman sınırlandırabilir veya temizleyebilirsiniz" — yani kullanıcıya site üzerinde bir "kabul et/reddet" seçeneği sunulmuyor, sorumluluk tamamen kullanıcının kendi tarayıcı ayarlarına devrediliyor. Bu artık madde 30/132'deki gibi bir "şüphe" değil, sitenin kendi metniyle **doğrulanmış** bir eksiklik: AdSense çalıştırılan bir sitede bu, hem KVKK hem (özellikle hedeflenen Alman/İngiliz turist trafiği için) GDPR açısından yetersiz kabul edilir.
144. **Aynı Çerez Politikası sayfası "dil tercihlerinizi hatırlamak amacıyla çerez kullanılır" diyor, ama site şu an tek dilli (sadece Türkçe).** Bu ya ileride gelecek çok dilli sürüm için erken yazılmış bir cümle ya da sitede gerçekte var olmayan bir özellikten bahsediyor — Hakkımızda sayfasındaki "500+ mekan" iddiasıyla (madde 1 ile çelişen) aynı türden bir "henüz var olmayan özellik hakkında konuşma" sorunu. Metinler, gerçek ürün durumuna göre güncellenmeli.
145. **404/olmayan sayfa davranışı bu oturumda test edilemedi** (araç kısıtı nedeniyle rastgele bir URL'e erişim denenemedi) — Claude Code'da gerçek bir olmayan adrese (örn. `/tr/bolgeler/karadeniz/olmayan-sehir-xyz`) gidip düzgün, marka diliyle uyumlu bir 404 sayfası mı yoksa çökme/beyaz ekran mı döndüğü mutlaka doğrulanmalı.

---

## 🧲 "MEŞHURDUR" TARZI MERAK ARAMALARINI YAKALAMA (yeni, büyük fırsat)

Şu anki site sadece "gezi planlayan" ziyaretçiye hitap ediyor (bütçe, rota, otel). Ama Google'da "Çanakkale'nin neyi meşhur", "[şehir] nüfusu kaç", "[şehir] hangi bölgede" tarzı arama yapan kitle çok daha büyük, seyahat planlamıyor bile olabilir (okul ödevi, genel kültür, sohbet merakı) — ve şu an bu segment sitede tamamen karşılıksız. Bu, hem yüksek hacimli hem düşük rekabetli bir SEO fırsatı.

146. **Her şehir sayfasının en üstüne bir "Hızlı Bilgi Kartı" ekle:** nüfus, plaka kodu, bulunduğu bölge, komşu iller, rakım, kuruluş/kısa tarihçe, varsa lakabı, simgesi (yapı/anıt). Bu tek blok, onlarca farklı "kısa bilgi" sorgusuna tek seferde cevap verir.
147. **Her şehre özel, doğrudan "[Şehir] neyle/niçin meşhurdur?" sorusuna cevap veren 100-200 kelimelik net bir paragraf ekle** — bu format Google'ın "öne çıkan snippet" ve AI Overview kutularına girme ihtimali en yüksek içerik türüdür çünkü soruyu birebir, kısa ve net cevaplar. Örnek (Çanakkale): *"Çanakkale, Birinci Dünya Savaşı'ndaki Çanakkale Savaşları ve 18 Mart Zaferi ile meşhurdur. Ayrıca Homeros'un İlyada'sına konu olan antik Truva kenti ve tahta at heykeliyle, Asya ile Avrupa'yı ayıran dar Çanakkale Boğazı'yla, yöresel zeytinyağı ve peyniriyle tanınır."*
148. **"[Şehir]'in ünlü/meşhur kişileri" kısa liste bloğu ekle** — okul ödevi yapan öğrenciler ve genel kültür meraklıları gibi büyük, şu an hiç dokunulmamış bir arama segmentini yakalar.
149. **"İlginç Bilgiler / Bilir misin?" (trivia) bloğu ekle** — her şehir için 5-8 maddelik kısa, çarpıcı, paylaşılabilir gerçek listesi. Hem Google'da hem Pinterest/Instagram karusel formatında çok iyi performans gösterir, bir kere yazılır sonsuza kadar trafik çeker (düşük maliyet, sürekli getiri).
150. **"X ile Y arası kaç km" tipi sorguları programatik olarak yakala.** Bu sorgu türü inanılmaz yüksek hacimlidir ve neredeyse hiç editöryel emek gerektirmeden otomatik üretilebilir (madde 53'te zaten toplanacak koordinatlar üzerinden) — her şehir çifti için otomatik bir mini mesafe bloğu/sayfa.
151. **Gerçek, doğru çalışan bir "bugün hava durumu" widget'ı ekle** (madde 4'teki hatalı statik veri düzeltildikten sonra, gerçek API ile). "Bugün [şehir] hava durumu" tipi sorgular muazzam hacimli ve **günlük tekrar eden** bir trafik kaynağıdır — doğru çalışırsa kullanıcı sürekli geri gelir, bu da Ads'in en sevdiği türden tekrarlayan trafik demektir.
152. **Bu "genel merak" içeriğinin hemen altına, gezi rehberine yönlendiren bir köprü cümlesi koy** ("Bunu merak ettiysen, [Şehir]'e gitmeyi de düşünüyor olabilirsin — gezi rehberimize göz at"). Bu, düşük niyetli "meraklı" ziyaretçiyi yüksek niyetli "gezi planlayan" ziyaretçiye çeviren ucuz ama etkili bir dönüşüm köprüsü.
153. **Aynı mantığı bölge seviyesinde de uygula:** her bölge sayfasına "[Bölge] hangi illeri kapsar", "[Bölge]'nin iklimi nasıldır", "[Bölge]'nin ekonomisi neye dayanır" gibi genel coğrafya/kültür bilgisi blokları ekle — bu sorgular okul ödevi/genel kültür/sınav hazırlığı gibi devasa ve şu an sitenin hiç dokunmadığı bir segmentten geliyor.
154. **Tüm bu "hızlı bilgi" bloklarını schema.org Place/City structured data ile işaretle** (nüfus, koordinat, bölge gibi alanlar) — Google'ın bunları bir bilgi paneli/rich result olarak gösterme ihtimalini artırır, bu da organik görünürlüğü SERP'te fiziksel olarak büyütür.

---

## 🎯 EK FIRSATLAR — Alışılmadık ama Yüksek Potansiyelli Trafik Kaynakları

155. **Dizi/film çekim yeri turizmi içeriği ekle — bu Türkiye'ye özgü, çok büyük ve neredeyse hiçbir seyahat sitesinin sistematik ele almadığı bir kategori.** Türk dizileri gerçek mekanlarda çekiliyor ve "[dizi adı] nerede çekildi", "[dizi adı] çekim mekanı nasıl gidilir" tarzı aramalar muazzam hacimli. Her şehir sayfasına "Bu şehirde çekilen diziler/filmler" bloğu eklemek, klasik "gezi planlayan turist" kitlesinden tamamen farklı, dizi/film hayranı yeni bir kitleyi siteye çeker — bu ziyaretçilerin bir kısmı zamanla gerçek gezi planlayıcısına dönüşür (madde 152'deki köprü mantığıyla).
156. **"Bana en yakın..." tarzı şehirden-şehre yakınlık içeriği ekle** (örn. "Ankara'ya en yakın deniz", "İstanbul'a yakın kamp alanları", "İzmir'e yakın hafta sonu rotaları"). Türkiye'de yerli seyahat davranışı genelde "nereye gitsem" değil "**bulunduğum yere** yakın nereye gitsem" şeklinde arıyor — bu, madde 150'deki mesafe hesaplayıcısının doğal bir uzantısı ama arama niyeti biraz farklı (varış değil, çıkış noktası merkezli) ve ayrı bir içerik bloğu olarak ele alınmalı.
157. **Türkiye'nin dini/resmi tatil takvimine göre proaktif, önceden hazırlanmış sezonluk içerik yayın takvimi kur** (Ramazan Bayramı, Kurban Bayramı, 19 Mayıs, yılbaşı tatili gibi). Arama hacmi bu tatillerden 3-4 hafta önce patlar ("kurban bayramı tatili nereye gidilir" gibi) — içerik tatilden **önce** yayında olmalı, tatil geldikten sonra yazmak trafiği kaçırmak demektir. Google Trends üzerinden geçmiş yıllardaki artış zamanlaması takip edilip bir içerik takvimi oluşturulmalı.
158. **"Bütçe dostu / en ucuz tatil yerleri Türkiye" segmentine özel içerik üret.** Güncel ekonomik koşullarda bu, çok yüksek hacimli ve tam da sitenin "şeffaf bütçe" iddiasıyla (madde 33-34) örtüşen bir segment — "500 TL'ye gidilebilecek yerler", "öğrenci bütçesine uygun tatil rotaları" gibi filtrelenebilir, paylaşılabilir liste içerikleri.
159. **Yerel pazar günleri gibi mikro-pratik bilgi ekle** (örn. "Alaçatı pazarı hangi gün kurulur", "Datça pazar günü"). Bu, arama hacmi düşük ama **satın alma niyeti çok yüksek** bir içerik türü — arayan kişi zaten o şehirde/o hafta oradadır, dönüşüm potansiyeli diğer içeriklerden bile yüksektir.
160. **Kayak/kış sporu sezonuna özel içerik bloğu ekle** (Uludağ, Kartalkaya, Palandöken, Erciyes gibi merkezler için "sezon ne zaman başlar", "pist durumu", "günlük kayak bütçesi") — kış aylarında ayrı bir trafik dalgası yakalar, yaz odaklı "deniz-güneş" içeriğinin tam tersi bir mevsimsellik dengesi kurar.
161. **Viral/trend olan yerleri hızlı yakalamak için basit bir "trend takip" alışkanlığı kur** (TikTok/Instagram'da bir yerin aniden gündeme gelmesi durumunda 24-48 saat içinde o yer hakkında içerik yayınlamak) — "newsjacking" olarak bilinen bu teknik, viral anın SEO/sosyal trafiğini yakalamak için kritik bir zaman penceresi sunar; geç kalınırsa o dalga tamamen kaçırılır.
162. **"X ili deprem/doğal afet riski taşıyor mu" gibi hassas konularda yalnızca resmi/güvenilir kaynaklara (AFAD, Kandilli) dayanan, spekülasyon içermeyen kısa bilgilendirme** düşünülebilir — ama bu hassas bir alan olduğu için öncelik değil, sadece "varsa" eklenecek, dikkatli ve resmi kaynak temelli ele alınması gereken bir madde.
163. **Tüm bu yeni fırsat kategorilerini (155-161) tek bir "içerik fırsat matrisi" olarak dokümante et** (hangi kategori, tahmini arama hacmi, üretim maliyeti, rekabet seviyesi) — bu sayede yeni fırsatlar geldikçe (örn. yeni bir dizi çıktığında, yeni bir viral yer olduğunda) sistematik olarak değerlendirilip önceliklendirilebilir, tek seferlik keşiflerle sınırlı kalınmaz.

---

## 🚐 SEYAHAT TARZINA GÖRE ÇAPRAZ KATEGORİLER (karavan/kamp ve benzerleri)

Şu ana kadarki tüm organizasyon "şehre göre" kuruldu (Amasra sayfası, Çeşme sayfası vb.). Karavan/kamp fikri aslında daha büyük bir prensibi işaret ediyor: **seyahat tarzına göre**, şehir sınırlarını aşan ikinci bir organizasyon boyutu eklemek. Bu, Türkiye'de büyüyen ama şu an sitede hiç karşılığı olmayan gerçek bir talep segmenti.

164. **Her şehir sayfasına mevcut kategorilere (Gezilecek Yer/Restoran/Otel/Yöresel Yemek) ek beşinci bir kategori olarak "Karavan & Kamp Alanları" ekle.** Elektrik/su imkanı var mı, deniz kenarı mı orman içi mi, ücretli/ücretsiz, büyük araç girişine uygun mu gibi karavan-özel alanlarla.
165. **Bunu bir "seyahat tarzı dikey" (traveler-type vertical) stratejisinin ilk örneği olarak genelleştir.** Şehir bazlı organizasyonun yanına, seyahat TARZINA göre çapraz bir katman ekle: karavan/kamp, balayı/romantik kaçamak, aile ve çocuk dostu, sırt çantalı/bütçe gezgini, termal-sağlık turizmi, evcil hayvan dostu, dalış noktaları, yamaç paraşütü/ekstrem spor. Her biri farklı bir arama niyetine ve farklı bir kitleye karşılık gelir.
166. **Her vertical için bölgeler üstü, sıralı bir "hub" sayfası oluştur** (örn. "Türkiye'nin en iyi 25 karavan kamp alanı", "Türkiye'de balayı için en romantik 15 yer"). Bu hem kendi başına yüksek arama hacimli bağımsız bir içerik hem de tek tek şehir sayfalarına yönlendiren güçlü bir iç link kaynağı olur (madde 84 ile doğrudan bağlantılı).
167. **Karavan/kamp gibi yeni kategorilerde de madde 1/34'teki "şablon 10 veri" hatasına düşülmemeli** — gerçek, editör tarafından doğrulanmış kamp alanı bilgisi (konum, olanaklar, yorum) olmadan bu kategoriyi doldurmak, sitenin genel güvenilirlik sorununu büyütmekten başka işe yaramaz. Az ama doğru veri, çok ama sahte/şablon veriden iyidir.
168. **Filtre sistemine "karavan uygun mu" (evet/hayır) gibi boolean bir alan ekle** — kullanıcı "sadece karavanla ulaşılabilecek/uygun yerler" diye filtreleyebilsin.
169. **Karavan/kamp ile yakından ilişkili ama farklı profillere hitap eden alt kategorileri de değerlendir:** yürüyüş/trekking rotaları (özellikle Doğu Karadeniz yaylaları, Likya Yolu, Kaçkar Dağları), bisiklet rotaları, glamping/butik çadır seçenekleri — her biri kendi meraklı kitlesini ve kendi arama hacmini taşır.
170. **Bu vertical'lerin her biri şehir bazlı içerikten bağımsız, kendi başına bir SEO fırsatı taşır** — "Türkiye'de en iyi trekking rotaları", "Türkiye'de karavanla gezilecek en güzel rotalar" gibi sorgular şehir aramalarından tamamen ayrı, kendi hacmine sahip sorgulardır.
171. **Vertical içerikler arasında çapraz iç link kur:** bir kamp alanı sayfasından o şehrin genel gezi rehberine, oradan varsa yakındaki bir trekking rotasına link ver — bu, iç link ağını (madde 84) hem şehir-şehir hem de vertical-vertical eksende güçlendirir, tek yönlü değil çok yönlü bir bağ dokusu kurar.

---

## 🎡 KARMAŞAYA DÜŞMEDEN ÇOK KATEGORİLİ TASARIM (boğmadan, eğlenceli, kullanıcı dostu)

Şehir + bölge + vertical (karavan, balayı, aile dostu vb.) + trivia + FAQ derken kategori sayısı hızla artıyor. Bunu kullanıcıyı boğmadan sunmanın yolu **her şeyi aynı anda göstermek değil, doğru anda doğru katmanı göstermektir.** Aşağıdaki prensipler, önceki tüm zenginleştirmelerin (özellikle 155-171) kullanıcı dostu kalmasını sağlar.

172. **Ana sayfada iki paralel keşif yolu sun, tek bir uzun liste değil:** "Bölgeye Göre Keşfet" (mevcut 7 bölge kartı) ve yanında eşit ağırlıkta "İlgi Alanına Göre Keşfet" (🏕️ Kamp, 💑 Balayı, 👨‍👩‍👧 Aile, 🎒 Sırt Çantalı gibi ikonlu kartlar). İkisi de görünür ama biri diğerini boğmaz — kullanıcı hangi zihniyetle geldiyse (yer mi arıyor, deneyim mi arıyor) ona uygun yoldan girer.
173. **Şehir sayfalarında yeni kategorileri (karavan, dizi çekim yeri, trivia vb.) varsayılan olarak kapalı/daraltılmış (collapsed/accordion) göster, sadece ilgili başlık görünsün.** Kullanıcı "Karavan & Kamp" başlığına tıklarsa açılsın — bu şekilde sayfa uzunluğu kişiye göre değişir, ilgilenmeyen kullanıcı 10 farklı bölümü kaydırmak zorunda kalmaz.
174. **Arama kutusunu (madde 18) artık sadece şehir değil, vertical/ilgi alanı da önerecek şekilde genişlet** — kullanıcı "kamp" yazdığında hem "Karavan & Kamp Alanları" hub sayfası hem de ilgili şehirler otomatik tamamlama (autocomplete) ile çıksın. Kategori sayısı arttıkça arama kutusu, menüden çok daha önemli bir keşif aracı haline gelir.
175. **İlk ziyarette kısa, eğlenceli ve atlanabilir bir "Sen nasıl bir gezginsin?" mini anketi sun** (3-4 soru, ikonlu/emoji'li seçenekler) — cevaplara göre ana sayfa ve şehir sayfalarındaki sıralama kişiselleşsin (madde 79 ile bağlantılı). Bu, büyüyen kategori setinin herkese aynı sırayla dayatılması yerine, kişiye göre önceliklenmesini sağlar; anket ciddi/resmi değil, oyun gibi hissettirilmeli.
176. **"Sürpriz bana bir yer öner" gibi eğlenceli, tek tıkla keşif butonu ekle** — çok fazla seçenek olduğunda insanlar bazen hiç seçemez (karar felci); rastgele ama filtrelenmiş (örn. bütçene/ilgi alanına uygun) bir öneri sunan eğlenceli bir buton, hem "eğlenceli" hissi katar hem de karmaşayı basit bir aksiyona indirger.
177. **Her vertical/kategoriye tek, tanınabilir bir ikon ata ve bu ikonu tutarlı kullan** (madde 98'deki statik ikon setiyle birebir örtüşür) — kullanıcı metni okumadan, sadece ikona bakarak "bu kamp, bu balayı, bu aile dostu" diye anlayabilmeli; görsel tarama metinsel taramadan çok daha hızlıdır ve boğulmuşluk hissini azaltır.
178. **Yeni kategorileri eklerken "az ama iyi" prensibiyle ilerle — hepsini aynı anda lansmanlamak yerine kademeli aç.** Örneğin önce Karavan & Kamp'ı tüm şehirlerde düzgün doldur, oturması için birkaç hafta bekle, kullanıcı davranışını (hangi kategoriye tıklanıyor) izle, sonra bir sonraki vertical'e (trekking, balayı vb.) geç. Hepsini yarım yamalak aynı anda açmak, hem madde 1/34/167'deki "şablon veri" riskini hem de kullanıcı kafa karışıklığını büyütür.
179. **Mobilde her zaman "yukarı dön" ve sabit/yapışkan (sticky) bir mini navigasyon çubuğu bulundur** (Hakkında / Rota / Kamp / SSS gibi sekmeler) — sayfa uzadıkça kullanıcının kaybolmaması, istediği bölüme tek dokunuşla atlayabilmesi için. Uzun sayfa kötü değildir, **yönü kaybettiren** uzun sayfa kötüdür.
180. **Ton olarak sıkıcı/kurumsal kategorik listeler yerine sıcak, birinci ağızdan, hafif esprili başlıklar kullan** ("Karavan & Kamp Alanları" yerine "Çadırı Kur, Yıldızları Say 🏕️" gibi) — bu hem "eğlenceli" hissi güçlendirir hem de her kategoriyi diğerinden görsel/tonal olarak ayırt eder, hepsi aynı kuru şablon gibi görünmez.

---

## 🇷🇺 GÖZDEN KAÇAN KRİTİK NOKTA: YANDEX SEO (Rusya #1 kaynak pazar)

Şu ana kadarki tüm uluslararası SEO tavsiyeleri (madde 107, 122 vb.) "Google'da sıralan" varsayımına dayanıyordu. Ama **Rusya'da Google değil Yandex hakim arama motorudur** (Rusya iç pazarında çoğunluk payı Yandex'te) — ve Rusya, Türkiye'nin #1 turist kaynak ülkesi. Bu, atlanmış gerçekten kritik bir boşluk.

181. **Yandex Webmaster'a siteyi ayrıca kaydet ve doğrula** — Google Search Console'a kayıt Yandex'te otomatik sıralama sağlamaz, ayrı bir ekosistemdir.
182. **Yandex.Metrica (Yandex'in kendi analytics aracı) kurulumu düşünülmeli** — Rus kullanıcı davranışını Google Analytics tek başına tam yakalamayabilir, Yandex kendi araçlarını kendi trafiğinde daha güvenilir ölçer.
183. **Yandex'in kendi sıralama faktörlerini araştır** — Yandex, Google'dan farklı olarak metin yoğunluğu, ana sayfa otoritesi ve bazı davranışsal sinyallere (kullanıcının SERP'te ne kadar kaldığı gibi) farklı ağırlık verir; birebir Google SEO taktiğiyle Yandex'te otomatik başarı garantisi yoktur.
184. **Rusça içerik için ayrı, Yandex'e özel anahtar kelime araştırması yap** (Yandex Wordstat aracı ücretsiz ve halka açık) — Google Keyword Planner'daki hacimler Yandex'teki gerçek Rusça arama davranışını yansıtmayabilir.
185. **Rusça sayfalarda Yandex Zen (Rusya'da popüler bir içerik/haber platformu) gibi Rusya'ya özel dağıtım kanallarını değerlendir** — Pinterest/Instagram'ın Rusya'da erişim durumu değişkenlik gösterebilir, bu yüzden Rusya'ya özel yerel platformları da araştırmak gerekir.
186. **İran (#4 kaynak pazar) için de arama motoru/internet erişimi davranışının farklı olabileceğini unutma** — VPN kullanımı ve platform kısıtlamaları göz önünde bulundurularak Farsça içerik dağıtım stratejisi ayrıca araştırılmalı, doğrudan Google/Meta odaklı standart stratejiyle birebir aynı sonucu vermeyebilir.

---

## 🧩 GRANÜLER TEKNİK SEO KONTROL LİSTESİ (madde 9-17'nin detaylandırılmış hali)

Önceki "schema ekle", "performansı iyileştir" gibi genel maddelerin her biri, gerçekte tek tek uygulanması/kontrol edilmesi gereken ayrı kalemlerden oluşur:

187. `FAQPage` schema.org işaretlemesi her SSS bloğuna eklenmeli.
188. `TouristAttraction` schema her gezilecek yer kaydına eklenmeli.
189. `LocalBusiness`/`Restaurant` schema her restoran kaydına eklenmeli.
190. `BreadcrumbList` schema her sayfaya (Anasayfa > Bölge > Şehir hiyerarşisini yansıtacak şekilde) eklenmeli.
191. `Review`/`AggregateRating` schema, gerçek kullanıcı yorumu sistemi kurulduğunda (madde 35) eklenmeli — sahte/uydurma puanla asla doldurulmamalı.
192. `ImageObject` schema görsellerin lisans/atıf bilgisiyle birlikte eklenmesi düşünülmeli.
193. `Organization` schema, site kimliği (logo, iletişim, sosyal medya hesapları) için ana sayfaya eklenmeli.
194. `WebSite` + `SearchAction` schema, Google'ın sitenin arama kutusunu doğrudan SERP'te göstermesini (sitelinks search box) mümün kılabilir.
195. **LCP (Largest Contentful Paint) hedefi 2.5 saniyenin altında tutulmalı** — Core Web Vitals'ın üç ana metriğinden biri, ayrı ayrı ölçülüp takip edilmeli.
196. **INP (Interaction to Next Paint) hedefi 200 milisaniyenin altında tutulmalı** — özellikle filtre/sekme etkileşimlerinin yoğun olduğu şehir sayfalarında kritik.
197. **CLS (Cumulative Layout Shift) hedefi 0.1'in altında tutulmalı** — görsellere/reklamlara önceden genişlik-yükseklik (width/height) tanımlanmadan bu skor kolayca bozulur, reklam yükleneli sayfa "zıplarsa" hem kullanıcı hem Google bunu cezalandırır.
198. **Tüm görseller WebP/AVIF formatına çevrilmeli** (mevcut JPEG/PNG yerine), dosya boyutu ciddi küçülür.
199. **Görsellerde `srcset` ile farklı ekran boyutlarına uygun boyutlar sunulmalı** — mobil kullanıcıya masaüstü boyutunda dev bir görsel indirtmek gereksiz veri/hız kaybıdır.
200. **Görünür alanın (above-the-fold) hemen altındaki görseller `lazy loading` ile geciktirilmeli**, ama ilk görünen hero görseli lazy-load edilmemeli (LCP'yi yavaşlatır).
201. **XML sitemap'te her sayfa tipi için `changefreq`/`priority` değerleri mantıklı ayarlanmalı** — İstanbul gibi sık güncellenen sayfalar "daily/high priority", durağan sayfalar (Gizlilik Politikası gibi) "yearly/low priority" olmalı.
202. **`robots.txt` dosyasında hangi yolların engellendiği (örn. `/kayitlerim`) düzenli gözden geçirilmeli** — yanlışlıkla önemli bir sayfa da engellenmiş olabilir, bu tamamen o sayfayı Google'dan siler.

---

## 🗓️ TÜRKİYE'YE ÖZGÜ SEZONLUK İÇERİK TAKVİMİ (madde 157'nin detaylandırılmış hali)

Her biri arama hacminin belirgin şekilde arttığı, tarihi önceden bilinen ve bu yüzden **önceden hazırlanabilecek** dönemler:

203. **Yılbaşı tatili** (Aralık ortası-Ocak başı) — "yılbaşında nereye gidilir", kar/termal içerik önceden hazır olmalı.
204. **Yarıyıl tatili** (Şubat, okullar tatile girince) — aile/çocuk odaklı kısa tatil içeriği.
205. **Ramazan Bayramı** (dini takvime göre her yıl kayar, tarih önceden bilinir) — bayram tatili rotaları, bayram namazı kılınabilecek tarihi camiler gibi bayrama özel açılar.
206. **23 Nisan** — genelde tek günlük/hafta sonu kaçamağı aramaları.
207. **19 Mayıs** — benzer şekilde kısa kaçamak aramaları.
208. **Kurban Bayramı** (genelde yaz aylarına denk gelir, en uzun resmi tatillerden biri) — en yüksek hacimli "bayram tatili" arama dönemi, içerik en az 3-4 hafta önceden hazır olmalı.
209. **Yaz tatili ana sezonu** (Haziran-Eylül) — zaten örtük olarak var ama ayrı bir "yaz tatili planlama" kampanyası/içerik seti olarak ele alınmalı.
210. **30 Ağustos** — kısa kaçamak.
211. **Sonbahar kısa hafta sonları** (Ekim-Kasım) — "az kalabalık, ucuz sezon" açısından pazarlanabilecek, rakiplerin çoğunun atladığı sakin bir dönem.
212. **29 Ekim** — kısa kaçamak.
213. **Kar/kayak sezonu başlangıcı** (Aralık) — madde 160 ile bağlantılı, kayak merkezlerine özel içeriğin bu dönemden önce yayında olması gerekir.
214. **Bahar/çiçeklenme dönemi** (Nisan-Mayıs, örn. Emirgan lale, badem çiçeği açan bölgeler) — görsel açıdan çok paylaşılabilir, Instagram/Pinterest'te özellikle güçlü performans gösteren bir mevsimsel içerik türü.

---

## 🚗🏔️🍷 SEYAHAT TARZI VERTICAL'LERİNİN TAM LİSTESİ (madde 165'in detaylandırılmış hali)

Her biri ayrı bir arama niyeti, ayrı bir kitle ve ayrı bir hub sayfası potansiyeli taşır:

215. Karavan & Kamp (zaten detaylandırıldı, madde 164-171)
216. Glamping / lüks çadır konaklama
217. Trekking / uzun yürüyüş rotaları (Likya Yolu, Kaçkarlar, Toros Dağları)
218. Bisiklet turu rotaları
219. Dağcılık / zirve tırmanışı noktaları
220. Kış sporları / kayak merkezleri (madde 160 ile bağlantılı)
221. Dalış (scuba diving) noktaları
222. Yamaç paraşütü / ekstrem spor merkezleri (Ölüdeniz gibi)
223. Rafting / nehir sporları
224. Safari / jeep turu rotaları (özellikle Kapadokya, Toroslar)
225. Sıcak hava balonu turları (Kapadokya odaklı ama şablon başka bölgelere de uyarlanabilir)
226. Termal / sağlık turizmi (kaplıcalar)
227. Spa / wellness kaçamakları
228. Balayı / romantik kaçamak rotaları
229. Aile ve çocuk dostu rotalar
230. Evcil hayvan dostu mekanlar/oteller
231. Sırt çantalı / bütçe gezgini rotaları
232. Lüks / butik otel odaklı rotalar
233. Gastronomi turu (yöresel mutfak odaklı, mevcut "yöresel yemek" bölümünden daha derin, restoran zinciri/lezzet rotası şeklinde)
234. Şarap turizmi (bağcılık bölgeleri: Kapadokya, Şirince, Trakya)
235. Fotoğrafçılık turu (en iyi çekim noktaları, gün doğumu/batımı saatleri)
236. Kültür-tarih turu (müze/ören yeri odaklı derinlemesine rotalar)
237. Dini/inanç turizmi (hem İslami hem Hristiyan/Musevi mirası — Türkiye'nin çok dinli tarihi mirası, özellikle yabancı turist için güçlü bir segment)
238. Alışveriş/çarşı rotaları (kapalıçarşı, yerel el sanatları)
239. Festival turizmi (yerel festival takvimine bağlı, madde 42 ile bağlantılı)

---

## 💰 İSİMLENDİRİLMİŞ AFFİLİATE/MONETİZASYON ORTAKLARI (madde 37/130'un detaylandırılmış hali)

240. **Booking.com** affiliate programı — otel rezervasyonu, uluslararası ve yerli kullanıcıda güçlü marka bilinirliği.
241. **GetYourGuide** — tur/aktivite rezervasyonu, özellikle yabancı turistte güçlü.
242. **Viator** (TripAdvisor'ın tur platformu) — aynı kategori, alternatif/ek gelir kanalı olarak değerlendirilebilir.
243. **Trivago** — otel fiyat karşılaştırma affiliate'i.
244. **Enuygun.com** — yerli uçak/otobüs/otel fiyat karşılaştırma, Türkçe pazarda güçlü.
245. **Obilet.com** — yurt içi otobüs bileti affiliate'i, özellikle şehirler arası kısa rota içeriğiyle (madde 156) doğal uyum sağlar.
246. **Skyscanner** — uçuş karşılaştırma, uluslararası kullanıcıda güçlü.
247. **Airbnb** affiliate/ortaklık programı — özellikle butik/glamping/alternatif konaklama içerikleriyle örtüşür.
248. **Yerli araç kiralama firmaları** (ör. yerli agregatör platformlar) — karavan/kamp ve kendi aracıyla gezen kullanıcı segmentiyle doğrudan örtüşür.

---

## 📱 PLATFORMA ÖZEL SOSYAL MEDYA TAKTİKLERİ (madde 86-88/122-126'nın detaylandırılmış hali)

249. **Instagram Reels** — kısa, atmosfer video + yerinde metin overlay ("3 günde Kapadokya" gibi).
250. **YouTube Shorts** — aynı video içeriğinin YouTube'a özel altyazı/başlık optimizasyonuyla yeniden yayını.
251. **TikTok** — özellikle genç/bütçe gezgini kitlesine hitap eden, daha ham/samimi ton gerektiren ayrı bir içerik stili (Reels'in birebir kopyası değil).
252. **Twitter/X thread'leri** — "Bilir misin?" trivia içeriğinin (madde 149) kısa thread formatına uyarlanması.
253. **Facebook grupları** — Türkiye'de çok büyük ve aktif seyahat/gezi toplulukları var, doğrudan reklam değil organik/değer katan paylaşım stratejisiyle yaklaşılmalı.
254. **Bing Webmaster Tools'a da kayıt** — Google dışında Bing/Microsoft arama trafiği de küçük ama ihmal edilmemesi gereken bir ek kaynak, kayıt maliyeti sıfıra yakın.

---

## ♿🔒📊 ERİŞİLEBİLİRLİK / GÜVENLİK / ANALİTİK GRANÜLER KONTROL LİSTESİ (madde 37/38/133'ün detaylandırılmış hali)

255. Klavye ile (Tab tuşuyla) sitenin tüm etkileşimli öğelerine (menü, filtre, buton) erişilebildiğinden emin ol.
256. Metin/arkaplan renk kontrastının WCAG AA standardı olan 4.5:1 oranını karşıladığını kontrol et.
257. Tüm görsellere anlamlı `alt` metni eklendiğinden emin ol (SEO'ya da doğrudan katkısı var).
258. Form alanlarının (iletişim, bülten) her birinin bir `<label>` ile ilişkilendirildiğinden emin ol.
259. Klavye ile gezinirken hangi öğenin odakta olduğunu gösteren görsel bir odak göstergesi (focus ring) bulunduğundan emin ol.
260. HTTPS'in zorunlu olduğundan ve HTTP isteklerinin otomatik yönlendirildiğinden emin ol.
261. HSTS (HTTP Strict Transport Security) başlığının aktif olduğunu kontrol et.
262. İletişim/bülten formlarına temel bir spam koruması (CAPTCHA veya honeypot alanı) eklenmeli.
263. Bağımlılıkların (npm paketleri vb.) güncel ve bilinen güvenlik açığı taşımadığından düzenli kontrol edilmeli.
264. **Google Analytics 4 kurulumu ve doğrulaması** — hangi sayfanın ne kadar trafik aldığı, hangi kaynaktan geldiği izlenmeden hiçbir büyüme kararı sağlıklı alınamaz.
265. **Google Search Console doğrulaması ve düzenli takibi** — hangi sorgularla, hangi pozisyonda göründüğün olmadan SEO çalışmasının işe yarayıp yaramadığı bilinemez.
266. **Microsoft Clarity gibi ücretsiz bir heatmap/session-recording aracı kurulması düşünülmeli** — kullanıcıların sayfada nereye tıkladığını, nerede takıldığını görmek, madde 172-180'deki tasarım kararlarını varsayımla değil veriyle almayı sağlar.
267. **Affiliate link tıklama takibi (conversion tracking) kurulmalı** — hangi affiliate ortağının (madde 240-248) gerçekten gelir getirdiğini bilmeden bütçe/zaman hangi ortağa öncelik verileceği bilinemez.

---

## 📝 ÖRNEK "MEŞHURDUR" CÜMLELERİ — BİRDEN FAZLA ŞEHİR İÇİN SOMUT ŞABLON (madde 147'nin çoklu örneği)

Sistemi somutlaştırmak için birkaç büyük şehir için gerçek, kısa örnek cevap taslağı (bunlar doğrudan kopyalanabilir taslaklardır, editör tarafından son kontrolden geçirilmeli):

268. **Kapadokya/Nevşehir:** "Kapadokya; peri bacaları adı verilen doğal kaya oluşumları, yeraltı şehirleri (Derinkuyu, Kaymaklı) ve sabah sıcak hava balonu turlarıyla meşhurdur."
269. **Antalya:** "Antalya; turkuaz kıyıları, antik Aspendos tiyatrosu ve Türkiye'nin en büyük deniz turizmi merkezi olmasıyla meşhurdur."
270. **Bodrum:** "Bodrum; beyaz badanalı evleri, antik Halikarnas Mozolesi'nin kalıntıları ve canlı gece hayatıyla meşhurdur."
271. **Trabzon:** "Trabzon; Sümela Manastırı'nın uçurumdaki konumu, yayla kültürü ve Karadeniz'e özgü hamsi/mısır ekmeği mutfağıyla meşhurdur."
272. **Mardin:** "Mardin; taş evleri, çok dinli/çok kültürlü mirası ve Mezopotamya ovasına bakan tarihi silüetiyle meşhurdur."
273. **Şanlıurfa:** "Şanlıurfa; dünyanın bilinen en eski tapınak kalıntısı Göbeklitepe'ye ve Hz. İbrahim'in doğduğuna inanılan mağaraya ev sahipliği yapmasıyla meşhurdur."
274. **Konya:** "Konya; Mevlana Celaleddin Rumi'nin türbesi, Sema töreni (semazenler) ve Selçuklu mimarisiyle meşhurdur."

---

## 📲 WHATSAPP / SOSYAL PAYLAŞIM ÖNİZLEMESİ (yeni — link paylaşınca güzel görünme sorunu)

275. **Ana sayfa, Hakkımızda, İletişim, Gizlilik/Çerez Politikası gibi kurumsal sayfalarda `og:image` etiketi tamamen eksik** (bu oturumda çekilen tüm bu sayfaların meta verisinde og:image satırı hiç yoktu, sadece bölge/şehir sayfalarında hero görseli olduğu için og:image vardı). Bu, WhatsApp/Instagram/Facebook'ta bu sayfaların linki paylaşıldığında **görselsiz, sadece metin önizlemesi** çıkacağı anlamına gelir — özellikle ana sayfa linki en çok paylaşılacak link olduğu için bu öncelikli bir düzeltme.
276. **Her sayfaya (özellikle ana sayfa) mutlaka bir `og:image` ekle** — ideal boyut 1200×630px (1.91:1 oran), dosya boyutu 5MB altı, format JPG/PNG. Bu boyut hem WhatsApp hem Facebook hem Twitter/X önizlemesinde net görünür.
277. **`og:image` URL'inin mutlaka tam/mutlak adres (https://... ile başlayan) olması gerekir**, göreli (relative) yol değil — aksi halde bazı platformlar görseli hiç çekemez.
278. **WhatsApp önizlemeleri agresif şekilde cache'lenir** — bir sayfanın og:image'ini değiştirdikten sonra WhatsApp'ta hâlâ eski görsel/bilgi çıkabilir. Bunu zorla yenilemek için Meta'nın (Facebook'un) ücretsiz "Sharing Debugger" aracını (`developers.facebook.com/tools/debug/`) kullanıp ilgili URL'i "Scrape Again" ile yeniden taratmak gerekir — WhatsApp önizlemesi de bu Meta altyapısını kullanır.
279. **Yeni bir sayfa/görsel yayınladıktan sonra kendi kendine WhatsApp'tan bir test mesajı atıp önizlemenin doğru çıktığını görsel olarak doğrulama alışkanlığı edin** — bu, kod yazmadan yapılabilecek en hızlı kontrol yöntemi.

---

## 🆕 CANLI ARAŞTIRMADAN ÇIKAN YENİ, DOĞRULANMIŞ BULGULAR

280. **[YENİ, KRİTİK] Harita bileşeni sunucu tarafında sessizce hata veriyor.** Şehir sayfalarında harita bileşeninin HTML çıktısında `data-dgst="BAILOUT_TO_CLIENT_SIDE_RENDERING"` ve `data-msg="Switched to client rendering because the server rendering errored:"` izleri bulundu — yani Next.js sunucu tarafında **gerçek bir hata alıp** haritayı client-side render'a düşürüyor, ama hatanın asıl mesajı production build'de gizlenmiş durumda. Bu hem performansı (SSR'ın avantajını kaybetmek) hem de SEO'yu (harita içeriği yine sunucu çıktısında yok) etkiliyor. Dev sunucu loglarına bakılarak gerçek stack trace bulunmalı ve kök neden (muhtemelen harita kütüphanesinin sunucu ortamında çalışmayan bir tarayıcı API'sine — `window`, `document` gibi — erişmeye çalışması) düzeltilmeli.
281. **[DOĞRULAMA] Site `google-site-verification` meta etiketi taşımıyor** — bu, Google Search Console'a meta-tag yöntemiyle henüz kayıt/doğrulama yapılmadığını gösteriyor (DNS yöntemiyle doğrulanmış olma ihtimali var, bu ancak GSC hesabına girerek teyit edilebilir — madde 133/265 ile aynı `[B]` konusu, hesap sahibi tarafından kontrol edilmeli).
282. **[İŞ AKIŞI DERSİ] Bu bulgu, kurduğumuz "her maddeden sonra test et, belirsizlikte dur" kuralının tam olarak işe yaradığını kanıtladı** — kör bir "muhtemelen budur" düzeltmesi yapılsaydı, hem asıl kök neden (SSR'da veri fetch'i yok) hem de bonus bulgu (harita'daki gizli sunucu hatası) kaçırılmış olurdu. Bu yöntemi (uygula → canlı doğrula → belirsizlikte dur) sonraki tüm fazlarda da aynı disiplinle sürdür.
283. **[YENİ, ÇOK KRİTİK] "Sahte çok dillilik" — `/en`/`/de`/`/ar` altyapısı var ama içerik çevrilmemiş, bu SEO açısından hiç çeviri olmamasından daha kötü olabilir.** Claude Code production'da doğrudan test etti: dil route'ları, hreflang etiketleri, dil seçici ve sitemap girişleri (2036 URL'nin 509'u `/en/` altında) gerçekten canlı ve çalışıyor — madde 105-113'teki altyapı işi büyük ölçüde zaten yapılmış. AMA `translateDataText()` fonksiyonu gerçek bir çeviri motoru değil, sadece birkaç sabit kategori kelimesi için (örn. "Gezilecek Yer" → "Things to See") find-replace sözlüğü. Şehir açıklaması, mekan bilgisi gibi asıl uzun içerik hiç çevrilmiyor, ham Türkçe basılıyor. Sonuç: `/en/bolgeler/karadeniz/amasra` sayfası `<html lang="en">` diyor ama `<title>` ve meta description hâlâ tamamen Türkçe. **Bu, Google'a "bu sayfa İngilizce" diye yanlış beyanda bulunup İngilizce olmayan içerik sunmak demek — dil/içerik uyuşmazlığı Google tarafından cezalandırılabilir, ve İngilizce arayan gerçek bir turist için de kafa karıştırıcı/güvenilmez bir deneyim.** Madde 105 artık "çeviri yap" değil, **"gerçek bir çeviri süreci kur (profesyonel çeviri veya en azından kaliteli bir makine çevirisi API'si — Google Translate API/DeepL gibi — entegre et, tüm uzun metin alanlarını kapsayacak şekilde)"** olarak güncellendi — öncelik sırası değişmedi ama iş tanımı netleşti. Hreflang/canonical URL'lerinin hâlâ www'suz domain göstermesi ayrı bir hata değil, henüz production'a deploy edilmemiş Faz 3 düzeltmesiyle aynı kök nedene bağlı, tutarlı. *(✅ GÜNCELLEME — Faz 9a'da çözüldü: gerçek DeepL/Google Translate pipeline'ı kuruldu, sayfa bazlı koşullu noindex mimarisi uygulandı; artık gerçekten çevrilmiş şehirler indexlenebilir, çevrilmemişler noindex kalıyor. Detay için Uygulama Sırası/İlerleme Durumu bölümüne bakınız.)*
284. **[YENİ] Pamukkale — Türkiye'nin en çok aranan/UNESCO Dünya Mirası listesindeki turistik yerlerinden biri — veri setinde hiçbir şekilde mevcut değil.** Faz 9a'daki batch çeviri denemesi sırasında keşfedildi: ne şehir ne ilçe kaydı olarak bir route var. Bu, çeviriden önce gelen bir **içerik boşluğu** — önce Türkçe içerik/veri (madde 1'deki gibi gerçek, doğrulanmış mekân bilgisi) oluşturulmalı, ancak sonra çeviri sırasına girebilir. `[B]`, gerçek içerik/veri üretimi gerektiriyor, kodla çözülemez. Benzer şekilde **Marmaris** de bağımsız bir şehir kaydı değil, var olmayan bir "Muğla" üst şehrine bağlı ilçe kaydı — bu, veri modelindeki daha genel bir tutarlılık sorununu da işaret ediyor (bazı önemli turistik ilçelerin üst şehir kaydı eksik/hatalı).
285. **[YENİ, ÇÖZÜLDÜ] Tanınmış turistik yerlerin eksik/dağınık veri mimarisi — tekrarlayan bir kalıp.** Batch çeviri için aday şehir taraması sırasında ortaya çıktı: **Alanya** ve **Marmaris** bağımsız `City` değil, `districts.ts`'te ilçe kaydı; **Selçuk/Efes** ve **Ölüdeniz** veri setinde hiç yok (Ölüdeniz sadece Fethiye'nin içinde bir alt-durak olarak geçiyor). Bu, tek bir eksik kayıt değil — Türkiye'nin en çok aranan turistik isimlerinden dördünün aynı anda ya hiç yok ya da "üst şehri eksik ilçe" durumunda olması, **veri modelinin/içerik üretim sürecinin sistematik bir boşluğuna** işaret ediyor. Öneri: district-seviyeli sayfa/çeviri pipeline'ı kurulmadan önce, önce hangi önemli turistik yerlerin City/district olarak hiç temsil edilmediğine dair kapsamlı bir envanter çıkarılmalı (madde 141'deki "İstanbul'un küçük kasabayla aynı derinlikte olması" bulgusuyla aynı kökten bir sorun: içerik kapsamı, gerçek turistik önemle orantılı büyümemiş). *(✅ ÇÖZÜLDÜ: Marmaris gerçek, doğrulanmış curated verilerle eklendi. Selçuk/Efes/Ölüdeniz/Alanya taraması yapıldı, mevcut curated veride yeterli kapsam bulundu. Commit `fb5569c`, production'da.)*
286. **[YENİ] FAQ bölümünün 10 sorusundan 5'i tamamen şablon/uydurma içerik — madde 34/167'nin ihlali.** Faz 10'da (madde 82) keşfedildi: `FAQSection.tsx`'te "en popüler yerler", "konaklama seçenekleri", "hediyelik önerileri", "çocuklu aileler için uygunluk", "ilk kez ziyaret tavsiyeleri" sorularının cevapları her şehirde birebir aynı sabit metin, sadece şehir adı değişiyor (örn. "en popüler yerler" cevabı her şehirde "tarihi kaleler, kanyonlar, müzeler, antik kent kalıntıları..." diyor, o şehrin gerçekten kanyonu/antik kenti olup olmadığına bakılmaksızın). Karar: türetilebilir olanlar (en popüler yerler, konaklama seçenekleri) gerçek curated veriye (`city.highlights`, `city.accommodations`) bağlanacak; gerçek veri kaynağı olmayanlar (hediyelik, çocuklu aile uygunluğu, ilk-kez-ziyaret) kaldırılacak — az ama gerçek soru, çok ama sahte sorudan iyi. *(✅ ÇÖZÜLDÜ, Faz 10'da — bkz. İlerleme Durumu)*
287. **[YENİ, DÜŞÜK ÖNCELİK] Mapbox API cache'i production'da paylaşılmıyor.** `/api/directions` route'undaki in-memory `Map` tabanlı cache, Vercel serverless fonksiyonlarının her isteği farklı bir instance'a dağıtması yüzünden hiçbir zaman "hit" almıyor (`cached:false` her seferinde) — kod doğru çalışıyor, sonuç doğru geliyor, ama Mapbox'a gereğinden fazla API çağrısı yapılıyor (maliyet/kota açısından madde 55'in "cache'le" önerisi tam karşılanmıyor). Gerçek çözüm kalıcı bir cache katmanı (Vercel KV veya Edge Config) — düşük öncelikli, maliyet gerçek bir soruna dönüşmedikçe acil değil.
288. **[YENİ, KOZMETİK] Çok yakın duraklar arası mesafe "0 km · ~1 dk" gösteriyor.** Gerçek Mapbox verisi ~100 metrelik mesafeleri 0.0 km'ye yuvarlıyor (fallback/hata değil, gerçek API cevabı) — görsel olarak tuhaf duruyor. Öneri: 0.1 km altındaki mesafelerde "<100 m" veya "yürüme mesafesinde" gibi bir eşik gösterimine geçmek, ham "0 km" yerine.
289. **[YENİ, ÇÖZÜLDÜ] Görsel/etiket kategori eşleşme hatası — sistemik, 3 mekanı etkiliyor.** `PlaceholderImage.tsx`'teki otomatik kategori tahmin mantığı, etiket metninde "kale/antik/tiyatro" gibi anahtar kelimeler arıyor ama "kule"/"saat" listede yoktu — bu yüzden "Kordon ve saat kulesi" (İzmir) gibi etiketler `historical` yerine varsayılan `nature` kategorisine düşüp tamamen alakasız bir görsel (orman/vadi fotoğrafı) alıyordu. Veri kaydındaki gerçek görsel yolu (`/images/izmir-kordon.jpg`) zaten hiç kullanılmayan ölü kod olduğu ayrıca ortaya çıktı — görsel tamamen otomatik/hash-tabanlı seçiliyor. Tüm veri seti taranarak aynı kalıba düşen 2 ek mekan bulundu (İstanbul: Galata Kulesi, Kız Kulesi) — üçü de tek düzeltmeyle (anahtar kelime listesine "kule"/"saat" eklenmesi) çözüldü.
290. **[İNCELENDİ, AKTİF BUG DEĞİL] Bir çevrilmiş sayfanın (İzmir/EN) geçici olarak Türkçe içerik gösterdiği rapor edildi.** Cache dosyası, hash eşleşmesi ve canlı production testi (curl) uçtan uca doğru İngilizce içerik gösterdi — response header'larında `X-Vercel-Cache: HIT` ve yüksek `Age` değeri görüldü, muhtemelen deploy'un edge node'lara tam yayılmadığı bir ana denk gelinmiş (projenin başındaki "İletişim sayfası eski görünüyor" olayıyla aynı sınıf). Kod tarafında bir hata bulunamadı — kullanıcı sert yenileme ile doğrulayacak.
291. **[YENİ, ÇÖZÜLDÜ] `Gallery.tsx`, `PlaceholderImage`'a `regionSlug` geçmiyor — tüm şehirlerin galeri görselleri sessizce Marmara bölge havuzuna düşüyor.** Madde 289'un doğrulaması sırasında bulundu: kategori düzeltmesi (kule/saat → historical) sonrası İzmir'in galerisinde artık doğru kategoride (tarihi yapı) ama **yanlış bölgeden** (Marmara/Sultanahmet, Ege değil) bir görsel çıktığı görüldü. Kök neden: `Gallery.tsx` bileşeni `regionSlug` prop'unu hiç iletmiyor, `PlaceholderImage` bu durumda varsayılan olarak Marmara havuzuna düşüyor — sistemik bir hata, sadece İzmir'e özgü değil, muhtemelen çoğu şehrin galeri küçük resimlerini etkiliyor. *(✅ ÇÖZÜLDÜ: prop eklendi, iki bölgede (Ege/İzmir, Karadeniz/Amasra) gerçek Unsplash foto ID'leri kaynak koddaki bölge havuzu tanımlarıyla birebir karşılaştırılarak doğrulandı, regresyon yok.)*
292. **[YENİ, ÇOK KRİTİK, GÖRSEL OLARAK BARİZ] "Generated filler" 500 mekan verisi — gerçek kullanıcının anında fark edeceği kadar bariz kopya/şablon içerik.** Canlı sitede İzmir'in "Zaman Varsa" filtresi kontrol edilirken keşfedildi: listelenen mekanların büyük kısmı bariz bir isim jeneratöründen üretilmiş, birbirinin neredeyse kopyası — örn. "Kutlu İzmir Tarihi Çarşı" farklı sahte adreslerle (Mahalle No: 126, Mahalle No: 96) **iki kez**, "Geleneksel İzmir Tarihi Çarşı" **üç kez**, "Gözde İzmir El Sanatları Pazarı" ve "Büyük İzmir El Sanatları Pazarı" **aynı sahte adrese** (Mahalle No: 42) sahip. Hepsinin açıklaması birebir aynı şablon cümle, hepsinin erişilebilirlik notu birebir aynı. İsim kalıbı: (Büyük/Kutlu/Gözde/Eski/Ulu/Gizli/Geleneksel/Yeni/Yüce/Saklı) + Şehir + (Antikacılar Sokağı/Tarihi Çarşı/El Sanatları Pazarı/Baharatçılar Çarşısı). Bu, madde 1/34/167'de kavramsal olarak zaten uyarılmış "sahte/şablon veri" sorununun **somut, gözle görülür ve gerçek kullanıcı güvenini anında kırabilecek** kanıtı — sadece bir SEO/teknik risk değil, doğrudan kullanıcı deneyimi felaketi. *(✅ KÖK NEDEN DOĞRULANDI VE ÇÖZÜM KARARI VERİLDİ: `generatePlacesForCity()`'nin isim havuzu kapasitesi — 13 sıfat × 5 son ek = 65 benzersiz isim/kategori — talebin (kategori başına ~82 mekan, toplam 500) çok altında, çakışma matematiksel olarak kaçınılmaz. Bu 84 şehrin tamamını etkiliyor. Karar: "curated-only mod" — 500'e tamamlama mantığı tamamen devre dışı bırakılacak, sadece gerçek ~10 kayıt/şehir gösterilecek. Gerekçe: alternatif [tekrar-önleme, havuzu büyütme] sahte veriyi daha "temiz" göstererek kullanıcının gerçek sanmasına yol açar — bu, projenin "dürüst az, sahte çok değil" ilkesine aykırı olurdu.)* *(✅ ÇÖZÜLDÜ VE PRODUCTION'DA DOĞRULANDI: İzmir/İstanbul/Bayburt'ta `totalCount: 10, GEN: 0` (önceden 500/50), canlı metin artık "10 kayıttan 10 adeti gösteriliyor". Önceki iki düzeltme (kule/saat kategorisi, regionSlug) ve HSTS header'ı da regresyon olmadan doğrulandı.)*

---

## 294. [YENİ, ÇÖZÜLDÜ] 84 şehirlik otomatik denetim + 116 kopya kayıt temizliği

Kapsamlı bir otomatik denetim script'i (6 kriter: hava durumu, rota mesafesi/zigzag, rozet sırası, öğün-zaman eşleşmesi, curated-only regresyonu, kopya isim) 84 şehrin tamamında çalıştırıldı.

**5/6 kriter baştan itibaren 84/84 şehirde temizdi** — önceki oturumların düzeltmelerinin (rota optimizasyonu, hava durumu clamp'i, rozet sırası, öğün-zaman senkronu, curated-only mod) tam ölçekte kalıcı olduğunu doğruladı.

**6. kriter (kopya isim) gerçek ve sistemik çıktı: 61/84 şehirde 116 kopya kayıt.** Elle doğrulanan örnekler: Safranbolu'da aynı isimli 2 kayıt **240km uzaklıkta farklı koordinatlarla** (biri tamamen yanlış konumda — aktif zarar), Trabzon'da Sümela Manastırı 2 kez, Şanlıurfa'da Göbeklitepe 2 kez.

**Çözüm:** Koordinat farkına göre 2 gruba ayrıldı — Grup A (17 kayıt, koordinat da uyuşmuyor, şehir merkezine yakın olan tutuldu) ve Grup B (99 kayıt, koordinat aynı, daha eksiksiz açıklama tutuldu). 4 partide (~15 şehir/parti), **her parti sonrası ayrı build+test** ile uygulandı — tek seferde 84 şehri değiştirip sona test etmek yerine kademeli ilerlendi. Sonuç: **116/116 kayıt, sıfır başarısız silme, sıfır boş-kategoriye-düşen şehir.** Audit script'i tekrar çalıştırılıp **84/84 şehir, 6/6 kriter temiz** olarak doğrulandı.

---

## 295. [YENİ, ÇÖZÜLDÜ] Safranbolu'da 11 kayıt yanlış (250km uzak) koordinatta — audit script'ine kalıcı kontrol eklendi

Production'da bağımsız kontrol sırasında bulundu: Safranbolu'nun rota sayfasında "Hıdırlık Tepesi"ne geçişte 317.7 km/~596 dk "UZUN TRANSFER" gösteriyordu — şehrin kendi panorama noktasına imkansız bir mesafe. Günlük 1'in tüm durakları yanlış bir koordinat kümesinde (40.75°K/35.48°D, Çorum/Amasya civarı) kümelenmiş, Günlük 2/3 gerçek Safranbolu koordinatlarını (41.25-41.3°K/32.65-32.75°D) kullanıyordu.

**Teşhis:** Madde 294'ün kopya-temizliği kalıntısı değil, tamamen ayrı ve orijinal bir veri girişi hatası. `karadeniz.ts:672`'deki şehir-seviyesi koordinat yanlıştı; dosyadaki 11 kayıt (Çarşı, Kaymakamlar Evi, Hıdırlık Tepesi, Cinci Hanı, Yörük Köyü, Kadıoğlu Şehzade Sofrası, Lokum ve Kahve Evi, Havuzlu Konak Restoran, Gül Evi, Cinci Han Otel, şehir alanı) eski/yanlış koordinatta kalmıştı — ama dosyada **her birinin zaten doğru koordinatlı bir "kardeş" kaydı** vardı (örn. aynı Hıdırlık Tepesi'nin çay bahçesi/konak versiyonu doğru koordinattaydı). 84 şehir >150km eşiğiyle tarandı, tek istisna (Mersin/Anamur Kalesi gibi) meşru uzak-ama-aynı-il gezi noktalarıydı, hata değil — Safranbolu tek gerçek vaka.

**Çözüm:** Yanlış 11 kayıt, dosyanın kendi doğrulanmış koordinatlarına hizalandı (yeni koordinat uydurulmadı). Bu kontrol (şehir içi duraklar arası >150km mesafe, meşru istisnalar hariç) **84 şehirlik audit script'ine kalıcı olarak eklendi** — gelecekte tekrar çalıştırılabilir. *(✅ ÇÖZÜLDÜ VE DOĞRULANDI: 11 kayıt hizalandı (şehir alanı + 5 attraction + 3 restaurant + 2 accommodation), Safranbolu'nun 3 günlük rotası yeniden oluşturuldu — artık tüm duraklar gerçek Safranbolu'da kümeleniyor, "UZUN TRANSFER" yok. Kalıcı `scripts/audit-cities.ts` oluşturuldu (6 kontrol: hava durumu, rozet sırası, öğün-zaman, curated-only, kopya isim, koordinat aykırı değeri). 84 şehir yeniden tarandı: Safranbolu temiz, tek kalan bulgu Mersin/Anamur — gerçek, meşru bir ili-içi uzak gezi noktası, hata değil. Not: ilk denemede eklenen "ardışık durak >100km" kontrolü Van/Ağrı/Erzincan gibi büyük illerde yanlış pozitif ürettiği için kaldırıldı — iyi bir öz-düzeltme.)* *(✅ İKİNCİ TUR DOĞRULAMA: Kullanıcının kendi web-fetch aracında bu URL'i tekrar tekrar çekmesi yüzünden görünen "hâlâ 317km" görüntüsünün gerçek olup olmadığı ayrıca sorgulandı — production'da `curl` ile "Hıdırlık" adını taşıyan 3 ayrı kaydın (attraction/restoran/konaklama, üç farklı POI türü aynı tepe için) üçünün de doğru koordinatta (41.2528/32.6906) olduğu doğrulandı. Sonuç: kullanıcı tarafında görülen eski görüntü, fetch aracının bilinen önbellek sınırlamasıydı — gerçek bir regresyon değildi, kod değişikliği gerekmedi.)*

## 296. [YENİ, ÇÖZÜLDÜ, YÜKSEK ÖNCELİKLİ] İlçe sayfalarında Google'a sahte otel/restoran verisi sunuluyordu — spam cezası riski

SEO derinleştirmesi sırasında bulundu: `district/page.tsx`, 40+ ilçe sayfasının her birinde **tamamen uydurma** Hotel/Restaurant JSON-LD üretiyordu — sahte isim (`"Lüks ${district.name} Butik Oteli"`), sahte puan (4.8), sahte fiyat (2500 TL), sahte adres (`"${district.name} Oteller Bölgesi No: 15"`). `District` tipinde hiç accommodation/restaurant alanı yoktu — bu işletmeler gerçekte var olmayan yerlerdi, Google'a gerçek varlıklarmış gibi sunuluyordu. Şehir seviyesi sayfa bunu doğru yapıyordu (gerçek `city.accommodations/restaurants`'tan besleniyordu), sadece ilçe sayfası istisnaydı.

**Neden kritik:** Bu, madde 34/167'nin işaret ettiği "sahte veri" probleminin en ciddi versiyonu — sadece kullanıcı güvenini değil, **Google'ın structured-data spam tespitini** tetikleyip tüm siteye manuel ceza getirebilirdi.

**Çözüm:** Sahte Hotel/Restaurant blokları tamamen kaldırıldı, gerçek olan BreadcrumbList + TouristDestination korundu. 40+ ilçe sayfasında curl ile doğrulandı, hiçbir sahte şema kalmadı.

## 297. [YENİ, ÇÖZÜLDÜ] Profesyonel SEO derinleştirmesi — title/description/heading/alt-text/iç link denetimi

Kapsamlı bir SEO denetimi yapıldı:
- **Title/description:** Ana sayfa description'ı (174→154 karakter, hedef aralığa çekildi), `/bolgeler` sayfası artık benzersiz title+description'a sahip (önceden ana sayfayla aynıydı), 7 bölge sayfasının title+description'ı hedef aralığa (50-60/150-160 karakter) çekildi, 5 statik sayfanın (iletişim/hakkımızda/şartlar/gizlilik/çerez) description'ı genişletildi. **84 şehrin curated title/description'larına bilinçli olarak dokunulmadı** — bu gerçek editöryel içerik, kısaltma kararı ayrı bir turda ele alınacak (66/84 title 60 karakteri aşıyor, 14 description çok uzun/51 çok kısa — bilgi amaçlı ölçüldü, henüz düzeltilmedi).
- **Heading hiyerarşisi:** Denetlendi, temiz — her sayfa tipinde tek H1, mantıklı H2/H3 sırası.
- **JSON-LD eksiksizliği:** En büyük bulgu (madde 296) düzeltildi, kalan şemalar (Organization/WebSite/BreadcrumbList/TouristAttraction) eksiksiz.
- **Canonical/hreflang:** Yeniden doğrulandı, tutarlı.
- **Alt-text:** Boş/placeholder alt bulunamadı.
- **İç link anchor text:** Jenerik "buraya tıkla" kalıbı bulunamadı, temiz.

## 298. [YENİ, ÇÖZÜM MİMARİSİ ONAYLANDI] Feribot/tekne gerektiren duraklar normal karayolu durağı gibi ele alınıyordu

Production'da bağımsız kontrol sırasında bulundu: Çanakkale'nin rota günlerinde adalara (Bozcaada, Gökçeada) ve boğazın karşı yakasındaki Gelibolu Yarımadası'na "araba ile sürüş" öneriliyordu — bunlar gerçekte feribotla ulaşılan yerler. Günlük 3'te aynı günde iki farklı adaya gidiliyordu.

**Kapsam ölçümü (84 şehrin tamamı, curated veri taranarak):** Gerçek feribot gerektiren yalnızca **Çanakkale** (18 kayıt: Bozcaada 8, Gökçeada 5, Eceabat/Gelibolu 3, hepsi curated metinde zaten "feribotla" ifadesi içeriyor). Ayrıca ilişkili bir sınıf: sadece tekne turuyla ulaşılan 3 kayıt (Kaş/Kekova, Fethiye/12 Ada, Bodrum/Kara Ada). Diğer kıyı şehirleri (Muğla, İzmir-Foça, Balıkesir-Ayvalık, Kocaeli/Yalova) taranıp temiz çıktı — Cunda Adası gibi köprü bağlantılı yerler doğru şekilde istisna tutuldu.

**Mimari karar (tek şehre yama değil, genel çözüm):** `Attraction`/`Restaurant`/`Accommodation` tipine opsiyonel `accessMode?: "ferry" | "boat-tour"` alanı eklenecek. `ferry` durakları 1 günlük rotalarda tamamen hariç tutulacak, çok günlük rotalarda kendi ayrı gününe atanacak (mainland ile karıştırılmayacak); `boat-tour` durakları aynı günde kalabilecek ama transfer özel işaretlenecek ("🚗 X km" yerine "⛴️ Feribot gerekli"). **Kalıcı denetim script'ine 7. kontrol eklenecek** — gelecekte "feribot/tekne" geçen ama `accessMode` set edilmemiş yeni curated veri girilirse otomatik yakalanacak. Bu, sadece bugünkü 21 kaydı değil, gelecekte eklenecek her yeni şehri de kapsayan kalıcı bir mimari.

*(✅ ÇÖZÜLDÜ VE PRODUCTION'DA DOĞRULANDI — 3 partide uygulandı:*
- *Batch 1 — Mimari + Çanakkale (16 kayıt): `accessMode` alanı eklendi, `generateItinerary` artık ferry durakları coğrafi kümelere göre gruplayıp 2+ günlük rotalarda her kümeye kendi ayrı gününü veriyor, 1 günlük rotalarda hariç tutuyor. `estimateTransfer` sahte sürüş süresi yerine `mode: "ferry"` dönüyor, UI'da "⛴️ Feribot gerekli" gösteriliyor, o bacaklarda Yol Tarifi linkleri kayboluyor.*
- *Batch 2 — Boat-tour (10 kayıt): Onaylanan 3'e ek, tüm 84 şehre genelleştirilen taramada 6 kayıt daha bulundu (Kız Kulesi, Giresun Adası, Akdamar Adası, Kızkalesi/Mersin, Rumkale, Halfeti Batık Köy) — hepsi curated metinde tekneyi tek erişim yolu olarak belirtiyor. 2 belirsiz kayıt bilinçli olarak etiketlenmedi.*
- *Batch 3 — Kalıcı denetim: audit script'ine 2 yeni kontrol eklendi (etiketlenmemiş feribot/tekne metni + aynı günde karışan uzak ferry kümeleri). Script'in kendi ilk denemesindeki yanlış alarm (çok sıkı grid kümeleme) bulunup düzeltildi.*
- *Son doğrulama: Çanakkale'nin 3 günlük rotası yeniden oluşturuldu — Gün 2 artık sadece Eceabat/Gelibolu içeriyor, tam 1 "Feribot gerekli" uyarısı var, hiçbir yerde adaya/karşı yakaya sahte sürüş önerisi yok. Commit'ler `7b31b22`, `47b2286`, `0c55087`, push edildi.)*

---

## 299. [YENİ ÖZELLİK, DEVAM EDİYOR] Topluluk rota galerisi — Supabase ile gerçek paylaşım altyapısı

Kullanıcı isteği: her şehir sayfasında, tüm ziyaretçilerin görebileceği, yorum/beğeni yapılabilen bir topluluk rota galerisi. Hesap/şifre yok, sadece görünen isim + arka planda sessiz anonim kimlik (rate-limit/spam koruması için).

**Önemli keşif:** Mevcut "Kendi Rotanı Paylaş" akışı **hiçbir zaman gerçek paylaşım yapmıyormuş** — tamamen localStorage'a yazıyordu (SSR guard'lı, hiçbir sunucu/API çağrısı yok), gösterilen örnek rota/yorumlar kod içinde hardcoded `DEFAULT_ROUTES`/`DEFAULT_COMMENTS`'ti. Yani özellik şimdiye kadar "sahte bir demo" idi.

**Karar:** Ücretsiz katmanlı Supabase (Postgres) kullanılacak — kart gerektirmiyor, bu ölçek için (yüzbinlerce satıra kadar) yıllarca yeterli. 4 adımlı plan: (1) şema/tablo, (2) API route'ları + anonim kimlik + rate-limit, (3) [adım 2 ile birleşti], (4) UI'ı localStorage'dan API'ye taşıma.

**İlerleme:**
- ✅ **Adım 1:** 3 tablo (`routes`/`comments`/`likes`), CHECK kısıtları, RLS aktif (herkes okur/ekler, kimse silemez — moderasyon ayrı, kontrollü bir yol gerektirecek), `unique(route_id, author_identity)` ile tekil beğeni. Test kaydı ile doğrulandı.
- ✅ **Adım 2:** 5 API endpoint'i (GET/POST rota, GET/POST yorum, GET/POST beğeni) + `anonIdentity.ts` (httpOnly cookie) + DB-tabanlı rate-limit (3 rota/saat) + honeypot — hepsi gerçek isteklerle test edildi: Türkçe karakter kaydı doğru, yorum sonrası puan trigger ile otomatik güncelleniyor, tekrar beğenide `alreadyLiked` dönüyor, honeypot sessizce reddediyor, rate-limit 429 veriyor. Commit `10563f2`, **push edilmedi** (UI henüz bağlanmadı).
- ⏳ **Adım 4 (kalan, en görünür parça):** `RouteBuilder.tsx`/`CommunityRoutes.tsx`'in localStorage'dan gerçek API'ye taşınması.

## 300. [YENİ, ÇÖZÜLDÜ] Mock hava durumu tamamen kaldırıldı — "haftalık hava durumu" linkine geçildi

Kullanıcı kararı: aylar öncesinden bir günün gerçek sıcaklığı hiçbir simülasyonla güvenilir tahmin edilemeyeceği için (madde 4/288'in kök sorunu), mock/simüle hava durumu widget'ı tamamen kaldırıldı. Yerine her gün kartında şehir adına göre otomatik oluşan **"☀️ Haftalık Hava Durumunu Gör"** linki eklendi — `google.com/search?q=hava+durumu+[şehir]`, yeni sekmede açılıyor, güncel/doğru veri kaynağına (Google'ın kendi widget'ı) yönlendiriyor. `getMockWeather`/`MockWeather`/`extractTempHint` ölü kodu temizlendi, audit script'teki ilgili kontrol kaldırıldı. Canlı sayfada doğrulandı, commit `242cf60`.

---

## 301. [YENİ, ÇÖZÜM ONAYLANDI] Kapsamlı fonksiyonel test — topluluk galerisi + genel site

Gerçek tarayıcı oturumunda (React state/DOM/network seviyesinde doğrulanarak) uçtan uca test edildi.

**Topluluk galerisi:** Sihirbaz açılma, isim+durak seçme+yayınlama (Supabase'e gerçekten yazılıyor, yenilenince görünüyor), yorum/beğeni (idempotent), farklı şehirde tutarlılık, boş şehirde dürüst mesaj — hepsi ✅.

**Bulgu 1 (düzeltiliyor):** Kısa başlık (1-2 karakter) girilip yayınlanmaya çalışılırsa, veritabanının `routes_title_check` kısıtından gelen ham Postgres hata mesajı kullanıcıya sızıyor. Client-side min-length kontrolü + API'de anlaşılır Türkçe hataya çevirme kararı verildi.

**Genel site taraması:** Arama, dil değiştirici, breadcrumb, filtreleme, sıralama, mobil (375px, yatay taşma yok) — hepsi ✅.

**Bulgu 3 (düzeltiliyor, düşük öncelik):** Dark mode toggle'ının masaüstü/mobil 2 bağımsız instance'ı, sayfa/dil geçişi sonrası kısa bir an çelişen etiket gösterebiliyor (kalıcı bozukluk değil, paylaşımlı state/context ile çözülecek).

**Ek:** Next.js'in `scroll-behavior: smooth` best-practice uyarısı da aynı anda giderilecek. *(✅ ÜÇÜ DE ÇÖZÜLDÜ VE PRODUCTION'DA DOĞRULANDI: Client-side min-length kontrolü + API'de anlaşılır Türkçe hata mesajları (`communityDbErrors.ts`); paylaşımlı `ThemeContext`/`ThemeProvider` ile dark mode senkronu; `data-scroll-behavior="smooth"` SSR'da doğrulandı. Test rotaları temizlendi, commit `a55fef6` push edildi.)*

---

## 302. [YENİ] Rakip site analizi (turkeytravelplanner.com — 25 yıllık, 5000 sayfalık otorite site) ile kıyaslama — yeni içerik boşlukları

Mevcut 301 maddenin dışında kalan, güçlü bir rakip incelenerek bulunan boşluklar:
1. **Medikal/diş turizmi içeriği** — Türkiye'nin küresel olarak çok güçlü olduğu bir niş, hiç yok.
2. **Gerçek yazar/editör kimliği** — rakip gerçek isim/foto/biyografi kullanıyor (madde 72 ile bağlantılı, hâlâ uygulanmadı).
3. **Gerçek müşteri yorumları/sosyal kanıt** ana sayfada.
4. **"Özel rota planı iste" lead-gen formu** — tur acenteleriyle komisyonlu ek gelir potansiyeli.
5. **Kadın gezginler / çocuklu aile için özel rehber sayfaları.**
6. **Temel Türkçe konuşma rehberi** (selamlaşma, sayılar) — düşük maliyetli, yüksek değerli turist içeriği.
7. **Resmi kaynaklı, şeffaf güncel güvenlik/afet bilgisi** sayfası.

*(İlerleme: madde 6 — Türkçe konuşma rehberi eklendi, `/rehberler` yapısına ilk gerçek makale olarak entegre edildi, indexlenebilir durumda. Diğer kalemler — medikal turizm, kadın/aile rehberi, yazar kimliği, lead-gen formu — iş kararı gerektirdiği için bilinçli olarak ertelendi.)*

## 303. [YENİ, ÇÖZÜLDÜ] Topluluk galerisi — bozuk çeviri + eksik dil desteği + eksik ilçe entegrasyonu

Production testinde bulundu:
1. **Bozuk başlık:** Türkçe dışındaki tüm dillerde "Gezgin Community Rotaları" (yarı Türkçe/yarı İngilizce, anlamsız) gösteriliyordu.
2. **Eksik dil desteği:** Topluluk bileşenleri sadece ikili (TR/EN) mantığıyla yazılmıştı — Almanca/Rusça/Arapça kullanıcı İngilizce metin görüyordu, sitenin geri kalanının 4-dil desteğiyle tutarsızdı.
3. **İlçe sayfalarında topluluk bölümü hiç yoktu** — sadece şehir sayfalarında vardı.

**Çözüm:** Sözlük deseniyle (`en/de/ar/ru.json`'a yeni `community` bölümü) tam 4 dil desteği eklendi, 5 dilde (TR dahil) gerçek tarayıcıda test edildi. `CommunityRoutes`/`RouteBuilder` genelleştirilip ilçe sayfalarına da eklendi — Çeşme'de gerçek bir rota oluşturulup kendi kimliğiyle (`cesme`) kaydolduğu, İzmir şehir sayfasına karışmadığı doğrulandı. Commit `315eb05`, push bekliyor.

---

## 304. [YENİ ÖZELLİK SETİ, DEVAM EDİYOR] 18 maddelik ek özellik/içerik listesi — 5 partide uygulanıyor

Rakip kıyaslaması ve kod tabanı incelemesinden çıkan, hiçbiri ücretli servis gerektirmeyen 18 madde onaylandı, 5 partiye bölündü.

**Parti 1 — TAMAMLANDI (içerik, statik/düşük risk):**
- Havalimanı/ulaşım tablosu — mevcut `city.howToArrive` curated verisi ilk kez görünür hale getirildi, yeni veri uydurulmadı.
- 3 katmanlı (Bütçe/Orta/Lüks) bütçe tablosu — mevcut "Orta" rakamından matematiksel türetim, açık "tahmini" dipnotuyla. Test sırasında 2 gerçek hata bulunup düzeltildi: fiyat parser'ının "2 yıldız" gibi ifadelerdeki sayıları fiyat sanması, küçük rakamlarda yuvarlamanın 0'a düşürmesi.
- 6 yeni rehber makalesi: vize/pasaport, acil durum numaraları, bahşiş/pazarlık kültürü + Amasra/Safranbolu/Çanakkale için "1 gün, X TL" serisi.
- Test: `tsc`/build temiz, audit script değişmedi (2 bilinen meşru bulgu), 5 şehirde bütçe değerleri kontrol edildi, 6 yeni sayfa 200. Commit `37fe4aa`, push onayı bekliyor.

**Kalan partiler:** Parti 5 (küçük dokunuşlar: karıştırılan yerler uyarısı, gizli cennet rozeti, solo gezgin notları, şehir karşılaştırma aracı).

**Parti 4 — TAMAMLANDI (teknik):**
- Madde 12 (görsel optimizasyonu): `next/image` + AVIF/WebP zaten site genelinde vardı; tek istisna (bölge sayfası hero görseli) düzeltildi.
- Madde 13 (API cache header'ları): 3 herkese-açık GET ucuna eklendi, `/like` GET'e bilinçli olarak eklenmedi (kişiye özel veri).
- Madde 14 (kalıcı hreflang denetimi): Yeni `scripts/audit-hreflang.ts`, madde 305'in taramasının kaçırdığı **7. kırık ilçeyi** (Ayvalık, `regionSlug` uyuşmazlığı) buldu ve düzeltti. `buildAlternates()`'in self-referencing hreflang eksikliği de 110 sayfada düzeltildi.
- Test: `audit-hreflang.ts` 115→0 bulgu, `audit-cities.ts` temiz, `tsc`/build temiz. Commit `fee07d8`, push onayı bekliyor.

**Parti 5 — TAMAMLANDI (son parti — 18 maddelik liste tamamlandı):**
- Madde 15 (sıkça karıştırılan yerler): Otomatik edit-distance yaklaşımı anlamsız çiftler ürettiği için (Çorum↔Bodrum gibi), elle seçilmiş gerçek çiftlerle (Amasra/Amasya, Mersin/Mardin, Kars/Kaş) değiştirildi.
- Madde 16 (Gizli Cennet rozeti): **Kendi kendini düzeltme** — ilk algoritmik tasarım şehirlerin %82'sini rozetli yapıp anlamsızlaştırıyordu (curated attraction sayısı 84 şehirde neredeyse sabit), bu fark edilip küçük, elle seçilmiş, tooltip'te "editör ekibimizin elle seçtiği liste" diye açıkça etiketlenmiş dürüst bir listeye çevrildi.
- Madde 17 (solo gezgin güvenlik notları): Yeni rehber makalesi, uydurma istatistik yok, resmi kaynaklara yönlendiriyor.
- Madde 18 (şehir karşılaştırma aracı): `/karsilastir` — iki şehri yan yana karşılaştırıyor, tüm veriler gerçek curated alanlardan, gerçek dropdown etkileşimiyle doğrulandı.
- Bonus: title tekrarı bug'ı (`Yol Defteri | Yol Defteri`) fark edilip düzeltildi.
- Test: `tsc`/build temiz, `audit-cities.ts`/`audit-hreflang.ts` sadece bilinen bulgular, konsol hatası yok. Commit `95a84e5`, push onaylandı.

**✅ 18 maddelik ek özellik/içerik listesi (madde 304) tamamen kapandı.**

## 307. [YENİ, DÜŞÜK ÖNCELİK] Deploy branch kopukluğu + API cache header'ları production'da etkisiz

**Deploy branch kopukluğu (çözüldü):** Bir noktada (muhtemelen Parti 5'teki oturum limiti sıfırlanmasında) Claude Code, `main`'e değil kendi feature branch'ine push etmeye devam etmiş — bu yüzden `git pull origin main` hep "güncel" görünüyordu ama `main` gerçekte 4 parti geride kalmıştı (Parti 1'de donmuştu). Kök çözüm: branch `main`'e merge edildi (temiz fast-forward, 35 dosya), push edilip deploy edildi. Production, kapsamlı bir son kontrolle doğrulandı: 6 ilçe düzeltmesi, `/karsilastir`, Gizli Cennet rozeti, topluluk galerisi (gerçek Supabase yazma testiyle) — hepsi çalışıyor, `audit-cities.ts`/`audit-hreflang.ts` temiz.

**API cache header'ları (düşük öncelik, ayrı görev):** Madde 304/Parti 4'te eklenen `Cache-Control: s-maxage=30` header'ları, production'da Vercel platform katmanı tarafından override ediliyor (kod doğru, dev ortamında çalıştığı doğrulanmıştı) — muhtemelen fluid-compute/edge yapılandırması. İşlevsel bir hata değil, sadece edge cache optimizasyonu şu an devrede değil. Önerilen çözüm: manuel header yerine Next.js'in native `export const revalidate = 30` route-segment cache API'si. Ayrı, düşük öncelikli bir görev olarak not edildi. *(✅ ÇÖZÜLDÜ: kök neden — Route Handler'lar searchParams okuduğu için Next.js'in "dynamic route" varsayılanı manuel header'ı sessizce override ediyordu. Gerçek CDN cache'i için path-param'a geçmek gerekirdi (büyük refactor, yapılmadı); bunun yerine 4 route `unstable_cache` ile sarmalandı — POST sonrası GET'in 30sn stale kalıp sonra fresh olduğu gerçek istekle doğrulandı.)*

## 308. [YENİ, ÇÖZÜLDÜ] Tüm site taraması — 9 kırık görsel, tam kapsamlı hreflang denetimi (0 bulgu), yeni SEO içerik pilotu

**Görsel denetimi:** 83 dış görsel URL'i (Wikimedia Commons) tek tek kontrol edildi, **9 gerçek kırık görsel** bulundu (goreme, bozcaada, alanya, urgup, alacati, gokceada, kusadasi, uzungol, ayvalik — orijinal dosyalar Wikimedia'dan kaldırılmış). Hepsi gerçek, doğrulanmış alternatif URL'lerle değiştirildi. Kalıcı `scripts/audit-images.ts` eklendi (Wikimedia URL'leri gelecekte tekrar bozulabilir).

**Tam kapsamlı hreflang denetimi:** Daha önce örneklem bazlı çalışan `audit-hreflang.ts`, **tüm siteye** (84 şehir + 14 ilçe + 7 bölge + 4 statik sayfa × 5 dil ≈ 545 sayfa) genişletildi — **0 bulgu.**

**Genişletilmiş rota denetimi:** `audit-cities.ts` artık tüm gün seçeneklerini (1/2/3/5/7/14, önceden sadece 1-3 kontrol ediliyordu) ve gerçek geometrik "zigzag/backtracking" testini kapsıyor. 36 kalan bulgu incelendi, hepsi coğrafi olarak kaçınılmaz (ada erişimi, izole doğa noktaları) — veri hatası değil.

**Tüm 14 ilçe × 5 dil (70 sayfa):** hepsi 200.

**Yan bulgu (düşük öncelik):** `heroImage` alanı 84 şehirde de hiçbir yerde okunmuyor, tamamen ölü veri — gerçek görsel `getCityImage()` üzerinden geliyor, kullanıcıya ulaşmıyor bu yüzden zararsız, temizlik için backlog'a not edildi.

**SEO içerik pilotu (madde 82-83/146-154/155-163'ün ilk uygulaması):** 6 şehir (İstanbul, Kapadokya, Antalya, Safranbolu, Bodrum, Trabzon) + 3 bölge için "neyle ünlü" paragrafları yazıldı — ayrı overlay dosyalarında, mevcut curated veriye dokunmadan, sadece genel bilinen/doğrulanabilir gerçekler (UNESCO, tarihi olaylar, ünlü ürünler) kullanılarak, hiçbir rakam uydurulmadan. Şimdilik TR-only. *(✅ TAM 84/84 ŞEHİR + 7/7 BÖLGEYE GENİŞLETİLDİ: Pilot metinler (İstanbul, Trabzon) onaylandı, kalan 78 şehir + 4 bölge aynı disiplinle tamamlandı. **Önemli dürüstlük notu:** Hedef 100-150 kelimeydi, ama küçük illerde (Çankırı 16, Kırıkkale 24 kelime gibi) gerçekten yaygın bilinen doğrulanabilir bilgi sınırlı olduğu için, zorla uzatıp uydurma ayrıntı eklemek yerine **bilinçli olarak kısa bırakıldı** — kullanıcı tarafından onaylandı. Script ile 84/84 + 7/7 doğrulandı, örnek sayfalar (Van, Mardin, Konya, Bursa, Kaş, Kars) gerçek istekle 200 ve doğru içerikle render edildi, `tsc`/build temiz.)*

## 309. [YENİ] Çeviri kapsamı 14→29 şehre genişletildi + "Neyle Ünlü" içeriğinin TR-only kaldığı bulgusu

Batch çeviri genişletildi: **15 yeni şehir** (safranbolu, kas, denizli, canakkale, edirne, gaziantep, diyarbakir, kayseri, eskisehir, van, adiyaman, malatya, erzurum, manisa, mersin) EN/DE/RU'ya çevrildi — toplam **29/84 şehir** artık gerçek çeviriye sahip. 45 sayfa (15×3 dil) curl ile 200, robots/hreflang/sitemap doğrulandı, `audit-hreflang.ts` sitede 0 bulgu.

**Bulgu:** "Bu Şehir Neyle Ünlü?" içeriği (madde 308) hâlâ `locale === "tr"` koşuluyla sadece Türkçe render ediliyor — çevrilen 29 şehirde bile (Safranbolu/EN dahil) bu blok hiç görünmüyor, curl ile doğrulandı. Bilinçli bir kapsam kararıydı (bu içerik ayrı bir overlay dosyasında, `translateDataText`/DeepL pipeline'ından geçmiyor) ama artık 29 şehir gerçekten çevrilmişken tutarsızlık yaratıyor. **Karar: "Neyle Ünlü" paragrafları da `translateCityCurated` pipeline'ına dahil edilecek**, sıradaki çeviri turunda ele alınacak. *(✅ ÇÖZÜLDÜ VE DOĞRULANDI: `translateCityCurated()` artık `knownFor.ts` paragrafını otomatik çeviri listesine ekliyor — kalıcı entegrasyon, gelecekteki her çeviri turu (kalan 55 şehir dahil) otomatik kapsayacak, ayrı manuel adım gerekmiyor. Sabit `locale === "tr"` kısıtı kaldırıldı, yerine gerçek çeviri durumuna bağlı `getTranslatedKnownFor()`. 29 şehrin tamamı için paragraf çevrildi. Test: Safranbolu/EN, Denizli/DE, Van/RU'da doğru görünüyor; henüz çevrilmemiş Amasya'da EN'de doğru şekilde gizli, TR'de görünüyor. `tsc`/build temiz, `audit-hreflang.ts` 0 bulgu.)*

**Çeviri kapsamı 29→44 şehre genişletildi** (15 yeni şehir daha, aynı yöntemle doğrulandı, knownFor paragrafı otomatik dahil).

**[NETLEŞTİRME] Arapça çevirinin gerçek durumu — "onay bekliyor" değil, "kod yazılmamış".** Kontrol edildi: Google Cloud Translation API kota artışı onayı **çoktan gelmiş**, API anahtarı `.env.local`'de hazır duruyor. Ama `translation/pipeline.ts`'e Google Translate provider'ı hiç entegre edilmemiş — pipeline şu an sadece DeepL'i destekliyor (EN/DE/RU). Yani Arapça'nın eksik olması bir bekleme durumu değil, **yapılması gereken bir kod işi** (yeni bir API sağlayıcı entegrasyonu). Bilinçli olarak ayrı, dinlenmiş bir oturuma ertelendi — bugün başlatılmadı. *(✅ ÇÖZÜLDÜ (kod), ⚠️ DÜZELTME: Kod tarafı gerçekten tamdı — önceki tespit doğruydu, `googleTranslateProvider` implementasyonu bulunup bir format hatası düzeltildi, commit `68cde68`. AMA "API anahtarı hazır" iddiası **yanlış çıktı**: Claude Code `.env.local`'i doğrudan okuyup `# GOOGLE_TRANSLATE_API_KEY=` (yorum satırı + boş) olduğunu gösterdi — hiçbir yerde gerçek bir anahtar yok. Google Cloud kota onayının gerçek durumu netleşmedi; kullanıcının Google Cloud Console'dan kontrol edip gerekirse gerçek bir key oluşturması gerekiyor. Kod, anahtar geldiğinde `isConfigured()` ile otomatik devreye girecek şekilde hazır.)*

## 310. [KAPANIŞ] Next.js güvenlik güncellemesi + DeepL kotası tükendi (bilinen, geçici kısıt)

**Next.js güncellemesi tamamlandı:** `next@16.2.12 → 16.3.0`, bonus `glob-parent` (CVSS 7.5) açığı da kapatıldı. `npm audit` 0 yüksek/kritik açık, 5 audit script'i temiz, 15+ sayfa tipinde gerçek tarayıcı testi, regresyon yok.

**DeepL kotası tükendi:** Ücretsiz katman (1.000.000/1.000.000 karakter) tamamen kullanılmış — kalan ~30 şehrin çevirisi (madde 309'un devamı) bu yüzden ertelendi. Kota, DeepL hesabının kendi reset döngüsüne göre (muhtemelen ay başı değil, hesap açılış tarihine göre) yenilenecek — kullanıcı kararı: kota yenilenene kadar bekle, o zaman devam et. Bu, kod hatası değil, dış bir kaynak kısıtı.

**Parti 2 — TAMAMLANDI (topluluk galerisi: moderasyon, sıralama, istatistik):**
- Moderasyon bildirme (`reports` tablosu), sıralama (`sort=popular/newest`, `like_count` trigger'ı), istatistik rozeti — hepsi eklendi.
- **Bonus, önemli güvenlik bulgusu:** `reports` tablosunun bilinçli olarak herkese açık `SELECT` izni yoktu (moderasyon kuyruğu gizli kalmalı) — ama bu, rate-limit sayım sorgusunun RLS altında sessizce başarısız olup **rate limit'i tamamen devre dışı bırakmasına** sebep oluyordu (7 ardışık rapor test edildi, hepsi kabul edildi, limit 5/saat olmasına rağmen). Çözüm: sadece sayı döndüren bir `SECURITY DEFINER` RPC fonksiyonu (`count_recent_reports`) eklendi — moderasyon kuyruğu hâlâ herkese kapalı, ama rate-limit artık çalışıyor (8. istek doğru şekilde 429 döndü, doğrulandı).
- Test: `tsc`/build temiz, `audit-cities.ts` değişmedi (2 bilinen meşru bulgu), tüm endpoint'ler gerçek isteklerle doğrulandı, test verisi temizlendi. Commit `3664b6a`, push edildi.

**Parti 3 — TAMAMLANDI (veri dürüstlüğü):**
- "Bu bilgi hâlâ doğru mu" geri bildirimi (`content_feedback` tablosu) — bir önceki fail-open dersini alarak baştan güvenli desenle (public SELECT yok, SECURITY DEFINER RPC ile rate-limit) kuruldu. "Evet doğru"/"Hayır + not" akışları, 10/saat rate limit hem API hem gerçek UI tıklamasıyla doğrulandı (11. istek 429).
- "Son doğrulama tarihi" için **dürüst bir vekil** kullanıldı: uydurma bir tarih yerine, her şehir veri dosyasının gerçek git commit tarihi (`generate-content-dates.ts`), UI'da "son doğrulama" değil **"içerik son güncelleme"** olarak etiketlendi — 84 şehir için üretildi, canlı sayfada doğrulandı.
- Test: `tsc`/build temiz, `audit-cities.ts` değişmedi. Commit `878349e`, push onayı bekliyor.
- **[YENİ BULGU, MADDE 305 OLARAK KAYDEDİLDİ] İlçe sayfasında hardcoded sahte istatistikler bulundu** — aşağıya bakınız.

## 305. [YENİ, ÇÖZÜLDÜ, EN YÜKSEK ÖNCELİK] İlçe sayfası citySlug hatası — 6 önemli turistik ilçe canlıda 404 veriyor

Madde 305'in (sahte istatistik) araştırması sırasında çok daha kritik bir bulgu ortaya çıktı: **Bodrum, Fethiye, Marmaris (citySlug: `mugla`), Ürgüp, Göreme (citySlug: `nevsehir`), Safranbolu (citySlug: `karabuk`)** — Türkiye'nin en önemli turistik ilçelerinden 6'sı — production'da **404 döndürüyor**. Kök neden: `district.citySlug` alanı bazı kayıtlarda gerçek bir `City.slug`'a değil, **il adına** işaret ediyor (`mugla`, `nevsehir`, `karabuk`), ama bu isimler `cities/*.ts`'de bir şehir kaydı olarak hiç yok (gerçek kayıtlar `bodrum`, `goreme`, `safranbolu` gibi kendi adlarıyla ayrı ayrı duruyor). `getCity()` bu yüzden `undefined` dönüp `notFound()` tetikliyor. Doğrulandı: `/tr/bolgeler/ege/mugla/bodrum` → 404 (canlı curl ile). Bu sayfalar `generateStaticParams`'a dahil ve muhtemelen sitemap'te — yani **gerçek, indexlenmiş 404'ler.** *(✅ ÇÖZÜLDÜ VE DOĞRULANDI: 5 ilçe (Bodrum, Fethiye, Safranbolu, Ürgüp, Göreme) gerçek `City.slug` değerlerine yönlendirildi, curl ile 200 doğrulandı, sitemap doğru URL'leri gösteriyor. **Marmaris için hiçbir gerçek curated veri bulunamadığından, uydurma bir eşleştirme yapmak yerine kayıt tamamen kaldırıldı — artık dürüst bir 404 veriyor** (sahte veri yerine dürüst yokluk, projenin temel ilkesiyle birebir örtüşen bir karar). Build/audit-cities temiz.)*

## 306. [YENİ, ÇÖZÜLDÜ] İlçe sayfasında hardcoded sahte istatistikler

Parti 3 sırasında keşfedildi: ilçe sayfasında `{dict.city.accommodationsCount}` gibi alanlarda sabit "500" değeri gösteriliyor — gerçek veri değil, muhtemelen eski bir mock kalıntısı. 15 ilçeden 6'sı zaten 404 (madde 305) olduğu için, geri kalan 9 ilçede bu sahte istatistik görünüyor. Madde 296'daki (sahte ilçe Hotel/Restaurant şeması) çözümle aynı mantıkla ele alınacak — gerçek veri yoksa göstermeyip dürüst şekilde gizle/kaldır. *(✅ ÇÖZÜLDÜ VE DOĞRULANDI: Sahte "500" sayılar kaldırıldı, yerine ebeveyn şehrin curated listelerinden ilçeye filtrelenen gerçek kayıt sayısı gösteriliyor; veri yoksa kutu tamamen gizleniyor. Server HTML'de doğrulandı (Bozcaada: gerçek "2 Gezilecek Yer"; Kaş gibi eşleşmesi olmayan ilçede kutu hiç yok). Commit `77e0adc`, push onayı bekliyor.)*

---

## Google Search Console
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` env değişkeni eklendi, `layout.tsx`'teki mevcut `verification.google` mekanizmasına bağlandı (Faz 11'de zaten hazırlanmıştı, kod değişikliği gerekmedi). Kullanıcı Vercel production'a değeri ekledi, deploy bekleniyor.

---

## 📌 Açık kalan tek altyapı notu

Vercel'in Git entegrasyonu hâlâ tam bağlı görünmüyor — her `git push`tan sonra deploy'un elle (`npx vercel --prod`) tetiklenmesi gerekiyor. İsteğe bağlı bir iyileştirme, acil değil; mevcut manuel akış artık iyi anlaşılmış ve güvenilir çalışıyor.

---

## 293. [YENİ, ÇÖZÜM KARARI VERİLDİ] Rota sıralaması coğrafi olarak optimize değil — 84 şehrin %63'ünde (53 şehir) zigzag riski

Kars'ın canlı sayfasında bağımsız kontrol sırasında bulundu: 1. gün rotası merkez↔53km uzaktaki Ani Harabeleri arası gidip geliyor, üstüne bir de tersi yöndeki Sarıkamış'a (50 km, güneybatı) sıçrıyor — 3 yönlü zigzag.

**Kök neden doğrulandı:** `generateItinerary()`, durakları sadece `importance` (must-see/should-see/nice-to-have) sırasına göre diziyor, koordinat hiç okunmuyor. Ayrı bir yerde (`ItineraryTimeline.tsx`) gerçek, koordinat bazlı bir `optimizeTSP()` (nearest-neighbor) fonksiyonu zaten var ve "Rotayı Optimize Et" butonuna bağlı — ama bu iki fonksiyon birbirinden kopuk, varsayılan/ilk oluşturulan rota hiç optimizasyondan geçmiyor.

**Kapsam ölçüldü (gerçek koordinatlarla, 84 şehrin tamamı tarandı):** 53 şehir (%63) en az 2 tane merkeze >15km uzaklıkta "must-see" attraction'a sahip — zigzag riski taşıyor. En geniş yayılımlı örnekler: **Safranbolu (246 km!), Mersin (200 km), Van (158 km), Antalya (112 km, 5 uzak must-see).**

**Karar: `generateItinerary()` içine, attraction seçimi bittikten sonra mevcut `optimizeTSP()` entegre edilecek** — yeni algoritma yazılmayacak, mevcut kod tekrar kullanılacak. Bu, hem SSR/ilk render'da doğru sonucu göstereceği (JS'e bağımlı değil, SEO'ya da iyi) hem de düşük riskli (test edilmiş kod tekrar kullanılıyor) olduğu için diğer iki alternatife (sadece butonu belirginleştirmek / seçim aşamasında coğrafi kümeleme) tercih edildi. *(✅ ÇÖZÜLDÜ VE ÖLÇÜLEREK DOĞRULANDI: 4 farklı şehirde toplam rota mesafesi %36-56 azaldı — Kars 201→128km (%36), Safranbolu %56, Mersin 349→177km (%49), Van 251→142km (%43). SSR/curl çıktısında doğrulandı (client JS'e bağımlı değil). "Rotayı Optimize Et" butonu artık-optimize bir rotada idempotent çalışıyor, zararsız.)*

**⚠️ Regresyon bulundu ve çözüm kararı verildi (madde 293'ün yan etkisi):** Production'da bağımsız kontrol sırasında bulundu — Van/Kars/Mersin'in 3'er günlük planlarının 9'unun 8'inde, öğün etiketi ("Kahvaltı:/Öğle Yemeği:/Akşam Yemeği:") ile zaman dilimi rozeti (Sabah/Öğle/Akşam) birbirini tutmuyor (örn. "Akşam Yemeği" etiketli restoran "Sabah" bloğunda görünüyor). **Kök neden:** `title` (öğün etiketi) durak oluşturulurken sabit yazılıyor, `timeSlot` (rozet) ise `assignTimeSlot()` ile **sadece dizideki pozisyon oranına** göre hesaplanıyor — `optimizeTSP()` durakları coğrafi olarak yeniden sıralayınca pozisyon değişiyor ama etiket değişmiyor, ikisi kopuyor. **Karar: dining duraklara `timeSlot` title'dan doğrudan (semantik) atanacak, pozisyon-oranı mantığı sadece attraction duraklar için kalacak** — en düşük riskli çözüm, mesafe kazanımlarını bozmuyor. *(✅ ÇÖZÜLDÜ VE DOĞRULANDI: yeni `mealTimeSlot(title)` yardımcı fonksiyonu eklendi, `assignTimeSlot`'a dokunulmadı. Van/Kars/Mersin 9 gün toplamında uyuşmazlık 9/9→0/9'a düştü; mesafe kazanımı (128.3/0.4/176.9/142.4 km) birebir korundu; SSR ve tarayıcıda doğrulandı, konsol hatası yok.)*

**[YENİ, ARAŞTIRMA BEKLİYOR] Madde 293'ün olası ikinci yan etkisi — durak numara rozetleri sırasız.** Şanlıurfa'nın canlı sayfasında (madde 293 sonrası) durak numaraları (1,2,3,4,5) bazı günlerde sırayla değil (örn. Gün 1: 1,2,4,3,5 sırasıyla görünüyor). Faz 11'de düzeltilen "tamamlandı" butonu aria-label↔görünen-numara eşleşmesini etkileyip etkilemediği belirsiz — araştırma isteniyor. *(✅ ÇÖZÜLDÜ VE PRODUCTION'DA DOĞRULANDI: `displayOrderByStopOrder` haritası eklendi, kova-içi render sırasına göre 1'den yeniden numaralandırıyor — `stop.order`'ın kendisi (checked-state/transfer mantığı) değişmedi. Şanlıurfa'nın 3 gününde de rozet sırası artık kusursuz 1,2,3,4,5, Faz 11'in aria-label eşleşmesi bozulmadı.)*

**[YENİ, ARAŞTIRMA BEKLİYOR] Hava durumu ile sayfanın kendi iklim açıklaması çelişiyor.** Şanlıurfa'da "En İyi Zaman: yaz çok sıcak (40°C+)" yazarken, rota günlerinde hava durumu "17-18°C, yağmurlu" gösteriliyor — imkansız bir kombinasyon değil (madde 4'ün iç-tutarlılık kuralını ihlal etmiyor) ama sayfanın kendi iklim tanımıyla doğrudan çelişiyor. *(✅ ÇÖZÜLDÜ VE PRODUCTION'DA DOĞRULANDI: `whenToGo` metninden regex ile sıcaklık ipucu çıkarılıp -15°C/+40°C clamp'i uygulandı. Gerçek hava durumu widget'ı izole edilerek test edildi (curated metindeki alakasız °C bahislerinden ayrıştırılarak) — Şanlıurfa artık 39-40°C, Kars artık -18/-19°C (önceden -33/-34°C absürt değer) gösteriyor.)*

---

---

## ✅ TÜM PROJE DURUMU — SON GÜNCELLEME

**Batch çeviri genişletildi — 8 → 14 şehir:** İzmir, Ankara, Bursa, Konya, Şanlıurfa, Mardin de EN/DE/RU'ya eklendi (555 yeni gerçek DeepL çevirisi). Robots/hreflang/sitemap üçü de doğrulandı, ayrıca çevrilmemiş bir şehir (Safranbolu) kontrol grubu olarak test edilip yanlış pozitif üretilmediği teyit edildi. Commit `65ecc51`, push edildi — deploy bekliyor.

**12 fazlık plan + çeviri altyapısı (8 şehir × EN/DE/RU) + deploy taşıması + Mapbox entegrasyonu — hepsi production'da bağımsız olarak doğrulandı, açık kritik/orta öncelikli madde kalmadı.**

Bu süreçte öğrenilen en büyük ders: **`vercel --prod`, git'ten değil yerel diskten yüklüyor** — bu tek gerçek, birden fazla farklı görünen sorunun (yetim dosyalar, yanlış GitHub hesabı, yanlış Vercel projesi, senkron olmayan yerel branch) ortak kök nedeniydi. Git entegrasyonu artık doğru repoya (`tasciiomerr/gezirehberi`) bağlı, bundan sonraki her `git push origin main` otomatik deploy tetikleyecek.

**Kalan `[B]` maddeler (kullanıcı aksiyonu gerektiriyor, acil değil):**
- Google Cloud Translation onayı → Arapça çeviri
- AdSense/GA4/Search Console/Clarity hesap açma + doğrulama
- Next.js güvenlik güncellemesi (`16.2.12 → 16.3.0`, ayrı/dikkatli oturum)
- İçerik boşlukları: Pamukkale (madde 284), Alanya/Marmaris/Selçuk-Efes/Ölüdeniz (madde 285)
- Kalan ~70 şehrin çevirisi (şimdilik 14/84 yapıldı)
- `/rehberler` blog içeriği (madde 83), şehir "meşhurdur" bilgi kartları (madde 146-154, 268-274)
- Düşük öncelikli: Mapbox cache kalıcılığı (madde 287), "0 km" gösterim eşiği (madde 288)
- Boş `yoldefterim` Vercel projesinin silinmesi (karışıklık kaynağı, kullanıcı kararı bekliyor)

---

---

## Özet Öncelik Sırası

1. **Şehir sayfalarındaki boş listeleri (madde 1) acilen düzelt** — bu olmadan site fonksiyonel değil.
2. Sahte telefon/adres bilgisini (madde 2-3) gerçek bilgiyle değiştir.
3. Hava durumu mantık hatasını (madde 4) düzelt veya özelliği tamamen kaldır.
4. FAQ cevaplarının SEO'ya girip girmediğini (madde 5) ve rota günlerinin (madde 6) gerçekten dolu olduğunu doğrula.
5. Canonical/OG URL/title tekrarı gibi SEO teknik borcunu (madde 9-14) temizle.
6. Arama kutusu, breadcrumb, tam bölge menüsü (madde 18-20) ile navigasyonu güçlendir.
7. Yukarıdaki "eksik özellikler" listesinden (35-52) ürün yol haritasına en çok etki/en az efor olanları seç (örn. yakın şehir önerisi, iklim grafiği, sosyal paylaşım gibi düşük efor + yüksek etki olanlar önce).
8. Mesafe/harita altyapısını (madde 53-60) kur — gerçek koordinat + cache'li Directions API + ücretsiz Google Maps yönlendirme linki.
9. Site fonksiyonel ve doğru veri gösterir hale geldikten sonra "premium" katmana (madde 61-81) geç — özellikle güven rozetleri (66-70) ve performans/skeleton loading (75-77) düşük efor + yüksek algısal etki sağlar.
10. **Ads geliri asıl hedefse, önce trafik hacmini büyütecek maddeleri (82-95) önceliklendir** — özellikle programatik SEO genişletmesi (82-84) ve Pinterest/Discover dağıtımı (86-88) düşük maliyetli, yüksek hacimli kanallardır.
11. Bölgeye özel tasarım (96-104) artık animasyonsuz/statik tekniklere dayanıyor (renk paleti, tipografi, statik ikon, color grading, dark mode, sadece hover'da kısa geçiş) — bu yüzden Ads/SEO performansına zarar verme riski yok, istediğin zaman güvenle uygulanabilir. Yine de her adımda PageSpeed skorunu kontrol etmek iyi bir alışkanlık.
12. **Asıl hedef kitle yabancı turistse, İngilizce tam çeviri (105, 109-110) en yüksek öncelikli tek yatırım olmalı** — hem trafik hem AdSense RPM hem booking affiliate geliri açısından tek başına en büyük etkiye sahip. Almanca/Rusça bunu takip etsin (106-108).
13. Dil altyapısı kurulduktan sonra turist-özel içerik katmanını (114-119) ekle — özellikle çoklu para birimi ve doğru hava durumu, yabancı kullanıcının güvenini kazanmak için yerli kullanıcıdan bile daha kritik.
14. Uluslararası dağıtım kanallarını (122-126) ve affiliate gelir katmanını (129-130) en son, altyapı oturduktan sonra devreye al.
15. **Rusça strateji varsa (Rusya #1 kaynak pazar), Google SEO'ya ek olarak mutlaka Yandex Webmaster + Yandex Metrica kurulumu (181-186) ayrı bir iş kalemi olarak planlanmalı** — bu, salt Google odaklı bir uluslararası SEO planının gözden kaçırdığı, ayrı bir ekosistemdir.
16. Granüler teknik SEO kontrol listesi (187-202), sezonluk içerik takvimi (203-214) ve vertical listesi (215-239) sırasıyla, madde 178'deki "kademeli aç" prensibiyle tek tek hayata geçirilmeli — hepsini aynı anda açmaya çalışmak kaliteyi düşürür.
