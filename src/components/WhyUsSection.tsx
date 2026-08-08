import { motion } from "framer-motion";
import { Eye, Target, Zap, MapPin, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyUsSection() {
  const { language, t } = useLanguage();

  const points = language === "mk" ? [
    {
      num: "01",
      icon: Eye,
      title: "Атрактивност на Ниво на Очи",
      desc: "За разлика од високите статични билборди кои возачите ги преминуваат без внимание, нашите LED камиони возат директно на ниво на очи кај Скопје Сити Мол и Плоштад Македонија.",
    },
    {
      num: "02",
      icon: Target,
      title: "Целно Насочување на Густ Сообраќај",
      desc: "Ја поставуваме вашата реклама директно пред купувачите во шпиц часовите кај Скопје Сити Мол, Ист Гејт Мол и за време на натпреварите во Арена Тоше Проески.",
    },
    {
      num: "03",
      icon: Zap,
      title: "Брза Промена на Содржината во Живо",
      desc: "Променете ги видео рекламите или локацијата во секое време за брза реакција на нови попусти, промоции или временски услови.",
    },
    {
      num: "04",
      icon: MapPin,
      title: "Верификувани GPS Извештаи за Движење",
      desc: "Секој камион пренесува реални GPS координати. По завршување на кампањата добивате верификуван извештај за траекторијата и импресиите.",
    },
  ] : [
    {
      num: "01",
      icon: Eye,
      title: "Eye-Level Street Engagement",
      desc: "Unlike elevated static billboards that driver eyes easily bypass, mobile LED trucks operate right at street level along Skopje City Mall and Macedonia Square — where purchasing decisions happen.",
    },
    {
      num: "02",
      icon: Target,
      title: "Targeted High-Density Traffic",
      desc: "We position your message directly in front of active shoppers during peak hours at Skopje City Mall, East Gate, and major event crowds at Toše Proeski Arena.",
    },
    {
      num: "03",
      icon: Zap,
      title: "Agile Real-Time Campaign Updates",
      desc: "Change your digital advertisement, target location, or video creative instantly mid-campaign to align with flash sales, weather shifts, or breaking news.",
    },
    {
      num: "04",
      icon: MapPin,
      title: "Verified GPS & Impression Reports",
      desc: "Every truck transmits real-time GPS coordinates. You receive verified time-stamped route logs and impression estimates upon campaign completion.",
    },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 relative bg-[var(--surface-elevated)] border-y border-[var(--border-subtle)] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="eyebrow-pill">{t("whyUs.badge", "The Roto Skopje Advantage")}</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)] leading-tight">
              {t("whyUs.title", "Why Mobile LED Outperforms Static Billboards")}
            </h2>
            <p className="text-sm sm:text-base body-text leading-relaxed">
              {t("whyUs.subtitle", "Traditional static billboards are immobile and easy to ignore. Roto Skopje combines high-definition motion video, mobility, and strategic route timing to capture maximum public attention in Skopje.")}
            </p>

            <div className="pt-3">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass rounded-2xl p-5 border border-indigo-500/30 flex items-center gap-4 bg-indigo-500/5 shadow-xl"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 font-bold text-xl">
                  98%
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-amber-400" />
                    <span>{language === "mk" ? "Стапка на Запаметување на Пораката" : "Recall & Recognition Rate"}</span>
                  </div>
                  <div className="text-xs text-[var(--text-tertiary)] mt-0.5">
                    {language === "mk" ? "Споредено со само 22% за статични печатени билборди" : "Compared to 22% for static print billboards"}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {points.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass glass-hover rounded-2xl p-6 border border-[var(--border-subtle)] space-y-3 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-indigo-400 section-heading">
                      {p.num}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {p.title}
                  </h3>
                  <p className="text-xs leading-relaxed body-text">
                    {p.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
