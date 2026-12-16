import { jsonLd } from "@/lib/jsonLd";

type JsonLdValue = Record<string, unknown> | Record<string, unknown>[];

/**
 * Tekrar kullanılabilir, XSS-güvenli Schema.org JSON-LD bileşeni.
 */
export default function JsonLd({ data }: { data: JsonLdValue }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd(data) }}
    />
  );
}
