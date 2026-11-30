import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  writeBatch,
  getDocFromServer
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import {
  initialComplianceRequirements,
  initialComplianceComments,
  initialAuditActivities,
  activeInfrastructureProjects,
  fallbackResults,
  fallbackCriteria,
  fallbackProject,
  fallbackFiles,
  fallbackChunks,
  ComplianceRequirementItem,
  ComplianceComment,
  AuditActivity
} from './seedData';

interface FirebaseClientConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  firestoreDatabaseId?: string;
}

declare const require: NodeRequire & {
  context: (
    directory: string,
    useSubdirectories?: boolean,
    regExp?: RegExp
  ) => {
    keys: () => string[];
    (id: string): FirebaseClientConfig;
  };
};

function resolveFirebaseConfig(): { config: FirebaseClientConfig; isConfigured: boolean } {
  let fileConfig: FirebaseClientConfig = {};
  try {
    // Use webpack require.context so builds succeed even when gitignored firebase-applet-config.json is absent
    const configContext = require.context('..', false, /^\.\/firebase-applet-config\.json$/);
    if (configContext.keys().includes('./firebase-applet-config.json')) {
      fileConfig = configContext('./firebase-applet-config.json') || {};
    }
  } catch {
    // Fallback to environment variables or empty config on external clones
  }

  const resolved: FirebaseClientConfig = {
    apiKey: fileConfig.apiKey || process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
    authDomain: fileConfig.authDomain || process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
    projectId: fileConfig.projectId || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
    storageBucket: fileConfig.storageBucket || process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: fileConfig.messagingSenderId || process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: fileConfig.appId || process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
    firestoreDatabaseId:
      fileConfig.firestoreDatabaseId || process.env.NEXT_PUBLIC_FIREBASE_DATABASE_ID || undefined
  };

  const isConfigured = Boolean(resolved.apiKey && resolved.projectId);
  if (!isConfigured) {
    return {
      config: {
        ...resolved,
        apiKey: resolved.apiKey || 'unconfigured',
        projectId: resolved.projectId || 'unconfigured-local'
      },
      isConfigured: false
    };
  }

  return { config: resolved, isConfigured: true };
}

const { config: firebaseConfig, isConfigured: isFirebaseConfigured } = resolveFirebaseConfig();

// Initialize Firebase App instance singleton
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// CRITICAL: The app will break without this line when using a named Firestore database
export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

// Connection test on client startup
if (typeof window !== 'undefined' && isFirebaseConfigured) {
  const testConnection = async () => {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.warn('[Firebase] Client appears offline or initial connection pending:', error.message);
      }
    }
  };
  testConnection();
}

const ALLOWED_COLLECTIONS = new Set<string>([
  'projects',
  'criteria',
  'results',
  'files',
  'chunks',
  'ratings',
  'evaluations',
  'compliance_requirements',
  'compliance_comments',
  'compliance_activities',
  'users',
  'user_sessions'
]);

export function isValidDocId(id: unknown): id is string {
  return typeof id === 'string' && id.length >= 1 && id.length <= 128 && /^[a-zA-Z0-9_.\-@]+$/.test(id) && !id.includes('..');
}

/**
 * Normalizes model/entity string to Firestore collection name and enforces allowlist.
 */
export function normalizeCollectionName(name: string): string {
  const clean = String(name || '').trim().toLowerCase();
  const map: Record<string, string> = {
    project: 'projects',
    projects: 'projects',
    criterion: 'criteria',
    criteria: 'criteria',
    result: 'results',
    results: 'results',
    file: 'files',
    files: 'files',
    chunk: 'chunks',
    chunks: 'chunks',
    rating: 'ratings',
    ratings: 'ratings',
    evaluation: 'evaluations',
    evaluations: 'evaluations',
    compliance_requirement: 'compliance_requirements',
    compliance_requirements: 'compliance_requirements',
    compliance_comment: 'compliance_comments',
    compliance_comments: 'compliance_comments',
    compliance_activity: 'compliance_activities',
    compliance_activities: 'compliance_activities',
    audit_activity: 'compliance_activities',
    audit_activities: 'compliance_activities',
    user: 'users',
    users: 'users',
    user_session: 'user_sessions',
    user_sessions: 'user_sessions'
  };
  const resolved = map[clean];
  if (!resolved || !ALLOWED_COLLECTIONS.has(resolved)) {
    throw new Error(`Invalid or disallowed collection name: ${clean}`);
  }
  return resolved;
}

/**
 * Fetches all documents from a Firestore collection.
 * Falls back to local baseline seed data if collection is not yet populated.
 */
