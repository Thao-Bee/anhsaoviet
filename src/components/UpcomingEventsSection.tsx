import { ArrowRight, Clock, MapPin } from 'lucide-react';
import type { CalendarScheduleItem, CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface UpcomingEventsSectionProps {
  language: Language;
  scheduleItems: CalendarScheduleItem[];
  activities: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
  onOpenRegisterForEvent: (eventTitle: string) => void;
}

export function UpcomingEventsSection({
  language,
  scheduleItems,
  activities,
  onSelectActivity,
  onOpenRegisterForEvent,
}: UpcomingEventsSectionProps) {
  const copy = UI_COPY[language];
  const upcomingItems = scheduleItems.filter((item) => item.type === 'upcoming');

  if (upcomingItems.length === 0) return null;

  const [leadEvent, ...restEvents] = upcomingItems;

  const sortedByDate = [...upcomingItems].sort((a, b) =>
    a.dateISO.localeCompare(b.dateISO)
  );
  const firstEv = sortedByDate[0];
  const lastEv = sortedByDate[sortedByDate.length - 1];
  const formatMonthYear = (ev: CalendarScheduleItem) =>
    `${String(ev.month).padStart(2, '0')}/${ev.year}`;
  const dateRangeLabel =
    formatMonthYear(firstEv) === formatMonthYear(lastEv)
      ? formatMonthYear(firstEv)
      : `${formatMonthYear(firstEv)} – ${formatMonthYear(lastEv)}`;

  const getLinkedActivity = (item: CalendarScheduleItem) =>
    item.linkedActivityId
      ? activities.find((a) => a.id === item.linkedActivityId)
      : undefined;

  const monthShortLabel = (month: number) =>
    language === 'ja' ? `${month}月` : `THÁNG ${month}`;

  const leadLinked = getLinkedActivity(leadEvent);

  return (
    <section id="upcoming-events" className="bg-grid-light py-14 sm:py-18">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-[15px] uppercase tracking-widest text-emerald-800 font-semibold">
              {copy.sections.upcomingLabel}
            </p>
            <h2 className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900 mt-1.5 text-balance">
              {copy.sections.upcomingTitle}
            </h2>
            <p className="font-sans text-[16px] font-normal leading-[1.8] text-stone-600 mt-2.5">
              {copy.sections.upcomingSubtitle}
            </p>
          </div>
          <div className="text-[15px] text-stone-500 tabular-nums shrink-0">
            {dateRangeLabel}
          </div>
        </div>

        {/* 1. Lead Visual Spotlight Card */}
        {leadLinked && (
          <article className="mt-8 border border-stone-200 bg-[#faf8f4] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden group">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-stone-900 overflow-hidden photo-pumpkin-frame">
              <button
                type="button"
                onClick={() => onSelectActivity(leadLinked)}
                className="block w-full h-full cursor-pointer focus-visible:outline-none"
                aria-label={leadEvent.title[language]}
              >
                <SafeImage
                  src={leadLinked.coverImage}
                  alt={leadEvent.title[language]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15"
                />
              </button>

              {/* Architectural Date Plaque */}
              <div className="absolute top-4 left-4 bg-[#3d2817]/95 text-white px-4 py-2.5 text-center shadow-md">
                <div className="font-serif text-2xl sm:text-3xl font-semibold leading-none tabular-nums">
                  {String(leadEvent.dayNumber).padStart(2, '0')}
                </div>
                <div className="text-sm tracking-widest text-amber-200 mt-1">
                  {monthShortLabel(leadEvent.month)}
                </div>
              </div>

              {/* Bottom-left Admission strip */}
              <div className="absolute bottom-4 left-0 bg-emerald-900/90 text-white px-4 py-1.5 text-[15px] font-medium">
                {leadEvent.admission[language]}
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900 text-balance">
                  <button
                    type="button"
                    onClick={() => onSelectActivity(leadLinked)}
                    className="text-left cursor-pointer hover-pumpkin-item origin-left"
                  >
                    {leadEvent.title[language]}
                  </button>
                </h3>
                <p className="mt-3 font-sans text-[16px] font-normal leading-[1.8] text-stone-600">
                  {leadLinked.summary[language]}
                </p>

                <div className="mt-5 pt-4 border-t border-stone-200/80 space-y-2 text-[15px] text-stone-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#785c34] shrink-0 mt-1" aria-hidden="true" />
                    <span>{leadEvent.venue[language]}</span>
                  </div>
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Clock className="w-4 h-4 text-[#785c34] shrink-0" aria-hidden="true" />
                    <span>{leadEvent.timeRange}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200/80 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenRegisterForEvent(leadEvent.title[language])}
                  className="px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[3px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.sections.registerBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectActivity(leadLinked)}
                  className="inline-flex items-center gap-1.5 text-[15px] font-medium text-stone-700 underline underline-offset-4 cursor-pointer whitespace-nowrap hover-pumpkin-item origin-left"
                >
                  <span>{copy.sections.readMoreBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        {/* 2. Photographic 2-Column Visual Grid for Remaining Upcoming Events */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {restEvents.map((ev) => {
            const linked = getLinkedActivity(ev);
            return (
              <article
                key={ev.id}
                className="border border-stone-200 bg-white overflow-hidden flex flex-col justify-between group transition-colors"
              >
                <div>
                  {/* Photographic Card Header with 2px Pumpkin Hover Border */}
                  <div className="relative aspect-[16/10] w-full bg-stone-200 overflow-hidden photo-pumpkin-frame">
                    {linked ? (
                      <button
                        type="button"
                        onClick={() => onSelectActivity(linked)}
                        className="block w-full h-full cursor-pointer"
                        aria-label={ev.title[language]}
                      >
                        <SafeImage
                          src={linked.coverImage}
                          alt={ev.title[language]}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
                        />
                      </button>
                    ) : null}

                    {/* Top-left Date Plaque */}
                    <div className="absolute top-3.5 left-3.5 bg-[#3d2817]/95 text-white px-3.5 py-2 text-center shadow-sm">
                      <div className="font-serif text-xl sm:text-2xl font-semibold leading-none tabular-nums">
                        {String(ev.dayNumber).padStart(2, '0')}
                      </div>
                      <div className="text-[13px] tracking-widest text-amber-200 mt-0.5">
                        {monthShortLabel(ev.month)}
                      </div>
                    </div>

                    {/* Bottom-left Venue Overlay (+3px) */}
                    <div className="absolute bottom-3 left-0 bg-stone-950/85 backdrop-blur-[1px] text-white px-3.5 py-1.5 text-[15px] font-medium max-w-[92%] truncate flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                      <span className="truncate">{ev.venue[language]}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[15px] text-stone-600 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#785c34]" aria-hidden="true" />
                        {ev.timeRange}
                      </span>
                      <span className="font-medium text-emerald-800">
                        {ev.admission[language]}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-sans text-[17.6px] font-bold leading-[1.4] text-stone-900 text-balance">
                      {linked ? (
                        <button
                          type="button"
                          onClick={() => onSelectActivity(linked)}
                          className="text-left cursor-pointer hover-pumpkin-item origin-left"
                        >
                          {ev.title[language]}
                        </button>
                      ) : (
                        ev.title[language]
                      )}
                    </h3>

                    {linked && (
                      <p className="mt-2 font-sans text-[16px] font-normal leading-[1.8] text-stone-600 line-clamp-2">
                        {linked.summary[language]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenRegisterForEvent(ev.title[language])}
                    className="px-4 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[3px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copy.sections.registerBtn}
                  </button>

                  {linked && (
                    <button
                      type="button"
                      onClick={() => onSelectActivity(linked)}
                      className="inline-flex items-center gap-1 text-[15px] font-medium text-stone-700 underline underline-offset-4 cursor-pointer whitespace-nowrap hover-pumpkin-item origin-right"
                    >
                      <span>{copy.sections.readMoreBtn}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
