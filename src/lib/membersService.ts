import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { LocalizedText, TeamDepartment, TeamMember } from '../types/cultural';
import { OperationType, db, handleFirestoreError } from './firebase';

const MEMBERS_COLLECTION = 'members';

function sanitizeMemberId(raw: string): string {
  const cleaned = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
  return cleaned.length >= 2 ? cleaned : `member-${Date.now()}`;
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

function buildMemberPayload(input: TeamMember) {
  const validDepartments: Exclude<TeamDepartment, 'all'>[] = [
    'leadership_hr',
    'content',
    'event_finance',
    'tech_logistics',
  ];
  const validPos = ['object-top', 'object-center', 'object-bottom'];

  return {
    order: Math.max(0, Math.min(1000, Math.round(Number(input.order) || 1))),
    name: clampStr(input.name, 120),
    furigana: clampStr(input.furigana, 160, input.name),
    role: sanitizeLocalized(input.role, 120),
    department: validDepartments.includes(input.department)
      ? input.department
      : 'content',
    affiliation: sanitizeLocalized(input.affiliation, 120),
    yearOrStatus: sanitizeLocalized(input.yearOrStatus, 80),
    gender: input.gender === 'male' ? 'male' : 'female',
    avatar: clampStr(input.avatar, 350000),
    avatarPosition:
      input.avatarPosition && validPos.includes(input.avatarPosition)
        ? input.avatarPosition
        : 'object-top',
    bio: sanitizeLocalized(input.bio, 600),
    highlight: Boolean(input.highlight),
    published: true,
  };
}

export function subscribeToPublishedMembers(
  onData: (members: TeamMember[]) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(
    collection(db, MEMBERS_COLLECTION),
    where('published', '==', true)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: TeamMember[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          order: Number(d.order ?? 1),
          name: String(d.name || ''),
          furigana: String(d.furigana || ''),
          role: d.role,
          department: d.department,
          affiliation: d.affiliation,
          yearOrStatus: d.yearOrStatus,
          gender: d.gender === 'male' ? 'male' : 'female',
          avatar: String(d.avatar || ''),
          avatarPosition: String(d.avatarPosition || 'object-top'),
          bio: d.bio,
          highlight: Boolean(d.highlight),
          published: Boolean(d.published),
        } as TeamMember;
      });

      items.sort((a, b) => a.order - b.order);
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, MEMBERS_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function seedMembersBatchToCloud(
  members: TeamMember[],
  currentUserUid: string
): Promise<void> {
  const batch = writeBatch(db);
  for (const m of members) {
    const memberId = sanitizeMemberId(m.id || m.name);
    const payload = buildMemberPayload(m);
    const docRef = doc(db, MEMBERS_COLLECTION, memberId);
    batch.set(docRef, {
      id: memberId,
      ...payload,
      createdByUid: currentUserUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, MEMBERS_COLLECTION);
  }
}

export async function saveTeamMember(
  input: TeamMember,
  currentUserUid: string,
  isNew: boolean
): Promise<string> {
  const memberId = isNew
    ? sanitizeMemberId(`${input.name}-${Date.now().toString(36)}`)
    : sanitizeMemberId(input.id);

  const payload = buildMemberPayload(input);
  const approxBytes = new TextEncoder().encode(JSON.stringify(payload)).length;
  if (approxBytes > 750_000) {
    throw new Error('Dung lượng ảnh thành viên quá lớn. Vui lòng chọn ảnh nhỏ hơn hoặc dán URL.');
  }

  const docRef = doc(db, MEMBERS_COLLECTION, memberId);

  try {
    if (isNew) {
      await setDoc(docRef, {
        id: memberId,
        ...payload,
        createdByUid: currentUserUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    }
    return memberId;
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `${MEMBERS_COLLECTION}/${memberId}`
    );
  }
}

export async function deleteTeamMember(memberId: string): Promise<void> {
  const path = `${MEMBERS_COLLECTION}/${memberId}`;
  try {
    await deleteDoc(doc(db, MEMBERS_COLLECTION, memberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
