import type { District } from "../districts";

// İzmir, Ankara ve Antalya ilçe rehberleri (2026-12-01 taslağı, ilce-parti-3).
// İstanbul partisiyle aynı kurallar: koordinatlar OpenStreetMap (Nominatim),
// işletme adı / fiyat / açılış saati yok, ulaşım kalıcı hatlar üzerinden.
// Gezilecek yerler şehir verisinde adresindeki ilçe adıyla eşleşir
// (lib/places.ts). Urla merkezden ~40 km uzakta ama placeDistances.json'da
// kaydı olmadığı için şimdilik urban: true (mesafe sayfası üretilmez);
// mesafe verisi üretilince kaldırılabilir.
export const buyuksehirDistricts: District[] = [
  {
    slug: "konak",
    citySlug: "izmir",
    regionSlug: "ege",
    urban: true,
    name: "Konak",
    title: "İzmir Konak Gezi Rehberi: Kemeraltı, Kordon, Alsancak",
    summary:
      "Saat Kulesi, Kemeraltı Çarşısı, Kordon, Alsancak ve Kadifekale'nin bulunduğu, İzmir'in tarihi ve ticari merkezi olan ilçe.",
    longDescription:
      "Konak, İzmir'in tarihi merkezidir. Antik Smyrna'nın agorası, Osmanlı döneminin hanlarla dolu çarşısı Kemeraltı, 1901 tarihli Saat Kulesi ve körfez boyunca uzanan Kordon bu ilçenin sınırları içindedir. Alsancak'ın Levanten evleri ve Karataş'taki tarihi Asansör de Konak'a bağlıdır.",
    heroTagline: "Saat Kulesi'nden Kordon'a, İzmir'in Kalbi",
    location: { lat: 38.4189, lng: 27.1287 },
    guide: {
      intro: [
        "Konak'ı gezmenin en rahat yolu Konak Meydanı'ndan başlamaktır. Saat Kulesi ve Yalı Camii'nin hemen arkasından Kemeraltı Çarşısı'na girilir; Hisar Camii, Kızlarağası Hanı ve dar sokaklardaki çarşı esnafı yarım günü rahatça doldurur. Çarşının üst ucundan antik Agora'ya, oradan da şehrin tepesindeki Kadifekale'ye çıkılabilir.",
        "Öğleden sonrayı deniz kıyısına ayırın: Konak'tan Kordon boyunca kuzeye yürüyerek Pasaport iskelesine ve Alsancak'a varılır. Alsancak'ın Kıbrıs Şehitleri Caddesi ve ara sokakları akşam yemeği için, Kordon'un çimleri ise gün batımı için şehrin buluşma noktasıdır. Güneyde Karataş'taki Asansör'den körfez manzarası izlenir.",
      ],
      neighbourhoods: [
        { name: "Kemeraltı", description: "Hisar Camii, Kızlarağası Hanı ve yüzlerce dükkânla Osmanlı'dan kalma, labirent gibi açık çarşı." },
        { name: "Konak Meydanı ve Kordon", description: "Saat Kulesi, Yalı Camii, Konak iskelesi ve körfez boyunca uzanan yürüyüş yolu." },
        { name: "Alsancak", description: "Levanten evleri, Kıbrıs Şehitleri Caddesi, Kordon'un en hareketli kısmı ve şehrin gece hayatı." },
        { name: "Kadifekale ve Agora", description: "Antik Smyrna'nın agorası ve şehri tepeden gören Kadifekale surları." },
        { name: "Karataş ve Asansör", description: "1907'de yapılan tarihi Asansör, Dario Moreno Sokağı ve eski Yahudi mahallesinin dokusu." },
      ],
      food: [
        { name: "Boyoz ve haşlanmış yumurta", description: "İzmir'e özgü, Sefarad mutfağından gelen hamur işi; kahvaltıda yumurta ve çayla yenir, Kemeraltı çevresindeki fırınlarda bulunur." },
        { name: "Gevrek", description: "İzmirlilerin simide verdiği ad; sabahları gevrek arabalarından alınıp peynir ve domatesle yenir." },
        { name: "Kemeraltı'nda lokma ve şambali", description: "Çarşı içindeki tatlıcılarda şerbetli lokma ve irmikli şambali, alışveriş molasının klasiğidir." },
        { name: "Alsancak'ta midye dolma ve kokoreç", description: "Alsancak'ın ara sokaklarında akşam saatlerinde açılan büfelerde ayaküstü yenir." },
        { name: "İzmir köfte", description: "Patates ve biberle fırında, domates soslu pişirilen ev yemeği; esnaf lokantalarında sık bulunur." },
      ],
      gettingThere: [
        "İzmir Metrosu ilçenin içinden geçer; Konak, Çankaya ve Basmane istasyonları Kemeraltı'nın iki ucuna yakındır.",
        "Konak tramvayı Kordon'a paralel ilerleyerek Alsancak ile Konak'ı ve Göztepe sahilini bağlar.",
        "Karşıyaka ve Bostanlı'dan kalkan vapurlar Konak ve Pasaport iskelelerine yanaşır; körfezi geçmenin en keyifli yoludur.",
        "Adnan Menderes Havalimanı'ndan İZBAN banliyö treniyle Alsancak'a gelinir, oradan metro veya tramvaya aktarma yapılır.",
      ],
      transitSummary: "İzmir Metrosu (Konak, Çankaya, Basmane), Konak tramvayı, İZBAN (Alsancak) ve Konak-Pasaport vapur iskeleleriyle ulaşılır.",
      idealDuration: "1-2 gün: bir gün Kemeraltı-Agora-Kadifekale, bir gün Kordon-Alsancak ve Asansör",
      tips: [
        "Kemeraltı'nın dükkânlarının çoğu pazar günleri kapalıdır; çarşıyı hafta içi veya cumartesi gezin.",
        "Kordon'da gün batımı körfezin karşı kıyısına doğru izlenir; akşamüstü batı rüzgârı (imbat) serinletir.",
        "Kadifekale'ye çıkış yokuşludur; çıkışta şehir otobüsü, inişte yürüyüş daha rahattır.",
      ],
    },
  },
  {
    slug: "karsiyaka",
    citySlug: "izmir",
    regionSlug: "ege",
    urban: true,
    name: "Karşıyaka",
    title: "İzmir Karşıyaka Gezi Rehberi: Çarşı, Bostanlı, Sahil",
    summary:
      "Körfezin kuzey kıyısında, uzun sahil yolu, yaya çarşısı ve Bostanlı'daki gün batımı manzarasıyla bilinen İzmir ilçesi.",
    longDescription:
      "Karşıyaka, İzmir Körfezi'nin Konak'a bakan kuzey kıyısındadır. Vapur iskelesinin hemen arkasından başlayan yaya çarşısı, kilometrelerce uzanan sahil parkı ve bisiklet yolu ilçenin kimliğidir. Atatürk'ün annesi Zübeyde Hanım'ın anıt mezarı da Karşıyaka'dadır.",
    heroTagline: "Vapurla Geçilen Kıyı, Körfeze Bakan Gün Batımı",
    location: { lat: 38.4549, lng: 27.1205 },
    guide: {
      intro: [
        "Karşıyaka'ya gelmenin en güzel yolu Konak'tan vapura binmektir; yaklaşık yirmi dakikalık yolculukta körfezin iki yakası birden görülür. İskeleden çıkınca karşınıza çıkan yaya çarşısı, ilçenin alışveriş ve buluşma merkezidir.",
        "Çarşıdan sonra sahil yolunu batıya, Bostanlı'ya doğru takip edin. Bostanlı iskelesi çevresi, körfezin üzerinde batan güneşi izlemek için şehrin en sevilen noktalarından biridir. Sahil boyunca uzanan bisiklet yolu Mavişehir'e kadar devam eder.",
      ],
      neighbourhoods: [
        { name: "Karşıyaka Çarşı", description: "İskelenin arkasından başlayan, kafeler ve dükkânlarla dolu yaya çarşısı." },
        { name: "Bostanlı", description: "Vapur iskelesi, geniş sahil parkı ve körfezde gün batımı manzarası." },
        { name: "Mavişehir", description: "Sahil yolunun batı ucu; uzun yürüyüş ve bisiklet rotasının bittiği modern yerleşim." },
        { name: "Alaybey ve Donanmacı", description: "İskele çevresindeki eski mahalleler; Zübeyde Hanım Anıt Mezarı bu kesimdedir." },
      ],
      food: [
        { name: "Çarşı'da boyoz ve gevrek", description: "Karşıyaka çarşısının fırınlarında İzmir kahvaltısının vazgeçilmezleri bulunur." },
        { name: "Bostanlı'da balık ve meze", description: "Sahil şeridindeki lokantalarda körfez manzarasına karşı balık ve zeytinyağlı mezeler." },
        { name: "Kumru", description: "Susamlı özel ekmeğe sucuk, kaşar ve domates konarak yapılan İzmir sandviçi." },
        { name: "Sahilde midye dolma", description: "Akşamüstü sahil yolunda seyyar ve sabit büfelerde ayaküstü yenir." },
      ],
      gettingThere: [
        "Konak, Pasaport ve Alsancak iskelelerinden Karşıyaka ve Bostanlı iskelelerine düzenli vapur seferleri vardır.",
        "İZBAN banliyö treninin Karşıyaka istasyonu çarşının hemen yakınındadır.",
        "Karşıyaka tramvayı Alaybey'den başlayıp sahile paralel ilerleyerek Bostanlı ve Mavişehir'e ulaşır.",
      ],
      transitSummary: "Konak, Pasaport ve Alsancak'tan vapurla, İZBAN Karşıyaka istasyonundan ya da Karşıyaka tramvayıyla ulaşılır.",
      idealDuration: "Yarım gün: vapurla geçiş, çarşı yürüyüşü ve Bostanlı'da gün batımı",
      tips: [
        "Konak'tan vapurla gelip Bostanlı'dan vapurla dönerseniz aynı yolu iki kez yürümezsiniz.",
        "Gün batımı için Bostanlı iskelesi çevresi en kalabalık ve en manzaralı noktadır.",
        "Sahil bisiklet yolunda belediyenin kiralık bisiklet istasyonları bulunur.",
      ],
    },
  },
  {
    slug: "urla",
    citySlug: "izmir",
    regionSlug: "ege",
    urban: true,
    name: "Urla",
    title: "İzmir Urla Gezi Rehberi: Bağ Yolu, İskele, Malgaca",
    summary:
      "Antik Klazomenai, bağ yolu, enginarı ve Çeşmealtı'ndaki balıkçılarıyla İzmir'e yaklaşık 40 km uzaklıktaki sahil ilçesi.",
    longDescription:
      "Urla, İzmir'in batısında, Çeşme yarımadasının girişindedir. Antik çağın önemli İon kentlerinden Klazomenai bugünkü Urla İskele'dedir; bağları, zeytinlikleri ve taş sokaklarıyla ilçe, şehirden kaçış için en sevilen günübirlik duraklardan biridir.",
    heroTagline: "Bağlar, Zeytinlikler ve Antik Bir İon Kenti",
    location: { lat: 38.3225, lng: 26.7673 },
    guide: {
      intro: [
        "Urla merkezde günü Malgaca Pazarı ve çevresindeki taş sokaklarla başlatın. Eski çarşı binaları sanat atölyelerine ve kafelere dönüşmüş; hafta sonu ilçe merkezi İzmir'den gelen ziyaretçilerle canlanır.",
        "Öğleden sonra kıyıya, Urla İskele'ye inin. Antik Klazomenai'nin kalıntıları ve yeniden kurulmuş antik zeytinyağı işliği burada; hemen karşıda yol ile bağlanan Karantina Adası bulunur. Akşam yemeği için güneybatıdaki balıkçı köyü Çeşmealtı tercih edilir. Bağ yolu üzerindeki üreticiler ise ilçenin iç kesimine dağılmıştır.",
      ],
      neighbourhoods: [
        { name: "Urla merkez ve Malgaca Pazarı", description: "Restore edilmiş eski çarşı, sanat atölyeleri ve taş evli sokaklar." },
        { name: "Urla İskele ve Klazomenai", description: "Antik İon kenti Klazomenai, antik zeytinyağı işliği ve Karantina Adası." },
        { name: "Çeşmealtı", description: "Küçük limanı ve kıyıdaki balık lokantalarıyla bilinen balıkçı köyü." },
        { name: "Bağ yolu", description: "İlçenin iç kesimlerine yayılan bağlar ve üretici çiftlikleri." },
      ],
      food: [
        { name: "Urla enginarı", description: "İlçenin simgesi; ilkbaharda zeytinyağlı, dolma ya da çiğ olarak sofraya gelir, her yıl enginar festivali düzenlenir." },
        { name: "Çeşmealtı'nda balık", description: "Liman kıyısındaki lokantalarda günün balığı ve deniz ürünleri mezeleri." },
        { name: "Zeytinyağlılar ve Ege otları", description: "Şevketibostan, radika, deniz börülcesi gibi otlarla yapılan zeytinyağlı yemekler." },
        { name: "Bağ yolu üreticileri", description: "Bölgedeki bağlarda üretilen şarap ve zeytinyağı, üretici çiftliklerinde tadılabilir." },
      ],
      gettingThere: [
        "İzmir merkezden İzmir-Çeşme otoyoluyla yaklaşık 40 km'dir; Urla çıkışından ilçe merkezine inilir.",
        "İzmir'den Urla'ya şehir içi otobüs seferleri vardır; Fahrettin Altay aktarma merkezi en yaygın başlangıç noktasıdır.",
        "Urla İskele ve Çeşmealtı ilçe merkezinden ayrıdır; aralarında araçla 10-20 dakika yol vardır.",
      ],
      transitSummary: "İzmir'e yaklaşık 40 km; İzmir-Çeşme otoyolu veya Fahrettin Altay'dan kalkan şehir otobüsleriyle ulaşılır.",
      idealDuration: "1 gün: sabah Urla merkez ve Malgaca, öğleden sonra İskele-Klazomenai, akşam Çeşmealtı",
      tips: [
        "Bağ yolu üreticilerini ziyaret etmek için kendi aracınız ya da tur gerekir; toplu taşıma bu noktalara ulaşmaz.",
        "Enginar mevsimi ilkbahardır; festival dönemi ilçenin en kalabalık zamanıdır.",
        "Hafta sonu İzmir'den gelen trafik nedeniyle otoyol dönüşü akşamüstü yoğun olabilir.",
      ],
    },
  },
  {
    slug: "cankaya",
    citySlug: "ankara",
    regionSlug: "ic-anadolu",
    urban: true,
    name: "Çankaya",
    title: "Ankara Çankaya Gezi Rehberi: Anıtkabir, Kızılay, Tunalı",
    summary:
      "Anıtkabir, Kızılay, Kocatepe Camii, Tunalı Hilmi Caddesi ve Atakule'nin bulunduğu, Ankara'nın merkez ilçesi.",
    longDescription:
      "Çankaya, Cumhuriyet'in başkenti olarak planlanan modern Ankara'nın kalbidir. Atatürk'ün anıt mezarı Anıtkabir, şehrin buluşma noktası Kızılay, Ankara'nın en büyük camisi Kocatepe ve Kavaklıdere-Tunalı'nın kafe sokakları bu ilçededir.",
    heroTagline: "Anıtkabir'den Tunalı'ya, Başkentin Merkezi",
    location: { lat: 39.9208, lng: 32.8541 },
    guide: {
      intro: [
        "Çankaya gezisine Anıtkabir'le başlayın. Aslanlı Yol, Tören Meydanı ve Anıtkabir Atatürk ve Kurtuluş Savaşı Müzesi en az iki-üç saat ayırmayı gerektirir. Anıtkabir'in tepesinden şehrin geniş bir manzarası görülür.",
        "Ardından Kızılay'a inin; Güvenpark ve çevresi Ankara'nın merkezidir. Buradan Kocatepe Camii'ne kısa bir yürüyüş vardır. Akşamüstünü Kavaklıdere'ye ayırın: Kuğulu Park ve Tunalı Hilmi Caddesi kafeleriyle, güneydeki Seğmenler Parkı ve Atakule ise şehir manzarasıyla bilinir.",
      ],
      neighbourhoods: [
        { name: "Anıttepe", description: "Anıtkabir ve içindeki Atatürk ve Kurtuluş Savaşı Müzesi." },
        { name: "Kızılay", description: "Güvenpark, Atatürk Bulvarı ve metro hatlarının kesiştiği şehir merkezi." },
        { name: "Kavaklıdere ve Tunalı", description: "Kuğulu Park, Tunalı Hilmi Caddesi ve ara sokaklardaki kafeler." },
        { name: "Kocatepe", description: "Ankara'nın en büyük camisi Kocatepe Camii ve çevresi." },
        { name: "Çankaya ve Gaziosmanpaşa", description: "Seğmenler Parkı, Atakule ve şehri tepeden gören yeşil alanlar." },
      ],
      food: [
        { name: "Ankara tava", description: "Kuzu eti ve arpa şehriye ya da pilavla fırında pişirilen, şehre adını veren yemek." },
        { name: "Kızılay'da döner ve kebap", description: "Kızılay ve Sakarya Caddesi çevresi, öğle saatlerinde ayaküstü döner ve kebap için şehrin en yoğun bölgesidir." },
        { name: "Ankara simidi", description: "Pekmeze batırılıp pişirildiği için koyu renkli ve çıtır olan simit." },
        { name: "Tunalı'da kahve ve tatlı", description: "Kavaklıdere'nin sokakları üçüncü dalga kahvecileri ve pastaneleriyle bilinir." },
      ],
      gettingThere: [
        "Ankara Metrosu'nun Kızılay istasyonu M1, M2 ve Ankaray hatlarının kesiştiği aktarma noktasıdır.",
        "Anıtkabir'e en yakın raylı sistem durağı Ankaray'ın Tandoğan istasyonudur; buradan Anıtkabir'in ana girişine yürünür.",
        "Kızılay'dan Kavaklıdere ve Tunalı'ya Atatürk Bulvarı üzerindeki otobüslerle ya da yaklaşık yarım saatlik yürüyüşle gidilir.",
        "Esenboğa Havalimanı'ndan Kızılay'a havalimanı otobüsü seferleri vardır.",
      ],
      transitSummary: "Kızılay'da kesişen M1, M2 ve Ankaray hatlarıyla, Anıtkabir için Ankaray Tandoğan istasyonundan ulaşılır.",
      idealDuration: "1 gün: sabah Anıtkabir, öğleden sonra Kızılay ve Kocatepe, akşam Tunalı",
      tips: [
        "Anıtkabir'de güvenlik kontrolü vardır; büyük çantaları yanınıza almamak girişi hızlandırır.",
        "Kocatepe Camii ibadete açıktır; namaz vakitlerinde ziyaret kısıtlanır.",
        "Kızılay hafta içi akşam saatlerinde çok kalabalıktır; metroyla hareket etmek trafikten hızlıdır.",
      ],
    },
  },
  {
    slug: "altindag",
    citySlug: "ankara",
    regionSlug: "ic-anadolu",
    urban: true,
    name: "Altındağ",
    title: "Ankara Altındağ Gezi Rehberi: Ankara Kalesi, Ulus, Hamamönü",
    summary:
      "Ankara Kalesi, Anadolu Medeniyetleri Müzesi, Hacı Bayram Veli Camii, Augustus Tapınağı ve Hamamönü'nün bulunduğu, Ankara'nın tarihi ilçesi.",
    longDescription:
      "Altındağ, Ankara'nın Cumhuriyet'ten önceki tarihi çekirdeğini kapsar. Kale ve çevresindeki Osmanlı evleri, Roma dönemi Augustus Tapınağı ve Roma Hamamı, Cumhuriyet'in ilk yıllarının meydanı Ulus ve restore edilmiş Hamamönü sokakları bu ilçededir.",
    heroTagline: "Kaleden Ulus'a, Ankara'nın Eski Şehri",
    location: { lat: 39.9416, lng: 32.8547 },
    guide: {
      intro: [
        "Altındağ'ı gezmenin en iyi yolu Ulus'tan yukarı doğru çıkmaktır. Ulus Meydanı'ndan Hacı Bayram Veli Camii ve hemen yanındaki Augustus Tapınağı'na yürünür; biraz kuzeyde Roma Hamamı kalıntıları vardır.",
        "Ardından Samanpazarı yokuşundan Anadolu Medeniyetleri Müzesi'ne ve Ankara Kalesi'ne çıkın. Kalenin içindeki eski evler ve surlardan şehir manzarası günün en güzel anıdır. Akşamüstü Hamamönü'nün restore edilmiş ahşap evli sokaklarında mola verilir.",
      ],
      neighbourhoods: [
        { name: "Ankara Kalesi ve Samanpazarı", description: "Kale surları, kale içindeki Osmanlı evleri ve yokuş boyunca uzanan eski çarşı." },
        { name: "Ulus ve Hacı Bayram", description: "Hacı Bayram Veli Camii, Augustus Tapınağı, Roma Hamamı ve Cumhuriyet'in ilk meclis binaları." },
        { name: "Hamamönü", description: "Restore edilmiş ahşap evler, el sanatları dükkânları ve kafeler." },
        { name: "Gençlik Parkı çevresi", description: "Cumhuriyet döneminin ilk büyük şehir parkı ve Opera binası." },
      ],
      food: [
        { name: "Hamamönü'nde çay ve gözleme", description: "Restore edilmiş konakların bahçelerinde çay, gözleme ve ev yemekleri." },
        { name: "Ulus'ta kebap ve pilav", description: "Ulus çevresinin esnaf lokantaları ve kebapçıları, şehrin en eski yeme-içme geleneğini sürdürür." },
        { name: "Ankara tava", description: "Kuzu eti ve şehriye ya da pilavla fırında pişirilen yöresel yemek." },
        { name: "Samanpazarı'nda kuru yemiş ve lokum", description: "Kale yokuşu boyunca uzanan dükkânlarda kuru yemiş, lokum ve baharat." },
      ],
      gettingThere: [
        "M1 metro hattının Ulus istasyonu Ulus Meydanı'nın altındadır; Hacı Bayram ve Roma Hamamı buradan yürünür.",
        "Kızılay'dan Ulus'a Atatürk Bulvarı boyunca giden otobüslerle birkaç durakta ulaşılır.",
        "Ankara Kalesi ve Anadolu Medeniyetleri Müzesi'ne Ulus'tan Samanpazarı üzerinden yokuş yukarı yaklaşık 15-20 dakika yürünür.",
      ],
      transitSummary: "M1 metro Ulus istasyonu ve Atatürk Bulvarı otobüsleriyle ulaşılır; kale ve müzeye Ulus'tan yürünür.",
      idealDuration: "1 gün: sabah Ulus ve Hacı Bayram, öğle Anadolu Medeniyetleri Müzesi ve Kale, akşamüstü Hamamönü",
      tips: [
        "Anadolu Medeniyetleri Müzesi'ne en az iki saat ayırın; Hitit ve Frig eserleri dünyanın en zengin koleksiyonları arasındadır.",
        "Kale yokuşu ve kale içi taş döşeli ve diktir; rahat ayakkabı giyin.",
        "Hacı Bayram Veli Camii ibadete açıktır; cuma öğle saatlerinde çok kalabalık olur.",
      ],
    },
  },
  {
    slug: "muratpasa",
    citySlug: "antalya",
    regionSlug: "akdeniz",
    urban: true,
    name: "Muratpaşa",
    title: "Antalya Muratpaşa Gezi Rehberi: Kaleiçi, Lara, Karaalioğlu",
    summary:
      "Kaleiçi, Hadrian Kapısı, Yivli Minare, Hıdırlık Kulesi, Antalya Müzesi ve Lara Plajı'nın bulunduğu Antalya'nın merkez ilçesi.",
    longDescription:
      "Muratpaşa, Antalya'nın tarihi merkezi Kaleiçi'ni ve doğuya doğru Lara'ya kadar uzanan kıyıyı kapsar. Roma döneminden kalma Hadrian Kapısı, şehrin simgesi Yivli Minare, eski liman ve falezlerin üzerindeki Karaalioğlu Parkı ilçenin başlıca duraklarıdır.",
    heroTagline: "Kaleiçi'nin Sokaklarından Lara'nın Kumsalına",
    location: { lat: 36.8853, lng: 30.7085 },
    guide: {
      intro: [
        "Muratpaşa'yı gezmeye Hadrian Kapısı'ndan Kaleiçi'ne girerek başlayın. Dar sokaklardaki Osmanlı evleri, Kesik Minare ve Yivli Minare yürüyerek birkaç saatte gezilir; yokuştan aşağı inince eski limana varılır.",
        "Kaleiçi'nin güneyindeki Hıdırlık Kulesi ve Karaalioğlu Parkı, falezlerin üzerinden Beydağları'na karşı gün batımı izlemek için en iyi noktadır. Ertesi günü batıdaki Antalya Müzesi'ne ya da doğudaki Lara Plajı'na ayırabilirsiniz.",
      ],
      neighbourhoods: [
        { name: "Kaleiçi", description: "Hadrian Kapısı, Kesik Minare, dar taş sokaklar ve restore edilmiş Osmanlı evleri." },
        { name: "Eski liman (Yat Limanı)", description: "Kaleiçi'nin altındaki tarihi liman; tekne turlarının kalktığı nokta." },
        { name: "Karaalioğlu Parkı ve Hıdırlık", description: "Falezlerin üzerindeki park, Roma dönemi Hıdırlık Kulesi ve gün batımı manzarası." },
        { name: "Kalekapısı ve Yivli Minare", description: "Saat Kulesi, Yivli Minare ve şehrin buluşma noktası Cumhuriyet Meydanı." },
        { name: "Lara", description: "İlçenin doğusundaki uzun kumsal ve Düden Şelalesi'nin denize döküldüğü kıyı." },
      ],
      food: [
        { name: "Piyaz", description: "Antalya'ya özgü tahinli piyaz, köfte ile birlikte servis edilir." },
        { name: "Şiş köfte", description: "Kömürde pişirilen, piyazla birlikte yenen Antalya usulü köfte." },
        { name: "Tandır ve kebap", description: "Kalekapısı çevresindeki esnaf lokantalarında öğle yemeği için." },
        { name: "Bergamot reçeli ve turunç", description: "Yerel narenciyeden yapılan reçeller ve turunç suyu, kahvaltı sofralarının parçasıdır." },
        { name: "Dondurma ve şerbetler", description: "Sıcak yaz günlerinde Kaleiçi ve sahil boyunca dondurma, limonata ve nar şerbeti." },
      ],
      gettingThere: [
        "AntRay tramvay hattının Kalekapısı ve İsmetpaşa durakları Kaleiçi'nin hemen yanındadır.",
        "Nostaljik tramvay Kalekapısı'ndan Konyaaltı yönüne, Antalya Müzesi'ne kadar sahile paralel gider.",
        "Antalya Havalimanı'ndan AntRay tramvay hattıyla şehir merkezine aktarmasız ulaşılır.",
        "Lara'ya Kalekapısı ve şehir merkezinden kalkan otobüslerle gidilir.",
      ],
      transitSummary: "AntRay tramvayı (Kalekapısı, İsmetpaşa), nostaljik tramvay ve havalimanından aktarmasız tramvay hattıyla ulaşılır.",
      idealDuration: "1-2 gün: bir gün Kaleiçi, eski liman ve Karaalioğlu Parkı, bir gün Antalya Müzesi ya da Lara Plajı",
      tips: [
        "Kaleiçi'nin sokakları yokuşlu ve taş döşelidir; tekerlekli bavulla otelinize yürümek zahmetli olabilir.",
        "Yaz aylarında öğle sıcağında Kaleiçi'ni değil müzeyi gezin; sokak yürüyüşünü sabah veya akşamüstüne bırakın.",
        "Karaalioğlu Parkı'ndan gün batımı, Beydağları'nın denize indiği manzarayla şehrin en güzel anıdır.",
      ],
    },
  },
];
