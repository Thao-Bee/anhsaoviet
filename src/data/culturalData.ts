import heroCulturalHall from '../assets/images/hero_cultural_hall_1794791997898.jpg';
import aodaiTokyoFestival from '../assets/images/aodai_tokyo_festival_1794791998719.jpg';
import nonlaCraftWorkshop from '../assets/images/nonla_craft_workshop_1794792001364.jpg';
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
      subheadlineLine1: string;
      subheadlineLine2: string;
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
    modal: {
      close: string;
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
      title: string;
      subtitle: string;
      backToHome: string;
      statsCurrentBadge: string;
      statsMembersLabel: string;
      statsHubsLabel: string;
      statsHubsValue: string;
      statsDivisionsLabel: string;
      statsFoundedValue: string;
      leaderSpotlightEyebrow: string;
      leaderMessage: string;
      rosterTitle: string;
      departments: Record<TeamDepartment, string>;
      memberCountUnit: string;
      affiliationLabel: string;
      roleLabel: string;
      viewBioLabel: string;
      deckNextLabel: string;
      deckPrevLabel: string;
      deckAutoPlayLabel: string;
      deckPauseLabel: string;
      deckShuffleLabel: string;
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
      searchPlaceholder: 'Tìm bài viết, sự kiện, địa điểm...',
      languageButton: 'Ngôn ngữ',
      subheadlineLine1: 'Học hỏi – Sáng tạo – Lan tỏa văn hóa Việt Nam tại Nhật Bản',
      subheadlineLine2: 'Hội Người Việt Kobe',
    },
    ribbon: {
      label: 'Tin nổi bật',
      allNews: 'Tất cả tin tức',
    },
    calendar: {
      viewDetail: 'Lịch sự kiện',
      upcomingFeedTitle: 'Sự kiện sắp tới',
      legendRehearsal: 'Lịch tập',
      legendPast: 'Đã tổ chức',
      legendUpcoming: 'Sắp tới',
      weekdays: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      selectedDatePrefix: 'Ngày',
      noEventsOnDate: 'Không có sự kiện trong ngày này.',
    },
    sections: {
      galleryTitle: 'Các chuyên mục tiêu biểu',
      pastTitle: 'Hoạt động đã thực hiện',
      pastSubtitle: 'Các chương trình văn hóa, workshop và triển lãm tiêu biểu của đội.',
      upcomingTitle: 'Sự kiện sắp diễn ra',
      upcomingSubtitle: 'Lịch trình workshop và triển lãm sắp tới.',
      aboutTitle: 'Sứ mệnh Ánh Sao Việt',
      aboutSubtitle:
        'Học hỏi – Sáng tạo – Lan tỏa giá trị văn hóa Việt Nam đến cộng đồng tại Nhật Bản.',
      registerBtn: 'Đăng ký tham dự',
      readMoreBtn: 'Xem chi tiết',
      photosCountSuffix: 'ảnh',
      completedLabel: 'Đã tổ chức',
      upcomingLabel: 'Sắp diễn ra',
    },
    modal: {
      close: 'Đóng',
      locationLabel: 'Địa điểm',
      dateLabel: 'Thời gian',
      participantsLabel: 'Tham dự',
      volunteersLabel: 'Thành viên',
      formatLabel: 'Hình thức',
      registerTitle: 'Đăng ký tham dự',
      registerSubtitle: 'Điền thông tin để đăng ký tham gia cùng Đội Ánh Sao Việt.',
      fullName: 'Họ và tên',
      email: 'Email',
      prefecture: 'Khu vực tại Nhật',
      roleLabel: 'Vai trò tham gia',
      roleVisitor: 'Khách tham dự',
      roleVolunteer: 'Tình nguyện viên',
      rolePerformer: 'Đồng hành cùng Đội',
      noteLabel: 'Lời nhắn (tuỳ chọn)',
      submitBtn: 'Xác nhận đăng ký',
      successTitle: 'Đăng ký thành công',
      successBody: 'Đã ghi nhận thông tin. Chúng mình sẽ liên hệ phản hồi qua email.',
      aboutTeamCta: 'Giới thiệu đội & thành viên',
    },
    aboutPage: {
      breadcrumbHome: 'Trang chủ',
      breadcrumbAbout: 'Giới thiệu',
      title: 'ĐỘI VĂN HÓA ÁNH SAO VIỆT',
      subtitle:
        'Những người con Việt Nam tại Nhật Bản, cùng tìm hiểu, gìn giữ và lan tỏa văn hóa quê hương.',
      backToHome: '← Về Trang chủ',
      statsCurrentBadge: 'Hiện Tại',
      statsMembersLabel: 'Thành viên',
      statsHubsLabel: 'Trực thuộc',
      statsHubsValue: 'Hội người Việt Kobe',
      statsDivisionsLabel: 'Ngày thành lập',
      statsFoundedValue: '24/11/2026',
      leaderSpotlightEyebrow: 'Trưởng nhóm',
      leaderMessage:
        '“Mỗi thành viên là một ngôi sao nhỏ trên bầu trời Nhật Bản — tỏa sáng theo cách riêng và luôn hướng về cội nguồn.”',
      rosterTitle: 'Nhóm chúng tôi gồm có các Thành Viên',
      departments: {
        all: 'Tất cả',
        leadership_hr: 'Điều hành & HR',
        content: 'Ban Content',
        event_finance: 'Event & Kế toán',
        tech_logistics: 'Coder & Hậu cần',
      },
      memberCountUnit: 'thành viên',
      affiliationLabel: 'Đơn vị / Trường',
      roleLabel: 'Vai trò',
      viewBioLabel: 'Chi tiết',
      deckNextLabel: 'Mở thẻ tiếp theo',
      deckPrevLabel: 'Thẻ trước',
      deckAutoPlayLabel: 'Mở lần lượt',
      deckPauseLabel: 'Tạm dừng',
      deckShuffleLabel: 'Xáo trộn',
      ctaTitle: 'Kết nối cùng Ánh Sao Việt',
      ctaSubtitle: 'Đồng hành cùng chúng mình trong các workshop và sự kiện văn hóa sắp tới.',
      ctaButton: 'Đăng ký tham gia',
    },
    footer: {
      mission:
        'Đội Văn hóa Ánh Sao Việt (Hội Người Việt Kobe) — Học hỏi, sáng tạo và lan tỏa văn hóa Việt Nam tại Nhật Bản.',
      quickLinks: 'Chuyên mục',
      contact: 'Liên hệ & Kênh chính thức',
      copyright: '© 2026 Đội Văn hóa Ánh Sao Việt · Hội Người Việt Kobe',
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
      searchButton: '検索',
      searchPlaceholder: 'イベント・地域を検索...',
      languageButton: 'Language',
      subheadlineLine1: '学び・創り・伝える — 日本で届けるベトナム文化',
      subheadlineLine2: '神戸ベトナム人協会 所属',
    },
    ribbon: {
      label: 'おすすめ',
      allNews: '一覧を見る',
    },
    calendar: {
      viewDetail: 'カレンダー',
      upcomingFeedTitle: '近日開催',
      legendRehearsal: '練習日',
      legendPast: '開催済',
      legendUpcoming: '開催予定',
      weekdays: ['月', '火', '水', '木', '金', '土', '日'],
      selectedDatePrefix: '日付：',
      noEventsOnDate: 'この日の予定はありません。',
    },
    sections: {
      galleryTitle: '注目のカテゴリー',
      pastTitle: 'これまでの活動実績',
      pastSubtitle: '日越コミュニティをつなぐ主なワークショップ・展示実績。',
      upcomingTitle: '今後のイベント',
      upcomingSubtitle: '開催予定のワークショップ・展示スケジュール。',
      aboutTitle: '活動方針',
      aboutSubtitle:
        '「学ぶ・創る・伝える」— 日本でベトナム文化の価値を届けます。',
      registerBtn: '参加予約',
      readMoreBtn: '詳細を見る',
      photosCountSuffix: '枚',
      completedLabel: '実施済',
      upcomingLabel: '開催予定',
    },
    modal: {
      close: '閉じる',
      locationLabel: '会場',
      dateLabel: '日時',
      participantsLabel: '来場者',
      volunteersLabel: 'スタッフ',
      formatLabel: '開催形式',
      registerTitle: '参加申込',
      registerSubtitle: 'ワークショップやイベントへの参加申込フォームです。',
      fullName: 'お名前',
      email: 'メールアドレス',
      prefecture: 'お住まいの地域',
      roleLabel: '参加区分',
      roleVisitor: '一般参加',
      roleVolunteer: 'ボランティア',
      rolePerformer: 'チーム連携・応援',
      noteLabel: 'メッセージ（任意）',
      submitBtn: '申し込む',
      successTitle: '受付完了',
      successBody: 'ご登録ありがとうございます。メールにてご連絡いたします。',
      aboutTeamCta: 'チーム・メンバー紹介',
    },
    aboutPage: {
      breadcrumbHome: 'ホーム',
      breadcrumbAbout: '団体概要',
      title: 'ベトナム文化チーム「Ánh Sao Việt」',
      subtitle:
        '日本で暮らし学ぶベトナム人として、故郷の文化を学び、守り、国際社会へ届けます。',
      backToHome: '← ホームへ',
      statsCurrentBadge: '現在',
      statsMembersLabel: 'メンバー',
      statsHubsLabel: '所属',
      statsHubsValue: '神戸ベトナム人協会',
      statsDivisionsLabel: '設立日',
      statsFoundedValue: '24/11/2026',
      leaderSpotlightEyebrow: 'リーダー',
      leaderMessage:
        '「一人ひとりは日本の空に輝く小さな星。力を合わせてベトナムの魅力を届ける星座を作ります。」',
      rosterTitle: 'メンバー紹介',
      departments: {
        all: 'すべて',
        leadership_hr: '代表・HR',
        content: 'コンテンツ',
        event_finance: 'イベント・会計',
        tech_logistics: '技術・後方支援',
      },
      memberCountUnit: '名',
      affiliationLabel: '所属',
      roleLabel: '担当',
      viewBioLabel: '詳細',
      deckNextLabel: '次のカードを開く',
      deckPrevLabel: '前のカード',
      deckAutoPlayLabel: '順番に開く',
      deckPauseLabel: '一時停止',
      deckShuffleLabel: 'シャッフル',
      ctaTitle: '私たちとつながりませんか',
      ctaSubtitle: '今後のワークショップや展示会でぜひご一緒しましょう。',
      ctaButton: '参加申込',
    },
    footer: {
      mission:
        'アッシュ・サオ・ベト（神戸ベトナム人協会所属）— 日本でベトナム文化を学び、創り、伝えます。',
      quickLinks: 'メニュー',
      contact: 'お問い合わせ・公式SNS',
      copyright: '© 2026 アッシュ・サオ・ベト (Ánh Sao Việt) · 神戸ベトナム人協会',
      adminCms: 'CMS管理',
    },
  },
};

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
};

