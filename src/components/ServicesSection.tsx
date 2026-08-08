import { motion } from "framer-motion";
import { Truck, Box, Music, Navigation, Layers, FileText, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesSection() {
  const { language, t } = useLanguage();

  const services = language === "mk" ? [
    {
      icon: Truck,
      title: "Мобилни LED Камиони Билборди",
      desc: "Ултра-светли P3/P4 надворешни LED екрани на мобилни камиони кои кружат околу Скопје Сити Мол, Плоштад Македонија и главните сообраќајници.",
      badge: "Висока Видливост",
    },
    {
      icon: Box,
      title: "3D Анаморфни Видео Содржини",
      desc: "Атрактивни 3D визуелни ефекти изработени за аголни и повеќестрани LED екрани, привлекувајќи ги сите погледи на крстосниците.",
      badge: "Креативна Технологија",
    },
    {
      icon: Music,
      title: "Настани и Арена Доминација",
      desc: "Мобилни LED сцени со интегрирано концертно озвучување за натпревари во Арена Тоше Проески, Скопско Лето и промоции.",
      badge: "АУДИО & ВИДЕО ВО ЖИВО",
    },
    {
      icon: Navigation,
      title: "GPS Следење на Рутите во Живо",
      desc: "Портал за клиенти со следење во живо, мапи на движење, временски фотографирани докази и аналитика на импресии.",
      badge: "100% Транспарентно",
    },
    {
      icon: Layers,
      title: "Статички Билборди и Брендирање",
      desc: "Целосно лепење фолија на возила и стратешки статични билборд локации низ Северна Македонија за долгорочен бренд ефект.",
      badge: "Авто Брендирање",
    },
    {
      icon: FileText,
      title: "Градски Дозволи и Документација",
      desc: "Целосно регулирање на дозволите и согласностите за рекламирање со Градот Скопје за кампањата да тече без застој.",
      badge: "100% Легално",
    },
  ] : [
    {
      icon: Truck,
      title: "Mobile LED Billboard Trucks",
      desc: "Ultra-bright P3/P4 outdoor LED screens on fully mobile custom trucks traversing Skopje City Mall, Macedonia Square, and key thoroughfares.",
      badge: "High Visibility",
    },
    {
      icon: Box,
      title: "3D Anamorphic Video Content",
      desc: "Eye-popping 3D visual effects crafted specifically for corner-wrap and multi-sided LED screens, turning heads at high-traffic intersections.",
      badge: "Creative Tech",
    },
    {
      icon: Music,
      title: "Event & Arena Dominance",
      desc: "Parked mobile LED stages with integrated concert sound systems for Toše Proeski National Arena matches, Skopje Summer Fest, and brand activations.",
      badge: "Live AV",
    },
    {
      icon: Navigation,
      title: "Real-Time GPS Route Tracking",
      desc: "Client portal with live vehicle tracking, heatmap logs, time-stamped proof of run photos, and estimated impression analytics.",
      badge: "100% Transparent",
    },
    {
      icon: Layers,
      title: "Static Billboard & Fleet Wraps",
      desc: "Full vinyl vehicle wraps and strategic static outdoor billboard locations across North Macedonia for long-term branding.",
      badge: "Full Vinyl",
    },
    {
      icon: FileText,
      title: "City Permits & Traffic Compliance",
      desc: "Turnkey handling of all municipal advertising approvals and permits with the City of Skopje so your campaign runs without friction.",
      badge: "100% Legal",
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-pill">{t("services.badge", "Full-Spectrum Outdoor Solutions")}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold">
            {t("services.title", "Comprehensive Mobile Advertising Services")}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {t("services.subtitle", "Everything you need for an unmissable outdoor campaign in Skopje — hardware, route optimization, creative motion graphics, and live tracking.")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 80 }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
                className="glass glass-hover rounded-3xl p-7 flex flex-col justify-between border border-[var(--border-subtle)] relative group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-md">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/20">
                      {s.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-indigo-400 transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed body-text">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-indigo-400">
                  <span>{language === "mk" ? "Дознај Повеќе" : "Explore Service"}</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
