import { useState, useEffect } from "react";
import { SKOPJE_HOTSPOTS } from "@/data/skopjeData";
import { cn } from "@/utils/cn";
import { useLanguage } from "@/context/LanguageContext";

interface ContactSectionProps {
  initialEstimate?: {
    trucks: number;
    days: number;
    hotspots: string[];
    priceMkd: number;
    priceEur: number;
    impressions: number;
  } | null;
}

export default function ContactSection({ initialEstimate }: ContactSectionProps) {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    selectedLocations: ["Skopje City Mall", "Macedonia Square & Stone Bridge"],
    startDate: "",
    duration: "3 Days",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketRef, setTicketRef] = useState("");

  useEffect(() => {
    if (initialEstimate) {
      setFormData((prev) => ({
        ...prev,
        selectedLocations: initialEstimate.hotspots,
        duration: `${initialEstimate.days} ${language === "mk" ? "Дена" : "Days"}`,
        message: language === "mk"
          ? `Изработена проценка: ${initialEstimate.trucks} Камиони за ${initialEstimate.days} дена со рута низ ${initialEstimate.hotspots.join(", ")}. Вкупно: ${initialEstimate.priceMkd.toLocaleString()} МКД (€${initialEstimate.priceEur.toLocaleString()}).`
          : `Custom estimate generated: ${initialEstimate.trucks} Trucks for ${initialEstimate.days} Days covering ${initialEstimate.hotspots.join(", ")}. Est. Total: ${initialEstimate.priceMkd.toLocaleString()} MKD (€${initialEstimate.priceEur.toLocaleString()}).`,
      }));
    }
  }, [initialEstimate, language]);

  const handleLocationToggle = (name: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedLocations: prev.selectedLocations.includes(name)
        ? prev.selectedLocations.filter((l) => l !== name)
        : [...prev.selectedLocations, name],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomRef = "ROTO-SKP-" + Math.floor(100000 + Math.random() * 900000);
    setTicketRef(randomRef);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-indigo-600/15 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-pill">{t("contact.badge", "Get In Touch")}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold">
            {t("contact.title", "Start Your Skopje LED Campaign")}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {t("contact.subtitle", "Fill out the campaign proposal form below or call our Skopje hotline for an immediate consultation.")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Contact Info & Skopje HQ (4 Cols) */}
          <div className="lg:col-span-4 glass rounded-3xl p-6 border border-[var(--border-medium)] space-y-6">
            <div>
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                {language === "mk" ? "Главна Канцеларија Скопје" : "Skopje Headquarters"}
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mt-1">
                Roto Skopje Advertising
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                {language === "mk"
                  ? "Бул. Партизански Одреди (близу Скопје Сити Мол), Скопје 1000, Македонија"
                  : "Blvd. Partizanski Odredi (Near Skopje City Mall), Skopje 1000, North Macedonia"}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 shrink-0">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    {language === "mk" ? "Телефонски Контакт" : "Phone Hotline"}
                  </div>
                  <a href="tel:+38970000000" className="text-xs font-bold text-[var(--text-primary)] hover:text-indigo-400 transition-colors">
                    +389 70 000 000
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 shrink-0">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    {language === "mk" ? "Електронска Пошта" : "Email Enquiries"}
                  </div>
                  <a href="mailto:info@rotoskopje.com" className="text-xs font-bold text-indigo-400 hover:underline">
                    info@rotoskopje.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    {language === "mk" ? "Работно Време" : "Operating Hours"}
                  </div>
                  <span className="text-xs font-bold text-[var(--text-primary)]">
                    {language === "mk" ? "Пон - Саб: 08:00 - 22:00" : "Mon - Sat: 08:00 - 22:00"}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Map Preview Badge */}
            <div className="p-3.5 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-[11px] text-[var(--text-secondary)]">
              💡 <strong>{language === "mk" ? "Брза Потврда:" : "Fast Turnaround:"}</strong> {language === "mk" ? "Одобрувањето на кампањата и видео проверките се завршуваат во рок од 4 часа." : "Campaign approvals and screen creative checks usually completed within 4 hours."}
            </div>
          </div>

          {/* Right: Request Form (8 Cols) */}
          <div className="lg:col-span-8 glass rounded-3xl p-6 sm:p-8 border border-[var(--border-medium)]">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="h-16 w-16 mx-auto flex items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-3xl animate-bounce">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-[var(--text-primary)]">
                  {language === "mk" ? "Барањето за Понуда е Успешно Испратено!" : "Campaign Quote Request Received!"}
                </h3>
                <p className="text-xs sm:text-sm body-text max-w-md mx-auto">
                  {language === "mk" ? "Ви благодариме" : "Thank you"}, <strong className="text-[var(--text-primary)]">{formData.name}</strong>. {language === "mk" ? "Нашиот тим во Скопје ќе го прегледа вашето барање и ќе ве контактира наскоро." : "Our Skopje campaign specialist will review your request and contact you shortly with formal pricing and route schedules."}
                </p>
                <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)] max-w-xs mx-auto text-xs">
                  <div className="text-[10px] uppercase font-bold text-[var(--text-tertiary)]">
                    {language === "mk" ? "Референтен Број" : "Reference Ticket ID"}
                  </div>
                  <div className="text-sm font-black text-indigo-400 mt-0.5">{ticketRef}</div>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-indigo-600 text-xs font-bold text-white hover:bg-indigo-500 transition-all cursor-pointer"
                >
                  {language === "mk" ? "Испрати Ново Барање" : "Submit Another Request"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                      {t("contact.name", "Full Name")} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={language === "mk" ? "на пр. Александар Наумов" : "e.g. Aleksandar Naumov"}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-glass"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                      {t("contact.email", "Email Address")} *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="aleksandar@company.mk"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-glass"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                      {t("contact.phone", "Phone Number")} *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+389 7X XXX XXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input-glass"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                      {t("contact.company", "Company / Brand Name")}
                    </label>
                    <input
                      type="text"
                      placeholder={language === "mk" ? "Име на Компанија ДООЕЛ" : "Company Ltd."}
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="input-glass"
                    />
                  </div>
                </div>

                {/* Locations Selection Checkboxes */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                    {language === "mk" ? "Изберете Скопски Локации" : "Target Skopje Locations"}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {SKOPJE_HOTSPOTS.map((spot) => {
                      const checked = formData.selectedLocations.includes(spot.name);
                      return (
                        <button
                          type="button"
                          key={spot.id}
                          onClick={() => handleLocationToggle(spot.name)}
                          className={cn(
                            "p-2 rounded-xl text-[11px] font-semibold text-left border transition-all cursor-pointer truncate",
                            checked
                              ? "bg-indigo-600/20 border-indigo-500 text-[var(--text-primary)]"
                              : "glass border-[var(--border-subtle)] text-[var(--text-tertiary)]"
                          )}
                        >
                          {checked ? "✓ " : "+ "}{spot.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Campaign Message */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                    {t("contact.message", "Campaign Details / Message")}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={language === "mk" ? "Опишете ги целите на вашата кампања, датумот на започнување или саканите локации..." : "Tell us about your campaign objectives, target launch date, or custom route preferences..."}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="input-glass resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="animated-border focus-ring w-full rounded-2xl bg-indigo-600 py-4 text-xs font-bold text-white hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/30 glow-ring flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t("contact.submit", "Submit Campaign Request")}</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
