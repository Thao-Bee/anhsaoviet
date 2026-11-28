import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  Pause,
  Play,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import type { Language, TeamMember } from '../types/cultural';
import { OFFICIAL_TEAM_STORY, UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface AboutUsPageProps {
  language: Language;
  members: TeamMember[];
  displayTotalCount: number;
  onChangeLanguage: (lang: Language) => void;
  onNavigateHome: () => void;
  onOpenRegister: () => void;
}

type DeckSlot = 'left' | 'center' | 'right';

function shuffleMembers(list: TeamMember[]): TeamMember[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function CardBackFace() {
  return (
    <div
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
      }}
      className="absolute inset-0 rounded-[8px] bg-[#3d2817] border-2 border-[#8f7546] shadow-lg overflow-hidden select-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #f4d293 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative h-full w-full p-3 flex flex-col">
        <div className="flex-1 border border-[#d4b075]/55 rounded-[4px] flex flex-col items-center justify-center p-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#d4b075]/75 bg-[#fdfbf4] p-0.5 shadow-md">
            <img
              src="/assets/aistudio/9f250b5cbe66716eb459158dfbba9b6f_79cff553.jpeg"
              alt="Ánh Sao Việt"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <span className="mt-4 font-serif text-xs sm:text-sm tracking-[0.22em] uppercase text-[#f4d293]/90 font-semibold">
            Ánh Sao Việt
          </span>
          <span className="mt-1.5 w-10 h-px bg-[#d4b075]/50" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function AboutUsPage({
  language,
  members,
  displayTotalCount,
  onChangeLanguage,
  onNavigateHome,
  onOpenRegister,
}: AboutUsPageProps) {
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);
  const [deckIndex, setDeckIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isCenterHovered, setIsCenterHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );
  const [shuffledDeck, setShuffledDeck] = useState<TeamMember[]>([]);
  const suppressLeaveFlipRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const copy = UI_COPY[language];
  const about = copy.aboutPage;
  const story = OFFICIAL_TEAM_STORY[language];

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const leader = useMemo(
    () => members.find((m) => m.highlight) ?? members[0] ?? null,
    [members]
  );

  const otherMembers = useMemo(() => {
    if (!leader) return members;
    return members.filter((m) => m.id !== leader.id);
  }, [members, leader]);

  const otherIdsKey = useMemo(
    () => otherMembers.map((m) => m.id).join('|'),
    [otherMembers]
  );

  // Shuffle remaining members randomly whenever the roster membership changes
  useEffect(() => {
    setShuffledDeck(shuffleMembers(otherMembers));
    setDeckIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otherIdsKey]);

  // Keep current deck items synced if details/images of existing members were edited
  const syncedDeck = useMemo(() => {
    if (shuffledDeck.length === 0) return otherMembers;
    const byId = new Map(otherMembers.map((m) => [m.id, m]));
    return shuffledDeck.map((m) => byId.get(m.id)).filter(Boolean) as TeamMember[];
  }, [otherMembers, shuffledDeck]);

  const deckLength = syncedDeck.length;
  const safeDeckIndex = deckLength > 0 ? deckIndex % deckLength : 0;

  const visibleRing = useMemo(() => {
    if (deckLength === 0) return [] as { member: TeamMember; slot: DeckSlot; index: number }[];
    if (deckLength === 1) {
      return [{ member: syncedDeck[0], slot: 'center' as DeckSlot, index: 0 }];
    }
    if (deckLength === 2) {
      const nextIdx = (safeDeckIndex + 1) % 2;
      return [
        { member: syncedDeck[nextIdx], slot: 'right' as DeckSlot, index: nextIdx },
        { member: syncedDeck[safeDeckIndex], slot: 'center' as DeckSlot, index: safeDeckIndex },
      ];
    }
    const leftIdx = (safeDeckIndex - 1 + deckLength) % deckLength;
    const rightIdx = (safeDeckIndex + 1) % deckLength;
    return [
      { member: syncedDeck[leftIdx], slot: 'left' as DeckSlot, index: leftIdx },
      { member: syncedDeck[rightIdx], slot: 'right' as DeckSlot, index: rightIdx },
      { member: syncedDeck[safeDeckIndex], slot: 'center' as DeckSlot, index: safeDeckIndex },
    ];
  }, [syncedDeck, deckLength, safeDeckIndex]);

  const handleNextCard = useCallback(() => {
    if (deckLength <= 1) return;
    setFlipDirection(1);
    setDeckIndex((prev) => (prev + 1) % deckLength);
  }, [deckLength]);

  const handlePrevCard = useCallback(() => {
    if (deckLength <= 1) return;
    setFlipDirection(-1);
    setDeckIndex((prev) => (prev - 1 + deckLength) % deckLength);
  }, [deckLength]);

  const handleReshuffle = () => {
    setFlipDirection(1);
    setShuffledDeck(shuffleMembers(otherMembers));
    setDeckIndex(0);
  };

  // Auto-reveal every 3 seconds; pauses on center hover or modal open, resets timer after each flip
  useEffect(() => {
    if (!isAutoPlaying || deckLength <= 1 || activeMember || isCenterHovered) return;
    const timer = window.setInterval(() => {
      handleNextCard();
    }, 3000);
    return () => window.clearInterval(timer);
  }, [
    isAutoPlaying,
    deckLength,
    activeMember,
    isCenterHovered,
    safeDeckIndex,
    handleNextCard,
  ]);

  const modalRoster = useMemo(
    () => (leader ? [leader, ...syncedDeck] : syncedDeck),
    [leader, syncedDeck]
  );

  useEffect(() => {
    if (!activeMember) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMember(null);
      } else if (e.key === 'ArrowRight') {
        const idx = modalRoster.findIndex((m) => m.id === activeMember.id);
        if (idx >= 0) {
          setActiveMember(modalRoster[(idx + 1) % modalRoster.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = modalRoster.findIndex((m) => m.id === activeMember.id);
        if (idx >= 0) {
          setActiveMember(
            modalRoster[(idx - 1 + modalRoster.length) % modalRoster.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMember, modalRoster]);

  const langOptions: { code: Language; short: string; label: string }[] = [
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
    { code: 'ja', short: 'JA', label: '日本語' },
  ];

  const handleCycleModalMember = (direction: -1 | 1) => {
    if (!activeMember || modalRoster.length === 0) return;
    const currentIndex = modalRoster.findIndex((m) => m.id === activeMember.id);
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + modalRoster.length) % modalRoster.length;
    setActiveMember(modalRoster[nextIndex]);
  };

  return (
    <div className="bg-grid-light text-stone-900">
      {/* Top Editorial About Banner */}
      <section className="bg-grid-cream border-b border-stone-200 pt-7 pb-12 sm:pt-10 sm:pb-16">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
          {/* Breadcrumb + Direct Language Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-200/90">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[15px] text-stone-600"
            >
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover-pumpkin-item origin-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] rounded"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{about.breadcrumbHome}</span>
              </button>
              <span className="text-stone-400" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#56381e]">{about.breadcrumbAbout}</span>
            </nav>

            <div
              className="inline-flex items-center bg-white border border-stone-300 rounded-[3px] p-0.5 shadow-2xs"
              role="group"
              aria-label={copy.hero.languageButton}
            >
              <Globe className="w-4 h-4 text-[#8f7546] mx-2 hidden sm:block" aria-hidden="true" />
              {langOptions.map((opt) => {
                const isActive = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onChangeLanguage(opt.code)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-[15px] font-medium rounded-[2px] transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#56381e] text-white'
                        : 'text-stone-700 hover:text-[#e07000]'
                    }`}
                  >
                    <span className="sm:hidden">{opt.short}</span>
                    <span className="hidden sm:inline">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Title & Summary Metrics */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-sans text-[24px] sm:text-[32px] font-bold leading-[1.4] text-stone-900 text-balance">
                {about.title}
              </h1>
              <p className="mt-3 font-sans text-[16px] font-normal leading-[1.8] text-stone-700 max-w-2xl">
                {about.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mt-2 lg:mt-0">
                {/* Overlapping Orange Corner Tag */}
                <span className="absolute -top-3 left-3 z-10 bg-[#e07000] text-white px-2.5 py-0.5 text-[12px] font-bold tracking-wide rounded-[2px] shadow-xs select-none">
                  {about.statsCurrentBadge}
                </span>

                <div className="grid grid-cols-3 border border-stone-300/90 bg-white divide-x divide-stone-200 rounded-[4px] shadow-xs">
                  {/* Box 1: Member count including leader */}
                  <div className="p-3.5 sm:p-4 text-center flex flex-col justify-center">
                    <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#56381e] tabular-nums">
                      {displayTotalCount}
                    </div>
                    <div className="mt-1 text-sm sm:text-[15px] text-stone-600 leading-snug">
                      {about.statsMembersLabel}
                    </div>
                  </div>

                  {/* Box 2: Trực thuộc (top) / Hội người Việt Kobe (bottom) */}
                  <div className="p-3.5 sm:p-4 text-center flex flex-col justify-center">
                    <div className="text-sm sm:text-[15px] text-stone-600 leading-snug">
                      {about.statsHubsLabel}
                    </div>
                    <div className="mt-1 font-serif text-base sm:text-lg font-semibold text-[#56381e] leading-snug">
                      {about.statsHubsValue}
                    </div>
                  </div>

                  {/* Box 3: Ngày thành lập (top) / 24/11/2026 (bottom) */}
                  <div className="p-3.5 sm:p-4 text-center flex flex-col justify-center">
                    <div className="text-sm sm:text-[15px] text-stone-600 leading-snug">
                      {about.statsDivisionsLabel}
                    </div>
                    <div className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#56381e] tabular-nums leading-snug">
                      {about.statsFoundedValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Team Story & Direction */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
        <div className="border-b border-stone-200 pb-5">
          <p className="text-[15px] uppercase tracking-[0.16em] text-[#8f7546] font-semibold">
            {story.sectionEyebrow}
          </p>
          <h2 className="mt-1.5 font-sans text-[24px] font-bold leading-[1.4] text-stone-900 text-balance">
            {story.sectionTitle}
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
          {story.cards.map((card) => (
            <article
              key={card.index}
              className="bg-[#faf8f4] border border-stone-200 rounded-[4px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="font-serif italic text-lg text-[#8f7546] tabular-nums">
                  {card.index}
                </div>
                <h3 className="mt-1.5 font-sans text-[17.6px] font-bold leading-[1.4] text-stone-900">
                  {card.title}
                </h3>
                <p className="mt-3 font-sans text-[16px] font-normal leading-[1.8] text-stone-700">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Members Section: Heading -> Leader Full Horizontal Row -> Playing-Card Fan Deck */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="pb-5 border-b border-stone-200">
          <h2 className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900">
            {about.rosterTitle}
          </h2>
        </div>

        {/* 1. Full Horizontal Row for Leader */}
        {leader && (
          <div className="mt-8 bg-[#fdfbf7] border border-stone-200 rounded-[4px] overflow-hidden shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <button
                type="button"
                onClick={() => setActiveMember(leader)}
                className="md:col-span-4 lg:col-span-4 relative bg-stone-200 photo-pumpkin-frame overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
                aria-label={leader.name}
              >
                <div className="aspect-square md:aspect-auto md:h-full w-full">
                  <SafeImage
                    src={leader.avatar}
                    alt={leader.name}
                    className={`w-full h-full object-cover ${leader.avatarPosition ?? 'object-top'}`}
                  />
                </div>
              </button>

              <div className="md:col-span-8 lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-[15px] uppercase tracking-[0.14em] text-[#c45b08] font-semibold">
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{about.leaderSpotlightEyebrow}</span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900">
                    <button
                      type="button"
                      onClick={() => setActiveMember(leader)}
                      className="text-left hover-pumpkin-item origin-left cursor-pointer"
                    >
                      {leader.name}
                    </button>
                  </h3>
                  <span className="text-[15px] sm:text-base text-stone-500 font-medium">
                    {leader.furigana}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[15px] text-stone-700 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#8f7546]" aria-hidden="true" />
                    <span>
                      {leader.affiliation[language]} · {leader.yearOrStatus[language]}
                    </span>
                  </span>
                  <span className="text-stone-300" aria-hidden="true">
                    |
                  </span>
                  <span className="text-[#56381e] font-semibold">{leader.role[language]}</span>
                </div>

                <blockquote className="mt-5 font-serif text-lg sm:text-xl text-stone-800 leading-relaxed text-balance">
                  {about.leaderMessage}
                </blockquote>

                <p className="mt-3.5 font-sans text-[16px] font-normal leading-[1.8] text-stone-600">
                  {leader.bio[language]}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. Cyclic 3-Card Rotating Deck (2 Face-Down Back Cards + 1 Face-Up Center Card) */}
        {deckLength > 0 && (
          <div className="mt-10">
            <div className="relative max-w-[920px] mx-auto px-2 sm:px-14">
              {/* Left Navigation Button */}
              {deckLength > 1 && (
                <button
                  type="button"
                  onClick={handlePrevCard}
                  aria-label={about.deckPrevLabel}
                  className="absolute left-0 sm:left-1 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 inline-flex items-center justify-center bg-white/95 hover:bg-[#56381e] text-[#56381e] hover:text-white border border-stone-300 hover:border-[#56381e] rounded-[4px] shadow-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Right Navigation Button */}
              {deckLength > 1 && (
                <button
                  type="button"
                  onClick={handleNextCard}
                  aria-label={about.deckNextLabel}
                  className="absolute right-0 sm:right-1 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-12 sm:h-12 inline-flex items-center justify-center bg-white/95 hover:bg-[#56381e] text-[#56381e] hover:text-white border border-stone-300 hover:border-[#56381e] rounded-[4px] shadow-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}

              {/* 3-Card Cyclic Motion Stage */}
              <div
                className="relative h-[490px] sm:h-[520px] flex items-center justify-center overflow-hidden"
                style={{ perspective: 1400 }}
              >
                <AnimatePresence
                  initial={false}
                  custom={{
                    dir: flipDirection,
                    sideX: isDesktop ? 178 : 58,
                    reduced: Boolean(prefersReducedMotion),
                  }}
                >
                  {visibleRing.map(({ member, slot, index }) => {
                    const isCenter = slot === 'center';
                    const sideX = isDesktop ? 178 : 58;
                    const targetX =
                      slot === 'center' ? 0 : slot === 'left' ? -sideX : sideX;
                    const targetY = isCenter ? 0 : 20;
                    const targetRotate =
                      slot === 'center' ? 0 : slot === 'left' ? -8.5 : 8.5;
                    const targetScale = isCenter ? 1 : 0.89;
                    const targetZ = isCenter ? 30 : 15;
                    const targetRotateY =
                      slot === 'center' ? 0 : slot === 'left' ? -180 : 180;

                    return (
                      <motion.div
                        key={member.id}
                        custom={{
                          dir: flipDirection,
                          sideX,
                          reduced: Boolean(prefersReducedMotion),
                        }}
                        variants={{
                          enter: (c: { dir: 1 | -1; sideX: number; reduced: boolean }) =>
                            c.reduced
                              ? { opacity: 0 }
                              : {
                                  x: (c.sideX + 52) * (c.dir > 0 ? 1 : -1),
                                  y: 34,
                                  rotate: c.dir > 0 ? 13 : -13,
                                  scale: 0.82,
                                  opacity: 0,
                                  zIndex: 5,
                                },
                          center: {
                            x: targetX,
                            y: targetY,
                            rotate: targetRotate,
                            scale: targetScale,
                            opacity: 1,
                            zIndex: targetZ,
                          },
                          exit: (c: { dir: 1 | -1; sideX: number; reduced: boolean }) =>
                            c.reduced
                              ? { opacity: 0 }
                              : {
                                  x: (c.sideX + 52) * (c.dir > 0 ? -1 : 1),
                                  y: 34,
                                  rotate: c.dir > 0 ? -13 : 13,
                                  scale: 0.82,
                                  opacity: 0,
                                  zIndex: 5,
                                },
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.15 }
                            : {
                                duration: 0.62,
                                ease: [0.22, 1, 0.36, 1],
                              }
                        }
                        onMouseEnter={() => {
                          if (isCenter) {
                            suppressLeaveFlipRef.current = false;
                            setIsCenterHovered(true);
                          }
                        }}
                        onMouseLeave={() => {
                          if (!isCenter) return;
                          setIsCenterHovered(false);
                          if (
                            isAutoPlaying &&
                            deckLength > 1 &&
                            !activeMember &&
                            !suppressLeaveFlipRef.current
                          ) {
                            handleNextCard();
                          }
                        }}
                        className="absolute w-[258px] sm:w-[336px] h-[445px] sm:h-[475px]"
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        <motion.div
                          initial={false}
                          animate={{ rotateY: prefersReducedMotion ? 0 : targetRotateY }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.15 }
                              : {
                                  duration: 0.62,
                                  ease: [0.22, 1, 0.36, 1],
                                }
                          }
                          className="relative w-full h-full"
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                          {/* FRONT FACE: Member Card */}
                          <button
                            type="button"
                            onClick={() => {
                              if (isCenter) {
                                suppressLeaveFlipRef.current = true;
                                setActiveMember(member);
                              } else if (slot === 'left') {
                                handlePrevCard();
                              } else {
                                handleNextCard();
                              }
                            }}
                            aria-label={member.name}
                            style={{
                              backfaceVisibility: 'hidden',
                              WebkitBackfaceVisibility: 'hidden',
                            }}
                            className={`group absolute inset-0 w-full h-full text-left bg-white border-2 rounded-[8px] overflow-hidden flex flex-col transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] ${
                              isCenter
                                ? 'border-[#8f7546] hover:border-[#e07000] shadow-xl'
                                : 'border-stone-300 shadow-md pointer-events-none'
                            }`}
                          >
                            {/* Portrait */}
                            <div className="relative h-[215px] sm:h-[240px] w-full overflow-hidden bg-stone-100 photo-pumpkin-frame shrink-0">
                              <SafeImage
                                src={member.avatar}
                                alt={member.name}
                                className={`w-full h-full object-cover ${
                                  member.avatarPosition ?? 'object-top'
                                } transition-transform duration-500 group-hover:scale-105`}
                              />

                              <span className="absolute top-3 left-3 bg-[#fbf8f1]/95 text-[#3e2a19] border border-[#8f7546]/60 px-2.5 py-0.5 text-xs font-serif font-bold tabular-nums rounded-[2px] shadow-xs">
                                {String(index + 1).padStart(2, '0')} /{' '}
                                {String(deckLength).padStart(2, '0')}
                              </span>
                            </div>

                            {/* Concise Member Info */}
                            <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-h-0">
                              <div className="min-h-0">
                                <div className="font-sans text-[12px] sm:text-[13px] font-bold leading-[1.4] uppercase tracking-wide text-[#c45b08] truncate">
                                  {member.role[language]}
                                </div>

                                <h3 className="mt-1 font-sans text-[17.6px] font-bold leading-[1.35] text-stone-900 group-hover:text-[#e07000] transition-colors truncate">
                                  {member.name}
                                </h3>

                                <p className="mt-0.5 text-[13px] sm:text-[14px] text-stone-500 font-medium truncate">
                                  {member.furigana}
                                </p>

                                <div className="mt-2 pt-2 border-t border-stone-100 flex items-center gap-1.5 text-[13px] sm:text-[14px] text-stone-700 font-medium">
                                  <GraduationCap
                                    className="w-4 h-4 text-[#8f7546] shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">
                                    {member.affiliation[language]} ·{' '}
                                    {member.yearOrStatus[language]}
                                  </span>
                                </div>

                                <p className="mt-2 font-sans text-[14px] sm:text-[15px] font-normal leading-[1.6] text-stone-600 line-clamp-2 sm:line-clamp-3">
                                  {member.bio[language]}
                                </p>
                              </div>

                              <div className="pt-2 flex items-center justify-between text-[13px] font-bold text-[#56381e] group-hover:text-[#e07000] transition-colors shrink-0">
                                <span>{about.viewBioLabel}</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                              </div>
                            </div>
                          </button>

                          {/* BACK FACE: Ánh Sao Việt Playing Card Back */}
                          <CardBackFace />

                          {/* Clickable side-card overlay when card is face-down */}
                          {!isCenter && (
                            <button
                              type="button"
                              onClick={slot === 'left' ? handlePrevCard : handleNextCard}
                              aria-label={
                                slot === 'left' ? about.deckPrevLabel : about.deckNextLabel
                              }
                              style={{ transform: 'rotateY(180deg)' }}
                              className="absolute inset-0 z-10 w-full h-full bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000] rounded-[8px]"
                            />
                          )}
                        </motion.div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Auto-Reveal Toggle & Shuffle Controls */}
            {deckLength > 1 && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold leading-[1.4] border rounded-[3px] transition-colors cursor-pointer ${
                    isAutoPlaying
                      ? 'bg-[#56381e] border-[#56381e] text-white hover:bg-[#c45b08] hover:border-[#c45b08]'
                      : 'bg-white border-stone-300 text-stone-700 hover:border-[#e07000]'
                  }`}
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>{about.deckPauseLabel}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>{about.deckAutoPlayLabel}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReshuffle}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold leading-[1.4] text-stone-700 bg-white border border-stone-300 hover:border-[#e07000] rounded-[3px] hover-pumpkin-item cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>{about.deckShuffleLabel}</span>
                </button>
              </div>
            )}

            {/* Quick Member Avatar Strip */}
            {deckLength > 1 && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {syncedDeck.map((member, idx) => {
                  const isCurrent = idx === safeDeckIndex;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => {
                        setFlipDirection(idx >= safeDeckIndex ? 1 : -1);
                        setDeckIndex(idx);
                      }}
                      title={member.name}
                      aria-label={member.name}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#e07000] scale-110 shadow-sm'
                          : 'border-stone-300 opacity-65 hover:opacity-100 hover:border-[#8f7546]'
                      }`}
                    >
                      <SafeImage
                        src={member.avatar}
                        alt={member.name}
                        className={`w-full h-full object-cover ${
                          member.avatarPosition ?? 'object-top'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Bottom Join & Return CTA */}
      <section className="bg-grid-cream border-t border-stone-200 py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900 text-balance">
            {about.ctaTitle}
          </h2>
          <p className="mt-3 font-sans text-[16px] font-normal leading-[1.8] text-stone-600 max-w-2xl mx-auto">
            {about.ctaSubtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onOpenRegister}
              className="px-7 py-3 text-[15px] sm:text-base font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[3px] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#e07000]"
            >
              {about.ctaButton}
            </button>

            <button
              type="button"
              onClick={onNavigateHome}
              className="px-6 py-3 text-[15px] sm:text-base font-medium text-stone-800 bg-white border border-stone-300 hover:border-[#e07000] rounded-[3px] hover-pumpkin-item cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
            >
              {about.backToHome}
            </button>
          </div>
        </div>
      </section>

      {/* Member Detail Profile Modal */}
      {activeMember && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activeMember.name}
          onClick={() => setActiveMember(null)}
        >
          <div
            className="bg-white w-full max-w-2xl rounded-[4px] overflow-hidden shadow-2xl my-auto border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#f7f4ee] border-b border-stone-200">
              <div className="text-[15px] font-semibold uppercase tracking-wider text-[#8f7546]">
                {activeMember.role[language]}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCycleModalMember(-1)}
                  aria-label="Previous member"
                  className="w-9 h-9 inline-flex items-center justify-center border border-stone-300 bg-white rounded-[3px] text-stone-700 hover:border-[#e07000] hover-pumpkin-item cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCycleModalMember(1)}
                  aria-label="Next member"
                  className="w-9 h-9 inline-flex items-center justify-center border border-stone-300 bg-white rounded-[3px] text-stone-700 hover:border-[#e07000] hover-pumpkin-item cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMember(null)}
                  aria-label={copy.modal.close}
                  className="ml-1 w-9 h-9 inline-flex items-center justify-center text-stone-600 hover:text-[#e07000] hover:bg-stone-200/70 rounded-[3px] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 bg-stone-100 photo-pumpkin-frame overflow-hidden">
                <div className="aspect-square sm:aspect-auto sm:h-full w-full">
                  <SafeImage
                    src={activeMember.avatar}
                    alt={activeMember.name}
                    className={`w-full h-full object-cover ${
                      activeMember.avatarPosition ?? 'object-top'
                    }`}
                  />
                </div>
              </div>

              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-[17.6px] font-bold leading-[1.4] text-stone-900">
                    {activeMember.name}
                  </h3>
                  <p className="mt-1 text-[15px] text-stone-500 font-medium">
                    {activeMember.furigana}
                  </p>

                  <dl className="mt-5 space-y-2.5 text-[15px] border-y border-stone-200 py-4">
                    <div className="flex justify-between gap-3">
                      <dt className="text-stone-500">{about.roleLabel}:</dt>
                      <dd className="font-semibold text-[#56381e] text-right">
                        {activeMember.role[language]}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-stone-500">{about.affiliationLabel}:</dt>
                      <dd className="font-medium text-stone-900 text-right">
                        {activeMember.affiliation[language]} · {activeMember.yearOrStatus[language]}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 font-sans text-[16px] font-normal leading-[1.8] text-stone-700">
                    {activeMember.bio[language]}
                  </p>
                </div>

                <div className="mt-6 pt-3 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMember(null);
                      onOpenRegister();
                    }}
                    className="px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer"
                  >
                    {copy.nav.joinAction}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
