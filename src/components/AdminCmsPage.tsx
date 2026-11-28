import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Eye,
  GraduationCap,
  ImagePlus,
  Link as LinkIcon,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import type {
  AdminAllowlistEntry,
  CulturalActivity,
  GalleryPhoto,
  Language,
  TeamDepartment,
  TeamMember,
} from '../types/cultural';
import { TEAM_MEMBERS } from '../data/culturalData';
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
  slugifyAscii,
  togglePostFeatured,
} from '../lib/postsService';
import {
  deleteTeamMember,
  saveTeamMember,
  seedMembersBatchToCloud,
} from '../lib/membersService';
import { SafeImage } from './SafeImage';

interface AdminCmsPageProps {
  language: Language;
  cloudPosts: CulturalActivity[];
  cloudMembers: TeamMember[];
  onNavigateHome: () => void;
  onPreviewActivity: (activity: CulturalActivity) => void;
}

type EditorTab = 'posts' | 'members' | 'admins';
type FormLang = 'vi' | 'ja';

interface MemberFormState {
  id: string;
  order: number;
  name: string;
  furigana: string;
  department: Exclude<TeamDepartment, 'all'>;
  gender: 'male' | 'female';
  avatar: string;
  avatarPosition: 'object-top' | 'object-center' | 'object-bottom';
  highlight: boolean;
  role: Record<FormLang, string>;
  affiliation: Record<FormLang, string>;
  yearOrStatus: Record<FormLang, string>;
  bio: Record<FormLang, string>;
}

function createEmptyMemberForm(nextOrder = 1): MemberFormState {
  return {
    id: '',
    order: nextOrder,
    name: '',
    furigana: '',
    department: 'content',
    gender: 'female',
    avatar: '',
    avatarPosition: 'object-top',
    highlight: false,
    role: { vi: '', ja: '' },
    affiliation: { vi: '', ja: '' },
    yearOrStatus: { vi: '', ja: '' },
    bio: { vi: '', ja: '' },
  };
}

function memberToForm(member: TeamMember): MemberFormState {
  const pos =
    member.avatarPosition === 'object-center' ||
    member.avatarPosition === 'object-bottom'
      ? member.avatarPosition
      : 'object-top';
  return {
    id: member.id,
    order: member.order,
    name: member.name,
    furigana: member.furigana,
    department: member.department,
    gender: member.gender,
    avatar: member.avatar,
    avatarPosition: pos,
    highlight: Boolean(member.highlight),
    role: { vi: member.role.vi, ja: member.role.ja },
    affiliation: { vi: member.affiliation.vi, ja: member.affiliation.ja },
    yearOrStatus: { vi: member.yearOrStatus.vi, ja: member.yearOrStatus.ja },
    bio: { vi: member.bio.vi, ja: member.bio.ja },
  };
}

interface PostFormState {
  id: string;
  slug: string;
  status: 'completed' | 'upcoming';
  dateISO: string;
  displayDate: string;
  featured: boolean;
  participants: string;
  volunteers: string;
  coverImage: string;
  location: Record<FormLang, string>;
  title: Record<FormLang, string>;
  subtitle: Record<FormLang, string>;
  summary: Record<FormLang, string>;
  format: Record<FormLang, string>;
  bodyText: Record<FormLang, string>;
  gallery: GalleryPhoto[];
}

function createEmptyPostForm(): PostFormState {
  const todayISO = new Date().toISOString().slice(0, 10);
  return {
    id: '',
    slug: '',
    status: 'upcoming',
    dateISO: todayISO,
    displayDate: formatDisplayDateFromISO(todayISO),
    featured: false,
    participants: '',
    volunteers: '',
    coverImage: '',
    location: { vi: '', ja: '' },
    title: { vi: '', ja: '' },
    subtitle: { vi: '', ja: '' },
    summary: { vi: '', ja: '' },
    format: { vi: '', ja: '' },
    bodyText: { vi: '', ja: '' },
    gallery: [],
  };
}

function activityToForm(activity: CulturalActivity): PostFormState {
  return {
    id: activity.id,
    slug: activity.slug,
    status: activity.status,
    dateISO: activity.dateISO,
    displayDate: activity.displayDate,
    featured: Boolean(activity.featured),
    participants: activity.metrics.participants,
    volunteers: activity.metrics.volunteers,
    coverImage: activity.coverImage,
    location: { vi: activity.location.vi, ja: activity.location.ja },
    title: { vi: activity.title.vi, ja: activity.title.ja },
    subtitle: { vi: activity.subtitle.vi, ja: activity.subtitle.ja },
    summary: { vi: activity.summary.vi, ja: activity.summary.ja },
    format: { vi: activity.metrics.format.vi, ja: activity.metrics.format.ja },
    bodyText: {
      vi: activity.bodyParagraphs.vi.join('\n\n'),
      ja: activity.bodyParagraphs.ja.join('\n\n'),
    },
    gallery: activity.gallery.map((g) => ({
      src: g.src,
      caption: { vi: g.caption.vi, ja: g.caption.ja },
    })),
  };
}

