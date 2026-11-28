import heroCulturalHall from '../assets/images/hero_cultural_hall_1794791997898.jpg';
import aodaiTokyoFestival from '../assets/images/aodai_tokyo_festival_1794791998719.jpg';
import lotusDanceStage from '../assets/images/lotus_dance_stage_1794792001013.jpg';
import bambooDanceExchange from '../assets/images/bamboo_dance_exchange_1794792001461.jpg';
import nonlaCraftWorkshop from '../assets/images/nonla_craft_workshop_1794792001364.jpg';
import vietnamHeritageBooth from '../assets/images/vietnam_heritage_booth_1794792002440.jpg';
import traditionalDanTranh from '../assets/images/traditional_dan_tranh_1794792002516.jpg';
import memberLeaderYen from '../assets/images/member_leader_yen_1794976945991.jpg';
import memberMaleHr from '../assets/images/member_male_hr_1794976946609.jpg';
import memberFemaleContent from '../assets/images/member_female_content_1794976947160.jpg';
import memberFemaleEvent from '../assets/images/member_female_event_1794976948091.jpg';
import memberMaleCoder from '../assets/images/member_male_coder_1794976948779.jpg';
import memberFemaleLogistics from '../assets/images/member_female_logistics_1794976947800.jpg';
import memberFemaleContentTwo from '../assets/images/member_female_content_two_1794977023378.jpg';
import memberFemaleHrTwo from '../assets/images/member_female_hr_two_1794977021414.jpg';
import memberFemaleFinanceEvent from '../assets/images/member_female_finance_event_1794977023253.jpg';
import memberMaleContentFreshman from '../assets/images/member_male_content_freshman_1794977024639.jpg';

import type {
  ActivityCategory,
  CalendarScheduleItem,
  CulturalActivity,
  Language,
  TeamDepartment,
  TeamMember,
} from '../types/cultural';

export const HERO_IMAGE = heroCulturalHall;

export const UI_COPY: Record<
  Language,
  {
    brandName: string;
    brandTag: string;
    nav: {
      home: string;
      news: string;
      pastActivities: string;
      upcomingEvents: string;
      about: string;
      joinAction: string;
    };
    hero: {
      searchButton: string;
      searchPlaceholder: string;
      languageButton: string;
      subheadline: string;
    };
    ribbon: {
      label: string;
      allNews: string;
    };
    calendar: {
      viewDetail: string;
      upcomingFeedTitle: string;
      legendRehearsal: string;
      legendPast: string;
      legendUpcoming: string;
      weekdays: string[];
      selectedDatePrefix: string;
      noEventsOnDate: string;
    };
    sections: {
      galleryTitle: string;
      gallerySubtitle: string;
      pastTitle: string;
      pastSubtitle: string;
      upcomingTitle: string;
      upcomingSubtitle: string;
      aboutTitle: string;
      aboutSubtitle: string;
      registerBtn: string;
      readMoreBtn: string;
      photosCountSuffix: string;
      completedLabel: string;
      upcomingLabel: string;
    };
    categories: Record<ActivityCategory, string>;
    modal: {
      close: string;
      galleryHint: string;
      locationLabel: string;
      dateLabel: string;
      participantsLabel: string;
      volunteersLabel: string;
      formatLabel: string;
      registerTitle: string;
      registerSubtitle: string;
      fullName: string;
      email: string;
      prefecture: string;
      roleLabel: string;
      roleVisitor: string;
      roleVolunteer: string;
      rolePerformer: string;
      noteLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      aboutTeamCta: string;
    };
    aboutPage: {
      breadcrumbHome: string;
      breadcrumbAbout: string;
      eyebrow: string;
      title: string;
      subtitle: string;
      backToHome: string;
      statsMembersLabel: string;
      statsHubsLabel: string;
      statsHubsValue: string;
      statsDivisionsLabel: string;
      leaderSpotlightEyebrow: string;
      leaderMessage: string;
      rosterTitle: string;
      rosterSubtitle: string;
      departments: Record<TeamDepartment, string>;
      memberCountUnit: string;
      affiliationLabel: string;
      roleLabel: string;
      viewBioLabel: string;
      ctaTitle: string;
      ctaSubtitle: string;
      ctaButton: string;
    };
    footer: {
      mission: string;
      quickLinks: string;
      contact: string;
      copyright: string;
      adminCms: string;
    };
  }