export async function getFirestoreAll(collectionName: string): Promise<any[]> {
  let colKey: string;
  try {
    colKey = normalizeCollectionName(collectionName);
  } catch {
    return [];
  }

  try {
    const colRef = collection(db, colKey);
    const snap = await getDocs(colRef);
    if (!snap.empty) {
      const items: any[] = [];
      snap.forEach(d => {
        items.push({ id: d.id, ...d.data() });
      });
      return items;
    }
  } catch (error: any) {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[Firestore] getFirestoreAll('${colKey}') notice:`, error?.message || error);
    }
  }

  // Graceful fallback to verified baseline seeds
  if (colKey === 'compliance_requirements') {
    return initialComplianceRequirements;
  }
  if (colKey === 'compliance_comments') {
    return initialComplianceComments;
  }
  if (colKey === 'compliance_activities') {
    return initialAuditActivities;
  }
  if (colKey === 'projects') {
    return activeInfrastructureProjects;
  }
  if (colKey === 'results') {
    return fallbackResults;
  }
  if (colKey === 'criteria') {
    return Object.values(fallbackCriteria);
  }
  if (colKey === 'files') {
    return fallbackFiles;
  }
  if (colKey === 'chunks') {
    return Object.values(fallbackChunks);
  }
  return [];
}

/**
 * Fetches a single document by ID from a Firestore collection.
 */
export async function getFirestoreById(collectionName: string, id: string): Promise<any | null> {
  if (!isValidDocId(id)) {
    return null;
  }
  let colKey: string;
  try {
    colKey = normalizeCollectionName(collectionName);
  } catch {
    return null;
  }

  try {
    const docRef = doc(db, colKey, id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() };
    }
  } catch (error: any) {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[Firestore] getFirestoreById('${colKey}', '${id}') notice:`, error?.message || error);
    }
  }

  // Fallback lookup in local seeds
  if (colKey === 'compliance_requirements') {
    return initialComplianceRequirements.find(r => r.id === id) || null;
  }
  if (colKey === 'compliance_comments') {
    return initialComplianceComments.find(c => c.id === id) || null;
  }
  if (colKey === 'projects') {
    return activeInfrastructureProjects.find(p => p.id === id) || (fallbackProject.id === id ? fallbackProject : null);
  }
  if (colKey === 'results') {
    return fallbackResults.find(r => r.id === id) || fallbackResults[0] || null;
  }
  if (colKey === 'criteria') {
    return fallbackCriteria[id] || null;
  }
  if (colKey === 'files') {
    return fallbackFiles.find(f => f.id === id) || fallbackFiles[0] || null;
  }
  if (colKey === 'chunks') {
    return fallbackChunks[id] || Object.values(fallbackChunks)[0] || null;
  }
  return null;
}

function stripUndefined<T extends Record<string, any>>(obj: T): T {
  const result: Record<string, any> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
      result[k] = v;
    }
  }
  return result as T;
}

/**
 * Creates or overwrites a ComplianceRequirement document.
 */
export async function createComplianceRequirement(
  item: Partial<ComplianceRequirementItem> & { id: string }
): Promise<ComplianceRequirementItem> {
  const colRef = collection(db, 'compliance_requirements');
  const docRef = doc(colRef, item.id);
  const now = new Date().toISOString();
  const payload: ComplianceRequirementItem = stripUndefined({
    id: item.id,
    code: item.code || 'REQ-NEW',
    title: item.title || 'Untitled Requirement',
    description: item.description || '',
    gate: item.gate || 'GATE_2',
    category: item.category || 'General',
    priority: item.priority || 'Medium',
    status: item.status || 'In Progress',
    isChecked: Boolean(item.isChecked),
    evidenceThreshold: item.evidenceThreshold || '',
    documentRef: item.documentRef || '',
    auditorNotes: item.auditorNotes || '',
    auditedAt: item.auditedAt || (item.isChecked ? now : null),
    auditorName: item.auditorName || 'Lead Assurance Reviewer',
    checkedBy: item.checkedBy || '',
    checkedByUserId: item.checkedByUserId || '',
    assignedTo: item.assignedTo || '',
    assignedToRole: item.assignedToRole || '',
    assignedToEmail: item.assignedToEmail || '',
    assignedAt: item.assignedAt || null,
    dueDate: item.dueDate || null,
    created_datetime: item.created_datetime || now,
    updated_datetime: now
  });

  try {
    await setDoc(docRef, payload);
  } catch (err) {
    console.warn('[Firestore] createComplianceRequirement remote write fallback:', err);
  }
  return payload;
}

/**
 * Updates a ComplianceRequirement document in Firestore.
 */
