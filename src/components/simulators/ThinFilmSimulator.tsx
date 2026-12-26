import React, { useEffect, useMemo, useState } from 'react';
import type {
  SimulatorPreset,
  ThinFilmPresetLayer,
  ThinFilmPresetParams,
} from '../../types/curriculum';
import {
  computeAdmittanceLocus,
  computeHighReflectorBandwidth,
  computeIncoherentPlateTransmittance,
  computeQuarterWaveBrewsterAngleDeg,
  evaluateThinFilmAtWavelength,
  qwotToPhysicalNm,
  sweepThinFilmSpectrum,
  type PolarizationMode,
  type ThinFilmStackInput,
} from '../../physics';
import { MathText } from '../MathText';

export interface ThinFilmSimulatorProps {
  activePreset: SimulatorPreset | null;
  onSelectPreset?: (preset: SimulatorPreset) => void;
}

interface BuiltInThinFilmPreset {
  label: string;
  description: string;
  params: ThinFilmPresetParams;
}

function effQwotNm(lambda0Nm: number, n: number, n0: number, angleDeg: number): number {
  const sinT = n0 * Math.sin((angleDeg * Math.PI) / 180);
  const nz = Math.sqrt(Math.max(0.01, n * n - sinT * sinT));
  return lambda0Nm / (4 * nz);
}

