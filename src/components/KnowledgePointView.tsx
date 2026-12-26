import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Flame,
  Link2,
  Sliders,
  Sparkles,
} from 'lucide-react';
import type {
  ChapterMeta,
  KnowledgePoint,
  PracticeExercise,
  SimulatorPreset,
} from '../types/curriculum';
import type { ExerciseAttemptRecord } from '../utils/storage';
import { MathText } from './MathText';
import { ExerciseCard } from './ExercisePanel';

export interface KnowledgePointViewProps {
  chapter: ChapterMeta | undefined;
  knowledgePoints: KnowledgePoint[];
  allKnowledgePointsMap: Map<string, KnowledgePoint>;
  exercisesMap: Map<string, PracticeExercise>;
  activeKpId: string | null;
  expandedFormulaId: string | null;
  jumpNonce: number;
  completedKpIds: string[];
  exerciseAttempts: Record<string, ExerciseAttemptRecord>;
  mistakeBookIds: string[];
  onToggleComplete: (kpId: string) => void;
  onSelectKp: (kpId: string) => void;
  onSubmitAttempt: (exercise: PracticeExercise, isCorrect: boolean, userAnswer: string) => void;
  onJumpToKp: (kpId: string, formulaId?: string) => void;
  onOpenSimulator: (preset: SimulatorPreset) => void;
}

