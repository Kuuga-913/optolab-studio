import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Compass,
  Sliders,
  HelpCircle,
  RotateCcw,
  Flame,
  AlertTriangle,
  Trash2,
} from 'lucide-react';
import type { PracticeExercise, SimulatorPreset } from '../types/curriculum';
import type { ExerciseAttemptRecord } from '../utils/storage';
import { MathText } from './MathText';

export interface ExerciseCardProps {
  exercise: PracticeExercise;
  attemptRecord?: ExerciseAttemptRecord;
  isInMistakeBook: boolean;
  compact?: boolean;
  showRemoveMistakeBtn?: boolean;
  onSubmitAttempt: (exercise: PracticeExercise, isCorrect: boolean, userAnswer: string) => void;
  onRemoveFromMistakes?: (exerciseId: string) => void;
  onJumpToKp: (kpId: string, formulaId?: string) => void;
  onOpenSimulator: (preset: SimulatorPreset) => void;
}

const TYPE_LABELS: Record<PracticeExercise['type'], string> = {
  'single-choice': '选择题',
  calculation: '计算题',
  'derivation-check': '推导检验',
  'pitfall-trap': '易错陷阱',
};

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  attemptRecord,
  isInMistakeBook,
  compact = false,
  showRemoveMistakeBtn = false,
  onSubmitAttempt,
  onRemoveFromMistakes,
  onJumpToKp,
  onOpenSimulator,
}) => {
  const hasOptions = Array.isArray(exercise.options) && exercise.options.length > 0;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [textInput, setTextInput] = useState<string>('');
  const [selfAssessedCorrect, setSelfAssessedCorrect] = useState<boolean>(true);
  const [submittedResult, setSubmittedResult] = useState<{
    isCorrect: boolean;
    userAnswer: string;
  } | null>(null);
  const [showSolutionEarly, setShowSolutionEarly] = useState<boolean>(false);

  useEffect(() => {
    setSelectedIndex(null);
    setTextInput('');
    setSubmittedResult(null);
    setShowSolutionEarly(false);
  }, [exercise.id]);

  const isRevealed = submittedResult !== null || showSolutionEarly;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasOptions) {
      if (selectedIndex === null) return;
      const isCorrect = selectedIndex === exercise.correctOptionIndex;
      const userAnswer = exercise.options?.[selectedIndex] ?? String(selectedIndex);
      setSubmittedResult({ isCorrect, userAnswer });
      onSubmitAttempt(exercise, isCorrect, userAnswer);
      return;
    }

    if (exercise.expectedNumeric) {
      const parsed = Number(textInput.trim());
      if (!Number.isFinite(parsed)) return;
      const { value, tolerancePercent } = exercise.expectedNumeric;
      const absTarget = Math.abs(value);
      const tol = absTarget > 1e-12 ? (absTarget * tolerancePercent) / 100 : tolerancePercent / 100;
      const isCorrect = Math.abs(parsed - value) <= tol;
      const userAnswer = `${parsed} ${exercise.expectedNumeric.unit}`.trim();
      setSubmittedResult({ isCorrect, userAnswer });
      onSubmitAttempt(exercise, isCorrect, userAnswer);
      return;
    }

    // Derivation-check or open response without options/expectedNumeric
    const trimmed = textInput.trim();
    const isCorrect = selfAssessedCorrect;
    const userAnswer = trimmed || (isCorrect ? '已核对推导步骤' : '推导尚未掌握');
    setSubmittedResult({ isCorrect, userAnswer });
    onSubmitAttempt(exercise, isCorrect, userAnswer);
  };

  const handleRetry = () => {
    setSelectedIndex(null);
    setTextInput('');
    setSubmittedResult(null);
    setShowSolutionEarly(false);
  };

  const canSubmit = hasOptions
    ? selectedIndex !== null
    : exercise.expectedNumeric
      ? textInput.trim().length > 0 && Number.isFinite(Number(textInput.trim()))
      : true;

  return (
    <article
      className="exercise-card"
      style={compact ? { padding: '0.95rem 1rem', background: 'rgba(15, 23, 42, 0.85)' } : undefined}
      data-testid={`exercise-card-${exercise.id}`}
    >
      <div className="flex-between">
        <div className="flex-row">
          <span className="badge badge-info">{TYPE_LABELS[exercise.type]}</span>
          {exercise.isHighYield && (
            <span className="badge badge-crash">
              <Flame size={12} /> 高频必考
            </span>
          )}
          {exercise.pitfallTag && (
            <span className="badge badge-error">
              <AlertTriangle size={12} /> {exercise.pitfallTag}
            </span>
          )}
          {isInMistakeBook && (
            <span className="badge badge-error">错题本</span>
          )}
        </div>

        <div className="flex-row" style={{ fontSize: '0.76rem' }}>
          {attemptRecord && (
            <span className="text-muted">
              历史: {attemptRecord.correctCount}/{attemptRecord.attempts} 对
            </span>
          )}
          {showRemoveMistakeBtn && onRemoveFromMistakes && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onRemoveFromMistakes(exercise.id)}
              title="移出错题本"
            >
              <Trash2 size={13} /> 移出错题本
            </button>
          )}
        </div>
      </div>

      <div>
        <h4 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '0.35rem' }}>
          {exercise.title}
        </h4>
        <div className="text-secondary" style={{ fontSize: '0.92rem' }}>
          <MathText text={exercise.question} />
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {hasOptions ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {exercise.options!.map((opt, idx) => {
              const isSelected = selectedIndex === idx;
              const isCorrectOpt = isRevealed && idx === exercise.correctOptionIndex;
              const isWrongSelected =
                submittedResult !== null && isSelected && idx !== exercise.correctOptionIndex;

              let cls = 'option-btn';
              if (isCorrectOpt) cls += ' is-correct';
              else if (isWrongSelected) cls += ' is-wrong';
              else if (isSelected) cls += ' is-selected';

              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  disabled={submittedResult !== null}
                  onClick={() => setSelectedIndex(idx)}
                  data-testid={`exercise-option-${idx}`}
                >
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: isCorrectOpt
                        ? 'var(--accent-emerald)'
                        : isWrongSelected
                          ? 'var(--accent-rose)'
                          : 'var(--accent-cyan)',
                      flexShrink: 0,
                    }}
                  >
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span>
                    <MathText text={opt} />
                  </span>
                </button>
              );
            })}
          </div>
        ) : exercise.expectedNumeric ? (
          <div className="flex-row" style={{ alignItems: 'center' }}>
            <input
              type="text"
              inputMode="decimal"
              className="input mono"
              style={{ maxWidth: '220px' }}
              placeholder={`输入数值 (误差容限 ±${exercise.expectedNumeric.tolerancePercent}%)`}
              value={textInput}
              disabled={submittedResult !== null}
              onChange={(e) => setTextInput(e.target.value)}
              data-testid="exercise-numeric-input"
            />
            <span className="badge badge-violet">{exercise.expectedNumeric.unit}</span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <textarea
              className="input"
              rows={2}
              placeholder="在此写下你的推导关键步骤或思路（可选），然后自评提交..."
              value={textInput}
              disabled={submittedResult !== null}
              onChange={(e) => setTextInput(e.target.value)}
              data-testid="exercise-text-input"
            />
            {submittedResult === null && (
              <div className="flex-row" style={{ fontSize: '0.82rem' }}>
                <span className="text-muted">推导自评：</span>
                <label className="flex-row" style={{ cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name={`self-${exercise.id}`}
                    checked={selfAssessedCorrect}
                    onChange={() => setSelfAssessedCorrect(true)}
                  />
                  <span>思路完整</span>
                </label>
                <label className="flex-row" style={{ cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name={`self-${exercise.id}`}
                    checked={!selfAssessedCorrect}
                    onChange={() => setSelfAssessedCorrect(false)}
                  />
                  <span>仍有卡壳（加入错题本）</span>
                </label>
              </div>
            )}
          </div>
        )}

        <div className="flex-row">
          {submittedResult === null ? (
            <>
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={!canSubmit}
                data-testid="exercise-submit-btn"
              >
                提交作答
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowSolutionEarly((v) => !v)}
              >
                <HelpCircle size={14} />
                <span>{showSolutionEarly ? '收起解析' : '查看解析与关联'}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleRetry}
            >
              <RotateCcw size={14} />
              <span>重新作答</span>
            </button>
          )}
        </div>
      </form>

      {isRevealed && (
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
          }}
        >
          {submittedResult && (
            <div
              className={`flex-row ${submittedResult.isCorrect ? 'badge badge-success' : 'badge badge-error'}`}
              style={{ alignSelf: 'flex-start', padding: '0.3rem 0.7rem', fontSize: '0.82rem' }}
            >
              {submittedResult.isCorrect ? (
                <>
                  <CheckCircle2 size={15} />
                  <span>回答正确！</span>
                </>
              ) : (
                <>
                  <XCircle size={15} />
                  <span>回答有误，已自动收入错题本，建议回看推导或仿真验证</span>
                </>
              )}
            </div>
          )}

          <div
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 0.9rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              fontSize: '0.88rem',
            }}
          >
            <div>
              <strong style={{ color: 'var(--accent-emerald)' }}>标准答案：</strong>
              <MathText text={exercise.answerText} />
            </div>
            <div className="text-secondary">
              <strong style={{ color: 'var(--accent-cyan)' }}>解析：</strong>
              <MathText text={exercise.explanation} />
            </div>
          </div>
        </div>
      )}

      {(exercise.linkedKpIds.length > 0 || exercise.linkedSimulatorPreset) && (
        <div
          className="flex-row"
          style={{
            borderTop: isRevealed ? 'none' : '1px solid var(--border-subtle)',
            paddingTop: isRevealed ? 0 : '0.6rem',
          }}
        >
          {exercise.linkedKpIds.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() =>
                onJumpToKp(exercise.linkedKpIds[0], exercise.linkedFormulaIds?.[0])
              }
              data-testid="jump-to-kp-btn"
            >
              <Compass size={14} />
              <span>定位知识点与推导</span>
            </button>
          )}
          {exercise.linkedKpIds.slice(1).map((extraKpId, i) => (
            <button
              key={extraKpId}
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onJumpToKp(extraKpId, exercise.linkedFormulaIds?.[i + 1])}
            >
              <Compass size={13} />
              <span>关联考点 #{i + 2}</span>
            </button>
          ))}
          {exercise.linkedSimulatorPreset && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onOpenSimulator(exercise.linkedSimulatorPreset!)}
              data-testid="jump-to-sim-btn"
            >
              <Sliders size={14} />
              <span>打开仿真验证</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
};