export const THIN_FILM_BUILTIN_PRESETS: BuiltInThinFilmPreset[] = [
  {
    label: '单层 MgF2 AR',
    description: 'HW2 计算1：K9 玻璃 ($n_s=1.52$) 单层 $\\lambda_0/4$ 增透膜 ($n_1=1.38$)',
    params: {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 0,
      wavelengthMinNm: 380,
      wavelengthMaxNm: 780,
      probeWavelengthNm: 550,
      polarization: 'avg',
      layers: [
        {
          name: 'MgF2 (λ0/4)',
          n: 1.38,
          k: 0,
          physicalThicknessNm: 550 / (4 * 1.38),
        },
      ],
    },
  },
  {
    label: '理想零反射 AR',
    description: '单层理想折射率匹配 $n_1=\\sqrt{n_0 n_s}\\approx 1.2329$，中心波长 $R=0$',
    params: {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 0,
      wavelengthMinNm: 380,
      wavelengthMaxNm: 780,
      probeWavelengthNm: 550,
      polarization: 'avg',
      layers: [
        {
          name: '理想匹配层 √(n0·ns)',
          n: Math.sqrt(1.52),
          k: 0,
          physicalThicknessNm: 550 / (4 * Math.sqrt(1.52)),
        },
      ],
    },
  },
  {
    label: 'HW2 三层 S|M2HL|A',
    description: '作业2计算2：经典三层 V/W 型增透膜 $S|M\\,2H\\,L|A$（入射侧顺序 $[L,2H,M]$）',
    params: {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 0,
      wavelengthMinNm: 380,
      wavelengthMaxNm: 780,
      probeWavelengthNm: 530,
      polarization: 'avg',
      layers: [
        { name: 'L · MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 530 / (4 * 1.38) },
        { name: '2H · ZrO2 (λ0/2)', n: 2.0, k: 0, physicalThicknessNm: 530 / (2 * 2.0) },
        { name: 'M · Al2O3 (λ0/4)', n: 1.62, k: 0, physicalThicknessNm: 530 / (4 * 1.62) },
      ],
    },
  },
  {
    label: 'HW2 四层宽带 AR',
    description: '作业2计算3：$S|\\mathrm{SiO_2}(\\lambda/4)\\,\\mathrm{Al_2O_3}(\\lambda/4)\\,\\mathrm{ZrO_2}(\\lambda/2)\\,\\mathrm{MgF_2}(\\lambda/4)|A$',
    params: {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 0,
      wavelengthMinNm: 380,
      wavelengthMaxNm: 780,
      probeWavelengthNm: 550,
      polarization: 'avg',
      layers: [
        { name: 'MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) },
        { name: 'ZrO2 (λ0/2)', n: 2.0, k: 0, physicalThicknessNm: 550 / (2 * 2.0) },
        { name: 'Al2O3 (λ0/4)', n: 1.62, k: 0, physicalThicknessNm: 550 / (4 * 1.62) },
        { name: 'SiO2 (λ0/4)', n: 1.46, k: 0, physicalThicknessNm: 550 / (4 * 1.46) },
      ],
    },
  },
  {
    label: 'HW3 高反膜 G|(HL)^3H|A',
    description: '作业3计算2：7层四分之一波长介质高反堆 ($n_H=2.35, n_L=1.38, \\lambda_0=600\\text{ nm}$)',
    params: {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 0,
      wavelengthMinNm: 400,
      wavelengthMaxNm: 850,
      probeWavelengthNm: 600,
      polarization: 'avg',
      layers: [
        { name: 'H1 · ZnS (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
        { name: 'L2 · MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 600 / (4 * 1.38) },
        { name: 'H3 · ZnS (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
        { name: 'L4 · MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 600 / (4 * 1.38) },
        { name: 'H5 · ZnS (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
        { name: 'L6 · MgF2 (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 600 / (4 * 1.38) },
        { name: 'H7 · ZnS (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 600 / (4 * 2.35) },
      ],
    },
  },
  {
    label: '45° 偏振分束条件',
    description: '胶合棱镜 Macleod 布儒斯特偏振分束膜 ($n_0=n_s=1.52, \\theta_0=45^\\circ$, $p$ 透射 $s$ 反射)',
    params: {
      incidentIndex: 1.52,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 45,
      wavelengthMinNm: 420,
      wavelengthMaxNm: 720,
      probeWavelengthNm: 550,
      polarization: 'avg',
      layers: [
        { name: 'H1 (n=2.00)', n: 2.0, k: 0, physicalThicknessNm: effQwotNm(550, 2.0, 1.52, 45) },
        { name: 'L2 (n=1.31)', n: 1.31, k: 0, physicalThicknessNm: effQwotNm(550, 1.31, 1.52, 45) },
        { name: 'H3 (n=2.00)', n: 2.0, k: 0, physicalThicknessNm: effQwotNm(550, 2.0, 1.52, 45) },
        { name: 'L4 (n=1.31)', n: 1.31, k: 0, physicalThicknessNm: effQwotNm(550, 1.31, 1.52, 45) },
        { name: 'H5 (n=2.00)', n: 2.0, k: 0, physicalThicknessNm: effQwotNm(550, 2.0, 1.52, 45) },
        { name: 'L6 (n=1.31)', n: 1.31, k: 0, physicalThicknessNm: effQwotNm(550, 1.31, 1.52, 45) },
        { name: 'H7 (n=2.00)', n: 2.0, k: 0, physicalThicknessNm: effQwotNm(550, 2.0, 1.52, 45) },
      ],
    },
  },
  {
    label: 'F-P 窄带滤光片',
    description: '全介质 Fabry-Pérot 单腔带通滤光片 $G|(HL)^2\\,2H\\,(LH)^2|A$ ($\\lambda_0=550\\text{ nm}$)',
    params: {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      substrateK: 0,
      angleDeg: 0,
      wavelengthMinNm: 450,
      wavelengthMaxNm: 650,
      probeWavelengthNm: 550,
      polarization: 'avg',
      layers: [
        { name: 'H (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 550 / (4 * 2.35) },
        { name: 'L (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) },
        { name: 'H (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 550 / (4 * 2.35) },
        { name: 'L (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) },
        { name: '间隔层 2H (λ0/2)', n: 2.35, k: 0, physicalThicknessNm: 550 / (2 * 2.35) },
        { name: 'L (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) },
        { name: 'H (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 550 / (4 * 2.35) },
        { name: 'L (λ0/4)', n: 1.38, k: 0, physicalThicknessNm: 550 / (4 * 1.38) },
        { name: 'H (λ0/4)', n: 2.35, k: 0, physicalThicknessNm: 550 / (4 * 2.35) },
      ],
    },
  },
];

function cloneParams(params: ThinFilmPresetParams): ThinFilmPresetParams {
  return {
    ...params,
    layers: params.layers.map((l) => ({ ...l })),
  };
}

const LAYER_COLORS = [
  '#38bdf8',
  '#fbbf24',
  '#34d399',
  '#a78bfa',
  '#fb7185',
  '#22d3ee',
  '#f97316',
  '#818cf8',
  '#4ade80',
];

function finiteOr(v: number | undefined | null, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function safeFmtNum(v: number, digits: number): string {
  return Number.isFinite(v) ? v.toFixed(digits) : '--';
}

function safeFmtPct(v: number, digits: number): string {
  return Number.isFinite(v) ? `${(v * 100).toFixed(digits)}%` : '--';
}

function formatComplexStr(c: { re: number; im: number }): string {
  if (!Number.isFinite(c.re) || !Number.isFinite(c.im)) {
    return '--';
  }
  const re = c.re.toFixed(4);
  const imAbs = Math.abs(c.im).toFixed(4);
  const sign = c.im >= 0 ? '+' : '-';
  return `${re} ${sign} ${imAbs}i`;
}

export const ThinFilmSimulator: React.FC<ThinFilmSimulatorProps> = ({
  activePreset,
  onSelectPreset,
}) => {
  const [params, setParams] = useState<ThinFilmPresetParams>(() =>
    activePreset?.simulatorId === 'thin-film-spectrum'
      ? cloneParams(activePreset.params)
      : cloneParams(THIN_FILM_BUILTIN_PRESETS[0].params)
  );
  const [selectedPresetKey, setSelectedPresetKey] = useState<string>(() => {
    if (activePreset?.simulatorId === 'thin-film-spectrum') {
      const matched = THIN_FILM_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      return matched ? matched.label : '__external__';
    }
    return THIN_FILM_BUILTIN_PRESETS[0].label;
  });
  const [externalLabel, setExternalLabel] = useState<string | null>(
    activePreset?.simulatorId === 'thin-film-spectrum' ? activePreset.label : null
  );
  const [qwotRefNm, setQwotRefNm] = useState<number>(() =>
    activePreset?.simulatorId === 'thin-film-spectrum'
      ? activePreset.params.probeWavelengthNm
      : THIN_FILM_BUILTIN_PRESETS[0].params.probeWavelengthNm
  );
  const [locusPol, setLocusPol] = useState<'s' | 'p'>('s');

  useEffect(() => {
    if (activePreset && activePreset.simulatorId === 'thin-film-spectrum') {
      setParams(cloneParams(activePreset.params));
      setQwotRefNm(activePreset.params.probeWavelengthNm);
      const matched = THIN_FILM_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      if (matched) {
        setSelectedPresetKey(matched.label);
        setExternalLabel(null);
      } else {
        setSelectedPresetKey('__external__');
        setExternalLabel(activePreset.label);
      }
      if (activePreset.params.polarization === 'p') {
        setLocusPol('p');
      } else {
        setLocusPol('s');
      }
    }
  }, [activePreset]);

  const handlePresetSelect = (value: string) => {
    if (value === '__external__' && activePreset?.simulatorId === 'thin-film-spectrum') {
      setSelectedPresetKey('__external__');
      setParams(cloneParams(activePreset.params));
      return;
    }
    const found = THIN_FILM_BUILTIN_PRESETS.find((p) => p.label === value);
    if (!found) return;
    setSelectedPresetKey(found.label);
    setExternalLabel(null);
    const next = cloneParams(found.params);
    setParams(next);
    setQwotRefNm(next.probeWavelengthNm);
    setLocusPol(next.polarization === 'p' ? 'p' : 's');
    onSelectPreset?.({
      simulatorId: 'thin-film-spectrum',
      label: found.label,
      params: next,
    });
  };

  const stackInput: ThinFilmStackInput = useMemo(
    () => ({
      incidentIndex: Math.max(0.1, finiteOr(params.incidentIndex, 1.0)),
      substrateIndex: Math.max(0.1, finiteOr(params.substrateIndex, 1.52)),
      substrateK: Math.max(0, finiteOr(params.substrateK, 0)),
      angleDeg: Math.min(89.5, Math.max(0, finiteOr(params.angleDeg, 0))),
      layers: params.layers.map((l, idx) => ({
        id: `layer-${idx}`,
        name: l.name,
        n: Math.max(0.05, finiteOr(l.n, 1.38)),
        k: Math.max(0, finiteOr(l.k, 0)),
        physicalThicknessNm: Math.max(0, finiteOr(l.physicalThicknessNm, 0)),
      })),
    }),
    [params]
  );

  const rawMin = finiteOr(params.wavelengthMinNm, 380);
  const rawMax = finiteOr(params.wavelengthMaxNm, 780);
  const rawProbe = finiteOr(params.probeWavelengthNm, 550);
  const safeMinNm = Math.max(150, Math.min(rawMin, rawMax - 20));
  const safeMaxNm = Math.max(safeMinNm + 20, rawMax);
  const safeProbeNm = Math.min(safeMaxNm, Math.max(safeMinNm, rawProbe));

  const spectrum = useMemo(() => {
    const span = safeMaxNm - safeMinNm;
    const step = Math.max(0.5, span / 220);
    return sweepThinFilmSpectrum(stackInput, safeMinNm, safeMaxNm, step, params.polarization);
  }, [stackInput, safeMinNm, safeMaxNm, params.polarization]);

  const probePoint = useMemo(
    () => evaluateThinFilmAtWavelength(stackInput, safeProbeNm, params.polarization),
    [stackInput, safeProbeNm, params.polarization]
  );

  const plateTransmittance = useMemo(
    () =>
      computeIncoherentPlateTransmittance(
        probePoint.R,
        probePoint.T,
        stackInput.incidentIndex,
        stackInput.substrateIndex,
        stackInput.angleDeg,
        params.polarization
      ),
    [probePoint.R, probePoint.T, stackInput, params.polarization]
  );

  const locus = useMemo(
    () => computeAdmittanceLocus(stackInput, safeProbeNm, locusPol, 36),
    [stackInput, safeProbeNm, locusPol]
  );

  const indexPair = useMemo(() => {
    const ns = params.layers.map((l) => l.n).filter((n) => Number.isFinite(n) && n > 0);
    if (ns.length < 2) return null;
    const nH = Math.max(...ns);
    const nL = Math.min(...ns);
    if (nH - nL < 0.05) return null;
    return {
      nH,
      nL,
      hr: computeHighReflectorBandwidth(nH, nL, safeProbeNm, 1),
      brewster: computeQuarterWaveBrewsterAngleDeg(stackInput.incidentIndex, nH, nL),
    };
  }, [params.layers, safeProbeNm, stackInput.incidentIndex]);

  const updateLayer = (index: number, patch: Partial<ThinFilmPresetLayer>) => {
    setParams((prev) => ({
      ...prev,
      layers: prev.layers.map((l, i) => (i === index ? { ...l, ...patch } : l)),
    }));
  };

  const addLayer = () => {
    const n = 1.38;
    setParams((prev) => ({
      ...prev,
      layers: [
        ...prev.layers,
        {
          name: `Layer ${prev.layers.length + 1}`,
          n,
          k: 0,
          physicalThicknessNm: qwotToPhysicalNm(1, n, qwotRefNm),
        },
      ],
    }));
  };

  const removeLayer = (index: number) => {
    setParams((prev) => ({
      ...prev,
      layers: prev.layers.filter((_, i) => i !== index),
    }));
  };

  // Spectrum SVG coordinates
  const specW = 640;
  const specH = 290;
  const padL = 48;
  const padR = 20;
  const padT = 20;
  const padB = 38;
  const plotW = specW - padL - padR;
  const plotH = specH - padT - padB;

  const xSpec = (wl: number) => {
    const span = safeMaxNm - safeMinNm;
    if (!Number.isFinite(wl) || !Number.isFinite(span) || span <= 0) return padL;
    return padL + ((wl - safeMinNm) / span) * plotW;
  };
  const ySpec = (val: number) => {
    const safeVal = Number.isFinite(val) ? Math.min(1, Math.max(0, val)) : 0;
    return padT + (1 - safeVal) * plotH;
  };

  const buildPolyline = (accessor: (pt: (typeof spectrum)[number]) => number) =>
    spectrum
      .filter((pt) => Number.isFinite(pt.wavelengthNm) && Number.isFinite(accessor(pt)))
      .map((pt) => `${xSpec(pt.wavelengthNm).toFixed(2)},${ySpec(accessor(pt)).toFixed(2)}`)
      .join(' ');

  // Admittance Locus SVG coordinates
  const locW = 360;
  const locH = 290;
  const locPad = 36;
  const locusBounds = useMemo(() => {
    let minRe = Math.min(0, stackInput.incidentIndex, stackInput.substrateIndex);
    let maxRe = Math.max(2, stackInput.incidentIndex, stackInput.substrateIndex);
    let minIm = -1;
    let maxIm = 1;
    for (const pt of locus) {
      if (Number.isFinite(pt.realY) && Number.isFinite(pt.imagY)) {
        const r = Math.max(-25, Math.min(25, pt.realY));
        const im = Math.max(-25, Math.min(25, pt.imagY));
        if (r < minRe) minRe = r;
        if (r > maxRe) maxRe = r;
        if (im < minIm) minIm = im;
        if (im > maxIm) maxIm = im;
      }
    }
    const spanRe = Math.max(1.2, maxRe - minRe);
    const spanIm = Math.max(1.2, maxIm - minIm);
    const span = Math.max(spanRe, spanIm) * 1.18;
    const centerRe = (minRe + maxRe) / 2;
    const centerIm = (minIm + maxIm) / 2;
    return {
      minRe: centerRe - span / 2,
      maxRe: centerRe + span / 2,
      minIm: centerIm - span / 2,
      maxIm: centerIm + span / 2,
      span,
    };
  }, [locus, stackInput.incidentIndex, stackInput.substrateIndex]);

  const xLoc = (re: number) => {
    if (!Number.isFinite(re) || !Number.isFinite(locusBounds.span) || locusBounds.span <= 0) {
      return locW / 2;
    }
    return (
      locPad +
      ((Math.max(locusBounds.minRe, Math.min(locusBounds.maxRe, re)) - locusBounds.minRe) /
        locusBounds.span) *
        (locW - 2 * locPad)
    );
  };
  const yLoc = (im: number) => {
    if (!Number.isFinite(im) || !Number.isFinite(locusBounds.span) || locusBounds.span <= 0) {
      return locH / 2;
    }
    return (
      locH -
      locPad -
      ((Math.max(locusBounds.minIm, Math.min(locusBounds.maxIm, im)) - locusBounds.minIm) /
        locusBounds.span) *
        (locH - 2 * locPad)
    );
  };

  const locusByLayer = useMemo(() => {
    const groups: Map<number, typeof locus> = new Map();
    for (const pt of locus) {
      if (pt.layerIndex < 0) continue;
      if (!Number.isFinite(pt.realY) || !Number.isFinite(pt.imagY)) continue;
      const arr = groups.get(pt.layerIndex) ?? [];
      arr.push(pt);
      groups.set(pt.layerIndex, arr);
    }
    return Array.from(groups.entries());
  }, [locus]);

  const activeDescription =
    THIN_FILM_BUILTIN_PRESETS.find((p) => p.label === selectedPresetKey)?.description ??
    (externalLabel ? `课程关联预设：${externalLabel}` : '自定义膜系参数');

  const finalAdmittance =
    locusPol === 'p' ? probePoint.admittanceP : probePoint.admittanceS;

  return (
    <div style={styles.container}>
      <div className="sim-canvas-wrap" style={styles.headerBar}>
        <div>
          <h3 style={styles.title}>光学薄膜特征矩阵仿真实验室 (TMM &amp; 导纳轨迹)</h3>
          <div style={styles.subtitle}>
            <MathText text={activeDescription} />
          </div>
        </div>
        <div style={styles.presetBox}>
          <label htmlFor="tf-preset-select" style={styles.labelInline}>
            课程预设膜系
          </label>
          <select
            id="tf-preset-select"
            data-testid="sim-preset-select"
            className="select"
            value={selectedPresetKey}
            onChange={(e) => handlePresetSelect(e.target.value)}
            style={styles.select}
          >
            {externalLabel && selectedPresetKey === '__external__' && (
              <option value="__external__">题目预设: {externalLabel}</option>
            )}
            {THIN_FILM_BUILTIN_PRESETS.map((p) => (
              <option key={p.label} value={p.label}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live Readout Strip */}
      <div className="sim-readout-grid" style={styles.readoutGrid}>
        <div className="sim-readout-item">
          <div className="sim-readout-key">反射率 R ({params.polarization.toUpperCase()})</div>
          <div
            data-testid="tf-readout-R"
            className="sim-readout-val"
            style={{ color: 'var(--accent-cyan)', fontSize: '1.18rem' }}
          >
            {safeFmtPct(probePoint.R, 4)}
          </div>
          <div style={styles.readoutSub}>
            Rs={safeFmtPct(probePoint.Rs, 2)} · Rp={safeFmtPct(probePoint.Rp, 2)}
          </div>
        </div>

        <div className="sim-readout-item">
          <div className="sim-readout-key">透射率 T ({params.polarization.toUpperCase()})</div>
          <div
            data-testid="tf-readout-T"
            className="sim-readout-val"
            style={{ color: 'var(--accent-emerald)', fontSize: '1.18rem' }}
          >
            {safeFmtPct(probePoint.T, 4)}
          </div>
          <div style={styles.readoutSub}>
            吸收率 A={safeFmtPct(probePoint.A, 4)}
          </div>
        </div>

        <div className="sim-readout-item">
          <div className="sim-readout-key">等效导纳 Y ({locusPol.toUpperCase()}) &amp; 反射相移</div>
          <div
            className="sim-readout-val"
            style={{ color: 'var(--text-primary)', fontSize: '0.96rem' }}
          >
            {formatComplexStr(finalAdmittance)}
          </div>
          <div style={styles.readoutSub}>
            φs={safeFmtNum((probePoint.reflectionPhaseS * 180) / Math.PI, 1)}° · φp=
            {safeFmtNum((probePoint.reflectionPhaseP * 180) / Math.PI, 1)}°
          </div>
        </div>

        <div className="sim-readout-item">
          <div className="sim-readout-key">平板非相干总透射率 / 高反带宽</div>
          <div
            className="sim-readout-val"
            style={{ color: 'var(--accent-violet)', fontSize: '0.92rem' }}
          >
            单面 {safeFmtPct(plateTransmittance.singleSideT, 2)} · 双面{' '}
            {safeFmtPct(plateTransmittance.doubleSideT, 2)}
          </div>
          <div style={styles.readoutSub}>
            {indexPair
              ? `2Δg=${safeFmtNum(indexPair.hr.wavenumberWidth, 4)} · Δλ≈${safeFmtNum(indexPair.hr.wavelengthWidthExactNm, 1)}nm${
                  indexPair.brewster !== null ? ` · θB=${safeFmtNum(indexPair.brewster, 2)}°` : ''
                }`
              : `探测 λ=${safeFmtNum(safeProbeNm, 0)} nm, θ0=${safeFmtNum(params.angleDeg, 1)}°`}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={styles.chartsRow}>
        <div className="sim-canvas-wrap">
          <div style={styles.chartHeader}>
            <span style={styles.chartTitle}>R / T / A 光谱曲线 ({safeMinNm.toFixed(0)}–{safeMaxNm.toFixed(0)} nm)</span>
            <div style={styles.legendRow}>
              <span style={{ ...styles.legendItem, color: '#38bdf8' }}>● R_s (TE)</span>
              <span style={{ ...styles.legendItem, color: '#fbbf24' }}>● R_p (TM)</span>
              <span style={{ ...styles.legendItem, color: '#f1f5f9' }}>● R_avg</span>
              <span style={{ ...styles.legendItem, color: '#34d399' }}>● T ({params.polarization})</span>
              {probePoint.A > 1e-4 && (
                <span style={{ ...styles.legendItem, color: '#fb7185' }}>● A</span>
              )}
            </div>
          </div>
          <svg
            viewBox={`0 0 ${specW} ${specH}`}
            className="sim-svg"
            role="img"
            aria-label="Thin film reflectance and transmittance spectrum"
          >
            {[0, 0.25, 0.5, 0.75, 1].map((v) => {
              const y = ySpec(v);
              return (
                <g key={v}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={specW - padR}
                    y2={y}
                    stroke="#1e293b"
                    strokeDasharray={v === 0 || v === 1 ? undefined : '3,3'}
                  />
                  <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#94a3b8">
                    {(v * 100).toFixed(0)}%
                  </text>
                </g>
              );
            })}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const wl = safeMinNm + frac * (safeMaxNm - safeMinNm);
              const x = xSpec(wl);
              return (
                <g key={frac}>
                  <line x1={x} y1={padT} x2={x} y2={specH - padB} stroke="#1e293b" strokeDasharray="3,3" />
                  <text x={x} y={specH - padB + 16} textAnchor="middle" fontSize="11" fill="#94a3b8">
                    {wl.toFixed(0)}
                  </text>
                </g>
              );
            })}
            <text x={padL + plotW / 2} y={specH - 4} textAnchor="middle" fontSize="11" fill="#cbd5e1">
              波长 λ (nm)
            </text>

            {/* Curves */}
            <polyline fill="none" stroke="#34d399" strokeWidth="2.0" points={buildPolyline((p) => p.T)} />
            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth={params.polarization === 's' ? 2.5 : 1.5}
              strokeOpacity={params.polarization === 's' ? 1 : 0.7}
              points={buildPolyline((p) => p.Rs)}
            />
            <polyline
              fill="none"
              stroke="#fbbf24"
              strokeWidth={params.polarization === 'p' ? 2.5 : 1.5}
              strokeOpacity={params.polarization === 'p' ? 1 : 0.7}
              points={buildPolyline((p) => p.Rp)}
            />
            <polyline
              fill="none"
              stroke="#f1f5f9"
              strokeWidth={params.polarization === 'avg' ? 2.3 : 1.2}
              strokeDasharray={params.polarization === 'avg' ? undefined : '4,3'}
              points={buildPolyline((p) => (p.Rs + p.Rp) / 2)}
            />
            {spectrum.some((p) => p.A > 1e-4) && (
              <polyline fill="none" stroke="#fb7185" strokeWidth="1.6" points={buildPolyline((p) => p.A)} />
            )}

            {/* Probe cursor */}
            {Number.isFinite(safeProbeNm) && (
              <>
                <line
                  x1={xSpec(safeProbeNm)}
                  y1={padT}
                  x2={xSpec(safeProbeNm)}
                  y2={specH - padB}
                  stroke="#a78bfa"
                  strokeWidth="1.4"
                  strokeDasharray="5,4"
                />
                {Number.isFinite(probePoint.R) && (
                  <circle cx={xSpec(safeProbeNm)} cy={ySpec(probePoint.R)} r="4.5" fill="#38bdf8" stroke="#0a1020" strokeWidth="1.5" />
                )}
                {Number.isFinite(probePoint.T) && (
                  <circle cx={xSpec(safeProbeNm)} cy={ySpec(probePoint.T)} r="4.5" fill="#34d399" stroke="#0a1020" strokeWidth="1.5" />
                )}
              </>
            )}
          </svg>
        </div>

        <div className="sim-canvas-wrap">
          <div style={styles.chartHeader}>
            <span style={styles.chartTitle}>复平面导纳轨迹图 (Re Y, Im Y)</span>
            <div style={styles.btnGroup}>
              {(['s', 'p'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setLocusPol(p)}
                  style={locusPol === p ? styles.miniBtnActive : styles.miniBtn}
                >
                  {p.toUpperCase()} 偏振
                </button>
              ))}
            </div>
          </div>
          <svg
            viewBox={`0 0 ${locW} ${locH}`}
            className="sim-svg"
            role="img"
            aria-label="Complex admittance locus"
          >
            <line x1={locPad} y1={yLoc(0)} x2={locW - locPad} y2={yLoc(0)} stroke="#334155" strokeWidth="1.2" />
            <line x1={xLoc(0)} y1={locPad} x2={xLoc(0)} y2={locH - locPad} stroke="#334155" strokeWidth="1.2" />
            <text x={locW - locPad + 4} y={yLoc(0) + 4} fontSize="11" fill="#94a3b8">Re</text>
            <text x={xLoc(0) + 5} y={locPad - 6} fontSize="11" fill="#94a3b8">Im</text>

            {locusByLayer.map(([layerIdx, pts]) => {
              const color = LAYER_COLORS[layerIdx % LAYER_COLORS.length];
              const poly = pts.map((pt) => `${xLoc(pt.realY).toFixed(2)},${yLoc(pt.imagY).toFixed(2)}`).join(' ');
              const lastPt = pts[pts.length - 1];
              return (
                <g key={layerIdx}>
                  <polyline fill="none" stroke={color} strokeWidth="2.3" points={poly} />
                  {lastPt && (
                    <circle cx={xLoc(lastPt.realY)} cy={yLoc(lastPt.imagY)} r="3.2" fill={color} />
                  )}
                </g>
              );
            })}

            {/* Incident medium n0 target */}
            <circle cx={xLoc(stackInput.incidentIndex)} cy={yLoc(0)} r="5" fill="none" stroke="#34d399" strokeWidth="2" />
            <text x={xLoc(stackInput.incidentIndex)} y={yLoc(0) - 9} textAnchor="middle" fontSize="10.5" fill="#34d399">
              n0={stackInput.incidentIndex.toFixed(2)}
            </text>

            {/* Substrate ns start */}
            <circle cx={xLoc(stackInput.substrateIndex)} cy={yLoc(-(stackInput.substrateK ?? 0))} r="4.5" fill="#cbd5e1" />
            <text x={xLoc(stackInput.substrateIndex)} y={yLoc(-(stackInput.substrateK ?? 0)) + 14} textAnchor="middle" fontSize="10.5" fill="#cbd5e1">
              基底 ns={stackInput.substrateIndex.toFixed(2)}
            </text>

            {/* Final admittance point */}
            {Number.isFinite(finalAdmittance.re) && Number.isFinite(finalAdmittance.im) && (
              <circle
                cx={xLoc(finalAdmittance.re)}
                cy={yLoc(finalAdmittance.im)}
                r="5.2"
                fill="#fb7185"
                stroke="#0a1020"
                strokeWidth="1.5"
              />
            )}
          </svg>
        </div>
      </div>

      {/* Controls Panel */}
      <div style={styles.controlsGrid}>
        <div className="sim-controls">
          <div style={styles.controlHeader}>入射与光谱扫描参数</div>
          <div className="sim-slider-row">
            <label htmlFor="tf-angle-slider" className="sim-slider-label">
              <span>入射角 θ₀</span>
              <strong className="mono">{params.angleDeg.toFixed(1)}°</strong>
            </label>
            <input
              id="tf-angle-slider"
              data-testid="tf-angle-slider"
              type="range"
              min={0}
              max={85}
              step={0.5}
              value={params.angleDeg}
              onChange={(e) =>
                setParams((p) => ({ ...p, angleDeg: parseFloat(e.target.value) || 0 }))
              }
            />
          </div>

          <div className="sim-slider-row">
            <label htmlFor="tf-probe-slider" className="sim-slider-label">
              <span>探测波长 λ</span>
              <strong className="mono">{safeProbeNm.toFixed(0)} nm</strong>
            </label>
            <input
              id="tf-probe-slider"
              type="range"
              min={safeMinNm}
              max={safeMaxNm}
              step={1}
              value={safeProbeNm}
              onChange={(e) =>
                setParams((p) => ({ ...p, probeWavelengthNm: parseFloat(e.target.value) || 550 }))
              }
            />
          </div>

          <div style={styles.inlineFields}>
            <label style={styles.fieldItem}>
              <span>λ_min (nm)</span>
              <input
                type="number"
                className="input"
                min={150}
                max={2000}
                value={params.wavelengthMinNm}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    wavelengthMinNm: Math.max(150, Number(e.target.value) || 380),
                  }))
                }
                style={styles.numInput}
              />
            </label>
            <label style={styles.fieldItem}>
              <span>λ_max (nm)</span>
              <input
                type="number"
                className="input"
                min={200}
                max={2500}
                value={params.wavelengthMaxNm}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    wavelengthMaxNm: Math.max(200, Number(e.target.value) || 780),
                  }))
                }
                style={styles.numInput}
              />
            </label>
            <label style={styles.fieldItem}>
              <span>入射介质 n₀</span>
              <input
                type="number"
                className="input"
                step="0.01"
                min={1}
                max={4}
                value={params.incidentIndex}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    incidentIndex: Math.max(0.5, Number(e.target.value) || 1),
                  }))
                }
                style={styles.numInput}
              />
            </label>
            <label style={styles.fieldItem}>
              <span>基底 n_s</span>
              <input
                type="number"
                className="input"
                step="0.01"
                min={1}
                max={5}
                value={params.substrateIndex}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    substrateIndex: Math.max(0.5, Number(e.target.value) || 1.52),
                  }))
                }
                style={styles.numInput}
              />
            </label>
          </div>

          <div style={styles.polRow}>
            <span style={styles.controlLabel}>主偏振模式:</span>
            <div style={styles.btnGroup}>
              {(
                [
                  { id: 'avg', label: '非偏振 Avg' },
                  { id: 's', label: 's 偏振 (TE)' },
                  { id: 'p', label: 'p 偏振 (TM)' },
                ] as { id: PolarizationMode; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setParams((p) => ({ ...p, polarization: item.id }));
                    if (item.id !== 'avg') setLocusPol(item.id);
                  }}
                  style={params.polarization === item.id ? styles.miniBtnActive : styles.miniBtn}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Layer Stack Editor */}
        <div className="sim-controls">
          <div style={styles.layerHeader}>
            <div>
              <div style={styles.controlHeader}>膜层结构编辑器 (入射介质 n₀ 侧 → 基底 n_s 侧)</div>
              <div style={styles.hintText}>
                注意：课程中 <MathText text="$S|M\\,2H\\,L|A$" /> 从基底写起，特征矩阵乘积顺序为入射侧 $[L, 2H, M]$。
              </div>
            </div>
            <div style={styles.qwotToolbar}>
              <label style={styles.qwotLabel}>
                参考 λ₀(nm):
                <input
                  type="number"
                  className="input"
                  value={qwotRefNm}
                  min={200}
                  max={2000}
                  onChange={(e) => setQwotRefNm(Math.max(200, Number(e.target.value) || 550))}
                  style={{ ...styles.numInput, width: 72, marginLeft: 4 }}
                />
              </label>
              <button type="button" onClick={addLayer} style={styles.addBtn}>
                + 添加膜层
              </button>
            </div>
          </div>

          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>膜层名称</th>
                  <th style={styles.th}>折射率 n</th>
                  <th style={styles.th}>消光 k</th>
                  <th style={styles.th}>物理厚度 d (nm)</th>
                  <th style={styles.th}>光学厚度快捷</th>
                  <th style={styles.th}>操作</th>
                </tr>
              </thead>
              <tbody>
                {params.layers.map((layer, idx) => (
                  <tr key={idx}>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.colorDot,
                          backgroundColor: LAYER_COLORS[idx % LAYER_COLORS.length],
                        }}
                      />
                      {idx + 1}
                    </td>
                    <td style={styles.td}>
                      <input
                        type="text"
                        className="input"
                        value={layer.name}
                        onChange={(e) => updateLayer(idx, { name: e.target.value })}
                        style={{ ...styles.numInput, width: 118 }}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="number"
                        className="input"
                        step="0.01"
                        min={0.1}
                        max={6}
                        value={Number(layer.n.toFixed(4))}
                        onChange={(e) =>
                          updateLayer(idx, { n: Math.max(0.1, Number(e.target.value) || 1) })
                        }
                        style={{ ...styles.numInput, width: 68 }}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="number"
                        className="input"
                        step="0.005"
                        min={0}
                        max={10}
                        value={Number(layer.k.toFixed(4))}
                        onChange={(e) =>
                          updateLayer(idx, { k: Math.max(0, Number(e.target.value) || 0) })
                        }
                        style={{ ...styles.numInput, width: 62 }}
                      />
                    </td>
                    <td style={styles.td}>
                      <input
                        type="number"
                        className="input"
                        step="0.5"
                        min={0}
                        max={5000}
                        value={Number(layer.physicalThicknessNm.toFixed(2))}
                        onChange={(e) =>
                          updateLayer(idx, {
                            physicalThicknessNm: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        style={{ ...styles.numInput, width: 78 }}
                      />
                    </td>
                    <td style={styles.td}>
                      <div style={styles.btnGroup}>
                        <button
                          type="button"
                          onClick={() =>
                            updateLayer(idx, {
                              physicalThicknessNm: qwotToPhysicalNm(1, layer.n, qwotRefNm),
                            })
                          }
                          style={styles.qwotBtn}
                          title="设为 λ0/4"
                        >
                          λ/4
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateLayer(idx, {
                              physicalThicknessNm: qwotToPhysicalNm(2, layer.n, qwotRefNm),
                            })
                          }
                          style={styles.qwotBtn}
                          title="设为 λ0/2"
                        >
                          λ/2
                        </button>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <button
                        type="button"
                        onClick={() => removeLayer(idx)}
                        style={styles.delBtn}
                        aria-label={`删除膜层 ${idx + 1}`}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
  legendRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 10,
    fontSize: '0.76rem',
    fontWeight: 600,
  },
  legendItem: {
    whiteSpace: 'nowrap',
  },
  controlsGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(280px, 1fr) minmax(360px, 1.5fr)',
    gap: 12,
  },
  controlHeader: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  controlLabel: {
    fontSize: '0.84rem',
    color: 'var(--text-secondary)',
  },
  inlineFields: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(60px, 1fr))',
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
  polRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingTop: 4,
  },
  btnGroup: {
    display: 'inline-flex',
    gap: 4,
  },
  miniBtn: {
    padding: '4px 9px',
    fontSize: '0.78rem',
    borderRadius: 6,
    border: '1px solid var(--border-subtle)',
    background: 'var(--bg-elevated)',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontWeight: 600,
  },
  miniBtnActive: {
    padding: '4px 9px',
    fontSize: '0.78rem',
    borderRadius: 6,
    border: '1px solid var(--accent-cyan)',
    background: 'var(--accent-cyan-soft)',
    color: 'var(--accent-cyan)',
    cursor: 'pointer',
    fontWeight: 700,
  },
  layerHeader: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  hintText: {
    fontSize: '0.76rem',
    color: 'var(--text-muted)',
    marginTop: 2,
  },
  qwotToolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  qwotLabel: {
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
  },
  addBtn: {
    padding: '5px 10px',
    fontSize: '0.8rem',
    borderRadius: 6,
    border: '1px solid var(--border-accent)',
    background: 'var(--accent-cyan-soft)',
    color: 'var(--accent-cyan)',
    cursor: 'pointer',
    fontWeight: 600,
  },
  tableWrap: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.8rem',
  },
  th: {
    textAlign: 'left',
    padding: '6px 6px',
    borderBottom: '1px solid var(--border-subtle)',
    color: 'var(--text-muted)',
    fontWeight: 600,
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '5px 6px',
    borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
    verticalAlign: 'middle',
    color: 'var(--text-primary)',
  },
  colorDot: {
    display: 'inline-block',
    width: 8,
    height: 8,
    borderRadius: '50%',
    marginRight: 5,
  },
  qwotBtn: {
    padding: '3px 7px',
    fontSize: '0.74rem',
    borderRadius: 5,
    border: '1px solid var(--border-subtle)',
    background: 'var(--bg-elevated)',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
  },
  delBtn: {
    padding: '3px 7px',
    fontSize: '0.74rem',
    borderRadius: 5,
    border: '1px solid rgba(251, 113, 133, 0.45)',
    background: 'var(--accent-rose-soft)',
    color: '#fecdd3',
    cursor: 'pointer',
  },
};

export default ThinFilmSimulator;
