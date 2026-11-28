import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  CloudUpload,
  Edit3,
  Eye,
  ImagePlus,
  Link as LinkIcon,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import type {
  ActivityCategory,
  AdminAllowlistEntry,
  CulturalActivity,
  GalleryPhoto,
  Language,
} from '../types/cultural';
import { CULTURAL_ACTIVITIES, UI_COPY } from '../data/culturalData';
import {
  BOOTSTRAPPED_ADMIN_EMAILS,
  auth,
  googleProvider,
} from '../lib/firebase';
import { optimizeImageFile } from '../lib/imageOptimizer';
import {
  addAdminAllowlistMember,
  checkExecutiveAdminAccess,
  deleteCulturalPost,
  fetchAdminAllowlist,
  formatDisplayDateFromISO,
  removeAdminAllowlistMember,
  saveCulturalPost,
  seedInitialPostsToCloud,
  slugifyAscii,
  togglePostFeatured,
} from '../lib/postsService';
import { SafeImage } from './SafeImage';

interface AdminCmsPageProps {
  language: Language;
  cloudPosts: CulturalActivity[];
  hasCloudData: boolean;
  onNavigateHome: () => void;
  onPreviewActivity: (activity: CulturalActivity) => void;
}

type EditorTab = 'posts' | 'admins';
type FormLang = 'vi' | 'ja' | 'en';

interface PostFormState {
  id: string;
  slug: string;
  category: Exclude<ActivityCategory, 'all'>;
  status: 'completed' | 'upcoming';
  dateISO: string;
  displayDate: string;
  featured: boolean;
  participants: string;
  volunteers: string;
  coverImage: string;
  categoryLabel: Record<FormLang, string>;
  location: Record<FormLang, string>;
  title: Record<FormLang, string>;
  subtitle: Record<FormLang, string>;
  summary: Record<FormLang, string>;
  format: Record<FormLang, string>;
  bodyText: Record<FormLang, string>;
  gallery: GalleryPhoto[];
}

const DEFAULT_CATEGORY_LABELS: Record<
  Exclude<ActivityCategory, 'all'>,
  Record<FormLang, string>
> = {
  performance: {
    vi: 'Biểu diễn nghệ thuật',
    ja: '伝統舞踊・音楽',
    en: 'Performing Arts',
  },
  exhibition: {
    vi: 'Triển lãm theo chủ đề',
    ja: 'テーマ別展示',
    en: 'Themed Exhibition',
  },
  workshop: {
    vi: 'Workshop trải nghiệm',
    ja: '体験ワークショップ',
    en: 'Hands-on Workshop',
  },
  community: {
    vi: 'Giao lưu cộng đồng',
    ja: '地域交流',
    en: 'Community Exchange',
  },
};

function createEmptyPostForm(): PostFormState {
  const todayISO = new Date().toISOString().slice(0, 10);
  return {
    id: '',
    slug: '',
    category: 'workshop',
    status: 'upcoming',
    dateISO: todayISO,
    displayDate: formatDisplayDateFromISO(todayISO),
    featured: false,
    participants: '40 chỗ',
    volunteers: '13',
    coverImage: CULTURAL_ACTIVITIES[0]?.coverImage || '',
    categoryLabel: { ...DEFAULT_CATEGORY_LABELS.workshop },
    location: {
      vi: 'Hội Người Việt Kobe, Hyogo',
      ja: '神戸ベトナム人協会（兵庫県）',
      en: 'Vietnamese Association in Kobe, Hyogo',
    },
    title: { vi: '', ja: '', en: '' },
    subtitle: { vi: '', ja: '', en: '' },
    summary: { vi: '', ja: '', en: '' },
    format: {
      vi: 'Workshop song ngữ Việt – Nhật',
      ja: '日越バイリンガル体験教室',
      en: 'Bilingual VN–JP Workshop',
    },
    bodyText: { vi: '', ja: '', en: '' },
    gallery: [],
  };
}

function activityToForm(activity: CulturalActivity): PostFormState {
  return {
    id: activity.id,
    slug: activity.slug,
    category: activity.category,
    status: activity.status,
    dateISO: activity.dateISO,
    displayDate: activity.displayDate,
    featured: Boolean(activity.featured),
    participants: activity.metrics.participants,
    volunteers: activity.metrics.volunteers,
    coverImage: activity.coverImage,
    categoryLabel: { ...activity.categoryLabel },
    location: { ...activity.location },
    title: { ...activity.title },
    subtitle: { ...activity.subtitle },
    summary: { ...activity.summary },
    format: { ...activity.metrics.format },
    bodyText: {
      vi: activity.bodyParagraphs.vi.join('\n\n'),
      ja: activity.bodyParagraphs.ja.join('\n\n'),
      en: activity.bodyParagraphs.en.join('\n\n'),
    },
    gallery: activity.gallery.map((g) => ({
      src: g.src,
      caption: { ...g.caption },
    })),
  };
}