> = {
  vi: {
    brandName: 'Đội Ánh Sao Việt',
    brandTag: 'Trực thuộc Hội Người Việt Kobe',
    nav: {
      home: 'Trang chủ',
      news: 'Tin nổi bật',
      pastActivities: 'Hoạt động đã làm',
      upcomingEvents: 'Sự kiện sắp tới',
      about: 'Giới thiệu',
      joinAction: 'Đăng ký tham gia',
    },
    hero: {
      searchButton: 'Tìm kiếm',
      searchPlaceholder: 'Tìm sự kiện, hoạt động, địa điểm...',
      languageButton: 'Ngôn ngữ',
      subheadline:
        'Học hỏi – Sáng tạo – Lan tỏa giá trị văn hóa Việt Nam tại Nhật Bản · Trực thuộc Hội Người Việt Kobe',
    },
    ribbon: {
      label: 'Tin nổi bật',
      allNews: 'Tất cả tin tức',
    },
    calendar: {
      viewDetail: 'Lịch chi tiết',
      upcomingFeedTitle: 'Sự kiện sắp tới',
      legendRehearsal: 'Lịch tập',
      legendPast: 'Đã tổ chức',
      legendUpcoming: 'Sự kiện tới',
      weekdays: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      selectedDatePrefix: 'Hoạt động ngày',
      noEventsOnDate: 'Không có lịch sự kiện công khai trong ngày này.',
    },
    sections: {
      galleryTitle: 'Hình ảnh hoạt động & Chuyên mục',
      gallerySubtitle:
        'Lưu giữ khoảnh khắc workshop trải nghiệm, triển lãm theo chủ đề và giao lưu cộng đồng Việt – Nhật qua từng ống kính.',
      pastTitle: 'Biên niên hoạt động đã thực hiện',
      pastSubtitle:
        'Tổng hợp các hoạt động văn hóa, workshop trải nghiệm và triển lãm song ngữ tiêu biểu của Đội Văn hóa Ánh Sao Việt.',
      upcomingTitle: 'Sự kiện sắp diễn ra tại Nhật Bản',
      upcomingSubtitle:
        'Khám phá lịch trình các workshop trải nghiệm, triển lãm chủ đề và đêm giao lưu văn hóa sắp tới để đăng ký tham dự.',
      aboutTitle: 'Sứ mệnh Đội Văn hóa “Ánh Sao Việt”',
      aboutSubtitle:
        'Học hỏi – Sáng tạo – Lan tỏa: cùng tìm hiểu, gìn giữ và đưa nét đẹp văn hóa Việt Nam đến gần hơn với cộng đồng quốc tế và kiều bào tại Nhật Bản.',
      registerBtn: 'Đăng ký tham dự',
      readMoreBtn: 'Xem phóng sự ảnh',
      photosCountSuffix: 'ảnh tư liệu',
      completedLabel: 'Đã tổ chức',
      upcomingLabel: 'Sắp diễn ra',
    },
    categories: {
      all: 'Tất cả',
      performance: 'Biểu diễn nghệ thuật',
      exhibition: 'Triển lãm & Di sản',
      workshop: 'Workshop thủ công',
      community: 'Giao lưu cộng đồng',
    },
    modal: {
      close: 'Đóng',
      galleryHint: 'Chọn ảnh bên dưới để xem kích thước lớn kèm chú thích',
      locationLabel: 'Địa điểm',
      dateLabel: 'Thời gian',
      participantsLabel: 'Lượt tham dự',
      volunteersLabel: 'Thành viên đội',
      formatLabel: 'Hình thức',
      registerTitle: 'Đăng ký tham dự / Đồng hành',
      registerSubtitle:
        'Điền thông tin để tham gia workshop, sự kiện hoặc kết nối đồng hành cùng Đội Văn hóa Ánh Sao Việt.',
      fullName: 'Họ và tên',
      email: 'Địa chỉ Email',
      prefecture: 'Khu vực tại Nhật (VD: Kobe, Osaka)',
      roleLabel: 'Vai trò tham gia',
      roleVisitor: 'Khách tham dự sự kiện / Workshop',
      roleVolunteer: 'Tình nguyện viên hỗ trợ',
      rolePerformer: 'Đồng hành cùng Đội Ánh Sao Việt',
      noteLabel: 'Lời nhắn thêm (tuỳ chọn)',
      submitBtn: 'Xác nhận đăng ký',
      successTitle: 'Đăng ký thành công',
      successBody:
        'Ban điều phối Đội Văn hóa Ánh Sao Việt đã ghi nhận thông tin của bạn và sẽ liên hệ phản hồi qua email.',
      aboutTeamCta: 'Xem giới thiệu đội & 13 thành viên',
    },
    aboutPage: {
      breadcrumbHome: 'Trang chủ',
      breadcrumbAbout: 'Giới thiệu',
      eyebrow: 'Trực thuộc Hội Người Việt Kobe · Thành lập ngày 24/11',
      title: 'Đội Văn hóa “Ánh Sao Việt”',
      subtitle:
        'Chúng mình là những người con Việt Nam đang sinh sống và học tập tại Nhật Bản, cùng chung mong muốn tìm hiểu, gìn giữ và đưa nét đẹp văn hóa quê hương đến gần hơn với cộng đồng quốc tế và kiều bào.',
      backToHome: '← Quay lại Trang chủ',
      statsMembersLabel: 'Thành viên nòng cốt',
      statsHubsLabel: 'Trực thuộc & Địa bàn',
      statsHubsValue: 'Hội Người Việt Kobe',
      statsDivisionsLabel: 'Ngày thành lập',
      leaderSpotlightEyebrow: 'Trưởng nhóm điều phối',
      leaderMessage:
        '“Mỗi thành viên của đội như một ngôi sao nhỏ trên bầu trời Nhật Bản — tỏa sáng theo cách riêng nhưng luôn hướng về cội nguồn để tạo nên chòm sao rực rỡ mang bản sắc Việt.”',
      rosterTitle: 'Đội ngũ 13 Thành viên Ánh Sao Việt',
      rosterSubtitle:
        'Những bạn trẻ đầy nhiệt huyết từ Đại học Kobe, Đại học Khoa học Lưu thông (UMDS) và hậu phương tại Việt Nam.',
      departments: {
        all: 'Tất cả (13)',
        leadership_hr: 'Điều hành & HR',
        content: 'Ban Content',
        event_finance: 'Event & Kế toán',
        tech_logistics: 'Coder & Hậu cần',
      },
      memberCountUnit: 'thành viên',
      affiliationLabel: 'Đơn vị / Trường',
      roleLabel: 'Vai trò',
      viewBioLabel: 'Xem giới thiệu',
      ctaTitle: 'Cùng chúng mình kết nối và lan tỏa văn hóa Việt!',
      ctaSubtitle:
        'Dù bạn là người Việt xa xứ nhớ thanh âm quê nhà hay bạn bè Nhật Bản tò mò về dải đất hình chữ S, Ánh Sao Việt luôn sẵn sàng lắng nghe và đồng hành cùng bạn.',
      ctaButton: 'Kết nối & Đăng ký tham gia',
    },
    footer: {
      mission:
        'Đội Văn hóa Ánh Sao Việt (trực thuộc Hội Người Việt Kobe) — Học hỏi, sáng tạo và lan tỏa những giá trị văn hóa Việt Nam tại Nhật Bản.',
      quickLinks: 'Chuyên mục chính',
      contact: 'Liên hệ & Kênh chính thức',
      copyright: '© 2026 Đội Văn hóa Ánh Sao Việt · Hội Người Việt Kobe — Học hỏi · Sáng tạo · Lan tỏa.',
      adminCms: 'Quản trị CMS',
    },
  },
  ja: {
    brandName: 'アッシュ・サオ・ベト',
    brandTag: '神戸ベトナム人協会 所属',
    nav: {
      home: 'ホーム',
      news: 'お知らせ',
      pastActivities: '活動実績',
      upcomingEvents: '今後のイベント',
      about: '団体概要',
      joinAction: '参加申込',
    },
    hero: {
      searchButton: 'キーワード検索',
      searchPlaceholder: 'イベント名・地域を検索...',
      languageButton: 'Language',
      subheadline: '日本でベトナム文化の価値を、共に学び、創り、伝えていきます。',
    },
    ribbon: {
      label: 'おすすめ情報',
      allNews: 'お知らせ一覧',
    },
    calendar: {
      viewDetail: 'カレンダー詳細',
      upcomingFeedTitle: '近日開催のイベント',
      legendRehearsal: '練習日',
      legendPast: '開催済',
      legendUpcoming: '開催予定',
      weekdays: ['月', '火', '水', '木', '金', '土', '日'],
      selectedDatePrefix: '選択日：',
      noEventsOnDate: 'この日の公開イベント予定はありません。',
    },
    sections: {
      galleryTitle: 'フォトアーカイブ・特集',
      gallerySubtitle:
        'ワークショップやテーマ別展示など、日本とベトナムのコミュニティをつなぐ活動の記録をご紹介します。',
      pastTitle: 'これまでの主な文化活動',
      pastSubtitle:
        'すべてのコンテンツをベトナム語・日本語の二か国語で発信し、文化を「生きた営み」として伝えてきた歩みです。',
      upcomingTitle: '今後のイベントスケジュール',
      upcomingSubtitle:
        '体験型ワークショップやテーマ別展示の開催日時・会場をご確認のうえ、ぜひお申し込みください。',
      aboutTitle: 'アッシュ・サオ・ベトの活動方針',
      aboutSubtitle:
        '「学ぶ・創る・伝える」— 一つひとつの体験と、人と人との心のつながりの中でベトナム文化の素晴らしさを広げます。',
      registerBtn: '参加予約する',
      readMoreBtn: '写真レポートを見る',
      photosCountSuffix: '枚の写真',
      completedLabel: '実施済',
      upcomingLabel: '開催予定',
    },
    categories: {
      all: 'すべて',
      performance: '伝統舞踊・音楽',
      exhibition: '展示・遺産',
      workshop: '体験教室',
      community: '地域交流',
    },
    modal: {
      close: '閉じる',
      galleryHint: 'サムネイルをクリックして写真を切り替えられます',
      locationLabel: '会場',
      dateLabel: '日時',
      participantsLabel: '来場者数',
      volunteersLabel: '運営スタッフ',
      formatLabel: '開催形式',
      registerTitle: 'イベント参加・交流申込',
      registerSubtitle: 'ワークショップ体験、展示観覧、または協力・応援のお申し込みフォームです。',
      fullName: 'お名前',
      email: 'メールアドレス',
      prefecture: 'お住まいの地域（例：神戸市・関西）',
      roleLabel: '参加区分',
      roleVisitor: '一般観覧・ワークショップ参加',
      roleVolunteer: '運営ボランティア',
      rolePerformer: '文化チームとの連携・応援',
      noteLabel: 'メッセージ（任意）',
      submitBtn: '申し込む',
      successTitle: '受付が完了しました',
      successBody:
        'ご登録ありがとうございます。折り返しアッシュ・サオ・ベトよりメールにてご案内をお送りいたします。',
      aboutTeamCta: 'チーム紹介・13名のメンバーを見る',
    },
    aboutPage: {
      breadcrumbHome: 'ホーム',
      breadcrumbAbout: '団体概要',
      eyebrow: '神戸ベトナム人協会所属 · 11月24日（ベトナム文化の日）設立',
      title: 'ベトナム文化チーム「アッシュ・サオ・ベト」',
      subtitle:
        '私たちは日本で暮らし、学ぶベトナム人です。「自国の文化を学び、守り、その美しさを国際コミュニティや同胞の皆さんに届けたい」という願いを持って集まりました。',
      backToHome: '← ホームへ戻る',
      statsMembersLabel: 'コアメンバー',
      statsHubsLabel: '所属団体',
      statsHubsValue: '神戸ベトナム人協会',
      statsDivisionsLabel: '設立記念日',
      leaderSpotlightEyebrow: '代表・リーダー',
      leaderMessage:
        '「一人ひとりは日本の空に輝く小さな星。それぞれの輝き方をしながらも故郷に心を向け、みんなで力を合わせてベトナムの魅力を届ける明るい星座を作りたいと願っています。」',
      rosterTitle: 'アッシュ・サオ・ベトを支える13名のメンバー',
      rosterSubtitle:
        '神戸大学・流通科学大学を中心に、企画・広報・運営・技術・後方支援を担うメンバーをご紹介します。',
      departments: {
        all: 'すべて (13)',
        leadership_hr: '代表・HR',
        content: 'コンテンツ',
        event_finance: 'イベント・会計',
        tech_logistics: '技術・後方支援',
      },
      memberCountUnit: '名',
      affiliationLabel: '所属',
      roleLabel: '担当',
      viewBioLabel: 'プロフィールを見る',
      ctaTitle: '私たちとつながりませんか！',
      ctaSubtitle:
        '詳しく知らなくても大丈夫です。少しのときめき、小さな関心があれば十分。一緒に語り合い、美しい物語を紡いでいきましょう。',
      ctaButton: '参加・お問い合わせ',
    },
    footer: {
      mission:
        'ベトナム文化チーム アッシュ・サオ・ベト（神戸ベトナム人協会所属）— 日本でベトナム文化の価値を、共に学び、創り、伝えていきます。',
      quickLinks: 'メニュー',
      contact: 'お問い合わせ・公式SNS',
      copyright: '© 2026 アッシュ・サオ・ベト (Ánh Sao Việt) · 学ぶ・創る・伝える #Kobe',
      adminCms: 'CMS管理',
    },
  },
  en: {
    brandName: 'Anh Sao Viet',
    brandTag: 'Vietnamese Association in Kobe',
    nav: {
      home: 'Home',
      news: 'Featured News',
      pastActivities: 'Past Activities',
      upcomingEvents: 'Upcoming Events',
      about: 'About Us',
      joinAction: 'Join / RSVP',
    },
    hero: {
      searchButton: 'Search',
      searchPlaceholder: 'Search events, workshops, exhibitions...',
      languageButton: 'Language',
      subheadline:
        'Learn – Create – Share Vietnamese cultural heritage in Japan · Under the Vietnamese Association in Kobe',
    },
    ribbon: {
      label: 'Highlights',
      allNews: 'All Updates',
    },
    calendar: {
      viewDetail: 'Full Calendar',
      upcomingFeedTitle: 'Upcoming Events',
      legendRehearsal: 'Rehearsal',
      legendPast: 'Past Event',
      legendUpcoming: 'Upcoming',
      weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      selectedDatePrefix: 'Schedule for',
      noEventsOnDate: 'No public cultural events scheduled on this date.',
    },
    sections: {
      galleryTitle: 'Photo Stories & Curated Features',
      gallerySubtitle:
        'Documenting our bilingual hands-on workshops, themed exhibitions, and Vietnam–Japan community exchanges.',
      pastTitle: 'Chronicle of Completed Activities',
      pastSubtitle:
        'Highlights from our cultural workshops and bilingual exhibitions led by the Anh Sao Viet Cultural Team.',
      upcomingTitle: 'Upcoming Events in Japan',
      upcomingSubtitle:
        'Explore dates, venues, and reserve your spot for upcoming themed exhibitions and craft workshops.',
      aboutTitle: 'Mission of Anh Sao Viet',
      aboutSubtitle:
        'Learn – Create – Share: preserving Vietnam’s living heritage and bringing it closer to international communities and overseas Vietnamese in Japan.',
      registerBtn: 'Reserve Spot',
      readMoreBtn: 'View Photo Story',
      photosCountSuffix: 'photos',
      completedLabel: 'Completed',
      upcomingLabel: 'Upcoming',
    },
    categories: {
      all: 'All',
      performance: 'Performing Arts',
      exhibition: 'Heritage & Booths',
      workshop: 'Craft Workshops',
      community: 'Community Exchange',
    },
    modal: {
      close: 'Close',
      galleryHint: 'Select a thumbnail below to inspect each archival photograph',
      locationLabel: 'Venue',
      dateLabel: 'Date',
      participantsLabel: 'Attendance',
      volunteersLabel: 'Team Size',
      formatLabel: 'Program Type',
      registerTitle: 'Event Registration & Volunteer Form',
      registerSubtitle:
        'Reserve your spot for an upcoming workshop or connect with Anh Sao Viet Cultural Team.',
      fullName: 'Full Name',
      email: 'Email Address',
      prefecture: 'City / Area in Japan (e.g., Kobe, Osaka)',
      roleLabel: 'Participation Role',
      roleVisitor: 'Workshop / Event Guest',
      roleVolunteer: 'Event Volunteer',
      rolePerformer: 'Collaborate with Anh Sao Viet',
      noteLabel: 'Additional Notes (optional)',
      submitBtn: 'Confirm Registration',
      successTitle: 'Registration Confirmed',
      successBody:
        'Thank you! Anh Sao Viet Cultural Team has received your registration and will email details shortly.',
      aboutTeamCta: 'Team Story & 13 Members',
    },
    aboutPage: {
      breadcrumbHome: 'Home',
      breadcrumbAbout: 'About Us',
      eyebrow: 'Vietnamese Association in Kobe · Founded Nov 24 (Vietnam Culture Day)',
      title: 'Anh Sao Viet Cultural Team',
      subtitle:
        'We are young Vietnamese living and studying in Japan united by a shared purpose: exploring, preserving, and bringing the beauty of our homeland’s culture closer to international neighbors and fellow Vietnamese abroad.',
      backToHome: '← Back to Home',
      statsMembersLabel: 'Core Members',
      statsHubsLabel: 'Affiliation',
      statsHubsValue: 'VN Assoc. in Kobe',
      statsDivisionsLabel: 'Founded Date',
      leaderSpotlightEyebrow: 'Team Leader',
      leaderMessage:
        '“Each member is like a small star in Japan’s sky — shining in our own way while always looking toward our roots, coming together as a bright constellation sharing Vietnamese identity.”',
      rosterTitle: 'Meet the 13 Voices of Anh Sao Viet',
      rosterSubtitle:
        'Students and young professionals from Kobe University, University of Marketing and Distribution Sciences (UMDS), and Vietnam.',
      departments: {
        all: 'All (13)',
        leadership_hr: 'Leadership & HR',
        content: 'Content Team',
        event_finance: 'Events & Finance',
        tech_logistics: 'Tech & Logistics',
      },
      memberCountUnit: 'members',
      affiliationLabel: 'Affiliation',
      roleLabel: 'Role',
      viewBioLabel: 'View bio',
      ctaTitle: 'Connect & celebrate Vietnamese culture with us!',
      ctaSubtitle:
        'Whether you miss the familiar sounds and flavors of home or are a Japanese friend curious to discover Vietnam, a small spark of interest is all it takes to begin.',
      ctaButton: 'Connect & Join Us',
    },
    footer: {
      mission:
        'Anh Sao Viet Cultural Team (under the Vietnamese Association in Kobe) — Learn, create, and share Vietnamese cultural values across Japan.',
      quickLinks: 'Navigation',
      contact: 'Contact & Official Channels',
      copyright: '© 2026 Anh Sao Viet Cultural Team · Vietnamese Association in Kobe — Learn · Create · Share.',
      adminCms: 'Admin CMS',
    },
  },
};

