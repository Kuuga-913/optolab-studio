export type SubjectId = 'laser' | 'thinfilm';
export type StudyMode = 'comprehensive' | 'crash';
export type WorkspaceTab = 'learn' | 'graph' | 'practice' | 'mistakes' | 'simulator';

export interface FormulaDerivationStep {
  stepNumber: number;
  title: string;
  latex: string;
  explanation: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  variablesNote: string;
  derivationSteps: FormulaDerivationStep[];
  examPitfall?: string;
}

export type SimulatorId =
  | 'thin-film-spectrum'
  | 'resonator-stability'
  | 'gaussian-beam'
  | 'laser-gain-mode';

export interface ThinFilmPresetLayer {
  name: string;
  n: number;
  k: number;
  physicalThicknessNm: number;
}

export interface ThinFilmPresetParams {
  incidentIndex: number;
  substrateIndex: number;
  substrateK?: number;
  angleDeg: number;
  wavelengthMinNm: number;
  wavelengthMaxNm: number;
  probeWavelengthNm: number;
  polarization: 's' | 'p' | 'avg';
  layers: ThinFilmPresetLayer[]; // Ordered incident-medium side -> substrate side
}

export interface ResonatorPresetParams {
  R1Mm: number | null; // null = planar (R = Infinity); >0 concave toward cavity, <0 convex
  R2Mm: number | null;
  cavityLengthMm: number;
  wavelengthNm: number;
  rodLengthMm?: number;
  rodIndex?: number;
  internalLensFocalMm?: number | null; // null = no internal lens
  internalLensDistFromM1Mm?: number;
}

export interface GaussianBeamPresetParams {
  w0Mm: number;
  wavelengthNm: number;
  s0Mm: number;
  lensFocalMm: number | null; // null = free space propagation
}

export interface LaserGainModePresetParams {
  broadening: 'homogeneous' | 'inhomogeneous';
  lineWidthGHz: number;
  cavityOpticalLengthMm: number;
  pumpRatio: number; // small-signal gain / loss ratio, e.g. 1.0..5.0
  saturationIntensityRatio: number; // I / Isat
  holeBurnDetuningGHz?: number;
}

export type SimulatorPreset =
  | { simulatorId: 'thin-film-spectrum'; label: string; params: ThinFilmPresetParams }
  | { simulatorId: 'resonator-stability'; label: string; params: ResonatorPresetParams }
  | { simulatorId: 'gaussian-beam'; label: string; params: GaussianBeamPresetParams }
  | { simulatorId: 'laser-gain-mode'; label: string; params: LaserGainModePresetParams };

export interface AnkiCardSpec {
  front: string; // Supports $...$ / $$...$$ (converted to \(\) / \[\] on Anki export)
  back: string;
  extraTags?: string[];
}

export interface KnowledgePoint {
  id: string;
  subject: SubjectId;
  chapterId: string;
  order: number;
  title: string;
  summary: string;
  examTags: ('填空' | '选择' | '名解' | '简答' | '计算' | '设计')[];
  importance: 1 | 2 | 3; // 3 = 核心必背 (★★★), 2 = 高频 (★★), 1 = 理解 (★)
  crashWeight: number;   // 1..100 for sorting Final-Exam Crash Sprint Mode
  isCrashHighYield: boolean;
  keyPoints: string[];
  formulas: FormulaItem[];
  pitfalls: string[];
  prerequisiteIds: string[];
  relatedKpIds: string[];
  linkedExerciseIds: string[];
  simulatorPreset?: SimulatorPreset;
  ankiCard: AnkiCardSpec;
}

export type ExerciseType = 'single-choice' | 'calculation' | 'derivation-check' | 'pitfall-trap';

export interface PracticeExercise {
  id: string;
  subject: SubjectId;
  chapterId: string;
  type: ExerciseType;
  title: string;
  question: string; // Supports inline $...$ and $$...$$ LaTeX
  options?: string[];
  correctOptionIndex?: number;
  expectedNumeric?: {
    value: number;
    unit: string;
    tolerancePercent: number;
  };
  answerText: string;
  explanation: string;
  isHighYield: boolean;
  pitfallTag?: string;
  linkedKpIds: string[];
  linkedFormulaIds?: string[];
  linkedSimulatorPreset?: SimulatorPreset;
}

export interface ChapterMeta {
  id: string;
  subject: SubjectId;
  code: string;
  title: string;
  subtitle: string;
  examFocusNote: string;
}
