import { describe, it, expect, beforeEach } from 'vitest';
import {
  createDefaultProgress,
  loadProgress,
  saveProgress,
  resetProgress,
  exportProgressJson,
  importProgressJson,
  type StudyProgress,
} from '../../src/utils/storage';
import {
  convertLatexToAnkiMathJax,
  selectAnkiKnowledgePoints,
  buildAnkiExportString,
} from '../../src/utils/ankiExport';
import type { KnowledgePoint } from '../../src/types/curriculum';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

const sampleKps: KnowledgePoint[] = [
  {
    id: 'kp-laser-1',
    subject: 'laser',
    chapterId: 'laser-ch4',
    order: 1,
    title: '谐振腔稳定性条件',
    summary: '共轴球面腔稳定条件',
    examTags: ['填空', '计算'],
    importance: 3,
    crashWeight: 95,
    isCrashHighYield: true,
    keyPoints: ['0 < g1 * g2 < 1'],
    formulas: [],
    pitfalls: ['R 符号规定'],
    prerequisiteIds: [],
    relatedKpIds: [],
    linkedExerciseIds: ['ex-1'],
    ankiCard: {
      front: '写出共轴球面腔稳定条件 $g_1 g_2$ 范围：\n提示：考虑边界',
      back: '$$0 < g_1 g_2 < 1$$\n其中 $g_i = 1 - L/R_i$\t注意符号',
      extraTags: ['formula'],
    },
  },
  {
    id: 'kp-laser-2',
    subject: 'laser',
    chapterId: 'laser-ch1',
    order: 1,
    title: '激光器三要素',
    summary: '激活介质、泵浦源、光学谐振腔',
    examTags: ['填空'],
    importance: 1,
    crashWeight: 30,
    isCrashHighYield: false,
    keyPoints: ['三要素'],
    formulas: [],
    pitfalls: ['不要遗漏谐振腔'],
    prerequisiteIds: [],
    relatedKpIds: [],
    linkedExerciseIds: ['ex-2'],
    ankiCard: {
      front: '激光器三大基本组成部分？',
      back: '工作物质、激励能源、光学谐振腔',
    },
  },
  {
    id: 'kp-tf-1',
    subject: 'thinfilm',
    chapterId: 'tf-ch1',
    order: 1,
    title: '四分之一波长法则',
    summary: '特征矩阵简化',
    examTags: ['计算'],
    importance: 3,
    crashWeight: 98,
    isCrashHighYield: true,
    keyPoints: ['Y = n1^2 / ns'],
    formulas: [],
    pitfalls: ['膜层顺序'],
    prerequisiteIds: [],
    relatedKpIds: [],
    linkedExerciseIds: ['ex-3'],
    ankiCard: {
      front: '单层 $\\lambda_0/4$ 膜的等效导纳 $Y$？',
      back: '$$Y = \\frac{n_1^2}{n_s}$$',
    },
  },
];

