import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import type { CulturalActivity, Language } from '../types/cultural';
import { SafeImage } from './SafeImage';

interface FeaturedCarouselProps {
  language: Language;
  slides: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
}

export function FeaturedCarousel({
  language,
  slides,
  onSelectActivity,
}: FeaturedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [slides.length, isPaused]);

  if (slides.length === 0) return null;
  const activeSlide = slides[currentIndex % slides.length];

  return (
    <div
      id="featured-showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full border border-stone-200 bg-white shadow-sm overflow-hidden group"
    >
      {/* Photographic Viewport with 2px Pumpkin-Gold Hover Frame */}
      <div className="relative aspect-[16/9] w-full bg-stone-900 overflow-hidden photo-pumpkin-frame">
        <button
          type="button"
          onClick={() => onSelectActivity(activeSlide)}
          className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e07000]"
          aria-label={activeSlide.title[language]}
        >
          <SafeImage
            src={activeSlide.coverImage}
            alt={activeSlide.title[language]}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
          />
        </button>

        {/* Top-left photo context bar (+3px) */}
        <div className="absolute top-3 left-3 pointer-events-none bg-stone-950/80 backdrop-blur-[2px] text-stone-100 px-3.5 py-1.5 text-[15px] font-medium flex items-center gap-2">
          <Camera className="w-4 h-4 text-amber-300" aria-hidden="true" />
          <span className="tabular-nums">{activeSlide.displayDate}</span>
          <span aria-hidden="true">·</span>
          <span>{activeSlide.location[language]}</span>
        </div>

        {/* Left / Right Controls */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
              }
              aria-label="Previous featured activity"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/55 hover:bg-[#c45b08] text-white rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
              aria-label="Next featured activity"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/55 hover:bg-[#c45b08] text-white rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Signature Dark Mahogany Caption Bar with Circular Dots */}
      <div className="bg-[#4b2713] text-white px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectActivity(activeSlide)}
          className="text-left font-sans text-[17.6px] font-bold leading-[1.4] text-stone-100 truncate cursor-pointer hover-pumpkin-item origin-left"
        >
          {activeSlide.title[language]}
        </button>

        {slides.length > 1 && (
          <div className="flex items-center gap-2 shrink-0" role="tablist" aria-label="Featured slides">
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.title[language]}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? 'bg-[#e07000] ring-2 ring-[#e07000]/40'
                      : 'bg-stone-300/65 hover:bg-[#e07000]/80'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
