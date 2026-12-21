"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { withLocative } from "@/lib/turkish";
import JsonLd from "@/components/JsonLd";
import { ui } from "@/lib/i18n";

export interface FAQAirportInfo {
  name: string;
  iata: string;
  distanceKm: number;
  durationText: string;
}

export interface FAQDistanceInfo {
  otherCityName: string;
  distanceKm: number;
  durationText: string;
}

interface FAQSectionProps {
  name: string;
  dativeName?: string;
  whenToGo?: string;
  howToGetThere?: string;
  budget?: string;
  whatToEat?: string;
  bestDuration?: string;
  topAttractionNames?: string[];
  accommodationTypeLabels?: string[];
  airports?: FAQAirportInfo[];
  majorDistances?: FAQDistanceInfo[];
  locale?: string;
  // Sayfada ayrıca görünür olan soru-cevaplar (ör. "En Çok Sorulanlar"); aynı
  // FAQPage şemasına eklenir (sayfada tek FAQPage olsun diye, yinelenenler ayıklanır).
  extraFaqs?: { q: string; a: string }[];
}

function localizedQuestion(
  locale: string,
  key: "bestTime" | "duration" | "transit" | "budget" | "distances" | "food" | "attractions" | "stay",
  name: string,
  dativeName: string,
  firstHub?: string
): string {
  switch (locale) {
    case "tr":
      switch (key) {
        case "bestTime":
          return `${dativeName} gitmek için en iyi zaman nedir?`;
        case "duration":
          return `${name} gezisi için kaç gün gerekir?`;
        case "transit":
          return `${dativeName} nasıl gidilir ve havalimanı var mı?`;
        case "budget":
          return `${name} bütçe olarak pahalı mı?`;
        case "distances":
          return firstHub
            ? `${firstHub} ile ${name} arası kaç km ve araçla kaç saat sürer?`
            : `Büyük şehirlerden ${dativeName} karayoluyla kaç km ve kaç saat sürer?`;
        case "food":
          return `${name} seyahatinde tadılması gereken yöresel lezzetler nelerdir?`;
        case "attractions":
          return `${withLocative(name)} mutlaka görülmesi gereken yerler nerelerdir?`;
        case "stay":
          return `${withLocative(name)} hangi konaklama seçenekleri bulunur?`;
      }
    case "de":
      switch (key) {
        case "bestTime":
          return `Wann ist die beste Reisezeit für ${name}?`;
        case "duration":
          return `Wie viele Tage sollte man für ${name} einplanen?`;
        case "transit":
          return `Wie kommt man nach ${name} und gibt es einen Flughafen?`;
        case "budget":
          return `Wie hoch ist das Reisebudget für ${name}?`;
        case "distances":
          return firstHub
            ? `Wie weit ist ${name} von ${firstHub} entfernt und wie lange dauert die Fahrt?`
            : `Wie weit ist ${name} von großen Städten entfernt?`;
        case "food":
          return `Welche lokalen Spezialitäten sollte man in ${name} probieren?`;
        case "attractions":
          return `Welche Sehenswürdigkeiten sollte man in ${name} nicht verpassen?`;
        case "stay":
          return `Welche Unterkunftsarten gibt es in ${name}?`;
      }
    case "ru":
      switch (key) {
        case "bestTime":
          return `Когда лучше всего ехать в ${name}?`;
        case "duration":
          return `Сколько дней нужно для поездки в ${name}?`;
        case "transit":
          return `Как добраться до ${name} и есть ли там аэропорт?`;
        case "budget":
          return `Дорого ли отдыхать в ${name}?`;
        case "distances":
          return firstHub
            ? `Сколько километров и часов на машине от ${firstHub} до ${name}?`
            : `Сколько ехать до ${name} из крупных городов?`;
        case "food":
          return `Какие местные блюда стоит попробовать в ${name}?`;
        case "attractions":
          return `Какие главные достопримечательности стоит посетить в ${name}?`;
        case "stay":
          return `Какие варианты проживания доступны в ${name}?`;
      }
    case "ar":
      switch (key) {
        case "bestTime":
          return `ما هو أفضل وقت لزيارة ${name}؟`;
        case "duration":
          return `كم يوماً تحتاج لزيارة ${name}؟`;
        case "transit":
          return `كيف تصل إلى ${name} وهل يوجد مطار قريب؟`;
        case "budget":
          return `كيف هي تكلفة السفر والميزانية في ${name}؟`;
        case "distances":
          return firstHub
            ? `كم المسافة ومدة القيادة بالسيارة بين ${firstHub} و${name}؟`
            : `ما هي المسافة بالسيارة إلى ${name} من المدن الكبرى؟`;
        case "food":
          return `ما هي أشهر الأكلات الشعبية في ${name}؟`;
        case "attractions":
          return `ما هي أهم الأماكن السياحية التي يجب زيارتها في ${name}؟`;
        case "stay":
          return `ما هي خيارات الإقامة المتوفرة في ${name}؟`;
      }
    default:
      switch (key) {
        case "bestTime":
          return `What is the best time to visit ${name}?`;
        case "duration":
          return `How many days do you need in ${name}?`;
        case "transit":
          return `How do you get to ${name} and is there an airport?`;
        case "budget":
          return `Is ${name} expensive to visit?`;
        case "distances":
          return firstHub
            ? `How far is ${name} from ${firstHub} by car?`
            : `How far is ${name} from major cities in Turkey?`;
        case "food":
          return `What local dishes should you try in ${name}?`;
        case "attractions":
          return `What are the top must-visit attractions in ${name}?`;
        case "stay":
          return `What accommodation options are available in ${name}?`;
      }
  }
}

