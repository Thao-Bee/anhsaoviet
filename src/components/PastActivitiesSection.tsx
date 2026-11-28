import { ArrowRight, Camera, MapPin, Users } from 'lucide-react';
import type { CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface PastActivitiesSectionProps {
  language: Language;
  activities: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
}

export function PastActivitiesSection({
  language,
  activities,
  onSelectActivity,
}: PastActivitiesSectionProps) {
  const copy = UI_COPY[language];
  const completed = activities.filter((item) => item.status === 'completed');

  return (
    <section
      id="past-activities"
      className="bg-[#f7f4ee] border-y border-stone-200 py-14 sm:py-18"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-300/80">
          <div className="max-w-2xl">
            <p className="text-[15px] uppercase tracking-widest text-[#785c34] font-semibold">
              {copy.sections.completedLabel}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-semibold text-stone-900 mt-1.5 text-balance">
              {copy.sections.pastTitle}
            </h2>
            <p className="text-[15px] sm:text-base text-stone-600 mt-2.5 leading-relaxed">
              {copy.sections.pastSubtitle}
            </p>
          </div>
          <div className="text-[15px] text-stone-500 tabular-nums shrink-0">
            {language === 'ja'
              ? '神戸ベトナム人協会 · 関西'
              : language === 'en'
                ? 'Vietnamese Association in Kobe · Kansai'
                : 'Hội Người Việt Kobe · Kansai, Nhật Bản'}
          </div>
        </div>

        {/* Chronological Editorial Cards */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {completed.map((item, idx) => (
            <article
              key={item.id}
              className="bg-white border border-stone-200 flex flex-col sm:flex-row overflow-hidden group transition-colors"
            >
              {/* Clean Photo Half with 2px Pumpkin Hover Border */}
              <button
                type="button"
                onClick={() => onSelectActivity(item)}
                className="sm:w-[44%] shrink-0 relative aspect-[4/3] sm:aspect-auto bg-stone-200 overflow-hidden cursor-pointer photo-pumpkin-frame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e07000]"
                aria-label={item.title[language]}
              >
                <SafeImage
                  src={item.coverImage}
                  alt={item.title[language]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10"
                />

                {/* Refined Architectural Ivory Numeral Corner Plaque */}
                <div className="absolute top-3 left-3 bg-[#faf7f1]/95 backdrop-blur-[2px] text-[#4b2d16] border-b-2 border-[#8f7546] px-3 py-1 font-serif text-[15px] font-semibold tracking-wider tabular-nums shadow-sm">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </button>

              {/* Editorial Content Half */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 min-w-0">
                <div>
                  {/* Refined Editorial Category Eyebrow */}
                  <div className="text-[15px] uppercase tracking-[0.12em] font-semibold text-[#785c34]">
                    {item.categoryLabel[language]}
                  </div>

                  {/* Date & Venue Metadata (+3px) */}
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] text-stone-500 tabular-nums">
                    <span>{item.displayDate}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-[#8f7546] shrink-0" aria-hidden="true" />
                      <span>{item.location[language]}</span>
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl sm:text-[22px] font-semibold text-stone-900 leading-snug text-balance">
                    <button
                      type="button"
                      onClick={() => onSelectActivity(item)}
                      className="text-left cursor-pointer hover-pumpkin-item origin-left"
                    >
                      {item.title[language]}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-[15px] sm:text-base text-stone-600 leading-relaxed line-clamp-3">
                    {item.summary[language]}
                  </p>
                </div>

                {/* Metrics & Action Row */}
                <div className="mt-5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
                  <div className="flex items-center gap-3.5 text-[15px] text-stone-600 tabular-nums">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                      <Users className="w-4 h-4 text-[#785c34] shrink-0" aria-hidden="true" />
                      <span>{item.metrics.participants}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                      <Camera className="w-4 h-4 text-[#785c34] shrink-0" aria-hidden="true" />
                      <span>
                        {item.gallery.length} {copy.sections.photosCountSuffix}
                      </span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectActivity(item)}
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#56381e] whitespace-nowrap shrink-0 cursor-pointer hover-pumpkin-item origin-right"
                  >
                    <span>{copy.sections.readMoreBtn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
