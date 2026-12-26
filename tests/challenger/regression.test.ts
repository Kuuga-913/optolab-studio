import { describe, it, expect } from 'vitest';
import {
  evaluateThinFilmAtWavelength,
  sweepThinFilmSpectrum,
  computeAdmittanceLocus,
  qwotToPhysicalNm,
  type ThinFilmStackInput,
} from '../../src/physics/thinFilm';
import { analyzeResonator } from '../../src/physics/resonator';
import {
  computeGaussianBeamAtZ,
  transformGaussianByThinLens,
  computeGainProfile,
  computeModeLockingParams,
} from '../../src/physics/laserPhysics';
import { ALL_KNOWLEDGE_POINTS, ALL_EXERCISES } from '../../src/data';
import type { SimulatorPreset } from '../../src/types/curriculum';

function assertAllFinite(value: unknown, path = 'root'): void {
  if (typeof value === 'number') {
    expect(Number.isFinite(value), `Expected finite number at ${path}, got ${value}`).toBe(true);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => assertAllFinite(item, `${path}[${idx}]`));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      assertAllFinite(v, `${path}.${k}`);
    }
  }
}

describe('Gate 2 Challenger Regression Tests', () => {
  it('BUG-1: Thick absorbing metal layer (Im(delta) > 709) must not overflow cosh/sinh to NaN', () => {
    const stack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 30,
      layers: [
        {
          name: 'Thick Ag',
          n: 0.13,
          k: 3.5,
          physicalThicknessNm: 50000,
        },
      ],
    };

    const res = evaluateThinFilmAtWavelength(stack, 550, 'avg');
    expect(Number.isFinite(res.Rs)).toBe(true);
    expect(Number.isFinite(res.Rp)).toBe(true);
    expect(Number.isFinite(res.Ts)).toBe(true);
    expect(Number.isFinite(res.Tp)).toBe(true);
    expect(Number.isFinite(res.As)).toBe(true);
    expect(Number.isFinite(res.Ap)).toBe(true);
    expect(res.Ts).toBeLessThan(1e-12);
    expect(res.Tp).toBeLessThan(1e-12);
    expect(res.Rs + res.Ts + res.As).toBeCloseTo(1, 12);
    expect(res.Rp + res.Tp + res.Ap).toBeCloseTo(1, 12);
  });

  it('BUG-2: Exam B Calc 2 convex-concave rod cavity (R1=-1000, R2=1500, l=90, n=1.8) stability range is (540, 1540) mm, not (40, 540) U (1040, 1540)', () => {
    const base = {
      R1Mm: -1000,
      R2Mm: 1500,
      rodLengthMm: 90,
      rodIndex: 1.8,
      wavelengthNm: 1064,
    };

    // L=300 -> L_eff=260 -> g1=1.26, g2=0.8267 -> g1*g2=1.0416 > 1 (unstable)
    const at300 = analyzeResonator({ ...base, cavityLengthMm: 300 });
    expect(at300.g1g2).toBeGreaterThan(1);
    expect(at300.stabilityClass).toBe('unstable');

    // L=800 -> L_eff=760 -> g1=1.76, g2=0.4933 -> g1*g2=0.8683 in (0,1) (stable)
    const at800 = analyzeResonator({ ...base, cavityLengthMm: 800 });
    expect(at800.g1g2).toBeGreaterThan(0);
    expect(at800.g1g2).toBeLessThan(1);
    expect(at800.stabilityClass).toBe('stable');

    // Check curriculum explanation in laser-ex-4-7 matches physical stability range (540, 1540)
    const ex = ALL_EXERCISES.find((e) => e.id === 'laser-ex-4-7');
    expect(ex).toBeDefined();
    expect(ex!.explanation).not.toContain('(40, 540)');
  });

  it('Boundary stress: 25-layer HR stack, TIR, grazing 89.9°, and critical/lens resonators remain finite and conserved', () => {
    const dH = qwotToPhysicalNm(1, 2.35, 600);
    const dL = qwotToPhysicalNm(1, 1.38, 600);
    const hr25: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 45,
      layers: Array.from({ length: 25 }, (_, i) =>
        i % 2 === 0
          ? { name: 'H', n: 2.35, k: 0, physicalThicknessNm: dH }
          : { name: 'L', n: 1.38, k: 0, physicalThicknessNm: dL },
      ),
    };
    const hrRes = evaluateThinFilmAtWavelength(hr25, 600, 'avg');
    assertAllFinite(hrRes, 'hr25');
    expect(hrRes.Rs + hrRes.Ts + hrRes.As).toBeCloseTo(1, 12);
    expect(hrRes.Rp + hrRes.Tp + hrRes.Ap).toBeCloseTo(1, 12);

    const grazing = evaluateThinFilmAtWavelength(
      {
        incidentIndex: 1.0,
        substrateIndex: 1.52,
        angleDeg: 89.9,
        layers: [{ name: 'Ag', n: 0.13, k: 3.5, physicalThicknessNm: 50 }],
      },
      550,
      'avg',
    );
    assertAllFinite(grazing, 'grazingAg');
    expect(grazing.Rs + grazing.Ts + grazing.As).toBeCloseTo(1, 12);
    expect(grazing.Rp + grazing.Tp + grazing.Ap).toBeCloseTo(1, 12);

    const tir = evaluateThinFilmAtWavelength(
      {
        incidentIndex: 1.52,
        substrateIndex: 1.0,
        angleDeg: 45,
        layers: [{ name: 'TiO2', n: 2.35, k: 0, physicalThicknessNm: 80 }],
      },
      550,
      'avg',
    );
    assertAllFinite(tir, 'tir');
    expect(tir.Rs).toBeCloseTo(1, 12);
    expect(tir.Rp).toBeCloseTo(1, 12);

    const criticalCavities = [
      { R1Mm: 250, R2Mm: 250, cavityLengthMm: 500, wavelengthNm: 1064 }, // concentric
      { R1Mm: 500, R2Mm: null, cavityLengthMm: 500, wavelengthNm: 1064 }, // hemispherical
      { R1Mm: null, R2Mm: null, cavityLengthMm: 500, wavelengthNm: 1064 }, // planar-planar
      { R1Mm: 500, R2Mm: 500, cavityLengthMm: 500, wavelengthNm: 1064 }, // confocal
      {
        R1Mm: 800,
        R2Mm: 600,
        cavityLengthMm: 700,
        wavelengthNm: 1064,
        internalLensFocalMm: 400,
        internalLensDistFromM1Mm: 0,
      },
    ];
    for (const cav of criticalCavities) {
      const res = analyzeResonator(cav);
      assertAllFinite(res, 'criticalCavity');
      expect(res.detM).toBeCloseTo(1, 9);
    }
  });

  it('All 43 curriculum & exercise simulatorPresets execute cleanly with zero NaN/Infinity', () => {
    const presets: Array<{ id: string; preset: SimulatorPreset }> = [];
    for (const kp of ALL_KNOWLEDGE_POINTS) {
      if (kp.simulatorPreset) {
        presets.push({ id: `KP:${kp.id}`, preset: kp.simulatorPreset });
      }
    }
    for (const ex of ALL_EXERCISES) {
      if (ex.linkedSimulatorPreset) {
        presets.push({ id: `EX:${ex.id}`, preset: ex.linkedSimulatorPreset });
      }
    }
    expect(presets.length).toBeGreaterThan(0);

    for (const { id, preset } of presets) {
      if (preset.simulatorId === 'thin-film-spectrum') {
        const p = preset.params;
        const stack: ThinFilmStackInput = {
          incidentIndex: p.incidentIndex,
          substrateIndex: p.substrateIndex,
          substrateK: p.substrateK,
          angleDeg: p.angleDeg,
          layers: p.layers,
        };
        assertAllFinite(evaluateThinFilmAtWavelength(stack, p.probeWavelengthNm, p.polarization), `${id}.point`);
        assertAllFinite(sweepThinFilmSpectrum(stack, p.wavelengthMinNm, p.wavelengthMaxNm, 10, p.polarization), `${id}.sweep`);
        assertAllFinite(computeAdmittanceLocus(stack, p.probeWavelengthNm, p.polarization === 'p' ? 'p' : 's', 8), `${id}.locus`);
      } else if (preset.simulatorId === 'resonator-stability') {
        const res = analyzeResonator(preset.params);
        assertAllFinite(res, id);
        expect(res.detM).toBeCloseTo(1, 9);
      } else if (preset.simulatorId === 'gaussian-beam') {
        const p = preset.params;
        assertAllFinite(computeGaussianBeamAtZ(p.w0Mm, p.wavelengthNm, p.s0Mm), `${id}.atZ`);
        if (p.lensFocalMm !== null) {
          assertAllFinite(transformGaussianByThinLens(p.w0Mm, p.wavelengthNm, p.s0Mm, p.lensFocalMm), `${id}.lens`);
        }
      } else if (preset.simulatorId === 'laser-gain-mode') {
        const p = preset.params;
        assertAllFinite(
          computeGainProfile(p.broadening, [-2, -1, 0, 1, 2], p.lineWidthGHz, p.pumpRatio, p.saturationIntensityRatio, p.holeBurnDetuningGHz),
          `${id}.gain`,
        );
        assertAllFinite(computeModeLockingParams(p.cavityOpticalLengthMm, p.lineWidthGHz * 1e9), `${id}.ml`);
      }
    }
  });
});
