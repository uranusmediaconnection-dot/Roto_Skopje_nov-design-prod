import { useState } from "react";
import { FLEET_TRUCKS } from "@/data/skopjeData";
import { FleetTruck } from "@/types";
import { cn } from "@/utils/cn";
import { useLanguage } from "@/context/LanguageContext";

export default function FleetShowcase() {
  const { language, t } = useLanguage();
  const [selectedTruck, setSelectedTruck] = useState<FleetTruck>(FLEET_TRUCKS[0]);
  const [simulatorMode, setSimulatorMode] = useState<"day" | "night">("night");
  const [simulatedCreative, setSimulatedCreative] = useState<string>("fashion"); // 'fashion' | 'tech' | 'event'

  const sampleAds = language === "mk" ? [
    {
      id: "fashion",
      title: "Попуст во Скопје Сити Мол",
      brand: "Fashion Group Skopje",
      color: "from-purple-600 via-pink-600 to-rose-600",
      headline: "ЦРН ПЕТОК -50% ПОПУСТ",
      subhead: "Во Скопје Сити Мол • Само Денес",
    },
    {
      id: "tech",
      title: "5G Ултра Мрежа",
      brand: "Телеком Македонија",
      color: "from-blue-600 via-indigo-600 to-cyan-500",
      headline: "НАЈБРЗ 5G ВО СКОПЈЕ",
      subhead: "Покриеност низ Скопје и Ист Гејт",
    },
    {
      id: "event",
      title: "Концерт во Арена",
      brand: "Авалон Продукција",
      color: "from-amber-500 via-orange-600 to-red-600",
      headline: "ВО ЖИВО ВО АРЕНА ТОШЕ ПРОЕСКИ",
      subhead: "Билети на Плоштад Македонија",
    },
  ] : [
    {
      id: "fashion",
      title: "Skopje City Mall Sale",
      brand: "Fashion Group Skopje",
      color: "from-purple-600 via-pink-600 to-rose-600",
      headline: "BLACK FRIDAY 50% OFF",
      subhead: "At Skopje City Mall • Today Only",
    },
    {
      id: "tech",
      title: "5G Ultra Network",
      brand: "Telekom Macedonia",
      color: "from-blue-600 via-indigo-600 to-cyan-500",
      headline: "FASTEST 5G IN SKOPJE",
      subhead: "Coverage Across Skopje & East Gate",
    },
    {
      id: "event",
      title: "Arena Live Concert",
      brand: "Avalon Music Festival",
      color: "from-amber-500 via-orange-600 to-red-600",
      headline: "LIVE AT TOŠE PROESKI ARENA",
      subhead: "Tickets Available Now at Macedonia Square",
    },
  ];

  const currentAd = sampleAds.find((a) => a.id === simulatedCreative) || sampleAds[0];

  return (
    <section id="simulator" className="py-20 lg:py-28 relative overflow-hidden bg-[var(--surface-elevated)] border-y border-[var(--border-subtle)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-pill">{t("fleet.badge", "HD LED Truck Fleet & Simulator")}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold">
            {t("fleet.title", "Roto Skopje Fleet & Live Screen Simulator")}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {t("fleet.subtitle", "Simulate your brand advertisement on our ultra-bright P3 LED screens across day and night environments in Skopje.")}
          </p>
        </div>

        {/* Fleet Model Selector Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {FLEET_TRUCKS.map((truck) => (
            <button
              key={truck.id}
              onClick={() => setSelectedTruck(truck)}
              className={cn(
                "px-5 py-3 rounded-2xl text-xs font-bold transition-all border cursor-pointer flex items-center gap-2",
                selectedTruck.id === truck.id
                  ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/25 scale-105"
                  : "glass text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-hover)]"
              )}
            >
              <span>{truck.name}</span>
              <span className={cn("h-2 w-2 rounded-full", truck.status === "Available" ? "bg-emerald-400" : "bg-amber-400")} />
            </button>
          ))}
        </div>

        {/* Simulator Workbench Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-center">

          {/* Left Column: Interactive Screen Simulator Frame (7 Cols) */}
          <div className="lg:col-span-7 glass rounded-3xl p-6 border border-[var(--border-medium)] relative">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                  {language === "mk" ? "Симулатор на Екран во Живо" : "Live Screen Preview Simulator"}
                </span>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-semibold px-2.5 py-0.5 rounded-full border border-indigo-500/30">
                  {selectedTruck.screenSpecs.brightness}
                </span>
              </div>

              {/* Day / Night Environment Toggle */}
              <div className="flex items-center rounded-xl bg-[var(--surface)] p-1 border border-[var(--border-subtle)]">
                <button
                  onClick={() => setSimulatorMode("day")}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1",
                    simulatorMode === "day" ? "bg-amber-500 text-slate-950 font-black" : "text-[var(--text-tertiary)]"
                  )}
                >
                  <span>☀️ {language === "mk" ? "Ден" : "Day"}</span>
                </button>
                <button
                  onClick={() => setSimulatorMode("night")}
                  className={cn(
                    "px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1",
                    simulatorMode === "night" ? "bg-indigo-600 text-white font-black" : "text-[var(--text-tertiary)]"
                  )}
                >
                  <span>🌙 {language === "mk" ? "Ноќ" : "Night"}</span>
                </button>
              </div>
            </div>

            {/* Truck & Background Visual Container */}
            <div
              className={cn(
                "relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 transition-colors duration-700 p-4 flex items-center justify-center",
                simulatorMode === "night"
                  ? "bg-gradient-to-b from-slate-950 via-indigo-950/80 to-slate-900"
                  : "bg-gradient-to-b from-sky-400 via-blue-200 to-slate-200"
              )}
            >
              {/* Background Location Backdrop */}
              <div
                className={cn(
                  "absolute inset-0 bg-cover bg-center transition-opacity duration-700",
                  simulatorMode === "night" ? "opacity-30 mix-blend-luminosity" : "opacity-20"
                )}
                style={{ backgroundImage: `url('${selectedTruck.image}')` }}
              />

              {/* Truck Frame Mockup */}
              <div className="relative z-10 w-full max-w-xl bg-slate-900 rounded-2xl border-4 border-slate-700 p-3 shadow-2xl shadow-black/80">
                {/* Truck Top Header */}
                <div className="flex justify-between items-center mb-2 px-1 text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    ROTO SKOPJE LED SCREEN [ACTIVE]
                  </span>
                  <span>SKOPJE CITY MALL ROUTE</span>
                </div>

                {/* Simulated High-Res LED Screen Box */}
                <div
                  className={cn(
                    "relative aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-tr p-3 sm:p-6 text-white flex flex-col justify-between shadow-inner transition-all duration-500 border border-white/30",
                    currentAd.color
                  )}
                >
                  {/* Digital Screen Grid Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-15"
                    style={{
                      backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                      backgroundSize: "6px 6px",
                    }}
                  />

                  {/* Ad Content */}
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="rounded-md bg-black/40 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase border border-white/20">
                      {currentAd.brand}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                      HD P3 DISPLAY
                    </span>
                  </div>

                  <div className="relative z-10 my-auto text-center">
                    <h4 className="text-xl sm:text-3xl font-black uppercase tracking-tight leading-none drop-shadow-md">
                      {currentAd.headline}
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold mt-2 text-white/90 drop-shadow">
                      {currentAd.subhead}
                    </p>
                  </div>

                  <div className="relative z-10 flex justify-between items-end text-[9px] font-medium opacity-80">
                    <span>GPS LOC: SKOPJE KARPOSH</span>
                    <span>ROTO DISPLAY PRO</span>
                  </div>
                </div>

                {/* Truck Wheels / Chassis Graphic */}
                <div className="flex justify-around mt-2">
                  <div className="h-3 w-10 bg-slate-800 rounded-b-md border-t border-slate-700" />
                  <div className="h-3 w-10 bg-slate-800 rounded-b-md border-t border-slate-700" />
                </div>
              </div>
            </div>

            {/* Creative Picker Controls */}
            <div className="mt-4 flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold text-[var(--text-secondary)]">
                {language === "mk" ? "Изберете пример за реклама:" : "Select Sample Creative:"}
              </span>
              <div className="flex items-center gap-2">
                {sampleAds.map((ad) => (
                  <button
                    key={ad.id}
                    onClick={() => setSimulatedCreative(ad.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer",
                      simulatedCreative === ad.id
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-md"
                        : "glass text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {ad.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Selected Truck Specifications (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="glass rounded-3xl p-6 border border-[var(--border-medium)] space-y-5">
              <div>
                <span className="badge-accent rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  {selectedTruck.model}
                </span>
                <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mt-3">
                  {selectedTruck.name}
                </h3>
              </div>

              {/* Specs Table */}
              <div className="space-y-3 pt-2">
                <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                    {t("fleet.sides", "Screen Sides & Layout")}
                  </div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                    {selectedTruck.screenSpecs.sides}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                    {t("fleet.resolution", "Resolution & Pitch")}
                  </div>
                  <div className="text-xs font-bold text-indigo-400 mt-0.5">
                    {selectedTruck.screenSpecs.resolution}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                    Dimensions & Size
                  </div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                    {selectedTruck.screenSpecs.dimensions}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                    Elevation & Lift
                  </div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                    {selectedTruck.screenSpecs.elevation}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-subtle)]">
                  <div className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                    {t("fleet.audio", "Outdoor Audio Sound")}
                  </div>
                  <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                    {selectedTruck.audioSystem}
                  </div>
                </div>
              </div>

              {/* Ideal Skopje Scenarios */}
              <div className="pt-2">
                <div className="text-[11px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
                  {language === "mk" ? "Најсоодветно за" : "Best Suited For"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTruck.idealFor.map((scenario) => (
                    <span
                      key={scenario}
                      className="rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 px-2.5 py-1 text-[10px] font-bold"
                    >
                      {scenario}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
