import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';

interface NewsRibbonProps {
  language: Language;
  items: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
  onViewAllNews: () => void;
}

export function NewsRibbon({
  language,
  items,
  onSelectActivity,
  onViewAllNews,
}: NewsRibbonProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const copy = UI_COPY[language];

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [items.length]);

  if (items.length === 0) return null;
  const current = items[activeIndex % items.length];

  return (
    <div className="relative z-30 -mt-5 sm:-mt-7 mb-8 sm:mb-10 px-4 sm:px-6">
      {/* Pointed Chevron / Triangle Interlocking Ribbon Bar */}
      <div className="max-w-[1080px] mx-auto shadow-[0_4px_16px_rgba(28,25,23,0.12)] flex flex-col sm:flex-row items-stretch bg-white border border-stone-200/70 sm:border-0">
        {/* Left Charcoal Segment with Right-Pointing Triangle Tip */}
        <div
          className="relative z-30 bg-[#32302d] text-white px-6 sm:pl-7 sm:pr-9 py-3 sm:py-3.5 flex items-center justify-center shrink-0 sm:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%)]"
        >
          <span className="font-sans text-[13px] font-bold leading-[1.4] tracking-wider whitespace-nowrap">
            {copy.ribbon.label}
          </span>
        </div>

        {/* Center White Segment with Right-Pointing Triangle Tip */}
        <div
          className="relative z-20 flex-1 bg-white px-4 sm:pl-9 sm:pr-9 py-3 sm:py-3.5 sm:-ml-[16px] flex items-center justify-between gap-3 min-w-0 sm:[clip-path:polygon(0_0,calc(100%-16px)_0,100%_50%,calc(100%-16px)_100%,0_100%)]"
        >
          <button
            type="button"
            onClick={() => onSelectActivity(current)}
            className="text-left font-sans text-[16px] font-normal leading-[1.8] text-stone-900 underline underline-offset-4 decoration-stone-400 hover:decoration-[#e07000] truncate cursor-pointer hover-pumpkin-item origin-left"
            title={current.title[language]}
          >
            <span className="font-semibold tabular-nums mr-1.5">
              [{current.displayDate}]
            </span>
            {current.title[language]}
          </button>

          {items.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
                }
                aria-label="Previous announcement"
                className="w-8 h-8 flex items-center justify-center text-stone-500 hover:bg-stone-100 rounded cursor-pointer hover-pumpkin-item"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                aria-label="Next announcement"
                className="w-8 h-8 flex items-center justify-center text-stone-500 hover:bg-stone-100 rounded cursor-pointer hover-pumpkin-item"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right Espresso-Brown Segment receiving the White Triangle Cutout */}
        <button
          type="button"
          onClick={onViewAllNews}
          className="relative z-10 bg-[#522e16] hover:bg-[#c45b08] text-white px-6 sm:pl-9 sm:pr-7 py-3 sm:py-3.5 sm:-ml-[16px] flex items-center justify-center font-sans text-[13px] font-bold leading-[1.4] tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copy.ribbon.allNews}
        </button>
      </div>
    </div>
  );
}
