import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Currency } from "@/types";
import { cn } from "@/utils/cn";
import { useLanguage } from "@/context/LanguageContext";

interface PricingSectionProps {
  currency: Currency;
  onOpenQuote: () => void;
}

export default function PricingSection({ currency, onOpenQuote }: PricingSectionProps) {
  const { language, t } = useLanguage();

  const plans = language === "mk" ? [
    {
      name: "Поединечна Зона Блиц",
      priceMkd: "18,500 ден",
      priceEur: "€300",
      period: "по дневен настан",
      desc: "Насочено покривање за поединечни промоции кај Скопје Сити Мол, Ист Гејт или Арена Тоше Проески.",
      features: [
        "1 Мобилен LED Камион",
        "Таргетирана 6-часовна Шпиц Смена",
        "Маршрута околу Скопје Сити Мол / Популарни зони",
        "Full-HD Видео Репродукција",
        "GPS Извештај во Реално Време",
        "Стандардно Озвучување",
      ],
      highlighted: false,
      cta: "Закажи Блиц Кампања",
    },
    {
      name: "Скопска Сити Доминација",
      priceMkd: "49,000 ден",
      priceEur: "€800",
      period: "3-дневна кампања",
      desc: "Покривање со повеќе камиони кај Скопје Сити Мол, Плоштад Македонија и Ист Гејт Мол.",
      features: [
        "2 Мобилни LED Камиони",
        "3 Дена Целодневна Покриеност (10ч/ден)",
        "Мрежа околу Скопје Сити Мол и Булеварите",
        "P3 Ultra HD Екран",
        "Пристап до GPS контролна табла во живо",
        "Вклучено надворешно озвучување",
        "HD Фото и Видео Извештај",
        "Личен менаџер на кампањата",
      ],
      highlighted: true,
      cta: "Започни Сити Доминација",
    },
    {
      name: "Национална Корпоративна Флота",
      priceMkd: "По Понуда",
      priceEur: "По Понуда",
      period: "повеќенеделна кампања",
      desc: "Сеопфатна национална кампања низ Скопје, Охрид, Битола и главните автопатишта.",
      features: [
        "3+ Прилагодени LED Камиони",
        "Повеќенеделна / Месечна Покриеност",
        "3D Анаморфна Видео Продукција",
        "Прилагодени градски рути",
        "24/7 GPS & Аналитика",
        "Концертно Озвучување",
        "100% Обезбедување Дозволи",
        "Приоритетна поддршка 24/7",
      ],
      highlighted: false,
      cta: "Контактирајте го тимот",
    },
  ] : [
    {
      name: "Single Hotspot Blitz",
      priceMkd: "18,500 den",
      priceEur: "€300",
      period: "per single-day event",
      desc: "Targeted coverage for single promotions at Skopje City Mall, East Gate, or Toše Proeski Arena.",
      features: [
        "1 Mobile LED Truck",
        "Targeted 6-Hour Peak Shift",
        "Skopje City Mall / Hotspot Route",
        "Full-HD Video Playback",
        "Real-Time GPS Proof of Run",
        "Standard Audio Playback",
      ],
      highlighted: false,
      cta: "Book Hotspot Blitz",
    },
    {
      name: "Skopje City Dominance",
      priceMkd: "49,000 den",
      priceEur: "€800",
      period: "3-day campaign",
      desc: "Multi-truck fleet coverage targeting Skopje City Mall, Macedonia Square, and East Gate Mall.",
      features: [
        "2 Mobile LED Trucks",
        "3 Days All-Day Coverage (10h/day)",
        "Skopje City Mall & Boulevard Network",
        "P3 Ultra HD Screen Display",
        "Live Client GPS Dashboard Access",
        "Sound Broadcast Included",
        "Time-Stamped Photo/Video Logs",
        "Dedicated Campaign Manager",
      ],
      highlighted: true,
      cta: "Start City Dominance",
    },
    {
      name: "National Enterprise Fleet",
      priceMkd: "Custom Quote",
      priceEur: "Custom Quote",
      period: "multi-week campaign",
      desc: "Comprehensive nationwide presence covering Skopje, Ohrid, Bitola, and major highways.",
      features: [
        "3+ Custom Deployed LED Trucks",
        "Multi-Week / Monthly Coverage",
        "3D Anamorphic Video Production",
        "Custom City Route Schedules",
        "24/7 GPS & Heatmap Analytics",
        "Line-Array Concert Sound Stage",
        "100% Municipal Permit Handling",
        "Priority 24/7 Account Support",
      ],
      highlighted: false,
      cta: "Contact Enterprise Team",
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-pill">{t("pricing.badge", "Transparent Pricing")}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold">
            {t("pricing.title", "Campaign Package Rates")}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {t("pricing.subtitle", "Transparent pricing with no hidden fees. All packages include fuel, professional driver, municipal permits, and GPS proof of run.")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 items-stretch">
          {plans.map((plan, idx) => {
            const displayPrice = currency === "MKD" ? plan.priceMkd : plan.priceEur;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={cn(
                  "glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative border transition-all duration-300 shadow-xl",
                  plan.highlighted
                    ? "border-2 border-indigo-500 shadow-2xl bg-indigo-950/20 [.light_&]:bg-indigo-50/80 [.light_&]:border-indigo-600 lg:scale-105 scale-100"
                    : "border-[var(--border-medium)] hover:border-indigo-500/40"
                )}
              >
                {plan.highlighted && (
                  <span className="badge-accent absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-lg inline-flex items-center gap-1.5">
                    <Sparkles className="h-3 w-3" />
                    <span>{language === "mk" ? "Најпопуларно во Скопје" : "Most Popular in Skopje"}</span>
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-[var(--text-primary)]">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className={cn(
                      "text-3xl sm:text-4xl font-black text-[var(--text-primary)]",
                      plan.highlighted && "text-glow"
                    )}>
                      {displayPrice}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-tertiary)]">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed body-text">
                    {plan.desc}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[var(--border-subtle)] space-y-3">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {language === "mk" ? "Пакетот Вклучува" : "Package Includes"}
                    </div>
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)]">
                        <Check className="h-4 w-4 text-emerald-400 font-bold shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenQuote}
                  className={cn(
                    "mt-8 w-full rounded-2xl py-3.5 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer focus-ring",
                    plan.highlighted
                      ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/30"
                      : "glass text-[var(--text-primary)] hover:bg-[var(--glass-hover)]"
                  )}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