export const TEAM_DIVISIONS = [
  {
    index: '01',
    title: {
      vi: 'Học hỏi',
      ja: '学ぶ（まなぶ）',
    },
    description: {
      vi: 'Nghiên cứu, thảo luận sâu về lịch sử, phong tục, làng nghề và đời sống ba miền Việt Nam.',
      ja: 'ベトナムの歴史・風習・伝統・暮らしを共に研究し、民族文化の魂を深く理解します。',
    },
  },
  {
    index: '02',
    title: {
      vi: 'Sáng tạo',
      ja: '創る（つくる）',
    },
    description: {
      vi: 'Chuyển hóa kiến thức di sản thành những hoạt động trải nghiệm gần gũi, hiện đại và đầy cảm hứng.',
      ja: '学んだ知識を、身近で楽しい体験型の企画や展示アイデアへと形にしていきます。',
    },
  },
  {
    index: '03',
    title: {
      vi: 'Workshop Trải nghiệm',
      ja: '体験ワークショップ',
    },
    description: {
      vi: 'Thực hành khảm xà cừ, làm đồ thủ công truyền thống với phần hướng dẫn song ngữ Việt – Nhật.',
      ja: '螺鈿細工や伝統工芸体験など、ベトナム語・日本語の二か国語で楽しめる体験教室を開催。',
    },
  },
  {
    index: '04',
    title: {
      vi: 'Triển lãm Theo Chủ đề',
      ja: 'テーマ別展示',
    },
    description: {
      vi: 'Giới thiệu trang phục dân tộc, thủ công mỹ nghệ và lễ hội ba miền đến cộng đồng Việt – Nhật.',
      ja: '民族衣装・工芸品・北部・中部・南部の祭りなど、テーマ別の展示で日越コミュニティをつなぎます。',
    },
  },
];

