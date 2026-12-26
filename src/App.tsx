import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  PracticeExercise,
  SimulatorPreset,
  StudyMode,
  SubjectId,
  WorkspaceTab,
} from './types/curriculum';
import {
  ALL_EXERCISES,
  ALL_KNOWLEDGE_POINTS,
  findKnowledgePointById,
  getChaptersBySubject,
  getExercisesBySubject,
  getKnowledgePointsBySubject,
} from './data/index';
import {
  loadProgress,
  resetProgress,
  saveProgress,
  importProgressJson,
  type StudyLocation,
  type StudyProgress,
} from './utils/storage';
import { HeaderNav } from './components/HeaderNav';
import { ChapterSidebar } from './components/ChapterSidebar';
import { KnowledgePointView } from './components/KnowledgePointView';
import { CrashSprintView } from './components/CrashSprintView';
import { KnowledgeGraph } from './components/KnowledgeGraph';
import { ExercisePanel } from './components/ExercisePanel';
import { MistakeBank } from './components/MistakeBank';
import { AnkiExportModal } from './components/AnkiExportModal';
import { SimulatorHub } from './components/simulators/SimulatorHub';

const VALID_SUBJECTS = new Set<SubjectId>(['laser', 'thinfilm']);
const VALID_MODES = new Set<StudyMode>(['comprehensive', 'crash']);
const VALID_TABS = new Set<WorkspaceTab>(['learn', 'graph', 'practice', 'mistakes', 'simulator']);

function parseHashLocation(hash: string): Partial<StudyLocation> | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return null;
  const parts = cleaned.split('/').filter(Boolean);
  if (parts.length < 4) return null;

  const [subjectRaw, chapterIdRaw, modeRaw, tabRaw] = parts;
  if (!VALID_SUBJECTS.has(subjectRaw as SubjectId)) return null;
  if (!VALID_MODES.has(modeRaw as StudyMode)) return null;
  if (!VALID_TABS.has(tabRaw as WorkspaceTab)) return null;

  const subject = subjectRaw as SubjectId;
  const chapters = getChaptersBySubject(subject);
  const matchedChapter = chapters.find((c) => c.id === chapterIdRaw);
  if (!matchedChapter) return null;

  return {
    subject,
    chapterId: matchedChapter.id,
    mode: modeRaw as StudyMode,
    tab: tabRaw as WorkspaceTab,
  };
}

function formatLocationHash(loc: StudyLocation): string {
  return `#/${loc.subject}/${loc.chapterId}/${loc.mode}/${loc.tab}`;
}

function sanitizeLocation(loc: StudyLocation): StudyLocation {
  const subject: SubjectId = VALID_SUBJECTS.has(loc.subject) ? loc.subject : 'laser';
  const chapters = getChaptersBySubject(subject);
  const chapterExists = chapters.some((c) => c.id === loc.chapterId);
  const chapterId = chapterExists ? loc.chapterId : (chapters[0]?.id ?? 'laser-ch1');
  const mode: StudyMode = VALID_MODES.has(loc.mode) ? loc.mode : 'comprehensive';
  const tab: WorkspaceTab = VALID_TABS.has(loc.tab) ? loc.tab : 'learn';
  return {
    subject,
    chapterId,
    mode,
    tab,
    activeKpId: loc.activeKpId ?? null,
  };
}

function buildInitialProgress(): StudyProgress {
  const saved = loadProgress();
  const hashLoc =
    typeof window !== 'undefined' ? parseHashLocation(window.location.hash) : null;

  const mergedLocation = sanitizeLocation({
    ...saved.lastLocation,
    ...(hashLoc ?? {}),
    activeKpId: hashLoc && hashLoc.chapterId !== saved.lastLocation.chapterId
      ? null
      : saved.lastLocation.activeKpId,
  });

  return {
    ...saved,
    lastLocation: mergedLocation,
  };
}