export default function FAQSection({
  name,
  dativeName,
  whenToGo,
  howToGetThere,
  budget,
  whatToEat,
  bestDuration,
  topAttractionNames = [],
  accommodationTypeLabels = [],
  airports = [],
  majorDistances = [],
  locale = "tr",
  extraFaqs = [],
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const resolvedDative = dativeName?.trim() || `${name}'a`;

  const faqs: { q: string; a: string }[] = [];

  if (whenToGo?.trim()) {
    faqs.push({
      q: localizedQuestion(locale, "bestTime", name, resolvedDative),
      a: whenToGo.trim(),
    });
  }

  if (bestDuration?.trim()) {
    faqs.push({
      q: localizedQuestion(locale, "duration", name, resolvedDative),
      a: bestDuration.trim(),
    });
  }

  if (howToGetThere?.trim() || airports.length > 0) {
    const primaryAirport = airports[0];
    let airportSentence = "";
    if (primaryAirport) {
      const kmText = Math.round(primaryAirport.distanceKm);
      if (locale === "tr") {
        airportSentence = ` En yakın havalimanı ${primaryAirport.name} (${primaryAirport.iata}) olup şehir merkezine yaklaşık ${kmText} km (${primaryAirport.durationText}) mesafededir.`;
      } else if (locale === "de") {
        airportSentence = ` Der nächstgelegene Flughafen ist ${primaryAirport.name} (${primaryAirport.iata}), etwa ${kmText} km (${primaryAirport.durationText}) vom Zentrum entfernt.`;
      } else if (locale === "ru") {
        airportSentence = ` Ближайший аэропорт — ${primaryAirport.name} (${primaryAirport.iata}), примерно в ${kmText} км (${primaryAirport.durationText}) от центра.`;
      } else if (locale === "ar") {
        airportSentence = ` أقرب مطار هو ${primaryAirport.name} (${primaryAirport.iata}) ويبعد حوالي ${kmText} كم (${primaryAirport.durationText}) عن المركز.`;
      } else {
        airportSentence = ` The nearest airport is ${primaryAirport.name} (${primaryAirport.iata}), about ${kmText} km (${primaryAirport.durationText}) from the center.`;
      }
    }
    const baseTransit = howToGetThere?.trim() ?? "";
    const answer = baseTransit && primaryAirport && !baseTransit.includes(primaryAirport.iata)
      ? `${baseTransit}${airportSentence}`
      : baseTransit || airportSentence.trim();
    if (answer) {
      faqs.push({
        q: localizedQuestion(locale, "transit", name, resolvedDative),
        a: answer,
      });
    }
  }

  if (budget?.trim()) {
    faqs.push({
      q: localizedQuestion(locale, "budget", name, resolvedDative),
      a: budget.trim(),
    });
  }

  if (majorDistances.length > 0) {
    const topHubs = majorDistances.slice(0, 3);
    const firstHub = topHubs[0].otherCityName;
    const parts = topHubs.map((d) => {
      const km = Math.round(d.distanceKm);
      if (locale === "tr") return `${d.otherCityName}–${name} arası ~${km} km (${d.durationText})`;
      if (locale === "de") return `${d.otherCityName}–${name}: ca. ${km} km (${d.durationText})`;
      if (locale === "ru") return `${d.otherCityName}–${name}: около ${km} км (${d.durationText})`;
      if (locale === "ar") return `${d.otherCityName}–${name}: حوالي ${km} كم (${d.durationText})`;
      return `${d.otherCityName}–${name}: ~${km} km (${d.durationText})`;
    });
    const distanceAnswer =
      locale === "tr"
        ? `Karayoluyla trafiksiz ortalama mesafe ve sürüş süreleri: ${parts.join("; ")}.`
        : locale === "de"
        ? `Durchschnittliche Straßenentfernungen und Fahrzeiten ohne Verkehr: ${parts.join("; ")}.`
        : locale === "ru"
        ? `Средние расстояния и время в пути на автомобиле без пробок: ${parts.join("; ")}.`
        : locale === "ar"
        ? `متوسط المسافات وأوقات القيادة بالسيارة بدون ازدحام: ${parts.join("؛ ")}.`
        : `Approximate road distances and drive times without traffic: ${parts.join("; ")}.`;
    faqs.push({
      q: localizedQuestion(locale, "distances", name, resolvedDative, firstHub),
      a: distanceAnswer,
    });
  }

  if (whatToEat?.trim()) {
    faqs.push({
      q: localizedQuestion(locale, "food", name, resolvedDative),
      a: whatToEat.trim(),
    });
  }

  if (topAttractionNames.length > 0) {
    const list = topAttractionNames.join(", ");
    const answer =
      locale === "tr"
        ? `${withLocative(name)} öne çıkan gezilecek yerler arasında ${list} yer almaktadır.`
        : locale === "de"
        ? `Zu den wichtigsten Sehenswürdigkeiten in ${name} zählen ${list}.`
        : locale === "ru"
        ? `Среди главных достопримечательностей ${name}: ${list}.`
        : locale === "ar"
        ? `من أبرز المعالم السياحية في ${name}: ${list}.`
        : `Top spots to visit in ${name} include ${list}.`;
    faqs.push({
      q: localizedQuestion(locale, "attractions", name, resolvedDative),
      a: answer,
    });
  }

  if (accommodationTypeLabels.length > 0) {
    const list = accommodationTypeLabels.join(", ");
    const answer =
      locale === "tr"
        ? `${withLocative(name)} ${list} kategorilerinde konaklama seçenekleri bulunmaktadır.`
        : locale === "de"
        ? `In ${name} stehen Unterkünfte in folgenden Kategorien zur Auswahl: ${list}.`
        : locale === "ru"
        ? `В ${name} доступны следующие варианты размещения: ${list}.`
        : locale === "ar"
        ? `تتوفر في ${name} خيارات إقامة متنوعة تشمل: ${list}.`
        : `${name} offers accommodation in the following categories: ${list}.`;
    faqs.push({
      q: localizedQuestion(locale, "stay", name, resolvedDative),
      a: answer,
    });
  }

  if (faqs.length === 0) return null;

  // extraFaqs (ör. CityPopularQuestions) ile aynı cevabı veya soruyu tekrarlayan
  // girdileri JSON-LD'den ayıkla; sayfada görünen tüm tekil SSS'ler tek FAQPage şemasında toplanır.
  const norm = (s: string) => s.trim().toLocaleLowerCase("tr-TR");
  const seenQ = new Set(faqs.map((f) => norm(f.q)));
  const seenA = new Set(faqs.map((f) => norm(f.a)));
  const mergedForSchema = [...faqs];
  for (const extra of extraFaqs) {
    if (!extra.q?.trim() || !extra.a?.trim()) continue;
    const nq = norm(extra.q);
    const na = norm(extra.a);
    if (seenQ.has(nq) || seenA.has(na)) continue;
    seenQ.add(nq);
    seenA.add(na);
    mergedForSchema.push({ q: extra.q.trim(), a: extra.a.trim() });
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": mergedForSchema.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };

  return (
    <section className="mt-16 rounded-2xl border border-ink/8 bg-paper p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
      <JsonLd data={faqSchema} />
      <h2 className="font-display text-2xl italic text-ink mb-6">
        {ui(locale, "faqAlt")}
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.q} className="border-b border-ink/5 pb-4 last:border-b-0 last:pb-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left rtl:text-right font-bold text-ink hover:text-kiremit transition-colors cursor-pointer text-sm sm:text-base"
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp size={18} className="shrink-0" /> : <ChevronDown size={18} className="shrink-0" />}
              </button>
              <p
                className={`text-sm text-ink/70 leading-relaxed font-semibold overflow-hidden transition-all duration-300 ${
                  isOpen ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {faq.a}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