export const OFFICIAL_TEAM_STORY: Record<
  Language,
  {
    sectionEyebrow: string;
    sectionTitle: string;
    cards: { index: string; title: string; body: string }[];
  }
> = {
  vi: {
    sectionEyebrow: 'Câu chuyện & Định hướng',
    sectionTitle: 'Đội Văn hóa “Ánh Sao Việt” là gì?',
    cards: [
      {
        index: '01',
        title: 'Ý nghĩa tên gọi “Ánh Sao Việt”',
        body: 'Mỗi thành viên của đội như một ngôi sao nhỏ trên bầu trời Nhật Bản — luôn tỏa sáng theo cách riêng nhưng vẫn luôn hướng về cội nguồn. Khi đồng hành cùng nhau, chúng mình mong muốn tạo nên một chòm sao đủ rực rỡ để mang bản sắc Việt lan tỏa rộng rãi hơn.',
      },
      {
        index: '02',
        title: 'Lý do thành lập',
        body: 'Ra đời vào Ngày Văn hóa Việt Nam 24/11/2026, đội mong muốn đưa những giá trị đặc sắc về lịch sử, phong tục, nghệ thuật, làng nghề, lễ hội và đời sống ba miền — vượt ra ngoài những hình ảnh quen thuộc như áo dài, phở hay bánh mì.',
      },
      {
        index: '03',
        title: 'Học hỏi – Sáng tạo – Lan tỏa',
        body: 'Kết nối cộng đồng Việt – Nhật qua hai hình thức chính: Workshop trải nghiệm (khảm xà cừ, làm đồ thủ công truyền thống...) và Triển lãm theo chủ đề (trang phục, thủ công mỹ nghệ, lễ hội ba miền...), tất cả đều trình bày song ngữ Việt – Nhật.',
      },
    ],
  },
  ja: {
    sectionEyebrow: 'ストーリー・活動方針',
    sectionTitle: '文化チーム「Ánh Sao Việt」とは？',
    cards: [
      {
        index: '01',
        title: '「Ánh Sao Việt」の名前に込めた想い',
        body: 'チームのメンバー一人ひとりは、日本の空に輝く小さな星のような存在です。それぞれの輝き方をしながらも、いつも故郷に心を向けています。みんなで力を合わせることで、ベトナムの魅力をもっと広く届けられる明るい星座を作りたいと願っています。',
      },
      {
        index: '02',
        title: '立ち上げの背景',
        body: '11月24日「ベトナム文化の日」に正式設立。アオザイやフォー、バインミーだけでなく、ベトナム北部・中部・南部の歴史・風習・芸術・伝統工芸の村・祭り・暮らしの豊かな価値を届けています。',
      },
      {
        index: '03',
        title: '精神：「学ぶ・創る・伝える」',
        body: '深く学び、身近で楽しい企画へと創り、ワークショップ（螺鈿細工・伝統工芸体験など）とテーマ別展示（民族衣装・工芸品・三地域の祭りなど）の二本柱で発信。すべてベトナム語・日本語の二か国語でお届けします。',
      },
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
    },
    department: 'leadership_hr',
    affiliation: {
      vi: 'Đại học Kobe',
      ja: '神戸大学',
    },
    yearOrStatus: {
      vi: 'Cao học M1',
      ja: '大学院 M1',
    },
    gender: 'female',
    avatar: memberLeaderYen,
    avatarPosition: 'object-top',
    highlight: true,
    bio: {
      vi: 'Điều phối định hướng hoạt động, kết nối các trường đại học tại Kansai và giữ ngọn lửa gắn kết cho toàn đội.',
      ja: 'チーム全体の方向性を統括し、関西圏の大学や地域団体との架け橋として企画を牽引しています。',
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
    },
    department: 'leadership_hr',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 3',
      ja: '3年生',
    },
    gender: 'male',
    avatar: memberMaleHr,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Xây dựng môi trường sinh hoạt cởi mở, đồng hành cùng thành viên mới hoà nhập nhịp sống và văn hoá làm việc nhóm.',
      ja: '新メンバーが安心して活動に参加できる温かいコミュニティづくりとチーム内の連携サポートを担当。',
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
    },
    department: 'leadership_hr',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
    },
    gender: 'female',
    avatar: memberFemaleHrTwo,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Gương mặt năm nhất tràn đầy năng lượng, hỗ trợ chăm sóc thành viên và điều phối lịch sinh hoạt chung.',
      ja: '持ち前の明るさで1年生ならではの視点を活かし、メンバー間のコミュニケーションとスケジュール調整を支えます。',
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
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
    },
    gender: 'female',
    avatar: memberFemaleContent,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Chấp bút các bài viết văn hoá trẻ trung, bắt trọn những khoảnh khắc đời thường đầy cảm hứng của du học sinh Việt.',
      ja: '留学生ならではの瑞々しい感性で、ベトナム文化の魅力を伝える記事やSNSストーリーを執筆しています。',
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
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
    },
    gender: 'female',
    avatar: memberFemaleContentTwo,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Yêu nhiếp ảnh và kể chuyện bằng hình ảnh, phụ trách ghi lại những khung hình tự nhiên sau cánh gà sự kiện.',
      ja: '写真撮影とビジュアル表現が得意で、イベント舞台裏の自然な笑顔や文化体験の記録を担当しています。',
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
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
    },
    gender: 'female',
    avatar: nonlaCraftWorkshop,
    avatarPosition: 'object-center',
    bio: {
      vi: 'Biên tập nội dung truyền thông về thủ công mỹ nghệ, ẩm thực và nét đẹp truyền thống Việt gửi đến bạn bè Nhật.',
      ja: 'ベトナムの伝統工芸や郷土料理をテーマに、日本の同世代にも親しみやすい紹介コンテンツを企画しています。',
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
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
    },
    gender: 'female',
    avatar: aodaiTokyoFestival,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Góp phần mang góc nhìn hiện đại vào các bài giới thiệu Áo Dài, lễ hội dân gian và tin tức cộng đồng.',
      ja: 'アオザイや季節の伝統行事を現代的な視点で紹介し、同世代の共感を呼ぶ発信を行っています。',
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
    },
    department: 'content',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 1',
      ja: '1年生',
    },
    gender: 'male',
    avatar: memberMaleContentFreshman,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Phụ trách ý tưởng video ngắn và phóng sự giao lưu sinh viên Việt – Nhật với phong cách gần gũi, sinh động.',
      ja: '日越学生交流のショート動画や取材企画を担当し、等身大でエネルギッシュな発信を届けています。',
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
    },
    department: 'event_finance',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 3',
      ja: '3年生',
    },
    gender: 'female',
    avatar: memberFemaleEvent,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Dày dặn kinh nghiệm điều phối sân khấu và chạy chương trình trực tiếp, đảm bảo từng tiết mục diễn ra trọn vẹn.',
      ja: 'ステージ進行と当日の運営統括を得意とし、出演者と来場者の双方が楽しめる空間をつくり上げます。',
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
    },
    department: 'event_finance',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 2',
      ja: '2年生',
    },
    gender: 'female',
    avatar: traditionalDanTranh,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Thiết kế trải nghiệm gian hàng tương tác và kết nối khách tham quan tại các ngày hội văn hoá ngoài trời.',
      ja: '来場者が気軽に参加できる体験ブースの企画や、地域フェスティバルでの接遇・案内を担当しています。',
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
    },
    department: 'event_finance',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 2',
      ja: '2年生',
    },
    gender: 'female',
    avatar: memberFemaleFinanceEvent,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Vừa tham gia điều phối sự kiện vừa quản lý ngân sách minh bạch, giúp mọi dự án của đội vận hành bền vững.',
      ja: 'イベント運営の現場サポートとチームの会計管理を兼任し、持続可能で透明性の高い活動を支えています。',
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
    },
    department: 'tech_logistics',
    affiliation: {
      vi: 'ĐH Khoa học Lưu thông',
      ja: '流通科学大学',
    },
    yearOrStatus: {
      vi: 'Sinh viên Năm 3',
      ja: '3年生',
    },
    gender: 'male',
    avatar: memberMaleCoder,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Xây dựng nền tảng web đa ngôn ngữ và công cụ số giúp lưu trữ hình ảnh, lịch trình sự kiện Ánh Sao Việt.',
      ja: '多言語Webサイトの構築とデジタル運用を担当し、アッシュ・サオ・ベトの活動記録をオンラインで届けています。',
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
    },
    department: 'tech_logistics',
    affiliation: {
      vi: 'Việt Nam',
      ja: 'ベトナム拠点',
    },
    yearOrStatus: {
      vi: 'Người đi làm',
      ja: '社会人',
    },
    gender: 'female',
    avatar: memberFemaleLogistics,
    avatarPosition: 'object-top',
    bio: {
      vi: 'Hậu phương vững chắc từ quê nhà Việt Nam, hỗ trợ chuẩn bị đạo cụ truyền thống, trang phục và vật phẩm thủ công.',
      ja: 'ベトナム国内から伝統衣装・小道具・工芸品の調達と後方支援を行い、日本での公演を支える頼もしい存在です。',
    },
  },
];