export interface ExercisePanelProps {
  title: string;
  subtitle?: string;
  exercises: PracticeExercise[];
  exerciseAttempts: Record<string, ExerciseAttemptRecord>;
  mistakeBookIds: string[];
  emptyMessage?: string;
  showFilterControls?: boolean;
  showRemoveMistakeBtn?: boolean;
  onSubmitAttempt: (exercise: PracticeExercise, isCorrect: boolean, userAnswer: string) => void;
  onRemoveFromMistakes?: (exerciseId: string) => void;
  onJumpToKp: (kpId: string, formulaId?: string) => void;
  onOpenSimulator: (preset: SimulatorPreset) => void;
}

export const ExercisePanel: React.FC<ExercisePanelProps> = ({
  title,
  subtitle,
  exercises,
  exerciseAttempts,
  mistakeBookIds,
  emptyMessage = '本筛选下暂无练习题。',
  showFilterControls = true,
  showRemoveMistakeBtn = false,
  onSubmitAttempt,
  onRemoveFromMistakes,
  onJumpToKp,
  onOpenSimulator,
}) => {
  const [typeFilter, setTypeFilter] = useState<'all' | PracticeExercise['type']>('all');
  const [onlyHighYield, setOnlyHighYield] = useState<boolean>(false);

  const mistakeSet = new Set(mistakeBookIds);

  const filtered = exercises.filter((ex) => {
    if (typeFilter !== 'all' && ex.type !== typeFilter) return false;
    if (onlyHighYield && !ex.isHighYield) return false;
    return true;
  });

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
      <div className="studio-card flex-between">
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{title}</h2>
          {subtitle && (
            <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>
              {subtitle}
            </p>
          )}
        </div>

        {showFilterControls && (
          <div className="flex-row">
            <select
              aria-label="题型筛选"
              className="select"
              style={{ width: 'auto' }}
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as 'all' | PracticeExercise['type'])
              }
            >
              <option value="all">全部题型 ({exercises.length})</option>
              <option value="single-choice">选择题</option>
              <option value="calculation">计算题</option>
              <option value="derivation-check">推导检验</option>
              <option value="pitfall-trap">易错陷阱</option>
            </select>

            <button
              type="button"
              className={`tab-btn ${onlyHighYield ? 'is-active' : ''}`}
              onClick={() => setOnlyHighYield((v) => !v)}
            >
              <Flame size={14} />
              <span>仅看高频必考</span>
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="studio-card text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
          {emptyMessage}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {filtered.map((ex) => (
            <ExerciseCard
              key={ex.id}
              exercise={ex}
              attemptRecord={exerciseAttempts[ex.id]}
              isInMistakeBook={mistakeSet.has(ex.id)}
              showRemoveMistakeBtn={showRemoveMistakeBtn}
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
