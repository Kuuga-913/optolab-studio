import React, { useEffect, useMemo, useState } from 'react';
import type {
  GaussianBeamPresetParams,
  LaserGainModePresetParams,
  SimulatorPreset,
} from '../../types/curriculum';
import {
  C_LIGHT,
  computeGainProfile,
  computeGaussianBeamAtZ,
  computeModeLockingParams,
  transformGaussianByThinLens,
} from '../../physics';
import { MathText } from '../MathText';

export interface GaussianGainSimulatorProps {
  subMode: 'gaussian-beam' | 'laser-gain-mode';
  onSubModeChange?: (mode: 'gaussian-beam' | 'laser-gain-mode') => void;
  activePreset: SimulatorPreset | null;
  onSelectPreset?: (preset: SimulatorPreset) => void;
}

interface BuiltInGaussianPreset {
  label: string;
  description: string;
  telescopeMode?: 'none' | 'galilean' | 'keplerian';
  f2Mm?: number;
  params: GaussianBeamPresetParams;
}

export const GAUSSIAN_BUILTIN_PRESETS: BuiltInGaussianPreset[] = [
  {
    label: 'Exam A 基模传输 (1064 nm)',
    description: '期末模拟A计算1：$w_0=0.5\\text{ mm}, \\lambda=1064\\text{ nm}, z=2000\\text{ mm}$ 自由传播',
    telescopeMode: 'none',
    params: {
      w0Mm: 0.5,
      wavelengthNm: 1064,
      s0Mm: 2000,
      lensFocalMm: null,
    },
  },
  {
    label: '薄透镜聚焦 (f=100 mm)',
    description: '基模高斯光束经 $f=100\\text{ mm}$ 聚焦透镜变换：$w_0\', s_0\'$ 随物距 $s_0$ 与焦距 $f$ 变化',
    telescopeMode: 'none',
    params: {
      w0Mm: 1.0,
      wavelengthNm: 632.8,
      s0Mm: 300,
      lensFocalMm: 100,
    },
  },
  {
    label: '倒置伽利略扩束 3×',
    description: '高功率激光首选：$f_1=-50\\text{ mm}$ 凹透镜 + $f_2=+150\\text{ mm}$ 凸透镜，无内部焦点不击穿空气',
    telescopeMode: 'galilean',
    f2Mm: 150,
    params: {
      w0Mm: 0.6,
      wavelengthNm: 1064,
      s0Mm: 120,
      lensFocalMm: -50,
    },
  },
  {
    label: '开普勒扩束 3×',
    description: '$f_1=+50\\text{ mm}$ + $f_2=+150\\text{ mm}$，内部存在共焦实焦点（可加小孔滤波，但高功率易击穿空气）',
    telescopeMode: 'keplerian',
    f2Mm: 150,
    params: {
      w0Mm: 0.6,
      wavelengthNm: 1064,
      s0Mm: 120,
      lensFocalMm: 50,
    },
  },
];

interface BuiltInGainPreset {
  label: string;
  description: string;
  params: LaserGainModePresetParams;
}

export const GAIN_BUILTIN_PRESETS: BuiltInGainPreset[] = [
  {
    label: '均匀加宽稳态钳位 (洛伦兹)',
    description: '洛伦兹线型均匀加宽：稳态时整体增益按比例压低至阈值线 $G_t$，中心频率模式胜出（单纵模趋向）',
    params: {
      broadening: 'homogeneous',
      lineWidthGHz: 1.5,
      cavityOpticalLengthMm: 300,
      pumpRatio: 3.0,
      saturationIntensityRatio: 2.0,
      holeBurnDetuningGHz: 0,
    },
  },
  {
    label: '非均匀加宽烧孔效应 (高斯)',
    description: '多普勒高斯线型：强激光模只消耗速度匹配的原子群，形成烧孔（偏离中心出现 $\\pm\\delta\\nu$ 对称烧孔；中心合为兰姆凹陷）',
    params: {
      broadening: 'inhomogeneous',
      lineWidthGHz: 1.5,
      cavityOpticalLengthMm: 300,
      pumpRatio: 3.0,
      saturationIntensityRatio: 2.5,
      holeBurnDetuningGHz: 0.35,
    },
  },
  {
    label: '短腔纵模选择 (单纵模)',
    description: '缩短光学腔长 $L\'$ 增大纵模间隔 $\\Delta\\nu_q = c/(2L\')$，使增益线宽内仅一个纵模超过阈值',
    params: {
      broadening: 'inhomogeneous',
      lineWidthGHz: 1.5,
      cavityOpticalLengthMm: 90,
      pumpRatio: 2.2,
      saturationIntensityRatio: 1.5,
      holeBurnDetuningGHz: 0,
    },
  },
];

