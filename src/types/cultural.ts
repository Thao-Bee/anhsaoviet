export type Language = 'vi' | 'ja' | 'en';

export type ActivityCategory =
  | 'all'
  | 'performance'
  | 'exhibition'
  | 'workshop'
  | 'community';

export type EventMarkerType = 'upcoming' | 'past' | 'rehearsal';

export interface LocalizedText {
  vi: string;
  ja: string;
  en: string;
}

export interface GalleryPhoto {
  src: string;
  caption: LocalizedText;
}

export interface CulturalActivity {
  id: string;
  slug: string;
  category: Exclude<ActivityCategory, 'all'>;
  categoryLabel: LocalizedText;
  status: 'completed' | 'upcoming';
  dateISO: string; // YYYY-MM-DD
  displayDate: string;
  location: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  bodyParagraphs: {
    vi: string[];
    ja: string[];
    en: string[];
  };
  coverImage: string;
  gallery: GalleryPhoto[];
  metrics: {
    participants: string;
    volunteers: string;
    format: LocalizedText;
  };
  featured?: boolean;
  published?: boolean;
  source?: 'cloud' | 'seed';
}

export interface CalendarScheduleItem {
  id: string;
  dateISO: string; // YYYY-MM-DD
  dayNumber: number;
  month: number; // 1-12
  year: number;
  type: EventMarkerType;
  title: LocalizedText;
  venue: LocalizedText;
  timeRange: string;
  admission: LocalizedText;
  linkedActivityId?: string;
}

export type PageView = 'home' | 'about' | 'admin';

export interface AdminAllowlistEntry {
  id: string;
  email: string;
  displayName: string;
  role: 'owner' | 'editor';
  addedByEmail: string;
}

export type TeamDepartment =
  | 'all'
  | 'leadership_hr'
  | 'content'
  | 'event_finance'
  | 'tech_logistics';

export interface TeamMember {
  id: string;
  order: number;
  name: string;
  furigana: string;
  role: LocalizedText;
  department: Exclude<TeamDepartment, 'all'>;
  affiliation: LocalizedText;
  yearOrStatus: LocalizedText;
  gender: 'male' | 'female';
  avatar: string;
  avatarPosition?: string;
  bio: LocalizedText;
  highlight?: boolean;
}