export const CULTURAL_ACTIVITIES: CulturalActivity[] = [
  {
    id: 'aodai-tokyo-2026',
    slug: 'le-hoi-ao-dai-thu-tokyo-2026',
    category: 'performance',
    categoryLabel: {
      vi: 'Biểu diễn Áo dài',
      ja: 'アオザイ公演',
      en: 'Áo Dài Showcase',
    },
    status: 'completed',
    dateISO: '2026-10-18',
    displayDate: '18/10/2026',
    location: {
      vi: 'Công viên Ueno, Tokyo',
      ja: '東京都・上野恩賜公園',
      en: 'Ueno Park, Tokyo',
    },
    title: {
      vi: 'Sắc Thu Tokyo: Trình diễn Áo Dài Lụa & Hoa Sen Việt Nam',
      ja: '東京の秋：ベトナム伝統アオザイと蓮の花パレード',
      en: 'Tokyo Autumn Colors: Silk Áo Dài & Lotus Cultural Promenade',
    },
    subtitle: {
      vi: 'Hơn 25 thành viên Đội Ánh Sao Việt sải bước giữa mùa lá đỏ Tokyo',
      ja: '紅葉の上野公園で25名の隊員がベトナム伝統衣装を披露',
      en: '25 troupe members presented hand-embroidered silk Áo Dài under Tokyo autumn maples',
    },
    summary: {
      vi: 'Chương trình trình diễn 18 bộ Áo Dài ngũ thân và Áo Dài truyền thống thêu tay thu hút đông đảo người dân Tokyo cùng du khách quốc tế.',
      ja: '手刺繍のアオザイ18着を披露し、多くの都民や訪日観光客と文化交流を行いました。',
      en: 'Featuring 18 hand-embroidered Áo Dài ensembles celebrating Vietnam’s heritage amid Tokyo’s autumn festival crowd.',
    },
    bodyParagraphs: {
      vi: [
        'Trong tiết trời thu dịu nhẹ tại khu vực quảng trường văn hoá Công viên Ueno, Đội Ánh Sao Việt đã mang đến bộ sưu tập Áo Dài "Sắc Lụa Phương Đông" gồm các thiết kế lụa tơ tằm Bảo Lộc và hoạ tiết hoa sen thêu thủ công.',
        'Điểm nhấn của chương trình là phần giao lưu trực tiếp, nơi khán giả Nhật Bản được nghe thuyết minh song ngữ Việt – Nhật về lịch sử tà Áo Dài từ thời Nguyễn đến nét thanh lịch đương đại, đồng thời chụp ảnh lưu niệm cùng nón lá bài thơ.',
        'Nhiều gia đình Nhật Bản bày tỏ sự thích thú trước kỹ thuật dệt lụa và sự hoà quyện tinh tế giữa sắc đỏ son, vàng kim với cảnh sắc mùa lá phong.',
      ],
      ja: [
        '爽やかな秋晴れの上野公園文化広場にて、アッシュ・サオ・ベトは「東洋の絹の彩り」をテーマに、手刺繍の蓮模様や五身アオザイ（アオザイ・グー・タン）を披露しました。',
        'ベトナム語と日本語のバイリンガル解説を交えながら、伝統衣装の歴史的背景を紹介し、来場者の皆様にはベトナムの菅笠（ノンラー）を手にした記念撮影体験も楽しんでいただきました。',
      ],
      en: [
        'At Ueno Park’s cultural promenade, Anh Sao Viet presented the "Silk of the East" collection featuring Bao Loc mulberry silk and hand-embroidered lotus motifs.',
        'Bilingual Vietnamese–Japanese narrators shared the evolution of the five-panel Áo Ngũ Thân and modern Áo Dài while inviting Japanese visitors to try traditional Nón Lá conical hats for commemorative portraits.',
      ],
    },
    coverImage: aodaiTokyoFestival,
    gallery: [
      {
        src: aodaiTokyoFestival,
        caption: {
          vi: 'Hình 1 — Các thành viên Đội Ánh Sao Việt trong trang phục Áo Dài truyền thống bên không gian mùa thu Tokyo.',
          ja: '図1 — 東京の紅葉を背景に伝統衣装のアオザイをまとうメンバー。',
          en: 'Fig. 1 — Troupe members wearing traditional crimson, gold, and ivory Áo Dài during the Tokyo promenade.',
        },
      },
      {
        src: vietnamHeritageBooth,
        caption: {
          vi: 'Hình 2 — Gian trưng bày lụa tơ tằm và đồ thủ công mỹ nghệ đi kèm khu vực trình diễn.',
          ja: '図2 — 会場に併設されたベトナム伝統工芸・絹織物展示ブース。',
          en: 'Fig. 2 — Accompanying Vietnamese silk and heritage craft exhibition pavilion.',
        },
      },
      {
        src: traditionalDanTranh,
        caption: {
          vi: 'Hình 3 — Tiếng đàn tranh ngân vang làm nền cho phần mở màn bộ sưu tập Áo Dài.',
          ja: '図3 — アオザイショーのオープニングを彩った伝統楽器「ダン・チャン」の生演奏。',
          en: 'Fig. 3 — Live 16-string Đàn Tranh accompaniment opening the runway sequence.',
        },
      },
    ],
    metrics: {
      participants: '3.400+',
      volunteers: '28',
      format: {
        vi: 'Trình diễn & Giao lưu ngoài trời',
        ja: '屋外ステージ・交流',
        en: 'Outdoor Promenade & Stage',
      },
    },
    featured: true,
  },
  {
    id: 'lotus-lantern-kyoto',
    slug: 'dem-hoa-dang-mua-sen-kyoto',
    category: 'performance',
    categoryLabel: {
      vi: 'Nghệ thuật sân khấu',
      ja: '伝統舞台芸術',
      en: 'Stage Performance',
    },
    status: 'completed',
    dateISO: '2026-09-26',
    displayDate: '26/09/2026',
    location: {
      vi: 'Quảng trường Văn hoá Kyoto',
      ja: '京都府・文化交流広場',
      en: 'Kyoto Cultural Plaza',
    },
    title: {
      vi: 'Đêm Hoa Đăng Hội An & Múa Sen Sáng Rực Giữa Cố Đô Kyoto',
      ja: '古都京都を照らすホイアン提灯と蓮の舞公演',
      en: 'Hoi An Lantern Night & Lotus Fan Dance in Historic Kyoto',
    },
    subtitle: {
      vi: 'Tái hiện không gian đèn lồng phố cổ Hội An trên sân khấu gỗ truyền thống',
      ja: '伝統的な木造舞台でホイアン旧市街の灯りと蓮舞を再現',
      en: 'Recreating Hoi An’s glowing silk lanterns on an evening timber stage in Kyoto',
    },
    summary: {
      vi: 'Tiết mục múa quạt hoa sen phát sáng kết hợp hơn 120 chiếc đèn lồng lụa Hội An đã nhận được tràng pháo tay kéo dài của hơn 1.800 khán giả Kyoto.',
      ja: '120個以上のホイアン提灯に囲まれた蓮の花の舞が、約1,800名の観客を魅了しました。',
      en: 'Over 120 handcrafted Hoi An silk lanterns framed our signature illuminated lotus dance before 1,800 Kyoto attendees.',
    },
    bodyParagraphs: {
      vi: [
        'Nhân dịp giao lưu văn hoá Á Đông tại Kyoto, Đội Ánh Sao Việt đã dàn dựng tiết mục "Hương Sen Phố Hội" kết hợp nghệ thuật múa dân gian đương đại với hiệu ứng ánh sáng từ hoa sen và đèn lồng thủ công mang trực tiếp từ Quảng Nam sang Nhật.',
        'Khán giả đặc biệt ấn tượng với sự giao thoa kiến trúc mái gỗ truyền thống Nhật Bản và sắc đèn lồng rực rỡ của Việt Nam khi màn đêm buông xuống.',
      ],
      ja: [
        '京都での東アジア文化交流祭にて、アッシュ・サオ・ベトはホイアンから取り寄せた絹提灯と光の蓮を用いた創作伝統舞踊「古都の蓮香」を上演しました。',
        '日本の伝統的な木造建築とベトナムの温かな提灯の灯りが調和し、多くの来場者から温かい拍手が送られました。',
      ],
      en: [
        'Invited to the East Asia Cultural Exchange in Kyoto, our troupe staged "Lotus Fragrance of Hoi An," blending contemporary folk choreography with silk lanterns brought directly from central Vietnam.',
        'At dusk, the warm glow of Vietnamese lanterns against traditional Japanese timber architecture created an unforgettable visual dialogue.',
      ],
    },
    coverImage: lotusDanceStage,
    gallery: [
      {
        src: lotusDanceStage,
        caption: {
          vi: 'Hình 1 — Tiết mục múa sen trong ánh đèn lồng phố Hội tại sân khấu tối Kyoto.',
          ja: '図1 — 夕暮れの京都ステージで披露された蓮の花の舞。',
          en: 'Fig. 1 — Illuminated lotus fan choreography beneath Hoi An silk lanterns.',
        },
      },
      {
        src: heroCulturalHall,
        caption: {
          vi: 'Hình 2 — Khu vực triển lãm đèn lồng và giao lưu ban ngày trong hội trường gỗ.',
          ja: '図2 — 昼間の館内展示スペースにおけるベトナム文化紹介コーナー。',
          en: 'Fig. 2 — Daytime indoor pavilion exhibition preceding the evening stage show.',
        },
      },
    ],
    metrics: {
      participants: '1.850+',
      volunteers: '22',
      format: {
        vi: 'Biểu diễn sân khấu tối',
        ja: '夜間舞台公演',
        en: 'Evening Stage Gala',
      },
    },
    featured: true,
  },
  {
    id: 'heritage-booth-osaka',
    slug: 'trien-lam-di-san-gom-bat-trang-osaka',
    category: 'exhibition',
    categoryLabel: {
      vi: 'Triển lãm & Di sản',
      ja: '展示・伝統工芸',
      en: 'Heritage Exhibition',
    },
    status: 'completed',
    dateISO: '2026-11-03',
    displayDate: '03/11/2026',
    location: {
      vi: 'Trung tâm Triển lãm Namba, Osaka',
      ja: '大阪府・難波展示センター',
      en: 'Namba Exhibition Hall, Osaka',
    },
    title: {
      vi: 'Không gian "Hương Vị Việt": Gốm Bát Tràng, Sơn Mài & Cà Phê Phin',
      ja: '「ベトナムの薫り」展：バッチャン焼き・漆器・フィンコーヒー',
      en: '"Flavors of Vietnam" Pavilion: Bat Trang Ceramics, Lacquerware & Phin Coffee',
    },
    subtitle: {
      vi: 'Triển lãm chuyên đề giới thiệu tinh hoa thủ công mỹ nghệ Việt Nam tại Kansai',
      ja: '関西圏の来場者に向けたベトナム伝統工芸と喫茶文化の特別展示',
      en: 'Curated Kansai showcase highlighting Vietnamese artisanal crafts and slow-drip coffee culture',
    },
    summary: {
      vi: 'Gian trưng bày mô phỏng không gian gỗ truyền thống, giới thiệu hơn 40 hiện vật gốm men lam, tranh sơn mài khảm trứng và trải nghiệm pha cà phê phin.',
      ja: '伝統的な木製棚に40点以上のバッチャン焼きや漆芸品を展示し、ベトナム式ドリップコーヒーの試飲も行いました。',
      en: 'Over 40 ceramic, lacquerware, and silk artifacts displayed alongside live Vietnamese phin coffee tasting.',
    },
    bodyParagraphs: {
      vi: [
        'Gian triển lãm "Hương Vị Việt" tại Osaka được thiết kế theo phong cách bảo tàng thu nhỏ với các chú thích song ngữ rõ ràng về xuất xứ từng làng nghề: Gốm Bát Tràng, Sơn mài Hạ Thái, Lụa Vạn Phúc.',
        'Khách tham quan Nhật Bản rất quan tâm đến quy trình pha chế cà phê phin truyền thống và nghệ thuật khảm vỏ trứng trên nền sơn then.',
      ],
      ja: [
        '大阪で開催された展示ブースでは、バッチャン村の陶磁器、ハタイ村の漆器、ヴァンフック村の絹織物など、各地の伝統工芸を解説パネル付きで紹介しました。',
        '特にアルミ製フィルター「フィン」を使ったベトナムコーヒーの抽出実演には終日長い列ができました。',
      ],
      en: [
        'Designed like a miniature museum gallery, the Osaka pavilion curated pieces from Bat Trang, Ha Thai lacquer village, and Van Phuc silk craft.',
        'Visitors lingered to learn about eggshell-inlaid lacquer techniques and sample slow-brewed Vietnamese phin coffee.',
      ],
    },
    coverImage: vietnamHeritageBooth,
    gallery: [
      {
        src: vietnamHeritageBooth,
        caption: {
          vi: 'Hình 1 — Toàn cảnh gian trưng bày gốm men lam, sơn mài và cà phê phin tại Osaka.',
          ja: '図1 — 難波会場の「ベトナムの薫り」展示全景。',
          en: 'Fig. 1 — Main timber exhibition booth displaying Bat Trang ceramics, lacquer bowls, and phin brewers.',
        },
      },
      {
        src: nonlaCraftWorkshop,
        caption: {
          vi: 'Hình 2 — Góc hướng dẫn khách Nhật tự tay vẽ hoạ tiết lên nón lá kỷ niệm.',
          ja: '図2 — 来場者向けに行われたノンラー絵付けコーナー。',
          en: 'Fig. 2 — Adjacent craft corner inviting guests to paint miniature floral motifs.',
        },
      },
    ],
    metrics: {
      participants: '2.600+',
      volunteers: '16',
      format: {
        vi: 'Triển lãm hiện vật & Thử trà/cà phê',
        ja: '展示・試飲体験',
        en: 'Curated Exhibition & Tasting',
      },
    },
    featured: true,
  },
  {
    id: 'bamboo-dance-saitama',
    slug: 'giao-luu-mua-sap-saitama',
    category: 'community',
    categoryLabel: {
      vi: 'Giao lưu cộng đồng',
      ja: '地域交流フェス',
      en: 'Community Exchange',
    },
    status: 'completed',
    dateISO: '2026-10-10',
    displayDate: '10/10/2026',
    location: {
      vi: 'Quảng trường Keyaki, Saitama',
      ja: '埼玉県・けやきひろば',
      en: 'Keyaki Plaza, Saitama',
    },
    title: {
      vi: 'Nhịp Tre Gắn Kết: Giao Lưu Múa Sạp Tây Bắc Cùng Bạn Bè Nhật Bản',
      ja: '竹のリズムでつながる：日越「竹の舞（ムア・サップ）」交流会',
      en: 'Rhythm of Bamboo: Vietnamese Múa Sạp Dance with Japanese Neighbors',
    },
    subtitle: {
      vi: 'Hàng trăm người dân Saitama hoà chung bước nhảy dân gian vùng cao Việt Nam',
      ja: '埼玉の会場で現地の皆様と手を取り合って踊った伝統のバンブーダンス',
      en: 'Hundreds of Saitama residents joined hands to step across rhythmic bamboo poles',
    },
    summary: {
      vi: 'Không khí rộn ràng khi các bạn trẻ mặc Yukata Nhật Bản và trang phục dân tộc Việt Nam cùng nắm tay vượt qua nhịp gõ sạp rộn rã.',
      ja: '浴衣姿の参加者とベトナム民族衣装の若者が手を取り合い、笑顔あふれる交流が生まれました。',
      en: 'Japanese attendees in yukata and Vietnamese troupe members danced side by side to live bamboo percussion.',
    },
    bodyParagraphs: {
      vi: [
        'Múa Sạp luôn là hoạt động phá vỡ mọi rào cản ngôn ngữ nhanh nhất tại các lễ hội giao lưu ở Nhật Bản. Đội Ánh Sao Việt đã chuẩn bị 4 bộ sạp tre tự nhiên cùng đội ngũ hướng dẫn nhịp cơ bản chỉ trong 2 phút.',
        'Từ các em nhỏ tiểu học đến người cao tuổi Nhật Bản đều hào hứng tham gia, tạo nên bức tranh tình hữu nghị sống động giữa lòng tỉnh Saitama.',
      ],
      ja: [
        '言葉の壁を越えて笑顔になれる「ムア・サップ（竹の舞）」は、毎回大人気の体験企画です。',
        '日本の小学生からご年配の方々まで、2分ほどの簡単な練習ですぐにリズムに乗り、会場全体が一体となりました。',
      ],
      en: [
        'Múa Sạp bamboo pole dancing consistently bridges language barriers within minutes. Our team set up four bamboo tracks with rapid two-minute step tutorials.',
        'Children, students, and senior residents in Saitama cheered and danced together throughout the afternoon.',
      ],
    },
    coverImage: bambooDanceExchange,
    gallery: [
      {
        src: bambooDanceExchange,
        caption: {
          vi: 'Hình 1 — Khoảnh khắc giao lưu đầy tiếng cười giữa thành viên đội và người dân Nhật Bản trên sạp tre.',
          ja: '図1 — 日越の参加者が笑顔でリズムを合わせる竹の舞のワンシーン。',
          en: 'Fig. 1 — Joyful bamboo dance exchange between Vietnamese and Japanese participants.',
        },
      },
      {
        src: aodaiTokyoFestival,
        caption: {
          vi: 'Hình 2 — Đội hình văn nghệ chụp ảnh giao lưu sau giờ biểu diễn.',
          ja: '図2 — 公演後の出演チーム記念写真。',
          en: 'Fig. 2 — Cultural performers gathering after the afternoon plaza program.',
        },
      },
    ],
    metrics: {
      participants: '2.100+',
      volunteers: '24',
      format: {
        vi: 'Trải nghiệm tương tác ngoài trời',
        ja: '参加型ストリート企画',
        en: 'Interactive Street Exchange',
      },
    },
  },
  {
    id: 'nonla-workshop-yokohama',
    slug: 'workshop-ve-non-la-hoa-sen-yokohama',
    category: 'workshop',
    categoryLabel: {
      vi: 'Workshop thủ công',
      ja: '工芸ワークショップ',
      en: 'Craft Workshop',
    },
    status: 'upcoming',
    dateISO: '2026-11-21',
    displayDate: '21/11/2026',
    location: {
      vi: 'Nhà văn hoá Quốc tế Yokohama, Kanagawa',
      ja: '神奈川県・横浜国際交流センター',
      en: 'Yokohama International House, Kanagawa',
    },
    title: {
      vi: 'Workshop Vẽ Nón Lá & Gấp Đèn Hoa Sen Giấy Cùng Nghệ Nhân Trẻ',
      ja: 'ベトナムの菅笠「ノンラー」絵付け＆蓮の灯りワークショップ',
      en: 'Hand-Painted Nón Lá Conical Hat & Paper Lotus Lantern Workshop',
    },
    subtitle: {
      vi: 'Sự kiện cuối tuần dành cho cộng đồng yêu thủ công tại khu vực Yokohama – Tokyo',
      ja: '横浜・東京エリアの工芸ファン向け週末体験講座（参加無料・要予約）',
      en: 'Weekend hands-on cultural session for craft enthusiasts in Kanagawa and Tokyo',
    },
    summary: {
      vi: 'Người tham dự sẽ được hướng dẫn vẽ hoạ tiết hoa sen, phong cảnh quê hương lên nón lá truyền thống và gấp hoa sen giấy thủ công mang về.',
      ja: '伝統のノンラーに蓮の花や風景を描き、紙製の蓮灯籠を作る体験会を開催します。',
      en: 'Learn botanical brushwork on authentic Vietnamese palm-leaf hats and fold traditional paper lotus lanterns.',
    },
    bodyParagraphs: {
      vi: [
        'Workshop được tổ chức trong không gian nhà gỗ ấm cúng tại Yokohama với đầy đủ nguyên liệu nhập từ làng nghề Chuông (Hà Nội) gồm nón lá mộc, màu vẽ tự nhiên và giấy mỹ thuật gấp hoa sen.',
        'Chương trình hoàn toàn miễn phí nguyên liệu cho 40 học viên đăng ký sớm, kèm phần thưởng thức trà sen Tây Hồ và bánh đậu xanh Hải Dương.',
      ],
      ja: [
        'ハノイの伝統工芸村「チュオン村」から取り寄せた無地のノンラーと自然顔料を使用し、初心者でも楽しめる少人数制ワークショップを実施します。',
        '先着40名様は参加費・材料費無料で、西湖の蓮茶と緑豆菓子の試食もご用意しています。',
      ],
      en: [
        'Held in a sunlit timber studio in Yokohama, this session provides raw palm-leaf hats sourced from Chuong Village (Hanoi), mineral pigments, and lotus paper kits.',
        'Complimentary for the first 40 registrants, including West Lake lotus tea and traditional mung bean pastries.',
      ],
    },
    coverImage: nonlaCraftWorkshop,
    gallery: [
      {
        src: nonlaCraftWorkshop,
        caption: {
          vi: 'Hình 1 — Không gian lớp học vẽ nón lá và làm đèn hoa sen từ các kỳ workshop trước.',
          ja: '図1 — 前回開催時のノンラー絵付け・蓮飾り制作の様子。',
          en: 'Fig. 1 — Previous workshop participants painting Nón Lá hats and assembling paper lotuses.',
        },
      },
    ],
    metrics: {
      participants: '40 chỗ',
      volunteers: '10',
      format: {
        vi: 'Workshop thực hành (Miễn phí)',
        ja: '体験教室（参加無料）',
        en: 'Hands-on Workshop (Free)',
      },
    },
  },
  {
    id: 'dan-tranh-recital-tokyo',
    slug: 'dem-nhac-dan-tranh-dan-bau-tokyo',
    category: 'performance',
    categoryLabel: {
      vi: 'Âm nhạc dân tộc',
      ja: '伝統音楽演奏会',
      en: 'Traditional Music',
    },
    status: 'upcoming',
    dateISO: '2026-11-28',
    displayDate: '28/11/2026',
    location: {
      vi: 'Hội trường Giao lưu Bunkyo, Tokyo',
      ja: '東京都・文京シビック交流ホール',
      en: 'Bunkyo Cultural Hall, Tokyo',
    },
    title: {
      vi: 'Thanh Âm Cố Hương: Hoà Tấu Đàn Tranh 16 Dây & Đàn Bầu Tại Tokyo',
      ja: '故郷の響き：16弦箏「ダン・チャン」と一弦琴の調べ',
      en: 'Echoes of Homeland: Đàn Tranh 16-String Zither & Đàn Bầu Recital',
    },
    subtitle: {
      vi: 'Chương trình âm nhạc thính phòng đối thoại giữa đàn Tranh Việt Nam và Koto Nhật Bản',
      ja: 'ベトナムのダン・チャンと日本の箏による日越弦楽器の対話コンサート',
      en: 'An intimate acoustic dialogue pairing Vietnam’s Đàn Tranh with Japanese Koto melodies',
    },
    summary: {
      vi: 'Đêm nhạc mộc giới thiệu các làn điệu dân ca Bắc – Trung – Nam qua tiếng đàn Tranh, đàn Bầu cùng phần giao lưu tìm hiểu nhạc cụ dân tộc.',
      ja: 'ベトナム南北の民謡をアコースティック生演奏でお届けし、演奏後には楽器体験時間も設けます。',
      en: 'Acoustic repertoire spanning northern, central, and southern Vietnamese folk melodies followed by an instrument showcase.',
    },
    bodyParagraphs: {
      vi: [
        'Sự kiện mở ra không gian lắng đọng giữa lòng Tokyo, nơi khán giả được lắng nghe sự tương đồng thú vị giữa Đàn Tranh Việt Nam và Đàn Koto Nhật Bản qua các bản hoà tấu song phương.',
        'Cuối buổi, khách mời có thể trực tiếp chạm tay gảy thử dây đàn dưới sự hướng dẫn của nghệ sĩ thuộc Ban Âm Nhạc Đội Ánh Sao Việt.',
      ],
      ja: [
        'ベトナムの「ダン・チャン」と日本の「箏」という共通のルーツを持つ弦楽器の響きを比較しながら楽しめる特別演奏会です。',
        '終演後には実際に楽器に触れて音を出せる体験コーナーも実施します。',
      ],
      en: [
        'Set in an intimate tatami-and-wood chamber in Bunkyo, this recital explores the shared heritage of the Vietnamese Đàn Tranh and Japanese Koto.',
        'Attendees are invited on stage after the performance to try plucking the instruments with our musicians.',
      ],
    },
    coverImage: traditionalDanTranh,
    gallery: [
      {
        src: traditionalDanTranh,
        caption: {
          vi: 'Hình 1 — Nghệ sĩ trình diễn đàn Tranh 16 dây trong trang phục Áo Tấc truyền thống.',
          ja: '図1 — 伝統衣装アオ・タック姿でダン・チャンを奏でる演奏家。',
          en: 'Fig. 1 — Performer in ceremonial Áo Tấc playing the 16-string Đàn Tranh.',
        },
      },
    ],
    metrics: {
      participants: '120 chỗ',
      volunteers: '12',
      format: {
        vi: 'Hoà nhạc thính phòng (Đăng ký trước)',
        ja: '室内楽コンサート（要予約）',
        en: 'Chamber Recital (RSVP)',
      },
    },
  },
];

