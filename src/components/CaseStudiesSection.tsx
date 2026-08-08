import { CASE_STUDIES } from "@/data/skopjeData";
import { useLanguage } from "@/context/LanguageContext";

export default function CaseStudiesSection() {
  const { language } = useLanguage();

  return (
    <section className="py-20 lg:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="eyebrow-pill">{language === "mk" ? "Докажан Локален Успех" : "Proven Local Success"}</span>
          <h2 className="mt-4 section-heading text-3xl sm:text-5xl font-extrabold">
            {language === "mk" ? "Успешни Скопски Кампањи и Студии на Случај" : "Skopje Campaign Case Studies"}
          </h2>
          <p className="mt-3 text-sm sm:text-base body-text">
            {language === "mk"
              ? "Погледнете како водечките брендови во Македонија ги искористија нашите LED камиони кај Скопје Сити Мол, Ист Гејт и Арена за зголемување на продажбата."
              : "See how top brands in North Macedonia leveraged our mobile LED trucks at Skopje City Mall, East Gate, and Toše Proeski Arena to drive foot traffic and brand awareness."}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <div key={cs.id} className="glass glass-hover rounded-3xl overflow-hidden border border-[var(--border-medium)] flex flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={cs.image}
                    alt={cs.campaignTitle}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-indigo-600/90 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
                    {cs.client}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-xs font-semibold text-indigo-300">{cs.location}</div>
                    <div className="text-sm font-bold truncate">{cs.campaignTitle}</div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Results highlight box */}
                  <div className="grid grid-cols-2 gap-2 text-center p-3 rounded-2xl bg-[var(--surface)] border border-[var(--border-subtle)]">
                    <div>
                      <div className="text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                        {language === "mk" ? "Импресии" : "Impressions"}
                      </div>
                      <div className="text-base font-black text-indigo-400 mt-0.5">{cs.impressionsDelivered}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                        {language === "mk" ? "Ефект" : "Impact"}
                      </div>
                      <div className="text-base font-black text-emerald-400 mt-0.5">{cs.increaseInFootTraffic}</div>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] italic">
                    "{cs.quote}"
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[var(--border-subtle)] mt-2">
                <div className="text-xs font-bold text-[var(--text-primary)]">{cs.author}</div>
                <div className="text-[10px] text-[var(--text-tertiary)]">{cs.client} • {cs.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
