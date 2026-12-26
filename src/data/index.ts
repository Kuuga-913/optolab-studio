import type {
  ChapterMeta,
  KnowledgePoint,
  PracticeExercise,
  SubjectId,
} from '../types/curriculum';
import {
  laserChapters,
  laserKnowledgePoints,
  laserExercises,
} from './laser/index';
import {
  thinFilmChapters,
  thinFilmKnowledgePoints,
  thinFilmExercises,
} from './thinfilm/index';

export {
  laserChapters,
  laserKnowledgePoints,
  laserExercises,
  thinFilmChapters,
  thinFilmKnowledgePoints,
  thinFilmExercises,
};

export const ALL_CHAPTERS: ChapterMeta[] = [
  ...laserChapters,
  ...thinFilmChapters,
];

export const ALL_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...laserKnowledgePoints,
  ...thinFilmKnowledgePoints,
];

export const ALL_EXERCISES: PracticeExercise[] = [
  ...laserExercises,
  ...thinFilmExercises,
];

const kpMap = new Map<string, KnowledgePoint>(
  ALL_KNOWLEDGE_POINTS.map((kp) => [kp.id, kp]),
);

const exerciseMap = new Map<string, PracticeExercise>(
  ALL_EXERCISES.map((ex) => [ex.id, ex]),
);

export function getChaptersBySubject(subject: SubjectId): ChapterMeta[] {
  return subject === 'laser' ? laserChapters : thinFilmChapters;
}

export function getKnowledgePointsBySubject(subject: SubjectId): KnowledgePoint[] {
  return subject === 'laser' ? laserKnowledgePoints : thinFilmKnowledgePoints;
}

export function getExercisesBySubject(subject: SubjectId): PracticeExercise[] {
  return subject === 'laser' ? laserExercises : thinFilmExercises;
}

export function findKnowledgePointById(id: string): KnowledgePoint | undefined {
  return kpMap.get(id);
}

export function findExerciseById(id: string): PracticeExercise | undefined {
  return exerciseMap.get(id);
}