describe('Study Progress Persistence (SPEC §3.4)', () => {
  let mockStorage: Storage;

  beforeEach(() => {
    mockStorage = createMemoryStorage();
  });

  it('creates default progress and round-trips saveProgress / loadProgress', () => {
    const initial = loadProgress(mockStorage);
    expect(initial.version).toBe(1);
    expect(initial.completedKpIds).toEqual([]);
    expect(initial.mistakeBookIds).toEqual([]);

    const updated: StudyProgress = {
      ...createDefaultProgress(),
      lastLocation: {
        subject: 'thinfilm',
        chapterId: 'tf-ch3',
        mode: 'crash',
        tab: 'learn',
        activeKpId: 'kp-tf-1',
      },
      completedKpIds: ['kp-tf-1'],
      mistakeBookIds: ['ex-tf-1'],
      exerciseAttempts: {
        'ex-tf-1': {
          exerciseId: 'ex-tf-1',
          attempts: 1,
          correctCount: 0,
          lastUserAnswer: '0',
          lastAttemptCorrect: false,
          lastAttemptAt: '2026-01-01T00:00:00.000Z',
        },
      },
      updatedAt: '2026-01-01T00:00:00.000Z',
    };

    saveProgress(updated, mockStorage);
    const loaded = loadProgress(mockStorage);
    expect(loaded.lastLocation).toEqual(updated.lastLocation);
    expect(loaded.completedKpIds).toEqual(['kp-tf-1']);
    expect(loaded.mistakeBookIds).toEqual(['ex-tf-1']);
    expect(loaded.exerciseAttempts['ex-tf-1'].lastAttemptCorrect).toBe(false);
  });

  it('falls back safely on corrupted JSON or malformed schema and resets cleanly', () => {
    mockStorage.setItem('optolab_study_progress_v1', '{not valid json');
    const fallback1 = loadProgress(mockStorage);
    expect(fallback1.version).toBe(1);
    expect(fallback1.completedKpIds).toEqual([]);

    mockStorage.setItem('optolab_study_progress_v1', JSON.stringify({ version: 999, bad: true }));
    const fallback2 = loadProgress(mockStorage);
    expect(fallback2.version).toBe(1);
    expect(fallback2.completedKpIds).toEqual([]);

    saveProgress(
      { ...createDefaultProgress(), completedKpIds: ['kp-laser-1'] },
      mockStorage,
    );
    const reset = resetProgress(mockStorage);
    expect(reset.completedKpIds).toEqual([]);
    expect(loadProgress(mockStorage).completedKpIds).toEqual([]);
  });

  it('exports and imports progress JSON with validation', () => {
    const progress: StudyProgress = {
      ...createDefaultProgress(),
      completedKpIds: ['kp-laser-1', 'kp-tf-1'],
    };
    const json = exportProgressJson(progress);
    const imported = importProgressJson(json);
    expect(imported.completedKpIds).toEqual(['kp-laser-1', 'kp-tf-1']);

    expect(() => importProgressJson('not json')).toThrow();
    expect(() => importProgressJson(JSON.stringify({ version: 2 }))).toThrow();
  });
});

describe('Anki MathJax Export Utilities (SPEC §3.5)', () => {
  it('converts $...$ to \\(...\\) and $$...$$ to \\[...\\]', () => {
    expect(convertLatexToAnkiMathJax('inline $x^2 + y^2$ test')).toBe(
      'inline \\(x^2 + y^2\\) test',
    );
    expect(convertLatexToAnkiMathJax('display $$E = h\\nu$$ test')).toBe(
      'display \\[E = h\\nu\\] test',
    );
    expect(convertLatexToAnkiMathJax('mix $a$ and $$b/c$$ end')).toBe(
      'mix \\(a\\) and \\[b/c\\] end',
    );
  });

  it('selects KPs by chapter, subject, and crash scope', () => {
    expect(selectAnkiKnowledgePoints(sampleKps, 'chapter', 'laser', 'laser-ch4').map((k) => k.id)).toEqual([
      'kp-laser-1',
    ]);
    expect(selectAnkiKnowledgePoints(sampleKps, 'subject', 'laser').map((k) => k.id)).toEqual([
      'kp-laser-2',
      'kp-laser-1',
    ]);
    expect(selectAnkiKnowledgePoints(sampleKps, 'crash', 'laser').map((k) => k.id)).toEqual([
      'kp-laser-1',
    ]);
  });

  it('builds UTF-8 BOM single-line 3-column TSV and CSV with MathJax and hierarchical tags', () => {
    const tsv = buildAnkiExportString(sampleKps, 'tsv');
    expect(tsv.startsWith('\uFEFF')).toBe(true);
    const tsvLines = tsv.slice(1).trimEnd().split('\n');
    expect(tsvLines.length).toBe(sampleKps.length);

    const firstCols = tsvLines[0].split('\t');
    expect(firstCols.length).toBe(3);
    expect(firstCols[0]).toContain('\\(g_1 g_2\\)');
    expect(firstCols[0]).toContain('<br>');
    expect(firstCols[1]).toContain('\\[0 < g_1 g_2 < 1\\]');
    expect(firstCols[1]).toContain('\\(g_i = 1 - L/R_i\\)');
    expect(firstCols[2]).toContain('optolab::laser::laser-ch4');
    expect(firstCols[2]).toContain('high-yield');

    const csv = buildAnkiExportString(sampleKps, 'csv');
    expect(csv.startsWith('\uFEFF')).toBe(true);
    const csvLines = csv.slice(1).trimEnd().split('\n');
    expect(csvLines.length).toBe(sampleKps.length);
    for (const line of csvLines) {
      expect(line).toContain('optolab::');
      expect(line.includes('\r')).toBe(false);
    }
  });
});