export const CALENDAR_SCHEDULE: CalendarScheduleItem[] = [
  {
    id: 'cal-nov-01',
    dateISO: '2026-11-01',
    dayNumber: 1,
    month: 11,
    year: 2026,
    type: 'past',
    title: {
      vi: 'Khai mạc Tuần lễ Di sản Việt – Nhật',
      ja: '日越文化遺産ウィーク開幕',
      en: 'Vietnam–Japan Heritage Week Opening',
    },
    venue: {
      vi: 'Toà thị chính Shinjuku, Tokyo',
      ja: '新宿区文化ホール',
      en: 'Shinjuku Cultural Hall, Tokyo',
    },
    timeRange: '10:00 – 17:00',
    admission: {
      vi: 'Miễn phí',
      ja: '入場無料',
      en: 'Free Admission',
    },
    linkedActivityId: 'aodai-tokyo-2026',
  },
  {
    id: 'cal-nov-02',
    dateISO: '2026-11-02',
    dayNumber: 2,
    month: 11,
    year: 2026,
    type: 'rehearsal',
    title: {
      vi: 'Buổi tập đội múa sen & hợp xướng',
      ja: '蓮舞・合唱チーム定例練習',
      en: 'Lotus Dance & Choir Rehearsal',
    },
    venue: {
      vi: 'Phòng tập Ikebukuro, Tokyo',
      ja: '池袋スタジオ',
      en: 'Ikebukuro Studio, Tokyo',
    },
    timeRange: '18:30 – 20:30',
    admission: {
      vi: 'Nội bộ đội',
      ja: '隊員向け',
      en: 'Members Only',
    },
  },
  {
    id: 'cal-nov-03',
    dateISO: '2026-11-03',
    dayNumber: 3,
    month: 11,
    year: 2026,
    type: 'past',
    title: {
      vi: 'Triển lãm "Hương Vị Việt": Gốm Bát Tràng & Sơn Mài',
      ja: '「ベトナムの薫り」伝統工芸展示会',
      en: '"Flavors of Vietnam" Ceramics & Lacquerware Showcase',
    },
    venue: {
      vi: 'Trung tâm Triển lãm Namba, Osaka',
      ja: '大阪・難波展示センター',
      en: 'Namba Exhibition Hall, Osaka',
    },
    timeRange: '09:30 – 18:00',
    admission: {
      vi: 'Miễn phí',
      ja: '入場無料',
      en: 'Free Admission',
    },
    linkedActivityId: 'heritage-booth-osaka',
  },
  {
    id: 'cal-nov-07',
    dateISO: '2026-11-07',
    dayNumber: 7,
    month: 11,
    year: 2026,
    type: 'past',
    title: {
      vi: 'Giao lưu Ẩm thực & Cà phê Phin cuối tuần',
      ja: 'ベトナム珈琲・郷土料理交流会',
      en: 'Vietnamese Phin Coffee & Culinary Tasting',
    },
    venue: {
      vi: 'Kichijoji, Tokyo',
      ja: '東京・吉祥寺スペース',
      en: 'Kichijoji Space, Tokyo',
    },
    timeRange: '13:00 – 17:00',
    admission: {
      vi: 'Miễn phí',
      ja: '入場無料',
      en: 'Free Admission',
    },
    linkedActivityId: 'heritage-booth-osaka',
  },
  {
    id: 'cal-nov-09',
    dateISO: '2026-11-09',
    dayNumber: 9,
    month: 11,
    year: 2026,
    type: 'rehearsal',
    title: {
      vi: 'Ráp đội hình Áo dài & Đàn Tranh',
      ja: 'アオザイ＆伝統楽器合同リハーサル',
      en: 'Áo Dài & Traditional Music Rehearsal',
    },
    venue: {
      vi: 'Nhà văn hoá Takadanobaba, Tokyo',
      ja: '高田馬場コミュニティ施設',
      en: 'Takadanobaba Community Center',
    },
    timeRange: '19:00 – 21:00',
    admission: {
      vi: 'Nội bộ đội',
      ja: '隊員向け',
      en: 'Members Only',
    },
  },
  {
    id: 'cal-nov-14',
    dateISO: '2026-11-14',
    dayNumber: 14,
    month: 11,
    year: 2026,
    type: 'past',
    title: {
      vi: 'Ngày hội Văn hoá ASEAN tại Chiba',
      ja: '千葉ASEAN文化フェスティバル出演',
      en: 'ASEAN Cultural Festival Stage in Chiba',
    },
    venue: {
      vi: 'Makuhari Messe, Chiba',
      ja: '幕張メッセ国際広場',
      en: 'Makuhari Messe Plaza, Chiba',
    },
    timeRange: '11:00 – 16:30',
    admission: {
      vi: 'Miễn phí',
      ja: '入場無料',
      en: 'Free Admission',
    },
    linkedActivityId: 'bamboo-dance-saitama',
  },
  {
    id: 'cal-nov-21',
    dateISO: '2026-11-21',
    dayNumber: 21,
    month: 11,
    year: 2026,
    type: 'upcoming',
    title: {
      vi: 'Workshop Vẽ Nón Lá & Gấp Đèn Hoa Sen Giấy',
      ja: 'ノンラー絵付け＆蓮灯りワークショップ',
      en: 'Nón Lá Hat Painting & Lotus Lantern Workshop',
    },
    venue: {
      vi: 'Nhà văn hoá Quốc tế Yokohama',
      ja: '横浜国際交流センター',
      en: 'Yokohama International House',
    },
    timeRange: '13:30 – 16:30',
    admission: {
      vi: 'Miễn phí (40 chỗ)',
      ja: '無料（先着40名）',
      en: 'Free (40 seats)',
    },
    linkedActivityId: 'nonla-workshop-yokohama',
  },
  {
    id: 'cal-nov-24',
    dateISO: '2026-11-24',
    dayNumber: 24,
    month: 11,
    year: 2026,
    type: 'rehearsal',
    title: {
      vi: 'Ngày Văn hóa Việt Nam 24/11 — Kỷ niệm thành lập Đội Ánh Sao Việt',
      ja: '11月24日 ベトナム文化の日・アッシュ・サオ・ベト設立記念',
      en: 'Vietnam Culture Day (Nov 24) — Anh Sao Viet Founding Anniversary',
    },
    venue: {
      vi: 'Hội Người Việt Kobe, Hyogo',
      ja: '神戸ベトナム人協会（兵庫県）',
      en: 'Vietnamese Association in Kobe, Hyogo',
    },
    timeRange: '19:00 – 21:00',
    admission: {
      vi: 'Nội bộ & Khách mời',
      ja: '隊員・関係者向け',
      en: 'Team & Guests',
    },
  },
  {
    id: 'cal-nov-28',
    dateISO: '2026-11-28',
    dayNumber: 28,
    month: 11,
    year: 2026,
    type: 'upcoming',
    title: {
      vi: 'Hoà Tấu Đàn Tranh 16 Dây & Đàn Bầu "Thanh Âm Cố Hương"',
      ja: '伝統弦楽器コンサート「故郷の響き」',
      en: 'Đàn Tranh & Đàn Bầu Recital "Echoes of Homeland"',
    },
    venue: {
      vi: 'Hội trường Giao lưu Bunkyo, Tokyo',
      ja: '文京シビック交流ホール',
      en: 'Bunkyo Cultural Hall, Tokyo',
    },
    timeRange: '18:00 – 20:15',
    admission: {
      vi: 'Đăng ký miễn phí',
      ja: '要予約・無料',
      en: 'Free with RSVP',
    },
    linkedActivityId: 'dan-tranh-recital-tokyo',
  },
  {
    id: 'cal-dec-06',
    dateISO: '2026-12-06',
    dayNumber: 6,
    month: 12,
    year: 2026,
    type: 'upcoming',
    title: {
      vi: 'Lễ hội Áo Dài & Phố Đèn Lồng Mùa Đông tại Kobe',
      ja: '神戸ウィンター・アオザイ＆ランタンフェスタ',
      en: 'Kobe Winter Áo Dài & Silk Lantern Festival',
    },
    venue: {
      vi: 'Công viên Meriken, Kobe',
      ja: '兵庫県・メリケンパーク',
      en: 'Meriken Park, Kobe',
    },
    timeRange: '14:00 – 20:00',
    admission: {
      vi: 'Miễn phí vào cửa',
      ja: '入場無料',
      en: 'Free Entry',
    },
    linkedActivityId: 'lotus-lantern-kyoto',
  },
  {
    id: 'cal-dec-19',
    dateISO: '2026-12-19',
    dayNumber: 19,
    month: 12,
    year: 2026,
    type: 'upcoming',
    title: {
      vi: 'Giao lưu Múa Sạp & Thử Trang Phục Dân Tộc tại Nagoya',
      ja: '名古屋ベトナム竹の舞・民族衣装試着体験',
      en: 'Nagoya Bamboo Dance & Traditional Costume Day',
    },
    venue: {
      vi: 'Công viên Hisaya Odori, Nagoya',
      ja: '愛知県・久屋大通公園',
      en: 'Hisaya Odori Park, Nagoya',
    },
    timeRange: '10:30 – 16:00',
    admission: {
      vi: 'Miễn phí',
      ja: '参加無料',
      en: 'Free Entry',
    },
    linkedActivityId: 'bamboo-dance-saitama',
  },
  {
    id: 'cal-jan-24',
    dateISO: '2027-01-24',
    dayNumber: 24,
    month: 1,
    year: 2027,
    type: 'upcoming',
    title: {
      vi: 'Tết Cộng Đồng Xuân Đinh Mùi 2027 tại Tokyo',
      ja: '2027年東京ベトナム旧正月（テト）交流祭',
      en: 'Lunar New Year Tết Community Festival 2027 in Tokyo',
    },
    venue: {
      vi: 'Công viên Yoyogi, Shibuya, Tokyo',
      ja: '渋谷区・代々木公園イベント広場',
      en: 'Yoyogi Park Event Plaza, Tokyo',
    },
    timeRange: '10:00 – 19:00',
    admission: {
      vi: 'Miễn phí toàn bộ',
      ja: '入場無料',
      en: 'Open to Public',
    },
    linkedActivityId: 'aodai-tokyo-2026',
  },
];

