import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Flame,
  ListChecks,
  Sliders,
  Sparkles,
  Zap,
} from 'lucide-react';
import type {
  ChapterMeta,
  KnowledgePoint,
  PracticeExercise,
  SimulatorPreset,
  SubjectId,
} from '../types/curriculum';
import type { ExerciseAttemptRecord } from '../utils/storage';
import { MathText } from './MathText';
import { ExerciseCard, ExercisePanel } from './ExercisePanel';

export interface CrashSprintViewProps {
  subject: SubjectId;
  chapters: ChapterMeta[];
  activeChapterId: string;
  knowledgePoints: KnowledgePoint[];
  exercises: PracticeExercise[];
  activeKpId: string | null;
  expandedFormulaId: string | null;
  jumpNonce: number;
  completedKpIds: string[];
  exerciseAttempts: Record<string, ExerciseAttemptRecord>;
  mistakeBookIds: string[];
  onToggleComplete: (kpId: string) => void;
  onSubmitAttempt: (exercise: PracticeExercise, isCorrect: boolean, userAnswer: string) => void;
  onJumpToKp: (kpId: string, formulaId?: string) => void;
  onOpenSimulator: (preset: SimulatorPreset) => void;
}

type CrashSubView = 'ranked' | 'cheatsheet' | 'pitfalls' | 'drill';

