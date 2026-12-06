# SEO denetimi özeti (2026-12-01)

Ayrıntılar `findings/` altında: technical, content, schema, performance, geo, agentic, sxo.
Kritik teknik sorun yok: 95 örnek sayfanın hepsi 200, kendi canonical'ı, noindex kazası yok.

Puanlar: teknik 78, içerik 61, E-E-A-T 49, yapay zekâ alıntılanabilirlik 68, mobil Lighthouse 73-88.

## Kural
Günde en fazla bir SEO değişikliği. /tr/mesafe ve /tr/gunubirlik başlıkları 2026-12-08'e kadar dondurulmuş.

## Öncelik sırası (önerilen)

### 1. Hata düzeltmeleri (hızlı, risksiz)
- [x] H1 "KonakGezilecek" bitişik okunuyordu, CityHero'ya boşluk eklendi. `ilce-parti-3` dalında, yayınlanmadı.
- [ ] Rota sayfasında başlıktaki süre/yakıt ile hesaplayıcı çelişiyor. Örnek ankara-istanbul: başlıkta 4 sa 40 dk / ~31 L, hesaplayıcıda ~4 saat / 34,6 L. ardahan-kars: başlıkta 1:15, hesaplayıcıda 49 dk.
- [ ] Antalya Havalimanı merkeze rota sayfasında 13 km, havalimanı sayfasında 18 km gösteriliyor.
- [x] Günübirlik sayfaları (2026-12-02: durak şehrin görülecekleri artık merkeze 40 km içinden ve aynı noktadakilerden biri; mesafe sayfaları değişmedi):
  - İzmir sayfasında Aydın altında Didim iki kez, üstelik 158 km uzakta.
  - Bayburt sayfasında Karanlık Kanyon iki kez.
- [x] Metin hataları (2026-12-04: withGenitive, 85 Şehir ve Tatil Beldesi, YUKK md. 7): "85 İl" (81 olmalı), "İstanbul'in" eki, pasaport 60 gün kuralı.
- [x] Şehir sayfası günlük rotaları (2026-12-04: öğün iskeleti sabit, mekân öğüne ve yere göre, boş 0 ₺ ve %0 gizli): İstanbul'da Ayasofya akşam yemeğinden sonra geliyor, Aksaray'da "0 ₺". Otomatik plan sırası düzeltilmeli. En büyük güven sorunu bu.
- [x] /tr/yoresel-lezzetler ItemList'inde numberOfItems=800 yazıyor ama 20 öğe var. 2026-12-02: müzeler ve plajlar sayfalarında da aynı hata vardı; üçünde de numberOfItems listedeki öğe sayısına eşitlendi.

### 2. Tıklama oranı (asıl hedef)
- Rota sayfaları gösterimlerin %97,7'si, TO %0,11. Sebep: sorgu tek bir rakam istiyor, Google veya yapay zekâ cevabı sonuç sayfasında veriyor.
- Rota sayfasına Google'ın gösteremeyeceği şeyleri ekle:
  - otobüs / YHT / uçak süre karşılaştırması (yalnızca kaynaklı veri)
  - statik rota haritası
  - TL olarak yakıt örneği
- Her rota sayfasında üstte şehir tablosu ve günübirlik bağlantısı.
- H1 ve girişte iki yön de geçsin ("izmir antalya" da aransın). H1 A/B testinin dışında.
- 8 Aralık: `node scripts/ab-baslik-degerlendir.mjs <Sayfalar.csv>`. GSC tarih aralığını 2026-11-17 sonrası seçin.

### 3. Güven (E-E-A-T)
- Görünür "Son güncelleme" tarihi ve schema dateModified.
- Yazar veya editör adı, hakkımızda sayfasında kişi.
- Rakamların yanında kaynak notu ("OpenStreetMap yol verisi, KGM tablosuyla karşılaştırıldı").
- Organization şemasına @id verilmeli ve diğer sayfalardan ona referans verilmeli.

### 4. Hız
- Hero görselleri Wikimedia'dan geliyor (LCP 5-6,6 sn). Aynı alan adından 640-768 px WebP/AVIF ile sunulmalı ve preload edilmeli.
- CSS render-blocking, ana sayfa 2,58 MB.

### 5. Dizin
- [x] /tr/gunubirlik ana sayfası 404 veriyordu (2026-12-07: bölgelere göre 78 şehir, sitemap ve alt bilgi bağlantısı eklendi).
- Sitemap'te 1.462 rota sayfası var. Talep görmeyen çiftler sitemap'ten çıkarılabilir (~483 "keşfedildi, dizine eklenmedi").
- En/de/ru şehir sayfaları index'te. Bu kasıtlı mı, kontrol edilmeli.

### 6. Düşük öncelik
- llms.txt, robots.txt'de Content-Signal, security.txt.
- Etiketsiz form alanı.
- /tr/rehberler ve /tr/bolgeler sayfalarına BreadcrumbList.
- Cloudflare panelinde yapay zekâ botu engeli kapalı mı, kontrol edilmeli.
