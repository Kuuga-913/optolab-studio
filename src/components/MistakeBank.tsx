import React, { useMemo, useState } from 'react';
import { AlertOctagon, CheckCircle2, Trash2 } from 'lucide-react';
import type {
  ChapterMeta,
  PracticeExercise,
  SimulatorPreset,
  SubjectId,
} from '../types/curriculum';
import type { ExerciseAttemptRecord } from '../utils/storage';
import { ExerciseCard } from './ExercisePanel';

export interface MistakeBankProps {
  subject: SubjectId;
  chapters: ChapterMeta[];
  allExercises: PracticeExercise[];
  mistakeBookIds: string[];
  exerciseAttempts: Record<string, ExerciseAttemptRecord>;
  onSubmitAttempt: (exercise: PracticeExercise, isCorrect: boolean, userAnswer: string) => void;
  onRemoveFromMistakes: (exerciseId: string) => void;
  onClearSubjectMistakes: () => void;
  onJumpToKp: (kpId: string, formulaId?: string) => void;
  onOpenSimulator: (preset: SimulatorPreset) => void;
}

export const MistakeBank: React.FC<MistakeBankProps> = ({
  subject,
  chapters,
  allExercises,
  mistakeBookIds,
  exerciseAttempts,
  onSubmitAttempt,
  onRemoveFromMistakes,
  onClearSubjectMistakes,
  onJumpToKp,
  onOpenSimulator,
}) => {
  const [scope, setScope] = useState<'subject' | 'all'>('subject');
  const [chapterFilter, setChapterFilter] = useState<string>('all');

  const mistakeSet = useMemo(() => new Set(mistakeBookIds), [mistakeBookIds]);

  const mistakeExercises = useMemo(() => {
    return allExercises.filter((ex) => {
      if (!mistakeSet.has(ex.id)) return false;
      if (scope === 'subject' && ex.subject !== subject) return false;
      if (scope === 'subject' && chapterFilter !== 'all' && ex.chapterId !== chapterFilter) {
        return false;
      }
      return true;
    });
  }, [allExercises, mistakeSet, scope, subject, chapterFilter]);

  const subjectMistakeCount = useMemo(
    () => allExercises.filter((ex) => ex.subject === subject && mistakeSet.has(ex.id)).length,
    [allExercises, subject, mistakeSet],
  );

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }} data-testid="mistake-bank-panel">
      <div className="studio-card flex-between">
        <div>
          <div className="flex-row" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
            <AlertOctagon size={18} style={{ color: 'var(--accent-rose)' }} />
            <span>错题本与易错专攻</span>
            <span className="badge badge-error">{subjectMistakeCount} 道待巩固</span>
          </div>
          <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: '0.25rem' }}>
            做错的题目会自动沉淀在此；点击每道题的“定位知识点与推导”或“打开仿真验证”可直达根源。
          </p>
        </div>

        <div className="flex-row">
          <div className="segmented-group">
            <button
              type="button"
              className={`segmented-btn ${scope === 'subject' ? 'is-active' : ''}`}
              onClick={() => setScope('subject')}
            >
              当前学科 ({subjectMistakeCount})
            </button>
            <button
              type="button"
              className={`segmented-btn ${scope === 'all' ? 'is-active' : ''}`}
              onClick={() => setScope('all')}
            >
              全部学科 ({mistakeBookIds.length})
            </button>
          </div>

          {scope === 'subject' && (
            <select
              aria-label="错题章节筛选"
              className="select"
              style={{ width: 'auto' }}
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
            >
              <option value="all">全部章节</option>
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} {c.title}
                </option>
              ))}
            </select>
          )}

          {subjectMistakeCount > 0 && (
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={onClearSubjectMistakes}
            >
              <Trash2 size={14} /> 清空当前学科错题
            </button>
          )}
        </div>
      </div>

      {mistakeExercises.length === 0 ? (
        <div
          className="studio-card"
          style={{
            textAlign: 'center',
            padding: '2.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <CheckCircle2 size={32} style={{ color: 'var(--accent-emerald)' }} />
          <div style={{ fontWeight: 700, fontSize: '1rem' }}>当前范围暂无错题！</div>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>
            在“章节随堂即测”或“题库练习”中做错的题目会自动加入此处。
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {mistakeExercises.map((ex) => (
            <ExerciseCard
              key={ex.id}
              exercise={ex}
              attemptRecord={exerciseAttempts[ex.id]}
              isInMistakeBook={true}
              showRemoveMistakeBtn={true}
              onSubmitAttempt={onSubmitAttempt}
              onRemoveFromMistakes={onRemoveFromMistakes}
              onJumpToKp={onJumpToKp}
              onOpenSimulator={onOpenSimulator}
            />
          ))}
        </div>
      )}
    </section>
  );
};
