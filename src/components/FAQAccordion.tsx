"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

/**
 * Erişilebilir ve SEO uyumlu SSS akordeon bileşeni.
 * Tüm cevap metinleri DOM içinde kalır (Googlebot taramasına açık),
 * kullanıcı etkileşimiyle açılıp kapanır.
 */
export default function FAQAccordion({
  items,
  title = "Sık Sorulan Sorular",
  defaultOpenIndex = 0,
}: {
  items: FAQItem[];
  title?: string;
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  if (items.length === 0) return null;

  return (
    <section className="mt-12 rounded-2xl border border-ink/10 bg-paper p-6 shadow-sm sm:p-8">
      <h2 className="mb-6 font-display text-2xl italic text-ink">{title}</h2>
      <div className="divide-y divide-ink/8">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          return (
            <div key={item.q} className="py-3.5 first:pt-0 last:pb-0">
              <h3 className="m-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-sm font-bold text-ink transition-colors hover:text-kiremit sm:text-base"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp size={18} className="shrink-0 text-kiremit" />
                  ) : (
                    <ChevronDown size={18} className="shrink-0 text-ink/55" />
                  )}
                </button>
              </h3>
              <div
                id={panelId}
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "mt-2.5 max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm leading-relaxed text-ink/75">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
