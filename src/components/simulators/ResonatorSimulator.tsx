import React, { useEffect, useMemo, useState } from 'react';
import type { ResonatorPresetParams, SimulatorPreset } from '../../types/curriculum';
import {
  analyzeResonator,
  buildElementMatrix,
  type Matrix2x2,
} from '../../physics';
import { MathText } from '../MathText';

export interface ResonatorSimulatorProps {
  activePreset: SimulatorPreset | null;
  onSelectPreset?: (preset: SimulatorPreset) => void;
}

interface BuiltInResonatorPreset {
  label: string;
  description: string;
  params: ResonatorPresetParams;
}

export const RESONATOR_BUILTIN_PRESETS: BuiltInResonatorPreset[] = [
  {
    label: '对称共焦腔',
    description: '$R_1=R_2=L=500\\text{ mm}$，$g_1=g_2=0$，处于稳区中心交点，衍射损耗极低',
    params: {
      R1Mm: 500,
      R2Mm: 500,
      cavityLengthMm: 500,
      wavelengthNm: 632.8,
      rodLengthMm: 0,
      rodIndex: 1.8,
      internalLensFocalMm: null,
      internalLensDistFromM1Mm: 250,
    },
  },
  {
    label: '半共焦腔',
    description: '$R_1=\\infty$（平面镜），$R_2=2L=1000\\text{ mm}$，$g_1=1, g_2=0.5, g_1 g_2=0.5$',
    params: {
      R1Mm: null,
      R2Mm: 1000,
      cavityLengthMm: 500,
      wavelengthNm: 632.8,
      rodLengthMm: 0,
      rodIndex: 1.8,
      internalLensFocalMm: null,
      internalLensDistFromM1Mm: 250,
    },
  },
  {
    label: '平凹稳腔',
    description: '激光器常用平凹腔：$R_1=\\infty, R_2=1200\\text{ mm}, L=600\\text{ mm}$',
    params: {
      R1Mm: null,
      R2Mm: 1200,
      cavityLengthMm: 600,
      wavelengthNm: 1064,
      rodLengthMm: 0,
      rodIndex: 1.8,
      internalLensFocalMm: null,
      internalLensDistFromM1Mm: 300,
    },
  },
  {
    label: 'Exam A 含透镜双凹腔',
    description: '期末模拟A计算2：$R_1=800, R_2=600, d_1=300, d_2=400, f=400\\text{ mm}$（无透镜时非稳，加透镜后稳腔）',
    params: {
      R1Mm: 800,
      R2Mm: 600,
      cavityLengthMm: 700,
      wavelengthNm: 1064,
      rodLengthMm: 0,
      rodIndex: 1.8,
      internalLensFocalMm: 400,
      internalLensDistFromM1Mm: 300,
    },
  },
  {
    label: 'Exam B 含介质棒凹凸腔',
    description: '期末模拟B计算2：$R_1=-1000, R_2=1500$, 介质棒 $l=90\\text{ mm}, n=1.8$，$L_{\\text{eff}}=L-40\\text{ mm}$',
    params: {
      R1Mm: -1000,
      R2Mm: 1500,
      cavityLengthMm: 1240,
      wavelengthNm: 1064,
      rodLengthMm: 90,
      rodIndex: 1.8,
      internalLensFocalMm: null,
      internalLensDistFromM1Mm: 600,
    },
  },
  {
    label: '双凸非稳腔',
    description: '$R_1=-800, R_2=-800, L=500\\text{ mm}$，$g_1 g_2 > 1$（非稳腔，高能激光大模体积）',
    params: {
      R1Mm: -800,
      R2Mm: -800,
      cavityLengthMm: 500,
      wavelengthNm: 1064,
      rodLengthMm: 0,
      rodIndex: 1.8,
      internalLensFocalMm: null,
      internalLensDistFromM1Mm: 250,
    },
  },
];

