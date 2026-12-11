// Shared per-city and per-region representative photo maps.
// Each URL is that place's own Wikipedia/Wikimedia Commons page image, spot-checked to actually depict the named location.
// Used by CityHero.tsx (city detail hero), PlaceholderImage.tsx (city cards) and region pages.

import localCoverImages from "@/lib/data/localCoverImages.json";
// i18n.ts tüm dil dosyalarını içe aktarır; istemci bileşenlerine taşımamak için sabit burada.
const SITE_URL = "https://www.yoldefterim.com.tr";

export const REGION_IMAGE_SOURCES: Record<string, string> = {
  "karadeniz": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Safranbolu_traditional_houses.jpg/960px-Safranbolu_traditional_houses.jpg",
  "ege": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/%C4%B0zmir_Clock_Tower%2C_December_2018.jpg/960px-%C4%B0zmir_Clock_Tower%2C_December_2018.jpg",
  "akdeniz": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
  "marmara": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Bosphorus_Bridge_%28235499411%29.jpeg/960px-Bosphorus_Bridge_%28235499411%29.jpeg",
  "ic-anadolu": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Cappadociasunrise.jpg/960px-Cappadociasunrise.jpg",
  "dogu-anadolu": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Ho%C5%9Fap_Kalesi_%28Van%2C_T%C3%BCrkiye%29.JPG/960px-Ho%C5%9Fap_Kalesi_%28Van%2C_T%C3%BCrkiye%29.JPG",
  "guneydogu-anadolu": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Mount_Nemrut.jpg/1280px-Mount_Nemrut.jpg",
};