export async function updateComplianceRequirement(
  id: string,
  updates: Partial<ComplianceRequirementItem>
): Promise<ComplianceRequirementItem | null> {
  const docRef = doc(db, 'compliance_requirements', id);
  const payload = stripUndefined({
    ...updates,
    updated_datetime: new Date().toISOString()
  });

  try {
    await updateDoc(docRef, payload);
    const updatedSnap = await getDoc(docRef);
    if (updatedSnap.exists()) {
      return { id: updatedSnap.id, ...updatedSnap.data() } as ComplianceRequirementItem;
    }
  } catch (err) {
    console.warn(`[Firestore] updateComplianceRequirement('${id}') error:`, err);
  }

  // Fallback return merged object
  const existing = initialComplianceRequirements.find(r => r.id === id);
  if (existing) {
    return { ...existing, ...payload } as ComplianceRequirementItem;
  }
  return { id, ...payload } as ComplianceRequirementItem;
}

/**
 * Bulk updates multiple ComplianceRequirement documents in Firestore.
 */
export async function bulkUpdateComplianceRequirements(
  ids: string[],
  updates: Partial<ComplianceRequirementItem>
): Promise<ComplianceRequirementItem[]> {
  const safeIds = ids.filter(isValidDocId).slice(0, 200);
  const now = new Date().toISOString();
  const payload = stripUndefined({
    ...updates,
    updated_datetime: now
  });

  try {
    const batch = writeBatch(db);
    for (const id of safeIds) {
      const docRef = doc(db, 'compliance_requirements', id);
      batch.update(docRef, payload);
    }
    await batch.commit();
  } catch (err) {
    console.warn('[Firestore] bulkUpdateComplianceRequirements batch error, attempting individual updates:', err);
    for (const id of safeIds) {
      try {
        const docRef = doc(db, 'compliance_requirements', id);
        await updateDoc(docRef, payload);
      } catch (innerErr) {
        console.warn(`[Firestore] individual update failed for ${id}:`, innerErr);
      }
    }
  }

  return safeIds.map(id => ({ id, ...payload } as ComplianceRequirementItem));
}

/**
 * Deletes a ComplianceRequirement document from Firestore.
 */
export async function deleteComplianceRequirement(id: string): Promise<void> {
  if (!isValidDocId(id)) return;
  try {
    const docRef = doc(db, 'compliance_requirements', id);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn(`[Firestore] deleteComplianceRequirement('${id}') error:`, err);
  }
}

/**
 * Fetches compliance comments, optionally filtered by requirementId.
 */
export async function getComplianceComments(requirementId?: string): Promise<ComplianceComment[]> {
  try {
    const colRef = collection(db, 'compliance_comments');
    let q = query(colRef);
    if (requirementId && isValidDocId(requirementId)) {
      q = query(colRef, where('requirementId', '==', requirementId));
    }
    const snap = await getDocs(q);
    if (!snap.empty) {
      const list: ComplianceComment[] = [];
      snap.forEach(d => {
        list.push({ id: d.id, ...(d.data() as any) });
      });
      list.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      return list;
    }
  } catch (err) {
    console.warn('[Firestore] getComplianceComments notice:', err);
  }

  if (requirementId) {
    return initialComplianceComments.filter(c => c.requirementId === requirementId);
  }
  return initialComplianceComments;
}

/**
 * Creates a new compliance comment.
 */
export async function createComplianceComment(comment: ComplianceComment): Promise<ComplianceComment> {
  const cleanComment = stripUndefined(comment);
  try {
    const docRef = doc(db, 'compliance_comments', cleanComment.id);
    await setDoc(docRef, cleanComment);
  } catch (err) {
    console.warn('[Firestore] createComplianceComment remote write error:', err);
  }
  return cleanComment;
}

/**
 * Updates an existing compliance comment.
 */
export async function updateComplianceComment(
  id: string,
  updates: Partial<ComplianceComment>
): Promise<ComplianceComment | null> {
  if (!isValidDocId(id)) return null;
  const payload = stripUndefined({
    ...updates,
    updatedAt: new Date().toISOString()
  });
  try {
    const docRef = doc(db, 'compliance_comments', id);
    await updateDoc(docRef, payload);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as ComplianceComment;
    }
  } catch (err) {
    console.warn(`[Firestore] updateComplianceComment('${id}') error:`, err);
  }
  return { id, ...payload } as any;
}

/**
 * Deletes a compliance comment.
 */
