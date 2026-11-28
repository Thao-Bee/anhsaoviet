import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ActivityCategory,
  CulturalActivity,
  Language,
  PageView,
} from './types/cultural';
import { CALENDAR_SCHEDULE, CULTURAL_ACTIVITIES } from './data/culturalData';
import { subscribeToPublishedPosts } from './lib/postsService';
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
import { AdminCmsPage } from './components/AdminCmsPage';
import { ActivityDetailModal, EventRegistrationModal } from './components/Modals';
import { Footer } from './components/Footer';

function resolveInitialPage(): PageView {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#about') return 'about';
  if (window.location.hash === '#admin') return 'admin';
  return 'home';
}

export default function App() {
  const [language, setLanguage] = useState<Language>('vi');
  const [activePage, setActivePage] = useState<PageView>(resolveInitialPage);
  const [cloudPosts, setCloudPosts] = useState<CulturalActivity[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('all');
  const [activeActivity, setActiveActivity] = useState<CulturalActivity | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerEventTitle, setRegisterEventTitle] = useState('');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const unsubscribe = subscribeToPublishedPosts((posts) => {
      setCloudPosts(posts);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#about') {
        setActivePage('about');
      } else if (window.location.hash === '#admin') {
        setActivePage('admin');
      } else if (window.location.hash) {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const hasCloudData = cloudPosts.length > 0;
  const activities = hasCloudData ? cloudPosts : CULTURAL_ACTIVITIES;

  const featuredSlides = useMemo(() => {
    const marked = activities.filter((item) => item.featured);
    return marked.length > 0 ? marked : activities.slice(0, 3);
  }, [activities]);

  const ribbonItems = useMemo(
    () => [
      ...activities.filter((a) => a.status === 'upcoming'),
      ...activities.filter((a) => a.status === 'completed').slice(0, 2),
    ],
    [activities]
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

  const navigateToAdmin = useCallback(() => {
    setActivePage('admin');
    if (window.location.hash !== '#admin') {
      window.history.replaceState(null, '', '#admin');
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
        onNavigateAdmin={navigateToAdmin}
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
        ) : activePage === 'admin' ? (
          <AdminCmsPage
            language={language}
            cloudPosts={cloudPosts}
            hasCloudData={hasCloudData}
            onNavigateHome={() => navigateToHomeSection('top')}
            onPreviewActivity={setActiveActivity}
          />
        ) : (
          <>
            {/* Curved Arch Hero Banner */}
            <HeroBanner
              language={language}
              onChangeLanguage={setLanguage}
              activities={activities}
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
                    activities={activities}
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
                    activities={activities}
                    onSelectActivity={setActiveActivity}
                    onOpenRegisterForEvent={handleOpenRegisterForEvent}
                  />
                </div>
              </div>
            </section>

            {/* Past Activities Photo Chronicle */}
            <PastActivitiesSection
              language={language}
              activities={activities}
              onSelectActivity={setActiveActivity}
            />

            {/* Redesigned Photographic Upcoming Events Schedule & Registration */}
            <UpcomingEventsSection
              language={language}
              scheduleItems={CALENDAR_SCHEDULE}
              activities={activities}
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
        onNavigateAdmin={navigateToAdmin}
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


