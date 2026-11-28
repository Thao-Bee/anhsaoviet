import { Camera } from 'lucide-react';
import type { CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface ActivityGalleryGridProps {
  language: Language;
  activities: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
}

export function ActivityGalleryGrid({
  language,
  activities,
  onSelectActivity,
}: ActivityGalleryGridProps) {
  const copy = UI_COPY[language];

  return (
    <div id="gallery-archive">
      {/* Header */}
      <div className="pb-3.5 border-b border-stone-200">
        <h2 className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900">
          {copy.sections.galleryTitle}
        </h2>
      </div>

      {/* 3-Column Visual Photo Cards */}
      {activities.length === 0 ? (
        <div className="mt-5 border border-stone-200 bg-[#faf8f4] py-10 px-6 text-center text-[15px] text-stone-500">
          {language === 'ja'
            ? 'まだ記事がありません。'
            : 'Chưa có bài viết nào.'}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {activities.map((item) => (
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
                    className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
                  />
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
                  <h3 className="mt-1.5 font-sans text-[17.6px] font-bold leading-[1.4] text-stone-900 group-hover:text-[#e07000] group-hover:scale-[1.02] origin-left transition-all duration-150 line-clamp-2">
                    {item.title[language]}
                  </h3>
                </div>
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
