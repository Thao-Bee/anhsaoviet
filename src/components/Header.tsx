import { useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';
import type { Language, PageView } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';

interface HeaderProps {
  language: Language;
  activePage: PageView;
  onNavigateHomeSection: (sectionId?: string) => void;
  onNavigateAbout: () => void;
  onNavigateAdmin: () => void;
  onOpenRegister: () => void;
}

export function Header({
  language,
  activePage,
  onNavigateHomeSection,
  onNavigateAbout,
  onNavigateAdmin,
  onOpenRegister,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[language];

  const navItems: {
    id: string;
    label: string;
    type: 'section' | 'about';
    target?: string;
    isActive?: boolean;
  }[] = [
    {
      id: 'home',
      label: copy.nav.home,
      type: 'section',
      target: 'top',
      isActive: activePage === 'home',
    },
    {
      id: 'news',
      label: copy.nav.news,
      type: 'section',
      target: 'featured-showcase',
    },
    {
      id: 'past',
      label: copy.nav.pastActivities,
      type: 'section',
      target: 'past-activities',
    },
    {
      id: 'upcoming',
      label: copy.nav.upcomingEvents,
      type: 'section',
      target: 'upcoming-events',
    },
    {
      id: 'about',
      label: copy.nav.about,
      type: 'about',
      isActive: activePage === 'about',
    },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setMobileMenuOpen(false);
    if (item.type === 'about') {
      onNavigateAbout();
    } else {
      onNavigateHomeSection(item.target);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-[#8f7546] shadow-[0_1px_4px_rgba(28,25,23,0.06)]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 h-16 lg:h-[70px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark with Official Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHomeSection('top');
          }}
          className="flex items-center gap-2.5 sm:gap-3 text-stone-900 whitespace-nowrap shrink-0 hover-pumpkin-item origin-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] rounded"
        >
          <img
            src="/assets/aistudio/9f250b5cbe66716eb459158dfbba9b6f_79cff553.jpeg"
            alt={copy.brandName}
            referrerPolicy="no-referrer"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-[#8f7546]/60 bg-[#fdfbf4] shadow-xs shrink-0"
          />
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0">
            {copy.brandName}
          </span>
        </button>

        {/* Zone 2: Desktop Museum-Style Dividers Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center h-full"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative h-full flex items-center px-5 text-base font-medium border-l border-stone-200 whitespace-nowrap shrink-0 hover-pumpkin-item cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e07000] ${
                item.isActive
                  ? 'text-[#c45b08] bg-amber-50/40 font-semibold'
                  : 'text-stone-800 hover:bg-amber-50/50'
              }`}
            >
              <span>{item.label}</span>
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#c45b08]"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Subtle Admin Shortcut + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onNavigateAdmin}
            aria-label={copy.footer.adminCms}
            title={copy.footer.adminCms}
            className={`hidden lg:inline-flex items-center justify-center w-10 h-10 border rounded-[4px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] ${
              activePage === 'admin'
                ? 'border-[#c45b08] bg-amber-50/70 text-[#c45b08]'
                : 'border-stone-200 text-stone-600 hover:border-[#e07000] hover:text-[#e07000]'
            }`}
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenRegister}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[15px] font-semibold text-white bg-[#5c3c20] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[4px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#e07000]"
          >
            {copy.nav.joinAction}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-stone-700 hover:text-[#e07000] hover:bg-stone-100 rounded-[4px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-3 shadow-md">
          <nav className="flex flex-col divide-y divide-stone-100">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={item.isActive ? 'page' : undefined}
                className={`w-full text-left py-3 px-2 text-base font-medium hover-pumpkin-item origin-left cursor-pointer ${
                  item.isActive ? 'text-[#c45b08] font-semibold' : 'text-stone-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAdmin();
              }}
              aria-current={activePage === 'admin' ? 'page' : undefined}
              className={`w-full text-left py-3 px-2 text-base font-medium flex items-center gap-2 hover-pumpkin-item origin-left cursor-pointer ${
                activePage === 'admin' ? 'text-[#c45b08] font-semibold' : 'text-stone-700'
              }`}
            >
              <Lock className="w-4 h-4 shrink-0 text-[#8f7546]" aria-hidden="true" />
              <span>{copy.footer.adminCms}</span>
            </button>
          </nav>
          <div className="pt-3 mt-1 border-t border-stone-200 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegister();
              }}
              className="w-full py-2.5 px-4 text-[15px] font-semibold text-white bg-[#5c3c20] hover:bg-[#c45b08] rounded-[4px] transition-colors cursor-pointer"
            >
              {copy.nav.joinAction}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

