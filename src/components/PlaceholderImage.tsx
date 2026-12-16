"use client";

import { useState } from "react";
import {
  BedDouble,
  Binoculars,
  Coffee,
  Compass,
  Fish,
  ImageIcon,
  Landmark,
  Library,
  Mountain,
  UtensilsCrossed,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { CITY_IMAGES, coverSrcSet } from "@/lib/cityImages";

// Görsel doğruluğu (2026-12-03, kullanıcı bildirimi): bu bileşen önceden
// yer kartlarında kategoriye ve bölgeye göre rastgele Unsplash stok
// fotoğrafları gösteriyordu. Fotoğraflar o yerlere ait değildi (İstanbul'da
// "Galata Kulesi" kartında Tac Mahal, "Yerebatan Sarnıcı" kartında Yosemite).
// Artık yalnızca o yerin kendisini gösterdiği doğrulanmış fotoğraf
// (CITY_IMAGES, Wikimedia Commons) kullanılır. Fotoğrafı olmayan yerde
// kategoriyi anlatan sade bir simge gösterilir; başka bir yerin fotoğrafı asla
// gösterilmez. Yeni fotoğraf eklemek için: dosyanın gerçekten o yeri
// gösterdiği kontrol edilir ve cityImages.ts'e yazılır.

export type PlaceKind =
  | "historical"
  | "museum"
  | "nature"
  | "beach"
  | "viewpoint"
  | "activity"
  | "restaurant"
  | "cafe"
  | "seafood"
  | "food"
  | "hotel";

const KIND_ICON: Record<PlaceKind, LucideIcon> = {
  historical: Landmark,
  museum: Library,
  nature: Mountain,
  beach: Waves,
  viewpoint: Binoculars,
  activity: Compass,
  restaurant: UtensilsCrossed,
  cafe: Coffee,
  seafood: Fish,
  food: UtensilsCrossed,
  hotel: BedDouble,
};

const GRADIENT_PAIRS: [string, string][] = [
  ["#8A3A2B", "#B33A25"], // Kırmızı
  ["#2F5F40", "#0F5257"], // Yeşil
  ["#16909C", "#0F5257"], // Mavi
  ["#B7791F", "#E4A335"], // Altın
  ["#8A2B45", "#B33A5E"], // Mor
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

// Tür verilmediyse kayıt kimliğinden tahmin edilir (yalnızca simge için).
function guessKind(seed: string): PlaceKind | undefined {
  const s = seed.toLowerCase();
  if (/restaurant|lokanta|yemek|food|dish|eat/.test(s)) return "restaurant";
  if (/hotel|accommodation|pansiyon|otel|konak/.test(s)) return "hotel";
  return undefined;
}

interface PlaceholderImageProps {
  seed: string;
  label?: string;
  // Görselin erişilebilir/SEO açıklaması. Verilmezse label; ikisi de yoksa boş.
  alt?: string;
  className?: string;
  iconSize?: number;
  aspect?: "square" | "video" | "wide";
  // Fotoğraf yoksa gösterilecek simgenin türü.
  kind?: PlaceKind | string;
  // Yerin kendi doğrulanmış fotoğrafı (Wikimedia Commons; yazar ve lisans gösterilir).
  photo?: { src: string; page: string; author: string; license: string };
  // Eski çağrılarla uyum için kabul edilir; artık fotoğraf seçiminde kullanılmaz.
  regionSlug?: string;
  index?: number;
  sizes?: string;
}

export default function PlaceholderImage({
  seed,
  label,
  alt,
  className = "",
  iconSize = 24,
  aspect = "video",
  kind,
  photo,
  sizes = "(max-width: 768px) 420px, (max-width: 1200px) 50vw, 33vw",
}: PlaceholderImageProps) {
  const [imgError, setImgError] = useState(false);
  const hash = hashString(seed);
  const pair = GRADIENT_PAIRS[hash % GRADIENT_PAIRS.length];

  const aspectClass = aspect === "square" ? "aspect-square" : aspect === "wide" ? "aspect-[21/9]" : "aspect-video";

  // Yalnızca o yerin doğrulanmış fotoğrafı (şehir/ilçe).
  const imgUrl = photo?.src ?? CITY_IMAGES[seed.toLowerCase()] ?? "";
  const showPhoto = Boolean(imgUrl) && !imgError;

  const resolvedKind = (kind && kind in KIND_ICON ? (kind as PlaceKind) : undefined) ?? guessKind(seed);
  const Icon = resolvedKind ? KIND_ICON[resolvedKind] : ImageIcon;
  const bigIcon = Math.max(iconSize, aspect === "square" ? 40 : 44);

  const dimensions =
    aspect === "square"
      ? { width: 600, height: 600 }
      : aspect === "wide"
      ? { width: 840, height: 360 }
      : { width: 640, height: 360 };
  const resolvedAlt = alt?.trim() || (label ? `${label} fotoğrafı` : "Türkiye gezi fotoğrafı");

  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${className}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${pair[0]}, ${pair[1]})` }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)] z-10" />

      {showPhoto && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imgUrl}
          srcSet={coverSrcSet(imgUrl)}
          alt={resolvedAlt}
          width={dimensions.width}
          height={dimensions.height}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {showPhoto && <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent z-10" />}

      {!showPhoto && (
        <div className="absolute inset-0 z-10 flex items-center justify-center" aria-hidden="true">
          {/* Fotoğraf yerine: kategoriyi anlatan sade simge, arkada hafif desen */}
          <Icon
            size={bigIcon * 3.2}
            strokeWidth={1}
            className="absolute -right-6 -bottom-8 text-paper/10 transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="flex items-center justify-center rounded-full bg-paper/15 p-3 ring-1 ring-paper/25 backdrop-blur-[1px]">
            <Icon size={bigIcon} strokeWidth={1.5} className="text-paper/90" />
          </span>
        </div>
      )}

      {showPhoto && photo && (
        <a
          href={photo.page}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={(e) => e.stopPropagation()}
          title={`Fotoğraf: ${photo.author} · ${photo.license} (Wikimedia Commons)`}
          className="absolute bottom-1 right-1.5 z-20 max-w-[70%] truncate rounded bg-ink/45 px-1.5 py-0.5 text-[9px] leading-tight text-paper/85 hover:text-paper"
        >
          © {photo.author} · {photo.license}
        </a>
      )}

      {label && (
        <div className="absolute bottom-0 left-0 right-0 p-3.5 z-20">
          <p className="text-[10px] font-bold uppercase tracking-wider text-paper/90 drop-shadow-md">{label}</p>
        </div>
      )}
    </div>
  );
}
