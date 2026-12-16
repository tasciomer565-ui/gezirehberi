// Tur sayfalarının ortak uyarı ve yasal not blokları.

export function TourDraftNotice() {
  return (
    <p className="mb-6 rounded-xl border border-kiremit/40 bg-kiremit/10 p-4 text-sm font-semibold text-kiremit">
      Taslak: acente bilgileri (unvan, TÜRSAB no, WhatsApp) eklenmeden yayına alınmaz. Arama motorlarına kapalıdır.
    </p>
  );
}

export function TourOperatorNote({ name, tursabNo, organizer }: { name: string; tursabNo: string; organizer?: string }) {
  return (
    <section className="mt-10 rounded-xl border border-ink/10 bg-paper p-5 text-xs leading-relaxed text-ink/65">
      {organizer && (
        <p className="mb-2">
          <span className="font-bold text-ink/80">Organizasyon: </span>
          {organizer}
        </p>
      )}
      <p>
        <span className="font-bold text-ink/80">Seyahat acentası: </span>
        {name || "[acente unvanı]"}, TÜRSAB belge no: {tursabNo || "[belge no]"}. Belge numarasını tursab.org.tr üzerinden
        doğrulayabilirsiniz.
      </p>
      <p className="mt-2">
        Yol Defterim bir seyahat acentesi değildir ve ödeme almaz. WhatsApp&apos;tan yazdığınızda Yol Defterim kaydınızı alır ve tur
        organizatörüne iletir; ödeme, sözleşme ve fatura organizatör ve acente üzerinden yapılır. Fiyat, kontenjan, iptal ve iade koşulları
        organizatör ve acente tarafından belirlenir ve kayıt sırasında size iletilir. Yol Defterim bu yönlendirmeden komisyon alabilir.
      </p>
    </section>
  );
}