function finiteOr(v: number | undefined | null, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function safeFmt(v: number, digits: number): string {
  return Number.isFinite(v) ? v.toFixed(digits) : '--';
}

export const GaussianGainSimulator: React.FC<GaussianGainSimulatorProps> = ({
  subMode,
  onSubModeChange,
  activePreset,
  onSelectPreset,
}) => {
  // Gaussian beam state
  const [gaussParams, setGaussParams] = useState<GaussianBeamPresetParams>(() =>
    activePreset?.simulatorId === 'gaussian-beam'
      ? { ...activePreset.params }
      : { ...GAUSSIAN_BUILTIN_PRESETS[1].params }
  );
  const [gaussPresetKey, setGaussPresetKey] = useState<string>(() => {
    if (activePreset?.simulatorId === 'gaussian-beam') {
      const m = GAUSSIAN_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      return m ? m.label : '__external__';
    }
    return GAUSSIAN_BUILTIN_PRESETS[1].label;
  });
  const [gaussExternalLabel, setGaussExternalLabel] = useState<string | null>(
    activePreset?.simulatorId === 'gaussian-beam' ? activePreset.label : null
  );
  const [telescopeMode, setTelescopeMode] = useState<'none' | 'galilean' | 'keplerian'>('none');
  const [f2Mm, setF2Mm] = useState<number>(150);

  // Laser gain & mode state
  const [gainParams, setGainParams] = useState<LaserGainModePresetParams>(() =>
    activePreset?.simulatorId === 'laser-gain-mode'
      ? { ...activePreset.params }
      : { ...GAIN_BUILTIN_PRESETS[0].params }
  );
  const [gainPresetKey, setGainPresetKey] = useState<string>(() => {
    if (activePreset?.simulatorId === 'laser-gain-mode') {
      const m = GAIN_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      return m ? m.label : '__external__';
    }
    return GAIN_BUILTIN_PRESETS[0].label;
  });
  const [gainExternalLabel, setGainExternalLabel] = useState<string | null>(
    activePreset?.simulatorId === 'laser-gain-mode' ? activePreset.label : null
  );
  const [symmetricTwinHoles, setSymmetricTwinHoles] = useState<boolean>(true);

  useEffect(() => {
    if (!activePreset) return;
    if (activePreset.simulatorId === 'gaussian-beam') {
      setGaussParams({ ...activePreset.params });
      const matched = GAUSSIAN_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      if (matched) {
        setGaussPresetKey(matched.label);
        setGaussExternalLabel(null);
        setTelescopeMode(matched.telescopeMode ?? 'none');
        if (matched.f2Mm) setF2Mm(matched.f2Mm);
      } else {
        setGaussPresetKey('__external__');
        setGaussExternalLabel(activePreset.label);
        setTelescopeMode('none');
      }
    } else if (activePreset.simulatorId === 'laser-gain-mode') {
      setGainParams({ ...activePreset.params });
      const matched = GAIN_BUILTIN_PRESETS.find((p) => p.label === activePreset.label);
      if (matched) {
        setGainPresetKey(matched.label);
        setGainExternalLabel(null);
      } else {
        setGainPresetKey('__external__');
        setGainExternalLabel(activePreset.label);
      }
    }
  }, [activePreset]);

  const handleGaussPresetSelect = (val: string) => {
    if (val === '__external__' && activePreset?.simulatorId === 'gaussian-beam') {
      setGaussPresetKey('__external__');
      setGaussParams({ ...activePreset.params });
      setTelescopeMode('none');
      return;
    }
    const found = GAUSSIAN_BUILTIN_PRESETS.find((p) => p.label === val);
    if (!found) return;
    setGaussPresetKey(found.label);
    setGaussExternalLabel(null);
    setGaussParams({ ...found.params });
    setTelescopeMode(found.telescopeMode ?? 'none');
    if (found.f2Mm) setF2Mm(found.f2Mm);
    onSelectPreset?.({
      simulatorId: 'gaussian-beam',
      label: found.label,
      params: { ...found.params },
    });
  };

  const handleGainPresetSelect = (val: string) => {
    if (val === '__external__' && activePreset?.simulatorId === 'laser-gain-mode') {
      setGainPresetKey('__external__');
      setGainParams({ ...activePreset.params });
      return;
    }
    const found = GAIN_BUILTIN_PRESETS.find((p) => p.label === val);
    if (!found) return;
    setGainPresetKey(found.label);
    setGainExternalLabel(null);
    setGainParams({ ...found.params });
    onSelectPreset?.({
      simulatorId: 'laser-gain-mode',
      label: found.label,
      params: { ...found.params },
    });
  };

  // Calculations for Gaussian Beam
  const gaussCalc = useMemo(() => {
    const w0 = Math.max(0.02, finiteOr(gaussParams.w0Mm, 0.5));
    const wl = Math.max(150, finiteOr(gaussParams.wavelengthNm, 1064));
    const s0 = finiteOr(gaussParams.s0Mm, 0);
    const atS0 = computeGaussianBeamAtZ(w0, wl, s0);
    const hasLens =
      gaussParams.lensFocalMm !== null &&
      Number.isFinite(gaussParams.lensFocalMm) &&
      Math.abs(gaussParams.lensFocalMm) >= 1;
    const f1 = hasLens ? (gaussParams.lensFocalMm as number) : 100;
    const afterL1 = hasLens ? transformGaussianByThinLens(w0, wl, s0, f1) : null;

    let afterL2: ReturnType<typeof transformGaussianByThinLens> | null = null;
    let sepMm = 0;
    if (hasLens && telescopeMode !== 'none' && afterL1 && Math.abs(f2Mm) >= 1) {
      sepMm = Math.max(20, f1 + f2Mm);
      const sToL2 = sepMm - afterL1.s0OutMm;
      afterL2 = transformGaussianByThinLens(afterL1.w0OutMm, wl, sToL2, f2Mm);
    }

    return { w0, wl, s0, atS0, hasLens, f1, afterL1, afterL2, sepMm };
  }, [gaussParams, telescopeMode, f2Mm]);

  // Gaussian Beam SVG geometry
  const gbSvg = useMemo(() => {
    const W = 720;
    const H = 260;
    const padL = 44;
    const padR = 32;
    const midY = H / 2;

    if (!gaussCalc.hasLens) {
      const zStart = Math.min(0, gaussCalc.s0 - 200);
      const zEnd = Math.max(gaussCalc.s0 * 1.15, gaussCalc.atS0.rayleighRangeMm * 2.5, 400);
      const span = Math.max(50, zEnd - zStart);
      const samples: { z: number; w: number }[] = [];
      for (let i = 0; i <= 100; i++) {
        const z = zStart + (i / 100) * span;
        const { wMm } = computeGaussianBeamAtZ(gaussCalc.w0, gaussCalc.wl, z);
        if (Number.isFinite(z) && Number.isFinite(wMm)) {
          samples.push({ z, w: wMm });
        }
      }
      const maxW = Math.max(0.5, ...samples.map((s) => s.w));
      const xOf = (z: number) =>
        !Number.isFinite(z) || span <= 0 ? padL : padL + ((z - zStart) / span) * (W - padL - padR);
      const scaleY = Number.isFinite(maxW) && maxW > 0 ? 84 / maxW : 30;
      return { W, H, midY, zStart, zEnd, samples, xOf, scaleY, lens1X: null, lens2X: null };
    }

    const lens1Z = Math.max(60, gaussCalc.s0);
    const lens2Z = gaussCalc.afterL2 ? lens1Z + gaussCalc.sepMm : null;
    const rightSpan = gaussCalc.afterL2
      ? Math.max(250, gaussCalc.sepMm * 1.2)
      : Math.max(250, Math.abs(gaussCalc.afterL1?.s0OutMm ?? 150) * 1.8, (gaussCalc.afterL1?.rayleighOutMm ?? 50) * 2.2);
    const zStart = Math.min(0, lens1Z - Math.max(150, gaussCalc.s0));
    const zEnd = (lens2Z ?? lens1Z) + rightSpan;
    const span = Math.max(100, zEnd - zStart);
    const samples: { z: number; w: number }[] = [];

    for (let i = 0; i <= 140; i++) {
      const z = zStart + (i / 140) * span;
      let w = gaussCalc.w0;
      if (z <= lens1Z) {
        w = computeGaussianBeamAtZ(gaussCalc.w0, gaussCalc.wl, z - (lens1Z - gaussCalc.s0)).wMm;
      } else if (lens2Z !== null && z > lens2Z && gaussCalc.afterL2) {
        const dz = z - lens2Z - gaussCalc.afterL2.s0OutMm;
        w = computeGaussianBeamAtZ(gaussCalc.afterL2.w0OutMm, gaussCalc.wl, dz).wMm;
      } else if (gaussCalc.afterL1) {
        const dz = z - lens1Z - gaussCalc.afterL1.s0OutMm;
        w = computeGaussianBeamAtZ(gaussCalc.afterL1.w0OutMm, gaussCalc.wl, dz).wMm;
      }
      if (Number.isFinite(z) && Number.isFinite(w)) {
        samples.push({ z, w });
      }
    }
    const maxW = Math.max(0.5, ...samples.map((s) => s.w));
    const xOf = (z: number) =>
      !Number.isFinite(z) || span <= 0 ? padL : padL + ((z - zStart) / span) * (W - padL - padR);
    const scaleY = Number.isFinite(maxW) && maxW > 0 ? 84 / maxW : 30;
    return {
      W,
      H,
      midY,
      zStart,
      zEnd,
      samples,
      xOf,
      scaleY,
      lens1X: xOf(lens1Z),
      lens2X: lens2Z !== null ? xOf(lens2Z) : null,
    };
  }, [gaussCalc]);

  // Calculations for Laser Gain & Mode
  const gainCalc = useMemo(() => {
    const lw = Math.max(0.1, finiteOr(gainParams.lineWidthGHz, 1.5));
    const pumpRatio = Math.max(0.1, finiteOr(gainParams.pumpRatio, 2.0));
    const satRatio = Math.max(0, finiteOr(gainParams.saturationIntensityRatio, 1.0));
    const span = lw * 2.8;
    const nPts = 221;
    const detuning: number[] = [];
    for (let i = 0; i < nPts; i++) {
      detuning.push(-span + (2 * span * i) / (nPts - 1));
    }
    const holeDelta = finiteOr(gainParams.holeBurnDetuningGHz, 0);

    let smallSignalGain: number[];
    let saturatedGain: number[];

    if (
      gainParams.broadening === 'inhomogeneous' &&
      symmetricTwinHoles &&
      Math.abs(holeDelta) > 1e-4
    ) {
      const gPlus = computeGainProfile(
        'inhomogeneous',
        detuning,
        lw,
        pumpRatio,
        satRatio,
        holeDelta
      );
      const gMinus = computeGainProfile(
        'inhomogeneous',
        detuning,
        lw,
        pumpRatio,
        satRatio,
        -holeDelta
      );
      smallSignalGain = gPlus.smallSignalGain;
      saturatedGain = gPlus.smallSignalGain.map((g0, i) => {
        const dip1 = g0 - gPlus.saturatedGain[i];
        const dip2 = g0 - gMinus.saturatedGain[i];
        return Math.max(0, g0 - dip1 - dip2);
      });
    } else {
      const res = computeGainProfile(
        gainParams.broadening,
        detuning,
        lw,
        pumpRatio,
        satRatio,
        holeDelta
      );
      smallSignalGain = res.smallSignalGain;
      saturatedGain = res.saturatedGain;
    }

    const optLenMm = Math.max(10, finiteOr(gainParams.cavityOpticalLengthMm, 300));
    const deltaNuQHz = C_LIGHT / (2 * (optLenMm * 1e-3));
    const deltaNuQGHz = deltaNuQHz / 1e9;

    const maxM = Math.min(40, Math.floor(span / Math.max(0.02, deltaNuQGHz)));
    const modes: { m: number; freqGHz: number; g0: number; oscillating: boolean }[] = [];
    for (let m = -maxM; m <= maxM; m++) {
      const f = m * deltaNuQGHz;
      const g0 =
        gainParams.broadening === 'homogeneous'
          ? pumpRatio / (1 + Math.pow((2 * f) / lw, 2))
          : pumpRatio * Math.exp(-4 * Math.LN2 * Math.pow(f / lw, 2));
      modes.push({ m, freqGHz: f, g0, oscillating: g0 >= 1.0 });
    }
    const oscillatingCount = modes.filter((m) => m.oscillating).length;
    const oscBandwidthHz = Math.max(deltaNuQHz, oscillatingCount * deltaNuQHz);
    const modeLock = computeModeLockingParams(optLenMm, oscBandwidthHz);

    return {
      lw,
      pumpRatio,
      span,
      detuning,
      smallSignalGain,
      saturatedGain,
      deltaNuQGHz,
      modes,
      oscillatingCount,
      modeLock,
    };
  }, [gainParams, symmetricTwinHoles]);

  const gnW = 720;
  const gnH = 290;
  const gnPadL = 48;
  const gnPadR = 24;
  const gnPadT = 20;
  const gnPadB = 38;
  const maxGainY = Math.max(3.2, gainCalc.pumpRatio * 1.15);
  const gxGain = (f: number) => {
    if (!Number.isFinite(f) || !Number.isFinite(gainCalc.span) || gainCalc.span <= 0) return gnPadL;
    return gnPadL + ((f + gainCalc.span) / (2 * gainCalc.span)) * (gnW - gnPadL - gnPadR);
  };
  const gyGain = (g: number) => {
    const safeG = Number.isFinite(g) ? Math.min(maxGainY, Math.max(0, g)) : 0;
    return gnH - gnPadB - (safeG / maxGainY) * (gnH - gnPadT - gnPadB);
  };

  return (
    <div style={styles.container}>
      {/* Sub-mode switcher inside GaussianGainSimulator */}
      <div style={styles.subTabBar}>
        <button
          type="button"
          onClick={() => onSubModeChange?.('gaussian-beam')}
          style={subMode === 'gaussian-beam' ? styles.subTabActive : styles.subTab}
        >
          高斯光束变换与扩束 (Ch.5)
        </button>
        <button
          type="button"
          onClick={() => onSubModeChange?.('laser-gain-mode')}
          style={subMode === 'laser-gain-mode' ? styles.subTabActive : styles.subTab}
        >
          增益饱和、烧孔与纵模竞争 (Ch.2–3 &amp; Ch.7)
        </button>
      </div>

      {subMode === 'gaussian-beam' ? (
        <>
          <div className="sim-canvas-wrap" style={styles.headerBar}>
            <div>
              <h3 style={styles.title}>基模高斯光束传输、薄透镜变换与扩束系统</h3>
              <div style={styles.subtitle}>
                <MathText
                  text={
                    GAUSSIAN_BUILTIN_PRESETS.find((p) => p.label === gaussPresetKey)?.description ??
                    (gaussExternalLabel ? `课程关联预设：${gaussExternalLabel}` : '自定义高斯光束参数')
                  }
                />
              </div>
            </div>
            <div style={styles.presetBox}>
              <label htmlFor="gauss-preset-select" style={styles.labelInline}>
                典型光路预设
              </label>
              <select
                id="gauss-preset-select"
                data-testid="sim-preset-select"
                className="select"
                value={gaussPresetKey}
                onChange={(e) => handleGaussPresetSelect(e.target.value)}
                style={styles.select}
              >
                {gaussExternalLabel && gaussPresetKey === '__external__' && (
                  <option value="__external__">题目预设: {gaussExternalLabel}</option>
                )}
                {GAUSSIAN_BUILTIN_PRESETS.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="sim-readout-grid" style={styles.readoutGrid}>
            <div className="sim-readout-item">
              <div className="sim-readout-key">入射光束 z_R &amp; θ₀</div>
              <div className="sim-readout-val" style={{ color: 'var(--accent-cyan)', fontSize: '1.12rem' }}>
                z_R = {safeFmt(gaussCalc.atS0.rayleighRangeMm / 1000, 4)} m
              </div>
              <div style={styles.readoutSub}>
                ({safeFmt(gaussCalc.atS0.rayleighRangeMm, 1)} mm) · θ₀ ={' '}
                {safeFmt(gaussCalc.atS0.halfDivergenceRad * 1e3, 4)} mrad
              </div>
            </div>

            <div className="sim-readout-item">
              <div className="sim-readout-key">传播至 z = {safeFmt(gaussCalc.s0, 0)} mm 处</div>
              <div className="sim-readout-val" style={{ color: 'var(--accent-emerald)', fontSize: '1.12rem' }}>
                w(z) = {safeFmt(gaussCalc.atS0.wMm, 4)} mm
              </div>
              <div style={styles.readoutSub}>
                曲率半径 R(z) ={' '}
                {gaussCalc.atS0.radiusOfCurvatureMm === null
                  ? '∞ (束腰平面波)'
                  : `${safeFmt(gaussCalc.atS0.radiusOfCurvatureMm / 1000, 4)} m`}
              </div>
            </div>

            <div className="sim-readout-item">
              <div className="sim-readout-key">透镜变换后新束腰 w₀&apos;</div>
              <div className="sim-readout-val" style={{ color: 'var(--accent-violet)', fontSize: '1.12rem' }}>
                {gaussCalc.afterL2
                  ? `w₀'' = ${safeFmt(gaussCalc.afterL2.w0OutMm, 4)} mm`
                  : gaussCalc.afterL1
                  ? `w₀' = ${safeFmt(gaussCalc.afterL1.w0OutMm, 4)} mm`
                  : '自由空间传播'}
              </div>
              <div style={styles.readoutSub}>
                {gaussCalc.afterL2
                  ? `放大率 ${safeFmt(gaussCalc.afterL2.w0OutMm / gaussCalc.w0, 2)}× · s₀''=${safeFmt(gaussCalc.afterL2.s0OutMm, 1)} mm`
                  : gaussCalc.afterL1
                  ? `像距 s₀'=${safeFmt(gaussCalc.afterL1.s0OutMm, 1)} mm · z_R'=${safeFmt(gaussCalc.afterL1.rayleighOutMm, 1)} mm`
                  : '拖动焦距滑块即可实时观察 q 参数聚焦变换'}
              </div>
            </div>
          </div>

          <div className="sim-canvas-wrap">
            <div style={styles.chartHeader}>
              <span style={styles.chartTitle}>高斯光束包络 w(z) 演化轨迹</span>
              {telescopeMode !== 'none' && (
                <span className={telescopeMode === 'galilean' ? 'badge badge-success' : 'badge badge-crash'}>
                  {telescopeMode === 'galilean'
                    ? '倒置伽利略扩束：无内部实焦点（高功率安全）'
                    : '开普勒扩束：含内部焦点（高功率须防空气电离击穿）'}
                </span>
              )}
            </div>
            <svg
              viewBox={`0 0 ${gbSvg.W} ${gbSvg.H}`}
              className="sim-svg"
              role="img"
              aria-label="Gaussian beam propagation"
            >
              <line x1={30} y1={gbSvg.midY} x2={gbSvg.W - 20} y2={gbSvg.midY} stroke="#475569" strokeDasharray="5,4" />
              <polygon
                points={[
                  ...gbSvg.samples.map(
                    (s) => `${gbSvg.xOf(s.z).toFixed(2)},${(gbSvg.midY - s.w * gbSvg.scaleY).toFixed(2)}`
                  ),
                  ...gbSvg.samples
                    .slice()
                    .reverse()
                    .map(
                      (s) => `${gbSvg.xOf(s.z).toFixed(2)},${(gbSvg.midY + s.w * gbSvg.scaleY).toFixed(2)}`
                    ),
                ].join(' ')}
                fill="#38bdf8"
                fillOpacity="0.2"
              />
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
                points={gbSvg.samples
                  .map((s) => `${gbSvg.xOf(s.z).toFixed(2)},${(gbSvg.midY - s.w * gbSvg.scaleY).toFixed(2)}`)
                  .join(' ')}
              />
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.2"
                points={gbSvg.samples
                  .map((s) => `${gbSvg.xOf(s.z).toFixed(2)},${(gbSvg.midY + s.w * gbSvg.scaleY).toFixed(2)}`)
                  .join(' ')}
              />

              {gbSvg.lens1X !== null && (
                <g>
                  <line x1={gbSvg.lens1X} y1={24} x2={gbSvg.lens1X} y2={gbSvg.H - 24} stroke="#a78bfa" strokeWidth="2.4" />
                  <text x={gbSvg.lens1X} y={16} textAnchor="middle" fontSize="11" fill="#ddd6fe" fontWeight="700">
                    L₁ (f={gaussCalc.f1} mm)
                  </text>
                </g>
              )}

              {gbSvg.lens2X !== null && (
                <g>
                  <line x1={gbSvg.lens2X} y1={24} x2={gbSvg.lens2X} y2={gbSvg.H - 24} stroke="#34d399" strokeWidth="2.4" />
                  <text x={gbSvg.lens2X} y={16} textAnchor="middle" fontSize="11" fill="#a7f3d0" fontWeight="700">
                    L₂ (f₂={f2Mm} mm)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div style={styles.controlsGrid}>
            <div className="sim-controls">
              <div className="sim-slider-row">
                <label className="sim-slider-label">
                  <span>初始束腰半径 w₀</span>
                  <strong className="mono">{gaussParams.w0Mm.toFixed(2)} mm</strong>
                </label>
                <input
                  type="range"
                  min={0.05}
                  max={3}
                  step={0.05}
                  value={gaussParams.w0Mm}
                  onChange={(e) =>
                    setGaussParams((p) => ({ ...p, w0Mm: Number(e.target.value) || 0.5 }))
                  }
                />
              </div>

              <div className="sim-slider-row">
                <label className="sim-slider-label">
                  <span>传输/物距距离 s₀</span>
                  <strong className="mono">{gaussParams.s0Mm.toFixed(0)} mm</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={2500}
                  step={10}
                  value={gaussParams.s0Mm}
                  onChange={(e) =>
                    setGaussParams((p) => ({ ...p, s0Mm: Number(e.target.value) || 0 }))
                  }
                />
              </div>
            </div>

            <div className="sim-controls">
              <div className="sim-slider-row">
                <div style={styles.lensHeader}>
                  <label htmlFor="gauss-focal-slider" className="sim-slider-label" style={{ flex: 1 }}>
                    <span>透镜焦距 f₁</span>
                    <strong className="mono">
                      {gaussParams.lensFocalMm === null ? '无透镜 (自由传播)' : `${gaussParams.lensFocalMm} mm`}
                    </strong>
                  </label>
                  <label style={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={gaussParams.lensFocalMm === null}
                      onChange={(e) => {
                        setTelescopeMode('none');
                        setGaussParams((p) => ({ ...p, lensFocalMm: e.target.checked ? null : 100 }));
                      }}
                    />
                    自由传播
                  </label>
                </div>
                <input
                  id="gauss-focal-slider"
                  data-testid="gauss-focal-slider"
                  type="range"
                  min={-300}
                  max={500}
                  step={5}
                  value={gaussParams.lensFocalMm ?? 100}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    const safeF = Math.abs(v) < 10 ? (v >= 0 ? 15 : -15) : v;
                    setGaussParams((p) => ({ ...p, lensFocalMm: safeF }));
                  }}
                />
              </div>

              <div style={styles.inlineFields}>
                <label style={styles.fieldItem}>
                  <span>波长 λ (nm)</span>
                  <input
                    type="number"
                    className="input"
                    min={200}
                    max={15000}
                    step="0.1"
                    value={gaussParams.wavelengthNm}
                    onChange={(e) =>
                      setGaussParams((p) => ({
                        ...p,
                        wavelengthNm: Math.max(200, Number(e.target.value) || 1064),
                      }))
                    }
                    style={styles.numInput}
                  />
                </label>
                <label style={styles.fieldItem}>
                  <span>扩束系统结构</span>
                  <select
                    className="select"
                    value={telescopeMode}
                    onChange={(e) => {
                      const mode = e.target.value as 'none' | 'galilean' | 'keplerian';
                      setTelescopeMode(mode);
                      if (mode === 'galilean') {
                        setGaussParams((p) => ({ ...p, lensFocalMm: -50 }));
                        setF2Mm(150);
                      } else if (mode === 'keplerian') {
                        setGaussParams((p) => ({ ...p, lensFocalMm: 50 }));
                        setF2Mm(150);
                      }
                    }}
                    style={styles.numInput}
                  >
                    <option value="none">单透镜 / 自由传播</option>
                    <option value="galilean">倒置伽利略 (f₁&lt;0, f₂&gt;0)</option>
                    <option value="keplerian">开普勒望远镜 (f₁&gt;0, f₂&gt;0)</option>
                  </select>
                </label>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="sim-canvas-wrap" style={styles.headerBar}>
            <div>
              <h3 style={styles.title}>激光增益饱和、烧孔效应与纵模 / 锁模频率梳仿真</h3>
              <div style={styles.subtitle}>
                <MathText
                  text={
                    GAIN_BUILTIN_PRESETS.find((p) => p.label === gainPresetKey)?.description ??
                    (gainExternalLabel ? `课程关联预设：${gainExternalLabel}` : '自定义增益线型与纵模参数')
                  }
                />
              </div>
            </div>
            <div style={styles.presetBox}>
              <label htmlFor="gain-preset-select" style={styles.labelInline}>
                典型物理场景
              </label>
              <select
                id="gain-preset-select"
                data-testid="sim-preset-select"
                className="select"
                value={gainPresetKey}
                onChange={(e) => handleGainPresetSelect(e.target.value)}
                style={styles.select}
              >
                {gainExternalLabel && gainPresetKey === '__external__' && (
                  <option value="__external__">题目预设: {gainExternalLabel}</option>
                )}
                {GAIN_BUILTIN_PRESETS.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="sim-readout-grid" style={styles.readoutGrid}>
            <div className="sim-readout-item">
              <div className="sim-readout-key">加宽类型与线宽</div>
              <div className="sim-readout-val" style={{ color: 'var(--accent-cyan)', fontSize: '1.05rem' }}>
                {gainParams.broadening === 'homogeneous' ? '均匀加宽 (洛伦兹)' : '非均匀加宽 (高斯)'}
              </div>
              <div style={styles.readoutSub}>
                Δν = {gainParams.lineWidthGHz.toFixed(2)} GHz · G₀/G_t = {gainParams.pumpRatio.toFixed(2)}
              </div>
            </div>

            <div className="sim-readout-item">
              <div className="sim-readout-key">纵模间隔 Δν_q &amp; 起振模数</div>
              <div className="sim-readout-val" style={{ color: 'var(--accent-emerald)', fontSize: '1.1rem' }}>
                Δν_q = {safeFmt(gainCalc.deltaNuQGHz, 3)} GHz
              </div>
              <div style={styles.readoutSub}>
                阈值以上纵模数：{gainCalc.oscillatingCount} 个 (L&apos; = {gainParams.cavityOpticalLengthMm} mm)
              </div>
            </div>

            <div className="sim-readout-item">
              <div className="sim-readout-key">锁模脉冲极限估算 (Ch.7)</div>
              <div className="sim-readout-val" style={{ color: 'var(--accent-violet)', fontSize: '1.02rem' }}>
                Δt = {safeFmt(gainCalc.modeLock.pulseIntervalNs, 2)} ns · τ_p ≈{' '}
                {safeFmt(gainCalc.modeLock.pulseWidthPs, 1)} ps
              </div>
              <div style={styles.readoutSub}>
                重复频率 f_rep = {safeFmt(gainCalc.modeLock.repRateHz / 1e6, 1)} MHz
              </div>
            </div>
          </div>

          <div className="sim-canvas-wrap">
            <div style={styles.chartHeader}>
              <span style={styles.chartTitle}>增益曲线 G(ν) 与纵模分布（以阈值损耗 G_t = 1 归一化）</span>
              <div style={styles.legendRow}>
                <span style={{ color: '#94a3b8' }}>--- 小信号增益 G₀(ν)</span>
                <span style={{ color: '#38bdf8' }}>● 饱和增益 G(ν)</span>
                <span style={{ color: '#fb7185' }}>--- 阈值损耗 G_t = 1</span>
                <span style={{ color: '#34d399' }}>│ 起振纵模</span>
              </div>
            </div>
            <svg
              viewBox={`0 0 ${gnW} ${gnH}`}
              className="sim-svg"
              role="img"
              aria-label="Laser gain saturation and longitudinal modes"
            >
              <line
                x1={gnPadL}
                y1={gyGain(1)}
                x2={gnW - gnPadR}
                y2={gyGain(1)}
                stroke="#fb7185"
                strokeWidth="1.6"
                strokeDasharray="6,4"
              />
              <text x={gnPadL + 6} y={gyGain(1) - 6} fontSize="10.5" fill="#fda4af" fontWeight="600">
                阈值 G_t = 1
              </text>

              <line x1={gnPadL} y1={gnH - gnPadB} x2={gnW - gnPadR} y2={gnH - gnPadB} stroke="#475569" />
              <line x1={gxGain(0)} y1={gnPadT} x2={gxGain(0)} y2={gnH - gnPadB} stroke="#1e293b" />

              {gainCalc.modes
                .filter((m) => Number.isFinite(m.freqGHz) && Number.isFinite(m.g0))
                .map((m) => (
                  <line
                    key={m.m}
                    x1={gxGain(m.freqGHz)}
                    y1={gnH - gnPadB}
                    x2={gxGain(m.freqGHz)}
                    y2={gyGain(m.g0)}
                    stroke={m.oscillating ? '#34d399' : '#334155'}
                    strokeWidth={m.oscillating ? 2.2 : 1.1}
                    strokeOpacity={m.oscillating ? 0.9 : 0.7}
                  />
                ))}

              <polyline
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.8"
                strokeDasharray="5,4"
                points={gainCalc.detuning
                  .map((f, i) => ({ f, g: gainCalc.smallSignalGain[i] }))
                  .filter((pt) => Number.isFinite(pt.f) && Number.isFinite(pt.g))
                  .map((pt) => `${gxGain(pt.f).toFixed(2)},${gyGain(pt.g).toFixed(2)}`)
                  .join(' ')}
              />

              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2.5"
                points={gainCalc.detuning
                  .map((f, i) => ({ f, g: gainCalc.saturatedGain[i] }))
                  .filter((pt) => Number.isFinite(pt.f) && Number.isFinite(pt.g))
                  .map((pt) => `${gxGain(pt.f).toFixed(2)},${gyGain(pt.g).toFixed(2)}`)
                  .join(' ')}
              />

              <text x={gnW / 2} y={gnH - 8} textAnchor="middle" fontSize="11" fill="#cbd5e1">
                频率失谐 ν - ν₀ (GHz)
              </text>
            </svg>
          </div>

          <div style={styles.controlsGrid}>
            <div className="sim-controls">
              <div style={styles.polRow}>
                <span style={styles.controlLabel}>加宽机制:</span>
                <div style={styles.btnGroup}>
                  <button
                    type="button"
                    onClick={() => setGainParams((p) => ({ ...p, broadening: 'homogeneous' }))}
                    style={gainParams.broadening === 'homogeneous' ? styles.miniBtnActive : styles.miniBtn}
                  >
                    均匀加宽 (洛伦兹)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGainParams((p) => ({ ...p, broadening: 'inhomogeneous' }))}
                    style={gainParams.broadening === 'inhomogeneous' ? styles.miniBtnActive : styles.miniBtn}
                  >
                    非均匀加宽 (高斯)
                  </button>
                </div>
              </div>

              <div className="sim-slider-row">
                <label className="sim-slider-label">
                  <span>小信号峰值泵浦比 G₀/G_t</span>
                  <strong className="mono">{gainParams.pumpRatio.toFixed(2)}</strong>
                </label>
                <input
                  type="range"
                  min={0.8}
                  max={6.0}
                  step={0.1}
                  value={gainParams.pumpRatio}
                  onChange={(e) =>
                    setGainParams((p) => ({ ...p, pumpRatio: Number(e.target.value) || 2 }))
                  }
                />
              </div>

              <div className="sim-slider-row">
                <label className="sim-slider-label">
                  <span>饱和光强比 I / I_sat</span>
                  <strong className="mono">{gainParams.saturationIntensityRatio.toFixed(2)}</strong>
                </label>
                <input
                  type="range"
                  min={0}
                  max={6.0}
                  step={0.1}
                  value={gainParams.saturationIntensityRatio}
                  onChange={(e) =>
                    setGainParams((p) => ({
                      ...p,
                      saturationIntensityRatio: Number(e.target.value) || 0,
                    }))
                  }
                />
              </div>
            </div>

            <div className="sim-controls">
              <div className="sim-slider-row">
                <label className="sim-slider-label">
                  <span>光学腔长 L&apos; (Δν_q = {gainCalc.deltaNuQGHz.toFixed(3)} GHz)</span>
                  <strong className="mono">{gainParams.cavityOpticalLengthMm.toFixed(0)} mm</strong>
                </label>
                <input
                  type="range"
                  min={40}
                  max={1000}
                  step={10}
                  value={gainParams.cavityOpticalLengthMm}
                  onChange={(e) =>
                    setGainParams((p) => ({
                      ...p,
                      cavityOpticalLengthMm: Number(e.target.value) || 300,
                    }))
                  }
                />
              </div>

              <div className="sim-slider-row">
                <label className="sim-slider-label">
                  <span>增益线宽 Δν</span>
                  <strong className="mono">{gainParams.lineWidthGHz.toFixed(2)} GHz</strong>
                </label>
                <input
                  type="range"
                  min={0.3}
                  max={5.0}
                  step={0.1}
                  value={gainParams.lineWidthGHz}
                  onChange={(e) =>
                    setGainParams((p) => ({ ...p, lineWidthGHz: Number(e.target.value) || 1.5 }))
                  }
                />
              </div>

              {gainParams.broadening === 'inhomogeneous' && (
                <div className="sim-slider-row">
                  <div style={styles.lensHeader}>
                    <label className="sim-slider-label" style={{ flex: 1 }}>
                      <span>烧孔失谐 δν</span>
                      <strong className="mono">{(gainParams.holeBurnDetuningGHz ?? 0).toFixed(2)} GHz</strong>
                    </label>
                    <label style={styles.checkLabel}>
                      <input
                        type="checkbox"
                        checked={symmetricTwinHoles}
                        onChange={(e) => setSymmetricTwinHoles(e.target.checked)}
                      />
                      对称双孔 (兰姆凹陷)
                    </label>
                  </div>
                  <input
                    type="range"
                    min={-1.5}
                    max={1.5}
                    step={0.05}
                    value={gainParams.holeBurnDetuningGHz ?? 0}
                    onChange={(e) =>
                      setGainParams((p) => ({
                        ...p,
                        holeBurnDetuningGHz: Number(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  subTabBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  subTab: {
    padding: '7px 14px',
    borderRadius: 8,
    border: '1px solid var(--border-subtle)',
    background: 'var(--bg-elevated)',
    color: 'var(--text-secondary)',
    fontSize: '0.86rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  subTabActive: {
    padding: '7px 14px',
    borderRadius: 8,
    border: '1px solid var(--accent-cyan)',
    background: 'var(--accent-cyan-soft)',
    color: 'var(--accent-cyan)',
    fontSize: '0.86rem',
    fontWeight: 700,
    cursor: 'pointer',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  },
  readoutSub: {
    marginTop: 2,
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    fontVariantNumeric: 'tabular-nums',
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
    gap: 12,
    fontSize: '0.76rem',
    fontWeight: 600,
  },
  controlsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 12,
  },
  controlLabel: {
    fontSize: '0.84rem',
    color: 'var(--text-secondary)',
  },
  lensHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  checkLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  inlineFields: {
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
    padding: '5px 7px',
    fontSize: '0.82rem',
    fontVariantNumeric: 'tabular-nums',
  },
  polRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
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
};

export default GaussianGainSimulator;
