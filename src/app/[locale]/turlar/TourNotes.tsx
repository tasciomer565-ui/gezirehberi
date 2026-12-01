// Tur sayfalarının ortak uyarı ve yasal not blokları.

export function TourDraftNotice() {
  return (
    <p className="mb-6 rounded-xl border border-kiremit/40 bg-kiremit/10 p-4 text-sm font-semibold text-kiremit">
      Taslak: acente bilgileri (unvan, TÜRSAB no, WhatsApp) eklenmeden yayına alınmaz. Arama motorlarına kapalıdır.
    </p>
  );
}

export function TourOperatorNote({ name, tursabNo }: { name: string; tursabNo: string }) {
  return (
    <section className="mt-10 rounded-xl border border-ink/10 bg-paper p-5 text-xs leading-relaxed text-ink/65">
      <p>
        <span className="font-bold text-ink/80">Turu düzenleyen: </span>
        {name || "[acente unvanı]"}, TÜRSAB belge no: {tursabNo || "[belge no]"}. Belge numarasını tursab.org.tr üzerinden
        doğrulayabilirsiniz.
      </p>
      <p className="mt-2">
        Yol Defteri bir seyahat acentesi değildir; tur satışı yapmaz ve ödeme almaz. WhatsApp butonu sizi doğrudan acenteye yönlendirir.
        Fiyat, kontenjan, sözleşme, iptal ve iade koşulları acente tarafından belirlenir ve kayıt sırasında size iletilir. Yol Defteri bu
        yönlendirmeden komisyon alabilir.
      </p>
    </section>
  );
}
