import { ArrowRight } from 'lucide-react';
import type { Language } from '../types/cultural';
import { TEAM_DIVISIONS, UI_COPY } from '../data/culturalData';

interface AboutTeamSectionProps {
  language: Language;
  onOpenRegister: () => void;
  onNavigateAbout: () => void;
}

export function AboutTeamSection({
  language,
  onOpenRegister,
  onNavigateAbout,
}: AboutTeamSectionProps) {
  const copy = UI_COPY[language];

  const signatureMark =
    language === 'vi'
      ? 'Thành lập 24/11 (Ngày Văn hóa Việt Nam) · Trực thuộc Hội Người Việt Kobe'
      : language === 'ja'
        ? '11月24日（ベトナム文化の日）設立 · 神戸ベトナム人協会所属'
        : 'Founded Nov 24 (Vietnam Culture Day) · Affiliated with Vietnamese Association in Kobe';

  return (
    <section
      id="about-team"
      className="bg-[#f8f5ef] border-t border-stone-200 py-16 sm:py-24"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
        {/* Centered Distilled Typographic Manifesto */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 text-[15px] uppercase tracking-[0.2em] text-[#785c34] font-semibold">
            <span className="h-px w-8 sm:w-12 bg-[#b59d76]" aria-hidden="true" />
            <span>{copy.sections.aboutTitle}</span>
            <span className="h-px w-8 sm:w-12 bg-[#b59d76]" aria-hidden="true" />
          </div>

          <blockquote className="mt-6 font-serif text-2xl sm:text-3xl lg:text-[38px] font-medium text-stone-900 leading-[1.45] tracking-[-0.01em] text-balance">
            “{copy.sections.aboutSubtitle}”
          </blockquote>

          <p className="mt-5 text-[15px] tracking-wider text-stone-600 tabular-nums">
            {signatureMark}
          </p>
        </div>

        {/* Hairline Bronze Divider */}
        <div className="w-24 h-px bg-[#8f7546] mx-auto my-12" aria-hidden="true" />

        {/* Unboxed 4-Pillar Editorial Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-stone-300/80">
          {TEAM_DIVISIONS.map((div) => (
            <div
              key={div.index}
              className="lg:px-7 first:lg:pl-0 last:lg:pr-0 group transition-colors"
            >
              <div className="font-serif italic text-lg text-[#8f7546] group-hover:text-[#e07000] transition-colors tabular-nums">
                {div.index}
              </div>
              <h3 className="mt-1.5 font-serif text-xl sm:text-[22px] font-semibold text-stone-900 group-hover:text-[#e07000] group-hover:scale-[1.03] origin-left transition-all duration-150">
                {div.title[language]}
              </h3>
              <p className="mt-2.5 text-[15px] sm:text-base text-stone-600 leading-relaxed">
                {div.description[language]}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Centered Editorial Invitation + Link to 13 Team Members */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onNavigateAbout}
            className="inline-flex items-center gap-2 px-6 py-3 text-[15px] sm:text-base font-semibold text-[#56381e] bg-white border border-[#8f7546] hover:border-[#e07000] rounded-[3px] hover-pumpkin-item cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#e07000]"
          >
            <span>{copy.modal.aboutTeamCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenRegister}
            className="inline-flex items-center justify-center px-7 py-3 text-[15px] sm:text-base font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[3px] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#e07000]"
          >
            {copy.nav.joinAction}
          </button>
        </div>
      </div>
    </section>
  );
}

