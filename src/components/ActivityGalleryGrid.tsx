import { Camera } from 'lucide-react';
import type { ActivityCategory, CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface ActivityGalleryGridProps {
  language: Language;
  activities: CulturalActivity[];
  selectedCategory: ActivityCategory;
  onSelectCategory: (cat: ActivityCategory) => void;
  onSelectActivity: (activity: CulturalActivity) => void;
}

const CATEGORIES: ActivityCategory[] = [
  'all',
  'performance',
  'exhibition',
  'workshop',
  'community',
];

export function ActivityGalleryGrid({
  language,
  activities,
  selectedCategory,
  onSelectCategory,
  onSelectActivity,
}: ActivityGalleryGridProps) {
  const copy = UI_COPY[language];

  const filtered =
    selectedCategory === 'all'
      ? activities
      : activities.filter((item) => item.category === selectedCategory);

  return (
    <div id="gallery-archive" className="mt-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3.5 border-b border-stone-200">
        <div>
          <h2 className="font-serif text-2xl sm:text-[30px] font-semibold text-stone-900">
            {copy.sections.galleryTitle}
          </h2>
          <p className="text-[15px] sm:text-base text-stone-600 mt-1.5 leading-relaxed">
            {copy.sections.gallerySubtitle}
          </p>
        </div>
      </div>

      {/* Functional Filter Segmented Bar (+3px) */}
      <div
        role="tablist"
        aria-label="Filter cultural categories"
        className="mt-4 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 text-[15px] font-medium rounded-[3px] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] ${
                active
                  ? 'bg-[#56381e] text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-amber-50 hover:text-[#e07000] hover:scale-[1.03]'
              }`}
            >
              {copy.categories[cat]}
            </button>
          );
        })}
      </div>

      {/* 3-Column Visual Photo Cards */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <article key={item.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => onSelectActivity(item)}
              className="text-left block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200 border border-stone-200 photo-pumpkin-frame">
                <SafeImage
                  src={item.coverImage}
                  alt={item.title[language]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1f1610]/85 via-[#1f1610]/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 px-3.5 pb-2.5 pt-6 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <span className="block w-6 h-[1.5px] bg-amber-300/90 mb-1.5" aria-hidden="true" />
                    <span className="block text-[15px] font-medium tracking-wide text-stone-50 truncate">
                      {item.categoryLabel[language]}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <div className="flex items-center gap-1.5 text-[15px] text-stone-500 tabular-nums">
                  <span className="whitespace-nowrap">{item.displayDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.location[language]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
                    <Camera className="w-4 h-4" aria-hidden="true" />
                    {item.gallery.length}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base sm:text-[17px] font-semibold text-stone-900 group-hover:text-[#e07000] group-hover:scale-[1.02] origin-left transition-all duration-150 line-clamp-2 leading-snug">
                  {item.title[language]}
                </h3>
              </div>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
