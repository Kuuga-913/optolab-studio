import { StudyMode, SubjectId, WorkspaceTab } from '../types/curriculum';

export const PROGRESS_STORAGE_KEY = 'optolab_study_progress_v1';

export interface ExerciseAttemptRecord {
  exerciseId: string;
  attempts: number;
  correctCount: number;
  lastAttemptCorrect: boolean;
  lastUserAnswer?: string;
  lastAttemptAt: string;
}

export interface StudyLocation {
  subject: SubjectId;
  chapterId: string;
  mode: StudyMode;
  tab: WorkspaceTab;
  activeKpId: string | null;
}

export interface StudyProgress {
  version: 1;
  lastLocation: StudyLocation;
  completedKpIds: string[];
  exerciseAttempts: Record<string, ExerciseAttemptRecord>;
  mistakeBookIds: string[];
  updatedAt: string;
}

const VALID_SUBJECTS: ReadonlySet<SubjectId> = new Set(['laser', 'thinfilm']);
const VALID_MODES: ReadonlySet<StudyMode> = new Set(['comprehensive', 'crash']);
const VALID_TABS: ReadonlySet<WorkspaceTab> = new Set([
  'learn',
  'graph',
  'practice',
  'mistakes',
  'simulator',
]);

function getDefaultStorage(storage?: Storage): Storage | undefined {
  if (storage) return storage;
  if (typeof window !== 'undefined') {
    try {
      return window.localStorage;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export function createDefaultProgress(): StudyProgress {
  return {
    version: 1,
    lastLocation: {
      subject: 'laser',
      chapterId: 'laser-ch1',
      mode: 'comprehensive',
      tab: 'learn',
      activeKpId: null,
    },
    completedKpIds: [],
    exerciseAttempts: {},
    mistakeBookIds: [],
    updatedAt: new Date().toISOString(),
  };
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function validateProgressObject(raw: unknown): StudyProgress {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid progress payload: expected an object.');
  }
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) {
    throw new Error(`Unsupported progress version: ${String(obj.version)}.`);
  }
  const loc = obj.lastLocation as Record<string, unknown> | undefined;
  if (!loc || typeof loc !== 'object') {
    throw new Error('Invalid progress payload: missing lastLocation.');
  }
  if (!VALID_SUBJECTS.has(loc.subject as SubjectId)) {
    throw new Error(`Invalid subject in lastLocation: ${String(loc.subject)}.`);
  }
  if (typeof loc.chapterId !== 'string' || loc.chapterId.trim().length === 0) {
    throw new Error('Invalid chapterId in lastLocation.');
  }
  if (!VALID_MODES.has(loc.mode as StudyMode)) {
    throw new Error(`Invalid mode in lastLocation: ${String(loc.mode)}.`);
  }
  if (!VALID_TABS.has(loc.tab as WorkspaceTab)) {
    throw new Error(`Invalid tab in lastLocation: ${String(loc.tab)}.`);
  }
  if (loc.activeKpId !== null && typeof loc.activeKpId !== 'string') {
    throw new Error('Invalid activeKpId in lastLocation.');
  }
  if (!isStringArray(obj.completedKpIds)) {
    throw new Error('Invalid completedKpIds: expected string[].');
  }
  if (!isStringArray(obj.mistakeBookIds)) {
    throw new Error('Invalid mistakeBookIds: expected string[].');
  }
  if (!obj.exerciseAttempts || typeof obj.exerciseAttempts !== 'object' || Array.isArray(obj.exerciseAttempts)) {
    throw new Error('Invalid exerciseAttempts: expected record object.');
  }

  const sanitizedAttempts: Record<string, ExerciseAttemptRecord> = {};
  for (const [key, val] of Object.entries(obj.exerciseAttempts as Record<string, unknown>)) {
    if (!val || typeof val !== 'object') {
      throw new Error(`Invalid exercise attempt entry for "${key}".`);
    }
    const rec = val as Record<string, unknown>;
    if (
      typeof rec.exerciseId !== 'string' ||
      typeof rec.attempts !== 'number' ||
      typeof rec.correctCount !== 'number' ||
      typeof rec.lastAttemptCorrect !== 'boolean' ||
      typeof rec.lastAttemptAt !== 'string'
    ) {
      throw new Error(`Malformed exercise attempt fields for "${key}".`);
    }
    sanitizedAttempts[key] = {
      exerciseId: rec.exerciseId,
      attempts: rec.attempts,
      correctCount: rec.correctCount,
      lastAttemptCorrect: rec.lastAttemptCorrect,
      lastUserAnswer: typeof rec.lastUserAnswer === 'string' ? rec.lastUserAnswer : undefined,
      lastAttemptAt: rec.lastAttemptAt,
    };
  }

  return {
    version: 1,
    lastLocation: {
      subject: loc.subject as SubjectId,
      chapterId: loc.chapterId,
      mode: loc.mode as StudyMode,
      tab: loc.tab as WorkspaceTab,
      activeKpId: loc.activeKpId,
    },
    completedKpIds: Array.from(new Set(obj.completedKpIds)),
    exerciseAttempts: sanitizedAttempts,
    mistakeBookIds: Array.from(new Set(obj.mistakeBookIds)),
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
  };
}

export function loadProgress(storage?: Storage): StudyProgress {
  const target = getDefaultStorage(storage);
  if (!target) return createDefaultProgress();

  try {
    const raw = target.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed: unknown = JSON.parse(raw);
    return validateProgressObject(parsed);
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: StudyProgress, storage?: Storage): void {
  const target = getDefaultStorage(storage);
  if (!target) return;

  const payload: StudyProgress = {
    ...progress,
    version: 1,
    updatedAt: new Date().toISOString(),
  };

  try {
    target.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Suppress storage quota / privacy mode failures so UI continues smoothly
  }
}

export function resetProgress(storage?: Storage): StudyProgress {
  const target = getDefaultStorage(storage);
  const fresh = createDefaultProgress();
  if (target) {
    try {
      target.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return fresh;
}

export function exportProgressJson(progress: StudyProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(raw: string): StudyProgress {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Unknown JSON parse error';
    throw new Error(`学习进度 JSON 解析失败: ${detail}`);
  }
  return validateProgressObject(parsed);
}
