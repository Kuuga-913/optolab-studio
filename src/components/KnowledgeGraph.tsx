import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GitBranch, ZoomIn, ZoomOut, RotateCcw, Maximize2, Sparkles, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { ChapterMeta, KnowledgePoint, SubjectId } from '../types/curriculum';

export interface KnowledgeGraphProps {
  subject: SubjectId;
  chapters: ChapterMeta[];
  knowledgePoints: KnowledgePoint[];
  completedKpIds: string[];
  mistakeBookIds: string[];
  activeKpId: string | null;
  initialChapterFilter?: string | 'all';
  onSelectKp: (kpId: string) => void;
}

interface PositionedNode {
  kp: KnowledgePoint;
  level: number;
  row: number;
  x: number;
  y: number;
}

const NODE_W = 208;
const NODE_H = 68;
const COL_GAP = 64;
const ROW_GAP = 24;
const PAD_X = 36;
const PAD_Y = 36;
const MIN_ZOOM = 0.35;
const MAX_ZOOM = 2.5;
const DRAG_THRESHOLD = 4;

interface ViewState {
  zoom: number;
  x: number;
  y: number;
}

const clampZoom = (z: number) => Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(z.toFixed(4))));

export const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({
  subject,
  chapters,
  knowledgePoints,
  completedKpIds,
  mistakeBookIds,
  activeKpId,
  initialChapterFilter = 'all',
  onSelectKp,
}) => {
  const [chapterFilter, setChapterFilter] = useState<string>(initialChapterFilter);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [view, setView] = useState<ViewState>({ zoom: 1, x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragCleanupRef = useRef<(() => void) | null>(null);
  const hasDraggedRef = useRef<boolean>(false);
  const suppressNextClickRef = useRef<boolean>(false);
  const suppressTimerRef = useRef<number | null>(null);

  const effectiveFilter = useMemo(() => {
    if (chapterFilter === 'all') return 'all';
    return chapters.some((c) => c.id === chapterFilter) ? chapterFilter : 'all';
  }, [chapterFilter, chapters]);

  const chapterIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    chapters.forEach((c, idx) => map.set(c.id, idx));
    return map;
  }, [chapters]);

  const chapterCodeMap = useMemo(() => {
    const map = new Map<string, string>();
    chapters.forEach((c) => map.set(c.id, c.code));
    return map;
  }, [chapters]);

  const completedSet = useMemo(() => new Set(completedKpIds), [completedKpIds]);
  const mistakeSet = useMemo(() => new Set(mistakeBookIds), [mistakeBookIds]);

  const visibleKps = useMemo(() => {
    const list =
      effectiveFilter === 'all'
        ? knowledgePoints
        : knowledgePoints.filter((kp) => kp.chapterId === effectiveFilter);
    return [...list].sort((a, b) => {
      const ca = chapterIndexMap.get(a.chapterId) ?? 0;
      const cb = chapterIndexMap.get(b.chapterId) ?? 0;
      if (ca !== cb) return ca - cb;
      return a.order - b.order;
    });
  }, [effectiveFilter, knowledgePoints, chapterIndexMap]);

  const layout = useMemo(() => {
    const idSet = new Set(visibleKps.map((k) => k.id));
    const depth = new Map<string, number>();
    visibleKps.forEach((k) => depth.set(k.id, 0));

    const maxIter = Math.max(1, visibleKps.length);
    for (let iter = 0; iter < maxIter; iter++) {
      let changed = false;
      for (const kp of visibleKps) {
        let best = depth.get(kp.id) ?? 0;
        for (const preId of kp.prerequisiteIds) {
          if (!idSet.has(preId) || preId === kp.id) continue;
          const candidate = (depth.get(preId) ?? 0) + 1;
          if (candidate > best && candidate <= visibleKps.length) {
            best = candidate;
            changed = true;
          }
        }
        if (best !== depth.get(kp.id)) {
          depth.set(kp.id, best);
        }
      }
      if (!changed) break;
    }

    const maxComputedDepth = Math.max(0, ...Array.from(depth.values()));
    if (maxComputedDepth === 0 && effectiveFilter === 'all' && chapters.length > 1) {
      visibleKps.forEach((kp) => {
        depth.set(kp.id, chapterIndexMap.get(kp.chapterId) ?? 0);
      });
    }

    const columns = new Map<number, KnowledgePoint[]>();
    for (const kp of visibleKps) {
      const lv = depth.get(kp.id) ?? 0;
      const arr = columns.get(lv) ?? [];
      arr.push(kp);
      columns.set(lv, arr);
    }

    const sortedLevels = Array.from(columns.keys()).sort((a, b) => a - b);
    const levelToCol = new Map<number, number>();
    sortedLevels.forEach((lv, idx) => levelToCol.set(lv, idx));

    const nodes: PositionedNode[] = [];
    const nodeMap = new Map<string, PositionedNode>();
    let maxRows = 1;

    sortedLevels.forEach((lv) => {
      const colIdx = levelToCol.get(lv) ?? 0;
      const colItems = columns.get(lv) ?? [];
      maxRows = Math.max(maxRows, colItems.length);
      colItems.forEach((kp, rowIdx) => {
        const x = PAD_X + colIdx * (NODE_W + COL_GAP);
        const y = PAD_Y + rowIdx * (NODE_H + ROW_GAP);
        const node: PositionedNode = { kp, level: colIdx, row: rowIdx, x, y };
        nodes.push(node);
        nodeMap.set(kp.id, node);
      });
    });

    const prereqEdges: Array<{ from: PositionedNode; to: PositionedNode; key: string }> = [];
    const relatedEdges: Array<{ from: PositionedNode; to: PositionedNode; key: string }> = [];
    const seenRelated = new Set<string>();

    for (const kp of visibleKps) {
      const toNode = nodeMap.get(kp.id);
      if (!toNode) continue;
      for (const preId of kp.prerequisiteIds) {
        const fromNode = nodeMap.get(preId);
        if (fromNode && fromNode.kp.id !== toNode.kp.id) {
          prereqEdges.push({
            from: fromNode,
            to: toNode,
            key: `pre:${fromNode.kp.id}->${toNode.kp.id}`,
          });
        }
      }
      for (const relId of kp.relatedKpIds) {
        const relNode = nodeMap.get(relId);
        if (relNode && relNode.kp.id !== toNode.kp.id) {
          const pairKey = [toNode.kp.id, relNode.kp.id].sort().join('--');
          if (!seenRelated.has(pairKey)) {
            seenRelated.add(pairKey);
            relatedEdges.push({
              from: toNode,
              to: relNode,
              key: `rel:${pairKey}`,
            });
          }
        }
      }
    }

    const totalCols = Math.max(1, sortedLevels.length);
    const width = PAD_X * 2 + totalCols * NODE_W + Math.max(0, totalCols - 1) * COL_GAP;
    const height = PAD_Y * 2 + maxRows * NODE_H + Math.max(0, maxRows - 1) * ROW_GAP;

    return { nodes, nodeMap, prereqEdges, relatedEdges, width, height };
  }, [visibleKps, effectiveFilter, chapters.length, chapterIndexMap]);

  const highlightedIds = useMemo(() => {
    if (!hoveredId) return null;
    const set = new Set<string>([hoveredId]);
    const hovered = layout.nodeMap.get(hoveredId)?.kp;
    if (hovered) {
      hovered.prerequisiteIds.forEach((id) => set.add(id));
      hovered.relatedKpIds.forEach((id) => set.add(id));
    }
    for (const node of layout.nodes) {
      if (
        node.kp.prerequisiteIds.includes(hoveredId) ||
        node.kp.relatedKpIds.includes(hoveredId)
      ) {
        set.add(node.kp.id);
      }
    }
    return set;
  }, [hoveredId, layout]);

  const hoveredKp = hoveredId ? layout.nodeMap.get(hoveredId)?.kp ?? null : null;

  // Reset viewport when switching subject or chapter filter
  useEffect(() => {
    setView({ zoom: 1, x: 0, y: 0 });
  }, [subject, effectiveFilter]);

  // Clean up any active drag listeners / click-suppress timer on unmount
  useEffect(() => {
    return () => {
      if (dragCleanupRef.current) {
        dragCleanupRef.current();
        dragCleanupRef.current = null;
      }
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
    };
  }, []);

  // Native wheel zoom centered at cursor (must be non-passive to prevent page scrolling)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (layout.nodes.length === 0) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = Math.exp(-Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 200) * 0.0014);
      setView((prev) => {
        const nextZoom = clampZoom(prev.zoom * factor);
        if (Math.abs(nextZoom - prev.zoom) < 1e-6) return prev;
        const ratio = nextZoom / prev.zoom;
        return {
          zoom: nextZoom,
          x: mx - (mx - prev.x) * ratio,
          y: my - (my - prev.y) * ratio,
        };
      });
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [layout.nodes.length]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.button !== 0 || layout.nodes.length === 0) return;
      if (dragCleanupRef.current) {
        dragCleanupRef.current();
        dragCleanupRef.current = null;
      }

      const startX = e.clientX;
      const startY = e.clientY;
      const originX = view.x;
      const originY = view.y;
      hasDraggedRef.current = false;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        if (!hasDraggedRef.current && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
          hasDraggedRef.current = true;
          setIsDragging(true);
        }
        if (hasDraggedRef.current) {
          setView((prev) => ({
            ...prev,
            x: originX + dx,
            y: originY + dy,
          }));
        }
      };

      const finishDrag = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', finishDrag);
        dragCleanupRef.current = null;
        if (hasDraggedRef.current) {
          suppressNextClickRef.current = true;
          hasDraggedRef.current = false;
          setIsDragging(false);
          if (suppressTimerRef.current !== null) {
            window.clearTimeout(suppressTimerRef.current);
          }
          suppressTimerRef.current = window.setTimeout(() => {
            suppressNextClickRef.current = false;
            suppressTimerRef.current = null;
          }, 0);
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', finishDrag);
      dragCleanupRef.current = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', finishDrag);
        setIsDragging(false);
      };
    },
    [layout.nodes.length, view.x, view.y],
  );

  const zoomAtCenter = useCallback((delta: number) => {
    const el = viewportRef.current;
    const rect = el?.getBoundingClientRect();
    const cx = rect ? rect.width / 2 : 0;
    const cy = rect ? rect.height / 2 : 0;
    setView((prev) => {
      const nextZoom = clampZoom(prev.zoom + delta);
      if (Math.abs(nextZoom - prev.zoom) < 1e-6) return prev;
      if (!rect) return { ...prev, zoom: nextZoom };
      const ratio = nextZoom / prev.zoom;
      return {
        zoom: nextZoom,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      };
    });
  }, []);

  const handleFitView = useCallback(() => {
    const el = viewportRef.current;
    if (!el || layout.nodes.length === 0) return;
    const rect = el.getBoundingClientRect();
    const availW = Math.max(100, rect.width - 32);
    const availH = Math.max(100, rect.height - 32);
    const fitZoom = clampZoom(Math.min(availW / layout.width, availH / layout.height));
    setView({
      zoom: fitZoom,
      x: (rect.width - layout.width * fitZoom) / 2,
      y: (rect.height - layout.height * fitZoom) / 2,
    });
  }, [layout.height, layout.nodes.length, layout.width]);

  const handleResetView = useCallback(() => {
    setView({ zoom: 1, x: 0, y: 0 });
  }, []);

  const getNodeStatus = (kp: KnowledgePoint) => {
    const hasMistake = kp.linkedExerciseIds.some((exId) => mistakeSet.has(exId));
    const isCompleted = completedSet.has(kp.id);
    if (hasMistake) return 'mistake' as const;
    if (isCompleted) return 'completed' as const;
    return 'unvisited' as const;
  };

  const makeCurvePath = (from: PositionedNode, to: PositionedNode) => {
    const sameCol = from.level === to.level;
    if (sameCol) {
      const startX = from.x + NODE_W;
      const startY = from.y + NODE_H / 2;
      const endX = to.x + NODE_W;
      const endY = to.y + NODE_H / 2;
      const cx = startX + 34;
      return `M ${startX} ${startY} C ${cx} ${startY}, ${cx} ${endY}, ${endX} ${endY}`;
    }
    const forward = from.x < to.x;
    const startX = forward ? from.x + NODE_W : from.x;
    const startY = from.y + NODE_H / 2;
    const endX = forward ? to.x : to.x + NODE_W;
    const endY = to.y + NODE_H / 2;
    const dx = Math.max(40, Math.abs(endX - startX) * 0.48);
    const c1x = forward ? startX + dx : startX - dx;
    const c2x = forward ? endX - dx : endX + dx;
    return `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`;
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }} data-testid="knowledge-graph-panel">
      <div className="studio-card flex-between">
        <div>
          <div className="flex-row" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
            <GitBranch size={18} style={{ color: 'var(--accent-cyan)' }} />
            <span>{subject === 'laser' ? '激光原理' : '光学薄膜'} 知识图谱 (DAG)</span>
          </div>
          <p className="text-muted" style={{ fontSize: '0.82rem', marginTop: '0.25rem' }}>
            滚轮缩放 · 左键拖拽平移 · 点击节点直达对应知识点与公式推导；悬停节点高亮前置依赖与关联知识链。
          </p>
        </div>

        <div className="flex-row">
          <select
            aria-label="知识图谱章节筛选"
            className="select"
            style={{ width: 'auto', minWidth: '210px' }}
            value={effectiveFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            data-testid="graph-chapter-filter"
          >
            <option value="all">全部章节 ({knowledgePoints.length} 个知识点)</option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.code} {ch.title}
              </option>
            ))}
          </select>

          <div className="segmented-group">
            <button
              type="button"
              onClick={() => zoomAtCenter(-0.15)}
              className="segmented-btn"
              title="缩小"
              aria-label="缩小图谱"
              data-testid="graph-zoom-out"
            >
              <ZoomOut size={15} />
            </button>
            <span
              className="mono"
              style={{ padding: '0 0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', minWidth: '48px', textAlign: 'center' }}
              data-testid="graph-zoom-value"
            >
              {Math.round(view.zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => zoomAtCenter(0.15)}
              className="segmented-btn"
              title="放大"
              aria-label="放大图谱"
              data-testid="graph-zoom-in"
            >
              <ZoomIn size={15} />
            </button>
            <button
              type="button"
              onClick={handleFitView}
              className="segmented-btn"
              title="适应全图"
              aria-label="适应全图"
              data-testid="graph-zoom-fit"
            >
              <Maximize2 size={14} />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="segmented-btn"
              title="重置视角"
              aria-label="重置视角"
              data-testid="graph-zoom-reset"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="studio-card flex-row" style={{ padding: '0.65rem 1rem', gap: '1rem', fontSize: '0.8rem' }}>
        <span className="flex-row" style={{ gap: '0.4rem' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(16,185,129,0.28)', border: '1px solid #10b981', display: 'inline-block' }} />
          已掌握 ({visibleKps.filter((k) => completedSet.has(k.id)).length})
        </span>
        <span className="flex-row" style={{ gap: '0.4rem' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(245,158,11,0.28)', border: '1px solid #f59e0b', display: 'inline-block' }} />
          存在错题
        </span>
        <span className="flex-row" style={{ gap: '0.4rem' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: '#0f172a', border: '2px solid #eab308', display: 'inline-block' }} />
          冲刺高频 (金圈)
        </span>
        <span className="flex-row" style={{ gap: '0.4rem' }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: '#0f172a', border: '1px solid #64748b', display: 'inline-block' }} />
          未复习
        </span>
        <span className="flex-row text-muted" style={{ gap: '0.4rem' }}>
          <span style={{ width: 18, height: 2, background: '#22d3ee', display: 'inline-block' }} /> 前置依赖
        </span>
        <span className="flex-row text-muted" style={{ gap: '0.4rem' }}>
          <span style={{ width: 18, height: 0, borderTop: '2px dashed #a78bfa', display: 'inline-block' }} /> 关联拓展
        </span>
      </div>

      {/* SVG Canvas */}
      <div
        ref={viewportRef}
        className="graph-container"
        data-testid="graph-viewport"
        onMouseDown={handleMouseDown}
        onDragStart={(e) => e.preventDefault()}
        style={{
          height: '62vh',
          minHeight: '440px',
          overflow: 'hidden',
          position: 'relative',
          background: '#090f1d',
          cursor: layout.nodes.length === 0 ? 'default' : isDragging ? 'grabbing' : 'grab',
          touchAction: 'none',
          userSelect: 'none',
        }}
      >
        {layout.nodes.length === 0 ? (
          <div className="text-muted" style={{ padding: '2.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
            当前筛选条件下暂无知识点。
          </div>
        ) : (
          <>
            <svg
              width="100%"
              height="100%"
              style={{ display: 'block', userSelect: 'none' }}
            >
              <defs>
                <pattern
                  id="kg-dot-grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                  patternTransform={`translate(${view.x}, ${view.y}) scale(${view.zoom})`}
                >
                  <circle cx="1.5" cy="1.5" r="1" fill="#1e293b" />
                </pattern>
                <marker id="kg-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="#22d3ee" />
                </marker>
                <marker id="kg-arrow-dim" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                  <path d="M 0 1 L 7 4 L 0 7 z" fill="#334155" />
                </marker>
              </defs>

              <rect width="100%" height="100%" fill="url(#kg-dot-grid)" />

              <g
                data-testid="graph-transform-group"
                transform={`translate(${view.x}, ${view.y}) scale(${view.zoom})`}
              >
                {layout.relatedEdges.map((edge) => {
                  const isFocused =
                    !highlightedIds ||
                    (highlightedIds.has(edge.from.kp.id) &&
                      highlightedIds.has(edge.to.kp.id) &&
                      (edge.from.kp.id === hoveredId || edge.to.kp.id === hoveredId));
                  return (
                    <path
                      key={edge.key}
                      d={makeCurvePath(edge.from, edge.to)}
                      fill="none"
                      stroke={isFocused ? '#a78bfa' : '#1e293b'}
                      strokeWidth={isFocused ? 1.8 : 1}
                      strokeDasharray="5 4"
                      opacity={highlightedIds ? (isFocused ? 0.95 : 0.25) : 0.55}
                    />
                  );
                })}

                {layout.prereqEdges.map((edge) => {
                  const isFocused =
                    !highlightedIds ||
                    (highlightedIds.has(edge.from.kp.id) &&
                      highlightedIds.has(edge.to.kp.id) &&
                      (edge.from.kp.id === hoveredId || edge.to.kp.id === hoveredId));
                  return (
                    <path
                      key={edge.key}
                      d={makeCurvePath(edge.from, edge.to)}
                      fill="none"
                      stroke={isFocused ? '#22d3ee' : '#334155'}
                      strokeWidth={isFocused ? 2.2 : 1.3}
                      markerEnd={isFocused ? 'url(#kg-arrow)' : 'url(#kg-arrow-dim)'}
                      opacity={highlightedIds ? (isFocused ? 1 : 0.22) : 0.8}
                    />
                  );
                })}

                {layout.nodes.map((node) => {
                  const { kp, x, y } = node;
                  const status = getNodeStatus(kp);
                  const isActive = kp.id === activeKpId;
                  const isDimmed = highlightedIds !== null && !highlightedIds.has(kp.id);

                  let fill = '#0f172a';
                  let stroke = '#475569';
                  if (status === 'completed') {
                    fill = '#064e3b';
                    stroke = '#10b981';
                  } else if (status === 'mistake') {
                    fill = '#451a03';
                    stroke = '#f59e0b';
                  }

                  const chCode = chapterCodeMap.get(kp.chapterId) ?? kp.chapterId;
                  const titleText = kp.title.length > 16 ? `${kp.title.slice(0, 15)}…` : kp.title;

                  return (
                    <g
                      key={kp.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={() => {
                        if (suppressNextClickRef.current) {
                          suppressNextClickRef.current = false;
                          return;
                        }
                        onSelectKp(kp.id);
                      }}
                      onMouseEnter={() => setHoveredId(kp.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      style={{ cursor: isDragging ? 'grabbing' : 'pointer', transition: 'opacity 150ms ease' }}
                      opacity={isDimmed ? 0.25 : 1}
                      data-testid={`graph-node-${kp.id}`}
                    >
                      {kp.isCrashHighYield && (
                        <rect
                          x={-3}
                          y={-3}
                          width={NODE_W + 6}
                          height={NODE_H + 6}
                          rx={13}
                          fill="none"
                          stroke="#eab308"
                          strokeWidth={2}
                          opacity={0.92}
                        />
                      )}

                      {isActive && (
                        <rect
                          x={-6}
                          y={-6}
                          width={NODE_W + 12}
                          height={NODE_H + 12}
                          rx={15}
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth={2}
                          strokeDasharray="4 3"
                        />
                      )}

                      <rect width={NODE_W} height={NODE_H} rx={10} fill={fill} stroke={stroke} strokeWidth={1.75} />

                      <text
                        x={12}
                        y={21}
                        fontSize={10.5}
                        fontWeight={600}
                        fill={kp.isCrashHighYield ? '#fde047' : '#94a3b8'}
                      >
                        {chCode} · 权重 {kp.crashWeight}
                      </text>

                      <text x={12} y={43} fontSize={13} fontWeight={600} fill="#f1f5f9">
                        {titleText}
                      </text>

                      <text x={12} y={59} fontSize={10} fill="#94a3b8">
                        {kp.formulas.length} 公式 · {kp.linkedExerciseIds.length} 练习
                        {status === 'completed' ? ' · ✓已掌握' : status === 'mistake' ? ' · !有错题' : ''}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            <div
              style={{
                position: 'absolute',
                left: '12px',
                bottom: '10px',
                padding: '0.28rem 0.65rem',
                borderRadius: '999px',
                background: 'rgba(15, 23, 42, 0.82)',
                border: '1px solid rgba(71, 85, 105, 0.55)',
                color: '#cbd5e1',
                fontSize: '0.74rem',
                pointerEvents: 'none',
                backdropFilter: 'blur(4px)',
              }}
            >
              滚轮缩放 · 左键拖拽平移 · 点击节点直达详情
            </div>
          </>
        )}
      </div>

      {hoveredKp && (
        <div
          className="studio-card flex-between"
          style={{ borderColor: 'var(--border-accent)', padding: '0.8rem 1rem' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <div className="flex-row" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
              {completedSet.has(hoveredKp.id) ? (
                <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)' }} />
              ) : hoveredKp.linkedExerciseIds.some((id) => mistakeSet.has(id)) ? (
                <AlertTriangle size={16} style={{ color: 'var(--accent-amber)' }} />
              ) : (
                <Sparkles size={16} style={{ color: 'var(--accent-cyan)' }} />
              )}
              <span>{hoveredKp.title}</span>
              {hoveredKp.isCrashHighYield && (
                <span className="badge badge-crash">冲刺权重 {hoveredKp.crashWeight}</span>
              )}
            </div>
            <p className="text-secondary" style={{ fontSize: '0.8rem' }}>
              {hoveredKp.summary}
            </p>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
            点击节点直达详情 →
          </span>
        </div>
      )}
    </section>
  );
};
