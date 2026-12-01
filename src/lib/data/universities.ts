// İstanbul üniversiteleri: öğrenci tur sayfası tablosu ve okul afişleri için
// (2026-12-02). İlçe = ana yerleşkenin bulunduğu ilçe. Okul logosu
// kullanılmaz (marka hakkı); yalnızca ad.
//
// ref: okul paylaşım kodu. Tur bağlantısına ?ref=<ref> eklenir, WhatsApp
// mesajındaki kod [YD-ULU-<ref>] olur; hangi okuldan kayıt geldiği görünür.
// Kalkış noktaları belli olunca departure alanı doldurulur.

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
  { ref: "iu", name: "İstanbul Üniversitesi", campus: "Beyazıt", district: "Fatih", type: "devlet" },
  { ref: "iuc", name: "İstanbul Üniversitesi-Cerrahpaşa", campus: "Avcılar", district: "Avcılar", type: "devlet" },
  { ref: "itu", name: "İstanbul Teknik Üniversitesi", campus: "Ayazağa", district: "Sarıyer", type: "devlet" },
  { ref: "boun", name: "Boğaziçi Üniversitesi", campus: "Bebek", district: "Beşiktaş", type: "devlet" },
  { ref: "ytu", name: "Yıldız Teknik Üniversitesi", campus: "Davutpaşa", district: "Esenler", type: "devlet" },
  { ref: "marmara", name: "Marmara Üniversitesi", campus: "Göztepe ve Maltepe", district: "Kadıköy, Maltepe", type: "devlet" },
  { ref: "gsu", name: "Galatasaray Üniversitesi", campus: "Ortaköy", district: "Beşiktaş", type: "devlet" },
  { ref: "msgsu", name: "Mimar Sinan Güzel Sanatlar Üniversitesi", campus: "Fındıklı", district: "Beyoğlu", type: "devlet" },
  { ref: "tau", name: "Türk-Alman Üniversitesi", campus: "Beykoz", district: "Beykoz", type: "devlet" },
  { ref: "sbu", name: "Sağlık Bilimleri Üniversitesi", campus: "Haydarpaşa", district: "Üsküdar", type: "devlet" },
  { ref: "medeniyet", name: "İstanbul Medeniyet Üniversitesi", campus: "Göztepe", district: "Kadıköy", type: "devlet" },
  // Vakıf
  { ref: "koc", name: "Koç Üniversitesi", campus: "Rumelifeneri", district: "Sarıyer", type: "vakıf" },
  { ref: "sabanci", name: "Sabancı Üniversitesi", campus: "Tuzla", district: "Tuzla", type: "vakıf" },
  { ref: "bilgi", name: "İstanbul Bilgi Üniversitesi", campus: "santralistanbul", district: "Eyüpsultan", type: "vakıf" },
  { ref: "bau", name: "Bahçeşehir Üniversitesi", campus: "Beşiktaş", district: "Beşiktaş", type: "vakıf" },
  { ref: "ozu", name: "Özyeğin Üniversitesi", campus: "Çekmeköy", district: "Çekmeköy", type: "vakıf" },
  { ref: "khas", name: "Kadir Has Üniversitesi", campus: "Cibali", district: "Fatih", type: "vakıf" },
  { ref: "yeditepe", name: "Yeditepe Üniversitesi", campus: "Kayışdağı", district: "Ataşehir", type: "vakıf" },
  { ref: "bezmialem", name: "Bezmialem Vakıf Üniversitesi", campus: "Fatih", district: "Fatih", type: "vakıf" },
  { ref: "aydin", name: "İstanbul Aydın Üniversitesi", campus: "Florya", district: "Küçükçekmece", type: "vakıf" },
  { ref: "kultur", name: "İstanbul Kültür Üniversitesi", campus: "Ataköy", district: "Bakırköy", type: "vakıf" },
  { ref: "medipol", name: "İstanbul Medipol Üniversitesi", campus: "Kavacık", district: "Beykoz", type: "vakıf" },
  { ref: "okan", name: "İstanbul Okan Üniversitesi", campus: "Tuzla", district: "Tuzla", type: "vakıf" },
  { ref: "maltepe", name: "Maltepe Üniversitesi", campus: "Maltepe", district: "Maltepe", type: "vakıf" },
  { ref: "beykent", name: "Beykent Üniversitesi", campus: "Ayazağa", district: "Sarıyer", type: "vakıf" },
  { ref: "altinbas", name: "Altınbaş Üniversitesi", campus: "Mahmutbey", district: "Bağcılar", type: "vakıf" },
  { ref: "isik", name: "Işık Üniversitesi", campus: "Şile", district: "Şile", type: "vakıf" },
  { ref: "dogus", name: "Doğuş Üniversitesi", campus: "Dudullu", district: "Ümraniye", type: "vakıf" },
  { ref: "halic", name: "Haliç Üniversitesi", campus: "Eyüpsultan", district: "Eyüpsultan", type: "vakıf" },
  { ref: "ticaret", name: "İstanbul Ticaret Üniversitesi", campus: "Sütlüce", district: "Beyoğlu", type: "vakıf" },
  { ref: "uskudar", name: "Üsküdar Üniversitesi", campus: "Altunizade", district: "Üsküdar", type: "vakıf" },
  { ref: "acibadem", name: "Acıbadem Üniversitesi", campus: "Kerem Aydınlar", district: "Ataşehir", type: "vakıf" },
  { ref: "fsm", name: "Fatih Sultan Mehmet Vakıf Üniversitesi", campus: "Fatih", district: "Fatih", type: "vakıf" },
  { ref: "gelisim", name: "İstanbul Gelişim Üniversitesi", campus: "Avcılar", district: "Avcılar", type: "vakıf" },
  { ref: "esenyurt", name: "İstanbul Esenyurt Üniversitesi", campus: "Esenyurt", district: "Esenyurt", type: "vakıf" },
  { ref: "arel", name: "İstanbul Arel Üniversitesi", campus: "Tepekent", district: "Büyükçekmece", type: "vakıf" },
  { ref: "nisantasi", name: "Nişantaşı Üniversitesi", campus: "Maslak", district: "Sarıyer", type: "vakıf" },
  { ref: "izu", name: "İstanbul Sabahattin Zaim Üniversitesi", campus: "Halkalı", district: "Küçükçekmece", type: "vakıf" },
  { ref: "ihu", name: "İbn Haldun Üniversitesi", campus: "Başakşehir", district: "Başakşehir", type: "vakıf" },
  { ref: "biruni", name: "Biruni Üniversitesi", campus: "Topkapı", district: "Zeytinburnu", type: "vakıf" },
  { ref: "pirireis", name: "Piri Reis Üniversitesi", campus: "Tuzla", district: "Tuzla", type: "vakıf" },
  { ref: "mef", name: "MEF Üniversitesi", campus: "Maslak", district: "Sarıyer", type: "vakıf" },
  { ref: "rumeli", name: "İstanbul Rumeli Üniversitesi", campus: "Silivri", district: "Silivri", type: "vakıf" },
  { ref: "fenerbahce", name: "Fenerbahçe Üniversitesi", campus: "Ataşehir", district: "Ataşehir", type: "vakıf" },
  { ref: "beykoz", name: "Beykoz Üniversitesi", campus: "Beykoz", district: "Beykoz", type: "vakıf" },
  { ref: "29mayis", name: "İstanbul 29 Mayıs Üniversitesi", campus: "Elmalıkent", district: "Ümraniye", type: "vakıf" },
];

export function getUniversity(ref: string): University | undefined {
  return istanbulUniversities.find((u) => u.ref === ref);
}
