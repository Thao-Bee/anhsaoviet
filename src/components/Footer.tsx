import { useEffect, useState } from 'react';
import { ChevronUp, Instagram, Lock, Mail, MapPin, Share2 } from 'lucide-react';
import type { Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';

interface FooterProps {
  language: Language;
  onNavigateHomeSection: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onNavigateAdmin: () => void;
}

export function Footer({
  language,
  onNavigateHomeSection,
  onNavigateAbout,
  onNavigateAdmin,
}: FooterProps) {
  const [showTop, setShowTop] = useState(false);
  const copy = UI_COPY[language];

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const orgLocation =
    language === 'ja'
      ? '神戸ベトナム人協会 所属 · 兵庫県神戸市'
      : language === 'en'
        ? 'Vietnamese Association in Kobe · Kobe, Hyogo'
        : 'Hội Người Việt Kobe · Kobe, Hyogo';

  return (
    <>
      <footer className="bg-[#2c251f] text-stone-300 border-t-4 border-[#806944]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-11 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/aistudio/9f250b5cbe66716eb459158dfbba9b6f_79cff553.jpeg"
                  alt={copy.brandName}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border border-[#8f7546] bg-[#fdfbf4] shadow-sm shrink-0"
                />
                <div className="font-serif text-2xl font-semibold text-white">
                  {copy.brandName}
                </div>
              </div>
              <p className="mt-3.5 text-[15px] sm:text-base text-stone-300 leading-relaxed max-w-md">
                {copy.footer.mission}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-[15px] uppercase tracking-widest text-stone-400 font-semibold">
                {copy.footer.quickLinks}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-[15px] sm:text-base">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection('featured-showcase')}
                    className="inline-block text-left hover-pumpkin-item origin-left cursor-pointer"
                  >
                    {copy.nav.news}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection('past-activities')}
                    className="inline-block text-left hover-pumpkin-item origin-left cursor-pointer"
                  >
                    {copy.nav.pastActivities}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHomeSection('upcoming-events')}
                    className="inline-block text-left hover-pumpkin-item origin-left cursor-pointer"
                  >
                    {copy.nav.upcomingEvents}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onNavigateAbout}
                    className="inline-block text-left hover-pumpkin-item origin-left cursor-pointer"
                  >
                    {copy.nav.about}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-[15px] uppercase tracking-widest text-stone-400 font-semibold">
                {copy.footer.contact}
              </h3>
              <div className="mt-3.5 space-y-2.5 text-[15px] sm:text-base text-stone-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#e07000] shrink-0 mt-1" aria-hidden="true" />
                  <span>{orgLocation}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#e07000] shrink-0" aria-hidden="true" />
                  <span>anhsaoviet2411@gmail.com</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Share2 className="w-4 h-4 text-[#e07000] shrink-0" aria-hidden="true" />
                  <a
                    href="https://www.facebook.com/profile.php?id=61596532415076"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-pumpkin-item origin-left underline underline-offset-4 decoration-stone-500 hover:decoration-[#e07000]"
                  >
                    Facebook: Ánh Sao Việt
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 text-[#e07000] shrink-0" aria-hidden="true" />
                  <a
                    href="https://www.instagram.com/anhsaoviet2411"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-pumpkin-item origin-left underline underline-offset-4 decoration-stone-500 hover:decoration-[#e07000]"
                  >
                    Instagram: @anhsaoviet2411
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-9 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[15px] text-stone-400">
            <span>{copy.footer.copyright}</span>
            <button
              type="button"
              onClick={onNavigateAdmin}
              className="inline-flex items-center gap-1.5 text-stone-300 hover:text-[#e07000] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.footer.adminCms}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Subtle Floating TOP Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 z-30 w-12 h-12 bg-stone-100/95 hover:bg-white border border-stone-300 hover:border-[#e07000] text-stone-700 shadow-sm flex flex-col items-center justify-center transition-all duration-200 cursor-pointer hover-pumpkin-item focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] ${
          showTop
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-4 h-4 -mb-0.5" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wider">TOP</span>
      </button>
    </>
  );
}