export const CITY_IMAGE_SOURCES: Record<string, string> = {
  // Bulgu (site geneli görsel taraması): aşağıdaki tümü Wikimedia Commons'tan
  // kaldırılmış dosyalara işaret ediyordu (curl ile 404 doğrulandı), gerçek/
  // çalışan alternatiflerle değiştirildi. "marmaris" girdisi tamamen
  // kaldırıldı — Parti 3'te Marmaris'in kendi curated City/District verisi
  // olmadığı için sayfası kaldırılmıştı, bu görsel artık hiçbir yerde
  // kullanılmıyor (orphan veri, madde 296 mantığıyla temizlendi).
  // İstanbul ilçe rehberleri (2026-11-18), Wikimedia Commons, CC BY-SA.
  fatih: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Exterior_of_Sultan_Ahmed_I_Mosque_in_Istanbul%2C_Turkey_002.jpg/960px-Exterior_of_Sultan_Ahmed_I_Mosque_in_Istanbul%2C_Turkey_002.jpg",
  besiktas: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Ortak%C3%B6y_Mosque_and_Bosphorus_Bridge%2C_March_2024_01.jpg/960px-Ortak%C3%B6y_Mosque_and_Bosphorus_Bridge%2C_March_2024_01.jpg",
  kadikoy: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Kad%C4%B1k%C3%B6y_Ferry_Terminal_in_January_2024_01.jpg/960px-Kad%C4%B1k%C3%B6y_Ferry_Terminal_in_January_2024_01.jpg",
  beyoglu: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/NostalgicTram%C4%B0stiklalAvenue.jpg/960px-NostalgicTram%C4%B0stiklalAvenue.jpg",
  uskudar: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Mihrimah_Sultan_Mosque_Uskudar_9513.jpg/960px-Mihrimah_Sultan_Mosque_Uskudar_9513.jpg",
  sariyer: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Rumeli_Castle.jpg/1280px-Rumeli_Castle.jpg", // 2026-12-10 yenilendi: Rumeli Castle.jpg
  adalar: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Buyukada_of_Prince_Islands_in_Istanbul.jpg/960px-Buyukada_of_Prince_Islands_in_Istanbul.jpg",
  alacati: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Ala%C3%A7at%C4%B1%2C_35930_Ala%C3%A7at%C4%B1_Belediyesi-%C3%87e%C5%9Fme-%C4%B0zmir%2C_Turkey_-_panoramio_%287%29.jpg/1280px-Ala%C3%A7at%C4%B1%2C_35930_Ala%C3%A7at%C4%B1_Belediyesi-%C3%87e%C5%9Fme-%C4%B0zmir%2C_Turkey_-_panoramio_%287%29.jpg", // 2026-12-10 yenilendi: Alaçatı, 35930 Alaçatı Belediyesi-Çeşme-İzmir, Turkey - panoramio (7).
  ayvalik: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Alibey_Adasi%2C_Ayval%C4%B1k%2C_Turkey_%28Unsplash%29.jpg/960px-Alibey_Adasi%2C_Ayval%C4%B1k%2C_Turkey_%28Unsplash%29.jpg",
  kusadasi: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Kusadasi_Burg.JPG/960px-Kusadasi_Burg.JPG",
  alanya: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Alanya_Red_Tower_2.jpg/960px-Alanya_Red_Tower_2.jpg",
  urgup: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/G%C3%B6reme_National_Park_and_the_Rock_Sites_of_Cappadocia_-_Nev%C5%9Fehir%2C_Turkey1.jpg/960px-G%C3%B6reme_National_Park_and_the_Rock_Sites_of_Cappadocia_-_Nev%C5%9Fehir%2C_Turkey1.jpg",
  // Bulgu (site geneli görsel taraması, madde 307 sonrası): bu iki dosya
  // Wikimedia Commons'tan tamamen kaldırılmış (orijinal de 404) — gerçek,
  // çalışan (curl ile doğrulanmış) alternatiflerle değiştirildi.
  goreme: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Goreme-Open-Air-Museum1.jpg/960px-Goreme-Open-Air-Museum1.jpg",
  bozcaada: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Bozcaada%2C_%C3%87anakkale_Province.jpg/960px-Bozcaada%2C_%C3%87anakkale_Province.jpg",
  gokceada: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/20100524_Kardamos_beach_Imbros_G%C3%B6k%C3%A7eada_Turkey.jpg/1280px-20100524_Kardamos_beach_Imbros_G%C3%B6k%C3%A7eada_Turkey.jpg", // 2026-12-10 yenilendi: 20100524 Kardamos beach Imbros Gökçeada Turkey.jpg
  // Marmaris (madde 285 takibi, Faz 3): şehir Parti 3'te kaldırılmıştı, bu
  // görsel de o zaman kaldırılmıştı — sayfa yeniden eklenince gerçek,
  // çalışan (curl ile doğrulanmış) bir görsel geri eklendi.
  marmaris: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Marmaris%2C_Netsel_Marina_-_panoramio_%282%29.jpg/960px-Marmaris%2C_Netsel_Marina_-_panoramio_%282%29.jpg",
  uzungol: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Trabzon_Uzung%C3%B6l_-_Long_Lake_of_Trabzon.jpg/960px-Trabzon_Uzung%C3%B6l_-_Long_Lake_of_Trabzon.jpg",
  adana: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Varda_Demiryolu_Koprusu.jpg/960px-Varda_Demiryolu_Koprusu.jpg",
  adiyaman: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/AdiyamanUhrturm.jpg/960px-AdiyamanUhrturm.jpg",
  afyonkarahisar: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Burgberg_Afyonkarahisar_02.jpg/960px-Burgberg_Afyonkarahisar_02.jpg",
  agri: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/A%C4%9Fr%C4%B1_Mountain_from_I%C4%9Fd%C4%B1r_plain.jpg/960px-A%C4%9Fr%C4%B1_Mountain_from_I%C4%9Fd%C4%B1r_plain.jpg",
  aksaray: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/I_Love_Aksaray_-_Aksaray_Meydan%C4%B1.jpg/960px-I_Love_Aksaray_-_Aksaray_Meydan%C4%B1.jpg",
  amasra: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Amasra%2C_Turkey%2C_Castle%2C_view_from_the_island.jpg/960px-Amasra%2C_Turkey%2C_Castle%2C_view_from_the_island.jpg",
  amasya: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ye%C5%9Fil%C4%B1rmak2.jpg/960px-Ye%C5%9Fil%C4%B1rmak2.jpg",
  ankara: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/An%C4%B1tkabir%2C_Ankara%2C_Turqu%C3%ADa%2C_2024-10-03%2C_DD_02.jpg/1280px-An%C4%B1tkabir%2C_Ankara%2C_Turqu%C3%ADa%2C_2024-10-03%2C_DD_02.jpg", // 2026-12-10 yenilendi: Anıtkabir, Ankara, Turquía, 2024-10-03, DD 02.jpg
  antalya: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
  ardahan: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Ardahan_2011_Ardahan_Kalesi_%C3%BCber_der_Kura_084.jpg/1280px-Ardahan_2011_Ardahan_Kalesi_%C3%BCber_der_Kura_084.jpg", // 2026-12-10 yenilendi: Ardahan 2011 Ardahan Kalesi über der Kura 084.jpg
  artvin: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/A%C3%87%C3%9C_%C5%9Eehir_Yerle%C5%9Fkesi.jpg/960px-A%C3%87%C3%9C_%C5%9Eehir_Yerle%C5%9Fkesi.jpg",
  aydin: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/MonumentAyd%C4%B1n_%283%29.JPG/960px-MonumentAyd%C4%B1n_%283%29.JPG",
  balikesir: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/%C5%9Eahinderesi_Canyon.jpg/960px-%C5%9Eahinderesi_Canyon.jpg",
  batman: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Hasankeyf_Castle.jpg/960px-Hasankeyf_Castle.jpg",
  bayburt: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Bayburt_Clock_Tower_%2816034875507%29.jpg/960px-Bayburt_Clock_Tower_%2816034875507%29.jpg",
  bilecik: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Bilecik.jpg/960px-Bilecik.jpg",
  bingol: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Bingolcitycenter.jpg/960px-Bingolcitycenter.jpg",
  bitlis: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bitlis_view.jpg/960px-Bitlis_view.jpg",
  bodrum: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Sunset_over_Bodrum_I.jpg/960px-Sunset_over_Bodrum_I.jpg",
  bolu: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/TR_Bolu_asv2021-10_img23_Beyaz%C4%B1t_Mosque.jpg/960px-TR_Bolu_asv2021-10_img23_Beyaz%C4%B1t_Mosque.jpg",
  burdur: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Burdur_manzara_-_panoramio.jpg/960px-Burdur_manzara_-_panoramio.jpg",
  bursa: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Teleferik%2C_Uluda%C4%9F.jpg/960px-Teleferik%2C_Uluda%C4%9F.jpg",
  canakkale: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Havadan_cnk.jpg",
  cankiri: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/General_view_of_%C3%87ank%C4%B1r%C4%B1.jpeg/960px-General_view_of_%C3%87ank%C4%B1r%C4%B1.jpeg",
  cesme: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/%C3%87e%C5%9Fme_Kalesi%2C_%C4%B0zmir%2C_2020_07.jpg/960px-%C3%87e%C5%9Fme_Kalesi%2C_%C4%B0zmir%2C_2020_07.jpg",
  corum: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/CorumMuseum1.jpg/960px-CorumMuseum1.jpg",
  denizli: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/TR_Pamukkale_White_Terraces_asv2020-02_img16.jpg/1280px-TR_Pamukkale_White_Terraces_asv2020-02_img16.jpg", // 2026-12-10 yenilendi: TR Pamukkale White Terraces asv2020-02 img16.jpg
  diyarbakir: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Landscape_Dyar_bakir.jpg/960px-Landscape_Dyar_bakir.jpg",
  duzce: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/D%C3%BCzce_-_panoramio.jpg/1280px-D%C3%BCzce_-_panoramio.jpg", // 2026-12-10 yenilendi: Düzce - panoramio.jpg
  edirne: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Selimiye_Mosque_and_The_Statue_of_Architect_Sinan_-_panoramio.jpg/960px-Selimiye_Mosque_and_The_Statue_of_Architect_Sinan_-_panoramio.jpg",
  elazig: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Elazig_Izzetpascha-Moschee.jpg/960px-Elazig_Izzetpascha-Moschee.jpg",
  erzincan: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Erzincanmerkezi.jpg/960px-Erzincanmerkezi.jpg",
  erzurum: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Erzurum_Citadel_-_Erzurum_Kalesi_01.jpg/960px-Erzurum_Citadel_-_Erzurum_Kalesi_01.jpg",
  eskisehir: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Sazova_Park_2.jpg/960px-Sazova_Park_2.jpg",
  fethiye: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Fethiye%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Fethiye%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
  gaziantep: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Gaziantep_Archaeology_museum_Roman_Statues_Hall_4431.jpg/960px-Gaziantep_Archaeology_museum_Roman_Statues_Hall_4431.jpg",
  giresun: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Kapu_Mosque.jpg/960px-Kapu_Mosque.jpg",
  gumushane: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/G%C3%BCm%C3%BC%C5%9Fhane_Genel.JPG/960px-G%C3%BCm%C3%BC%C5%9Fhane_Genel.JPG",
  hakkari: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Hakkari.jpg/960px-Hakkari.jpg",
  hatay: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Mosaic_floor_panel_depicting_a_Maenad_dancing_with_an_old_Satyr%2C_2nd_or_3rd_century_AD%2C_from_Seleucia_Pieria%2C_Hatay_Archaeology_Museum%2C_Antakya%2C_Turkey_%2836185355415%29.jpg/1280px-Mosaic_floor_panel_depicting_a_Maenad_dancing_with_an_old_Satyr%2C_2nd_or_3rd_century_AD%2C_from_Seleucia_Pieria%2C_Hatay_Archaeology_Museum%2C_Antakya%2C_Turkey_%2836185355415%29.jpg", // 2026-12-10 yenilendi: Mosaic floor panel depicting a Maenad dancing with an old Satyr, 2nd o
  igdir: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/I%C4%9Fd%C4%B1r_ve_A%C4%9Fr%C4%B1_Da%C4%9F%C4%B1.jpg/960px-I%C4%9Fd%C4%B1r_ve_A%C4%9Fr%C4%B1_Da%C4%9F%C4%B1.jpg",
  isparta: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/DaglardanIsparta.jpg/960px-DaglardanIsparta.jpg",
  istanbul: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Bosphorus_Bridge_%28235499411%29.jpeg/960px-Bosphorus_Bridge_%28235499411%29.jpeg",
  izmir: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/%C4%B0zmir_Clock_Tower%2C_December_2018.jpg/960px-%C4%B0zmir_Clock_Tower%2C_December_2018.jpg",
  kahramanmaras: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Kahramanmara%C5%9F_city_center.jpg/960px-Kahramanmara%C5%9F_city_center.jpg",
  kapadokya: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Cappadociasunrise.jpg/960px-Cappadociasunrise.jpg",
  nevsehir: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Cappadociasunrise.jpg/960px-Cappadociasunrise.jpg",
  karaman: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Karaman_4862.jpg/1280px-Karaman_4862.jpg", // 2026-12-10 yenilendi: Karaman 4862.jpg
  kars: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Kars_Citadel_002.jpg/1280px-Kars_Citadel_002.jpg", // 2026-12-10 yenilendi: Kars Citadel 002.jpg
  kas: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/KA%C5%9E-Turkey_-_panoramio.jpg/1280px-KA%C5%9E-Turkey_-_panoramio.jpg", // 2026-12-10 yenilendi: KAŞ-Turkey - panoramio.jpg
  kastamonu: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Kaleden_Cumhuriyet_Meydan%C4%B1_ve_%C3%87evresi.JPG/960px-Kaleden_Cumhuriyet_Meydan%C4%B1_ve_%C3%87evresi.JPG",
  kayseri: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Wild_horses1.jpg/960px-Wild_horses1.jpg",
  kilis: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Kilis_city_center.jpg/960px-Kilis_city_center.jpg",
  kirikkale: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/K%C4%B1r%C4%B1kkale_Merkez_Nur_Camii.jpg/1280px-K%C4%B1r%C4%B1kkale_Merkez_Nur_Camii.jpg", // 2026-12-10 yenilendi: Kırıkkale Merkez Nur Camii.jpg
  kirklareli: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/K%C4%B1rklareli_5195.jpg/960px-K%C4%B1rklareli_5195.jpg",
  kirsehir: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/%C3%96zba%C4%9F-K%C4%B1r%C5%9Fehir_Merkez-K%C4%B1r%C5%9Fehir%2C_Turkey_-_panoramio.jpg/1280px-%C3%96zba%C4%9F-K%C4%B1r%C5%9Fehir_Merkez-K%C4%B1r%C5%9Fehir%2C_Turkey_-_panoramio.jpg", // 2026-12-10 yenilendi: Özbağ-Kırşehir Merkez-Kırşehir, Turkey - panoramio.jpg
  kocaeli: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Eskihisarkale3k.jpg",
  konya: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Konya_21_%28cropped%29.JPG/960px-Konya_21_%28cropped%29.JPG",
  kutahya: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/K%C3%BCtahya_hisar-%C3%BC%C3%A7ler_tepesinden.jpg/1280px-K%C3%BCtahya_hisar-%C3%BC%C3%A7ler_tepesinden.jpg", // 2026-12-10 yenilendi: Kütahya hisar-üçler tepesinden.jpg
  malatya: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Turgut_%C3%96zal_Tabiat_Park%C4%B1_G%C3%B6l.jpg/960px-Turgut_%C3%96zal_Tabiat_Park%C4%B1_G%C3%B6l.jpg",
  manisa: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Manisa_Muradiye_Camii_Muradiye_Camii_side_to_southwest_6124.jpg/960px-Manisa_Muradiye_Camii_Muradiye_Camii_side_to_southwest_6124.jpg",
  mardin: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Mardin%2C_Mardin_Merkez-Mardin%2C_Turkey_-_panoramio_%281%29.jpg/960px-Mardin%2C_Mardin_Merkez-Mardin%2C_Turkey_-_panoramio_%281%29.jpg",
  mersin: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mersin_Halkevi.jpg/960px-Mersin_Halkevi.jpg",
  mus: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Mush_1213.jpg/960px-Mush_1213.jpg",
  nigde: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Nigde_Kale_1228.jpg/960px-Nigde_Kale_1228.jpg",
  ordu: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Ordu%2C_Turkey.JPG/960px-Ordu%2C_Turkey.JPG",
  osmaniye: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Osmaniyenin_genel_g%C3%B6r%C3%BCnt%C3%BCs%C3%BC.jpg/960px-Osmaniyenin_genel_g%C3%B6r%C3%BCnt%C3%BCs%C3%BC.jpg",
  rize: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Rize%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/960px-Rize%27den_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg",
  safranbolu: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Safranbolu_traditional_houses.jpg/960px-Safranbolu_traditional_houses.jpg",
  sakarya: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Hisar_Tepesi%2C_Tarakl%C4%B1.jpg/960px-Hisar_Tepesi%2C_Tarakl%C4%B1.jpg",
  samsun: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Samsun_Sahil_Yolu_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.JPG/1280px-Samsun_Sahil_Yolu_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.JPG", // 2026-12-10 yenilendi: Samsun Sahil Yolu görünümü.JPG
  sanliurfa: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Balikli_G%C3%B6l_03.jpg/960px-Balikli_G%C3%B6l_03.jpg",
  siirt: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Siirt_Market_area_8466.jpg/1280px-Siirt_Market_area_8466.jpg", // 2026-12-10 yenilendi: Siirt Market area 8466.jpg
  sinop: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Sinop-Castle.jpg/960px-Sinop-Castle.jpg",
  sirnak: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/%C5%9E%C4%B1rnak_%C5%9Fehir_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg/960px-%C5%9E%C4%B1rnak_%C5%9Fehir_g%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg",
  sivas: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Sivas_Cumhuriyet_Meydan%C4%B1_in_2011_8145.jpg/960px-Sivas_Cumhuriyet_Meydan%C4%B1_in_2011_8145.jpg",
  tekirdag: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Tekirda%C4%9F_M%C3%BCzesi.JPG/1280px-Tekirda%C4%9F_M%C3%BCzesi.JPG", // 2026-12-10 yenilendi: Tekirdağ Müzesi.JPG
  tokat: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tokat_%C5%9Fehir_panoramas%C4%B1_2012.JPG/960px-Tokat_%C5%9Fehir_panoramas%C4%B1_2012.JPG",
  trabzon: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Trabzon_Kalesi.jpeg/960px-Trabzon_Kalesi.jpeg",
  tunceli: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/D%C3%AArsim.jpg/960px-D%C3%AArsim.jpg",
  usak: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Antikle_Kirche_von_Sebaste%2C_bei_Selcikler_%28Usak%29.JPG/1280px-Antikle_Kirche_von_Sebaste%2C_bei_Selcikler_%28Usak%29.JPG", // 2026-12-10 yenilendi: Antikle Kirche von Sebaste, bei Selcikler (Usak).JPG
  van: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Ho%C5%9Fap_Kalesi_%28Van%2C_T%C3%BCrkiye%29.JPG/960px-Ho%C5%9Fap_Kalesi_%28Van%2C_T%C3%BCrkiye%29.JPG",
  yalova: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Yalova_Seaside.JPG/1280px-Yalova_Seaside.JPG", // 2026-12-10 yenilendi: Yalova Seaside.JPG
  yozgat: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Ormanc%C4%B1lar%C4%B1n_Emekleri_Burada_-_panoramio.jpg/960px-Ormanc%C4%B1lar%C4%B1n_Emekleri_Burada_-_panoramio.jpg",
  zonguldak: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Zonguldak_51.jpg/960px-Zonguldak_51.jpg",
};

