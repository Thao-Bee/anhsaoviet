import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ActivityCategory,
  CulturalActivity,
  Language,
  PageView,
} from './types/cultural';
import { CALENDAR_SCHEDULE, CULTURAL_ACTIVITIES } from './data/culturalData';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { NewsRibbon } from './components/NewsRibbon';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { ActivityGalleryGrid } from './components/ActivityGalleryGrid';
import { EventCalendarSidebar } from './components/EventCalendarSidebar';
import { PastActivitiesSection } from './components/PastActivitiesSection';
import { UpcomingEventsSection } from './components/UpcomingEventsSection';
import { AboutTeamSection } from './components/AboutTeamSection';
import { AboutUsPage } from './components/AboutUsPage';
import { ActivityDetailModal, EventRegistrationModal } from './components/Modals';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('vi');
  const [activePage, setActivePage] = useState<PageView>(() =>
    typeof window !== 'undefined' && window.location.hash === '#about' ? 'about' : 'home'
  );
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('all');
  const [activeActivity, setActiveActivity] = useState<CulturalActivity | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerEventTitle, setRegisterEventTitle] = useState('');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#about') {
        setActivePage('about');
      } else if (window.location.hash) {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const featuredSlides = useMemo(
    () => CULTURAL_ACTIVITIES.filter((item) => item.featured),
    []
  );

  const ribbonItems = useMemo(
    () => [
      ...CULTURAL_ACTIVITIES.filter((a) => a.status === 'upcoming'),
      ...CULTURAL_ACTIVITIES.filter((a) => a.status === 'completed').slice(0, 2),
    ],
    []
  );

  const handleOpenRegisterForEvent = (eventTitle: string) => {
    setRegisterEventTitle(eventTitle);
    setRegisterOpen(true);
  };

  const navigateToHomeSection = useCallback((sectionId?: string) => {
    setActivePage('home');
    const targetHash = sectionId ? `#${sectionId}` : '#top';
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }

    window.setTimeout(() => {
      if (!sectionId || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 40);
  }, []);

  const navigateToAbout = useCallback(() => {
    setActivePage('about');
    if (window.location.hash !== '#about') {
      window.history.replaceState(null, '', '#about');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleViewAllNews = () => {
    setSelectedCategory('all');
    const el = document.getElementById('gallery-archive');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 overflow-x-hidden">
      <Header
        language={language}
        activePage={activePage}
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateAbout={navigateToAbout}
        onOpenRegister={() => handleOpenRegisterForEvent('')}
      />

      <main className="flex-1">
        {activePage === 'about' ? (
          <AboutUsPage
            language={language}
            onChangeLanguage={setLanguage}
            onNavigateHome={() => navigateToHomeSection('top')}
            onOpenRegister={() => handleOpenRegisterForEvent('')}
          />
        ) : (
          <>
            {/* Curved Arch Hero Banner */}
            <HeroBanner
              language={language}
              onChangeLanguage={setLanguage}
              activities={CULTURAL_ACTIVITIES}
              onSelectActivity={setActiveActivity}
            />

            {/* Recommended News Ribbon with Pointed Triangle Chevrons */}
            <NewsRibbon
              language={language}
              items={ribbonItems}
              onSelectActivity={setActiveActivity}
              onViewAllNews={handleViewAllNews}
            />

            {/* Primary 2-Column Museum-Inspired Editorial + Calendar Grid */}
            <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pb-14 sm:pb-18">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
                {/* Left Main Column: Featured Showcase Carousel + 3-Col Visual Photo Grid */}
                <div className="lg:col-span-8 min-w-0">
                  <FeaturedCarousel
                    language={language}
                    slides={featuredSlides}
                    onSelectActivity={setActiveActivity}
                  />

                  <ActivityGalleryGrid
                    language={language}
                    activities={CULTURAL_ACTIVITIES}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    onSelectActivity={setActiveActivity}
                  />
                </div>

                {/* Right Sidebar Column: Interactive Calendar + Upcoming Events Feed */}
                <div className="lg:col-span-4 min-w-0">
                  <EventCalendarSidebar
                    language={language}
                    scheduleItems={CALENDAR_SCHEDULE}
                    activities={CULTURAL_ACTIVITIES}
                    onSelectActivity={setActiveActivity}
                    onOpenRegisterForEvent={handleOpenRegisterForEvent}
                  />
                </div>
              </div>
            </section>

            {/* Past Activities Photo Chronicle */}
            <PastActivitiesSection
              language={language}
              activities={CULTURAL_ACTIVITIES}
              onSelectActivity={setActiveActivity}
            />

            {/* Redesigned Photographic Upcoming Events Schedule & Registration */}
            <UpcomingEventsSection
              language={language}
              scheduleItems={CALENDAR_SCHEDULE}
              activities={CULTURAL_ACTIVITIES}
              onSelectActivity={setActiveActivity}
              onOpenRegisterForEvent={handleOpenRegisterForEvent}
            />

            {/* Distilled Editorial Mission Statement for Đội Ánh Sao Việt */}
            <AboutTeamSection
              language={language}
              onOpenRegister={() => handleOpenRegisterForEvent('')}
              onNavigateAbout={navigateToAbout}
            />
          </>
        )}
      </main>

      <Footer
        language={language}
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateAbout={navigateToAbout}
      />

      {/* Photo Gallery & Editorial Story Reader Modal */}
      <ActivityDetailModal
        activity={activeActivity}
        language={language}
        onClose={() => setActiveActivity(null)}
        onOpenRegisterForEvent={handleOpenRegisterForEvent}
      />

      {/* Event Registration & Volunteer Modal */}
      <EventRegistrationModal
        isOpen={registerOpen}
        defaultEventTitle={registerEventTitle}
        language={language}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}

