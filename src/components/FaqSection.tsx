import { useState } from "react";
import { FAQS } from "@/data/skopjeData";
import { cn } from "@/utils/cn";
import { useLanguage } from "@/context/LanguageContext";

export default function FaqSection() {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openFaqId, setOpenFaqId] = useState<string>("faq-1");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = language === "mk"
    ? ["Сите", "Општо", "Технички", "Цени", "Дозволи и Рути"]
    : ["All", "General", "Technical", "Pricing", "Permits & Routes"];

  const filteredFaqs = FAQS.filter((f) => {
    let matchesCategory = true;
    if (activeCategory !== "All" && activeCategory !== "Сите") {
      if (activeCategory === "Општо" || activeCategory === "General") matchesCategory = f.category === "General";
      else if (activeCategory === "Технички" || activeCategory === "Technical") matchesCategory = f.category === "Technical";
      else if (activeCategory === "Цени" || activeCategory === "Pricing") matchesCategory = f.category === "Pricing";
      else if (activeCategory === "Дозволи и Рути" || activeCategory === "Permits & Routes") matchesCategory = f.category === "Permits & Routes";
    }
    const matchesSearch =
      f.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-20 lg:py-28 relative bg-[var(--surface-elevated)] border-y border-[var(--border-subtle)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="eyebrow-pill">{t("faq.badge", "Got Questions?")}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold">
            {t("faq.title", "Frequently Asked Questions")}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {t("faq.subtitle", "Everything you need to know about booking mobile LED truck advertising in Skopje.")}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mt-8 max-w-lg mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder={language === "mk" ? "Пребарај прашања (на пр. Скопје Сити Мол, дозволи)..." : "Search questions (e.g. Skopje City Mall, permits)..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full glass rounded-2xl px-5 py-3.5 pl-11 text-xs text-[var(--text-primary)] placeholder-[var(--input-placeholder)] border border-[var(--border-medium)] focus:outline-none focus:border-indigo-500"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-tertiary)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-md"
                  : "glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="mt-10 space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-10 text-xs text-[var(--text-tertiary)]">
              {language === "mk"
                ? "Нема пронајдено прашања. Покушајте со пребарување за 'Скопје Сити Мол' или 'дозволи'."
                : "No matching questions found. Try searching for 'Skopje City Mall' or 'permit'."}
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="glass rounded-2xl border border-[var(--border-medium)] overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                      {faq.question}
                    </span>
                    <span className={cn("h-6 w-6 rounded-full flex items-center justify-center shrink-0 bg-indigo-500/10 text-indigo-400 font-bold transition-transform duration-300", isOpen && "rotate-180 bg-indigo-600 text-white")}>
                      ↓
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm leading-relaxed body-text border-t border-[var(--border-subtle)] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
