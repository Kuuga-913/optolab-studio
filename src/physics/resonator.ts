import { cAdd, cDiv, cInv, complex } from './complex.ts';

export const C_LIGHT = 299_792_458;

export type Matrix2x2 = [[number, number], [number, number]];
export type CavityStabilityClass = 'stable' | 'critical' | 'unstable';

export type OpticalElement =
  | { type: 'free-space'; lengthMm: number }
  | { type: 'medium-rod'; lengthMm: number; n: number }
  | { type: 'thin-lens'; focalLengthMm: number }
  | { type: 'spherical-mirror'; radiusMm: number | null }; // null = planar

export interface TwoMirrorCavityInput {
  R1Mm: number | null; // null = planar (1/R = 0); >0 concave toward cavity, <0 convex
  R2Mm: number | null;
  cavityLengthMm: number;
  wavelengthNm: number;
  rodLengthMm?: number;
  rodIndex?: number;
  internalLensFocalMm?: number | null;
  internalLensDistFromM1Mm?: number;
}

export interface CavityEigenmode {
  w0Mm: number;
  w1Mm: number;
  w2Mm: number;
  z1Mm: number; // distance from M1 to waist
  z2Mm: number;
  rayleighRangeMm: number;
  divergenceHalfAngleRad: number;
}

export interface CavityAnalysisResult {
  g1: number;
  g2: number;
  g1g2: number;
  effectiveLengthMm: number;
  opticalLengthMm: number;
  roundTripMatrix: Matrix2x2;
  detM: number;
  stabilityParam: number; // (A + D) / 2
  stabilityClass: CavityStabilityClass;
  longitudinalModeSpacingHz: number;
  eigenmode: CavityEigenmode | null; // null if unbounded/non-confocal critical or unstable
}

export function buildElementMatrix(el: OpticalElement): Matrix2x2 {
  switch (el.type) {
    case 'free-space':
      return [
        [1, el.lengthMm],
        [0, 1],
      ];
    case 'medium-rod':
      if (el.n <= 0) {
        throw new Error(`Medium refractive index must be positive, got ${el.n}`);
      }
      return [
        [1, el.lengthMm / el.n],
        [0, 1],
      ];
    case 'thin-lens':
      if (el.focalLengthMm === 0) {
        throw new Error('Thin lens focal length cannot be zero');
      }
      return [
        [1, 0],
        [-1 / el.focalLengthMm, 1],
      ];
    case 'spherical-mirror':
      if (el.radiusMm === null || !Number.isFinite(el.radiusMm)) {
        return [
          [1, 0],
          [0, 1],
        ];
      }
      if (el.radiusMm === 0) {
        throw new Error('Spherical mirror radius of curvature cannot be zero');
      }
      return [
        [1, 0],
        [-2 / el.radiusMm, 1],
      ];
  }
}

function multiply2x2(left: Matrix2x2, right: Matrix2x2): Matrix2x2 {
  return [
    [
      left[0][0] * right[0][0] + left[0][1] * right[1][0],
      left[0][0] * right[0][1] + left[0][1] * right[1][1],
    ],
    [
      left[1][0] * right[0][0] + left[1][1] * right[1][0],
      left[1][0] * right[0][1] + left[1][1] * right[1][1],
    ],
  ];
}

/**
 * Multiplies optical elements in propagation order right-to-left:
 * M_rt = M_last * ... * M_first
 * Verifies |det(M) - 1| < 1e-9.
 */
export function computeRoundTripABCD(
  elementsInPropagationOrder: OpticalElement[],
): { matrix: Matrix2x2; det: number; stabilityParam: number } {
  let matrix: Matrix2x2 = [
    [1, 0],
    [0, 1],
  ];
  for (const el of elementsInPropagationOrder) {
    const mEl = buildElementMatrix(el);
    matrix = multiply2x2(mEl, matrix);
  }
  const det = matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  if (!Number.isFinite(det) || Math.abs(det - 1) >= 1e-9) {
    throw new Error(`ABCD matrix determinant invariant violated: det = ${det}`);
  }
  const stabilityParam = 0.5 * (matrix[0][0] + matrix[1][1]);
  return { matrix, det, stabilityParam };
}

function classifyStability(stabilityParam: number): CavityStabilityClass {
  const absS = Math.abs(stabilityParam);
  if (absS < 1 - 1e-12) {
    return 'stable';
  }
  if (Math.abs(absS - 1) <= 1e-12) {
    return 'critical';
  }
  return 'unstable';
}

function computeGParam(radiusMm: number | null, effectiveLengthMm: number): number {
  if (radiusMm === null || !Number.isFinite(radiusMm)) {
    return 1;
  }
  return 1 - effectiveLengthMm / radiusMm;
}

