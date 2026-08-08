import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKOPJE_HOTSPOTS } from "@/data/skopjeData";
import { SkopjeHotspot } from "@/types";
import { cn } from "@/utils/cn";
import { useLanguage } from "@/context/LanguageContext";

interface SkopjeMapExplorerProps {
  onSelectHotspotForQuote?: (hotspotName: string) => void;
}

export default function SkopjeMapExplorer({ onSelectHotspotForQuote }: SkopjeMapExplorerProps) {
  const { language, t } = useLanguage();
  const [selectedHotspot, setSelectedHotspot] = useState<SkopjeHotspot>(SKOPJE_HOTSPOTS[0]); // Skopje City Mall default
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Shopping Mall", "City Center", "Sports & Event", "Cultural", "Highway Transit"];

  const getCategoryLabel = (cat: string) => {
    if (language === "mk") {
      switch (cat) {
        case "All": return "Сите Зони";
        case "Shopping Mall": return "Трговски Центри";
        case "City Center": return "Центар на Градот";
        case "Sports & Event": return "Спорт и Настани";
        case "Cultural": return "Култура и Туризам";
        case "Highway Transit": return "Сообраќајни Кордони";
        default: return cat;
      }
    }
    return cat === "All" ? "All Locations" : cat;
  };

  const filteredHotspots = activeCategory === "All"
    ? SKOPJE_HOTSPOTS
    : SKOPJE_HOTSPOTS.filter(h => h.category === activeCategory);

  return (
    <section id="hotspots" className="relative py-20 lg:py-28 bg-[var(--surface-elevated)] border-y border-[var(--border-subtle)] overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-pill">{t("hotspots.badge", "Interactive Skopje Hotspots")}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)]">
            {t("hotspots.title", "Target Skopje's Highest Foot-Traffic Zones")}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {t("hotspots.subtitle", "Click on prime locations across Skopje to explore daily traffic impressions, peak hours, and recommended LED trucks.")}
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer focus-ring",
                  activeCategory === cat
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                    : "glass text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-hover)]"
                )}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Map & Hotspot Spotlight Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">

          {/* Left Column: Interactive Skopje Hotspot Map Simulator (7 Cols) */}
          <div className="lg:col-span-7 glass rounded-3xl p-5 border border-[var(--border-medium)] relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider">
                  {language === "mk" ? "Скопска Рута во Живо" : "Live Skopje Route Network"}
                </span>
              </div>
              <span className="text-[11px] font-medium text-[var(--text-tertiary)]">
                {language === "mk" ? "Кликнете на пиновите за преглед" : "Click pins to inspect location metrics"}
              </span>
            </div>

            {/* Simulated Interactive Skopje Map Container */}
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 [.light_&]:from-slate-100 [.light_&]:via-indigo-50/50 [.light_&]:to-slate-50 border border-white/10 [.light_&]:border-indigo-100 overflow-hidden shadow-2xl">
              {/* Map grid lines overlay */}
              <div
                className="absolute inset-0 opacity-20 [.light_&]:opacity-40"
                style={{
                  backgroundImage: "radial-gradient(#6366f1 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Vardar River Vector Line */}
              <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                  d="M 10,75 Q 35,60 50,50 T 90,35"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  strokeDasharray="4 2"
                />
                <text x="75" y="32" fill="#38bdf8" fontSize="3" fontWeight="bold" opacity="0.8">
                  {language === "mk" ? "Река Вардар" : "Vardar River"}
                </text>
              </svg>

              {/* Hotspot Pins on Map */}
              {SKOPJE_HOTSPOTS.map((hotspot) => {
                const isSelected = selectedHotspot.id === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setSelectedHotspot(hotspot)}
                    style={{ left: `${hotspot.coordinates.x}%`, top: `${hotspot.coordinates.y}%` }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 cursor-pointer z-20 focus:outline-none",
                      isSelected ? "scale-120 sm:scale-125 z-30" : "hover:scale-110"
                    )}
                    aria-label={`Select ${hotspot.name}`}
                  >
                    {/* Pulsing ring */}
                    <span
                      className={cn(
                        "absolute -inset-2 rounded-full transition-opacity",
                        isSelected
                          ? "bg-indigo-500/40 animate-ping"
                          : "bg-emerald-500/20 opacity-0 group-hover:opacity-100"
                      )}
                    />
                    
                    {/* Pin badge */}
                    <div
                      className={cn(
                        "flex items-center gap-1 sm:gap-1.5 rounded-full px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold shadow-lg border transition-all whitespace-nowrap",
                        isSelected
                          ? "bg-indigo-600 text-white border-white scale-105 shadow-indigo-500/50"
                          : "bg-slate-900/90 text-white/90 border-indigo-500/40 hover:border-indigo-400"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full shrink-0", isSelected ? "bg-amber-300" : "bg-emerald-400")} />
                      <span>{hotspot.name.split(" ")[0]}</span>
                    </div>
                  </button>
                );
              })}

              {/* Active Truck Animated Position simulation */}
              <div className="absolute bottom-4 left-4 z-10 glass rounded-xl px-3 py-2 flex items-center gap-2 border border-white/10">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <polygon points="16 7 23 12 16 17 16 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-white">
                    {language === "mk" ? "Активна Рута на Флот: Скопски Прстен" : "Active Fleet Route: Skopje Loop"}
                  </div>
                  <div className="text-[9px] text-emerald-400 font-semibold">
                    {language === "mk" ? "Сити Мол ➔ Плоштад ➔ Ист Гејт" : "City Mall ➔ Square ➔ East Gate"}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick list selector below map */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {filteredHotspots.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => setSelectedHotspot(spot)}
                  className={cn(
                    "text-left p-2.5 rounded-xl text-xs font-semibold transition-all border cursor-pointer",
                    selectedHotspot.id === spot.id
                      ? "bg-indigo-600/20 border-indigo-500 text-[var(--text-primary)]"
                      : "bg-[var(--glass-bg)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-medium)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <div className="truncate font-bold">{spot.name}</div>
                  <div className="text-[10px] text-[var(--text-tertiary)] font-normal">{spot.dailyImpressions.toLocaleString()} {language === "mk" ? "дневно" : "daily"}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Selected Hotspot Details Spotlight (5 Cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedHotspot.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-3xl p-6 border border-[var(--border-medium)] relative overflow-hidden shadow-xl"
              >
                {/* Location Image Header */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 group">
                  <img
                    src={selectedHotspot.image}
                    alt={selectedHotspot.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 rounded-full bg-indigo-600/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider shadow-md">
                    {getCategoryLabel(selectedHotspot.category)}
                  </span>

                  {/* Hotspot Name Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="text-xl font-bold leading-tight">{selectedHotspot.name}</h3>
                    <p className="text-xs text-white/80 flex items-center gap-1 mt-0.5">
                      <svg className="h-3.5 w-3.5 text-indigo-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2a8 8 0 00-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 00-8-8z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{selectedHotspot.district}</span>
                    </p>
                  </div>
                </div>

                {/* Hotspot Metrics Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="glass p-3 rounded-xl border border-[var(--border-subtle)]">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {t("hotspots.impressions", "Daily Impressions")}
                    </div>
                    <div className="text-xl font-black text-indigo-400 mt-0.5">
                      {selectedHotspot.dailyImpressions.toLocaleString()}
                    </div>
                  </div>

                  <div className="glass p-3 rounded-xl border border-[var(--border-subtle)]">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {t("hotspots.peakHours", "Peak Traffic Hours")}
                    </div>
                    <div className="text-xs font-bold text-[var(--text-primary)] mt-1.5 leading-snug">
                      {selectedHotspot.peakHours}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-4 text-xs leading-relaxed body-text">
                  {selectedHotspot.description}
                </p>

                {/* Popular Events */}
                <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                    {t("hotspots.popularEvents", "Key Events & High Visibility Times")}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedHotspot.popularEvents.map((evt) => (
                      <span key={evt} className="rounded-lg bg-[var(--surface)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                        • {evt}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Truck */}
                <div className="mt-4 pt-3 flex items-center justify-between text-xs">
                  <span className="text-[var(--text-tertiary)] font-medium">
                    {language === "mk" ? "Препорачан Камион:" : "Recommended Truck:"}
                  </span>
                  <span className="font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                    {selectedHotspot.recommendedTrucks[0]}
                  </span>
                </div>

                {/* Action button */}
                <button
                  onClick={() => onSelectHotspotForQuote && onSelectHotspotForQuote(selectedHotspot.name)}
                  className="mt-5 w-full rounded-2xl bg-indigo-600 py-3 text-xs font-bold text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer focus-ring"
                >
                  <span>
                    {language === "mk" ? `Избери ја ${selectedHotspot.name} за Кампања` : `Select ${selectedHotspot.name} for Campaign`}
                  </span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
