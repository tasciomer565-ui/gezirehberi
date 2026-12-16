import type { GuideArticle } from "./guides";

// Araçla rota rehberleri (2026-10-20). Mesafe ve süreler sitenin kendi yol
// verisinden (OSRM/KGM doğrulamalı, trafiksiz) alındı; işletme adı, fiyat ve
// onay bilgisi içermez. AdSense "düşük değerli içerik" incelemesi için özgün
// editoryal içerik katmanı.
export const routeGuides: GuideArticle[] = [
  {
    slug: "istanbul-kapadokya-arabayla-rota",
    title: "İstanbul'dan Kapadokya'ya Arabayla: Rota, Süre ve Mola Önerileri",
    seoTitle: "İstanbul - Kapadokya Arabayla Rota: Durak ve Süre",
    summary:
      "İstanbul'dan Kapadokya'ya yaklaşık 728 km: hangi yoldan gidilir, ne kadar sürer, nerede mola verilir ve yolu bölmek isteyenler için Ankara ve Tuz Gölü seçenekleri.",
    publishedAt: "2026-10-20",
    relatedCitySlugs: ["istanbul", "ankara", "kapadokya", "aksaray"],
    body: `İstanbul ile Kapadokya arasındaki karayolu mesafesi yaklaşık 728 km, trafiksiz sürüş süresi ise yaklaşık 7 saat 20 dakikadır. Mola, yemek ve İstanbul çıkışındaki yoğunluk eklenince gerçekçi plan 9–10 saattir. Bu yüzden birçok gezgin yolu tek günde değil, iki parçada yapar.

GÜZERGAH
Çoğu sürücü İstanbul'dan otoyola çıkıp Bolu Dağı geçişi ve Ankara yönüne gider, Ankara'dan sonra Aksaray üzerinden Nevşehir'e ulaşır. Yolun son bölümünde Tuz Gölü çevresinden geçen devlet yolu ile Aksaray–Nevşehir hattı birleşir. Ankara–Kapadokya kısmı yaklaşık 299 km, 3 saat civarıdır; yani yolun üçte biri Ankara'dan sonra kalır.

YOLU İKİYE BÖLMEK İSTEYENLER İÇİN
Ankara doğal bir ara duraktır. İstanbul'dan Ankara'ya yaklaşık 4,5–5 saatte varılır; akşam şehirde kalıp sabah Kapadokya'ya 3 saatlik son etabı yapmak yorgunluğu belirgin biçimde azaltır. Bir başka seçenek Aksaray'dır: Kapadokya'ya yaklaşık bir saat mesafede olduğu için akşamı orada geçirip ertesi sabah erken varabilirsiniz.

TUZ GÖLÜ MOLASI
Ankara–Aksaray hattında yolun yakınından geçen Tuz Gölü, yazın kuruyup beyaz bir tuz tabakasına dönüşür; gün batımı fotoğrafları için bilinir. Bu mola için yol kenarında güvenli park edilebilecek noktaları gündüz seçin; gölün içine araçla girmek hem tehlikeli hem de koruma altındaki alan nedeniyle uygun değildir.

MEVSİM VE HAVA
Bolu Dağı kışın sis ve buzlanma nedeniyle sürüş koşullarının en çabuk değiştiği bölümdür; Aralık–Şubat arası yola çıkmadan önce yol durumunu kontrol edin. İç Anadolu'da kışın sıcaklık sıfırın çok altına inebilir, kış lastiği zorunluluğu dönemini araç ruhsatınızdaki ve yasal düzenlemelerdeki güncel kurala göre öğrenin. Yazın ise öğleden sonra araç içi sıcaklık yüksek olur; uzun etaplarda su bulundurun.

KAPADOKYA'DA ARAÇ
Göreme, Uçhisar, Ürgüp ve Avanos birbirine 5–25 dakika uzaklıktadır; vadi ve müze durakları arasında araçla dolaşmak rahattır. Balon seyri için sabah çok erken saatte kalkılır, o yüzden son kalacağınız yeri balon alanlarına yakın seçmek zaman kazandırır.

DÖNÜŞ İÇİN NOT
Dönüşte aynı yolu kullanabilir ya da Ankara yerine Konya üzerinden güney rotasını tercih edebilirsiniz; Kapadokya–Konya yaklaşık 234 km, 3 saat kadardır. Şehirler arası tüm mesafe ve süreleri mesafe sayfalarımızda, Kapadokya'da gezilecek yerleri şehir sayfasında bulabilirsiniz.`,
  },
  {
    slug: "antalya-kas-sahil-yolu-duraklar",
    title: "Antalya'dan Kaş'a Sahil Yolu: Yol Üstü Duraklar ve Süre Planı",
    seoTitle: "Antalya - Kaş Arabayla Rota: Duraklar, Km ve Süre",
    summary:
      "Antalya–Kaş yaklaşık 187 km: Kemer, Phaselis, Olympos, Adrasan, Finike ve Demre gibi yol üstü duraklarla bir günlük ya da iki günlük sahil rotası planı.",
    publishedAt: "2026-10-20",
    relatedCitySlugs: ["antalya", "kas", "fethiye"],
    body: `Antalya ile Kaş arasındaki karayolu mesafesi yaklaşık 187 km, trafiksiz sürüş süresi yaklaşık 2,5 saattir. Yol, Akdeniz kıyısı boyunca dağlarla deniz arasında kıvrılarak ilerler; manzara nedeniyle dur-kalk yapmadan gitmek çoğu kişi için mümkün olmaz. Bu yüzden rota, tek günde duraklarla ya da iki günde ara konaklamayla planlanır.

YOLUN GENEL SEYRİ
Antalya çıkışından sonra Kemer yönünde ilerlenir. Kemer'den Tekirova'ya kıyıya yakın bölümde yaz sezonunda yoğunluk artar; sabah erken çıkmak bu bölümü rahat geçmenizi sağlar. Sonrasında yol Phaselis, Olympos–Çıralı ve Adrasan çevresine ayrılan sapaklarla Finike'ye doğru devam eder. Finike'den sonra Demre (Myra) ve Kaş yönü gelir.

BAŞLICA DURAKLAR
Phaselis: Antik liman kenti çam ormanı içinde, üç koyun çevresinde kurulmuştur. Giriş kapısından sonra kısa bir yürüyüşle koylara inilir; gölgeli bir mola için uygundur.
Olympos ve Çıralı: Antik kent kalıntıları ile Çıralı kıyısındaki Yanartaş (Chimaera) bölgesi aynı rotaya sığar. Yanartaş'a gün batımında çıkan yürüyüş yolu tırmanışlıdır, düzgün ayakkabı ve el feneri gerekir.
Adrasan: Sakin koyu ve kıyıdaki küçük konaklama seçenekleriyle, Kemer ve Kaş arasında geceleme için sık tercih edilen bir durak.
Finike ve Demre: Demre'de Myra antik kenti ve Aziz Nikolaos Kilisesi, kaya mezarları ile birlikte kültür odaklı bir mola sağlar.
Kekova ve Üçağız: Demre–Kaş hattından ayrılan yoldan ulaşılır; batık antik kent kalıntıları tekneyle gezilir. Yola çıkmadan deniz durumu kontrol edilmelidir.

TEK GÜNDE Mİ, İKİ GÜNDE Mİ?
Kaş'a yalnızca varmak isteyenler için 2,5–3 saat yeterlidir. Phaselis, Olympos ve Demre'den üçünü görmek istiyorsanız sürüş dışında en az 4–5 saat daha ayırmanız gerekir; bu durumda yolu iki güne bölmek daha rahattır.

SÜRÜŞ NOTLARI
Yol çoğunlukla iki şeritlidir ve bazı bölümlerde virajlıdır. Yaz hafta sonlarında Kemer ve Finike çevresinde, kıyıya inen sapaklarda araç kuyruğu oluşabilir. Akaryakıt istasyonlarını Finike ve Demre'de değerlendirmek iyi olur; Kaş yönünde istasyonlar daha seyrekleşir.

DEVAMI
Kaş'tan Fethiye'ye yaklaşık 106 km, 1 saat 40 dakikadır; Antalya–Fethiye ise yaklaşık 196 km, 2,5–3 saat sürer. Kaş'ta ve çevresinde gezilecek yerler için şehir sayfasına, diğer şehirlerden mesafeler için mesafe sayfalarımıza bakabilirsiniz.`,
  },
  {
    slug: "karadeniz-sahil-yolu-samsun-trabzon-rize",
    title: "Karadeniz Sahil Yolu: Samsun'dan Trabzon ve Rize'ye Rota Rehberi",
    seoTitle: "Samsun - Rize Arabayla Rota: Duraklar, Km ve Süre",
    summary:
      "Samsun–Trabzon yaklaşık 326 km, Trabzon–Rize yaklaşık 81 km: sahil yolunun karakteri, mola noktaları, yayla ve vadi çıkışları ve mevsim önerileri.",
    publishedAt: "2026-10-20",
    relatedCitySlugs: ["samsun", "ordu", "giresun", "trabzon", "rize"],
    body: `Karadeniz sahil yolu, Samsun'dan Gürcistan sınırına kadar kıyıyı izleyen uzun bir hattır. Samsun–Trabzon arası yaklaşık 326 km ve trafiksiz yaklaşık 4 saat, Trabzon–Rize arası yaklaşık 81 km ve yaklaşık 1 saattir. Rotanın gerçek süresi, kıyı yerleşimlerinin içinden geçen bölümler ve yol çalışmaları nedeniyle çoğu zaman tahminden uzundur.

YOLUN KARAKTERİ
Bölgenin kıyı şeridi dardır; yol çoğu yerde deniz ile dağ yamacı arasında ilerler. Samsun–Ordu arasında yol daha düzdür, Ordu'dan sonra tünel ve köprülerin sayısı artar. Giresun ve Trabzon çevresinde yerleşim sıklaşır, trafik yoğunlaşır. Bu nedenle hız ortalaması iç bölge otoyollarına göre belirgin biçimde düşüktür.

ROTAYI NASIL BÖLMELİ?
Samsun'dan sabah çıkıp akşama Trabzon'a varmak mümkündür, ancak yol üstünde durmak istiyorsanız Ordu ya da Giresun'da gece konaklaması daha rahat bir plandır. Trabzon, ertesi gün Rize yönüne geçmeden önce Sümela Manastırı, Uzungöl ve Ayasofya gibi duraklar için merkez üs olarak kullanılabilir.

VADİ VE YAYLA ÇIKIŞLARI
Sahil yolundan içeri doğru ayrılan vadi yolları Karadeniz'in öne çıkan yönlerinden biridir. Trabzon'dan Maçka yönüne çıkılarak Sümela'ya, Of–Uzungöl hattında ise Uzungöl gölüne ulaşılır. Rize'nin iç kesimindeki Ayder ve Çamlıhemşin hattı yayla manzarası ve doğa yürüyüşleri için bilinir. Yayla yolları dardır ve yağmurda kayganlaşır; karşıdan gelen araçlara yol vermeye hazır olun.

MEVSİM
İlkbahar sonu ve yaz başı yaylalar için en güzel dönemdir; yaz sonu ve sonbahar daha az kalabalıktır ama yağış sıktır. Sis ve yağmur nedeniyle manzara noktalarında görüş birkaç saat içinde kapanabilir. Kışın yayla yolları kardan kapanabilir; yola çıkmadan önce yol durumunu kontrol edin.

PRATİK NOTLAR
Yol boyunca çay bahçeleri, fındık bahçeleri ve balıkçı barınakları sık görülür. Balık mevsimi ve kıyıdaki küçük lokantalar mola için pratik seçeneklerdir. Büyük şehirler arasında akaryakıt istasyonları yeterlidir ancak yayla yollarına çıkmadan önce depoyu doldurmak iyi olur.

ROTAYI UZATMAK İSTERSENİZ
İstanbul'dan Samsun'a yaklaşık 728 km, 8 saate yakın bir sürüş vardır; bu nedenle tüm Karadeniz turu çoğunlukla uçakla Samsun ya da Trabzon'a varıp araç kiralayarak yapılır. Şehirler arası mesafeler için mesafe sayfalarımıza, her şehirde gezilecek yerler için şehir sayfalarına bakabilirsiniz.`,
  },
  {
    slug: "ege-akdeniz-kiyi-rotasi-izmir-bodrum-marmaris-fethiye",
    title: "İzmir'den Fethiye'ye Ege ve Akdeniz Kıyı Rotası: Bodrum ve Marmaris Dahil",
    seoTitle: "İzmir - Fethiye Arabayla Rota: Duraklar ve Süre",
    summary:
      "İzmir–Bodrum 234 km, Bodrum–Marmaris 164 km, Marmaris–Fethiye 129 km: bir haftalık kıyı rotası için etap süreleri, nerede kaç gece kalınır ve yol notları.",
    publishedAt: "2026-10-20",
    relatedCitySlugs: ["izmir", "cesme", "bodrum", "marmaris", "fethiye", "kas"],
    body: `İzmir'den başlayıp Bodrum, Marmaris ve Fethiye üzerinden Kaş'a uzanan rota, Türkiye'nin en çok tercih edilen araçla kıyı gezilerinden biridir. Etap mesafeleri şöyledir: İzmir–Bodrum yaklaşık 234 km (3 saat), Bodrum–Marmaris yaklaşık 164 km (2,5 saat), Marmaris–Fethiye yaklaşık 129 km (2 saat), Fethiye–Kaş yaklaşık 106 km (1 saat 40 dakika). Toplamda sürüş süresi yaklaşık dokuz saat civarındadır; asıl keyif ise etap aralarındaki duraklarda yatar.

ETAP ETAP PLAN
1. İzmir ve Çeşme: İzmir'e inip Çeşme yarımadası (yaklaşık 86 km, 1 saat) ile başlamak, rotanın en kuzey ucunu kapsar. Alaçatı ve çevre koyları için bir iki gün ayrılabilir.
2. İzmir'den Bodrum'a: Yol Aydın ve Muğla sınırı boyunca ilerler, Bodrum yarımadasına girişte Milas yönü ve havalimanı çevresi kullanılır. Bodrum'da Bodrum Kalesi, antik tiyatro ve çevredeki koylar için en az iki gece ayırmak iyi olur.
3. Bodrum'dan Marmaris'e: Yol, Muğla iç kesiminden ve Gökova'nın çevresinden geçer. Akyaka ve Gökova körfezi yol üstünde mola için uygundur. Marmaris'te Datça yarımadasına ve çevre koylara tekne turları yapılabilir.
4. Marmaris'ten Fethiye'ye: Dalaman çevresi ve Göcek koyları yol üstündedir. Fethiye'de Ölüdeniz, Kelebekler Vadisi ve Kayaköy bilinen duraklardır.
5. Fethiye'den Kaş'a: Yol Kaş'a doğru dağlarla deniz arasında devam eder; Kalkan ve Patara gibi duraklar yol üstündedir.

KAÇ GÜN GEREKİR?
Yalnızca sürüş için üç gün yeterli görünse de rotanın tadını çıkarmak için en az yedi gün planlayın. Yoğun yaz aylarında (Temmuz–Ağustos) konaklama ve yol trafiği zorlaşır; Mayıs, Haziran ve Eylül ayları hem hava hem kalabalık açısından daha rahattır.

YOL VE SÜRÜŞ NOTLARI
Bölgede otoyol bağlantıları sınırlıdır; Muğla çevresindeki yolların büyük bölümü virajlı ve tek şeritli geçişler içerir. Yaz öğle saatlerinde sıcak yüksek olur; uzun etapları sabaha almak daha verimlidir. Kıyı beldelerinde otopark sorunu olduğundan koylarda gün boyu kalacaksanız erken saatte varmak gerekir.

ALTERNATİF
Rotayı tek yönlü yapıp dönüşü uçakla Dalaman, Bodrum ya da İzmir havalimanlarından yapmak da mümkündür; havalimanı–şehir mesafelerini havalimanı sayfalarımızda bulabilirsiniz. Şehirler arası mesafeler için mesafe sayfalarımıza, her beldenin gezilecek yerleri için şehir sayfalarına göz atın.`,
  },
  {
    slug: "arabayla-seyahat-planlama-rehberi",
    title: "Türkiye'de Arabayla Seyahat Planlama Rehberi: Süre, Mola ve Yakıt Hesabı",
    seoTitle: "Arabayla Rota Planlama Rehberi: Süre, Mola, Yakıt",
    summary:
      "Uzun yolculuğa çıkmadan önce: trafiksiz süre neden gerçeğinden kısadır, mola aralığı, yakıt tüketimi hesabı, otoyol geçişi ve mevsime göre hazırlık listesi.",
    publishedAt: "2026-10-20",
    relatedCitySlugs: ["istanbul", "ankara", "izmir", "antalya"],
    body: `Mesafe sayfalarımızda gördüğünüz süreler trafiksiz, kesintisiz sürüş süresidir. Gerçek yolculuk süresi bundan çoğu zaman bir iki saat daha uzundur. Aşağıdaki hesaplar, planınızı gerçekçi yapmak için pratik bir çerçeve sunar.

SÜRE HESABI
Trafiksiz süreye mola ve yoğunluk payı ekleyin. Kabaca her 2 saatlik sürüşe 15 dakikalık bir mola eklemek iyi bir kuraldır. Tatil dönemlerinde, bayram öncesi ve sonrasında, büyük şehir çıkışlarında ve Bolu Dağı, Gebze, Aydın–İzmir hattı gibi yoğun geçişlerde süre belirgin biçimde uzar. İstanbul–İzmir yaklaşık 479 km ve trafiksiz yaklaşık 4 saat 40 dakikadır; yoğun günlerde 6–7 saati bulabilir.

MOLA ARALIĞI
Uzmanlar uzun yolda en geç iki saatte bir kısa mola vermeyi önerir. Sürücü yorgunluğu, özellikle gece ve öğleden sonra saatlerinde reaksiyon süresini düşürür. Çok uzun etaplarda sürücü değişimi mümkünse yapılmalıdır.

YAKIT HESABI
Yakıt tüketimini şu formülle tahmin edebilirsiniz: mesafe (km) × 100 km'deki tüketim (litre) ÷ 100. Örneğin 100 km'de 7 litre yakan bir araçla 479 km'lik bir yolda tüketim yaklaşık 34 litre olur. Rüzgâr, yük ve klima kullanımı tüketimi artırır; hız arttıkça tüketim hızla yükselir. Sitemizdeki yakıt hesaplayıcısı ile kendi aracınızın tüketimine ve güncel yakıt fiyatına göre maliyeti hesaplayabilirsiniz.

OTOYOL VE KÖPRÜ GEÇİŞLERİ
Türkiye'deki otoyol ve köprülerde geçişler plaka tanıma ve HGS/OGS gibi elektronik sistemlerle yapılır. Yola çıkmadan önce aracınızın geçiş sisteminin tanımlı ve bakiyeli olduğundan emin olun; kiralık araçlarda bu hizmetin nasıl işlediğini kiralama sırasında netleştirin. Ücret tarifeleri değişebildiği için güncel bilgiyi işletmecinin resmî kaynaklarından kontrol edin.

MEVSİME GÖRE HAZIRLIK
Kış: Kış lastiği, zincir, antifriz, ısıtma kontrolü ve yol durumu bilgisi. Yaz: Soğutma suyu, lastik basıncı, yeterli su ve güneşlik. İlkbahar ve sonbahar: Yağışa karşı silecek ve fren bakımı.

YOLA ÇIKMADAN ÖNCE KONTROL LİSTESİ
Lastik basıncı ve diş derinliği, motor yağı ve su seviyesi, yedek lastik ve kriko, belgeler (ehliyet, ruhsat, sigorta), şarj kablosu ve telefon tutucu, çevrimdışı harita. Kısa mola yerlerini önceden işaretlemek, yorgunlukta karar vermeyi kolaylaştırır.

ROTANIZI PLANLAMAK İÇİN
Mesafe sayfalarımızdan kalkış ve varış şehirleri arasındaki yol uzunluğu, ortalama süre ve ana yolları görebilirsiniz; şehir sayfalarında ise yol üstü gezilecek yerleri bulabilirsiniz. Kıyı yolculukları için rota rehberlerimizden Antalya–Kaş, Ege kıyısı ve Karadeniz sahil yolu yazılarına da göz atabilirsiniz.`,
  },
];