function isValidEigenmode(mode: CavityEigenmode): boolean {
  return (
    Number.isFinite(mode.w0Mm) &&
    mode.w0Mm > 0 &&
    Number.isFinite(mode.w1Mm) &&
    mode.w1Mm > 0 &&
    Number.isFinite(mode.w2Mm) &&
    mode.w2Mm > 0 &&
    Number.isFinite(mode.z1Mm) &&
    Number.isFinite(mode.z2Mm) &&
    Number.isFinite(mode.rayleighRangeMm) &&
    mode.rayleighRangeMm > 0 &&
    Number.isFinite(mode.divergenceHalfAngleRad) &&
    mode.divergenceHalfAngleRad > 0
  );
}

export function analyzeResonator(
  input: TwoMirrorCavityInput,
): CavityAnalysisResult {
  const rodLengthMm = input.rodLengthMm ?? 0;
  const rodIndex = input.rodIndex ?? 1;
  if (rodIndex <= 0) {
    throw new Error(`Rod refractive index must be positive, got ${rodIndex}`);
  }
  if (input.cavityLengthMm <= 0) {
    throw new Error(
      `Cavity length must be positive, got ${input.cavityLengthMm}`,
    );
  }
  if (input.wavelengthNm <= 0) {
    throw new Error(`Wavelength must be positive, got ${input.wavelengthNm}`);
  }

  const effectiveLengthMm =
    input.cavityLengthMm - rodLengthMm + rodLengthMm / rodIndex;
  const opticalLengthMm = input.cavityLengthMm + (rodIndex - 1) * rodLengthMm;

  const g1 = computeGParam(input.R1Mm, effectiveLengthMm);
  const g2 = computeGParam(input.R2Mm, effectiveLengthMm);
  const g1g2 = g1 * g2;

  const longitudinalModeSpacingHz = C_LIGHT / (2 * opticalLengthMm * 1e-3);
  const lambdaMm = input.wavelengthNm * 1e-6;

  const hasLens =
    input.internalLensFocalMm !== undefined &&
    input.internalLensFocalMm !== null &&
    Number.isFinite(input.internalLensFocalMm);

  if (!hasLens) {
    const elements: OpticalElement[] = [
      { type: 'free-space', lengthMm: effectiveLengthMm },
      { type: 'spherical-mirror', radiusMm: input.R2Mm },
      { type: 'free-space', lengthMm: effectiveLengthMm },
      { type: 'spherical-mirror', radiusMm: input.R1Mm },
    ];
    const { matrix, det, stabilityParam } = computeRoundTripABCD(elements);
    const stabilityClass = classifyStability(stabilityParam);

    let eigenmode: CavityEigenmode | null = null;

    if (Math.abs(g1) < 1e-12 && Math.abs(g2) < 1e-12 && effectiveLengthMm > 0) {
      // Symmetrical confocal analytical branch
      const w0Mm = Math.sqrt((lambdaMm * effectiveLengthMm) / (2 * Math.PI));
      const w12Mm = Math.SQRT2 * w0Mm;
      const halfL = effectiveLengthMm * 0.5;
      const mode: CavityEigenmode = {
        w0Mm,
        w1Mm: w12Mm,
        w2Mm: w12Mm,
        z1Mm: halfL,
        z2Mm: halfL,
        rayleighRangeMm: halfL,
        divergenceHalfAngleRad: lambdaMm / (Math.PI * w0Mm),
      };
      if (isValidEigenmode(mode)) {
        eigenmode = mode;
      }
    } else if (
      stabilityClass === 'stable' &&
      g1g2 > 1e-12 &&
      g1g2 < 1 - 1e-12 &&
      effectiveLengthMm > 0
    ) {
      const oneMinusG1G2 = 1 - g1g2;
      const denom = g1 + g2 - 2 * g1g2;
      if (Math.abs(denom) > 1e-15) {
        const w0Sq =
          ((lambdaMm * effectiveLengthMm) / Math.PI) *
          Math.sqrt((g1g2 * oneMinusG1G2) / (denom * denom));
        const w1Sq =
          ((lambdaMm * effectiveLengthMm) / Math.PI) *
          Math.sqrt(g2 / (g1 * oneMinusG1G2));
        const w2Sq =
          ((lambdaMm * effectiveLengthMm) / Math.PI) *
          Math.sqrt(g1 / (g2 * oneMinusG1G2));
        const z1Mm = ((g2 * (1 - g1)) / denom) * effectiveLengthMm;
        const z2Mm = effectiveLengthMm - z1Mm;
        const w0Mm = Math.sqrt(w0Sq);
        const mode: CavityEigenmode = {
          w0Mm,
          w1Mm: Math.sqrt(w1Sq),
          w2Mm: Math.sqrt(w2Sq),
          z1Mm,
          z2Mm,
          rayleighRangeMm: (Math.PI * w0Sq) / lambdaMm,
          divergenceHalfAngleRad: lambdaMm / (Math.PI * w0Mm),
        };
        if (isValidEigenmode(mode)) {
          eigenmode = mode;
        }
      }
    }

    return {
      g1,
      g2,
      g1g2,
      effectiveLengthMm,
      opticalLengthMm,
      roundTripMatrix: matrix,
      detM: det,
      stabilityParam,
      stabilityClass,
      longitudinalModeSpacingHz,
      eigenmode,
    };
  }

  // Cavity with internal thin lens
  const fMm = input.internalLensFocalMm as number;
  const d1 = input.internalLensDistFromM1Mm ?? effectiveLengthMm * 0.5;
  const d2 = effectiveLengthMm - d1;

  const legElements: OpticalElement[] = [
    { type: 'free-space', lengthMm: d1 },
    { type: 'thin-lens', focalLengthMm: fMm },
    { type: 'free-space', lengthMm: d2 },
  ];
  const fullElements: OpticalElement[] = [
    ...legElements,
    { type: 'spherical-mirror', radiusMm: input.R2Mm },
    { type: 'free-space', lengthMm: d2 },
    { type: 'thin-lens', focalLengthMm: fMm },
    { type: 'free-space', lengthMm: d1 },
    { type: 'spherical-mirror', radiusMm: input.R1Mm },
  ];

  const { matrix, det, stabilityParam } = computeRoundTripABCD(fullElements);
  const stabilityClass = classifyStability(stabilityParam);

  let eigenmode: CavityEigenmode | null = null;
  const [[A, B], [, D]] = matrix;

  if (stabilityClass === 'stable' && Math.abs(B) > 1e-12) {
    const rootTerm = Math.sqrt(Math.max(0, 1 - stabilityParam * stabilityParam));
    if (rootTerm > 1e-15) {
      const w1Sq = (lambdaMm * Math.abs(B)) / (Math.PI * rootTerm);
      const w1Mm = Math.sqrt(w1Sq);

      // Complex beam parameter q1 immediately after M1 propagating toward M2
      const invQ1 = complex((D - A) / (2 * B), -rootTerm / Math.abs(B));
      const q1 = cInv(invQ1);

      // Propagate q1 through M_{d1} -> M_f -> M_{d2} to reach M2
      const { matrix: legM } = computeRoundTripABCD(legElements);
      const qAtM2 = cDiv(
        complex(legM[0][0] * q1.re + legM[0][1], legM[0][0] * q1.im),
        complex(legM[1][0] * q1.re + legM[1][1], legM[1][0] * q1.im),
      );
      const invQ2 = cInv(qAtM2);
      const w2Mm =
        invQ2.im < 0 ? Math.sqrt(-lambdaMm / (Math.PI * invQ2.im)) : Number.NaN;

      // Locate waist in arm 1 (M1 -> lens) or arm 2 (lens -> M2)
      const z1Arm1 = -q1.re;
      const zRArm1 = q1.im;
      const w0Arm1 = Math.sqrt((lambdaMm * zRArm1) / Math.PI);

      const qBeforeLens = cAdd(q1, complex(d1, 0));
      const invQAfterLens = cInv(qBeforeLens);
      const invQAfterLensShifted = complex(
        invQAfterLens.re - 1 / fMm,
        invQAfterLens.im,
      );
      const qAfterLens = cInv(invQAfterLensShifted);
      const zArm2 = -qAfterLens.re;
      const zRArm2 = qAfterLens.im;
      const w0Arm2 = Math.sqrt((lambdaMm * zRArm2) / Math.PI);

      let w0Mm = w0Arm1;
      let z1Mm = z1Arm1;
      let rayleighRangeMm = zRArm1;

      if (z1Arm1 < -1e-9 || z1Arm1 > d1 + 1e-9) {
        if (zArm2 >= -1e-9 && zArm2 <= d2 + 1e-9) {
          w0Mm = w0Arm2;
          z1Mm = d1 + zArm2;
          rayleighRangeMm = zRArm2;
        }
      }

      const mode: CavityEigenmode = {
        w0Mm,
        w1Mm,
        w2Mm,
        z1Mm,
        z2Mm: effectiveLengthMm - z1Mm,
        rayleighRangeMm,
        divergenceHalfAngleRad: lambdaMm / (Math.PI * w0Mm),
      };
      if (isValidEigenmode(mode)) {
        eigenmode = mode;
      }
    }
  }

  return {
    g1,
    g2,
    g1g2,
    effectiveLengthMm,
    opticalLengthMm,
    roundTripMatrix: matrix,
    detM: det,
    stabilityParam,
    stabilityClass,
    longitudinalModeSpacingHz,
    eigenmode,
  };
}
