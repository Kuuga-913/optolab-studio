import React, { useEffect, useMemo, useState } from 'react';
import { Download, FileSpreadsheet, FileText, X } from 'lucide-react';
import type { ChapterMeta, KnowledgePoint, SubjectId } from '../types/curriculum';
import {
  buildAnkiExportString,
  convertLatexToAnkiMathJax,
  selectAnkiKnowledgePoints,
  triggerAnkiDownload,
  type AnkiExportScope,
} from '../utils/ankiExport';

export interface AnkiExportModalProps {
  isOpen: boolean;
  subject: SubjectId;
  chapterId: string;
  chapters: ChapterMeta[];
  allKnowledgePoints: KnowledgePoint[];
  defaultScope?: AnkiExportScope;
  onClose: () => void;
}

export const AnkiExportModal: React.FC<AnkiExportModalProps> = ({
  isOpen,
  subject,
  chapterId,
  chapters,
  allKnowledgePoints,
  defaultScope = 'subject',
  onClose,
}) => {
  const [scope, setScope] = useState<AnkiExportScope>(defaultScope);

  useEffect(() => {
    if (isOpen) {
      setScope(defaultScope);
    }
  }, [isOpen, defaultScope]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const selectedKps = useMemo(
    () => selectAnkiKnowledgePoints(allKnowledgePoints, scope, subject, chapterId),
    [allKnowledgePoints, scope, subject, chapterId],
  );

  if (!isOpen) return null;

  const activeChapter = chapters.find((c) => c.id === chapterId);
  const subjectLabel = subject === 'laser' ? '激光原理' : '光学薄膜';
  const filePrefix =
    scope === 'chapter'
      ? `optolab-${subject}-${chapterId}`
      : scope === 'crash'
        ? `optolab-${subject}-crash`
        : `optolab-${subject}-all`;

  const handleDownload = (format: 'tsv' | 'csv') => {
    const content = buildAnkiExportString(selectedKps, format);
    triggerAnkiDownload(`${filePrefix}.${format}`, content);
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      data-testid="anki-export-modal"
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="anki-modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="anki-modal-title" style={{ fontSize: '1.1rem', fontWeight: 700 }}>
              导出 Anki 记忆卡片 ({subjectLabel})
            </h2>
            <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>
              已自动转换公式定界符为 Anki 原生 MathJax 格式 (<span className="mono">{'\\(...\\)'}</span> /{' '}
              <span className="mono">{'\\[...\\]'}</span>)，附带 UTF-8 BOM 防乱码。
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClose}
            aria-label="关闭弹窗"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.86rem' }}>
            <span style={{ fontWeight: 600 }}>选择导出范围</span>
            <select
              className="select"
              value={scope}
              onChange={(e) => setScope(e.target.value as AnkiExportScope)}
              data-testid="anki-scope-select"
            >
              <option value="chapter">
                当前章节 ({activeChapter ? `${activeChapter.code} ${activeChapter.title}` : chapterId})
              </option>
              <option value="subject">当前学科全部章节 ({subjectLabel})</option>
              <option value="crash">当前学科期末冲刺高频考点 ({subjectLabel})</option>
            </select>
          </label>

          <div
            className="studio-card flex-between"
            style={{ padding: '0.7rem 0.9rem', background: 'var(--bg-elevated)' }}
          >
            <span style={{ fontSize: '0.85rem' }}>预计生成卡片数</span>
            <span
              className="badge badge-info mono"
              style={{ fontSize: '0.88rem' }}
              data-testid="anki-preview-count"
            >
              {selectedKps.length} 张卡片
            </span>
          </div>

          {selectedKps.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                预览前 {Math.min(2, selectedKps.length)} 张卡片（已转换 MathJax 定界符）：
              </div>
              {selectedKps.slice(0, 2).map((kp) => (
                <div
                  key={kp.id}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.6rem 0.75rem',
                    fontSize: '0.78rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--accent-cyan)' }}>正面：</strong>
                    <span className="text-secondary">
                      {convertLatexToAnkiMathJax(kp.ankiCard.front)}
                    </span>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--accent-emerald)' }}>背面：</strong>
                    <span className="text-muted">
                      {convertLatexToAnkiMathJax(kp.ankiCard.back).slice(0, 140)}
                      {kp.ankiCard.back.length > 140 ? '…' : ''}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-muted" style={{ fontSize: '0.76rem' }}>
            导入提示：在 Anki 中选择「文件 → 导入」，分隔符选制表符 (TSV) 或逗号 (CSV)，勾选「允许在字段中使用 HTML」，第 1 列映射 Front、第 2 列 Back、第 3 列 Tags。
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            取消
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={selectedKps.length === 0}
            onClick={() => handleDownload('csv')}
            data-testid="anki-download-csv-btn"
          >
            <FileSpreadsheet size={15} />
            <span>下载 .csv</span>
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={selectedKps.length === 0}
            onClick={() => handleDownload('tsv')}
            data-testid="anki-download-tsv-btn"
          >
            <FileText size={15} />
            <Download size={14} />
            <span>下载 .tsv (推荐)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
