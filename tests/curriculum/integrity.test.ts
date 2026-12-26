import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_CHAPTERS,
  ALL_KNOWLEDGE_POINTS,
  ALL_EXERCISES,
  getChaptersBySubject,
  getKnowledgePointsBySubject,
  getExercisesBySubject,
  findKnowledgePointById,
  findExerciseById,
} from '../../src/data';
import type { SimulatorPreset } from '../../src/types/curriculum';

const EXPECTED_LASER_CHAPTERS = [
  'laser-ch1',
  'laser-ch2',
  'laser-ch3',
  'laser-ch4',
  'laser-ch5',
  'laser-ch6',
  'laser-ch7',
  'laser-ch8',
];

const EXPECTED_THINFILM_CHAPTERS = [
  'tf-ch1',
  'tf-ch2',
  'tf-ch3',
  'tf-ch4',
  'tf-ch5',
];

const FORBIDDEN_EXTENSIONS = new Set(['.ppt', '.pptx', '.pdf', '.docx', '.m4a']);

function validateSimulatorPreset(preset: SimulatorPreset, contextId: string): void {
  expect(preset.label.trim().length, `${contextId} preset label`).toBeGreaterThan(0);

  switch (preset.simulatorId) {
    case 'thin-film-spectrum': {
      const p = preset.params;
      expect(Number.isFinite(p.incidentIndex), `${contextId} incidentIndex`).toBe(true);
      expect(Number.isFinite(p.substrateIndex), `${contextId} substrateIndex`).toBe(true);
      expect(Number.isFinite(p.angleDeg), `${contextId} angleDeg`).toBe(true);
      expect(p.wavelengthMaxNm, `${contextId} wavelength range`).toBeGreaterThan(p.wavelengthMinNm);
      expect(Number.isFinite(p.probeWavelengthNm), `${contextId} probeWavelengthNm`).toBe(true);
      expect(['s', 'p', 'avg']).toContain(p.polarization);
      expect(Array.isArray(p.layers), `${contextId} layers`).toBe(true);
      for (const layer of p.layers) {
        expect(layer.name.trim().length).toBeGreaterThan(0);
        expect(Number.isFinite(layer.n) && layer.n > 0).toBe(true);
        expect(Number.isFinite(layer.k) && layer.k >= 0).toBe(true);
        expect(Number.isFinite(layer.physicalThicknessNm) && layer.physicalThicknessNm >= 0).toBe(true);
      }
      break;
    }
    case 'resonator-stability': {
      const p = preset.params;
      expect(p.R1Mm === null || Number.isFinite(p.R1Mm), `${contextId} R1Mm`).toBe(true);
      expect(p.R2Mm === null || Number.isFinite(p.R2Mm), `${contextId} R2Mm`).toBe(true);
      expect(Number.isFinite(p.cavityLengthMm) && p.cavityLengthMm > 0, `${contextId} cavityLengthMm`).toBe(true);
      expect(Number.isFinite(p.wavelengthNm) && p.wavelengthNm > 0, `${contextId} wavelengthNm`).toBe(true);
      break;
    }
    case 'gaussian-beam': {
      const p = preset.params;
      expect(Number.isFinite(p.w0Mm) && p.w0Mm > 0, `${contextId} w0Mm`).toBe(true);
      expect(Number.isFinite(p.wavelengthNm) && p.wavelengthNm > 0, `${contextId} wavelengthNm`).toBe(true);
      expect(Number.isFinite(p.s0Mm), `${contextId} s0Mm`).toBe(true);
      expect(p.lensFocalMm === null || Number.isFinite(p.lensFocalMm), `${contextId} lensFocalMm`).toBe(true);
      break;
    }
    case 'laser-gain-mode': {
      const p = preset.params;
      expect(['homogeneous', 'inhomogeneous']).toContain(p.broadening);
      expect(Number.isFinite(p.lineWidthGHz) && p.lineWidthGHz > 0, `${contextId} lineWidthGHz`).toBe(true);
      expect(Number.isFinite(p.cavityOpticalLengthMm) && p.cavityOpticalLengthMm > 0).toBe(true);
      expect(Number.isFinite(p.pumpRatio) && p.pumpRatio > 0).toBe(true);
      expect(Number.isFinite(p.saturationIntensityRatio) && p.saturationIntensityRatio >= 0).toBe(true);
      break;
    }
    default: {
      expect.unreachable(`Unknown simulatorId in ${contextId}`);
    }
  }
}

function collectFilesRecursively(dir: string, out: string[] = []): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git') {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFilesRecursively(fullPath, out);
    } else {
      out.push(fullPath);
    }
  }
  return out;
}