export const KnowledgePointView: React.FC<KnowledgePointViewProps> = ({
  chapter,
  knowledgePoints,
  allKnowledgePointsMap,
  exercisesMap,
  activeKpId,
  expandedFormulaId,
  jumpNonce,
  completedKpIds,
  exerciseAttempts,
  mistakeBookIds,
  onToggleComplete,
  onSelectKp,
  onSubmitAttempt,
  onJumpToKp,
  onOpenSimulator,
}) => {
  const [openFormulas, setOpenFormulas] = useState<Record<string, boolean>>({});
  const [openQuizzes, setOpenQuizzes] = useState<Record<string, boolean>>({});
  const kpRefs = useRef<Record<string, HTMLElement | null>>({});
  const formulaRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const completedSet = new Set(completedKpIds);
  const mistakeSet = new Set(mistakeBookIds);

  useEffect(() => {
    if (expandedFormulaId) {
      setOpenFormulas((prev) => ({ ...prev, [expandedFormulaId]: true }));
    }
  }, [expandedFormulaId, jumpNonce]);

  useEffect(() => {
    const formulaEl = expandedFormulaId ? formulaRefs.current[expandedFormulaId] : null;
    if (formulaEl && typeof formulaEl.scrollIntoView === 'function') {
      formulaEl.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return;
    }
    const kpEl = activeKpId ? kpRefs.current[activeKpId] : null;
    if (kpEl && typeof kpEl.scrollIntoView === 'function') {
      kpEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [activeKpId, expandedFormulaId, jumpNonce]);

  const toggleFormula = (formulaId: string) => {
    setOpenFormulas((prev) => ({ ...prev, [formulaId]: !prev[formulaId] }));
  };

  const toggleQuiz = (kpId: string) => {
    setOpenQuizzes((prev) => ({ ...prev, [kpId]: !(prev[kpId] ?? true) }));
  };

  const sortedKps = [...knowledgePoints].sort((a, b) => a.order - b.order);

  const renderImportanceStars = (importance: 1 | 2 | 3) => '★'.repeat(importance) + '☆'.repeat(3 - importance);

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {chapter && (
        <div className="studio-card">
          <div className="flex-between">
            <div className="flex-row">
              <span className="badge badge-info">{chapter.code}</span>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{chapter.title}</h1>
            </div>
            <span className="text-muted" style={{ fontSize: '0.82rem' }}>
              本章共 {sortedKps.length} 个知识点 · 已掌握{' '}
              {sortedKps.filter((k) => completedSet.has(k.id)).length}
            </span>
          </div>
          <p className="text-secondary" style={{ fontSize: '0.9rem', marginTop: '0.4rem' }}>
            {chapter.subtitle}
          </p>
          <div
            style={{
              marginTop: '0.65rem',
              padding: '0.55rem 0.8rem',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--accent-cyan-soft)',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              fontSize: '0.83rem',
              color: '#bae6fd',
            }}
          >
            <strong>考纲聚焦：</strong>
            {chapter.examFocusNote}
          </div>
        </div>
      )}

      {sortedKps.length === 0 ? (
        <div className="studio-card text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
          当前章节暂无知识点数据。
        </div>
      ) : (
        sortedKps.map((kp) => {
          const isCompleted = completedSet.has(kp.id);
          const isActive = kp.id === activeKpId;
          const linkedExercises = kp.linkedExerciseIds
            .map((id) => exercisesMap.get(id))
            .filter((ex): ex is PracticeExercise => Boolean(ex));
          const quizExpanded = openQuizzes[kp.id] ?? true;

          return (
            <article
              key={kp.id}
              ref={(el) => {
                kpRefs.current[kp.id] = el;
              }}
              className={`kp-card ${isActive ? 'is-highlighted' : ''} ${isCompleted ? 'is-completed' : ''}`}
              data-testid={`kp-card-${kp.id}`}
            >
              {/* Header */}
              <div className="kp-header">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div className="flex-row">
                    <span
                      style={{ color: 'var(--accent-amber)', fontSize: '0.86rem', letterSpacing: 1 }}
                      title={`重要度 ${kp.importance}/3`}
                    >
                      {renderImportanceStars(kp.importance)}
                    </span>
                    <h2 className="kp-title">{kp.title}</h2>
                    {kp.isCrashHighYield && (
                      <span className="badge badge-crash">
                        <Flame size={12} /> 冲刺高频 · {kp.crashWeight}
                      </span>
                    )}
                  </div>
                  <div className="flex-row">
                    {kp.examTags.map((tag) => (
                      <span key={tag} className="badge badge-violet">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-row">
                  {kp.simulatorPreset && (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onOpenSimulator(kp.simulatorPreset!)}
                    >
                      <Sliders size={14} />
                      <span>打开仿真验证</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className={`btn btn-sm ${isCompleted ? 'btn-secondary' : 'btn-ghost'}`}
                    style={
                      isCompleted
                        ? {
                            borderColor: 'var(--accent-emerald)',
                            color: 'var(--accent-emerald)',
                            background: 'var(--accent-emerald-soft)',
                          }
                        : undefined
                    }
                    onClick={() => onToggleComplete(kp.id)}
                    data-testid={`kp-complete-toggle-${kp.id}`}
                  >
                    {isCompleted ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                    <span>{isCompleted ? '已掌握' : '标记已掌握'}</span>
                  </button>
                </div>
              </div>

              {/* Summary & Key Points */}
              <div className="kp-body">
                <div className="text-secondary" style={{ fontSize: '0.93rem' }}>
                  <MathText text={kp.summary} />
                </div>

                {kp.keyPoints.length > 0 && (
                  <ul className="kp-points-list">
                    {kp.keyPoints.map((pt, idx) => (
                      <li key={idx}>
                        <MathText text={pt} />
                      </li>
                    ))}
                  </ul>
                )}

                {/* Formulas & Expandable Step-by-Step Derivations */}
                {kp.formulas.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div
                      className="flex-row"
                      style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent-cyan)' }}
                    >
                      <Sparkles size={14} />
                      <span>核心公式与推导 ({kp.formulas.length})</span>
                    </div>

                    {kp.formulas.map((formula) => {
                      const isExpanded = Boolean(openFormulas[formula.id]);
                      const isTargetFormula = formula.id === expandedFormulaId;
                      return (
                        <div
                          key={formula.id}
                          ref={(el) => {
                            formulaRefs.current[formula.id] = el;
                          }}
                          className="formula-card"
                          style={
                            isTargetFormula
                              ? { borderColor: 'var(--accent-cyan)', boxShadow: '0 0 0 1px var(--accent-cyan)' }
                              : undefined
                          }
                        >
                          <div className="flex-between">
                            <strong style={{ fontSize: '0.92rem' }}>{formula.name}</strong>
                            {formula.derivationSteps.length > 0 && (
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => toggleFormula(formula.id)}
                                aria-expanded={isExpanded}
                                data-testid={`formula-derivation-toggle-${formula.id}`}
                              >
                                {isExpanded ? (
                                  <ChevronDown size={14} />
                                ) : (
                                  <ChevronRight size={14} />
                                )}
                                <span>
                                  {isExpanded
                                    ? '收起推导过程'
                                    : `展开分步推导 (${formula.derivationSteps.length} 步)`}
                                </span>
                              </button>
                            )}
                          </div>

                          <div>
                            <MathText text={`$$${formula.latex}$$`} />
                          </div>

                          <div className="text-muted" style={{ fontSize: '0.82rem' }}>
                            <strong>符号说明：</strong>
                            <MathText text={formula.variablesNote} />
                          </div>

                          {formula.examPitfall && (
                            <div
                              style={{
                                fontSize: '0.81rem',
                                color: '#fde68a',
                                background: 'var(--accent-amber-soft)',
                                borderRadius: 'var(--radius-sm)',
                                padding: '0.4rem 0.65rem',
                              }}
                            >
                              <strong>考场警示：</strong>
                              <MathText text={formula.examPitfall} />
                            </div>
                          )}

                          {isExpanded && formula.derivationSteps.length > 0 && (
                            <div className="derivation-panel">
                              {formula.derivationSteps.map((step) => (
                                <div key={step.stepNumber} className="derivation-step">
                                  <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#c7d2fe' }}>
                                    Step {step.stepNumber} · {step.title}
                                  </div>
                                  {step.latex && (
                                    <div>
                                      <MathText text={`$$${step.latex}$$`} />
                                    </div>
                                  )}
                                  <div className="text-secondary" style={{ fontSize: '0.83rem' }}>
                                    <MathText text={step.explanation} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Pitfalls */}
                {kp.pitfalls.length > 0 && (
                  <div className="pitfall-box">
                    <div className="flex-row" style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                      <AlertTriangle size={15} />
                      <span>高频易错点与勘误</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.84rem' }}>
                      {kp.pitfalls.map((p, idx) => (
                        <li key={idx}>
                          <MathText text={p} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prerequisite & Related KP Chips */}
                {(kp.prerequisiteIds.length > 0 || kp.relatedKpIds.length > 0) && (
                  <div className="flex-row" style={{ fontSize: '0.78rem' }}>
                    <span className="text-muted flex-row" style={{ gap: '0.25rem' }}>
                      <Link2 size={13} /> 知识关联：
                    </span>
                    {kp.prerequisiteIds.map((preId) => {
                      const target = allKnowledgePointsMap.get(preId);
                      if (!target) return null;
                      return (
                        <button
                          key={`pre-${preId}`}
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '0.18rem 0.5rem', fontSize: '0.75rem' }}
                          onClick={() => onSelectKp(preId)}
                        >
                          前置: {target.title}
                        </button>
                      );
                    })}
                    {kp.relatedKpIds.map((relId) => {
                      const target = allKnowledgePointsMap.get(relId);
                      if (!target) return null;
                      return (
                        <button
                          key={`rel-${relId}`}
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '0.18rem 0.5rem', fontSize: '0.75rem' }}
                          onClick={() => onSelectKp(relId)}
                        >
                          关联: {target.title}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Inline Quiz ("随堂即测") */}
                {linkedExercises.length > 0 && (
                  <div className="inline-quiz-box" data-testid={`kp-inline-quiz-${kp.id}`}>
                    <div className="flex-between">
                      <div className="flex-row" style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>
                        <BookOpenCheck size={16} />
                        <span>随堂即测 (Test Yourself · {linkedExercises.length} 题)</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => toggleQuiz(kp.id)}
                      >
                        {quizExpanded ? '收起随堂测验' : '展开随堂测验'}
                      </button>
                    </div>

                    {quizExpanded && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {linkedExercises.map((ex) => (
                          <ExerciseCard
                            key={ex.id}
                            exercise={ex}
                            attemptRecord={exerciseAttempts[ex.id]}
                            isInMistakeBook={mistakeSet.has(ex.id)}
                            compact
                            onSubmitAttempt={onSubmitAttempt}
                            onJumpToKp={onJumpToKp}
                            onOpenSimulator={onOpenSimulator}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })
      )}
    </section>
  );
};