export const HERO_TILES_BY_LANG: Record<Language, string[][]> = {
  vi: [
    ['Á', 'N', 'H'],
    ['S', 'A', 'O'],
    ['V', 'I', 'Ệ', 'T'],
  ],
  ja: [
    ['ア', 'ッ', 'シ', 'ュ'],
    ['サ', 'オ'],
    ['ベ', 'ト'],
  ],
  en: [
    ['A', 'N', 'H'],
    ['S', 'A', 'O'],
    ['V', 'I', 'E', 'T'],
  ],
};

export const TEAM_DIVISIONS = [
  {
    index: '01',
    title: {
      vi: 'Học hỏi',
      ja: '学ぶ（まなぶ）',
      en: 'Learn',
    },
    description: {
      vi: 'Nghiên cứu, thảo luận sâu về lịch sử, phong tục, làng nghề và đời sống ba miền Việt Nam.',
      ja: 'ベトナムの歴史・風習・伝統・暮らしを共に研究し、民族文化の魂を深く理解します。',
      en: 'Researching history, customs, craft villages, and daily life across Northern, Central, and Southern Vietnam.',
    },
  },
  {
    index: '02',
    title: {
      vi: 'Sáng tạo',
      ja: '創る（つくる）',
      en: 'Create',
    },
    description: {
      vi: 'Chuyển hóa kiến thức di sản thành những hoạt động trải nghiệm gần gũi, hiện đại và đầy cảm hứng.',
      ja: '学んだ知識を、身近で楽しい体験型の企画や展示アイデアへと形にしていきます。',
      en: 'Transforming heritage research into approachable, creative cultural programs and fresh experiences.',
    },
  },
  {
    index: '03',
    title: {
      vi: 'Workshop Trải nghiệm',
      ja: '体験ワークショップ',
      en: 'Hands-on Workshops',
    },
    description: {
      vi: 'Thực hành khảm xà cừ, làm đồ thủ công truyền thống với phần hướng dẫn song ngữ Việt – Nhật.',
      ja: '螺鈿細工や伝統工芸体験など、ベトナム語・日本語の二か国語で楽しめる体験教室を開催。',
      en: 'Bilingual Vietnamese–Japanese sessions featuring mother-of-pearl inlay and traditional crafts.',
    },
  },
  {
    index: '04',
    title: {
      vi: 'Triển lãm Theo Chủ đề',
      ja: 'テーマ別展示',
      en: 'Themed Exhibitions',
    },
    description: {
      vi: 'Giới thiệu trang phục dân tộc, thủ công mỹ nghệ và lễ hội ba miền đến cộng đồng Việt – Nhật.',
      ja: '民族衣装・工芸品・北部・中部・南部の祭りなど、テーマ別の展示で日越コミュニティをつなぎます。',
      en: 'Curated displays of traditional dress, artisanal crafts, and regional festivals of Vietnam.',
    },
  },
];

