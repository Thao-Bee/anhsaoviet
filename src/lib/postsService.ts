import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type {
  AdminAllowlistEntry,
  CulturalActivity,
  GalleryPhoto,
  LocalizedText,
} from '../types/cultural';
import {
  BOOTSTRAPPED_ADMIN_EMAILS,
  OperationType,
  db,
  emailToAdminKey,
  handleFirestoreError,
} from './firebase';

const POSTS_COLLECTION = 'posts';
const ADMINS_COLLECTION = 'adminAllowlist';

export function slugifyAscii(input: string): string {
  const cleaned = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
  return cleaned.length >= 2 ? cleaned : `post-${Date.now()}`;
}

export function sanitizePostId(raw: string): string {
  const cleaned = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
  return cleaned.length >= 2 ? cleaned : `post-${Date.now()}`;
}

export function formatDisplayDateFromISO(dateISO: string): string {
  const parts = dateISO.split('-');
  if (parts.length !== 3) return dateISO;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function clampStr(val: string, maxLen: number, fallback = '—'): string {
  const trimmed = (val || '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

function sanitizeLocalized(loc: LocalizedText, maxLen: number): LocalizedText {
  const vi = clampStr(loc.vi, maxLen);
  const ja = clampStr(loc.ja, maxLen, vi);
  return { vi, ja };
}

function sanitizeParagraphs(arr: string[], fallbackText: string): string[] {
  const cleaned = arr
    .map((p) => p.trim().slice(0, 3000))
    .filter(Boolean)
    .slice(0, 15);
  return cleaned.length > 0 ? cleaned : [clampStr(fallbackText, 3000)];
}

function sanitizeGallery(gallery: GalleryPhoto[], coverImage: string): GalleryPhoto[] {
  const cleaned = gallery
    .filter((item) => item && item.src && item.src.trim().length > 0)
    .slice(0, 6)
    .map((item, idx) => ({
      src: item.src.trim().slice(0, 350000),
      caption: sanitizeLocalized(
        {
          vi: item.caption?.vi || `Hình ${idx + 1}`,
          ja: item.caption?.ja || `図 ${idx + 1}`,
        },
        400
      ),
    }));

  if (cleaned.length === 0) {
    return [
      {
        src: coverImage,
        caption: {
          vi: 'Hình ảnh hoạt động',
          ja: '活動写真',
        },
      },
    ];
  }
  return cleaned;
}

export function subscribeToPublishedPosts(
  onData: (posts: CulturalActivity[]) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(
    collection(db, POSTS_COLLECTION),
    where('published', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: CulturalActivity[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          slug: String(d.slug || docSnap.id),
          status: d.status,
          dateISO: String(d.dateISO || '2026-11-24'),
          displayDate: String(d.displayDate || '24/11/2026'),
          location: d.location,
          title: d.title,
          subtitle: d.subtitle,
          summary: d.summary,
          bodyParagraphs: d.bodyParagraphs,
          coverImage: String(d.coverImage || ''),
          gallery: Array.isArray(d.gallery) ? d.gallery : [],
          metrics: d.metrics,
          featured: Boolean(d.featured),
          published: Boolean(d.published),
        } as CulturalActivity;
      });

      items.sort((a, b) => b.dateISO.localeCompare(a.dateISO));
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, POSTS_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function saveCulturalPost(
  input: CulturalActivity,
  currentUserUid: string,
  isNew: boolean
): Promise<string> {
  const postId = isNew
    ? sanitizePostId(`${input.slug || input.title.vi}-${Date.now().toString(36)}`)
    : sanitizePostId(input.id);

  const safeCover = clampStr(input.coverImage, 350000);
  const safeGallery = sanitizeGallery(input.gallery, safeCover);
  const safeSummary = sanitizeLocalized(input.summary, 600);

  const basePayload = {
    slug: slugifyAscii(input.slug || input.title.vi),
    status: input.status,
    dateISO: /^\d{4}-\d{2}-\d{2}$/.test(input.dateISO) ? input.dateISO : '2026-11-24',
    displayDate: clampStr(
      input.displayDate || formatDisplayDateFromISO(input.dateISO),
      24
    ),
    location: sanitizeLocalized(input.location, 180),
    title: sanitizeLocalized(input.title, 240),
    subtitle: sanitizeLocalized(input.subtitle, 360),
    summary: safeSummary,
    bodyParagraphs: {
      vi: sanitizeParagraphs(input.bodyParagraphs.vi, safeSummary.vi),
      ja: sanitizeParagraphs(input.bodyParagraphs.ja, safeSummary.ja),
    },
    coverImage: safeCover,
    gallery: safeGallery,
    metrics: {
      participants: clampStr(input.metrics.participants, 60, '50+'),
      volunteers: clampStr(input.metrics.volunteers, 40, '13'),
      format: sanitizeLocalized(input.metrics.format, 120),
    },
    featured: Boolean(input.featured),
    published: true,
  };

  const approxBytes = new TextEncoder().encode(JSON.stringify(basePayload)).length;
  if (approxBytes > 900_000) {
    throw new Error(
      'Dung lượng bài viết vượt giới hạn 900KB. Vui lòng giảm số lượng ảnh hoặc dùng URL.'
    );
  }

  const docRef = doc(db, POSTS_COLLECTION, postId);

  try {
    if (isNew) {
      await setDoc(docRef, {
        id: postId,
        ...basePayload,
        createdByUid: currentUserUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        ...basePayload,
        updatedAt: serverTimestamp(),
      });
    }
    return postId;
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `${POSTS_COLLECTION}/${postId}`
    );
  }
}

export async function togglePostFeatured(
  postId: string,
  featured: boolean
): Promise<void> {
  const path = `${POSTS_COLLECTION}/${postId}`;
  try {
    await updateDoc(doc(db, POSTS_COLLECTION, postId), {
      featured,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCulturalPost(postId: string): Promise<void> {
  const path = `${POSTS_COLLECTION}/${postId}`;
  try {
    await deleteDoc(doc(db, POSTS_COLLECTION, postId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function checkExecutiveAdminAccess(
  email: string | null | undefined,
  emailVerified: boolean | undefined
): Promise<{
  allowed: boolean;
  role: 'owner' | 'editor' | null;
  roleTitle?: string;
  isBootstrapped: boolean;
}> {
  if (!email || !emailVerified) {
    return { allowed: false, role: null, isBootstrapped: false };
  }

  const normalized = email.trim().toLowerCase();
  if (BOOTSTRAPPED_ADMIN_EMAILS.includes(normalized)) {
    return {
      allowed: true,
      role: 'owner',
      roleTitle: 'Người điều hành',
      isBootstrapped: true,
    };
  }

  const adminKey = emailToAdminKey(normalized);
  const path = `${ADMINS_COLLECTION}/${adminKey}`;
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, adminKey));
    if (!snap.exists()) {
      return { allowed: false, role: null, isBootstrapped: false };
    }
    const data = snap.data();
    return {
      allowed: true,
      role: 'editor',
      roleTitle: data.roleTitle ? String(data.roleTitle) : undefined,
      isBootstrapped: false,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchAdminAllowlist(
  currentEmail: string
): Promise<AdminAllowlistEntry[]> {
  const normalized = currentEmail.trim().toLowerCase();
  const isBootstrapped = BOOTSTRAPPED_ADMIN_EMAILS.includes(normalized);
  try {
    const q = isBootstrapped
      ? collection(db, ADMINS_COLLECTION)
      : query(
          collection(db, ADMINS_COLLECTION),
          where('email', '==', normalized)
        );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        email: String(data.email || ''),
        displayName: String(data.displayName || ''),
        role: data.role === 'owner' ? 'owner' : 'editor',
        roleTitle: data.roleTitle ? String(data.roleTitle) : undefined,
        addedByEmail: String(data.addedByEmail || ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ADMINS_COLLECTION);
  }
}

export async function addAdminAllowlistMember(
  email: string,
  displayName: string,
  roleTitle: string,
  addedByEmail: string
): Promise<void> {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !normalized.includes('@')) {
    throw new Error('Địa chỉ email Google không hợp lệ.');
  }
  const adminKey = emailToAdminKey(normalized);
  const path = `${ADMINS_COLLECTION}/${adminKey}`;

  try {
    await setDoc(doc(db, ADMINS_COLLECTION, adminKey), {
      email: normalized,
      displayName: clampStr(displayName, 100, normalized.split('@')[0]),
      role: 'editor',
      roleTitle: clampStr(roleTitle, 100, 'Thành viên'),
      addedByEmail: addedByEmail.trim().toLowerCase(),
      addedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeAdminAllowlistMember(adminKey: string): Promise<void> {
  const path = `${ADMINS_COLLECTION}/${adminKey}`;
  try {
    await deleteDoc(doc(db, ADMINS_COLLECTION, adminKey));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
