import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Truck, Calculator, MapPin, Eye, Sparkles, ChevronRight, ShieldCheck, Sun, Radio } from "lucide-react";
import skopjeHeroImg from "@/assets/images/skopje_plostad_square_1785846965820.jpg";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const { language, t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="main-content" className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16">
      {/* Clean, Full-Visibility Real Skopje Background View */}
      <motion.div className="absolute inset-0 z-0 pointer-events-none" style={{ scale: bgScale }}>
        <img
          src={skopjeHeroImg}
          alt="Skopje Macedonia Square Real City View with Mobile LED Truck"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-all duration-700 brightness-[0.92] contrast-[1.05]"
        />
        {/* Soft, minimal top and bottom vignettes strictly to guarantee text legibility without color tinting the city photo */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[var(--surface)] [.light_&]:from-white/95 [.light_&]:via-white/70 [.light_&]:to-[var(--surface)]" />
      </motion.div>

      {/* Floating Subtle Ambient Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, -30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-10 h-[30rem] w-[30rem] rounded-full bg-purple-500/15 blur-3xl"
        />
      </div>

      <motion.div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center" style={{ y: textY, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Eyebrow badge */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex animate-float items-center gap-2 rounded-full border border-indigo-400/40 bg-slate-900/80 [.light_&]:bg-white/90 [.light_&]:border-indigo-200 [.light_&]:text-indigo-950 px-4 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md shadow-2xl cursor-default"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse pulse-glow" />
            <Sparkles className="h-3.5 w-3.5 text-amber-300 [.light_&]:text-amber-500" />
            <span>{t("hero.badge", "Macedonia's #1 Mobile LED Advertising Network")}</span>
          </motion.div>

          <h1 className="mt-6 section-heading text-glow text-3xl sm:text-5xl md:text-7xl font-black leading-[1.1] sm:leading-[1.08] text-white [.light_&]:text-slate-900 tracking-tight drop-shadow-xl [.light_&]:drop-shadow-none">
            {language === "mk" ? (
              <>
                Вашиот Бренд во Движење низ <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-amber-200 to-indigo-100 [.light_&]:from-indigo-600 [.light_&]:via-indigo-500 [.light_&]:to-purple-600">
                  Плоштад и Центарот на Скопје
                </span>
              </>
            ) : (
              <>
                {t("hero.title1", "High-Impact Mobile LED Billboard Truck Advertising in")}{" "}
                <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-amber-200 to-indigo-100 [.light_&]:from-indigo-600 [.light_&]:via-indigo-500 [.light_&]:to-purple-600">
                  {t("hero.skopje", "Skopje")}
                </span>
              </>
            )}
          </h1>

          <p className="mx-auto mt-5 sm:mt-6 max-w-2xl text-sm sm:text-lg leading-relaxed text-slate-100 font-medium drop-shadow-md bg-slate-950/40 backdrop-blur-sm p-3.5 sm:p-4 rounded-2xl border border-white/10 [.light_&]:bg-white/85 [.light_&]:text-slate-900 [.light_&]:border-indigo-200/80 [.light_&]:shadow-xl">
            {t("hero.subtitle", "Reach thousands of daily shoppers and commuters at Skopje City Mall, Macedonia Square, East Gate Mall, and Toše Proeski Arena with high-definition motion video LED trucks.")}
          </p>

          {/* Action CTAs */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenQuote}
              className="animated-border focus-ring inline-flex items-center justify-center gap-3 rounded-2xl bg-indigo-600 px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold text-white hover:bg-indigo-500 active:bg-indigo-700 transition-all duration-200 shadow-2xl shadow-indigo-600/50 glow-ring cursor-pointer min-h-[48px]"
            >
              <Truck className="h-4 w-4" />
              <span>{t("hero.ctaPrimary", "Launch Skopje Campaign")}</span>
              <ChevronRight className="h-4 w-4" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#estimator"
              className="glass glass-hover focus-ring inline-flex items-center justify-center gap-2 rounded-2xl px-6 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-white border border-white/30 bg-slate-900/60 backdrop-blur-md shadow-xl [.light_&]:bg-white/90 [.light_&]:text-slate-900 [.light_&]:border-indigo-200 [.light_&]:shadow-lg min-h-[48px]"
            >
              <Calculator className="h-4 w-4 text-indigo-300 [.light_&]:text-indigo-600" />
              <span>{t("hero.ctaSecondary", "Calculate Campaign Cost")}</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#hotspots"
              className="glass glass-hover focus-ring inline-flex items-center justify-center gap-2 rounded-2xl px-6 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold text-white border border-white/30 bg-slate-900/60 backdrop-blur-md shadow-xl [.light_&]:bg-white/90 [.light_&]:text-slate-900 [.light_&]:border-indigo-200 [.light_&]:shadow-lg min-h-[48px]"
            >
              <MapPin className="h-4 w-4 text-emerald-400 [.light_&]:text-emerald-600" />
              <span>{language === "mk" ? "Локации и Рути" : "Skopje Map & Routes"}</span>
            </motion.a>
          </div>

          {/* Key Metrics Grid */}
          <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-2.5 sm:gap-4 max-w-4xl mx-auto">
            {[
              { value: t("hero.stat1.value", "550,000+"), label: t("hero.stat1.label", "Daily Skopje Impressions"), Icon: Eye },
              { value: t("hero.stat2.value", "98%"), label: t("hero.stat2.label", "Message Recall Rate"), Icon: ShieldCheck },
              { value: "6,500 Nits", label: language === "mk" ? "Дневна Ултра Осветленост" : "Sunlight Brightness", Icon: Sun },
              { value: t("hero.stat3.value", "100%"), label: t("hero.stat3.label", "Live GPS Proof of Run"), Icon: Radio },
            ].map(({ value, label, Icon }) => (
              <motion.div
                key={label}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-900/70 backdrop-blur-md rounded-2xl p-3 sm:p-4 text-center border border-white/15 hover:border-indigo-400/60 transition-colors shadow-2xl [.light_&]:bg-white/90 [.light_&]:border-indigo-100 [.light_&]:shadow-xl"
              >
                <div className="flex items-center justify-center mb-1 text-indigo-300 [.light_&]:text-indigo-600">
                  <Icon className="h-4 sm:h-5 w-4 sm:w-5" />
                </div>
                <div className="text-lg sm:text-2xl font-black text-white [.light_&]:text-slate-900">{value}</div>
                <div className="mt-1 text-[10px] sm:text-[11px] font-semibold text-indigo-200/90 [.light_&]:text-indigo-700 uppercase tracking-wider leading-tight">{label}</div>
              </motion.div>
            ))}
          </div>

          {/* Photo Location Credit Ribbon */}
          <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-[11px] sm:text-xs text-slate-200 bg-slate-900/60 backdrop-blur-md max-w-full sm:w-max mx-auto px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg [.light_&]:bg-white/90 [.light_&]:text-slate-800 [.light_&]:border-indigo-200 text-center">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>{t("hero.hqBadge", "Live View: Skopje Plostad Square HQ & Mobile LED Truck Operations")}</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