export const OFFICIAL_TEAM_STORY: Record<
  Language,
  {
    sectionEyebrow: string;
    sectionTitle: string;
    cards: { index: string; title: string; body: string }[];
    livingCultureNote: string;
    contacts: { label: string; value: string; href?: string }[];
  }
> = {
  vi: {
    sectionEyebrow: 'Câu chuyện & Định hướng',
    sectionTitle: 'Vì sao chúng mình là Đội Văn hóa “Ánh Sao Việt”?',
    cards: [
      {
        index: '01',
        title: 'Ý nghĩa tên gọi “Ánh Sao Việt”',
        body: 'Mỗi thành viên của đội như một ngôi sao nhỏ trên bầu trời Nhật Bản — luôn tỏa sáng theo cách riêng nhưng vẫn luôn hướng về cội nguồn. Khi đồng hành cùng nhau, chúng mình mong muốn tạo nên một chòm sao đủ rực rỡ để mang bản sắc Việt lan tỏa rộng rãi hơn.',
      },
      {
        index: '02',
        title: 'Lý do thành lập (Ngày 24/11)',
        body: 'Ra đời vào Ngày Văn hóa Việt Nam 24/11 và trực thuộc Hội Người Việt Kobe, đội mong muốn đưa những giá trị đặc sắc về lịch sử, phong tục, nghệ thuật, làng nghề, lễ hội và đời sống ba miền — vượt ra ngoài những hình ảnh quen thuộc như áo dài, phở hay bánh mì.',
      },
      {
        index: '03',
        title: 'Học hỏi – Sáng tạo – Lan tỏa',
        body: 'Kết nối cộng đồng Việt – Nhật qua hai hình thức chính: Workshop trải nghiệm (khảm xà cừ, làm đồ thủ công truyền thống...) và Triển lãm theo chủ đề (trang phục, thủ công mỹ nghệ, lễ hội ba miền...), tất cả đều trình bày song ngữ Việt – Nhật.',
      },
    ],
    livingCultureNote:
      'Với Ánh Sao Việt, văn hóa không chỉ là những kiến thức nằm yên trên trang giấy, mà là nhịp sống được cảm nhận qua từng trải nghiệm và sự gắn kết chân thành giữa người với người.',
    contacts: [
      { label: 'Trực thuộc', value: 'Hội Người Việt Kobe' },
      { label: 'Email', value: 'anhsaoviet2411@gmail.com' },
      { label: 'Facebook', value: 'Ánh Sao Việt', href: 'https://www.facebook.com/profile.php?id=61596532415076' },
      { label: 'Instagram', value: '@anhsaoviet2411', href: 'https://www.instagram.com/anhsaoviet2411' },
    ],
  },
  ja: {
    sectionEyebrow: 'ストーリー・活動方針',
    sectionTitle: 'なぜ「アッシュ・サオ・ベト（Ánh Sao Việt）」なのか？',
    cards: [
      {
        index: '01',
        title: '「Ánh Sao Việt」の名前に込めた想い',
        body: 'チームのメンバー一人ひとりは、日本の空に輝く小さな星のような存在です。それぞれの輝き方をしながらも、いつも故郷に心を向けています。みんなで力を合わせることで、ベトナムの魅力をもっと広く届けられる明るい星座を作りたいと願っています。',
      },
      {
        index: '02',
        title: '立ち上げの背景（11月24日設立）',
        body: '神戸ベトナム人協会に所属し、11月24日「ベトナム文化の日」に正式設立。アオザイやフォー、バインミーだけでなく、ベトナム北部・中部・南部の歴史・風習・芸術・伝統工芸の村・祭り・暮らしの豊かな価値を届けています。',
      },
      {
        index: '03',
        title: '精神：「学ぶ・創る・伝える」',
        body: '深く学び、身近で楽しい企画へと創り、ワークショップ（螺鈿細工・伝統工芸体験など）とテーマ別展示（民族衣装・工芸品・三地域の祭りなど）の二本柱で発信。すべてベトナム語・日本語の二か国語でお届けします。',
      },
    ],
    livingCultureNote:
      'アッシュ・サオ・ベトにとって、文化とは本の中に眠る知識ではなく、一つひとつの体験と、人と人との心のつながりの中で感じられる「生きた営み」です。',
    contacts: [
      { label: '所属', value: '神戸ベトナム人協会' },
      { label: 'Email', value: 'anhsaoviet2411@gmail.com' },
      { label: 'Facebook', value: 'Ánh Sao Việt', href: 'https://www.facebook.com/profile.php?id=61596532415076' },
      { label: 'Instagram', value: '@anhsaoviet2411', href: 'https://www.instagram.com/anhsaoviet2411' },
    ],
  },
  en: {
    sectionEyebrow: 'Our Story & Direction',
    sectionTitle: 'Why We Are “Anh Sao Viet” Cultural Team',
    cards: [
      {
        index: '01',
        title: 'Meaning Behind “Anh Sao Viet”',
        body: 'Each member is like a small star in Japan’s sky — shining in their own unique way while always looking toward our homeland. Together, we strive to form a radiant constellation carrying Vietnamese cultural identity further across Japan.',
      },
      {
        index: '02',
        title: 'Founded Nov 24 — Vietnam Culture Day',
        body: 'Operating under the Vietnamese Association in Kobe, we look beyond familiar icons like Áo Dài, Phở, or Bánh Mì to share the deep richness of history, customs, arts, craft villages, festivals, and life across Vietnam’s three regions.',
      },
      {
        index: '03',
        title: 'Learn – Create – Share',
        body: 'We bridge Vietnamese and Japanese communities through two bilingual pillars: hands-on workshops (mother-of-pearl inlay, traditional crafts) and themed exhibitions (traditional attire, fine crafts, and regional festivals).',
      },
    ],
    livingCultureNote:
      'To Anh Sao Viet, culture is never static text on a page — it is a living rhythm felt through shared experiences and sincere human connection.',
    contacts: [
      { label: 'Affiliation', value: 'Vietnamese Association in Kobe' },
      { label: 'Email', value: 'anhsaoviet2411@gmail.com' },
      { label: 'Facebook', value: 'Ánh Sao Việt', href: 'https://www.facebook.com/profile.php?id=61596532415076' },
      { label: 'Instagram', value: '@anhsaoviet2411', href: 'https://www.instagram.com/anhsaoviet2411' },
    ],
  },
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'nguyen-phi-yen',
    order: 2,
    name: 'Nguyễn Phi Yến',
    furigana: 'グエン フィ イエン',
    role: {
      vi: 'Trưởng nhóm',
      ja: 'リーダー（代表）',
      en: 'Team Leader',
    },
    department: 'leadership_hr',
    affiliation: {
      vi: 'Đại học Kobe',
      ja: '神戸大学',
      en: 'Kobe University',
    },
    yearOrStatus: {
      vi: 'Cao học M1',
      ja: '大学院 M1',
      en: 'Master Year 1',
    },
    gender: 'female',
    avatar: memberLeaderYen,
    avatarPosition: 'object-top',
    highlight: true,
    bio: {
      vi: 'Điều phối định hướng hoạt động, kết nối các trường đại học tại Kansai và giữ ngọn lửa gắn kết cho toàn đội.',
      ja: 'チーム全体の方向性を統括し、関西圏の大学や地域団体との架け橋として企画を牽引しています。',
      en: 'Guides overall creative direction, bridges university partnerships across Kansai, and mentors every team division.',
    },
  },
  {
    id: 'tran-hoang-anh',
    order: 1,
    name: 'Trần Hoàng Anh',
    furigana: 'チャン ホアン アイン',
    role: {
      vi: 'Phụ trách Nhân sự (HR)',
      ja: '人事担当（HR）',
      en: 'Human Resources (HR)',
    },
    department: 'leadership_hr',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 3',
      ja: '3年生',
      en: 'Junior (Year 3)',
    },
    gender: 'male',
    avatar: memberMaleHr,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Xây dựng môi trường sinh hoạt cởi mở, đồng hành cùng thành viên mới hoà nhập nhịp sống và văn hoá làm việc nhóm.',
      ja: '新メンバーが安心して活動に参加できる温かいコミュニティづくりとチーム内の連携サポートを担当。',
      en: 'Fosters an open, welcoming team culture and helps new student members settle smoothly into every project.',
    },
  },
  {
    id: 'tran-thi-ngoc-thuong',
    order: 12,
    name: 'Trần Thị Ngọc Thương',
    furigana: 'チャン ティ ゴク トゥオン',
    role: {
      vi: 'Nhân sự (HR)',
      ja: '人事担当（HR）',
      en: 'Human Resources (HR)',
    },
    department: 'leadership_hr',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
      en: 'Freshman (Year 1)',
    },
    gender: 'female',
    avatar: memberFemaleHrTwo,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Gương mặt năm nhất tràn đầy năng lượng, hỗ trợ chăm sóc thành viên và điều phối lịch sinh hoạt chung.',
      ja: '持ち前の明るさで1年生ならではの視点を活かし、メンバー間のコミュニケーションとスケジュール調整を支えます。',
      en: 'Energetic freshman supporting member onboarding, internal communication, and team bonding sessions.',
    },
  },
  {
    id: 'vu-ngoc-thanh-thu',
    order: 3,
    name: 'Vũ Ngọc Thanh Thư',
    furigana: 'ヴ ゴック タイン トゥー',
    role: {
      vi: 'Sáng tạo Nội dung (Content)',
      ja: 'コンテンツ制作',
      en: 'Content Creator',
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
      en: 'Freshman (Year 1)',
    },
    gender: 'female',
    avatar: memberFemaleContent,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Chấp bút các bài viết văn hoá trẻ trung, bắt trọn những khoảnh khắc đời thường đầy cảm hứng của du học sinh Việt.',
      ja: '留学生ならではの瑞々しい感性で、ベトナム文化の魅力を伝える記事やSNSストーリーを執筆しています。',
      en: 'Crafts fresh bilingual stories and visual posts capturing everyday cultural moments among Vietnamese students.',
    },
  },
  {
    id: 'vo-huynh-hien-diu',
    order: 4,
    name: 'Võ Huỳnh Hiền Dịu',
    furigana: 'ヴォ フイン ヒエン イウ',
    role: {
      vi: 'Sáng tạo Nội dung (Content)',
      ja: 'コンテンツ制作',
      en: 'Content Creator',
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
      en: 'Freshman (Year 1)',
    },
    gender: 'female',
    avatar: memberFemaleContentTwo,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Yêu nhiếp ảnh và kể chuyện bằng hình ảnh, phụ trách ghi lại những khung hình tự nhiên sau cánh gà sự kiện.',
      ja: '写真撮影とビジュアル表現が得意で、イベント舞台裏の自然な笑顔や文化体験の記録を担当しています。',
      en: 'Passionate about candid photography and visual storytelling behind the scenes at every cultural event.',
    },
  },
  {
    id: 'tran-thi-gia-ngan',
    order: 5,
    name: 'Trần Thị Gia Ngân',
    furigana: 'トラン ティ ヤー ガン',
    role: {
      vi: 'Sáng tạo Nội dung (Content)',
      ja: 'コンテンツ制作',
      en: 'Content Creator',
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
      en: 'Freshman (Year 1)',
    },
    gender: 'female',
    avatar: nonlaCraftWorkshop,
    avatarPosition: 'object-center',
    bio: {
      vi: 'Biên tập nội dung truyền thông về thủ công mỹ nghệ, ẩm thực và nét đẹp truyền thống Việt gửi đến bạn bè Nhật.',
      ja: 'ベトナムの伝統工芸や郷土料理をテーマに、日本の同世代にも親しみやすい紹介コンテンツを企画しています。',
      en: 'Produces engaging cultural guides on Vietnamese crafts, cuisine, and traditions tailored for young audiences.',
    },
  },
  {
    id: 'ta-thu-trang',
    order: 10,
    name: 'Tạ Thu Trang',
    furigana: 'タ テゥ チャン',
    role: {
      vi: 'Sáng tạo Nội dung (Content)',
      ja: 'コンテンツ制作',
      en: 'Content Creator',
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
      en: 'Freshman (Year 1)',
    },
    gender: 'female',
    avatar: aodaiTokyoFestival,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Góp phần mang góc nhìn hiện đại vào các bài giới thiệu Áo Dài, lễ hội dân gian và tin tức cộng đồng.',
      ja: 'アオザイや季節の伝統行事を現代的な視点で紹介し、同世代の共感を呼ぶ発信を行っています。',
      en: 'Brings a contemporary youth perspective to coverage of Áo Dài showcases, seasonal festivals, and community news.',
    },
  },
  {
    id: 'le-anh-du',
    order: 11,
    name: 'Lê Anh Du',
    furigana: 'レ アイン ズー',
    role: {
      vi: 'Sáng tạo Nội dung (Content)',
      ja: 'コンテンツ制作',
      en: 'Content Creator',
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
      en: 'Freshman (Year 1)',
    },
    gender: 'male',
    avatar: memberMaleContentFreshman,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Phụ trách ý tưởng video ngắn và phóng sự giao lưu sinh viên Việt – Nhật với phong cách gần gũi, sinh động.',
      ja: '日越学生交流のショート動画や取材企画を担当し、等身大でエネルギッシュな発信を届けています。',
      en: 'Directs lively short-form video reels and Vietnam–Japan campus exchange features with upbeat energy.',
    },
  },
  {
    id: 'dang-ngoc-phuong-thao',
    order: 6,
    name: 'Đặng Ngọc Phương Thảo',
    furigana: 'ダン ゴック フォン タオ',
    role: {
      vi: 'Tổ chức Sự kiện (Event)',
      ja: 'イベント企画・運営',
      en: 'Event Coordinator',
    },
    department: 'event_finance',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 3',
      ja: '3年生',
      en: 'Junior (Year 3)',
    },
    gender: 'female',
    avatar: memberFemaleEvent,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Dày dặn kinh nghiệm điều phối sân khấu và chạy chương trình trực tiếp, đảm bảo từng tiết mục diễn ra trọn vẹn.',
      ja: 'ステージ進行と当日の運営統括を得意とし、出演者と来場者の双方が楽しめる空間をつくり上げます。',
      en: 'Experienced stage manager and program lead ensuring smooth flow from backstage rehearsals to live applause.',
    },
  },
  {
    id: 'tran-thi-my-hanh',
    order: 7,
    name: 'Trần Thị Mỹ Hạnh',
    furigana: 'チャン テイ ミー ハイン',
    role: {
      vi: 'Tổ chức Sự kiện (Event)',
      ja: 'イベント企画・運営',
      en: 'Event Coordinator',
    },
    department: 'event_finance',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 2',
      ja: '2年生',
      en: 'Sophomore (Year 2)',
    },
    gender: 'female',
    avatar: traditionalDanTranh,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Thiết kế trải nghiệm gian hàng tương tác và kết nối khách tham quan tại các ngày hội văn hoá ngoài trời.',
      ja: '来場者が気軽に参加できる体験ブースの企画や、地域フェスティバルでの接遇・案内を担当しています。',
      en: 'Designs interactive booth experiences and welcomes festival visitors with warm Vietnamese hospitality.',
    },
  },
  {
    id: 'tran-thi-huong-giang',
    order: 9,
    name: 'Trần Thị Hương Giang',
    furigana: 'チャン ティ フオン ジャン',
    role: {
      vi: 'Sự kiện & Kế toán',
      ja: 'イベント運営・会計',
      en: 'Events & Finance',
    },
    department: 'event_finance',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 2',
      ja: '2年生',
      en: 'Sophomore (Year 2)',
    },
    gender: 'female',
    avatar: memberFemaleFinanceEvent,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Vừa tham gia điều phối sự kiện vừa quản lý ngân sách minh bạch, giúp mọi dự án của đội vận hành bền vững.',
      ja: 'イベント運営の現場サポートとチームの会計管理を兼任し、持続可能で透明性の高い活動を支えています。',
      en: 'Combines hands-on event operations with transparent budgeting so every cultural showcase runs sustainably.',
    },
  },
  {
    id: 'tran-vinh-truong',
    order: 8,
    name: 'Trần Vĩnh Trường',
    furigana: 'チャン ヴィン チュオン',
    role: {
      vi: 'Kỹ thuật & Lập trình (Coder)',
      ja: 'システム・Web開発（Coder）',
      en: 'Web Developer (Coder)',
    },
    department: 'tech_logistics',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
      en: 'UMDS (Kobe)',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 3',
      ja: '3年生',
      en: 'Junior (Year 3)',
    },
    gender: 'male',
    avatar: memberMaleCoder,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Xây dựng nền tảng web đa ngôn ngữ và công cụ số giúp lưu trữ hình ảnh, lịch trình sự kiện Ánh Sao Việt.',
      ja: '多言語Webサイトの構築とデジタル運用を担当し、アッシュ・サオ・ベトの活動記録をオンラインで届けています。',
      en: 'Architects the troupe’s multilingual web platform and digital archives so every event story is easy to explore.',
    },
  },
  {
    id: 'huynh-ngoc-nguyen-tam',
    order: 13,
    name: 'Huỳnh Ngọc Nguyên Tâm',
    furigana: 'フイン ゴック グエン タム',
    role: {
      vi: 'Hậu cần & Kết nối Việt Nam',
      ja: '後方支援・ベトナム連携',
      en: 'Logistics & Vietnam Liaison',
    },
    department: 'tech_logistics',
    affiliation: {
      vi: 'Việt Nam',
      ja: 'ベトナム拠点',
      en: 'Vietnam',
    },
    yearOrStatus: {
      vi: 'Người đi làm',
      ja: '社会人',
      en: 'Working Professional',
    },
    gender: 'female',
    avatar: memberFemaleLogistics,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Hậu phương vững chắc từ quê nhà Việt Nam, hỗ trợ chuẩn bị đạo cụ truyền thống, trang phục và vật phẩm thủ công.',
      ja: 'ベトナム国内から伝統衣装・小道具・工芸品の調達と後方支援を行い、日本での公演を支える頼もしい存在です。',
      en: 'Our dependable anchor in Vietnam coordinating traditional costumes, stage props, and artisanal craft supplies.',
    },
  },
];

