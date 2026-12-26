import { describe, it, expect } from 'vitest';
import {
  buildElementMatrix,
  computeRoundTripABCD,
  analyzeResonator,
} from '../../src/physics/resonator';
import {
  computeSpectralLinewidth,
  computeGaussianBeamAtZ,
  transformGaussianByThinLens,
  computeModeLockingParams,
  computeGainProfile,
} from '../../src/physics/laserPhysics';

function expectNoNaNs(obj: unknown): void {
  if (typeof obj === 'number') {
    expect(Number.isNaN(obj)).toBe(false);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach(expectNoNaNs);
    return;
  }
  if (obj && typeof obj === 'object') {
    Object.values(obj).forEach(expectNoNaNs);
  }
}

describe('Laser Resonator, Gaussian Beam & Gain Engines (SPEC §4.2 Ground Truth)', () => {
  it('Target 1 (Exam A Calc 2): Cavity with and without internal lens', () => {
    const withLens = analyzeResonator({
      R1Mm: 800,
      R2Mm: 600,
      cavityLengthMm: 700,
      wavelengthNm: 1064,
      internalLensFocalMm: 400,
      internalLensDistFromM1Mm: 300,
    });

    expectNoNaNs(withLens);
    expect(withLens.detM).toBeCloseTo(1, 9);
    expect(withLens.roundTripMatrix[0][0]).toBeCloseTo(-1, 6);
    expect(withLens.roundTripMatrix[0][1]).toBeCloseTo(-1000 / 3, 5);
    expect(withLens.roundTripMatrix[1][0]).toBeCloseTo(0.0025, 6);
    expect(withLens.roundTripMatrix[1][1]).toBeCloseTo(-1 / 6, 6);
    expect(withLens.stabilityParam).toBeCloseTo(-7 / 12, 6);
    expect(withLens.stabilityClass).toBe('stable');
    expect(withLens.eigenmode).not.toBeNull();
    expect(withLens.eigenmode!.w1Mm).toBeGreaterThan(0);
    expect(withLens.eigenmode!.w0Mm).toBeGreaterThan(0);

    // Direct ABCD round-trip check
    const rt = computeRoundTripABCD([
      { type: 'free-space', lengthMm: 300 },
      { type: 'thin-lens', focalLengthMm: 400 },
      { type: 'free-space', lengthMm: 400 },
      { type: 'spherical-mirror', radiusMm: 600 },
      { type: 'free-space', lengthMm: 400 },
      { type: 'thin-lens', focalLengthMm: 400 },
      { type: 'free-space', lengthMm: 300 },
      { type: 'spherical-mirror', radiusMm: 800 },
    ]);
    expect(rt.det).toBeCloseTo(1, 9);
    expect(rt.stabilityParam).toBeCloseTo(-7 / 12, 6);

    // Without internal lens -> unstable
    const withoutLens = analyzeResonator({
      R1Mm: 800,
      R2Mm: 600,
      cavityLengthMm: 700,
      wavelengthNm: 1064,
    });
    expectNoNaNs(withoutLens);
    expect(withoutLens.g1).toBeCloseTo(0.125, 6);
    expect(withoutLens.g2).toBeCloseTo(-1 / 6, 6);
    expect(withoutLens.g1g2).toBeCloseTo(-1 / 48, 6);
    expect(withoutLens.stabilityClass).toBe('unstable');
    expect(withoutLens.eigenmode).toBeNull();
  });

  it('Target 2 (Exam B Calc 2): Rod cavity stability range (540, 1540) mm and L=1240 mm', () => {
    const base = {
      R1Mm: -1000,
      R2Mm: 1500,
      rodLengthMm: 90,
      rodIndex: 1.8,
      wavelengthNm: 1064,
    };

    const at1240 = analyzeResonator({ ...base, cavityLengthMm: 1240 });
    expectNoNaNs(at1240);
    expect(at1240.effectiveLengthMm).toBeCloseTo(1200, 6);
    expect(at1240.opticalLengthMm).toBeCloseTo(1240 + 0.8 * 90, 6);
    expect(at1240.g1).toBeCloseTo(2.2, 6);
    expect(at1240.g2).toBeCloseTo(0.2, 6);
    expect(at1240.g1g2).toBeCloseTo(0.44, 6);
    expect(at1240.stabilityClass).toBe('stable');
    expect(at1240.eigenmode).not.toBeNull();

    // Check true analytical stability interval L in (540, 1540) mm
    expect(analyzeResonator({ ...base, cavityLengthMm: 300 }).stabilityClass).toBe('unstable');
    expect(analyzeResonator({ ...base, cavityLengthMm: 300 }).eigenmode).toBeNull();
    expect(analyzeResonator({ ...base, cavityLengthMm: 800 }).stabilityClass).toBe('stable');
    expect(analyzeResonator({ ...base, cavityLengthMm: 800 }).eigenmode).not.toBeNull();
    expect(analyzeResonator({ ...base, cavityLengthMm: 1600 }).stabilityClass).toBe('unstable');
    expect(analyzeResonator({ ...base, cavityLengthMm: 1600 }).eigenmode).toBeNull();
  });

  it('Target 3 (Exam A Calc 1): Spectral linewidth, coherence length, and Gaussian beam parameters', () => {
    const spec = computeSpectralLinewidth(1064, 0.02);
    expect(spec.deltaNuHz).toBeCloseTo(5.296237e9, -3);
    expect(spec.coherenceLengthMm).toBeCloseTo(56.6048, 3);
    expect(spec.coherenceLengthM).toBeCloseTo(0.0566048, 6);

    const beam2m = computeGaussianBeamAtZ(0.5, 1064, 2000);
    expect(beam2m.rayleighRangeMm / 1000).toBeCloseTo(0.738156, 5);
    expect(beam2m.halfDivergenceRad).toBeCloseTo(6.773634e-4, 8);
    expect(beam2m.wMm).toBeCloseTo(1.444052, 5);
    expect(beam2m.radiusOfCurvatureMm! / 1000).toBeCloseTo(2.272437, 5);

    const atWaist = computeGaussianBeamAtZ(0.5, 1064, 0);
    expect(atWaist.wMm).toBeCloseTo(0.5, 9);
    expect(atWaist.radiusOfCurvatureMm).toBeNull();
  });

  it('Target 4: Special cavities (symmetrical confocal 0/0, planar-planar null, double-convex unstable)', () => {
    const L = 500;
    const lambdaNm = 1064;
    const confocal = analyzeResonator({
      R1Mm: L,
      R2Mm: L,
      cavityLengthMm: L,
      wavelengthNm: lambdaNm,
    });
    expectNoNaNs(confocal);
    expect(confocal.g1).toBeCloseTo(0, 9);
    expect(confocal.g2).toBeCloseTo(0, 9);
    expect(confocal.eigenmode).not.toBeNull();
    const expectedW0 = Math.sqrt(((lambdaNm * 1e-6) * L) / (2 * Math.PI));
    expect(confocal.eigenmode!.w0Mm).toBeCloseTo(expectedW0, 6);
    expect(confocal.eigenmode!.w1Mm).toBeCloseTo(Math.SQRT2 * expectedW0, 6);
    expect(confocal.eigenmode!.w2Mm).toBeCloseTo(Math.SQRT2 * expectedW0, 6);
    expect(confocal.eigenmode!.z1Mm).toBeCloseTo(L / 2, 6);

    const planar = analyzeResonator({
      R1Mm: null,
      R2Mm: null,
      cavityLengthMm: L,
      wavelengthNm: lambdaNm,
    });
    expectNoNaNs(planar);
    expect(planar.g1).toBe(1);
    expect(planar.g2).toBe(1);
    expect(planar.stabilityClass).toBe('critical');
    expect(planar.eigenmode).toBeNull();

    const doubleConvex = analyzeResonator({
      R1Mm: -500,
      R2Mm: -500,
      cavityLengthMm: L,
      wavelengthNm: lambdaNm,
    });
    expectNoNaNs(doubleConvex);
    expect(doubleConvex.g1g2).toBeGreaterThan(1);
    expect(doubleConvex.stabilityClass).toBe('unstable');
    expect(doubleConvex.eigenmode).toBeNull();
  });

  it('Thin-lens Gaussian transform, mode locking, and gain saturation / hole-burning', () => {
    // Waist at front focal plane (s0 = f) -> output waist at back focal plane (s0Out = f)
    const w0 = 0.5;
    const lambdaNm = 1064;
    const f = 200;
    const focalTransform = transformGaussianByThinLens(w0, lambdaNm, f, f);
    expectNoNaNs(focalTransform);
    expect(focalTransform.s0OutMm).toBeCloseTo(f, 5);
    expect(focalTransform.w0OutMm).toBeCloseTo(((lambdaNm * 1e-6) * f) / (Math.PI * w0), 5);

    // Build element matrix sanity
    const lensM = buildElementMatrix({ type: 'thin-lens', focalLengthMm: 200 });
    expect(lensM).toEqual([
      [1, 0],
      [-1 / 200, 1],
    ]);

    // Mode locking parameters
    const ml = computeModeLockingParams(300, 1.5e9);
    expect(ml.repRateHz).toBeCloseTo(299_792_458 / 0.6, 1);
    expect(ml.pulseIntervalNs).toBeCloseTo((0.6 / 299_792_458) * 1e9, 4);
    expect(ml.pulseWidthPs).toBeCloseTo((1 / 1.5e9) * 1e12, 3);

    // Gain saturation: homogeneous drops uniformly, inhomogeneous burns a spectral hole
    const detuning = [-2, -1, 0, 1, 2];
    const homo = computeGainProfile('homogeneous', detuning, 1.5, 3.0, 2.0);
    expect(homo.saturatedGain.length).toBe(detuning.length);
    for (let i = 0; i < detuning.length; i++) {
      expect(homo.saturatedGain[i]).toBeLessThan(homo.smallSignalGain[i]);
    }
    const ratioCenter = homo.saturatedGain[2] / homo.smallSignalGain[2];
    const ratioWing = homo.saturatedGain[0] / homo.smallSignalGain[0];
    expect(ratioCenter).toBeCloseTo(ratioWing, 6);

    const inhomo = computeGainProfile('inhomogeneous', detuning, 2.0, 3.0, 4.0, 1.0);
    const holeReduction = inhomo.smallSignalGain[3] - inhomo.saturatedGain[3]; // at detuning = +1.0 GHz
    const farWingReduction = inhomo.smallSignalGain[0] - inhomo.saturatedGain[0]; // at detuning = -2.0 GHz
    expect(holeReduction).toBeGreaterThan(farWingReduction);
  });
});