export const App: React.FC = () => {
  const [progress, setProgress] = useState<StudyProgress>(() => buildInitialProgress());
  const [expandedFormulaId, setExpandedFormulaId] = useState<string | null>(null);
  const [jumpNonce, setJumpNonce] = useState<number>(0);
  const [activeSimulatorPreset, setActiveSimulatorPreset] = useState<SimulatorPreset | null>(null);
  const [isAnkiModalOpen, setIsAnkiModalOpen] = useState<boolean>(false);

  const { subject, chapterId, mode, tab, activeKpId } = progress.lastLocation;

  const updateProgress = useCallback((updater: (prev: StudyProgress) => StudyProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const sanitized: StudyProgress = {
        ...next,
        lastLocation: sanitizeLocation(next.lastLocation),
      };
      saveProgress(sanitized);
      return sanitized;
    });
  }, []);

  // Sync URL hash cleanly on every location change without adding noisy history entries
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetHash = formatLocationHash(progress.lastLocation);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [progress.lastLocation]);

  // Support external hash changes (e.g., user edits URL hash directly)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHashChange = () => {
      const parsed = parseHashLocation(window.location.hash);
      if (!parsed) return;
      updateProgress((prev) => ({
        ...prev,
        lastLocation: {
          ...prev.lastLocation,
          ...parsed,
          activeKpId:
            parsed.chapterId && parsed.chapterId !== prev.lastLocation.chapterId
              ? null
              : prev.lastLocation.activeKpId,
        },
      }));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [updateProgress]);

  const subjectChapters = useMemo(() => getChaptersBySubject(subject), [subject]);
  const subjectKps = useMemo(() => getKnowledgePointsBySubject(subject), [subject]);
  const subjectExercises = useMemo(() => getExercisesBySubject(subject), [subject]);

  const activeChapter = useMemo(
    () => subjectChapters.find((c) => c.id === chapterId) ?? subjectChapters[0],
    [subjectChapters, chapterId],
  );

  const chapterKps = useMemo(
    () => subjectKps.filter((kp) => kp.chapterId === chapterId),
    [subjectKps, chapterId],
  );

  const chapterExercises = useMemo(
    () => subjectExercises.filter((ex) => ex.chapterId === chapterId),
    [subjectExercises, chapterId],
  );

  const allKpsMap = useMemo(
    () => new Map(ALL_KNOWLEDGE_POINTS.map((kp) => [kp.id, kp])),
    [],
  );

  const allExercisesMap = useMemo(
    () => new Map(ALL_EXERCISES.map((ex) => [ex.id, ex])),
    [],
  );

  const subjectCompletedCount = useMemo(() => {
    const completedSet = new Set(progress.completedKpIds);
    return subjectKps.filter((kp) => completedSet.has(kp.id)).length;
  }, [subjectKps, progress.completedKpIds]);

  const subjectMistakeCount = useMemo(() => {
    const mistakeSet = new Set(progress.mistakeBookIds);
    return subjectExercises.filter((ex) => mistakeSet.has(ex.id)).length;
  }, [subjectExercises, progress.mistakeBookIds]);

  const handleSubjectChange = (nextSubject: SubjectId) => {
    if (nextSubject === subject) return;
    const nextChapters = getChaptersBySubject(nextSubject);
    const nextChapterId = nextChapters[0]?.id ?? '';
    setExpandedFormulaId(null);
    setActiveSimulatorPreset(null);
    updateProgress((prev) => ({
      ...prev,
      lastLocation: {
        ...prev.lastLocation,
        subject: nextSubject,
        chapterId: nextChapterId,
        activeKpId: null,
      },
    }));
  };

  const handleModeChange = (nextMode: StudyMode) => {
    updateProgress((prev) => ({
      ...prev,
      lastLocation: {
        ...prev.lastLocation,
        mode: nextMode,
      },
    }));
  };

  const handleTabChange = (nextTab: WorkspaceTab) => {
    updateProgress((prev) => ({
      ...prev,
      lastLocation: {
        ...prev.lastLocation,
        tab: nextTab,
      },
    }));
  };

  const handleSelectChapter = (nextChapterId: string) => {
    setExpandedFormulaId(null);
    updateProgress((prev) => ({
      ...prev,
      lastLocation: {
        ...prev.lastLocation,
        chapterId: nextChapterId,
        activeKpId: null,
        tab: prev.lastLocation.tab === 'graph' || prev.lastLocation.tab === 'simulator'
          ? 'learn'
          : prev.lastLocation.tab,
      },
    }));
  };

  const jumpToKnowledgePoint = useCallback(
    (kpId: string, formulaId?: string) => {
      const targetKp = findKnowledgePointById(kpId);
      if (!targetKp) return;

      setExpandedFormulaId(formulaId ?? null);
      setJumpNonce((n) => n + 1);

      updateProgress((prev) => {
        const currentMode = prev.lastLocation.mode;
        const nextMode: StudyMode =
          currentMode === 'crash' && !targetKp.isCrashHighYield
            ? 'comprehensive'
            : currentMode;

        return {
          ...prev,
          lastLocation: {
            subject: targetKp.subject,
            chapterId: targetKp.chapterId,
            mode: nextMode,
            tab: 'learn',
            activeKpId: targetKp.id,
          },
        };
      });
    },
    [updateProgress],
  );

  const openSimulatorWithPreset = useCallback(
    (preset: SimulatorPreset) => {
      setActiveSimulatorPreset(preset);
      updateProgress((prev) => {
        const requiredSubject: SubjectId =
          preset.simulatorId === 'thin-film-spectrum' ? 'thinfilm' : 'laser';
        const keepSubject = prev.lastLocation.subject === requiredSubject;
        const nextSubject = keepSubject ? prev.lastLocation.subject : requiredSubject;
        const nextChapterId = keepSubject
          ? prev.lastLocation.chapterId
          : (getChaptersBySubject(nextSubject)[0]?.id ?? prev.lastLocation.chapterId);

        return {
          ...prev,
          lastLocation: {
            ...prev.lastLocation,
            subject: nextSubject,
            chapterId: nextChapterId,
            tab: 'simulator',
          },
        };
      });
    },
    [updateProgress],
  );

  const handleToggleKpComplete = (kpId: string) => {
    updateProgress((prev) => {
      const exists = prev.completedKpIds.includes(kpId);
      const completedKpIds = exists
        ? prev.completedKpIds.filter((id) => id !== kpId)
        : [...prev.completedKpIds, kpId];
      return {
        ...prev,
        completedKpIds,
      };
    });
  };

  const handleSubmitAttempt = (
    exercise: PracticeExercise,
    isCorrect: boolean,
    userAnswer: string,
  ) => {
    updateProgress((prev) => {
      const existing = prev.exerciseAttempts[exercise.id];
      const nextAttempts = {
        ...prev.exerciseAttempts,
        [exercise.id]: {
          exerciseId: exercise.id,
          attempts: (existing?.attempts ?? 0) + 1,
          correctCount: (existing?.correctCount ?? 0) + (isCorrect ? 1 : 0),
          lastAttemptCorrect: isCorrect,
          lastUserAnswer: userAnswer,
          lastAttemptAt: new Date().toISOString(),
        },
      };

      const nextMistakes = isCorrect
        ? prev.mistakeBookIds
        : Array.from(new Set([...prev.mistakeBookIds, exercise.id]));

      return {
        ...prev,
        exerciseAttempts: nextAttempts,
        mistakeBookIds: nextMistakes,
      };
    });
  };

  const handleRemoveFromMistakes = (exerciseId: string) => {
    updateProgress((prev) => ({
      ...prev,
      mistakeBookIds: prev.mistakeBookIds.filter((id) => id !== exerciseId),
    }));
  };

  const handleClearSubjectMistakes = () => {
    const subjectExIds = new Set(subjectExercises.map((e) => e.id));
    updateProgress((prev) => ({
      ...prev,
      mistakeBookIds: prev.mistakeBookIds.filter((id) => !subjectExIds.has(id)),
    }));
  };

  const handleResetProgress = () => {
    const fresh = resetProgress();
    setExpandedFormulaId(null);
    setActiveSimulatorPreset(null);
    setProgress(fresh);
  };

  const handleImportProgressJson = (raw: string) => {
    const imported = importProgressJson(raw);
    const sanitized: StudyProgress = {
      ...imported,
      lastLocation: sanitizeLocation(imported.lastLocation),
    };
    saveProgress(sanitized);
    setExpandedFormulaId(null);
    setProgress(sanitized);
  };

  return (
    <div className="app-shell">
      <HeaderNav
        subject={subject}
        mode={mode}
        tab={tab}
        progress={progress}
        subjectTotalKps={subjectKps.length}
        subjectCompletedKps={subjectCompletedCount}
        subjectMistakeCount={subjectMistakeCount}
        onSubjectChange={handleSubjectChange}
        onModeChange={handleModeChange}
        onTabChange={handleTabChange}
        onOpenAnkiModal={() => setIsAnkiModalOpen(true)}
        onResetProgress={handleResetProgress}
        onImportProgressJson={handleImportProgressJson}
      />

      <div className="app-body">
        <ChapterSidebar
          chapters={subjectChapters}
          knowledgePoints={subjectKps}
          activeChapterId={chapterId}
          activeKpId={activeKpId}
          mode={mode}
          completedKpIds={progress.completedKpIds}
          onSelectChapter={handleSelectChapter}
          onSelectKp={(kpId) => jumpToKnowledgePoint(kpId)}
        />

        <main className="workspace-main">
          <div className="content-container">
            {tab === 'learn' && mode === 'comprehensive' && (
              <KnowledgePointView
                chapter={activeChapter}
                knowledgePoints={chapterKps}
                allKnowledgePointsMap={allKpsMap}
                exercisesMap={allExercisesMap}
                activeKpId={activeKpId}
                expandedFormulaId={expandedFormulaId}
                jumpNonce={jumpNonce}
                completedKpIds={progress.completedKpIds}
                exerciseAttempts={progress.exerciseAttempts}
                mistakeBookIds={progress.mistakeBookIds}
                onToggleComplete={handleToggleKpComplete}
                onSelectKp={(kpId) => jumpToKnowledgePoint(kpId)}
                onSubmitAttempt={handleSubmitAttempt}
                onJumpToKp={jumpToKnowledgePoint}
                onOpenSimulator={openSimulatorWithPreset}
              />
            )}

            {tab === 'learn' && mode === 'crash' && (
              <CrashSprintView
                subject={subject}
                chapters={subjectChapters}
                activeChapterId={chapterId}
                knowledgePoints={subjectKps}
                exercises={subjectExercises}
                activeKpId={activeKpId}
                expandedFormulaId={expandedFormulaId}
                jumpNonce={jumpNonce}
                completedKpIds={progress.completedKpIds}
                exerciseAttempts={progress.exerciseAttempts}
                mistakeBookIds={progress.mistakeBookIds}
                onToggleComplete={handleToggleKpComplete}
                onSubmitAttempt={handleSubmitAttempt}
                onJumpToKp={jumpToKnowledgePoint}
                onOpenSimulator={openSimulatorWithPreset}
              />
            )}

            {tab === 'graph' && (
              <KnowledgeGraph
                subject={subject}
                chapters={subjectChapters}
                knowledgePoints={subjectKps}
                completedKpIds={progress.completedKpIds}
                mistakeBookIds={progress.mistakeBookIds}
                activeKpId={activeKpId}
                onSelectKp={(kpId) => jumpToKnowledgePoint(kpId)}
              />
            )}

            {tab === 'simulator' && (
              <SimulatorHub
                subject={subject}
                activePreset={activeSimulatorPreset}
                onSelectPreset={(preset) => setActiveSimulatorPreset(preset)}
              />
            )}

            {tab === 'practice' && (
              <ExercisePanel
                title={`${activeChapter?.code ?? ''} ${activeChapter?.title ?? ''} · 章节题库练习`}
                subtitle="支持选择题、数值计算题与推导检验，提交后可一键溯源知识点或打开仿真验证"
                exercises={chapterExercises}
                exerciseAttempts={progress.exerciseAttempts}
                mistakeBookIds={progress.mistakeBookIds}
                onSubmitAttempt={handleSubmitAttempt}
                onJumpToKp={jumpToKnowledgePoint}
                onOpenSimulator={openSimulatorWithPreset}
              />
            )}

            {tab === 'mistakes' && (
              <MistakeBank
                subject={subject}
                chapters={subjectChapters}
                allExercises={ALL_EXERCISES}
                mistakeBookIds={progress.mistakeBookIds}
                exerciseAttempts={progress.exerciseAttempts}
                onSubmitAttempt={handleSubmitAttempt}
                onRemoveFromMistakes={handleRemoveFromMistakes}
                onClearSubjectMistakes={handleClearSubjectMistakes}
                onJumpToKp={jumpToKnowledgePoint}
                onOpenSimulator={openSimulatorWithPreset}
              />
            )}
          </div>
        </main>
      </div>

      <AnkiExportModal
        isOpen={isAnkiModalOpen}
        subject={subject}
        chapterId={chapterId}
        chapters={subjectChapters}
        allKnowledgePoints={ALL_KNOWLEDGE_POINTS}
        defaultScope={mode === 'crash' ? 'crash' : 'subject'}
        onClose={() => setIsAnkiModalOpen(false)}
      />
    </div>
  );
};

export default App;