export function AdminCmsPage({
  cloudPosts,
  cloudMembers,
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

  const [editorOpen, setEditorOpen] = useState(false);
  const [isNewPost, setIsNewPost] = useState(true);
  const [formState, setFormState] = useState<PostFormState>(createEmptyPostForm);
  const [formLang, setFormLang] = useState<FormLang>('vi');
  const [savingPost, setSavingPost] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [coverUrlInput, setCoverUrlInput] = useState('');
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Team Members CMS state
  const [memberSearchQuery, setMemberSearchQuery] = useState('');
  const [memberDeptFilter, setMemberDeptFilter] = useState<TeamDepartment>('all');
  const [memberEditorOpen, setMemberEditorOpen] = useState(false);
  const [isNewMember, setIsNewMember] = useState(true);
  const [memberFormState, setMemberFormState] = useState<MemberFormState>(() =>
    createEmptyMemberForm(1)
  );
  const [memberFormLang, setMemberFormLang] = useState<FormLang>('vi');
  const [savingMember, setSavingMember] = useState(false);
  const [uploadingMemberAvatar, setUploadingMemberAvatar] = useState(false);
  const [memberAvatarUrlInput, setMemberAvatarUrlInput] = useState('');
  const [memberFormError, setMemberFormError] = useState('');
  const [confirmDeleteMemberId, setConfirmDeleteMemberId] = useState<string | null>(null);
  const [syncingMembers, setSyncingMembers] = useState(false);

  // Admin allowlist state
  const [admins, setAdmins] = useState<AdminAllowlistEntry[]>([]);
  const [adminsLoading, setAdminsLoading] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState<'editor' | 'owner'>('editor');
  const [adminError, setAdminError] = useState('');

  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);
  const memberAvatarFileRef = useRef<HTMLInputElement>(null);

  const displayPosts = cloudPosts;
  const hasCloudMembers = cloudMembers.length > 0;
  const displayMembers = hasCloudMembers ? cloudMembers : TEAM_MEMBERS;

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
      if (!q) return true;
      return (
        post.title.vi.toLowerCase().includes(q) ||
        post.title.ja.toLowerCase().includes(q) ||
        post.location.vi.toLowerCase().includes(q)
      );
    });
  }, [displayPosts, searchQuery]);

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
    setIsNewPost(false);
    const converted = activityToForm(post);
    setFormState(converted);
    setCoverUrlInput(converted.coverImage.startsWith('data:') ? '' : converted.coverImage);
    setGalleryUrlInput('');
    setFormLang('vi');
    setFormError('');
    setEditorOpen(true);
  };

  const handleCoverUpload = async (file: File) => {
    setUploadingCover(true);
    setFormError('');
    try {
      const { dataUrl } = await optimizeImageFile(file);
      setFormState((prev) => ({ ...prev, coverImage: dataUrl }));
      setCoverUrlInput('');
      setToastMsg('Đã chọn ảnh bìa.');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Lỗi tải ảnh bìa.');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleAddGalleryFile = async (file: File) => {
    if (formState.gallery.length >= 6) {
      setFormError('Tối đa 6 ảnh cho mỗi bài viết.');
      return;
    }
    setUploadingGallery(true);
    setFormError('');
    try {
      const { dataUrl } = await optimizeImageFile(file);
      setFormState((prev) => ({
        ...prev,
        gallery: [
          ...prev.gallery,
          {
            src: dataUrl,
            caption: { vi: '', ja: '' },
          },
        ],
      }));
      setToastMsg('Đã thêm ảnh.');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Lỗi tải ảnh.');
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleAddGalleryUrl = () => {
    const url = galleryUrlInput.trim();
    if (!url) return;
    if (formState.gallery.length >= 6) {
      setFormError('Tối đa 6 ảnh cho mỗi bài viết.');
      return;
    }
    setFormState((prev) => ({
      ...prev,
      gallery: [
        ...prev.gallery,
        {
          src: url,
          caption: { vi: '', ja: '' },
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

    const langs: FormLang[] = ['vi', 'ja'];
    for (const l of langs) {
      if (!isLangComplete(l)) {
        setFormLang(l);
        const label = l === 'vi' ? 'Tiếng Việt' : 'Tiếng Nhật (日本語)';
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

      const postPayload: CulturalActivity = {
        id: formState.id,
        slug: formState.slug || slugifyAscii(formState.title.vi),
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
                  },
                },
              ],
        metrics: {
          participants: formState.participants.trim() || '—',
          volunteers: formState.volunteers.trim() || '—',
          format: formState.format,
        },
        featured: formState.featured,
        published: true,
      };

      await saveCulturalPost(postPayload, user.uid, isNewPost);
      setEditorOpen(false);
      setToastMsg(isNewPost ? 'Đã đăng bài viết.' : 'Đã lưu thay đổi.');
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Không thể lưu bài viết.'
      );
    } finally {
      setSavingPost(false);
    }
  };

  const handleToggleFeatured = async (post: CulturalActivity) => {
    if (!user) return;
    try {
      await togglePostFeatured(post.id, !post.featured);
      setToastMsg(!post.featured ? 'Đã ghim Tin nổi bật.' : 'Đã bỏ ghim.');
    } catch (err) {
      setToastMsg(err instanceof Error ? err.message : 'Lỗi cập nhật.');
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

  // Member Manager filtering & CRUD
  const filteredMembers = useMemo(() => {
    const q = memberSearchQuery.trim().toLowerCase();
    return displayMembers.filter((m) => {
      if (memberDeptFilter !== 'all' && m.department !== memberDeptFilter) {
        return false;
      }
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.furigana.toLowerCase().includes(q) ||
        m.role.vi.toLowerCase().includes(q) ||
        m.affiliation.vi.toLowerCase().includes(q)
      );
    });
  }, [displayMembers, memberSearchQuery, memberDeptFilter]);

  const openCreateMemberEditor = () => {
    const maxOrder = displayMembers.reduce((max, m) => Math.max(max, m.order), 0);
    setIsNewMember(true);
    const fresh = createEmptyMemberForm(maxOrder + 1);
    setMemberFormState(fresh);
    setMemberAvatarUrlInput('');
    setMemberFormLang('vi');
    setMemberFormError('');
    setMemberEditorOpen(true);
  };

  const openEditMemberEditor = (member: TeamMember) => {
    setIsNewMember(false);
    const converted = memberToForm(member);
    setMemberFormState(converted);
    setMemberAvatarUrlInput(
      converted.avatar.startsWith('data:') ? '' : converted.avatar
    );
    setMemberFormLang('vi');
    setMemberFormError('');
    setMemberEditorOpen(true);
  };

  const handleMemberAvatarUpload = async (file: File) => {
    setUploadingMemberAvatar(true);
    setMemberFormError('');
    try {
      const { dataUrl } = await optimizeImageFile(file);
      setMemberFormState((prev) => ({ ...prev, avatar: dataUrl }));
      setMemberAvatarUrlInput('');
      setToastMsg('Đã chọn ảnh thành viên.');
    } catch (err) {
      setMemberFormError(
        err instanceof Error ? err.message : 'Lỗi tải ảnh thành viên.'
      );
    } finally {
      setUploadingMemberAvatar(false);
    }
  };

  const isMemberLangComplete = (lang: FormLang) =>
    Boolean(
      memberFormState.role[lang].trim() &&
        memberFormState.affiliation[lang].trim() &&
        memberFormState.yearOrStatus[lang].trim() &&
        memberFormState.bio[lang].trim()
    );

  const handleSyncBuiltInMembers = async () => {
    if (!user) return;
    setSyncingMembers(true);
    try {
      await seedMembersBatchToCloud(TEAM_MEMBERS, user.uid);
      setToastMsg('Đã đồng bộ danh sách thành viên lên Cloud.');
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Không thể đồng bộ thành viên.'
      );
    } finally {
      setSyncingMembers(false);
    }
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setMemberFormError('');

    if (!memberFormState.avatar.trim()) {
      setMemberFormError('Vui lòng tải ảnh hoặc dán URL ảnh cho thành viên.');
      return;
    }
    if (memberFormState.avatar.trim().length > 350000) {
      setMemberFormError(
        'Ảnh thành viên quá lớn. Vui lòng chọn ảnh nhẹ hơn hoặc dán URL ảnh.'
      );
      return;
    }
    if (!memberFormState.name.trim() || !memberFormState.furigana.trim()) {
      setMemberFormError('Vui lòng nhập đầy đủ Họ tên và Furigana.');
      return;
    }

    const langs: FormLang[] = ['vi', 'ja'];
    for (const l of langs) {
      if (!isMemberLangComplete(l)) {
        setMemberFormLang(l);
        const label = l === 'vi' ? 'Tiếng Việt' : 'Tiếng Nhật (日本語)';
        setMemberFormError(
          `Vui lòng nhập đầy đủ Vai trò, Đơn vị/Trường, Năm học/Tình trạng và Giới thiệu ở tab ${label}.`
        );
        return;
      }
    }

    setSavingMember(true);
    try {
      const payload: TeamMember = {
        id: memberFormState.id,
        order: Number(memberFormState.order) || 1,
        name: memberFormState.name.trim(),
        furigana: memberFormState.furigana.trim(),
        department: memberFormState.department,
        gender: memberFormState.gender,
        avatar: memberFormState.avatar.trim(),
        avatarPosition: memberFormState.avatarPosition,
        highlight: memberFormState.highlight,
        role: memberFormState.role,
        affiliation: memberFormState.affiliation,
        yearOrStatus: memberFormState.yearOrStatus,
        bio: memberFormState.bio,
        published: true,
      };

      if (!hasCloudMembers) {
        if (isNewMember) {
          await seedMembersBatchToCloud(TEAM_MEMBERS, user.uid);
          await saveTeamMember(payload, user.uid, true);
        } else {
          const merged = TEAM_MEMBERS.map((m) =>
            m.id === payload.id ? payload : m
          );
          await seedMembersBatchToCloud(merged, user.uid);
        }
      } else {
        await saveTeamMember(payload, user.uid, isNewMember);
      }

      setMemberEditorOpen(false);
      setToastMsg(
        isNewMember
          ? 'Đã thêm thành viên mới.'
          : 'Đã cập nhật thông tin thành viên.'
      );
    } catch (err) {
      setMemberFormError(
        err instanceof Error ? err.message : 'Không thể lưu thông tin thành viên.'
      );
    } finally {
      setSavingMember(false);
    }
  };

  const handleDeleteMember = async (memberId: string) => {
    if (!user) return;
    try {
      if (!hasCloudMembers) {
        const remaining = TEAM_MEMBERS.filter((m) => m.id !== memberId);
        await seedMembersBatchToCloud(remaining, user.uid);
      } else {
        await deleteTeamMember(memberId);
      }
      setConfirmDeleteMemberId(null);
      setToastMsg('Đã xoá thành viên khỏi danh sách.');
    } catch (err) {
      setToastMsg(
        err instanceof Error ? err.message : 'Không thể xoá thành viên.'
      );
    }
  };

  // Loading state
  if (authLoading) {
    return (
      <div className="min-h-[60vh] bg-grid-cream flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#56381e] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-3 text-[15px] text-stone-600">Đang kiểm tra...</p>
        </div>
      </div>
    );
  }

  // Unauthenticated or Unauthorized View
  if (!user || !accessStatus.allowed) {
    return (
      <section className="min-h-[70vh] bg-grid-cream py-12 sm:py-20 px-4">
        <div className="max-w-lg mx-auto bg-white border border-stone-300 rounded-[4px] p-6 sm:p-9 shadow-sm">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-stone-600 hover-pumpkin-item origin-left cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Trang chủ</span>
          </button>

          <div className="mt-6 flex items-center gap-3">
            <img
              src="/assets/aistudio/9f250b5cbe66716eb459158dfbba9b6f_79cff553.jpeg"
              alt="Đội Ánh Sao Việt"
              className="w-14 h-14 rounded-full object-cover border border-[#8f7546]"
            />
            <div>
              <p className="text-[15px] uppercase tracking-[0.14em] text-[#8f7546] font-semibold">
                Quản trị Nội dung
              </p>
              <h1 className="font-serif text-2xl font-semibold text-stone-900">
                Ban Điều Hành Ánh Sao Việt
              </h1>
            </div>
          </div>

          <p className="mt-4 text-[15px] sm:text-base text-stone-600 leading-relaxed">
            Đăng nhập bằng tài khoản Google Ban điều hành để đăng và quản lý bài viết.
          </p>

          {authError && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-800 p-3.5 text-[15px] rounded-[3px]">
              {authError}
            </div>
          )}

          {user && !accessStatus.allowed && (
            <div className="mt-5 bg-amber-50 border border-amber-300 text-stone-800 p-4 rounded-[3px] text-[15px]">
              <p className="font-semibold text-[#9a3412]">
                Tài khoản chưa được cấp quyền
              </p>
              <p className="mt-1 text-stone-700">
                Email <strong>{user.email}</strong> chưa có trong danh sách Ban điều hành.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#56381e] underline cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Đổi tài khoản Google</span>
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
              <span>Đăng nhập bằng Google</span>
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
    <div className="bg-grid-cream min-h-screen pb-16">
      {/* Top CMS Workspace Header */}
      <section className="bg-grid-light border-b border-stone-200 py-5 sm:py-6">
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
            </div>
            <h1 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
              Quản lý Bài viết & Tin tức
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
                  {user.email} · {accessStatus.role === 'owner' ? 'Trưởng nhóm' : 'Ban Content'}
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
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mt-5 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
          <button
            type="button"
            onClick={() => setActiveTab('posts')}
            className={`px-4 py-2 text-[15px] font-semibold rounded-[3px] border transition-colors cursor-pointer ${
              activeTab === 'posts'
                ? 'bg-[#56381e] text-white border-[#56381e]'
                : 'bg-white text-stone-700 border-stone-300 hover:border-[#e07000]'
            }`}
          >
            Bài viết ({displayPosts.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('members')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-[15px] font-semibold rounded-[3px] border transition-colors cursor-pointer ${
              activeTab === 'members'
                ? 'bg-[#56381e] text-white border-[#56381e]'
                : 'bg-white text-stone-700 border-stone-300 hover:border-[#e07000]'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Thành viên ({displayMembers.length})</span>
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
            <span>Ban điều hành</span>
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

          {/* Filter & Create Toolbar */}
          <div className="bg-white border border-stone-200 p-4 rounded-[4px] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative flex-1 min-w-[200px] max-w-md">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài viết..."
                  className="w-full pl-9 pr-3 py-2 text-[15px] border border-stone-300 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                />
              </div>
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
                Chưa có bài viết nào.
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

                    {confirmDeleteId === post.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id)}
                          className="px-3 py-2 text-sm font-semibold bg-red-700 hover:bg-red-800 text-white rounded-[3px] cursor-pointer"
                        >
                          Xác nhận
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
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TEAM MEMBERS MANAGER */}
      {activeTab === 'members' && (
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mt-6 space-y-5">
          {!hasCloudMembers && (
            <div className="bg-[#fdf8f0] border border-[#d4b075] p-4 rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[15px] text-stone-700">
                Đang hiển thị danh sách thành viên mặc định. Nhấn <strong>Đồng bộ lên Cloud</strong> hoặc chỉnh sửa trực tiếp bất kỳ thành viên nào để lưu trên hệ thống.
              </div>
              <button
                type="button"
                disabled={syncingMembers}
                onClick={handleSyncBuiltInMembers}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${syncingMembers ? 'animate-spin' : ''}`} />
                <span>{syncingMembers ? 'Đang đồng bộ...' : 'Đồng bộ lên Cloud'}</span>
              </button>
            </div>
          )}

          {/* Filter & Add Member Toolbar */}
          <div className="bg-white border border-stone-200 p-4 rounded-[4px] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={memberSearchQuery}
                  onChange={(e) => setMemberSearchQuery(e.target.value)}
                  placeholder="Tìm tên, vai trò, trường..."
                  className="w-full pl-9 pr-3 py-2 text-[15px] border border-stone-300 rounded-[3px] focus:outline-none focus:border-[#e07000]"
                />
              </div>

              <select
                value={memberDeptFilter}
                onChange={(e) => setMemberDeptFilter(e.target.value as TeamDepartment)}
                className="px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white focus:outline-none focus:border-[#e07000]"
              >
                <option value="all">Tất cả ban</option>
                <option value="leadership_hr">Điều hành & Nhân sự</option>
                <option value="content">Ban Nội dung (Content)</option>
                <option value="event_finance">Sự kiện & Tài chính</option>
                <option value="tech_logistics">Kỹ thuật & Hậu cần</option>
              </select>
            </div>

            <button
              type="button"
              onClick={openCreateMemberEditor}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Thêm thành viên mới</span>
            </button>
          </div>

          {/* Members Roster List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredMembers.length === 0 ? (
              <div className="lg:col-span-2 bg-white border border-stone-200 p-10 text-center rounded-[4px] text-[15px] text-stone-500">
                Không tìm thấy thành viên phù hợp.
              </div>
            ) : (
              filteredMembers.map((member) => (
                <article
                  key={member.id}
                  className="bg-white border border-stone-200 rounded-[4px] p-4 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-[#8f7546] transition-colors"
                >
                  <div className="w-24 h-24 sm:w-24 sm:h-24 bg-stone-100 rounded-[4px] overflow-hidden shrink-0 border border-stone-200 photo-pumpkin-frame">
                    <SafeImage
                      src={member.avatar}
                      alt={member.name}
                      className={`w-full h-full object-cover ${member.avatarPosition ?? 'object-top'}`}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide">
                      <span className="text-[#8f7546] tabular-nums">#{member.order}</span>
                      {member.highlight && (
                        <span className="inline-flex items-center gap-1 text-[#c45b08]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Trưởng nhóm</span>
                        </span>
                      )}
                      <span className="text-stone-400">·</span>
                      <span className="text-[#56381e]">{member.role.vi}</span>
                    </div>

                    <h3 className="mt-0.5 font-sans text-lg font-bold text-stone-900 truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-stone-500 truncate">{member.furigana}</p>

                    <div className="mt-1.5 flex items-center gap-1.5 text-sm text-stone-600 truncate">
                      <GraduationCap className="w-3.5 h-3.5 text-[#8f7546] shrink-0" />
                      <span className="truncate">
                        {member.affiliation.vi} · {member.yearOrStatus.vi}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditMemberEditor(member)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-semibold bg-[#56381e] hover:bg-[#c45b08] text-white rounded-[3px] cursor-pointer transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>

                      {confirmDeleteMemberId === member.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeleteMember(member.id)}
                            className="px-3 py-1.5 text-sm font-semibold bg-red-700 hover:bg-red-800 text-white rounded-[3px] cursor-pointer"
                          >
                            Xác nhận xoá
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteMemberId(null)}
                            className="px-2.5 py-1.5 text-sm text-stone-600 border border-stone-300 rounded-[3px] cursor-pointer"
                          >
                            Huỷ
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteMemberId(member.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium border border-red-200 text-red-700 hover:bg-red-50 rounded-[3px] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Xoá</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: EXECUTIVE BOARD ADMIN ALLOWLIST */}
      {activeTab === 'admins' && (
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 mt-6 space-y-6">
          <div className="bg-white border border-stone-200 rounded-[4px] p-5 sm:p-6">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900">
              Cấp quyền Ban điều hành
            </h2>

            {adminError && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-800 p-3 text-[15px] rounded-[3px]">
                {adminError}
              </div>
            )}

            <form
              onSubmit={handleAddAdmin}
              className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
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
                  placeholder="email@gmail.com"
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
                  placeholder="Họ và tên"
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
                  <option value="editor">Ban Content</option>
                  <option value="owner">Ban Điều Hành</option>
                </select>
              </div>

              <div className="sm:col-span-12 flex justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Cấp quyền</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white border border-stone-200 rounded-[4px] p-5 sm:p-6">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Danh sách Ban điều hành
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
                    <div className="text-sm text-stone-500">Quản trị viên chính</div>
                  </div>
                  <span className="text-sm font-medium text-[#785c34]">Cố định</span>
                </div>
              ))}

              {adminsLoading ? (
                <p className="py-4 text-[15px] text-stone-500">Đang tải...</p>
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
                        {entry.role === 'owner' ? 'Ban Điều Hành' : 'Ban Content'} · Duyệt bởi {entry.addedByEmail}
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
                {isNewPost ? 'Tạo bài viết mới' : 'Chỉnh sửa bài viết'}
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

              {/* 1. Status, Date & Attendance */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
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
                    Quy mô tham dự
                  </label>
                  <input
                    type="text"
                    value={formState.participants}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, participants: e.target.value }))
                    }
                    placeholder="Số lượng"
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
                  <span>Hiển thị ở Tin nổi bật</span>
                </label>
              </div>

              {/* 2. Cover Image Upload / URL */}
              <div className="bg-[#f8f5ef] border border-stone-200 p-4 rounded-[4px] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Ảnh bìa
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
                      <span>{uploadingCover ? 'Đang tải...' : 'Tải ảnh từ máy'}</span>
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
                  <div className="sm:col-span-8">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={coverUrlInput}
                        onChange={(e) => setCoverUrlInput(e.target.value)}
                        placeholder="Dán URL ảnh..."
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
                        Áp dụng
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Bilingual Content Tabs (VI / JA) */}
              <div className="border border-stone-200 rounded-[4px] overflow-hidden">
                <div className="bg-stone-100 border-b border-stone-200 px-3 pt-2.5 flex flex-wrap gap-1.5">
                  {(['vi', 'ja'] as FormLang[]).map((lang) => {
                    const active = formLang === lang;
                    const ready = isLangComplete(lang);
                    const label =
                      lang === 'vi' ? 'Tiếng Việt (VI)' : '日本語 (JA)';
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

                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Phụ đề ({formLang.toUpperCase()}) *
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
                      Tóm tắt ({formLang.toUpperCase()}) *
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
                      Nội dung ({formLang.toUpperCase()}) *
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
                      placeholder="Mỗi đoạn cách nhau một dòng trống..."
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Multi-photo Gallery Manager */}
              <div className="bg-[#f8f5ef] border border-stone-200 p-4 rounded-[4px] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Thư viện ảnh ({formState.gallery.length}/6)
                  </h3>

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
                      <span>{uploadingGallery ? 'Đang tải...' : 'Thêm ảnh'}</span>
                    </button>
                  </div>
                </div>

                {/* Add Gallery Photo by URL */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Dán URL ảnh..."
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
                              Xoá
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
                  Huỷ
                </button>
                <button
                  type="submit"
                  disabled={savingPost}
                  className="px-6 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {savingPost
                    ? 'Đang lưu...'
                    : isNewPost
                      ? 'Đăng bài'
                      : 'Lưu thay đổi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MEMBER CREATE / EDIT MODAL */}
      {memberEditorOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-[2px] flex items-start justify-center p-2 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setMemberEditorOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-3xl rounded-[4px] border border-stone-300 shadow-2xl my-2 sm:my-6 overflow-hidden"
          >
            <div className="bg-[#56381e] text-white px-5 py-4 flex items-center justify-between">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold">
                {isNewMember ? 'Thêm thành viên mới' : 'Chỉnh sửa thông tin thành viên'}
              </h2>
              <button
                type="button"
                onClick={() => setMemberEditorOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="p-5 sm:p-7 space-y-6">
              {memberFormError && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-3.5 text-[15px] rounded-[3px]">
                  {memberFormError}
                </div>
              )}

              {/* 1. Basic Member Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    required
                    value={memberFormState.name}
                    onChange={(e) =>
                      setMemberFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Nguyễn Văn A"
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                  />
                </div>

                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Phiên âm Furigana / Katakana *
                  </label>
                  <input
                    type="text"
                    required
                    value={memberFormState.furigana}
                    onChange={(e) =>
                      setMemberFormState((prev) => ({ ...prev, furigana: e.target.value }))
                    }
                    placeholder="グエン バン A"
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                  />
                </div>

                <div>
                  <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                    Ban chuyên môn
                  </label>
                  <select
                    value={memberFormState.department}
                    onChange={(e) =>
                      setMemberFormState((prev) => ({
                        ...prev,
                        department: e.target.value as Exclude<TeamDepartment, 'all'>,
                      }))
                    }
                    className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white"
                  >
                    <option value="leadership_hr">Điều hành & Nhân sự</option>
                    <option value="content">Ban Nội dung (Content)</option>
                    <option value="event_finance">Sự kiện & Tài chính</option>
                    <option value="tech_logistics">Kỹ thuật & Hậu cần</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Giới tính
                    </label>
                    <select
                      value={memberFormState.gender}
                      onChange={(e) =>
                        setMemberFormState((prev) => ({
                          ...prev,
                          gender: e.target.value === 'male' ? 'male' : 'female',
                        }))
                      }
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px] bg-white"
                    >
                      <option value="female">Nữ</option>
                      <option value="male">Nam</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Thứ tự
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={1000}
                      value={memberFormState.order}
                      onChange={(e) =>
                        setMemberFormState((prev) => ({
                          ...prev,
                          order: Number(e.target.value) || 1,
                        }))
                      }
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <label className="inline-flex items-center gap-2 text-[15px] font-medium text-stone-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={memberFormState.highlight}
                    onChange={(e) =>
                      setMemberFormState((prev) => ({
                        ...prev,
                        highlight: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 accent-[#c45b08]"
                  />
                  <span>Trưởng nhóm (hiển thị hàng ngang đầu tiên)</span>
                </label>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-stone-600">Canh ảnh:</span>
                  <select
                    value={memberFormState.avatarPosition}
                    onChange={(e) =>
                      setMemberFormState((prev) => ({
                        ...prev,
                        avatarPosition: e.target.value as
                          | 'object-top'
                          | 'object-center'
                          | 'object-bottom',
                      }))
                    }
                    className="px-2.5 py-1.5 text-sm border border-stone-300 rounded-[3px] bg-white"
                  >
                    <option value="object-top">Trên (mặc định)</option>
                    <option value="object-center">Giữa</option>
                    <option value="object-bottom">Dưới</option>
                  </select>
                </div>
              </div>

              {/* 2. Portrait Upload / URL */}
              <div className="bg-[#f8f5ef] border border-stone-200 p-4 rounded-[4px] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Ảnh chân dung thành viên
                  </h3>
                  <div>
                    <input
                      ref={memberAvatarFileRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleMemberAvatarUpload(file);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      disabled={uploadingMemberAvatar}
                      onClick={() => memberAvatarFileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold bg-[#56381e] hover:bg-[#c45b08] text-white rounded-[3px] cursor-pointer disabled:opacity-60"
                    >
                      <Upload className="w-4 h-4" />
                      <span>
                        {uploadingMemberAvatar ? 'Đang tải...' : 'Tải ảnh từ máy'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-4 aspect-[4/3] bg-stone-200 rounded-[3px] overflow-hidden border border-stone-300">
                    <SafeImage
                      src={memberFormState.avatar}
                      alt={memberFormState.name || 'Preview'}
                      className={`w-full h-full object-cover ${memberFormState.avatarPosition}`}
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={memberAvatarUrlInput}
                        onChange={(e) => setMemberAvatarUrlInput(e.target.value)}
                        placeholder="Dán URL ảnh thành viên..."
                        className="flex-1 px-3 py-2 text-[15px] bg-white border border-stone-300 rounded-[3px]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (memberAvatarUrlInput.trim()) {
                            setMemberFormState((prev) => ({
                              ...prev,
                              avatar: memberAvatarUrlInput.trim(),
                            }));
                          }
                        }}
                        className="px-3.5 py-2 text-sm font-semibold bg-white border border-stone-300 hover:border-[#e07000] rounded-[3px] cursor-pointer"
                      >
                        Áp dụng
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Bilingual Member Details (VI / JA) */}
              <div className="border border-stone-200 rounded-[4px] overflow-hidden">
                <div className="bg-stone-100 border-b border-stone-200 px-3 pt-2.5 flex flex-wrap gap-1.5">
                  {(['vi', 'ja'] as FormLang[]).map((lang) => {
                    const active = memberFormLang === lang;
                    const ready = isMemberLangComplete(lang);
                    const label =
                      lang === 'vi' ? 'Tiếng Việt (VI)' : '日本語 (JA)';
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setMemberFormLang(lang)}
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
                        Vai trò ({memberFormLang.toUpperCase()}) *
                      </label>
                      <input
                        type="text"
                        value={memberFormState.role[memberFormLang]}
                        onChange={(e) =>
                          setMemberFormState((prev) => ({
                            ...prev,
                            role: { ...prev.role, [memberFormLang]: e.target.value },
                          }))
                        }
                        placeholder="VD: Sáng tạo Nội dung (Content)"
                        className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                      />
                    </div>

                    <div>
                      <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                        Đơn vị / Trường học ({memberFormLang.toUpperCase()}) *
                      </label>
                      <input
                        type="text"
                        value={memberFormState.affiliation[memberFormLang]}
                        onChange={(e) =>
                          setMemberFormState((prev) => ({
                            ...prev,
                            affiliation: {
                              ...prev.affiliation,
                              [memberFormLang]: e.target.value,
                            },
                          }))
                        }
                        placeholder="VD: Đại học Kobe"
                        className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Năm học / Tình trạng ({memberFormLang.toUpperCase()}) *
                    </label>
                    <input
                      type="text"
                      value={memberFormState.yearOrStatus[memberFormLang]}
                      onChange={(e) =>
                        setMemberFormState((prev) => ({
                          ...prev,
                          yearOrStatus: {
                            ...prev.yearOrStatus,
                            [memberFormLang]: e.target.value,
                          },
                        }))
                      }
                      placeholder="VD: Sinh viên Năm 2 / Đã đi làm"
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[15px] font-semibold text-stone-700 mb-1">
                      Giới thiệu ngắn ({memberFormLang.toUpperCase()}) *
                    </label>
                    <textarea
                      rows={3}
                      value={memberFormState.bio[memberFormLang]}
                      onChange={(e) =>
                        setMemberFormState((prev) => ({
                          ...prev,
                          bio: { ...prev.bio, [memberFormLang]: e.target.value },
                        }))
                      }
                      placeholder="Đóng góp, thế mạnh hoặc lời nhắn..."
                      className="w-full px-3 py-2 text-[15px] border border-stone-300 rounded-[3px]"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Footer */}
              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setMemberEditorOpen(false)}
                  className="px-5 py-2.5 text-[15px] font-medium text-stone-700 border border-stone-300 rounded-[3px] cursor-pointer"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  disabled={savingMember}
                  className="px-6 py-2.5 text-[15px] font-semibold text-white bg-[#56381e] hover:bg-[#c45b08] rounded-[3px] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {savingMember
                    ? 'Đang lưu...'
                    : isNewMember
                      ? 'Thêm thành viên'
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
