import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Bot,
  Send,
  Upload,
  Volume2,
  Search,
  CheckCircle2,
  X,
  FileText,
  RefreshCw,
  Image as ImageIcon,
  Play,
  Pause,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface GeminiAiStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GeminiAiStudioModal: React.FC<GeminiAiStudioModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"chat" | "campaign" | "vision" | "tts">("chat");

  // Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; content: string; grounding?: any }>>([
    {
      role: "assistant",
      content:
        language === "mk"
          ? "Здраво! Јас сум Gemini AI Советникот на ROTO SKOPJE. Како можам да ви помогнам да креирате успешна мобилна LED кампања во Скопје денес?"
          : "Hello! I am ROTO SKOPJE's Gemini AI Campaign Strategist. How can I help you plan a high-impact mobile LED billboard campaign across Skopje today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [enableGrounding, setEnableGrounding] = useState(true);

  // Campaign Generator State
  const [brandName, setBrandName] = useState("");
  const [industry, setIndustry] = useState("Retail & E-commerce");
  const [targetAudience, setTargetAudience] = useState(
    language === "mk" ? "Млади, купувачи, возачи и пешаци во Центар и Карпош" : "Commuters, youth, shoppers in Skopje Center & Karposh"
  );
  const [budget, setBudget] = useState("650");
  const [durationDays, setDurationDays] = useState("5");
  const [campaignResult, setCampaignResult] = useState<string | null>(null);
  const [isCampaignLoading, setIsCampaignLoading] = useState(false);

  // Vision Analyzer State
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [visionAnalysis, setVisionAnalysis] = useState<string | null>(null);
  const [isVisionLoading, setIsVisionLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // TTS State
  const [ttsText, setTtsText] = useState(
    language === "mk"
      ? "Внимание Скопје! Големо отворање во Скопје Сити Мол овој петок. Посетете нè за специјални попусти до 50 проценти!"
      : "Attention Skopje! Grand opening this Friday at Skopje Macedonia Square. Visit our store for exclusive 50% discounts!"
  );
  const [voiceName, setVoiceName] = useState("Puck");
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [isTtsLoading, setIsTtsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Handle Chat Submit
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsChatLoading(true);

    try {
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, { role: "user", content: userMsg }],
          enableGrounding,
          language,
        }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setChatMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, grounding: data.groundingMetadata },
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: `Error: ${data.error || "Could not reach Gemini server. Please check your API key in settings."}`,
          },
        ]);
      }
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: `Connection error: ${err.message}` },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Handle Campaign Generator
  const handleGenerateCampaign = async () => {
    setIsCampaignLoading(true);
    setCampaignResult(null);

    try {
      const res = await fetch("/api/gemini/campaign-studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName,
          industry,
          targetAudience,
          budget,
          durationDays,
          enableSearch: enableGrounding,
        }),
      });

      const data = await res.json();
      if (res.ok && data.plan) {
        setCampaignResult(data.plan);
      } else {
        setCampaignResult(`Error: ${data.error || "Failed to generate campaign"}`);
      }
    } catch (err: any) {
      setCampaignResult(`Connection error: ${err.message}`);
    } finally {
      setIsCampaignLoading(false);
    }
  };

  // Handle Image Selection
  const handleImageSelect = (file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Handle Vision Analysis
  const handleAnalyzeVision = async () => {
    if (!imagePreview) return;
    setIsVisionLoading(true);
    setVisionAnalysis(null);

    try {
      const res = await fetch("/api/gemini/analyze-poster", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: imagePreview,
          mimeType: imageFile?.type || "image/jpeg",
        }),
      });

      const data = await res.json();
      if (res.ok && data.analysis) {
        setVisionAnalysis(data.analysis);
      } else {
        setVisionAnalysis(`Error: ${data.error || "Failed to analyze image"}`);
      }
    } catch (err: any) {
      setVisionAnalysis(`Connection error: ${err.message}`);
    } finally {
      setIsVisionLoading(false);
    }
  };

  // Handle TTS
  const handleGenerateSpeech = async () => {
    if (!ttsText.trim()) return;
    setIsTtsLoading(true);

    try {
      const res = await fetch("/api/gemini/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: ttsText,
          voiceName,
        }),
      });

      const data = await res.json();
      if (res.ok && data.audioBase64) {
        setAudioBase64(`data:${data.mimeType};base64,${data.audioBase64}`);
        if (audioRef.current) {
          audioRef.current.src = `data:${data.mimeType};base64,${data.audioBase64}`;
          audioRef.current.play();
          setIsPlaying(true);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTtsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl rounded-3xl bg-[var(--surface-elevated)] border border-[var(--border-medium)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 sm:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900/40">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 sm:h-10 w-9 sm:w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 shrink-0">
                <Sparkles className="h-4 sm:h-5 w-4 sm:w-5 text-amber-300 animate-pulse" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-[var(--text-primary)] flex items-center gap-1.5 sm:gap-2">
                  <span>{language === "mk" ? "Gemini AI Студио" : "Gemini AI Studio"}</span>
                  <span className="rounded-full bg-indigo-500/20 border border-indigo-400/30 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-indigo-300">
                    Google AI
                  </span>
                </h2>
                <p className="text-[11px] sm:text-xs text-[var(--text-tertiary)] line-clamp-1 sm:line-clamp-none">
                  {language === "mk"
                    ? "Вештачка интелигенција за анализа, скрипти и оптимизација на LED реклами"
                    : "Powered by Gemini 3.6 Flash & Google Search / Maps Grounding"}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="rounded-full p-2 text-[var(--text-tertiary)] hover:bg-[var(--glass-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 border-b border-[var(--border-subtle)] px-3 sm:px-6 py-2 bg-[var(--surface)] overflow-x-auto no-scrollbar">
            {[
              { id: "chat", label: language === "mk" ? "AI Чат Советник" : "AI Consultant Chat", icon: Bot },
              { id: "campaign", label: language === "mk" ? "Креатор на Кампања" : "Campaign Script Generator", icon: FileText },
              { id: "vision", label: language === "mk" ? "Анализа на Плакат" : "Billboard Graphic Analyzer", icon: ImageIcon },
              { id: "tts", label: language === "mk" ? "Аудио Скрипта (TTS)" : "Voice Script Speaker", icon: Volume2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                      : "text-[var(--text-secondary)] hover:bg-[var(--glass-hover)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 sm:h-4 w-3.5 sm:w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* 1. CHAT TAB */}
            {activeTab === "chat" && (
              <div className="flex flex-col h-[50vh] sm:h-[500px] min-h-[320px]">
                {/* Options toggle */}
                <div className="flex items-center justify-between mb-3 text-xs bg-[var(--surface)] p-3 rounded-2xl border border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 text-[var(--text-secondary)] font-medium">
                    <Search className="h-4 w-4 text-indigo-400" />
                    <span>{language === "mk" ? "Google Search пребарување во живо:" : "Google Search Grounding:"}</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enableGrounding}
                      onChange={(e) => setEnableGrounding(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-700 [.light_&]:bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.role === "assistant" && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-indigo-600 text-white font-medium"
                            : "bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                        }`}
                      >
                        <div className="whitespace-pre-wrap">{msg.content}</div>

                        {/* Grounding sources pill */}
                        {msg.grounding?.webSearchQueries && (
                          <div className="mt-3 pt-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-tertiary)] flex flex-wrap gap-2 items-center">
                            <span className="font-semibold text-indigo-400">Search Queries:</span>
                            {msg.grounding.webSearchQueries.map((q: string, i: number) => (
                              <span key={i} className="bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded-md border border-indigo-500/20">
                                {q}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isChatLoading && (
                    <div className="flex items-center gap-3 text-xs text-[var(--text-tertiary)]">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white animate-spin">
                        <RefreshCw className="h-4 w-4" />
                      </div>
                      <span>{language === "mk" ? "Gemini размислува и собира податоци..." : "Gemini AI is analyzing Skopje route data..."}</span>
                    </div>
                  )}
                </div>

                {/* Chat Input Bar */}
                <form onSubmit={handleChatSubmit} className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={
                      language === "mk"
                        ? "Прашајте го Gemini за локации, буџети, пешачки проток..."
                        : "Ask Gemini about Skopje routes, prime hours, pricing..."
                    }
                    className="flex-1 rounded-2xl bg-[var(--surface)] border border-[var(--border-medium)] px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    disabled={isChatLoading || !chatInput.trim()}
                    className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white hover:bg-indigo-500 disabled:opacity-50 transition-all cursor-pointer shadow-lg shadow-indigo-600/25"
                  >
                    <span>{language === "mk" ? "Испрати" : "Send"}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            )}

            {/* 2. CAMPAIGN GENERATOR TAB */}
            {activeTab === "campaign" && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {language === "mk" ? "Име на Бренд/Компанија" : "Brand / Business Name"}
                    </label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g., Skopje Tech Store"
                      className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {language === "mk" ? "Индустрија" : "Industry / Field"}
                    </label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="Retail & E-commerce">Retail & E-commerce</option>
                      <option value="Gastronomy & Restaurants">Gastronomy & Restaurants</option>
                      <option value="Automotive & Motors">Automotive & Motors</option>
                      <option value="Events & Concerts">Events & Concerts</option>
                      <option value="Real Estate & Property">Real Estate & Property</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {language === "mk" ? "Целна Публика" : "Target Demographic"}
                    </label>
                    <input
                      type="text"
                      value={targetAudience}
                      onChange={(e) => setTargetAudience(e.target.value)}
                      className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {language === "mk" ? "Планиран Буџет (€)" : "Planned Budget (€)"}
                    </label>
                    <input
                      type="number"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {language === "mk" ? "Времетраење (Денови)" : "Duration (Days)"}
                    </label>
                    <input
                      type="number"
                      value={durationDays}
                      onChange={(e) => setDurationDays(e.target.value)}
                      className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateCampaign}
                  disabled={isCampaignLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3.5 text-xs font-bold text-white hover:bg-indigo-500 disabled:opacity-50 transition-all shadow-xl shadow-indigo-600/30 cursor-pointer"
                >
                  {isCampaignLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>{language === "mk" ? "Генерирање план за Скопје..." : "Generating Strategy..."}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      <span>{language === "mk" ? "Генерирај Стратегија со Gemini AI" : "Generate Campaign Strategy with Gemini"}</span>
                    </>
                  )}
                </button>

                {campaignResult && (
                  <div className="rounded-2xl bg-[var(--surface)] p-5 border border-[var(--border-medium)] space-y-3">
                    <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span>{language === "mk" ? "Генериран Кампањски План:" : "Generated Campaign Plan:"}</span>
                    </h3>
                    <div className="text-xs text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap font-sans">
                      {campaignResult}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. VISION ANALYZER TAB */}
            {activeTab === "vision" && (
              <div className="space-y-6">
                <p className="text-xs text-[var(--text-tertiary)]">
                  {language === "mk"
                    ? "Прикачете го вашиот плакат или видео гафички за да добиете AI анализа за читливост при 30km/h и контраст на 6,500 nits LED екран."
                    : "Upload your poster or banner graphics to receive instant Gemini AI recommendations for 30km/h drive-by readability and 6,500 Nits sunlight contrast."}
                </p>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[var(--border-medium)] hover:border-indigo-500 rounded-2xl p-8 text-center cursor-pointer bg-[var(--surface)] transition-colors"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) handleImageSelect(e.target.files[0]);
                    }}
                  />
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img
                        src={imagePreview}
                        alt="Ad Poster Preview"
                        className="max-h-60 mx-auto rounded-xl shadow-lg border border-[var(--border-subtle)]"
                      />
                      <p className="text-xs text-indigo-400 font-semibold">{language === "mk" ? "Кликнете за промена на слика" : "Click to select a different image"}</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="h-8 w-8 mx-auto text-indigo-400" />
                      <p className="text-xs font-bold text-[var(--text-primary)]">
                        {language === "mk" ? "Повлечете или изберете слика на плакат" : "Click or drag ad graphic here"}
                      </p>
                      <p className="text-[11px] text-[var(--text-tertiary)]">PNG, JPG, WEBP (Max 10MB)</p>
                    </div>
                  )}
                </div>

                {imagePreview && (
                  <button
                    onClick={handleAnalyzeVision}
                    disabled={isVisionLoading}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3.5 text-xs font-bold text-white hover:bg-indigo-500 disabled:opacity-50 transition-all shadow-xl shadow-indigo-600/30 cursor-pointer"
                  >
                    {isVisionLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>{language === "mk" ? "Анализирање со Gemini Vision..." : "Analyzing Graphic with Gemini Vision..."}</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-4 w-4" />
                        <span>{language === "mk" ? "Анализирај Читливост и Контраст" : "Analyze Billboard Readability & Contrast"}</span>
                      </>
                    )}
                  </button>
                )}

                {visionAnalysis && (
                  <div className="rounded-2xl bg-[var(--surface)] p-5 border border-[var(--border-medium)] space-y-3">
                    <h3 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      <span>{language === "mk" ? "Gemini Анализа на Плакат:" : "Gemini Poster Analysis:"}</span>
                    </h3>
                    <div className="text-xs text-[var(--text-primary)] leading-relaxed whitespace-pre-wrap font-sans">
                      {visionAnalysis}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. TTS TAB */}
            {activeTab === "tts" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                    {language === "mk" ? "Текст за Аудио Реклама (Војсовер)" : "Ad Script Text for Voiceover"}
                  </label>
                  <textarea
                    rows={4}
                    value={ttsText}
                    onChange={(e) => setTtsText(e.target.value)}
                    className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)] focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1">
                      {language === "mk" ? "Избор на Глас" : "Voice Style"}
                    </label>
                    <select
                      value={voiceName}
                      onChange={(e) => setVoiceName(e.target.value)}
                      className="w-full rounded-xl bg-[var(--surface)] border border-[var(--border-medium)] p-3 text-xs text-[var(--text-primary)]"
                    >
                      <option value="Puck">Puck (Energetic Male)</option>
                      <option value="Charon">Charon (Deep Broadcast Male)</option>
                      <option value="Kore">Kore (Smooth Female)</option>
                      <option value="Fenrir">Fenrir (Authoritative Male)</option>
                    </select>
                  </div>

                  <button
                    onClick={handleGenerateSpeech}
                    disabled={isTtsLoading || !ttsText.trim()}
                    className="mt-5 flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-xs font-bold text-white hover:bg-indigo-500 disabled:opacity-50 transition-all shadow-xl shadow-indigo-600/30 cursor-pointer"
                  >
                    {isTtsLoading ? (
                      <RefreshCw className="h-4 w-4 animate-spin" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                    <span>{language === "mk" ? "Генерирај Глас" : "Synthesize Voice"}</span>
                  </button>
                </div>

                <audio
                  ref={audioRef}
                  onEnded={() => setIsPlaying(false)}
                  className="hidden"
                />

                {audioBase64 && (
                  <div className="rounded-2xl bg-indigo-900/30 p-4 border border-indigo-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          if (audioRef.current) {
                            if (isPlaying) {
                              audioRef.current.pause();
                              setIsPlaying(false);
                            } else {
                              audioRef.current.play();
                              setIsPlaying(true);
                            }
                          }
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg cursor-pointer"
                      >
                        {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                      </button>
                      <div>
                        <p className="text-xs font-bold text-white">{language === "mk" ? "Спремно аудио за камион" : "Audio Generated Successfully"}</p>
                        <p className="text-[11px] text-indigo-300">Broadcast Quality MP3 • Gemini TTS</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default GeminiAiStudioModal;
