import React, { useRef, useState } from 'react';
import {
  Atom,
  BookOpen,
  Download,
  FileUp,
  Flame,
  GitBranch,
  Layers,
  PenTool,
  RotateCcw,
  Sliders,
  AlertOctagon,
  Sparkles,
} from 'lucide-react';
import type { StudyMode, SubjectId, WorkspaceTab } from '../types/curriculum';
import type { StudyProgress } from '../utils/storage';
import { exportProgressJson } from '../utils/storage';

export interface HeaderNavProps {
  subject: SubjectId;
  mode: StudyMode;
  tab: WorkspaceTab;
  progress: StudyProgress;
  subjectTotalKps: number;
  subjectCompletedKps: number;
  subjectMistakeCount: number;
  onSubjectChange: (subject: SubjectId) => void;
  onModeChange: (mode: StudyMode) => void;
  onTabChange: (tab: WorkspaceTab) => void;
  onOpenAnkiModal: () => void;
  onResetProgress: () => void;
  onImportProgressJson: (raw: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  subject,
  mode,
  tab,
  progress,
  subjectTotalKps,
  subjectCompletedKps,
  subjectMistakeCount,
  onSubjectChange,
  onModeChange,
  onTabChange,
  onOpenAnkiModal,
  onResetProgress,
  onImportProgressJson,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const pct =
    subjectTotalKps > 0 ? Math.round((subjectCompletedKps / subjectTotalKps) * 100) : 0;

  const handleExportJson = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `optolab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImportProgressJson(text);
      setImportError(null);
    } catch (err) {
      setImportError(err instanceof Error ? err.message : '导入失败');
    } finally {
      e.target.value = '';
    }
  };

  const tabs: Array<{ id: WorkspaceTab; label: string; icon: React.ReactNode; badge?: number }> = [
    {
      id: 'learn',
      label: mode === 'crash' ? '冲刺速记' : '章节学习',
      icon: mode === 'crash' ? <Flame size={15} /> : <BookOpen size={15} />,
    },
    { id: 'graph', label: '知识图谱', icon: <GitBranch size={15} /> },
    { id: 'simulator', label: '物理仿真', icon: <Sliders size={15} /> },
    { id: 'practice', label: '题库练习', icon: <PenTool size={15} /> },
    {
      id: 'mistakes',
      label: '错题本',
      icon: <AlertOctagon size={15} />,
      badge: subjectMistakeCount > 0 ? subjectMistakeCount : undefined,
    },
  ];

  return (
    <header className="app-header">
      <div className="header-top">
        <div className="brand-block">
          <div className="brand-logo" aria-hidden="true">
            <Sparkles size={18} />
          </div>
          <div>
            <div className="brand-title">OptoLab Studio</div>
            <div className="brand-subtitle">
              激光原理 &amp; 光学薄膜 交互式复习与物理仿真平台
            </div>
          </div>
        </div>

        <div className="header-controls">
          {/* Subject Switcher */}
          <div className="segmented-group" role="group" aria-label="学科切换">
            <button
              type="button"
              className={`segmented-btn ${subject === 'laser' ? 'is-active' : ''}`}
              onClick={() => onSubjectChange('laser')}
              data-testid="subject-btn-laser"
            >
              <Atom size={15} />
              <span>激光原理</span>
            </button>
            <button
              type="button"
              className={`segmented-btn ${subject === 'thinfilm' ? 'is-active' : ''}`}
              onClick={() => onSubjectChange('thinfilm')}
              data-testid="subject-btn-thinfilm"
            >
              <Layers size={15} />
              <span>光学薄膜</span>
            </button>
          </div>

          {/* Study Mode Switcher */}
          <div className="segmented-group" role="group" aria-label="复习模式切换">
            <button
              type="button"
              className={`segmented-btn ${mode === 'comprehensive' ? 'is-active' : ''}`}
              onClick={() => onModeChange('comprehensive')}
              data-testid="mode-btn-comprehensive"
            >
              <BookOpen size={15} />
              <span>全面复习</span>
            </button>
            <button
              type="button"
              className={`segmented-btn is-crash ${mode === 'crash' ? 'is-active' : ''}`}
              onClick={() => onModeChange('crash')}
              data-testid="mode-btn-crash"
            >
              <Flame size={15} />
              <span>期末冲刺</span>
            </button>
          </div>

          {/* Utilities */}
          <div className="flex-row">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onOpenAnkiModal}
              data-testid="open-anki-modal-btn"
            >
              <Download size={14} />
              <span>导出 Anki</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleExportJson}
              title="导出学习进度 JSON"
              data-testid="export-progress-btn"
            >
              <Download size={14} />
              <span>进度导出</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => fileInputRef.current?.click()}
              title="导入学习进度 JSON"
              data-testid="import-progress-btn"
            >
              <FileUp size={14} />
              <span>导入</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleFileImport}
            />
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={onResetProgress}
              title="重置学习进度"
              data-testid="reset-progress-btn"
            >
              <RotateCcw size={14} />
              <span>重置</span>
            </button>
          </div>
        </div>
      </div>

      {importError && (
        <div className="badge badge-error" style={{ alignSelf: 'flex-end' }}>
          {importError}
        </div>
      )}

      <div className="header-nav">
        <nav className="tab-bar" aria-label="工作区标签页">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`tab-btn ${tab === item.id ? 'is-active' : ''}`}
              onClick={() => onTabChange(item.id)}
              data-testid={`tab-btn-${item.id}`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="badge badge-error" style={{ padding: '0.05rem 0.4rem' }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="flex-row" style={{ minWidth: '220px' }}>
          <span className="text-muted" style={{ fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
            学科掌握 {subjectCompletedKps}/{subjectTotalKps} ({pct}%)
          </span>
          <div className="progress-track" style={{ width: '110px' }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </header>
  );
};