export const CrashSprintView: React.FC<CrashSprintViewProps> = ({
  subject,
  chapters,
  activeChapterId,
  knowledgePoints,
  exercises,
  activeKpId,
  expandedFormulaId,
  jumpNonce,
  completedKpIds,
  exerciseAttempts,
  mistakeBookIds,
  onToggleComplete,
  onSubmitAttempt,
  onJumpToKp,
  onOpenSimulator,
}) => {
  const [subView, setSubView] = useState<CrashSubView>('ranked');
  const [chapterScope, setChapterScope] = useState<'all' | 'chapter'>('all');
  const [openFormulas, setOpenFormulas] = useState<Record<string, boolean>>({});
  const kpRefs = useRef<Record<string, HTMLElement | null>>({});

  const completedSet = useMemo(() => new Set(completedKpIds), [completedKpIds]);
  const mistakeSet = useMemo(() => new Set(mistakeBookIds), [mistakeBookIds]);
  const chapterMap = useMemo(() => new Map(chapters.map((c) => [c.id, c])), [chapters]);
  const exercisesMap = useMemo(() => new Map(exercises.map((e) => [e.id, e])), [exercises]);

  const highYieldKps = useMemo(() => {
    return knowledgePoints
      .filter((kp) => kp.isCrashHighYield)
      .filter((kp) => (chapterScope === 'chapter' ? kp.chapterId === activeChapterId : true))
      .sort((a, b) => b.crashWeight - a.crashWeight || a.order - b.order);
  }, [knowledgePoints, chapterScope, activeChapterId]);

  const allSubjectHighYield = useMemo(
    () => knowledgePoints.filter((kp) => kp.isCrashHighYield),
    [knowledgePoints],
  );
  const completedHighYieldCount = useMemo(
    () => allSubjectHighYield.filter((kp) => completedSet.has(kp.id)).length,
    [allSubjectHighYield, completedSet],
  );
  const pct =
    allSubjectHighYield.length > 0
      ? Math.round((completedHighYieldCount / allSubjectHighYield.length) * 100)
      : 0;

  const highYieldExercises = useMemo(() => {
    return exercises
      .filter((ex) => ex.isHighYield)
      .filter((ex) => (chapterScope === 'chapter' ? ex.chapterId === activeChapterId : true));
  }, [exercises, chapterScope, activeChapterId]);

  const coreFormulaEntries = useMemo(() => {
    return highYieldKps.flatMap((kp) =>
      kp.formulas.map((formula) => ({ kp, formula })),
    );
  }, [highYieldKps]);

  const pitfallEntries = useMemo(() => {
    return highYieldKps
      .filter((kp) => kp.pitfalls.length > 0 || kp.formulas.some((f) => Boolean(f.examPitfall)))
      .map((kp) => ({
        kp,
        pitfalls: [
          ...kp.pitfalls,
          ...kp.formulas
            .map((f) => (f.examPitfall ? `【${f.name}】${f.examPitfall}` : null))
            .filter((x): x is string => Boolean(x)),
        ],
      }));
  }, [highYieldKps]);

  useEffect(() => {
    if (expandedFormulaId) {
      setOpenFormulas((prev) => ({ ...prev, [expandedFormulaId]: true }));
    }
  }, [expandedFormulaId, jumpNonce]);

  useEffect(() => {
    const kpEl = activeKpId ? kpRefs.current[activeKpId] : null;
    if (kpEl) {
      setSubView('ranked');
      if (typeof kpEl.scrollIntoView === 'function') {
        kpEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeKpId, jumpNonce]);

  const toggleFormula = (formulaId: string) => {
    setOpenFormulas((prev) => ({ ...prev, [formulaId]: !prev[formulaId] }));
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} data-testid="crash-sprint-view">
      {/* Crash Mode Banner */}
      <div className="crash-banner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          <div className="flex-row" style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fef08a' }}>
            <Flame size={20} style={{ color: 'var(--accent-amber)' }} />
            <span>
              {subject === 'laser' ? '激光原理' : '光学薄膜'} · 期末极速冲刺模式
            </span>
            <span className="badge badge-crash">
              已精简 {allSubjectHighYield.length}/{knowledgePoints.length} 个核心高频考点
            </span>
          </div>
          <p className="text-secondary" style={{ fontSize: '0.84rem' }}>
            按考频权重 (<span className="mono">crashWeight</span>) 降序排列，直击必考公式、高分值计算与易错勘误。
          </p>
        </div>

        <div style={{ minWidth: '210px', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <div className="flex-between" style={{ fontSize: '0.8rem' }}>
            <span style={{ color: '#fde68a', fontWeight: 600 }}>高频考点掌握率</span>
            <span className="mono" style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>
              {completedHighYieldCount}/{allSubjectHighYield.length} ({pct}%)
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, var(--accent-amber), var(--accent-emerald))',
              }}
            />
          </div>
        </div>
      </div>

      {/* Sub-navigation & Scope Controls */}
      <div className="studio-card flex-between" style={{ padding: '0.75rem 1rem' }}>
        <div className="tab-bar">
          <button
            type="button"
            className={`tab-btn ${subView === 'ranked' ? 'is-active' : ''}`}
            onClick={() => setSubView('ranked')}
          >
            <Zap size={14} />
            <span>高权重点串讲 ({highYieldKps.length})</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${subView === 'cheatsheet' ? 'is-active' : ''}`}
            onClick={() => setSubView('cheatsheet')}
          >
            <Sparkles size={14} />
            <span>核心公式速背 ({coreFormulaEntries.length})</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${subView === 'pitfalls' ? 'is-active' : ''}`}
            onClick={() => setSubView('pitfalls')}
          >
            <AlertTriangle size={14} />
            <span>易错警报 ({pitfallEntries.length})</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${subView === 'drill' ? 'is-active' : ''}`}
            onClick={() => setSubView('drill')}
          >
            <ListChecks size={14} />
            <span>冲刺刷题队列 ({highYieldExercises.length})</span>
          </button>
        </div>

        <div className="segmented-group">
          <button
            type="button"
            className={`segmented-btn ${chapterScope === 'all' ? 'is-active' : ''}`}
            onClick={() => setChapterScope('all')}
          >
            全科权重排序
          </button>
          <button
            type="button"
            className={`segmented-btn ${chapterScope === 'chapter' ? 'is-active' : ''}`}
            onClick={() => setChapterScope('chapter')}
          >
            仅当前章节
          </button>
        </div>
      </div>

      {/* Sub-view 1: Ranked High-Yield KPs + Compact Cheat Strip */}
      {subView === 'ranked' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {/* Quick Formula Cheat Strip */}
          {coreFormulaEntries.length > 0 && (
            <div className="studio-card" style={{ padding: '0.9rem 1.1rem' }}>
              <div className="flex-between" style={{ marginBottom: '0.55rem' }}>
                <span className="flex-row" style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fde68a' }}>
                  <Sparkles size={15} /> 核心必背公式一览（点击查看完整速背表）
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSubView('cheatsheet')}
                >
                  展开公式速背表 →
                </button>
              </div>
              <div className="grid-2" style={{ gap: '0.6rem' }}>
                {coreFormulaEntries.slice(0, 4).map(({ kp, formula }) => (
                  <div
                    key={formula.id}
                    className="formula-card"
                    style={{ padding: '0.65rem 0.8rem', gap: '0.25rem' }}
                  >
                    <div className="flex-between" style={{ fontSize: '0.78rem' }}>
                      <strong style={{ color: 'var(--accent-cyan)' }}>{formula.name}</strong>
                      <span className="badge badge-crash" style={{ fontSize: '0.68rem' }}>
                        权重 {kp.crashWeight}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.86rem' }}>
                      <MathText text={`$$${formula.latex}$$`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {highYieldKps.length === 0 ? (
            <div className="studio-card text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
              当前章节暂无标记为冲刺高频的考点，请切换为“全科权重排序”或“全面复习模式”。
            </div>
          ) : (
            highYieldKps.map((kp, rankIdx) => {
              const isCompleted = completedSet.has(kp.id);
              const isActive = kp.id === activeKpId;
              const ch = chapterMap.get(kp.chapterId);
              const linkedExercises = kp.linkedExerciseIds
                .map((id) => exercisesMap.get(id))
                .filter((ex): ex is PracticeExercise => Boolean(ex));

              return (
                <article
                  key={kp.id}
                  ref={(el) => {
                    kpRefs.current[kp.id] = el;
                  }}
                  className={`kp-card ${isActive ? 'is-highlighted' : ''} ${isCompleted ? 'is-completed' : ''}`}
                  data-testid={`kp-card-${kp.id}`}
                >
                  <div className="kp-header">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <div className="flex-row">
                        <span className="badge badge-crash">
                          TOP {rankIdx + 1} · 考频权重 {kp.crashWeight}
                        </span>
                        {ch && (
                          <span className="badge badge-info">
                            {ch.code} {ch.title}
                          </span>
                        )}
                        <h2 className="kp-title">{kp.title}</h2>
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
                          <Sliders size={14} /> 仿真验证
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-sm"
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
                        <span>{isCompleted ? '已掌握' : '标记掌握'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="text-secondary" style={{ fontSize: '0.92rem' }}>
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

                  {kp.formulas.map((formula) => {
                    const isExpanded = Boolean(openFormulas[formula.id]);
                    return (
                      <div key={formula.id} className="formula-card">
                        <div className="flex-between">
                          <strong style={{ fontSize: '0.9rem' }}>{formula.name}</strong>
                          {formula.derivationSteps.length > 0 && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => toggleFormula(formula.id)}
                              aria-expanded={isExpanded}
                              data-testid={`formula-derivation-toggle-${formula.id}`}
                            >
                              {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                              <span>{isExpanded ? '收起推导' : '速查推导'}</span>
                            </button>
                          )}
                        </div>
                        <MathText text={`$$${formula.latex}$$`} />
                        <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                          <MathText text={formula.variablesNote} />
                        </div>
                        {isExpanded && formula.derivationSteps.length > 0 && (
                          <div className="derivation-panel">
                            {formula.derivationSteps.map((step) => (
                              <div key={step.stepNumber} className="derivation-step">
                                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#c7d2fe' }}>
                                  Step {step.stepNumber} · {step.title}
                                </div>
                                {step.latex && <MathText text={`$$${step.latex}$$`} />}
                                <div className="text-secondary" style={{ fontSize: '0.81rem' }}>
                                  <MathText text={step.explanation} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {kp.pitfalls.length > 0 && (
                    <div className="pitfall-box">
                      <div className="flex-row" style={{ fontWeight: 700, fontSize: '0.84rem' }}>
                        <AlertTriangle size={14} /> 考场避坑
                      </div>
                      <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.83rem' }}>
                        {kp.pitfalls.map((p, idx) => (
                          <li key={idx}>
                            <MathText text={p} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {linkedExercises.length > 0 && (
                    <div className="inline-quiz-box" data-testid={`kp-inline-quiz-${kp.id}`}>
                      <div className="flex-row" style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--accent-amber)' }}>
                        <BookOpenCheck size={15} />
                        <span>高频真题随堂抽查 ({linkedExercises.length} 题)</span>
                      </div>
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
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Sub-view 2: Core Formula Cheat Sheet */}
      {subView === 'cheatsheet' && (
        <div className="grid-2">
          {coreFormulaEntries.map(({ kp, formula }) => {
            const isExpanded = Boolean(openFormulas[formula.id]);
            const ch = chapterMap.get(kp.chapterId);
            return (
              <div key={formula.id} className="formula-card">
                <div className="flex-between">
                  <span className="badge badge-info">{ch?.code ?? kp.chapterId}</span>
                  <span className="badge badge-crash">权重 {kp.crashWeight}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{formula.name}</div>
                <MathText text={`$$${formula.latex}$$`} />
                <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                  <MathText text={formula.variablesNote} />
                </div>
                {formula.examPitfall && (
                  <div className="pitfall-box" style={{ padding: '0.45rem 0.65rem', fontSize: '0.8rem' }}>
                    <MathText text={formula.examPitfall} />
                  </div>
                )}
                <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                  {formula.derivationSteps.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => toggleFormula(formula.id)}
                      aria-expanded={isExpanded}
                      data-testid={`formula-derivation-toggle-${formula.id}`}
                    >
                      {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      <span>{isExpanded ? '收起推导' : '查看推导'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onJumpToKp(kp.id, formula.id)}
                  >
                    定位考点
                  </button>
                </div>
                {isExpanded && (
                  <div className="derivation-panel">
                    {formula.derivationSteps.map((step) => (
                      <div key={step.stepNumber} className="derivation-step">
                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#c7d2fe' }}>
                          Step {step.stepNumber} · {step.title}
                        </div>
                        {step.latex && <MathText text={`$$${step.latex}$$`} />}
                        <div className="text-secondary" style={{ fontSize: '0.79rem' }}>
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

      {/* Sub-view 3: High-Yield Pitfalls */}
      {subView === 'pitfalls' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {pitfallEntries.map(({ kp, pitfalls }) => (
            <div key={kp.id} className="studio-card">
              <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                <div className="flex-row">
                  <span className="badge badge-crash">权重 {kp.crashWeight}</span>
                  <strong>{kp.title}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onJumpToKp(kp.id)}
                >
                  查看知识点
                </button>
              </div>
              <div className="pitfall-box">
                <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem' }}>
                  {pitfalls.map((p, idx) => (
                    <li key={idx}>
                      <MathText text={p} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sub-view 4: Rapid Sprint Drill Queue */}
      {subView === 'drill' && (
        <ExercisePanel
          title="高频冲刺刷题队列"
          subtitle="精选高频计算题、推导检验与易错陷阱题，做错自动进入错题本"
          exercises={highYieldExercises}
          exerciseAttempts={exerciseAttempts}
          mistakeBookIds={mistakeBookIds}
          showFilterControls={true}
          onSubmitAttempt={onSubmitAttempt}
          onJumpToKp={onJumpToKp}
          onOpenSimulator={onOpenSimulator}
        />
      )}
    </section>
  );
};