export async function deleteComplianceComment(id: string): Promise<void> {
  if (!isValidDocId(id)) return;
  try {
    const docRef = doc(db, 'compliance_comments', id);
    await deleteDoc(docRef);
  } catch (err) {
    console.warn(`[Firestore] deleteComplianceComment('${id}') error:`, err);
  }
}

/**
 * Toggles a like on a compliance comment.
 */
export async function toggleCommentLike(id: string, userEmail: string): Promise<ComplianceComment | null> {
  if (!isValidDocId(id)) return null;
  try {
    const docRef = doc(db, 'compliance_comments', id);
    const snap = await getDoc(docRef);
    let comment: ComplianceComment;
    if (snap.exists()) {
      comment = { id: snap.id, ...snap.data() } as ComplianceComment;
    } else {
      const seed = initialComplianceComments.find(c => c.id === id);
      if (!seed) return null;
      comment = { ...seed };
    }

    const likedBy = Array.isArray(comment.likedBy) ? [...comment.likedBy] : [];
    const idx = likedBy.indexOf(userEmail);
    if (idx >= 0) {
      likedBy.splice(idx, 1);
    } else {
      likedBy.push(userEmail);
    }

    const updatedComment: ComplianceComment = stripUndefined({
      ...comment,
      likedBy,
      likes: likedBy.length,
      updatedAt: new Date().toISOString()
    });

    await setDoc(docRef, updatedComment);
    return updatedComment;
  } catch (err) {
    console.warn(`[Firestore] toggleCommentLike('${id}') error:`, err);
    return null;
  }
}

/**
 * Resolves or reopens a comment thread.
 * Supports both resolveCommentThread(id, resolved) and resolveCommentThread(id, resolvedBy, resolved)
 */
export async function resolveCommentThread(
  id: string,
  resolvedOrUser: boolean | string,
  resolvedBool?: boolean
): Promise<ComplianceComment | null> {
  const isResolved = typeof resolvedOrUser === 'boolean' ? resolvedOrUser : Boolean(resolvedBool);
  const resolvedBy = typeof resolvedOrUser === 'string' ? resolvedOrUser : null;

  return updateComplianceComment(id, {
    status: isResolved ? 'resolved' : 'open',
    resolvedBy: isResolved ? resolvedBy : null,
    resolvedAt: isResolved ? new Date().toISOString() : null
  });
}

/**
 * Logs an audit activity event into compliance_activities collection.
 */
export async function logAuditActivity(activity: Partial<AuditActivity>): Promise<AuditActivity> {
  const id = activity.id || `act_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const fullActivity: AuditActivity = stripUndefined({
    id,
    type: activity.type || 'status_transition',
    title: activity.title || 'Audit Activity Logged',
    description: activity.description || '',
    requirementId: activity.requirementId,
    requirementCode: activity.requirementCode,
    requirementTitle: activity.requirementTitle,
    affectedCount: activity.affectedCount,
    affectedRequirementIds: activity.affectedRequirementIds,
    affectedRequirementCodes: activity.affectedRequirementCodes,
    fromStatus: activity.fromStatus,
    toStatus: activity.toStatus,
    assignedTo: activity.assignedTo,
    assignedToRole: activity.assignedToRole,
    assignedToEmail: activity.assignedToEmail,
    actorName: activity.actorName || 'Lead Assurance Reviewer',
    actorRole: activity.actorRole || 'Lead Assurance Reviewer',
    actorEmail: activity.actorEmail || 'auditor@enterprise-assurance.internal',
    timestamp: activity.timestamp || new Date().toISOString(),
    gate: activity.gate || 'GATE_2',
    notes: activity.notes,
    triggerType: activity.triggerType,
    evidenceRef: activity.evidenceRef,
    verificationMethod: activity.verificationMethod,
    changes: activity.changes
  });

  try {
    const docRef = doc(db, 'compliance_activities', id);
    await setDoc(docRef, fullActivity);
  } catch (err) {
    console.warn('[Firestore] logAuditActivity remote write notice:', err);
  }
  return fullActivity;
}

/**
 * Persists autonomous Gemini compliance evaluation records to evaluations collection.
 */
export async function saveFirestoreEvaluation(data: {
  companyNumber: string;
  projectName: string;
  reviewType: string;
  model: string;
  evaluation: any;
}): Promise<any> {
  const id = `eval_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const record = stripUndefined({
    id,
    ...data,
    created_datetime: new Date().toISOString()
  });
  try {
    const docRef = doc(db, 'evaluations', id);
    await setDoc(docRef, record);
  } catch (err) {
    console.warn('[Firestore] saveFirestoreEvaluation error:', err);
  }
  return record;
}

/**
 * Persists reviewer rating feedback into ratings collection.
 */
