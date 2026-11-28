import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Globe, Search, X } from 'lucide-react';
import type { CulturalActivity, Language } from '../types/cultural';
import { HERO_IMAGE, HERO_TILES_BY_LANG, UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface HeroBannerProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  activities: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
}

// 4 solid opaque deep tones: Deep Brown, Deep Gray, Deep Moss Green, Deep Pumpkin Orange-Gold
const TILE_PALETTE = [
  'bg-[#4A2812]', // Nâu đậm
  'bg-[#3F4144]', // Xám đậm
  'bg-[#2B4028]', // Xanh rêu đậm
  'bg-[#C45B08]', // Vàng cam bí ngô đậm
];

export function HeroBanner({
  language,
  onChangeLanguage,
  activities,
  onSelectActivity,
}: HeroBannerProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const copy = UI_COPY[language];
  const tileGroups = HERO_TILES_BY_LANG[language];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activities.slice(0, 4);
    return activities.filter((item) => {
      const title = item.title[language].toLowerCase();
      const loc = item.location[language].toLowerCase();
      const summary = item.summary[language].toLowerCase();
      return title.includes(q) || loc.includes(q) || summary.includes(q);
    });
  }, [activities, language, query]);

  const languageOptions: { code: Language; label: string }[] = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'ja', label: '日本語' },
  ];

  let globalIdx = 0;

  return (
    <section
      id="top"
      className="relative w-full overflow-visible bg-[#2b2118]"
    >
      {/* Background Photo & Atmospheric Scrim */}
      <div className="relative h-[410px] sm:h-[450px] lg:h-[490px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={HERO_IMAGE}
            alt={copy.brandName}
            className="w-full h-full object-cover object-center scale-[1.01]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#2c2218]/65 via-[#3d2e20]/55 to-[#211810]/80"
          />
        </div>

        {/* Top-Right Utility Controls */}
        <div className="absolute top-4 right-4 sm:top-5 sm:right-8 z-30 flex items-center gap-2.5">
          {/* Keyword Search Dropdown */}
          <div ref={searchRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setLangOpen(false);
              }}
              aria-expanded={searchOpen}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-50 text-stone-800 text-[15px] font-medium px-4 py-2 rounded-[3px] shadow-sm whitespace-nowrap shrink-0 cursor-pointer hover-pumpkin-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
            >
              <Search className="w-4 h-4 text-current" aria-hidden="true" />
              <span>{copy.hero.searchButton}</span>
              <ChevronDown className="w-4 h-4 text-current" aria-hidden="true" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 mt-2 w-[310px] sm:w-[390px] bg-white border border-stone-200 rounded-[4px] shadow-xl p-3.5 z-50">
                <div className="flex items-center gap-2 border border-stone-300 rounded-[3px] px-3 py-2 focus-within:border-[#e07000]">
                  <Search className="w-4 h-4 text-stone-400 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={copy.hero.searchPlaceholder}
                    autoFocus
                    className="w-full text-[15px] text-stone-900 placeholder:text-stone-400 focus:outline-none bg-transparent"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="text-stone-400 hover:text-[#e07000] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="mt-2.5 max-h-64 overflow-y-auto divide-y divide-stone-100">
                  {searchResults.length === 0 ? (
                    <p className="py-4 text-center text-[15px] text-stone-500">
                      {language === 'vi'
                        ? 'Không tìm thấy kết quả phù hợp.'
                        : '該当する記事が見つかりませんでした。'}
                    </p>
                  ) : (
                    searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          onSelectActivity(item);
                        }}
                        className="w-full text-left py-2.5 px-1.5 hover:bg-amber-50/40 transition-colors flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="w-14 h-10 rounded-[2px] overflow-hidden shrink-0 bg-stone-200 photo-pumpkin-frame">
                          <SafeImage
                            src={item.coverImage}
                            alt={item.title[language]}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[15px] font-semibold text-stone-900 group-hover:text-[#e07000] transition-colors line-clamp-1">
                            {item.title[language]}
                          </p>
                          <p className="text-sm text-stone-500 mt-0.5 tabular-nums">
                            {item.displayDate} · {item.location[language]}
                          </p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Language Switcher Dropdown */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLangOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              aria-expanded={langOpen}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-50 text-stone-800 text-[15px] font-medium px-4 py-2 rounded-[3px] shadow-sm whitespace-nowrap shrink-0 cursor-pointer hover-pumpkin-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
            >
              <Globe className="w-4 h-4 text-current" aria-hidden="true" />
              <span>{copy.hero.languageButton}</span>
              <ChevronDown className="w-4 h-4 text-current" aria-hidden="true" />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-stone-200 rounded-[4px] shadow-xl py-1 z-50">
                {languageOptions.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onChangeLanguage(opt.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-[15px] font-medium flex items-center justify-between cursor-pointer hover-pumpkin-item origin-left ${
                      language === opt.code
                        ? 'bg-[#f7f4ee] text-[#c45b08] font-semibold'
                        : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {language === opt.code && (
                      <span className="text-xs uppercase tracking-wider text-[#c45b08]">
                        Active
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center Hero Composition: Interlocking Opaque Mosaic Tiles + Subheadline */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 pt-8 pb-12 text-center">
          <div
            className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-y-4 gap-x-3 sm:gap-x-4 md:gap-x-5 max-w-full"
            aria-label={copy.brandName}
          >
            {tileGroups.map((wordGroup, groupIndex) => (
              <div
                key={`group-${language}-${groupIndex}`}
                className="flex items-center"
              >
                {wordGroup.map((char, charIdx) => {
                  const idx = globalIdx++;
                  const staggerClass =
                    idx % 2 === 0
                      ? '-translate-y-1.5 sm:-translate-y-2'
                      : 'translate-y-1.5 sm:translate-y-2';
                  const colorClass = TILE_PALETTE[idx % TILE_PALETTE.length];
                  const zLayer = idx % 2 === 0 ? 'z-10' : 'z-20';
                  const overlapMargin = charIdx === 0 ? '' : '-ml-1.5 sm:-ml-2';

                  return (
                    <div
                      key={`${char}-${idx}`}
                      className={`relative w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-[70px] lg:h-[70px] flex items-center justify-center border-2 sm:border-[2.5px] border-white shadow-lg transition-transform duration-200 hover:z-30 hover:scale-105 ${colorClass} ${staggerClass} ${zLayer} ${overlapMargin}`}
                    >
                      <span className="font-serif text-xl sm:text-2xl md:text-[30px] lg:text-[34px] font-semibold text-white tracking-wide select-none">
                        {char}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-8 sm:mt-9 max-w-3xl text-center space-y-1 drop-shadow-sm">
            <p className="text-base sm:text-lg lg:text-xl font-medium text-stone-100 tracking-wide">
              {copy.hero.subheadlineLine1}
            </p>
            <p className="text-base sm:text-lg lg:text-xl font-medium text-stone-100 tracking-wide">
              {copy.hero.subheadlineLine2}
            </p>
          </div>
        </div>

        {/* Signature Sweeping Curved Arch Bottom Edge */}
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-full h-12 sm:h-16 lg:h-[76px] pointer-events-none z-20"
        >
          <defs>
            <pattern
              id="heroArchGrid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(143, 117, 70, 0.085)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <path d="M0,0 Q720,94 1440,0 L1440,96 L0,96 Z" fill="#806944" />
          <path d="M0,12 Q720,100 1440,12 L1440,96 L0,96 Z" fill="#ffffff" />
          <path d="M0,12 Q720,100 1440,12 L1440,96 L0,96 Z" fill="url(#heroArchGrid)" />
        </svg>
      </div>
    </section>
  );
}