describe('Curriculum Completeness, Bidirectional Integrity & Courseware Safety', () => {
  it('contains all canonical chapters laser-ch1..8 and tf-ch1..5 with KPs, derivations, pitfalls, Anki cards, and exercises', () => {
    const chapterIds = ALL_CHAPTERS.map((c) => c.id);
    for (const id of [...EXPECTED_LASER_CHAPTERS, ...EXPECTED_THINFILM_CHAPTERS]) {
      expect(chapterIds, `Missing chapter ${id}`).toContain(id);
    }

    expect(getChaptersBySubject('laser').map((c) => c.id)).toEqual(
      expect.arrayContaining(EXPECTED_LASER_CHAPTERS),
    );
    expect(getChaptersBySubject('thinfilm').map((c) => c.id)).toEqual(
      expect.arrayContaining(EXPECTED_THINFILM_CHAPTERS),
    );

    for (const chapter of ALL_CHAPTERS) {
      const kps = ALL_KNOWLEDGE_POINTS.filter((k) => k.chapterId === chapter.id);
      const exs = ALL_EXERCISES.filter((e) => e.chapterId === chapter.id);

      expect(kps.length, `Chapter ${chapter.id} must have >=1 KP`).toBeGreaterThan(0);
      expect(exs.length, `Chapter ${chapter.id} must have >=1 exercise`).toBeGreaterThan(0);

      const derivationCount = kps.reduce(
        (sum, kp) => sum + kp.formulas.reduce((fSum, f) => fSum + f.derivationSteps.length, 0),
        0,
      );
      expect(derivationCount, `Chapter ${chapter.id} must have derivation steps`).toBeGreaterThan(0);

      const pitfallCount = kps.reduce((sum, kp) => sum + kp.pitfalls.length, 0);
      expect(pitfallCount, `Chapter ${chapter.id} must have pitfalls`).toBeGreaterThan(0);

      for (const kp of kps) {
        expect(kp.subject).toBe(chapter.subject);
        expect([1, 2, 3]).toContain(kp.importance);
        expect(kp.crashWeight).toBeGreaterThanOrEqual(1);
        expect(kp.crashWeight).toBeLessThanOrEqual(100);
        expect(kp.ankiCard.front.trim().length, `${kp.id} ankiCard.front`).toBeGreaterThan(0);
        expect(kp.ankiCard.back.trim().length, `${kp.id} ankiCard.back`).toBeGreaterThan(0);
      }
    }

    expect(getKnowledgePointsBySubject('laser').some((k) => k.isCrashHighYield)).toBe(true);
    expect(getKnowledgePointsBySubject('thinfilm').some((k) => k.isCrashHighYield)).toBe(true);
    expect(getExercisesBySubject('laser').length).toBeGreaterThan(0);
    expect(getExercisesBySubject('thinfilm').length).toBeGreaterThan(0);
  });

  it('enforces 100% bidirectional linkage, valid prerequisites, formula IDs, and simulator presets', () => {
    const allFormulaIds = new Set(
      ALL_KNOWLEDGE_POINTS.flatMap((kp) => kp.formulas.map((f) => f.id)),
    );

    // Unique IDs
    const kpIdSet = new Set(ALL_KNOWLEDGE_POINTS.map((k) => k.id));
    expect(kpIdSet.size).toBe(ALL_KNOWLEDGE_POINTS.length);
    const exIdSet = new Set(ALL_EXERCISES.map((e) => e.id));
    expect(exIdSet.size).toBe(ALL_EXERCISES.length);

    for (const kp of ALL_KNOWLEDGE_POINTS) {
      expect(kp.linkedExerciseIds.length, `${kp.id} should link >=1 exercise`).toBeGreaterThan(0);

      for (const exId of kp.linkedExerciseIds) {
        const ex = findExerciseById(exId);
        expect(ex, `${kp.id} linkedExerciseId ${exId} missing`).toBeDefined();
        expect(
          ex!.linkedKpIds,
          `Bidirectional link missing: ${exId}.linkedKpIds must include ${kp.id}`,
        ).toContain(kp.id);
      }

      for (const prereqId of kp.prerequisiteIds) {
        expect(prereqId, `${kp.id} cannot be its own prerequisite`).not.toBe(kp.id);
        expect(findKnowledgePointById(prereqId), `${kp.id} prerequisite ${prereqId} missing`).toBeDefined();
      }

      for (const relId of kp.relatedKpIds) {
        expect(findKnowledgePointById(relId), `${kp.id} relatedKpId ${relId} missing`).toBeDefined();
      }

      if (kp.simulatorPreset) {
        validateSimulatorPreset(kp.simulatorPreset, `KP:${kp.id}`);
      }
    }

    for (const ex of ALL_EXERCISES) {
      expect(ex.linkedKpIds.length, `${ex.id} must link >=1 KP`).toBeGreaterThan(0);

      for (const kpId of ex.linkedKpIds) {
        const kp = findKnowledgePointById(kpId);
        expect(kp, `${ex.id} linkedKpId ${kpId} missing`).toBeDefined();
        expect(
          kp!.linkedExerciseIds,
          `Bidirectional link missing: ${kpId}.linkedExerciseIds must include ${ex.id}`,
        ).toContain(ex.id);
      }

      if (ex.linkedFormulaIds) {
        for (const fId of ex.linkedFormulaIds) {
          expect(allFormulaIds.has(fId), `${ex.id} linkedFormulaId ${fId} missing`).toBe(true);
        }
      }

      if (ex.linkedSimulatorPreset) {
        validateSimulatorPreset(ex.linkedSimulatorPreset, `EX:${ex.id}`);
      }

      if (ex.type === 'single-choice') {
        expect(Array.isArray(ex.options) && ex.options.length >= 2, `${ex.id} options`).toBe(true);
        expect(
          ex.correctOptionIndex !== undefined &&
            ex.correctOptionIndex >= 0 &&
            ex.correctOptionIndex < ex.options!.length,
          `${ex.id} valid correctOptionIndex`,
        ).toBe(true);
      }
    }
  });

  it('contains zero raw courseware files (.ppt, .pptx, .pdf, .docx, .m4a) inside project root', () => {
    const projectRoot = path.resolve(__dirname, '../..');
    const files = collectFilesRecursively(projectRoot);
    const forbidden = files.filter((filePath) =>
      FORBIDDEN_EXTENSIONS.has(path.extname(filePath).toLowerCase()),
    );
    expect(forbidden, `Found forbidden raw courseware files: ${forbidden.join(', ')}`).toEqual([]);
  });
});