export async function rateFirestoreResponse(result_id: string, positive_rating: boolean): Promise<any> {
  const id = `rating_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const record = {
    id,
    result_id: String(result_id).slice(0, 128),
    positive_rating: Boolean(positive_rating),
    created_datetime: new Date().toISOString()
  };
  try {
    const docRef = doc(db, 'ratings', id);
    await setDoc(docRef, record);
  } catch (err) {
    console.warn('[Firestore] rateFirestoreResponse error:', err);
  }
  return record;
}

/**
 * Queries documents from a collection matching specific attribute filters.
 */
export async function queryFirestoreByAttribute(
  model: string,
  filters: Record<string, any> = {}
): Promise<any[]> {
  let colKey: string;
  try {
    colKey = normalizeCollectionName(model);
  } catch {
    return [];
  }

  const safeFilters = stripUndefined(filters || {});

  try {
    const colRef = collection(db, colKey);
    const filterEntries = Object.entries(safeFilters).filter(
      ([k, v]) => v !== undefined && v !== null && /^[a-zA-Z0-9_]+$/.test(k)
    );

    let q = query(colRef);
    if (filterEntries.length > 0) {
      for (const [key, val] of filterEntries) {
        q = query(q, where(key, '==', val));
      }
    }
    const snap = await getDocs(q);
    if (!snap.empty) {
      const items: any[] = [];
      snap.forEach(d => items.push({ id: d.id, ...d.data() }));
      return items;
    }
  } catch (err) {
    console.warn(`[Firestore] queryFirestoreByAttribute('${colKey}') notice:`, err);
  }

  // Fallback to getFirestoreAll filtered locally
  const all = await getFirestoreAll(colKey);
  return all.filter(item => {
    return Object.entries(safeFilters).every(([k, v]) => item[k] === v);
  });
}

/**
 * Fetches related relational items between models (e.g. project and results).
 */
export async function getFirestoreRelatedItems(
  uuid: string,
  model1: string,
  model2: string,
  limitUser?: boolean
): Promise<any[]> {
  if (!isValidDocId(uuid)) return [];
  let targetCol: string;
  try {
    targetCol = normalizeCollectionName(model2);
  } catch {
    return [];
  }

  try {
    const colRef = collection(db, targetCol);
    const cleanModel1 = String(model1 || '').replace(/[^a-zA-Z0-9_]/g, '');
    const candidateKeys = [`${cleanModel1}_id`, `${cleanModel1}Id`, 'projectId', 'project_id', 'criterion_id', 'result_id'];
    for (const key of candidateKeys) {
      const q = query(colRef, where(key, '==', uuid));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const items: any[] = [];
        snap.forEach(d => items.push({ id: d.id, ...d.data() }));
        return items;
      }
    }
  } catch (err) {
    console.warn(`[Firestore] getFirestoreRelatedItems('${uuid}', '${model1}', '${model2}') error:`, err);
  }

  if (targetCol === 'results') {
    return fallbackResults.filter(r => r.projectId === uuid || r.project?.id === uuid);
  }
  return [];
}

/**
 * Saves uploaded document metadata to files collection.
 */
export async function saveFirestoreFile(fileRecord: any): Promise<any> {
  const id = fileRecord.id || `file_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const record = stripUndefined({
    ...fileRecord,
    id,
    created_datetime: fileRecord.created_datetime || new Date().toISOString()
  });
  try {
    const docRef = doc(db, 'files', id);
    await setDoc(docRef, record);
  } catch (err) {
    console.warn('[Firestore] saveFirestoreFile error:', err);
  }
  return record;
}

/**
 * Persists user active audit session and recent project history to user_sessions collection.
 */
export async function saveUserSession(session: {
  userId: string;
  lastActiveProjectId: string;
  lastActiveProjectName?: string;
  recentProjectIds?: string[];
  lastAuditScope?: string;
}): Promise<void> {
  if (!isValidDocId(session.userId)) return;
  try {
    const docRef = doc(db, 'user_sessions', session.userId);
    await setDoc(
      docRef,
      stripUndefined({
        ...session,
        updatedAt: new Date().toISOString()
      }),
      { merge: true }
    );
  } catch (err) {
    console.warn('[Firestore] saveUserSession error:', err);
  }
}

/**
 * Fetches user active audit session state.
 */
export async function getUserSession(userId: string): Promise<any | null> {
  if (!isValidDocId(userId)) return null;
  try {
    const docRef = doc(db, 'user_sessions', userId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data();
    }
  } catch (err) {
    console.warn(`[Firestore] getUserSession('${userId}') notice:`, err);
  }
  return null;
}
