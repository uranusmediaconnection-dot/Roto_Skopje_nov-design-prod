import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  onOpenQuote: () => void;
  onOpenAiStudio?: () => void;
}

export default function Navbar({ onOpenQuote, onOpenAiStudio }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const unsub = scrollY.on("change", () => setMobileOpen(false));
    return () => unsub();
  }, [scrollY]);

  const navLinks = [
    { label: t("nav.hotspots", "Locations"), href: "#hotspots" },
    { label: t("nav.fleet", "Fleet"), href: "#fleet" },
    { label: t("nav.calculator", "Calculator"), href: "#estimator" },
    { label: t("nav.services", "Services"), href: "#services" },
    { label: t("nav.whyUs", "Why Us"), href: "#why-us" },
    { label: t("nav.pricing", "Pricing"), href: "#pricing" },
    { label: t("nav.faq", "FAQ"), href: "#faq" },
  ];

  return (
    <motion.nav
      style={{
        background: useTransform(
          bgOpacity,
          [0, 1],
          ["rgba(10,10,15,0)", "var(--nav-bg)"]
        ),
      }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-transparent transition-colors duration-200"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5">
        {/* Brand Logo */}
        <a href="#" className="flex items-center group focus-ring rounded-xl" aria-label="Roto Skopje home">
          <Logo size="md" />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-bg)] transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {onOpenAiStudio && (
            <button
              onClick={onOpenAiStudio}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-bold text-indigo-400 hover:bg-indigo-500/20 active:bg-indigo-500/30 transition-all cursor-pointer shadow-sm"
              title="Open Gemini Campaign AI Studio"
            >
              <span className="text-amber-400">✨</span>
              <span className="hidden sm:inline">{language === "mk" ? "AI Студио" : "Gemini AI Studio"}</span>
            </button>
          )}

          <ThemeToggle />

          <button
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4.5 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 active:bg-indigo-700 transition-all duration-200 shadow-lg shadow-indigo-600/25 focus-ring cursor-pointer"
          >
            <span>{t("nav.cta", "Request Quote")}</span>
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="glass focus-ring flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <svg className="h-5 w-5 text-[var(--text-primary)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="glass mx-3 sm:mx-4 mb-4 max-h-[85vh] overflow-y-auto rounded-2xl lg:hidden border border-[var(--border-medium)] shadow-2xl"
          >
            <div className="flex flex-col p-3 gap-1">
              {/* Language Switcher inside Mobile Menu */}
              <div className="flex items-center justify-between p-2 mb-1 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs">
                <span className="font-semibold text-[var(--text-tertiary)]">{t("topbar.language", "Language")}:</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${language === "en" ? "bg-indigo-600 text-white" : "text-[var(--text-tertiary)]"}`}
                  >
                    🇬🇧 EN
                  </button>
                  <button
                    onClick={() => setLanguage("mk")}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${language === "mk" ? "bg-indigo-600 text-white" : "text-[var(--text-tertiary)]"}`}
                  >
                    🇲🇰 МК
                  </button>
                </div>
              </div>

              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-hover)] active:bg-[var(--glass-active)] transition-all min-h-[44px] flex items-center"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-500 active:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/25 cursor-pointer"
              >
                {t("nav.cta", "Request Quote")}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