function finiteOr(v: number | undefined | null, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function safeFmt(v: number, digits: number): string {
  return Number.isFinite(v) ? v.toFixed(digits) : '--';
}

function normalizeParams(p: ResonatorPresetParams): ResonatorPresetParams {
  return {
    R1Mm: p.R1Mm,
    R2Mm: p.R2Mm,
    cavityLengthMm: p.cavityLengthMm,
    wavelengthNm: p.wavelengthNm,
    rodLengthMm: p.rodLengthMm ?? 0,
    rodIndex: p.rodIndex ?? 1.8,
    internalLensFocalMm: p.internalLensFocalMm ?? null,
    internalLensDistFromM1Mm: p.internalLensDistFromM1Mm ?? p.cavityLengthMm / 2,
  };
}

function mulMat(B: Matrix2x2, A: Matrix2x2): Matrix2x2 {
  return [
    [B[0][0] * A[0][0] + B[0][1] * A[1][0], B[0][0] * A[0][1] + B[0][1] * A[1][1]],
    [B[1][0] * A[0][0] + B[1][1] * A[1][0], B[1][0] * A[0][1] + B[1][1] * A[1][1]],
  ];
}

function propagateSpotFromM1(
  w1Mm: number,
  R1Mm: number | null,
  wavelengthNm: number,
  M: Matrix2x2
): number {
  const lambdaMm = wavelengthNm * 1e-6;
  const invR1 = R1Mm === null || Math.abs(R1Mm) < 1e-9 ? 0 : -1 / R1Mm;
  const invQ1Im = -lambdaMm / (Math.PI * w1Mm * w1Mm);
  const denom = invR1 * invR1 + invQ1Im * invQ1Im;
  if (denom < 1e-24) return w1Mm;
  const q1Re = invR1 / denom;
  const q1Im = -invQ1Im / denom;
  const numRe = M[0][0] * q1Re + M[0][1];
  const numIm = M[0][0] * q1Im;
  const denRe = M[1][0] * q1Re + M[1][1];
  const denIm = M[1][0] * q1Im;
  const denSq = denRe * denRe + denIm * denIm;
  const numSq = numRe * numRe + numIm * numIm;
  if (denSq < 1e-24 || numSq < 1e-24) return w1Mm;
  const invQ2Im = (denIm * numRe - denRe * numIm) / numSq;
  if (!Number.isFinite(invQ2Im) || invQ2Im >= -1e-18) return w1Mm;
  const spot = Math.sqrt(-lambdaMm / (Math.PI * invQ2Im));
  return Number.isFinite(spot) && spot > 0 ? spot : w1Mm;
}

export const ResonatorSimulator: React.FC<ResonatorSimulatorProps> = ({
  activePreset,
  onSelectPreset,
}) => {
  const [params, setParams] = useState<ResonatorPresetParams>(() =>
    activePreset?.simulatorId === 'resonator-stability'
      ? normalizeParams(activePreset.params)
      : normalizeParams(RESONATOR_BUILTIN_PRESETS[0].params)
  );
  const [selectedPresetKey, setSelectedPresetKey] = useState<string>(() => {
    if (activePreset?.simulatorId === 'resonator-stability') {
      const m = RESONATOR_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      return m ? m.label : '__external__';
    }
    return RESONATOR_BUILTIN_PRESETS[0].label;
  });
  const [externalLabel, setExternalLabel] = useState<string | null>(
    activePreset?.simulatorId === 'resonator-stability' ? activePreset.label : null
  );

  useEffect(() => {
    if (activePreset && activePreset.simulatorId === 'resonator-stability') {
      setParams(normalizeParams(activePreset.params));
      const matched = RESONATOR_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      if (matched) {
        setSelectedPresetKey(matched.label);
        setExternalLabel(null);
      } else {
        setSelectedPresetKey('__external__');
        setExternalLabel(activePreset.label);
      }
    }
  }, [activePreset]);

  const handlePresetSelect = (value: string) => {
    if (value === '__external__' && activePreset?.simulatorId === 'resonator-stability') {
      setSelectedPresetKey('__external__');
      setParams(normalizeParams(activePreset.params));
      return;
    }
    const found = RESONATOR_BUILTIN_PRESETS.find((p) => p.label === value);
    if (!found) return;
    setSelectedPresetKey(found.label);
    setExternalLabel(null);
    const next = normalizeParams(found.params);
    setParams(next);
    onSelectPreset?.({
      simulatorId: 'resonator-stability',
      label: found.label,
      params: next,
    });
  };

  const hasRod = (params.rodLengthMm ?? 0) > 0;
  const hasLens = params.internalLensFocalMm !== null && params.internalLensFocalMm !== undefined;

  const analysis = useMemo(() => {
    const safeL = Math.max(20, finiteOr(params.cavityLengthMm, 500));
    const safeWl = Math.max(150, finiteOr(params.wavelengthNm, 1064));
    const safeRodL = hasRod ? Math.min(safeL - 5, Math.max(0, finiteOr(params.rodLengthMm, 0))) : 0;
    const safeRodN = Math.max(1, finiteOr(params.rodIndex, 1.8));
    const estEffL = Math.max(10, safeL - safeRodL + safeRodL / safeRodN);
    const safeD1 = hasLens
      ? Math.max(1, Math.min(estEffL - 1, finiteOr(params.internalLensDistFromM1Mm, estEffL / 2)))
      : undefined;
    const safeFocal =
      hasLens && params.internalLensFocalMm !== null && params.internalLensFocalMm !== undefined
        ? Math.abs(finiteOr(params.internalLensFocalMm, 400)) < 1
          ? 400
          : finiteOr(params.internalLensFocalMm, 400)
        : null;

    return analyzeResonator({
      R1Mm: params.R1Mm !== null && Number.isFinite(params.R1Mm) ? params.R1Mm : null,
      R2Mm: params.R2Mm !== null && Number.isFinite(params.R2Mm) ? params.R2Mm : null,
      cavityLengthMm: safeL,
      wavelengthNm: safeWl,
      rodLengthMm: safeRodL,
      rodIndex: safeRodN,
      internalLensFocalMm: safeFocal,
      internalLensDistFromM1Mm: safeD1,
    });
  }, [params, hasRod, hasLens]);

  // (g1, g2) diagram bounds
  const diagSize = 340;
  const diagPad = 34;
  const gExtent = useMemo(() => {
    const g1Abs = Number.isFinite(analysis.g1) ? Math.abs(analysis.g1) : 1;
    const g2Abs = Number.isFinite(analysis.g2) ? Math.abs(analysis.g2) : 1;
    const maxCoord = Math.max(2.2, g1Abs * 1.2 + 0.3, g2Abs * 1.2 + 0.3);
    return Math.min(5, Math.ceil(maxCoord * 2) / 2);
  }, [analysis.g1, analysis.g2]);

  const gx = (g1: number) => {
    if (!Number.isFinite(g1) || !Number.isFinite(gExtent) || gExtent <= 0) return diagSize / 2;
    return diagPad + ((g1 + gExtent) / (2 * gExtent)) * (diagSize - 2 * diagPad);
  };
  const gy = (g2: number) => {
    if (!Number.isFinite(g2) || !Number.isFinite(gExtent) || gExtent <= 0) return diagSize / 2;
    return diagSize - diagPad - ((g2 + gExtent) / (2 * gExtent)) * (diagSize - 2 * diagPad);
  };

  const { q1Path, q3Path, hypQ1Path, hypQ3Path } = useMemo(() => {
    const minG = 1 / gExtent;
    const steps = 60;
    const q1Pts: string[] = [`${gx(0).toFixed(2)},${gy(0).toFixed(2)}`];
    const hyp1: string[] = [];
    q1Pts.push(`${gx(0).toFixed(2)},${gy(gExtent).toFixed(2)}`);
    for (let i = 0; i <= steps; i++) {
      const g1 = minG + (i / steps) * (gExtent - minG);
      const g2 = 1 / g1;
      const p = `${gx(g1).toFixed(2)},${gy(g2).toFixed(2)}`;
      q1Pts.push(p);
      hyp1.push(p);
    }
    q1Pts.push(`${gx(gExtent).toFixed(2)},${gy(0).toFixed(2)}`);

    const q3Pts: string[] = [`${gx(0).toFixed(2)},${gy(0).toFixed(2)}`];
    const hyp3: string[] = [];
    q3Pts.push(`${gx(0).toFixed(2)},${gy(-gExtent).toFixed(2)}`);
    for (let i = 0; i <= steps; i++) {
      const g1 = -minG - (i / steps) * (gExtent - minG);
      const g2 = 1 / g1;
      const p = `${gx(g1).toFixed(2)},${gy(g2).toFixed(2)}`;
      q3Pts.push(p);
      hyp3.push(p);
    }
    q3Pts.push(`${gx(-gExtent).toFixed(2)},${gy(0).toFixed(2)}`);

    return {
      q1Path: `M ${q1Pts.join(' L ')} Z`,
      q3Path: `M ${q3Pts.join(' L ')} Z`,
      hypQ1Path: hyp1.join(' '),
      hypQ3Path: hyp3.join(' '),
    };
  }, [gExtent]);

  // Cavity beam envelope SVG
  const cavW = 560;
  const cavH = 260;
  const cavPadL = 56;
  const cavPadR = 56;
  const cavMidY = cavH / 2;
  const effL = Math.max(10, finiteOr(analysis.effectiveLengthMm, 500));

  const envelopeSamples = useMemo(() => {
    if (!analysis.eigenmode || !Number.isFinite(analysis.eigenmode.w1Mm)) return null;
    const { w1Mm } = analysis.eigenmode;
    const pts: { z: number; w: number }[] = [];
    const nSteps = 90;
    const d1 = hasLens
      ? Math.max(1, Math.min(effL - 1, finiteOr(params.internalLensDistFromM1Mm, effL / 2)))
      : effL;
    for (let i = 0; i <= nSteps; i++) {
      const z = (i / nSteps) * effL;
      let M: Matrix2x2;
      if (hasLens && params.internalLensFocalMm && Math.abs(params.internalLensFocalMm) >= 1 && z > d1) {
        const Md1 = buildElementMatrix({ type: 'free-space', lengthMm: d1 });
        const Mf = buildElementMatrix({ type: 'thin-lens', focalLengthMm: params.internalLensFocalMm });
        const Md2 = buildElementMatrix({ type: 'free-space', lengthMm: z - d1 });
        M = mulMat(Md2, mulMat(Mf, Md1));
      } else {
        M = buildElementMatrix({ type: 'free-space', lengthMm: z });
      }
      const w = propagateSpotFromM1(w1Mm, params.R1Mm, finiteOr(params.wavelengthNm, 1064), M);
      if (Number.isFinite(z) && Number.isFinite(w)) {
        pts.push({ z, w });
      }
    }
    if (pts.length === 0) return null;
    const maxW = Math.max(0.2, ...pts.map((p) => p.w));
    return { pts, maxW };
  }, [analysis.eigenmode, effL, hasLens, params.internalLensDistFromM1Mm, params.internalLensFocalMm, params.R1Mm, params.wavelengthNm]);

  const zx = (z: number) => {
    if (!Number.isFinite(z) || !Number.isFinite(effL) || effL <= 0) return cavPadL;
    return cavPadL + (z / effL) * (cavW - cavPadL - cavPadR);
  };
  const wyScale =
    envelopeSamples && Number.isFinite(envelopeSamples.maxW) && envelopeSamples.maxW > 0
      ? 78 / envelopeSamples.maxW
      : 30;

  const statusText =
    analysis.stabilityClass === 'stable'
      ? '稳腔 (Stable)'
      : analysis.stabilityClass === 'critical'
      ? '临界腔 (Critical)'
      : '非稳腔 (Unstable)';

  const statusBadgeColor =
    analysis.stabilityClass === 'stable'
      ? '#34d399'
      : analysis.stabilityClass === 'critical'
      ? '#fbbf24'
      : '#fb7185';

  const activeDescription =
    RESONATOR_BUILTIN_PRESETS.find((p) => p.label === selectedPresetKey)?.description ??
    (externalLabel ? `课程关联预设：${externalLabel}` : '自定义谐振腔参数');

  const mirrorCurveOffset = (R: number | null) => {
    if (R === null || !Number.isFinite(R) || Math.abs(R) < 1) return 0;
    const sign = R > 0 ? 1 : -1;
    const mag = Math.min(20, Math.max(4, 9000 / Math.abs(R)));
    return sign * mag;
  };

  const m1Off = mirrorCurveOffset(params.R1Mm);
  const m2Off = mirrorCurveOffset(params.R2Mm);

  return (
    <div style={styles.container}>
      <div className="sim-canvas-wrap" style={styles.headerBar}>
        <div>
          <h3 style={styles.title}>光学谐振腔稳区与 ABCD 本征模仿真</h3>
          <div style={styles.subtitle}>
            <MathText text={activeDescription} />
          </div>
        </div>
        <div style={styles.presetBox}>
          <label htmlFor="res-preset-select" style={styles.labelInline}>
            典型谐振腔预设
          </label>
          <select
            id="res-preset-select"
            data-testid="sim-preset-select"
            className="select"
            value={selectedPresetKey}
            onChange={(e) => handlePresetSelect(e.target.value)}
            style={styles.select}
          >
            {externalLabel && selectedPresetKey === '__external__' && (
              <option value="__external__">题目预设: {externalLabel}</option>
            )}
            {RESONATOR_BUILTIN_PRESETS.map((p) => (
              <option key={p.label} value={p.label}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live Readouts */}
      <div className="sim-readout-grid" style={styles.readoutGrid}>
        <div className="sim-readout-item">
          <div className="sim-readout-key">稳定性判据</div>
          <div
            data-testid="res-readout-status"
            className="sim-readout-val"
            style={{ color: statusBadgeColor, fontSize: '1.14rem' }}
          >
            {statusText}
          </div>
          <div style={styles.readoutSub}>
            (A+D)/2 = {safeFmt(analysis.stabilityParam, 4)} · det M = {safeFmt(analysis.detM, 6)}
          </div>
        </div>

        <div className="sim-readout-item">
          <div className="sim-readout-key">g 参数与 g₁g₂</div>
          <div
            data-testid="res-readout-g1g2"
            className="sim-readout-val"
            style={{ color: 'var(--accent-cyan)', fontSize: '1.14rem' }}
          >
            g₁g₂ = {safeFmt(analysis.g1g2, 4)}
          </div>
          <div style={styles.readoutSub}>
            g₁ = {safeFmt(analysis.g1, 4)} · g₂ = {safeFmt(analysis.g2, 4)}
            {hasLens ? ' (含内透镜以 (A+D)/2 判稳)' : ''}
          </div>
        </div>

        <div className="sim-readout-item">
          <div className="sim-readout-key">基模光斑 (w₀ / w₁ / w₂)</div>
          <div
            className="sim-readout-val"
            style={{ color: 'var(--text-primary)', fontSize: '1.0rem' }}
          >
            {analysis.eigenmode && Number.isFinite(analysis.eigenmode.w0Mm)
              ? `w₀=${safeFmt(analysis.eigenmode.w0Mm, 3)} mm`
              : '无界 / 非稳'}
          </div>
          <div style={styles.readoutSub}>
            {analysis.eigenmode && Number.isFinite(analysis.eigenmode.w1Mm)
              ? `w₁=${safeFmt(analysis.eigenmode.w1Mm, 3)} · w₂=${safeFmt(analysis.eigenmode.w2Mm, 3)} mm`
              : '无稳定自再现基模高斯解'}
          </div>
        </div>

        <div className="sim-readout-item">
          <div className="sim-readout-key">纵模间隔 Δν_q &amp; 瑞利长度 z_R</div>
          <div
            className="sim-readout-val"
            style={{ color: 'var(--accent-violet)', fontSize: '1.0rem' }}
          >
            Δν_q = {safeFmt(analysis.longitudinalModeSpacingHz / 1e6, 2)} MHz
          </div>
          <div style={styles.readoutSub}>
            {analysis.eigenmode && Number.isFinite(analysis.eigenmode.rayleighRangeMm)
              ? `z_R=${safeFmt(analysis.eigenmode.rayleighRangeMm, 1)} mm · θ₀=${safeFmt(
                  analysis.eigenmode.divergenceHalfAngleRad * 1e3,
                  3
                )} mrad`
              : `L_eff=${safeFmt(analysis.effectiveLengthMm, 1)} · L_opt=${safeFmt(analysis.opticalLengthMm, 1)} mm`}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={styles.chartsRow}>
        {/* (g1, g2) Stability Diagram */}
        <div className="sim-canvas-wrap">
          <div style={styles.chartHeader}>
            <span style={styles.chartTitle}>(g₁, g₂) 稳区图 (0 ≤ g₁g₂ ≤ 1)</span>
            <span className="badge badge-success">绿色阴影为稳区</span>
          </div>
          <svg
            viewBox={`0 0 ${diagSize} ${diagSize}`}
            className="sim-svg"
            role="img"
            aria-label="Resonator g1 g2 stability diagram"
          >
            <path d={q1Path} fill="#34d399" fillOpacity="0.18" />
            <path d={q3Path} fill="#34d399" fillOpacity="0.18" />

            <line x1={diagPad} y1={gy(0)} x2={diagSize - diagPad} y2={gy(0)} stroke="#475569" strokeWidth="1.2" />
            <line x1={gx(0)} y1={diagPad} x2={gx(0)} y2={diagSize - diagPad} stroke="#475569" strokeWidth="1.2" />
            <line x1={gx(1)} y1={diagPad} x2={gx(1)} y2={diagSize - diagPad} stroke="#1e293b" strokeDasharray="3,3" />
            <line x1={diagPad} y1={gy(1)} x2={diagSize - diagPad} y2={gy(1)} stroke="#1e293b" strokeDasharray="3,3" />
            <line x1={gx(-1)} y1={diagPad} x2={gx(-1)} y2={diagSize - diagPad} stroke="#1e293b" strokeDasharray="3,3" />
            <line x1={diagPad} y1={gy(-1)} x2={diagSize - diagPad} y2={gy(-1)} stroke="#1e293b" strokeDasharray="3,3" />

            {/* Hyperbola g1*g2 = 1 */}
            <polyline fill="none" stroke="#34d399" strokeWidth="1.8" points={hypQ1Path} />
            <polyline fill="none" stroke="#34d399" strokeWidth="1.8" points={hypQ3Path} />

            {/* Special Cavity Markers */}
            <circle cx={gx(0)} cy={gy(0)} r="4" fill="#f1f5f9" />
            <text x={gx(0) + 6} y={gy(0) - 6} fontSize="10" fill="#cbd5e1">共焦(0,0)</text>

            <circle cx={gx(1)} cy={gy(1)} r="4" fill="#fbbf24" />
            <text x={gx(1) + 5} y={gy(1) - 6} fontSize="10" fill="#fde68a">平平(1,1)</text>

            <circle cx={gx(-1)} cy={gy(-1)} r="4" fill="#fbbf24" />
            <text x={gx(-1) - 52} y={gy(-1) + 14} fontSize="10" fill="#fde68a">同心(-1,-1)</text>

            <text x={diagSize - diagPad + 4} y={gy(0) + 4} fontSize="11" fill="#94a3b8">g₁</text>
            <text x={gx(0) + 6} y={diagPad - 6} fontSize="11" fill="#94a3b8">g₂</text>

            {/* Operating point */}
            {Number.isFinite(analysis.g1) && Number.isFinite(analysis.g2) && (
              <>
                <line
                  x1={gx(analysis.g1)}
                  y1={diagPad}
                  x2={gx(analysis.g1)}
                  y2={diagSize - diagPad}
                  stroke={statusBadgeColor}
                  strokeDasharray="3,3"
                  strokeOpacity="0.5"
                />
                <line
                  x1={diagPad}
                  y1={gy(analysis.g2)}
                  x2={diagSize - diagPad}
                  y2={gy(analysis.g2)}
                  stroke={statusBadgeColor}
                  strokeDasharray="3,3"
                  strokeOpacity="0.5"
                />
                <circle
                  cx={gx(analysis.g1)}
                  cy={gy(analysis.g2)}
                  r="6.5"
                  fill={statusBadgeColor}
                  stroke="#0a1020"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>
        </div>

        {/* Cavity Beam Envelope */}
        <div className="sim-canvas-wrap">
          <div style={styles.chartHeader}>
            <span style={styles.chartTitle}>谐振腔光斑包络 w(z) 示意图</span>
            <span style={styles.hintText}>
              L_eff = {safeFmt(analysis.effectiveLengthMm, 1)} mm · L_opt = {safeFmt(analysis.opticalLengthMm, 1)} mm
            </span>
          </div>
          <svg
            viewBox={`0 0 ${cavW} ${cavH}`}
            className="sim-svg"
            role="img"
            aria-label="Resonator beam envelope"
          >
            <line x1={cavPadL - 18} y1={cavMidY} x2={cavW - cavPadR + 18} y2={cavMidY} stroke="#475569" strokeDasharray="5,4" />

            {hasRod && (params.rodLengthMm ?? 0) > 0 && (
              <g>
                <rect
                  x={zx(effL * 0.5) - ((params.rodLengthMm ?? 0) / (params.rodIndex ?? 1.8) / effL) * (cavW - cavPadL - cavPadR) * 0.5}
                  y={cavMidY - 38}
                  width={Math.max(18, ((params.rodLengthMm ?? 0) / (params.rodIndex ?? 1.8) / effL) * (cavW - cavPadL - cavPadR))}
                  height={76}
                  fill="#38bdf8"
                  fillOpacity="0.16"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                />
                <text x={zx(effL * 0.5)} y={cavMidY + 54} textAnchor="middle" fontSize="10.5" fill="#7dd3fc">
                  介质棒 l={params.rodLengthMm}mm, n={params.rodIndex}
                </text>
              </g>
            )}

            {hasLens && params.internalLensFocalMm && (
              <g>
                <line
                  x1={zx(Math.max(1, Math.min(effL - 1, params.internalLensDistFromM1Mm ?? effL / 2)))}
                  y1={cavMidY - 76}
                  x2={zx(Math.max(1, Math.min(effL - 1, params.internalLensDistFromM1Mm ?? effL / 2)))}
                  y2={cavMidY + 76}
                  stroke="#a78bfa"
                  strokeWidth="2.2"
                />
                <text
                  x={zx(Math.max(1, Math.min(effL - 1, params.internalLensDistFromM1Mm ?? effL / 2)))}
                  y={cavMidY - 84}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="#c4b5fd"
                >
                  f={params.internalLensFocalMm}mm
                </text>
              </g>
            )}

            {envelopeSamples ? (
              <g>
                <polygon
                  points={[
                    ...envelopeSamples.pts.map(
                      (p) => `${zx(p.z).toFixed(2)},${(cavMidY - p.w * wyScale).toFixed(2)}`
                    ),
                    ...envelopeSamples.pts
                      .slice()
                      .reverse()
                      .map(
                        (p) => `${zx(p.z).toFixed(2)},${(cavMidY + p.w * wyScale).toFixed(2)}`
                      ),
                  ].join(' ')}
                  fill="#fb7185"
                  fillOpacity="0.2"
                />
                <polyline
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="2.1"
                  points={envelopeSamples.pts
                    .map((p) => `${zx(p.z).toFixed(2)},${(cavMidY - p.w * wyScale).toFixed(2)}`)
                    .join(' ')}
                />
                <polyline
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="2.1"
                  points={envelopeSamples.pts
                    .map((p) => `${zx(p.z).toFixed(2)},${(cavMidY + p.w * wyScale).toFixed(2)}`)
                    .join(' ')}
                />
                {analysis.eigenmode &&
                  Number.isFinite(analysis.eigenmode.z1Mm) &&
                  Number.isFinite(analysis.eigenmode.w0Mm) && (
                    <g>
                      <line
                        x1={zx(Math.max(0, Math.min(effL, analysis.eigenmode.z1Mm)))}
                        y1={cavMidY - analysis.eigenmode.w0Mm * wyScale}
                        x2={zx(Math.max(0, Math.min(effL, analysis.eigenmode.z1Mm)))}
                        y2={cavMidY + analysis.eigenmode.w0Mm * wyScale}
                        stroke="#fde047"
                        strokeDasharray="3,3"
                      />
                      <text
                        x={zx(Math.max(0, Math.min(effL, analysis.eigenmode.z1Mm)))}
                        y={22}
                        textAnchor="middle"
                        fontSize="11"
                        fill="#fda4af"
                        fontWeight="600"
                      >
                        束腰 w₀={safeFmt(analysis.eigenmode.w0Mm, 3)} mm (z₁={safeFmt(analysis.eigenmode.z1Mm, 1)} mm)
                      </text>
                    </g>
                  )}
              </g>
            ) : (
              <g>
                <line x1={cavPadL} y1={cavMidY - 14} x2={cavW - cavPadR} y2={cavMidY - 68} stroke="#fb7185" strokeWidth="2" strokeDasharray="6,4" />
                <line x1={cavPadL} y1={cavMidY + 14} x2={cavW - cavPadR} y2={cavMidY + 68} stroke="#fb7185" strokeWidth="2" strokeDasharray="6,4" />
                <text x={cavW / 2} y={32} textAnchor="middle" fontSize="12" fill="#fda4af" fontWeight="700">
                  无界 / 非稳：腔内无自再现受限高斯本征模
                </text>
              </g>
            )}

            {/* Mirrors M1 & M2 */}
            <path
              d={`M ${cavPadL - m1Off * 0.5} ${cavMidY - 82} Q ${cavPadL + m1Off} ${cavMidY} ${cavPadL - m1Off * 0.5} ${cavMidY + 82}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x={cavPadL - 6} y={cavH - 12} textAnchor="middle" fontSize="11" fill="#e2e8f0" fontWeight="600">
              M1 ({params.R1Mm === null ? '∞' : `${params.R1Mm}mm`})
            </text>

            <path
              d={`M ${cavW - cavPadR + m2Off * 0.5} ${cavMidY - 82} Q ${cavW - cavPadR - m2Off} ${cavMidY} ${cavW - cavPadR + m2Off * 0.5} ${cavMidY + 82}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x={cavW - cavPadR + 6} y={cavH - 12} textAnchor="middle" fontSize="11" fill="#e2e8f0" fontWeight="600">
              M2 ({params.R2Mm === null ? '∞' : `${params.R2Mm}mm`})
            </text>
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div style={styles.controlsGrid}>
        <div className="sim-controls">
          <div style={styles.controlHeader}>腔长与波长控制</div>
          <div className="sim-slider-row">
            <label htmlFor="res-length-slider" className="sim-slider-label">
              <span>腔长 L</span>
              <strong className="mono">{params.cavityLengthMm.toFixed(0)} mm</strong>
            </label>
            <input
              id="res-length-slider"
              data-testid="res-length-slider"
              type="range"
              min={100}
              max={2500}
              step={5}
              value={params.cavityLengthMm}
              onChange={(e) =>
                setParams((p) => ({ ...p, cavityLengthMm: Number(e.target.value) || 500 }))
              }
            />
          </div>

          <div className="sim-slider-row">
            <label className="sim-slider-label">
              <span>激光波长 λ</span>
              <strong className="mono">{params.wavelengthNm} nm</strong>
            </label>
            <input
              type="range"
              min={300}
              max={2000}
              step={0.1}
              value={Math.min(2000, params.wavelengthNm)}
              onChange={(e) =>
                setParams((p) => ({ ...p, wavelengthNm: Number(e.target.value) || 1064 }))
              }
            />
          </div>

          <div style={styles.inline2}>
            <label style={styles.fieldItem}>
              <span>精确输入 L (mm)</span>
              <input
                type="number"
                className="input"
                min={20}
                max={10000}
                value={params.cavityLengthMm}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    cavityLengthMm: Math.max(20, Number(e.target.value) || 500),
                  }))
                }
                style={styles.numInput}
              />
            </label>
            <label style={styles.fieldItem}>
              <span>精确输入 λ (nm)</span>
              <input
                type="number"
                className="input"
                min={150}
                max={15000}
                step="0.1"
                value={params.wavelengthNm}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    wavelengthNm: Math.max(150, Number(e.target.value) || 1064),
                  }))
                }
                style={styles.numInput}
              />
            </label>
          </div>
        </div>

        {/* Mirror R1, R2 Controls */}
        <div className="sim-controls">
          <div style={styles.controlHeader}>腔镜曲率半径 (正=凹面朝腔内, 负=凸面, ∞=平面)</div>

          <div style={styles.mirrorBox}>
            <div style={styles.mirrorHeader}>
              <span>M1 曲率半径 R₁: <strong className="mono">{params.R1Mm === null ? '∞ (平面)' : `${params.R1Mm} mm`}</strong></span>
              <label style={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={params.R1Mm === null}
                  onChange={(e) =>
                    setParams((p) => ({ ...p, R1Mm: e.target.checked ? null : 800 }))
                  }
                />
                平面镜 (∞)
              </label>
            </div>
            {params.R1Mm !== null && (
              <div style={styles.mirrorInputs}>
                <input
                  type="range"
                  min={-3000}
                  max={3000}
                  step={20}
                  value={params.R1Mm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setParams((p) => ({ ...p, R1Mm: Math.abs(val) < 40 ? (val >= 0 ? 50 : -50) : val }));
                  }}
                  style={{ flex: 1 }}
                />
                <input
                  type="number"
                  className="input"
                  value={params.R1Mm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isFinite(val) && Math.abs(val) >= 10) {
                      setParams((p) => ({ ...p, R1Mm: val }));
                    }
                  }}
                  style={{ ...styles.numInput, width: 82 }}
                />
              </div>
            )}
          </div>

          <div style={styles.mirrorBox}>
            <div style={styles.mirrorHeader}>
              <span>M2 曲率半径 R₂: <strong className="mono">{params.R2Mm === null ? '∞ (平面)' : `${params.R2Mm} mm`}</strong></span>
              <label style={styles.checkLabel}>
                <input
                  type="checkbox"
                  checked={params.R2Mm === null}
                  onChange={(e) =>
                    setParams((p) => ({ ...p, R2Mm: e.target.checked ? null : 1000 }))
                  }
                />
                平面镜 (∞)
              </label>
            </div>
            {params.R2Mm !== null && (
              <div style={styles.mirrorInputs}>
                <input
                  type="range"
                  min={-3000}
                  max={3000}
                  step={20}
                  value={params.R2Mm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setParams((p) => ({ ...p, R2Mm: Math.abs(val) < 40 ? (val >= 0 ? 50 : -50) : val }));
                  }}
                  style={{ flex: 1 }}
                />
                <input
                  type="number"
                  className="input"
                  value={params.R2Mm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isFinite(val) && Math.abs(val) >= 10) {
                      setParams((p) => ({ ...p, R2Mm: val }));
                    }
                  }}
                  style={{ ...styles.numInput, width: 82 }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Optional Rod & Internal Lens */}
        <div className="sim-controls">
          <div style={styles.controlHeader}>腔内光学元件（介质棒 / 热透镜）</div>

          <div style={styles.mirrorBox}>
            <label style={styles.checkLabel}>
              <input
                type="checkbox"
                checked={hasRod}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    rodLengthMm: e.target.checked ? 90 : 0,
                    rodIndex: p.rodIndex ?? 1.8,
                  }))
                }
              />
              包含激光工作物质介质棒 (l, n)
            </label>
            {hasRod && (
              <div style={styles.inline2}>
                <label style={styles.fieldItem}>
                  <span>棒长 l (mm)</span>
                  <input
                    type="number"
                    className="input"
                    min={1}
                    max={Math.max(2, params.cavityLengthMm - 10)}
                    value={params.rodLengthMm ?? 90}
                    onChange={(e) =>
                      setParams((p) => ({ ...p, rodLengthMm: Math.max(1, Number(e.target.value) || 0) }))
                    }
                    style={styles.numInput}
                  />
                </label>
                <label style={styles.fieldItem}>
                  <span>折射率 n</span>
                  <input
                    type="number"
                    className="input"
                    step="0.05"
                    min={1}
                    max={4}
                    value={params.rodIndex ?? 1.8}
                    onChange={(e) =>
                      setParams((p) => ({ ...p, rodIndex: Math.max(1, Number(e.target.value) || 1.8) }))
                    }
                    style={styles.numInput}
                  />
                </label>
              </div>
            )}
          </div>

          <div style={styles.mirrorBox}>
            <label style={styles.checkLabel}>
              <input
                type="checkbox"
                checked={hasLens}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    internalLensFocalMm: e.target.checked ? 400 : null,
                    internalLensDistFromM1Mm: p.internalLensDistFromM1Mm ?? p.cavityLengthMm / 2,
                  }))
                }
              />
              包含腔内薄透镜 / 热透镜 (f, d₁)
            </label>
            {hasLens && (
              <div style={styles.inline2}>
                <label style={styles.fieldItem}>
                  <span>焦距 f (mm)</span>
                  <input
                    type="number"
                    className="input"
                    value={params.internalLensFocalMm ?? 400}
                    onChange={(e) =>
                      setParams((p) => ({
                        ...p,
                        internalLensFocalMm: Number(e.target.value) || 400,
                      }))
                    }
                    style={styles.numInput}
                  />
                </label>
                <label style={styles.fieldItem}>
                  <span>距 M1 距离 d₁ (mm)</span>
                  <input
                    type="number"
                    className="input"
                    min={1}
                    max={Math.max(2, effL - 1)}
                    value={params.internalLensDistFromM1Mm ?? 300}
                    onChange={(e) =>
                      setParams((p) => ({
                        ...p,
                        internalLensDistFromM1Mm: Math.max(1, Number(e.target.value) || 300),
                      }))
                    }
                    style={styles.numInput}
                  />
                </label>
              </div>
            )}
          </div>

          <div style={styles.matrixBox}>
            <div style={styles.matrixTitle}>单程往返传输矩阵 M_rt (M1 出发向右为参考面)</div>
            <div style={styles.matrixGrid}>
              <span>A = {safeFmt(analysis.roundTripMatrix[0][0], 4)}</span>
              <span>B = {safeFmt(analysis.roundTripMatrix[0][1], 2)} mm</span>
              <span>C = {safeFmt(analysis.roundTripMatrix[1][0], 6)} mm⁻¹</span>
              <span>D = {safeFmt(analysis.roundTripMatrix[1][1], 4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  headerBar: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    margin: 0,
    fontSize: '1.05rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  subtitle: {
    marginTop: 4,
    fontSize: '0.84rem',
    color: 'var(--text-secondary)',
  },
  presetBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  labelInline: {
    fontSize: '0.84rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    whiteSpace: 'nowrap',
  },
  select: {
    width: 'auto',
    minWidth: 190,
    fontWeight: 600,
  },
  readoutGrid: {
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
  },
  readoutSub: {
    marginTop: 2,
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    fontVariantNumeric: 'tabular-nums',
  },
  chartsRow: {
    display: 'grid',
    gridTemplateColumns: 'minmax(270px, 1fr) minmax(340px, 1.5fr)',
    gap: 12,
  },
  chartHeader: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  chartTitle: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  hintText: {
    fontSize: '0.76rem',
    color: 'var(--text-muted)',
  },
  controlsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 12,
  },
  controlHeader: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  inline2: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 8,
  },
  fieldItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    fontSize: '0.76rem',
    color: 'var(--text-muted)',
  },
  numInput: {
    padding: '4px 6px',
    fontSize: '0.82rem',
    fontVariantNumeric: 'tabular-nums',
  },
  mirrorBox: {
    padding: '8px 10px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 8,
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  mirrorHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.82rem',
    color: 'var(--text-secondary)',
  },
  mirrorInputs: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  checkLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
  },
  matrixBox: {
    padding: '8px 10px',
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 8,
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
  },
  matrixTitle: {
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 4,
  },
  matrixGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 4,
    fontFamily: 'var(--font-mono)',
    fontVariantNumeric: 'tabular-nums',
  },
};

export default ResonatorSimulator;
