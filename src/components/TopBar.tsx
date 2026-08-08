import { cn } from "@/utils/cn";
import { Currency } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

interface TopBarProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
}

export default function TopBar({ currency, onCurrencyChange }: TopBarProps) {
  const { language, setLanguage, t } = useLanguage();

  const items = [
    { label: t("topbar.network", "Skopje Metropolitan & City Mall Network"), pulse: true },
    { label: language === "mk" ? "100% Дозволи од Град Скопје" : "100% City Permit Compliance" },
    { label: language === "mk" ? "P3/P4 Ултра ХД ЛЕД Екрани" : "P3/P4 Ultra HD Outdoor LED" },
  ];

  return (
    <div className="border-b border-[var(--border-subtle)] bg-[var(--accent-dim)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs font-medium">
        <div className="flex items-center gap-3 sm:gap-6 overflow-x-auto no-scrollbar py-0.5">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-[var(--text-secondary)]">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0",
                  item.pulse && "animate-pulse"
                )}
              />
              <span className={cn(i > 0 && "hidden md:inline")}>{item.label}</span>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a
            href="tel:+38970000000"
            className="hidden sm:flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <svg className="h-3.5 w-3.5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span>+389 70 000 000</span>
          </a>

          {/* Language Switcher Toggle Pill */}
          <div className="flex items-center rounded-lg bg-[var(--surface-elevated)] p-0.5 border border-[var(--border-subtle)]" title="Change Language / Промени Јазик">
            <button
              onClick={() => setLanguage("en")}
              className={cn(
                "px-2 py-0.5 text-[10px] font-bold rounded-md transition-all flex items-center gap-1 cursor-pointer",
                language === "en"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              )}
            >
              <span>🇬🇧</span>
              <span>EN</span>
            </button>
            <button
              onClick={() => setLanguage("mk")}
              className={cn(
                "px-2 py-0.5 text-[10px] font-bold rounded-md transition-all flex items-center gap-1 cursor-pointer",
                language === "mk"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              )}
            >
              <span>🇲🇰</span>
              <span>МК</span>
            </button>
          </div>

          {/* Currency Toggle Pill */}
          <div className="flex items-center rounded-lg bg-[var(--surface-elevated)] p-0.5 border border-[var(--border-subtle)]">
            <button
              onClick={() => onCurrencyChange("MKD")}
              className={cn(
                "px-2 py-0.5 text-[10px] font-bold rounded-md transition-all cursor-pointer",
                currency === "MKD"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              )}
            >
              MKD (ден)
            </button>
            <button
              onClick={() => onCurrencyChange("EUR")}
              className={cn(
                "px-2 py-0.5 text-[10px] font-bold rounded-md transition-all cursor-pointer",
                currency === "EUR"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              )}
            >
              EUR (€)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
