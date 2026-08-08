import { useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkopjeMapExplorer from "@/components/SkopjeMapExplorer";
import FleetShowcase from "@/components/FleetShowcase";
import CampaignCalculator from "@/components/CampaignCalculator";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import GeminiAiStudioModal from "@/components/GeminiAiStudioModal";
import { Currency } from "@/types";
import { Sparkles } from "lucide-react";

function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to main content
    </a>
  );
}

function MainAppContent() {
  const { language } = useLanguage();
  const [currency, setCurrency] = useState<Currency>("MKD");
  const [isAiStudioOpen, setIsAiStudioOpen] = useState(false);
  const [estimateForQuote, setEstimateForQuote] = useState<{
    trucks: number;
    days: number;
    hotspots: string[];
    priceMkd: number;
    priceEur: number;
    impressions: number;
  } | null>(null);

  const handleOpenQuote = () => {
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenQuoteWithEstimate = (summary: {
    trucks: number;
    days: number;
    hotspots: string[];
    priceMkd: number;
    priceEur: number;
    impressions: number;
  }) => {
    setEstimateForQuote(summary);
    handleOpenQuote();
  };

  const handleSelectHotspotForQuote = (hotspotName: string) => {
    setEstimateForQuote((prev) => ({
      trucks: prev ? prev.trucks : 1,
      days: prev ? prev.days : 3,
      hotspots: [hotspotName],
      priceMkd: prev ? prev.priceMkd : 24600 * 3,
      priceEur: prev ? prev.priceEur : 1200,
      impressions: prev ? prev.impressions : 280000,
    }));
    handleOpenQuote();
  };

  return (
    <>
      <SkipLink />
      <div className="min-h-screen bg-[var(--surface)] text-[var(--text-primary)] transition-colors duration-300 relative">
        <TopBar currency={currency} onCurrencyChange={setCurrency} />
        <Navbar
          onOpenQuote={handleOpenQuote}
          onOpenAiStudio={() => setIsAiStudioOpen(true)}
        />
        <main id="main-content" className="space-y-16 sm:space-y-24">
          <Hero onOpenQuote={handleOpenQuote} />
          <SkopjeMapExplorer onSelectHotspotForQuote={handleSelectHotspotForQuote} />
          <FleetShowcase />
          <CampaignCalculator
            currency={currency}
            onOpenQuoteWithEstimate={handleOpenQuoteWithEstimate}
          />
          <ServicesSection />
          <WhyUsSection />
          <CaseStudiesSection />
          <PricingSection currency={currency} onOpenQuote={handleOpenQuote} />
          <FaqSection />
          <ContactSection initialEstimate={estimateForQuote} />
        </main>
        <Footer />

        {/* Floating Gemini AI Campaign Assistant Button */}
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setIsAiStudioOpen(true)}
            className="group relative flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 px-5 py-3.5 text-xs font-black text-white shadow-2xl shadow-indigo-600/50 hover:scale-105 active:scale-95 transition-all cursor-pointer border border-indigo-400/30"
          >
            <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
              <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase tracking-wider text-indigo-200 leading-none">
                Google AI Studio
              </span>
              <span className="text-xs font-bold leading-tight">
                {language === "mk" ? "AI Студио & Чат" : "Gemini Campaign AI"}
              </span>
            </div>
            <span className="flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </button>
        </div>

        {/* Gemini AI Studio Modal */}
        <GeminiAiStudioModal
          isOpen={isAiStudioOpen}
          onClose={() => setIsAiStudioOpen(false)}
        />
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MainAppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