export function AdminCmsPage({
  language,
  cloudPosts,
  hasCloudData,
  onNavigateHome,
  onPreviewActivity,
}: AdminCmsPageProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [accessStatus, setAccessStatus] = useState<{
    checked: boolean;
    allowed: boolean;
    role: 'owner' | 'editor' | null;
    isBootstrapped: boolean;
  }>({
    checked: false,
    allowed: false,
    role: null,
    isBootstrapped: false,
  });
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<EditorTab>('posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed' | 'featured'>('all');
  const [categoryFilter, setCategoryFilter] = useState<ActivityCategory>('all');

  const [editorOpen, setEditorOpen] = useState(false);
  const [isNewPost, setIsNewPost] = useState(true);
  const [formState, setFormState] = useState<PostFormState>(createEmptyPostForm);
  const [formLang, setFormLang] = useState<FormLang>('vi');
  const [savingPost, setSavingPost] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [coverUrlInput, setCoverUrlInput] = useState('');
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Admin allowlist state
  const [admins, setAdmins] = useState<AdminAllowlistEntry[]>([]);
  const [adminsLoading, setAdminsLoading] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<'editor' | 'owner'>('editor');
  const [adminError, setAdminError] = useState('');

  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  const copy = UI_COPY[language];
  const displayPosts = hasCloudData ? cloudPosts : CULTURAL_ACTIVITIES;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError('');
      if (!nextUser) {
        setAccessStatus({
          checked: true,
          allowed: false,
          role: null,
          isBootstrapped: false,
        });
        setAuthLoading(false);
        return;
      }

      try {
        const res = await checkExecutiveAdminAccess(
          nextUser.email,
          nextUser.emailVerified
        );
        setAccessStatus({
          checked: true,
          allowed: res.allowed,
          role: res.role,
          isBootstrapped: res.isBootstrapped,
        });
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Lỗi kiểm tra quyền.');
        setAccessStatus({
          checked: true,
          allowed: false,
          role: null,
          isBootstrapped: false,
        });
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(''), 4000);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const loadAdmins = async (email: string) => {
    setAdminsLoading(true);
    setAdminError('');
    try {
      const list = await fetchAdminAllowlist(email);
      setAdmins(list);
    } catch (err) {
      setAdminError(
        err instanceof Error ? err.message : 'Không thể tải danh sách quản trị.'
      );
    } finally {
      setAdminsLoading(false);
    }
  };

  useEffect(() => {
    if (accessStatus.allowed && user?.email && activeTab === 'admins') {
      void loadAdmins(user.email);
    }
  }, [accessStatus.allowed, user?.email, activeTab]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError('Đăng nhập Google không thành công. Vui lòng thử lại.');
      }
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return displayPosts.filter((post) => {
      if (statusFilter === 'featured' && !post.featured) return false;
      if (
        (statusFilter === 'upcoming' || statusFilter === 'completed') &&
        post.status !== statusFilter
      ) {
        return false;
      }
      if (categoryFilter !== 'all' && post.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.vi.toLowerCase().includes(q) ||
        post.title.ja.toLowerCase().includes(q) ||
        post.title.en.toLowerCase().includes(q) ||
        post.location.vi.toLowerCase().includes(q)
      );
    });
  }, [displayPosts, searchQuery, statusFilter, categoryFilter]);

  const openCreateEditor = () => {
    setIsNewPost(true);
    const fresh = createEmptyPostForm();
    setFormState(fresh);
    setCoverUrlInput(fresh.coverImage);
    setGalleryUrlInput('');
    setFormLang('vi');
    setFormError('');
    setEditorOpen(true);
  };

  const openEditEditor = (post: CulturalActivity) => {
    const isSeedOnly = !hasCloudData || post.source !== 'cloud';
    setIsNewPost(isSeedOnly && !cloudPosts.some((p) => p.id === post.id));
    const converted = activityToForm(post);
    setFormState(converted);
    setCoverUrlInput(converted.coverImage.startsWith('data:') ? '' : converted.coverImage);
    setGalleryUrlInput('');
    setFormLang('vi');
    setFormError('');
    setEditorOpen(true);
  };

  const handleCategoryChange = (cat: Exclude<ActivityCategory, 'all'>) => {
    setFormState((prev) => ({
      ...prev,
      category: cat,
      categoryLabel: { ...DEFAULT_CATEGORY_LABELS[cat] },
    }));
  };

  const handleCoverUpload = async (file: File) => {
    setUploadingCover(true);
    setFormError('');
    try {
      const { dataUrl, approxKb } = await optimizeImageFile(file);
      setFormState((prev) => ({ ...prev, coverImage: dataUrl }));
      setCoverUrlInput('');
      setToastMsg(`Đã tải & tối ưu ảnh bìa (${approxKb} KB).`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Lỗi tải ảnh bìa.');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleAddGalleryFile = async (file: File) => {
    if (formState.gallery.length >= 6) {
      setFormError('Mỗi bài viết hỗ trợ tối đa 6 ảnh tư liệu.');
      return;
    }
    setUploadingGallery(true);
    setFormError('');
    try {
      const { dataUrl, approxKb } = await optimizeImageFile(file);
      const nextIndex = formState.gallery.length + 1;
      setFormState((prev) => ({
        ...prev,
        gallery: [
          ...prev.gallery,
          {
            src: dataUrl,
            caption: {
              vi: `Hình ${nextIndex} — Khoảnh khắc hoạt động Đội Ánh Sao Việt.`,
              ja: `図${nextIndex} — アッシュ・サオ・ベト文化チームの活動の様子。`,
              en: `Fig. ${nextIndex} — Anh Sao Viet Cultural Team activity moment.`,
            },
          },
        ],
      }));
      setToastMsg(`Đã thêm ảnh tư liệu (${approxKb} KB).`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Lỗi tải ảnh tư liệu.');
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleAddGalleryUrl = () => {
    const url = galleryUrlInput.trim();
    if (!url) return;
    if (formState.gallery.length >= 6) {
      setFormError('Mỗi bài viết hỗ trợ tối đa 6 ảnh tư liệu.');
      return;
    }
    const nextIndex = formState.gallery.length + 1;
    setFormState((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          src: url,
          caption: {
            vi: `Hình ${nextIndex} — Khoảnh khắc hoạt động Đội Ánh Sao Việt.`,
            ja: `図${nextIndex} — アッシュ・サオ・ベト文化チームの活動の様子。`,
            en: `Fig. ${nextIndex} — Anh Sao Viet Cultural Team activity moment.`,
          },
        },
      ],
    }));
    setGalleryUrlInput('');
  };

  const isLangComplete = (lang: FormLang) =>
    Boolean(
      formState.title[lang].trim() &&
        formState.subtitle[lang].trim() &&
        formState.summary[lang].trim() &&
        formState.location[lang].trim() &&
        formState.bodyText[lang].trim()
    );

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setFormError('');

    if (!formState.coverImage.trim()) {
      setFormError('Vui lòng chọn hoặc dán URL ảnh bìa cho bài viết.');
      return;
    }

    const langs: FormLang[] = ['vi', 'ja', 'en'];
    for (const l of langs) {
      if (!isLangComplete(l)) {
        setFormLang(l);
        const label =
          l === 'vi' ? 'Tiếng Việt' : l === 'ja' ? 'Tiếng Nhật (日本語)' : 'English';
        setFormError(
          `Vui lòng nhập đầy đủ Tiêu đề, Phụ đề, Địa điểm, Tóm tắt và Nội dung ở tab ${label}.`
        );
        return;
      }
    }

    setSavingPost(true);
    try {
      const splitParagraphs = (raw: string) =>
        raw
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);

      const postPayload: Omit<CulturalActivity, 'source'> = {
        id: formState.id,
        slug: formState.slug || slugifyAscii(formState.title.en || formState.title.vi),
        category: formState.category,
        categoryLabel: formState.categoryLabel,
        status: formState.status,
        dateISO: formState.dateISO,
        displayDate:
          formState.displayDate || formatDisplayDateFromISO(formState.dateISO),
        location: formState.location,
        title: formState.title,
        subtitle: formState.subtitle,
        summary: formState.summary,
        bodyParagraphs: {
          vi: splitParagraphs(formState.bodyText.vi),
          ja: splitParagraphs(formState.bodyText.ja),
          en: splitParagraphs(formState.bodyText.en),
        },
        coverImage: formState.coverImage.trim(),
        gallery:
          formState.gallery.length > 0
            ? formState.gallery
            : [
                {
                  src: formState.coverImage.trim(),
                  caption: {
                    vi: formState.title.vi,
                    ja: formState.title.ja,
                    en: formState.title.en,
                  },
                },
              ],
        metrics: {
          participants: formState.participants.trim() || '50+',
          volunteers: formState.volunteers.trim() || '13',
          format: formState.format,
        },
        featured: formState.featured,
        published: true,
      };

      await saveCulturalPost(postPayload, user.uid, isNewPost);
      setEditorOpen(false);
      setToastMsg(
        isNewPost
          ? 'Đã đăng bài viết mới lên hệ thống!'
          : 'Đã lưu cập nhật bài viết thành công!'
      );
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Không thể lưu bài viết. Vui lòng thử lại.'
      );
    } finally {
      setSavingPost(false);
    }
  };

  const handleSeedToCloud = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      const count = await seedInitialPostsToCloud(CULTURAL_ACTIVITIES, user.uid);
      setToastMsg(
        count > 0
          ? `Đã đồng bộ ${count} bài viết mẫu lên Cloud Firestore.`
          : 'Toàn bộ bài viết mẫu đã có sẵn trên Cloud.'
      );
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Lỗi khi đồng bộ bài viết mẫu.'
      );
    } finally {
      setSeeding(false);
    }
  };

  const handleToggleFeatured = async (post: CulturalActivity) => {
    if (!user) return;
    if (post.source !== 'cloud') {
      setToastMsg('Hãy bấm "Đồng bộ bài viết mẫu lên Cloud" trước khi chỉnh sửa nhanh.');
      return;
    }
    try {
      await togglePostFeatured(post.id, !post.featured);
      setToastMsg(
        !post.featured ? 'Đã ghim bài lên Tin nổi bật.' : 'Đã bỏ ghim bài nổi bật.'
      );
    } catch (err) {
      setToastMsg(err instanceof Error ? err.message : 'Lỗi cập nhật trạng thái.');
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deleteCulturalPost(postId);
      setConfirmDeleteId(null);
      setToastMsg('Đã xoá bài viết khỏi hệ thống.');
    } catch (err) {
      setToastMsg(err instanceof Error ? err.message : 'Không thể xoá bài viết.');
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.email) return;
    setAdminError('');
    try {
      await addAdminAllowlistMember(
        newAdminEmail,
        newAdminName,
        newAdminRole,
        user.email
      );
      setNewAdminEmail('');
      setNewAdminName('');
      setToastMsg('Đã thêm email Ban điều hành vào danh sách duyệt.');
      await loadAdmins(user.email);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Không thể thêm tài khoản.');
    }
  };

  const handleRemoveAdmin = async (entry: AdminAllowlistEntry) => {
    if (!user?.email) return;
    try {
      await removeAdminAllowlistMember(entry.id);
      setToastMsg(`Đã gỡ quyền của ${entry.email}.`);
      await loadAdmins(user.email);
    } catch (err) {
      setAdminError(err instanceof Error ? err.message : 'Không thể gỡ tài khoản.');
    }
  };

  // Loading state
  if (authLoading) {
    return (
      <div className="min-h-[60vh] bg-[#f8f5ef] flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#56381e] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-3 text-[15px] text-stone-600">
            Đang kiểm tra phiên đăng nhập Ban điều hành...
          </p>
        </div>
      </div>
    );
  }

  // Unauthenticated or Unauthorized View
  if (!user || !accessStatus.allowed) {
    return (
      <section className="min-h-[70vh] bg-[#f8f5ef] py-12 sm:py-20 px-4">
        <div className="max-w-lg mx-auto bg-white border border-stone-300 rounded-[4px] p-6 sm:p-9 shadow-sm">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-stone-600 hover-pumpkin-item origin-left cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Trang chủ</span>
          </button>

          <div className="mt-6 flex items-center gap-3">
            <img
              src="/assets/aistudio/9f250b5cbe66716eb459158dfbba9b6f_79cff553.jpeg"
              alt="Đội Ánh Sao Việt"
              className="w-14 h-14 rounded-full object-cover border border-[#8f7546]"
            />
            <div>
              <p className="text-[15px] uppercase tracking-[0.14em] text-[#8f7546] font-semibold">
                Hệ thống Quản trị Nội dung (CMS)
              </p>
              <h1 className="font-serif text-2xl font-semibold text-stone-900">
                Cổng Ban Điều Hành Ánh Sao Việt
              </h1>
            </div>
          </div>

          <p className="mt-4 text-[15px] sm:text-base text-stone-600 leading-relaxed">
            Khu vực dành riêng cho các tài khoản Google thuộc Ban điều hành đã được phê duyệt để thêm, chỉnh sửa, thay ảnh và quản lý bài đăng 3 ngôn ngữ (Việt · Nhật · Anh).
          </p>

          {authError && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-800 p-3.5 text-[15px] rounded-[3px]">
              {authError}
            </div>
          )}

          {user && !accessStatus.allowed && (
            <div className="mt-5 bg-amber-50 border border-amber-300 text-stone-800 p-4 rounded-[3px] text-[15px]">
              <p className="font-semibold text-[#9a3412]">
                Tài khoản chưa nằm trong danh sách Ban điều hành
              </p>
              <p className="mt-1 text-stone-700">
                Bạn đang đăng nhập bằng <strong>{user.email}</strong>. Vui lòng liên hệ Trưởng nhóm để thêm email này vào tab <em>Ban điều hành</em> hoặc chuyển sang tài khoản Google khác đã được duyệt.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#56381e] underline cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất & chọn tài khoản khác</span>
              </button>
            </div>
          )}

          {!user && (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Đăng nhập bằng Google (Ban điều hành)</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  const upcomingCount = displayPosts.filter((p) => p.status === 'upcoming').length;
  const completedCount = displayPosts.filter((p) => p.status === 'completed').length;
  const featuredCount = displayPosts.filter((p) => p.featured).length;

  return (
    <div className="bg-[#f8f5ef] min-h-screen pb-16">
      {/* Top CMS Workspace Header */}
      <section className="bg-white border-b border-stone-200 py-5 sm:py-6">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-[15px] text-stone-600">
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover-pumpkin-item origin-left cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Trang chủ</span>
              </button>
              <span className="text-stone-300">/</span>
              <span className="font-semibold text-[#56381e]">Quản trị CMS</span>
              <span className="text-stone-300">·</span>
              <span className="text-emerald-800 font-medium">
                {hasCloudData ? 'Đang đồng bộ Cloud Firestore' : 'Chế độ dữ liệu mẫu'}
              </span>
            </div>
            <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Hệ thống Quản lý Bài đăng & Tin tức
            </h1>
          </div>

          {/* Authenticated Admin Profile + Sign Out */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 bg-[#f8f5ef] border border-stone-200 px-3.5 py-2 rounded-[3px]">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'Admin'}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <ShieldCheck className="w-5 h-5 text-[#8f7546]" />
              )}
              <div className="text-sm leading-tight">
                <div className="font-semibold text-stone-900">
                  {user.displayName || user.email}
                </div>
                <div className="text-stone-500">
                  {user.email} · {accessStatus.role === 'owner' ? 'Trưởng nhóm / Owner' : 'Ban Content / Editor'}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[15px] font-medium text-stone-700 bg-white border border-stone-300 hover:border-[#e07000] rounded-[3px] hover-pumpkin-item cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>

        {/* Workspace Navigation Tabs */}
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mt-5 flex items-center gap-2 border-t border-stone-100 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('posts')}
            className={`px-4 py-2 text-[15px] font-semibold rounded-[3px] border transition-colors cursor-pointer ${
              activeTab === 'posts'
                ? 'bg-[#56381e] text-white border-[#56381e]'
                : 'bg-white text-stone-700 border-stone-300 hover:border-[#e07000]'
            }`}
          >
            Bài viết & Phóng sự ảnh ({displayPosts.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admins')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-[15px] font-semibold rounded-[3px] border transition-colors cursor-pointer ${
              activeTab === 'admins'
                ? 'bg-[#56381e] text-white border-[#56381e]'
                : 'bg-white text-stone-700 border-stone-300 hover:border-[#e07000]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Tài khoản Ban điều hành</span>
          </button>
        </div>
      </section>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mt-4">
          <div className="bg-emerald-900 text-white px-4 py-3 rounded-[3px] flex items-center justify-between gap-3 text-[15px] shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toastMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMsg('')}
              className="text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: POSTS MANAGER */}
      {activeTab === 'posts' && (
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mt-6 space-y-6">
          {/* Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white border border-stone-200 p-4 rounded-[3px]">
              <div className="text-[15px] text-stone-500">Tổng bài viết</div>
              <div className="mt-1 font-serif text-2xl font-semibold text-stone-900 tabular-nums">
                {displayPosts.length}
              </div>
            </div>
            <div className="bg-white border border-stone-200 p-4 rounded-[3px]">
              <div className="text-[15px] text-stone-500">Bài nổi bật</div>
              <div className="mt-1 font-serif text-2xl font-semibold text-[#c45b08] tabular-nums">
                {featuredCount}
              </div>
            </div>
            <div className="bg-white border border-stone-200 p-4 rounded-[3px]">
              <div className="text-[15px] text-stone-500">Sắp diễn ra</div>
              <div className="mt-1 font-serif text-2xl font-semibold text-emerald-800 tabular-nums">
                {upcomingCount}
              </div>
            </div>
            <div className="bg-white border border-stone-200 p-4 rounded-[3px]">
              <div className="text-[15px] text-stone-500">Đã tổ chức</div>
              <div className="mt-1 font-serif text-2xl font-semibold text-stone-800 tabular-nums">
                {completedCount}
              </div>
            </div>
          </div>

          {/* Seed Banner if Cloud Firestore doesn't have initial posts yet */}
          {!hasCloudData && (
            <div className="bg-white border border-[#8f7546] p-4 sm:p-5 rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-lg font-semibold text-stone-900">
                  Khởi tạo dữ liệu bài viết lên Cloud Firestore
                </h2>
                <p className="text-[15px] text-stone-600 mt-1">
                  Hiện trang web đang hiển thị {CULTURAL_ACTIVITIES.length} bài viết mẫu ban đầu. Bấm nút bên cạnh để nạp các bài này lên Cloud để chỉnh sửa, thay ảnh hoặc xoá trực tiếp.
                </p>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={handleSeedToCloud}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[15px] font-semibold text-white bg-[#8f7546] hover:bg-[#56381e] rounded-[3px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <CloudUpload className="w-4 h-4" />
                <span>{seeding ? 'Đang đồng bộ...' : 'Nạp bài viết mẫu lên Cloud'}</span>
              </button>
            </div>
          )}

          {/* Filter & Create Toolbar */}
          <div className="bg-white border border-stone-200 p-4 rounded-[4px] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm theo tiêu đề, địa điểm..."
                  className="w-full pl-9 pr-3 py-2 text-[15px] border border-stone-300 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as 'all' | 'upcoming' | 'completed' | 'featured'
                  )
                }
                className="px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white focus:outline-none focus:border-[#e07000]"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="upcoming">Sắp diễn ra</option>
                <option value="completed">Đã tổ chức</option>
                <option value="featured">Tin nổi bật</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as ActivityCategory)}
                className="px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white focus:outline-none focus:border-[#e07000]"
              >
                <option value="all">Tất cả chuyên mục</option>
                <option value="performance">{copy.categories.performance}</option>
                <option value="exhibition">{copy.categories.exhibition}</option>
                <option value="workshop">{copy.categories.workshop}</option>
                <option value="community">{copy.categories.community}</option>
              </select>
            </div>

            <button
              type="button"
              onClick={openCreateEditor}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tạo bài viết mới</span>
            </button>
          </div>

          {/* Posts List */}
          <div className="space-y-3.5">
            {filteredPosts.length === 0 ? (
              <div className="bg-white border border-stone-200 p-10 text-center rounded-[4px] text-[15px] text-stone-500">
                Không có bài viết nào phù hợp với bộ lọc hiện tại.
              </div>
            ) : (
              filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-stone-200 rounded-[4px] p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-[#8f7546] transition-colors"
                >
                  <div className="w-full sm:w-36 aspect-[16/10] sm:aspect-[4/3] bg-stone-100 rounded-[3px] overflow-hidden shrink-0 photo-pumpkin-frame">
                    <SafeImage
                      src={post.coverImage}
                      alt={post.title.vi}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-stone-500 tabular-nums">
                      <span
                        className={`font-semibold ${
                          post.status === 'upcoming'
                            ? 'text-emerald-800'
                            : 'text-[#785c34]'
                        }`}
                      >
                        {post.status === 'upcoming' ? 'Sắp diễn ra' : 'Đã tổ chức'}
                      </span>
                      <span>·</span>
                      <span>{post.categoryLabel.vi}</span>
                      <span>·</span>
                      <span>{post.displayDate}</span>
                      <span>·</span>
                      <span>{post.gallery.length} ảnh</span>
                    </div>

                    <h3 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-stone-900 line-clamp-1">
                      {post.title.vi}
                    </h3>

                    <p className="mt-1 text-[15px] text-stone-600 line-clamp-2">
                      {post.summary.vi}
                    </p>
                  </div>

                  {/* Row Actions */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                    <button
                      type="button"
                      onClick={() => handleToggleFeatured(post)}
                      title="Ghim tin nổi bật"
                      className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium border rounded-[3px] cursor-pointer transition-colors ${
                        post.featured
                          ? 'bg-amber-50 border-[#e07000] text-[#c45b08]'
                          : 'bg-white border-stone-300 text-stone-600 hover:border-[#e07000]'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${post.featured ? 'fill-current' : ''}`} />
                      <span className="hidden xl:inline">Nổi bật</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onPreviewActivity(post)}
                      className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium border border-stone-300 text-stone-700 hover:border-[#e07000] rounded-[3px] cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Xem</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditEditor(post)}
                      className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold bg-[#56381e] hover:bg-[#c45b08] text-white rounded-[3px] cursor-pointer transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Sửa</span>
                    </button>

                    {post.source === 'cloud' && (
                      confirmDeleteId === post.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeletePost(post.id)}
                            className="px-3 py-2 text-sm font-semibold bg-red-700 hover:bg-red-800 text-white rounded-[3px] cursor-pointer"
                          >
                            Xác nhận xoá
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-2 text-sm text-stone-600 border border-stone-300 rounded-[3px] cursor-pointer"
                          >
                            Huỷ
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(post.id)}
                          aria-label="Xoá bài viết"
                          className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium border border-red-200 text-red-700 hover:bg-red-50 rounded-[3px] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: EXECUTIVE BOARD ADMIN ALLOWLIST */}
      {activeTab === 'admins' && (
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 mt-6 space-y-6">
          <div className="bg-white border border-stone-200 rounded-[4px] p-5 sm:p-6">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900">
              Cấp quyền Quản trị cho Thành viên Ban Điều Hành
            </h2>
            <p className="mt-1.5 text-[15px] text-stone-600">
              Nhập địa chỉ Gmail / Google của thành viên Ban điều hành để họ có thể đăng nhập vào trang Quản trị CMS và đăng bài mới.
            </p>

            {adminError && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-800 p-3 text-[15px] rounded-[3px]">
                {adminError}
              </div>
            )}

            <form
              onSubmit={handleAddAdmin}
              className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
            >
              <div className="sm:col-span-5">
                <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                  Email Google *
                </label>
                <input
                  type="email"
                  required
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="thanhvien@gmail.com"
                  className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                  Tên hiển thị
                </label>
                <input
                  type="text"
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  placeholder="VD: Nguyễn Phi Yến (Trưởng nhóm)"
                  className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                  Vai trò
                </label>
                <select
                  value={newAdminRole}
                  onChange={(e) => setNewAdminRole(e.target.value as 'editor' | 'owner')}
                  className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white focus:outline-none focus:border-[#e07000]"
                >
                  <option value="editor">Ban Content (Editor)</option>
                  <option value="owner">Ban Điều Hành (Owner)</option>
                </select>
              </div>

              <div className="sm:col-span-12 flex justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Cấp quyền quản trị</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white border border-stone-200 rounded-[4px] p-5 sm:p-6">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Danh sách Tài khoản đã được duyệt
            </h3>

            <div className="mt-4 divide-y divide-stone-100">
              {BOOTSTRAPPED_ADMIN_EMAILS.map((email) => (
                <div
                  key={email}
                  className="py-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-semibold text-stone-900 text-[15px]">
                      {email}
                    </div>
                    <div className="text-sm text-stone-500">
                      Quản trị viên gốc (Bootstrapped Owner)
                    </div>
                  </div>
                  <span className="text-sm font-medium text-[#785c34]">Cố định</span>
                </div>
              ))}

              {adminsLoading ? (
                <p className="py-4 text-[15px] text-stone-500">Đang tải danh sách...</p>
              ) : (
                admins.map((entry) => (
                  <div
                    key={entry.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-semibold text-stone-900 text-[15px]">
                        {entry.displayName} · {entry.email}
                      </div>
                      <div className="text-sm text-stone-500">
                        Vai trò: {entry.role === 'owner' ? 'Owner' : 'Editor'} · Duyệt bởi {entry.addedByEmail}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveAdmin(entry)}
                      className="px-3 py-1.5 text-sm font-medium text-red-700 border border-red-200 hover:bg-red-50 rounded-[3px] cursor-pointer"
                    >
                      Gỡ quyền
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* POST CREATE / EDIT MODAL */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-[2px] flex items-start justify-center p-2 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setEditorOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-4xl rounded-[4px] border border-stone-300 shadow-2xl my-2 sm:my-6 overflow-hidden"
          >
            <div className="bg-[#56381e] text-white px-5 py-4 flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold">
                {isNewPost ? 'Tạo bài viết mới (3 ngôn ngữ)' : 'Chỉnh sửa bài viết'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePost} className="p-5 sm:p-7 space-y-6">
              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 text-[15px] rounded-[3px]">
                  {formError}
                </div>
              )}

              {/* 1. Shared Classification & Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Chuyên mục
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      handleCategoryChange(
                        e.target.value as Exclude<ActivityCategory, 'all'>
                      )
                    }
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white"
                  >
                    <option value="workshop">Workshop trải nghiệm</option>
                    <option value="exhibition">Triển lãm theo chủ đề</option>
                    <option value="performance">Biểu diễn nghệ thuật</option>
                    <option value="community">Giao lưu cộng đồng</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Trạng thái
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        status: e.target.value as 'completed' | 'upcoming',
                      }))
                    }
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white"
                  >
                    <option value="upcoming">Sắp diễn ra</option>
                    <option value="completed">Đã tổ chức</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Ngày sự kiện
                  </label>
                  <input
                    type="date"
                    value={formState.dateISO}
                    onChange={(e) => {
                      const iso = e.target.value;
                      setFormState((prev) => ({
                        ...prev,
                        dateISO: iso,
                        displayDate: formatDisplayDateFromISO(iso),
                      }));
                    }}
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Quy mô / Lượt tham gia
                  </label>
                  <input
                    type="text"
                    value={formState.participants}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, participants: e.target.value }))
                    }
                    placeholder="VD: 40 chỗ hoặc 250+"
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <label className="inline-flex items-center gap-2 text-[15px] font-medium text-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="w-4 h-4 accent-[#c45b08]"
                  />
                  <span>Ghim làm Tin Nổi bật trên Carousel Trang chủ</span>
                </label>
              </div>

              {/* 2. Cover Image Upload / URL */}
              <div className="bg-[#f8f5ef] border border-stone-200 p-4 rounded-[4px] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Ảnh bìa bài viết (Tải từ thiết bị hoặc Dán URL)
                  </h3>
                  <div className="flex items-center gap-2">
                    <input
                      ref={coverFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleCoverUpload(file);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploadingCover}
                      onClick={() => coverFileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold bg-[#56381e] hover:bg-[#c45b08] text-white rounded-[3px] cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-4 h-4" />
                      <span>{uploadingCover ? 'Đang nén ảnh...' : 'Tải ảnh từ máy'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4 aspect-[16/10] bg-stone-200 rounded-[3px] overflow-hidden border border-stone-300">
                    <SafeImage
                      src={formState.coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-8 space-y-2">
                    <label className="block text-sm font-medium text-stone-700">
                      Hoặc dán đường dẫn ảnh (URL) bên ngoài:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={coverUrlInput}
                        onChange={(e) => setCoverUrlInput(e.target.value)}
                        placeholder="https://..."
                        className="flex-1 px-3 py-2 text-[15px] bg-white border border-stone-300 rounded-[3px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (coverUrlInput.trim()) {
                            setFormState((prev) => ({
                              ...prev,
                              coverImage: coverUrlInput.trim(),
                            }));
                          }
                        }}
                        className="px-3.5 py-2 text-sm font-semibold bg-white border border-stone-300 hover:border-[#e07000] rounded-[3px] cursor-pointer"
                      >
                        Áp dụng URL
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Trilingual Content Tabs (VI / JA / EN) */}
              <div className="border border-stone-200 rounded-[4px] overflow-hidden">
                <div className="bg-stone-100 border-b border-stone-200 px-3 pt-2.5 flex flex-wrap gap-1.5">
                  {(['vi', 'ja', 'en'] as FormLang[]).map((lang) => {
                    const active = formLang === lang;
                    const ready = isLangComplete(lang);
                    const label =
                      lang === 'vi'
                        ? 'Tiếng Việt (VI)'
                        : lang === 'ja'
                          ? '日本語 (JA)'
                          : 'English (EN)';
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setFormLang(lang)}
                        className={`px-4 py-2 text-[15px] font-semibold rounded-t-[3px] border-t border-x transition-colors cursor-pointer flex items-center gap-2 ${
                          active
                            ? 'bg-white text-[#56381e] border-stone-300 -mb-px pb-2.5'
                            : 'bg-stone-200/70 text-stone-600 border-transparent hover:text-stone-900'
                        }`}
                      >
                        <span>{label}</span>
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded-[2px] ${
                            ready
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {ready ? 'Đủ' : 'Thiếu'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 sm:p-5 space-y-4 bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                        Tiêu đề ({formLang.toUpperCase()}) *
                      </label>
                      <input
                        type="text"
                        value={formState.title[formLang]}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            title: { ...prev.title, [formLang]: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                        placeholder="Nhập tiêu đề bài viết..."
                      />
                    </div>

                    <div>
                      <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                        Địa điểm ({formLang.toUpperCase()}) *
                      </label>
                      <input
                        type="text"
                        value={formState.location[formLang]}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            location: { ...prev.location, [formLang]: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                        Phụ đề ngắn ({formLang.toUpperCase()}) *
                      </label>
                      <input
                        type="text"
                        value={formState.subtitle[formLang]}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            subtitle: { ...prev.subtitle, [formLang]: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                        Nhãn chuyên mục / Hình thức ({formLang.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={formState.categoryLabel[formLang]}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            categoryLabel: {
                              ...prev.categoryLabel,
                              [formLang]: e.target.value,
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Tóm tắt hiển thị ngoài thẻ ({formLang.toUpperCase()}) *
                    </label>
                    <textarea
                      rows={2}
                      value={formState.summary[formLang]}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          summary: { ...prev.summary, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Nội dung chi tiết ({formLang.toUpperCase()}) — Xuống 2 dòng để tách đoạn *
                    </label>
                    <textarea
                      rows={5}
                      value={formState.bodyText[formLang]}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          bodyText: { ...prev.bodyText, [formLang]: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Multi-photo Gallery Manager */}
              <div className="bg-[#f8f5ef] border border-stone-200 p-4 rounded-[4px] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-stone-900">
                      Bộ sưu tập ảnh phóng sự ({formState.gallery.length}/6)
                    </h3>
                    <p className="text-sm text-stone-600">
                      Chú thích bên dưới đang sửa cho ngôn ngữ: <strong>{formLang.toUpperCase()}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={galleryFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleAddGalleryFile(file);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploadingGallery || formState.gallery.length >= 6}
                      onClick={() => galleryFileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold bg-white border border-[#8f7546] text-[#56381e] hover:border-[#e07000] rounded-[3px] cursor-pointer disabled:opacity-50"
                    >
                      <ImagePlus className="w-4 h-4" />
                      <span>{uploadingGallery ? 'Đang xử lý...' : 'Thêm ảnh từ máy'}</span>
                    </button>
                  </div>
                </div>

                {/* Add Gallery Photo by URL */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Hoặc dán URL ảnh thêm vào phóng sự..."
                    className="flex-1 px-3 py-2 text-[15px] bg-white border border-stone-300 rounded-[3px]"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryUrl}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold bg-white border border-stone-300 hover:border-[#e07000] rounded-[3px] cursor-pointer"
                  >
                    <LinkIcon className="w-4 h-4" />
                    <span>Thêm URL</span>
                  </button>
                </div>

                {formState.gallery.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {formState.gallery.map((photo, idx) => (
                      <div
                        key={`${idx}-${photo.src.slice(0, 24)}`}
                        className="bg-white border border-stone-200 p-2.5 rounded-[3px] flex gap-3 items-start"
                      >
                        <div className="w-20 h-16 bg-stone-100 rounded-[2px] overflow-hidden shrink-0">
                          <SafeImage
                            src={photo.src}
                            alt={`Gallery ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            value={photo.caption[formLang]}
                            onChange={(e) => {
                              const nextVal = e.target.value;
                              setFormState((prev) => ({
                                ...prev,
                                gallery: prev.gallery.map((item, gIdx) =>
                                  gIdx === idx
                                    ? {
                                        ...item,
                                        caption: {
                                          ...item.caption,
                                          [formLang]: nextVal,
                                        },
                                      }
                                    : item
                                ),
                              }));
                            }}
                            placeholder={`Chú thích (${formLang.toUpperCase()})`}
                            className="w-full px-2.5 py-1.5 text-sm border border-stone-300 rounded-[2px]"
                          />
                          <div className="mt-1.5 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                setFormState((prev) => ({
                                  ...prev,
                                  gallery: prev.gallery.filter((_, gIdx) => gIdx !== idx),
                                }))
                              }
                              className="text-xs font-medium text-red-700 hover:underline cursor-pointer"
                            >
                              Xoá ảnh này
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Footer */}
              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-5 py-2.5 text-[15px] font-medium text-stone-700 border border-stone-300 rounded-[3px] cursor-pointer"
                >
                  Huỷ bỏ
                </button>
                <button
                  type="submit"
                  disabled={savingPost}
                  className="px-6 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {savingPost
                    ? 'Đang lưu bài viết...'
                    : isNewPost
                      ? 'Đăng bài viết'
                      : 'Lưu thay đổi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
