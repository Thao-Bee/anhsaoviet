import { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CalendarScheduleItem, CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';

interface EventCalendarSidebarProps {
  language: Language;
  scheduleItems: CalendarScheduleItem[];
  activities: CulturalActivity[];
  onSelectActivity: (activity: CulturalActivity) => void;
  onOpenRegisterForEvent: (eventTitle: string) => void;
}

interface MonthKey {
  year: number;
  month: number;
}

export function EventCalendarSidebar({
  language,
  scheduleItems,
  activities,
  onSelectActivity,
  onOpenRegisterForEvent,
}: EventCalendarSidebarProps) {
  const [activeMonth, setActiveMonth] = useState<MonthKey>(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  });
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const copy = UI_COPY[language];
  const { year, month } = activeMonth;

  const availableMonths = useMemo<MonthKey[]>(() => {
    const map = new Map<string, MonthKey>();
    const addKey = (y: number, m: number) => {
      const normDate = new Date(y, m - 1, 1);
      const ny = normDate.getFullYear();
      const nm = normDate.getMonth() + 1;
      map.set(`${ny}-${String(nm).padStart(2, '0')}`, { year: ny, month: nm });
    };

    const now = new Date();
    for (let offset = -1; offset <= 4; offset++) {
      addKey(now.getFullYear(), now.getMonth() + 1 + offset);
    }
    addKey(activeMonth.year, activeMonth.month);
    for (const item of scheduleItems) {
      addKey(item.year, item.month);
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, v]) => v);
  }, [activeMonth.month, activeMonth.year, scheduleItems]);

  const monthIdx = availableMonths.findIndex(
    (m) => m.year === year && m.month === month
  );

  const calendarCells = useMemo(() => {
    const firstDayJS = new Date(year, month - 1, 1).getDay();
    const mondayOffset = (firstDayJS + 6) % 7;
    const daysInMonth = new Date(year, month, 0).getDate();
    const totalCells = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;

    const cells: { day: number | null; items: CalendarScheduleItem[] }[] = [];
    for (let i = 0; i < totalCells; i++) {
      const day = i - mondayOffset + 1;
      if (day < 1 || day > daysInMonth) {
        cells.push({ day: null, items: [] });
      } else {
        const items = scheduleItems.filter(
          (item) => item.year === year && item.month === month && item.dayNumber === day
        );
        cells.push({ day, items });
      }
    }
    return cells;
  }, [month, scheduleItems, year]);

  const selectedDateItems = useMemo(() => {
    if (selectedDay === null) return [];
    return scheduleItems.filter(
      (item) =>
        item.year === year && item.month === month && item.dayNumber === selectedDay
    );
  }, [month, scheduleItems, selectedDay, year]);

  const upcomingFeedItems = useMemo(() => {
    return scheduleItems.filter((item) => item.type === 'upcoming');
  }, [scheduleItems]);

  const handleItemClick = (item: CalendarScheduleItem) => {
    if (item.linkedActivityId) {
      const found = activities.find((a) => a.id === item.linkedActivityId);
      if (found) {
        onSelectActivity(found);
        return;
      }
    }
    onOpenRegisterForEvent(item.title[language]);
  };

  const emptyFeedText =
    language === 'ja'
      ? '今後の予定はありません。'
      : 'Chưa có sự kiện sắp tới.';

  return (
    <aside className="flex flex-col gap-0 border border-stone-200 shadow-sm bg-white">
      {/* Top Half: Split Calendar */}
      <div className="grid grid-cols-12">
        {/* Left Taupe-Brown Month/Year Strip */}
        <div className="col-span-4 bg-[#57493c] text-white p-3.5 flex flex-col items-center justify-between text-center">
          <div className="w-full">
            <div className="text-[15px] tracking-widest text-stone-300 tabular-nums">
              {year}
            </div>
            <div className="mt-1 flex items-center justify-between gap-1">
              <button
                type="button"
                disabled={monthIdx <= 0}
                onClick={() => {
                  if (monthIdx > 0) {
                    setActiveMonth(availableMonths[monthIdx - 1]);
                    setSelectedDay(null);
                  }
                }}
                aria-label="Previous month"
                className="w-7 h-7 flex items-center justify-center rounded text-stone-200 hover:bg-white/10 hover:text-[#f59e0b] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-serif text-3xl sm:text-4xl font-medium leading-none tabular-nums">
                {month}
              </span>
              <button
                type="button"
                disabled={monthIdx === -1 || monthIdx >= availableMonths.length - 1}
                onClick={() => {
                  if (monthIdx >= 0 && monthIdx < availableMonths.length - 1) {
                    setActiveMonth(availableMonths[monthIdx + 1]);
                    setSelectedDay(null);
                  }
                }}
                aria-label="Next month"
                className="w-7 h-7 flex items-center justify-center rounded text-stone-200 hover:bg-white/10 hover:text-[#f59e0b] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <a
            href="#upcoming-events"
            className="mt-4 flex flex-col items-center gap-1.5 text-stone-200 hover-pumpkin-item group"
          >
            <div className="w-10 h-10 rounded-[3px] border border-stone-300/40 flex items-center justify-center group-hover:border-[#e07000] transition-colors">
              <CalendarIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="text-[15px] leading-tight font-medium">
              {copy.calendar.viewDetail}
            </span>
          </a>
        </div>

        {/* Right 7-Column Date Grid */}
        <div className="col-span-8 bg-white">
          <div className="grid grid-cols-7 bg-[#8c7a5b] text-white text-[14px] sm:text-[15px] font-semibold text-center">
            {copy.calendar.weekdays.map((dayName) => (
              <div key={dayName} className="py-2 border-l border-white/20 first:border-l-0">
                {dayName}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 text-[15px] tabular-nums">
            {calendarCells.map((cell, idx) => {
              if (!cell.day) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="h-10 border-t border-l border-stone-200 first:border-l-0 bg-stone-50/50"
                  />
                );
              }

              const hasRehearsal = cell.items.some((i) => i.type === 'rehearsal');
              const hasUpcoming = cell.items.some((i) => i.type === 'upcoming');
              const hasPast = cell.items.some((i) => i.type === 'past');
              const isSelected = selectedDay === cell.day;

              let bottomBarClass = '';
              if (hasUpcoming) {
                bottomBarClass = 'border-b-[3px] border-b-emerald-600';
              } else if (hasPast) {
                bottomBarClass = 'border-b-[3px] border-b-amber-500';
              }

              return (
                <button
                  key={`day-${cell.day}`}
                  type="button"
                  onClick={() => setSelectedDay(cell.day)}
                  className={`h-10 border-t border-l border-stone-200 flex items-center justify-center text-[15px] font-medium transition-all duration-150 relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e07000] ${bottomBarClass} ${
                    isSelected
                      ? 'bg-[#6d4f28] text-white font-semibold'
                      : hasRehearsal
                        ? 'bg-stone-200/85 text-stone-700 hover:bg-amber-50 hover:text-[#e07000] hover:scale-105'
                        : 'bg-white text-stone-800 hover:bg-amber-50 hover:text-[#e07000] hover:scale-105'
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Selected Date Info Strip */}
      {selectedDay !== null && (
        <div className="bg-[#f7f4ee] border-t border-stone-200 px-4 py-3 text-[15px]">
          <div className="font-semibold text-stone-800 tabular-nums">
            {copy.calendar.selectedDatePrefix} {selectedDay}/{month}/{year}
          </div>
          {selectedDateItems.length === 0 ? (
            <p className="text-stone-600 mt-1">{copy.calendar.noEventsOnDate}</p>
          ) : (
            <div className="mt-1.5 space-y-1.5">
              {selectedDateItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className="w-full text-left text-stone-800 flex items-start gap-2 cursor-pointer hover-pumpkin-item origin-left"
                >
                  <span
                    className={`w-1.5 h-4 mt-1 shrink-0 ${
                      item.type === 'upcoming'
                        ? 'bg-emerald-600'
                        : item.type === 'past'
                          ? 'bg-amber-500'
                          : 'bg-stone-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="underline underline-offset-2 decoration-stone-300 hover:decoration-[#e07000]">
                    {item.title[language]}{' '}
                    <span className="whitespace-nowrap tabular-nums">({item.timeRange})</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bottom Half: Dark Umber Upcoming Events Feed */}
      <div className="bg-[#483a2c] text-stone-100 p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
            <h3 className="font-sans text-[17.6px] font-bold leading-[1.4] tracking-wide text-white">
              {copy.calendar.upcomingFeedTitle}
            </h3>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[15px] text-stone-200">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-stone-300 inline-block" aria-hidden="true" />
                {copy.calendar.legendRehearsal}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-amber-500 inline-block" aria-hidden="true" />
                {copy.calendar.legendPast}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-3.5 bg-emerald-500 inline-block" aria-hidden="true" />
                {copy.calendar.legendUpcoming}
              </span>
            </div>
          </div>

          {upcomingFeedItems.length === 0 ? (
            <p className="mt-4 text-[15px] text-stone-300">{emptyFeedText}</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {upcomingFeedItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleItemClick(item)}
                    className="w-full text-left group flex items-start gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e07000] rounded"
                  >
                    <span
                      className="w-1.5 h-4 mt-1.5 shrink-0 bg-emerald-500"
                      aria-hidden="true"
                    />
                    <div className="text-[15px] sm:text-base leading-relaxed transition-all duration-150 group-hover:scale-[1.02] origin-left">
                      <span className="font-semibold text-amber-200 tabular-nums mr-1.5">
                        [{String(item.dayNumber).padStart(2, '0')}/
                        {String(item.month).padStart(2, '0')}]
                      </span>
                      <span className="text-stone-100 group-hover:text-[#f59e0b] group-hover:underline underline-offset-2 transition-colors">
                        {item.title[language]}
                      </span>
                      <span className="block text-[15px] text-stone-300/90 mt-0.5">
                        {item.venue[language]} · {item.timeRange}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
