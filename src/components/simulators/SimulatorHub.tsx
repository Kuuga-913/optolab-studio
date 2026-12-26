import React, { useEffect, useRef, useState } from 'react';
import type { SimulatorId, SimulatorPreset, SubjectId } from '../../types/curriculum';
import { ThinFilmSimulator } from './ThinFilmSimulator';
import { ResonatorSimulator } from './ResonatorSimulator';
import { GaussianGainSimulator } from './GaussianGainSimulator';

export interface SimulatorHubProps {
  subject: SubjectId;
  activePreset: SimulatorPreset | null;
  onSelectPreset?: (preset: SimulatorPreset) => void;
}

const SIMULATOR_TABS: { id: SimulatorId; label: string; subjectHint: SubjectId; badge: string }[] = [
  {
    id: 'thin-film-spectrum',
    label: '光学薄膜光谱与导纳',
    subjectHint: 'thinfilm',
    badge: 'TMM / 导纳轨迹',
  },
  {
    id: 'resonator-stability',
    label: '谐振腔稳区与 ABCD',
    subjectHint: 'laser',
    badge: 'g₁g₂ / 本征模',
  },
  {
    id: 'gaussian-beam',
    label: '高斯光束与扩束变换',
    subjectHint: 'laser',
    badge: 'q 参数 / 望远镜',
  },
  {
    id: 'laser-gain-mode',
    label: '增益饱和与烧孔选模',
    subjectHint: 'laser',
    badge: '洛伦兹 / 高斯 / 纵模',
  },
];

export const SimulatorHub: React.FC<SimulatorHubProps> = ({
  subject,
  activePreset,
  onSelectPreset,
}) => {
  const [activeSimulator, setActiveSimulator] = useState<SimulatorId>(() => {
    if (activePreset) return activePreset.simulatorId;
    return subject === 'thinfilm' ? 'thin-film-spectrum' : 'resonator-stability';
  });

  const prevSubjectRef = useRef<SubjectId>(subject);

  useEffect(() => {
    if (activePreset) {
      setActiveSimulator(activePreset.simulatorId);
    }
  }, [activePreset]);

  useEffect(() => {
    if (prevSubjectRef.current !== subject) {
      prevSubjectRef.current = subject;
      if (!activePreset) {
        setActiveSimulator(subject === 'thinfilm' ? 'thin-film-spectrum' : 'resonator-stability');
      } else if (subject === 'thinfilm' && activePreset.simulatorId !== 'thin-film-spectrum') {
        setActiveSimulator('thin-film-spectrum');
      } else if (subject === 'laser' && activePreset.simulatorId === 'thin-film-spectrum') {
        setActiveSimulator('resonator-stability');
      }
    }
  }, [subject, activePreset]);

  return (
    <section style={styles.hubContainer} aria-label="物理仿真实验室">
      <div className="sim-canvas-wrap" style={styles.hubTopBar}>
        <div style={styles.tabList} role="tablist" aria-label="仿真器切换">
          {SIMULATOR_TABS.map((tab) => {
            const isActive = activeSimulator === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSimulator(tab.id)}
                style={isActive ? styles.tabBtnActive : styles.tabBtn}
              >
                <span>{tab.label}</span>
                <span style={isActive ? styles.tabBadgeActive : styles.tabBadge}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
        {activePreset && (
          <div className="badge badge-info">
            当前载入预设：<strong>{activePreset.label}</strong>
          </div>
        )}
      </div>

      {/* Mount ONLY the active simulator so data-testid="sim-preset-select" is unique in the DOM */}
      <div>
        {activeSimulator === 'thin-film-spectrum' && (
          <ThinFilmSimulator
            activePreset={activePreset}
            onSelectPreset={onSelectPreset}
          />
        )}
        {activeSimulator === 'resonator-stability' && (
          <ResonatorSimulator
            activePreset={activePreset}
            onSelectPreset={onSelectPreset}
          />
        )}
        {(activeSimulator === 'gaussian-beam' || activeSimulator === 'laser-gain-mode') && (
          <GaussianGainSimulator
            subMode={activeSimulator}
            onSubModeChange={(mode) => setActiveSimulator(mode)}
            activePreset={activePreset}
            onSelectPreset={onSelectPreset}
          />
        )}
      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  hubContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  hubTopBar: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    padding: '10px 12px',
  },
  tabList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  tabBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '7px 12px',
    borderRadius: 8,
    border: '1px solid var(--border-subtle)',
    background: 'var(--bg-elevated)',
    color: 'var(--text-secondary)',
    fontSize: '0.86rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  tabBtnActive: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '7px 12px',
    borderRadius: 8,
    border: '1px solid var(--accent-cyan)',
    background: 'var(--accent-cyan-soft)',
    color: 'var(--accent-cyan)',
    fontSize: '0.86rem',
    fontWeight: 700,
    cursor: 'pointer',
  },
  tabBadge: {
    fontSize: '0.72rem',
    padding: '1px 6px',
    borderRadius: 999,
    background: 'var(--bg-surface)',
    color: 'var(--text-muted)',
    fontWeight: 600,
  },
  tabBadgeActive: {
    fontSize: '0.72rem',
    padding: '1px 6px',
    borderRadius: 999,
    background: 'rgba(56, 189, 248, 0.22)',
    color: '#e0f2fe',
    fontWeight: 600,
  },
};

export default SimulatorHub;