// Kapak görselleri kendi alan adımızdan (2026-12-08). Kaynak URL'ler yukarıda
// (atıf ve yeniden üretim için); scripts/fetch-city-images.ts bunları bir kez
// indirip public/img/kapak/<ad>-480/-720/-960.webp üretir, eşlemeyi
// localCoverImages.json'a yazar. Eşlemede olmayan (henüz indirilmemiş) görsel
// Wikimedia'dan yüklenmeye devam eder.
const LOCAL: Record<string, string> = localCoverImages;

function localize(url: string): string {
  const base = LOCAL[url];
  return base ? `${base}-960.webp` : url;
}

function localizeMap(m: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, localize(v)]));
}

export const REGION_IMAGES: Record<string, string> = localizeMap(REGION_IMAGE_SOURCES);
export const CITY_IMAGES: Record<string, string> = localizeMap(CITY_IMAGE_SOURCES);

// srcset: yerel kapaklar 480/720/960 WebP; Wikimedia küçük resimleri (2026-11-18)
// 500px + asıl genişlik. İkisi de değilse undefined.
export function coverSrcSet(url: string): string | undefined {
  const local = url.match(/^(\/img\/kapak\/[a-z0-9-]+)-960\.webp$/);
  if (local) return [480, 720, 960].map((w) => `${local[1]}-${w}.webp ${w}w`).join(", ");
  const m = url.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/.+\/)(\d+)px-([^/]+)$/);
  if (!m) return undefined;
  const [, base, width, file] = m;
  const widths = [...new Set([500, Number(width)])].sort((a, b) => a - b);
  return widths.map((w) => `${base}${w}px-${file} ${w}w`).join(", ");
}

// Meta etiketleri ve JSON-LD mutlak URL ister.
export function absoluteImageUrl(url: string): string {
  return url.startsWith("/") ? `${SITE_URL}${url}` : url;
}

export function getCityImage(slug: string, regionSlug?: string): string {
  const s = (slug || "").toLowerCase();
  return CITY_IMAGES[s] || REGION_IMAGES[regionSlug || ""] || REGION_IMAGES.marmara;
}
