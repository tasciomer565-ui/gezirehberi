// İstanbul üniversiteleri: öğrenci tur sayfası tablosu ve okul afişleri için
// (2026-12-02). İlçe = ana yerleşkenin bulunduğu ilçe. Okul logosu
// kullanılmaz (marka hakkı); yalnızca ad.
//
// ref: okul paylaşım kodu. Tur bağlantısına ?ref=<ref> eklenir, WhatsApp
// mesajının sonuna okul adı parantez içinde eklenir; hangi okuldan kayıt geldiği görünür.
// departure: ana yerleşkenin ilçesine göre en yakın tur kalkış noktası (öneri;
// Uludağ Festivali 2026 kalkış listesi).

export interface University {
  ref: string;
  name: string;
  campus: string; // ana yerleşke
  district: string;
  type: "devlet" | "vakıf";
  departure?: string; // en yakın tur kalkış noktası (organizatörden gelince)
}

export const istanbulUniversities: University[] = [
  // Devlet
  { ref: "iu", name: "İstanbul Üniversitesi", campus: "Beyazıt", district: "Fatih", type: "devlet", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "iuc", name: "İstanbul Üniversitesi-Cerrahpaşa", campus: "Avcılar", district: "Avcılar", type: "devlet", departure: "04:15 Avcılar Metrobüs" },
  { ref: "itu", name: "İstanbul Teknik Üniversitesi", campus: "Ayazağa", district: "Sarıyer", type: "devlet", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "boun", name: "Boğaziçi Üniversitesi", campus: "Bebek", district: "Beşiktaş", type: "devlet", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "ytu", name: "Yıldız Teknik Üniversitesi", campus: "Davutpaşa", district: "Esenler", type: "devlet", departure: "04:30 İncirli, Dilek Pastanesi önü" },
  { ref: "marmara", name: "Marmara Üniversitesi", campus: "Göztepe ve Maltepe", district: "Kadıköy, Maltepe", type: "devlet", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "gsu", name: "Galatasaray Üniversitesi", campus: "Ortaköy", district: "Beşiktaş", type: "devlet", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "msgsu", name: "Mimar Sinan Güzel Sanatlar Üniversitesi", campus: "Fındıklı", district: "Beyoğlu", type: "devlet", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "tau", name: "Türk-Alman Üniversitesi", campus: "Beykoz", district: "Beykoz", type: "devlet", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "sbu", name: "Sağlık Bilimleri Üniversitesi", campus: "Haydarpaşa", district: "Üsküdar", type: "devlet", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "medeniyet", name: "İstanbul Medeniyet Üniversitesi", campus: "Göztepe", district: "Kadıköy", type: "devlet", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  // Vakıf
  { ref: "koc", name: "Koç Üniversitesi", campus: "Rumelifeneri", district: "Sarıyer", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "sabanci", name: "Sabancı Üniversitesi", campus: "Tuzla", district: "Tuzla", type: "vakıf", departure: "06:00 Çayırova McDonald's" },
  { ref: "bilgi", name: "İstanbul Bilgi Üniversitesi", campus: "santralistanbul", district: "Eyüpsultan", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "bau", name: "Bahçeşehir Üniversitesi", campus: "Beşiktaş", district: "Beşiktaş", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "ozu", name: "Özyeğin Üniversitesi", campus: "Çekmeköy", district: "Çekmeköy", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "khas", name: "Kadir Has Üniversitesi", campus: "Cibali", district: "Fatih", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "yeditepe", name: "Yeditepe Üniversitesi", campus: "Kayışdağı", district: "Ataşehir", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "bezmialem", name: "Bezmialem Vakıf Üniversitesi", campus: "Fatih", district: "Fatih", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "aydin", name: "İstanbul Aydın Üniversitesi", campus: "Florya", district: "Küçükçekmece", type: "vakıf", departure: "04:15 Avcılar Metrobüs" },
  { ref: "kultur", name: "İstanbul Kültür Üniversitesi", campus: "Ataköy", district: "Bakırköy", type: "vakıf", departure: "04:30 İncirli, Dilek Pastanesi önü" },
  { ref: "medipol", name: "İstanbul Medipol Üniversitesi", campus: "Kavacık", district: "Beykoz", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "okan", name: "İstanbul Okan Üniversitesi", campus: "Tuzla", district: "Tuzla", type: "vakıf", departure: "06:00 Çayırova McDonald's" },
  { ref: "maltepe", name: "Maltepe Üniversitesi", campus: "Maltepe", district: "Maltepe", type: "vakıf", departure: "05:40 Kartal Köprüsü (Ankara yönü)" },
  { ref: "beykent", name: "Beykent Üniversitesi", campus: "Ayazağa", district: "Sarıyer", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "altinbas", name: "Altınbaş Üniversitesi", campus: "Mahmutbey", district: "Bağcılar", type: "vakıf", departure: "04:30 İncirli, Dilek Pastanesi önü" },
  { ref: "isik", name: "Işık Üniversitesi", campus: "Şile", district: "Şile", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "dogus", name: "Doğuş Üniversitesi", campus: "Dudullu", district: "Ümraniye", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "halic", name: "Haliç Üniversitesi", campus: "Eyüpsultan", district: "Eyüpsultan", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "ticaret", name: "İstanbul Ticaret Üniversitesi", campus: "Sütlüce", district: "Beyoğlu", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "uskudar", name: "Üsküdar Üniversitesi", campus: "Altunizade", district: "Üsküdar", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "acibadem", name: "Acıbadem Üniversitesi", campus: "Kerem Aydınlar", district: "Ataşehir", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "fsm", name: "Fatih Sultan Mehmet Vakıf Üniversitesi", campus: "Fatih", district: "Fatih", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "gelisim", name: "İstanbul Gelişim Üniversitesi", campus: "Avcılar", district: "Avcılar", type: "vakıf", departure: "04:15 Avcılar Metrobüs" },
  { ref: "esenyurt", name: "İstanbul Esenyurt Üniversitesi", campus: "Esenyurt", district: "Esenyurt", type: "vakıf", departure: "04:00 Beylikdüzü, Migros önü" },
  { ref: "arel", name: "İstanbul Arel Üniversitesi", campus: "Tepekent", district: "Büyükçekmece", type: "vakıf", departure: "04:00 Beylikdüzü, Migros önü" },
  { ref: "nisantasi", name: "Nişantaşı Üniversitesi", campus: "Maslak", district: "Sarıyer", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "izu", name: "İstanbul Sabahattin Zaim Üniversitesi", campus: "Halkalı", district: "Küçükçekmece", type: "vakıf", departure: "04:15 Avcılar Metrobüs" },
  { ref: "ihu", name: "İbn Haldun Üniversitesi", campus: "Başakşehir", district: "Başakşehir", type: "vakıf", departure: "04:15 Avcılar Metrobüs" },
  { ref: "biruni", name: "Biruni Üniversitesi", campus: "Topkapı", district: "Zeytinburnu", type: "vakıf", departure: "04:30 İncirli, Dilek Pastanesi önü" },
  { ref: "pirireis", name: "Piri Reis Üniversitesi", campus: "Tuzla", district: "Tuzla", type: "vakıf", departure: "06:00 Çayırova McDonald's" },
  { ref: "mef", name: "MEF Üniversitesi", campus: "Maslak", district: "Sarıyer", type: "vakıf", departure: "04:50 Mecidiyeköy İETT durakları" },
  { ref: "rumeli", name: "İstanbul Rumeli Üniversitesi", campus: "Silivri", district: "Silivri", type: "vakıf", departure: "04:00 Beylikdüzü, Migros önü" },
  { ref: "fenerbahce", name: "Fenerbahçe Üniversitesi", campus: "Ataşehir", district: "Ataşehir", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "beykoz", name: "Beykoz Üniversitesi", campus: "Beykoz", district: "Beykoz", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
  { ref: "29mayis", name: "İstanbul 29 Mayıs Üniversitesi", campus: "Elmalıkent", district: "Ümraniye", type: "vakıf", departure: "05:20 Kadıköy Evlendirme Dairesi" },
];

export function getUniversity(ref: string): University | undefined {
  return istanbulUniversities.find((u) => u.ref === ref);
}
