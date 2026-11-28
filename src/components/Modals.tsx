import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CulturalActivity, Language } from '../types/cultural';
import { UI_COPY } from '../data/culturalData';
import { SafeImage } from './SafeImage';

interface ActivityDetailModalProps {
  activity: CulturalActivity | null;
  language: Language;
  onClose: () => void;
  onOpenRegisterForEvent: (eventTitle: string) => void;
}

export function ActivityDetailModal({
  activity,
  language,
  onClose,
  onOpenRegisterForEvent,
}: ActivityDetailModalProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const copy = UI_COPY[language];

  useEffect(() => {
    setPhotoIdx(0);
  }, [activity?.id]);

  useEffect(() => {
    if (!activity) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activity, onClose]);

  if (!activity) return null;

  const photos = activity.gallery;
  const activePhoto = photos[photoIdx] || photos[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/75 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-stone-300 shadow-2xl"
      >
        {/* Top Modal Header (+3px) */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-stone-200 px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="text-[15px] text-stone-600 uppercase tracking-wider truncate">
            {activity.displayDate} · {activity.location[language]}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.modal.close}
            className="w-9 h-9 flex items-center justify-center text-stone-600 hover:bg-stone-100 rounded cursor-pointer hover-pumpkin-item"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {/* Interactive Photo Gallery Viewer with 2px Pumpkin Border */}
          <div className="bg-stone-100 border border-stone-200">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-900 photo-pumpkin-frame">
              <SafeImage
                src={activePhoto.src}
                alt={activePhoto.caption[language]}
                className="w-full h-full object-cover"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length)
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/55 hover:bg-[#c45b08] text-white rounded-full transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoIdx((prev) => (prev + 1) % photos.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/55 hover:bg-[#c45b08] text-white rounded-full transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="p-2.5 bg-stone-50 border-t border-stone-200 flex items-center gap-2 overflow-x-auto">
                {photos.map((photo, idx) => (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`w-20 h-14 shrink-0 overflow-hidden border-2 transition-all cursor-pointer photo-pumpkin-frame ${
                      idx === photoIdx
                        ? 'border-[#e07000] opacity-100'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.caption[language]}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="mt-3 text-[15px] sm:text-base font-serif italic text-stone-600">
            {activePhoto.caption[language]}
          </p>

          {/* Editorial Title & Subtitle */}
          <div className="mt-6 pb-5 border-b border-stone-200">
            <h2
              id="activity-modal-title"
              className="font-sans text-[24px] font-bold leading-[1.4] text-stone-900 text-balance"
            >
              {activity.title[language]}
            </h2>
            <p className="mt-2.5 font-sans text-[17.6px] font-bold leading-[1.4] text-stone-700">
              {activity.subtitle[language]}
            </p>
          </div>

          {/* Museum Accession Metadata Grid (+3px) */}
          <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-stone-200 text-[15px]">
            <div>
              <dt className="text-stone-500 uppercase tracking-wider">
                {copy.modal.dateLabel}
              </dt>
              <dd className="mt-1 font-semibold text-stone-900 tabular-nums">
                {activity.displayDate}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500 uppercase tracking-wider">
                {copy.modal.locationLabel}
              </dt>
              <dd className="mt-1 font-semibold text-stone-900">
                {activity.location[language]}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500 uppercase tracking-wider">
                {copy.modal.participantsLabel}
              </dt>
              <dd className="mt-1 font-semibold text-stone-900 tabular-nums">
                {activity.metrics.participants}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500 uppercase tracking-wider">
                {copy.modal.formatLabel}
              </dt>
              <dd className="mt-1 font-semibold text-stone-900">
                {activity.metrics.format[language]}
              </dd>
            </div>
          </dl>

          {/* Body Narrative with Optimal Reading Measure & Drop Cap */}
          <div className="mt-6 max-w-prose space-y-4 font-sans text-[16px] font-normal leading-[1.8] text-stone-800">
            {activity.bodyParagraphs[language].map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-none first-letter:text-[#56381e]'
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="mt-8 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
            {activity.status === 'upcoming' ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRegisterForEvent(activity.title[language]);
                }}
                className="px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[3px] transition-all cursor-pointer"
              >
                {copy.sections.registerBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRegisterForEvent('');
                }}
                className="px-5 py-2.5 text-[15px] font-semibold text-[#56381e] border border-[#56381e] hover:border-[#e07000] hover:bg-amber-50/40 rounded-[3px] cursor-pointer hover-pumpkin-item"
              >
                {copy.nav.joinAction}
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-[15px] font-medium text-stone-700 bg-stone-100 hover:bg-amber-50 rounded-[3px] cursor-pointer hover-pumpkin-item"
            >
              {copy.modal.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface EventRegistrationModalProps {
  isOpen: boolean;
  defaultEventTitle: string;
  language: Language;
  onClose: () => void;
}

export function EventRegistrationModal({
  isOpen,
  defaultEventTitle,
  language,
  onClose,
}: EventRegistrationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [prefecture, setPrefecture] = useState('');
  const [role, setRole] = useState<'visitor' | 'volunteer' | 'performer'>('visitor');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const copy = UI_COPY[language];

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg('');
    }
  }, [isOpen, defaultEventTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !email.includes('@')) {
      setErrorMsg(
        language === 'vi'
          ? 'Vui lòng nhập đầy đủ họ tên và địa chỉ email hợp lệ.'
          : 'お名前と有効なメールアドレスをご入力ください。'
      );
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto border border-stone-300 shadow-2xl"
      >
        <div className="bg-[#483a2c] text-white px-5 py-4 flex items-center justify-between gap-4">
          <h2 id="register-modal-title" className="font-sans text-[17.6px] font-bold leading-[1.4]">
            {copy.modal.registerTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.modal.close}
            className="w-8 h-8 flex items-center justify-center text-stone-200 hover:text-[#f59e0b] hover:bg-white/10 rounded cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" aria-hidden="true" />
              <h3 className="mt-3 font-sans text-[24px] font-bold leading-[1.4] text-stone-900">
                {copy.modal.successTitle}
              </h3>
              <p className="mt-2 font-sans text-[16px] font-normal leading-[1.8] text-stone-600">
                {copy.modal.successBody}
              </p>
              {defaultEventTitle && (
                <div className="mt-4 bg-[#f7f4ee] border border-stone-200 p-3 text-[15px] text-stone-700">
                  {defaultEventTitle} · {fullName}
                  {prefecture.trim() ? ` (${prefecture.trim()})` : ''}
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer"
              >
                {copy.modal.close}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="font-sans text-[16px] font-normal leading-[1.8] text-stone-600">
                {copy.modal.registerSubtitle}
              </p>

              {defaultEventTitle && (
                <div className="bg-[#f7f4ee] border border-stone-200 px-3.5 py-2.5 text-[15px] font-medium text-stone-800">
                  {defaultEventTitle}
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 px-3 py-2 text-[15px]"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                  {copy.modal.fullName} *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-stone-300 px-3 py-2 text-base text-stone-900 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    {copy.modal.email} *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-stone-300 px-3 py-2 text-base text-stone-900 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    {copy.modal.prefecture}
                  </label>
                  <input
                    type="text"
                    value={prefecture}
                    onChange={(e) => setPrefecture(e.target.value)}
                    className="w-full border border-stone-300 px-3 py-2 text-base text-stone-900 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                  {copy.modal.roleLabel}
                </label>
                <select
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value as 'visitor' | 'volunteer' | 'performer')
                  }
                  className="w-full border border-stone-300 px-3 py-2 text-base text-stone-900 bg-white rounded-[3px] focus:outline-none focus:border-[#e07000]"
                >
                  <option value="visitor">{copy.modal.roleVisitor}</option>
                  <option value="volunteer">{copy.modal.roleVolunteer}</option>
                  <option value="performer">{copy.modal.rolePerformer}</option>
                </select>
              </div>

              <div>
                <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                  {copy.modal.noteLabel}
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full border border-stone-300 px-3 py-2 text-base text-stone-900 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-[15px] font-medium text-stone-600 cursor-pointer hover-pumpkin-item"
                >
                  {copy.modal.close}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] hover:scale-[1.03] rounded-[3px] transition-all cursor-pointer"
                >
                  {copy.modal.submitBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
