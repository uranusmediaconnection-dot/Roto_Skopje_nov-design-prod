import Logo from "@/components/Logo";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="inline-block">
              <Logo size="lg" />
            </a>

            <p className="text-xs sm:text-sm text-[var(--text-tertiary)] leading-relaxed max-w-sm">
              {language === "mk"
                ? "Мобилно рекламирање со LED камиони во Скопје, Македонија. Високовлијателно присуство кај Скопје Сити Мол, Плоштад Македонија, Ист Гејт Мол и главните булевари. GPS следење и отпорност на временски услови."
                : "Mobile LED Billboard Truck Advertising in Skopje, North Macedonia. High-impact visual presence at Skopje City Mall, Macedonia Square, East Gate Mall, and major boulevards. GPS tracked and weather-resistant."}
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {language === "mk"
                  ? "Активна GPS флота низ Скопскиот регион"
                  : "Active GPS Fleet Servicing Skopje Metropolitan Area"}
              </span>
            </div>
          </div>

          {/* Col 3: Skopje Hotspots */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-4">
              {language === "mk" ? "Главни Локации" : "Prime Locations"}
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--text-tertiary)]">
              <li><a href="#hotspots" className="hover:text-indigo-400 transition-colors">Skopje City Mall</a></li>
              <li><a href="#hotspots" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Плоштад Македонија и Камен Мост" : "Macedonia Square & Stone Bridge"}</a></li>
              <li><a href="#hotspots" className="hover:text-indigo-400 transition-colors">East Gate Mall & Беласица</a></li>
              <li><a href="#hotspots" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Арена Тоше Проески" : "Toše Proeski National Arena"}</a></li>
              <li><a href="#hotspots" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Стара Скопска Чаршија" : "Old Bazaar (Stara Čaršija)"}</a></li>
              <li><a href="#hotspots" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Водно Кордор" : "Vodno Mountain Corridor"}</a></li>
            </ul>
          </div>

          {/* Col 4: Fleet & Solutions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-4">
              {language === "mk" ? "Флота и Технологија" : "Fleet & Tech"}
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--text-tertiary)]">
              <li><a href="#fleet" className="hover:text-indigo-400 transition-colors">Roto Pro LED X1</a></li>
              <li><a href="#fleet" className="hover:text-indigo-400 transition-colors">Roto Flex Eco Hybrid</a></li>
              <li><a href="#fleet" className="hover:text-indigo-400 transition-colors">Roto Mini Agile Urban</a></li>
              <li><a href="#fleet" className="hover:text-indigo-400 transition-colors">AV Event Stage Master</a></li>
              <li><a href="#simulator" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Симулатор на Екран" : "Screen Simulator"}</a></li>
              <li><a href="#estimator" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Калкулатор за Кампања" : "Campaign Cost Estimator"}</a></li>
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-4">
              {language === "mk" ? "Контакт Скопје" : "Contact Skopje HQ"}
            </h4>
            <ul className="space-y-2.5 text-xs text-[var(--text-tertiary)]">
              <li className="text-[var(--text-secondary)]">Партизански Одреди, Скопје 1000</li>
              <li><a href="tel:+38970000000" className="text-indigo-400 font-bold hover:underline">+389 70 000 000</a></li>
              <li><a href="mailto:info@rotoskopje.com" className="hover:text-indigo-400 transition-colors">info@rotoskopje.com</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-tertiary)]">
          <p>&copy; {currentYear} Roto Skopje Outdoor Advertising. {language === "mk" ? "Сите права се задржани." : "All rights reserved."}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Политика за приватност" : "Privacy Policy"}</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Услови за користење" : "Terms of Service"}</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">{language === "mk" ? "Градски дозволи" : "City Permit Terms"}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
