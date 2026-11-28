import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Language, TeamDepartment, TeamMember } from '../types/cultural';
import { OFFICIAL_TEAM_STORY, TEAM_MEMBERS, UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface AboutUsPageProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigateHome: () => void;
  onOpenRegister: () => void;
}

const DEPARTMENT_ORDER: TeamDepartment[] = [
  'all',
  'leadership_hr',
  'content',
  'event_finance',
  'tech_logistics',
];

export function AboutUsPage({
  language,
  onChangeLanguage,
  onNavigateHome,
  onOpenRegister,
}: AboutUsPageProps) {
  const [selectedDept, setSelectedDept] = useState<TeamDepartment>('all');
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  const copy = UI_COPY[language];
  const about = copy.aboutPage;
  const story = OFFICIAL_TEAM_STORY[language];

  const leader = useMemo(
    () => TEAM_MEMBERS.find((m) => m.highlight) ?? TEAM_MEMBERS[0],
    []
  );

  const filteredMembers = useMemo(() => {
    if (selectedDept === 'all') return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter((m) => m.department === selectedDept);
  }, [selectedDept]);

  useEffect(() => {
    if (!activeMember) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMember(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredMembers.findIndex((m) => m.id === activeMember.id);
        if (idx >= 0) {
          setActiveMember(filteredMembers[(idx + 1) % filteredMembers.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredMembers.findIndex((m) => m.id === activeMember.id);
        if (idx >= 0) {
          setActiveMember(
            filteredMembers[(idx - 1 + filteredMembers.length) % filteredMembers.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMember, filteredMembers]);

  const langOptions: { code: Language; short: string; label: string }[] = [
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
    { code: 'ja', short: 'JA', label: '日本語' },
    { code: 'en', short: 'EN', label: 'English' },
  ];

  const handleCycleMember = (direction: -1 | 1) => {
    if (!activeMember || filteredMembers.length === 0) return;
    const currentIndex = filteredMembers.findIndex((m) => m.id === activeMember.id);
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + filteredMembers.length) % filteredMembers.length;
    setActiveMember(filteredMembers[nextIndex]);
  };

  return (
    <div className="bg-white text-stone-900">
      {/* Top Editorial About Banner */}
      <section className="bg-[#f8f5ef] border-b border-stone-200 pt-7 pb-12 sm:pt-10 sm:pb-16">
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
              <div className="text-[15px] uppercase tracking-[0.18em] text-[#8f7546] font-semibold">
                {about.eyebrow}
              </div>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-stone-900 leading-[1.2] text-balance">
                {about.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl">
                {about.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 border border-stone-300/90 bg-white divide-x divide-stone-200 rounded-[4px] shadow-xs">
                <div className="p-3.5 sm:p-4 text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#56381e] tabular-nums">
                    13
                  </div>
                  <div className="mt-1 text-sm sm:text-[15px] text-stone-600 leading-snug">
                    {about.statsMembersLabel}
                  </div>
                </div>
                <div className="p-3.5 sm:p-4 text-center">
                  <div className="font-serif text-lg sm:text-xl font-semibold text-[#56381e] leading-8">
                    {about.statsHubsValue}
                  </div>
                  <div className="mt-1 text-sm sm:text-[15px] text-stone-600 leading-snug">
                    {about.statsHubsLabel}
                  </div>
                </div>
                <div className="p-3.5 sm:p-4 text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#56381e] tabular-nums">
                    24/11
                  </div>
                  <div className="mt-1 text-sm sm:text-[15px] text-stone-600 leading-snug">
                    {about.statsDivisionsLabel}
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
          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 text-balance">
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
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-stone-900 leading-snug">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15px] sm:text-base text-stone-700 leading-relaxed">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 bg-[#f8f5ef] border border-stone-200 rounded-[4px] p-6 sm:p-8">
          <blockquote className="font-serif text-lg sm:text-xl text-stone-800 leading-relaxed text-center max-w-4xl mx-auto text-balance">
            “{story.livingCultureNote}”
          </blockquote>

          <div className="mt-6 pt-5 border-t border-stone-300/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-[15px]">
            {story.contacts.map((item) => (
              <div
                key={item.label}
                className="bg-white border border-stone-200/90 rounded-[3px] px-4 py-3"
              >
                <div className="text-xs uppercase tracking-wider text-[#8f7546] font-semibold">
                  {item.label}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-medium text-[#56381e] underline underline-offset-4 decoration-stone-300 hover:decoration-[#e07000] hover-pumpkin-item origin-left break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <div className="mt-1 font-medium text-stone-900 break-all">
                    {item.value}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Team Leader Spotlight */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-12 sm:pt-14">
        <div className="bg-[#fdfbf7] border border-stone-200 rounded-[4px] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-4 lg:col-span-4 relative bg-stone-200 photo-pumpkin-frame overflow-hidden">
              <div className="aspect-square md:aspect-auto md:h-full w-full">
                <SafeImage
                  src={leader.avatar}
                  alt={leader.name}
                  className={`w-full h-full object-cover ${leader.avatarPosition ?? 'object-top'}`}
                />
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[15px] uppercase tracking-[0.14em] text-[#c45b08] font-semibold">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{about.leaderSpotlightEyebrow}</span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                  {leader.name}
                </h2>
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

              <p className="mt-3.5 text-[15px] sm:text-base text-stone-600 leading-relaxed">
                {leader.bio[language]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13 Members Roster Section */}
      <section className="max-w-[1180px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-stone-200">
          <div>
            <div className="flex items-center gap-2 text-[15px] uppercase tracking-[0.16em] text-[#8f7546] font-semibold">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>
                {filteredMembers.length} {about.memberCountUnit}
              </span>
            </div>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              {about.rosterTitle}
            </h2>
            <p className="mt-1.5 text-[15px] sm:text-base text-stone-600 max-w-2xl">
              {about.rosterSubtitle}
            </p>
          </div>

          {/* Department Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Team departments">
            {DEPARTMENT_ORDER.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3.5 py-2 text-[15px] font-medium rounded-[3px] border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#56381e] text-white border-[#56381e]'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-[#e07000] hover-pumpkin-item'
                  }`}
                >
                  {about.departments[dept]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Cards Grid: iOS (1 col) -> iPad (2 cols) -> Laptop (3 cols) -> PC (4 cols) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {filteredMembers.map((member, index) => (
            <button
              key={member.id}
              type="button"
              onClick={() => setActiveMember(member)}
              className="group text-left bg-white border border-stone-200 hover:border-[#e07000] rounded-[4px] overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e07000]"
            >
              {/* Clean Portrait Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-stone-100 photo-pumpkin-frame">
                <SafeImage
                  src={member.avatar}
                  alt={member.name}
                  className={`w-full h-full object-cover ${
                    member.avatarPosition ?? 'object-top'
                  } transition-transform duration-500 group-hover:scale-105`}
                />

                {/* Subtle Editorial Number Plaque (Upper Left) */}
                <span className="absolute top-2.5 left-2.5 bg-[#fbf8f1]/95 text-[#3e2a19] border border-[#8f7546]/50 px-2.5 py-0.5 text-sm font-serif font-semibold tabular-nums shadow-xs">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[15px] font-semibold text-[#c45b08] tracking-wide">
                    {member.role[language]}
                  </div>

                  <h3 className="mt-1 font-serif text-xl font-semibold text-stone-900 group-hover:text-[#e07000] transition-colors">
                    {member.name}
                  </h3>

                  <p className="mt-0.5 text-[15px] text-stone-500 font-medium">
                    {member.furigana}
                  </p>

                  <div className="mt-2.5 pt-2.5 border-t border-stone-100 flex items-center gap-1.5 text-[15px] text-stone-700 font-medium">
                    <GraduationCap
                      className="w-4 h-4 text-[#8f7546] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {member.affiliation[language]} · {member.yearOrStatus[language]}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[15px] text-stone-600 leading-relaxed line-clamp-3">
                    {member.bio[language]}
                  </p>
                </div>

                <div className="mt-4 pt-2 flex items-center justify-between text-[15px] font-semibold text-[#56381e] group-hover:text-[#e07000] transition-colors">
                  <span>{about.viewBioLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Join & Return CTA */}
      <section className="bg-[#f8f5ef] border-t border-stone-200 py-12 sm:py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 text-balance">
            {about.ctaTitle}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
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
                  onClick={() => handleCycleMember(-1)}
                  aria-label="Previous member"
                  className="w-9 h-9 inline-flex items-center justify-center border border-stone-300 bg-white rounded-[3px] text-stone-700 hover:border-[#e07000] hover-pumpkin-item cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCycleMember(1)}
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
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">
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

                  <p className="mt-4 text-[15px] sm:text-base text-stone-700 leading-relaxed">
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
