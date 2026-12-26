import React from 'react';
import { CheckCircle2, Flame, BookOpen } from 'lucide-react';
import type { ChapterMeta, KnowledgePoint, StudyMode } from '../types/curriculum';

export interface ChapterSidebarProps {
  chapters: ChapterMeta[];
  knowledgePoints: KnowledgePoint[];
  activeChapterId: string;
  activeKpId: string | null;
  mode: StudyMode;
  completedKpIds: string[];
  onSelectChapter: (chapterId: string) => void;
  onSelectKp: (kpId: string) => void;
}

export const ChapterSidebar: React.FC<ChapterSidebarProps> = ({
  chapters,
  knowledgePoints,
  activeChapterId,
  activeKpId,
  mode,
  completedKpIds,
  onSelectChapter,
  onSelectKp,
}) => {
  const completedSet = new Set(completedKpIds);

  const chapterStats = chapters.map((ch) => {
    const chKps = knowledgePoints.filter((kp) => kp.chapterId === ch.id);
    const highYieldKps = chKps.filter((kp) => kp.isCrashHighYield);
    const relevantKps = mode === 'crash' ? highYieldKps : chKps;
    const completedCount = relevantKps.filter((kp) => completedSet.has(kp.id)).length;
    return {
      chapter: ch,
      totalCount: chKps.length,
      highYieldCount: highYieldKps.length,
      relevantCount: relevantKps.length,
      completedCount,
      kps: relevantKps.sort((a, b) =>
        mode === 'crash' ? b.crashWeight - a.crashWeight : a.order - b.order,
      ),
    };
  });

  const visibleChapters =
    mode === 'crash'
      ? chapterStats.filter((item) => item.highYieldCount > 0 || item.chapter.id === activeChapterId)
      : chapterStats;

  return (
    <aside className="chapter-sidebar" aria-label="章节导航">
      <div className="sidebar-section-title flex-between">
        <span>{mode === 'crash' ? '高频冲刺章节' : '课程章节目录'}</span>
        {mode === 'crash' && (
          <span className="badge badge-crash" style={{ fontSize: '0.68rem' }}>
            <Flame size={11} /> 冲刺筛选
          </span>
        )}
      </div>

      {visibleChapters.map(({ chapter, totalCount, highYieldCount, relevantCount, completedCount, kps }) => {
        const isActive = chapter.id === activeChapterId;
        const isAllDone = relevantCount > 0 && completedCount === relevantCount;

        return (
          <div key={chapter.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <button
              type="button"
              className={`chapter-item ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectChapter(chapter.id)}
              data-testid={`chapter-item-${chapter.id}`}
            >
              <div className="flex-between" style={{ width: '100%' }}>
                <span className="badge badge-info" style={{ fontSize: '0.7rem' }}>
                  {chapter.code}
                </span>
                {mode === 'crash' ? (
                  <span className="badge badge-crash" style={{ fontSize: '0.7rem' }}>
                    <Flame size={11} /> 高频 {highYieldCount}/{totalCount}
                  </span>
                ) : (
                  <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                    {isAllDone ? (
                      <span style={{ color: 'var(--accent-emerald)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                        <CheckCircle2 size={12} /> {completedCount}/{relevantCount}
                      </span>
                    ) : (
                      `${completedCount}/${relevantCount}`
                    )}
                  </span>
                )}
              </div>

              <div className="chapter-item-title">{chapter.title}</div>
              <div className="chapter-item-meta">
                <span>{chapter.subtitle}</span>
              </div>
            </button>

            {isActive && kps.length > 0 && (
              <div
                style={{
                  marginLeft: '0.5rem',
                  paddingLeft: '0.55rem',
                  borderLeft: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                  marginBottom: '0.25rem',
                }}
              >
                {kps.map((kp) => {
                  const kpActive = kp.id === activeKpId;
                  const kpDone = completedSet.has(kp.id);
                  return (
                    <button
                      key={kp.id}
                      type="button"
                      onClick={() => onSelectKp(kp.id)}
                      style={{
                        textAlign: 'left',
                        border: 'none',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.3rem 0.45rem',
                        fontSize: '0.77rem',
                        background: kpActive ? 'var(--accent-cyan-soft)' : 'transparent',
                        color: kpActive
                          ? 'var(--accent-cyan)'
                          : kpDone
                            ? 'var(--accent-emerald)'
                            : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.3rem',
                      }}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {kpDone ? '✓ ' : ''}
                        {kp.title}
                      </span>
                      {kp.isCrashHighYield && (
                        <span style={{ color: 'var(--accent-amber)', fontSize: '0.68rem', flexShrink: 0 }}>
                          ★{kp.crashWeight}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <div
        className="studio-card"
        style={{ marginTop: 'auto', padding: '0.75rem', fontSize: '0.76rem', color: 'var(--text-muted)' }}
      >
        <div className="flex-row" style={{ color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.25rem' }}>
          <BookOpen size={13} />
          <span>考纲重点提示</span>
        </div>
        {chapters.find((c) => c.id === activeChapterId)?.examFocusNote ?? '按章节逐步攻克推导与仿真验证。'}
      </div>
    </aside>
  );
};
