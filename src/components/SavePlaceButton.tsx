"use client";

import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { isPlaceSaved, toggleSavedPlace, subscribeSavedPlaces, type SaveablePlace } from "@/lib/savedPlaces";
import { useParams } from "next/navigation";
import { ui } from "@/lib/i18n";

interface SavePlaceButtonProps {
  place: SaveablePlace;
  category: string;
  citySlug: string;
  size?: number;
}

export default function SavePlaceButton({
  place,
  category,
  citySlug,
  size = 18,
}: SavePlaceButtonProps) {
  const params = useParams();
  const locale = String(params?.locale || "tr");
  const saved = useSyncExternalStore(subscribeSavedPlaces, () => isPlaceSaved(place.id), () => false);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    toggleSavedPlace(place, category, citySlug);
  };

  return (
    <motion.button
      onClick={handleToggle}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
      className={`flex items-center justify-center rounded-full shadow-md border border-ink/5 p-2 bg-paper/90 backdrop-blur-md transition-all cursor-pointer ${
        saved 
          ? "text-kiremit bg-paper" 
          : "text-ink/65 hover:text-kiremit hover:bg-paper"
      }`}
      aria-label={saved ? ui(locale, "unsavePlace") : ui(locale, "savePlace")}
      aria-pressed={saved}
    >
      <Heart size={size} fill={saved ? "currentColor" : "none"} strokeWidth={saved ? 0 : 2} />
    </motion.button>
  );
}
