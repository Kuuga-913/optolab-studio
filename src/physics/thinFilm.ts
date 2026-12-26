import {
  type Complex,
  COMPLEX_I,
  COMPLEX_ONE,
  cAbs,
  cAbs2,
  cAdd,
  cCos,
  cDiv,
  cMul,
  cScale,
  cSin,
  cSqrt,
  cSub,
  complex,
} from './complex.ts';

export type PolarizationMode = 's' | 'p' | 'avg';

export interface ThinFilmLayer {
  id?: string;
  name: string;
  n: number;
  k: number; // >= 0, Macleod convention: n~ = n - i*k
  physicalThicknessNm: number;
}

export interface ThinFilmStackInput {
  incidentIndex: number; // n0 (real > 0, default 1.0)
  substrateIndex: number; // ns (default 1.52)
  substrateK?: number; // ks >= 0 (default 0)
  angleDeg: number; // theta0 in [0, 89.9]
  layers: ThinFilmLayer[]; // Ordered incident-medium side (j=1) -> substrate side (j=K)
}

export interface ThinFilmPointResult {
  wavelengthNm: number;
  Rs: number;
  Ts: number;
  As: number;
  Rp: number;
  Tp: number;
  Ap: number;
  R: number;
  T: number;
  A: number; // Matches requested pol ('s' | 'p' | 'avg')
  admittanceS: Complex;
  admittanceP: Complex;
  reflectionPhaseS: number; // rad in (-pi, pi]
  reflectionPhaseP: number;
}

export interface AdmittanceSample {
  layerIndex: number; // -1 for substrate start
  depthNm: number;
  realY: number;
  imagY: number;
}

export interface HrBandwidthResult {
  deltaG: number;
  wavenumberWidth: number; // 2 * deltaG
  wavelengthWidthExactNm: number;
  wavelengthWidthApproxNm: number;
}

type Matrix2C = [
  [Complex, Complex],
  [Complex, Complex],
];

export function qwotToPhysicalNm(
  qwotMultiple: number,
  n: number,
  lambda0Nm: number,
): number {
  if (n <= 0) {
    throw new Error(`Refractive index must be positive, got ${n}`);
  }
  return (qwotMultiple * lambda0Nm) / (4 * n);
}

/**
 * Computes n_z = sqrt(n_tilde^2 - n0^2 * sin^2(theta0)) under Macleod convention (n_tilde = n - i*k),
 * choosing the branch with Re(n_z) >= 0, and Im(n_z) <= 0 when Re(n_z) === 0.
 */
function computeNz(n: number, k: number, sinTermSq: number): Complex {
  const nTilde = complex(n, -Math.max(0, k));
  const nTildeSq = cMul(nTilde, nTilde);
  const arg = complex(nTildeSq.re - sinTermSq, nTildeSq.im);
  let nz = cSqrt(arg);
  if (nz.re < 0 || (nz.re === 0 && nz.im > 0)) {
    nz = complex(-nz.re, -nz.im);
  }
  if (Object.is(nz.re, -0)) {
    nz = complex(0, nz.im);
  }
  if (Object.is(nz.im, -0)) {
    nz = complex(nz.re, 0);
  }
  return nz;
}

function computeAdmittances(
  n: number,
  k: number,
  sinTermSq: number,
): { nz: Complex; etaS: Complex; etaP: Complex; isCritical: boolean } {
  const nz = computeNz(n, k, sinTermSq);
  const nTilde = complex(n, -Math.max(0, k));
  const nTildeSq = cMul(nTilde, nTilde);
  const isCritical = cAbs2(nz) < 1e-30;
  const etaS = isCritical ? complex(0, 0) : nz;
  const etaP = isCritical ? complex(1e12, 0) : cDiv(nTildeSq, nz);
  return { nz, etaS, etaP, isCritical };
}

function buildCriticalLayerMatrix(
  n: number,
  k: number,
  k0d: number,
  pol: 's' | 'p',
): Matrix2C {
  if (pol === 's') {
    return [
      [COMPLEX_ONE, complex(0, k0d)],
      [complex(0, 0), COMPLEX_ONE],
    ];
  }
  const nTilde = complex(n, -Math.max(0, k));
  const nTildeSq = cMul(nTilde, nTilde);
  return [
    [COMPLEX_ONE, complex(0, 0)],
    [cMul(COMPLEX_I, cScale(nTildeSq, k0d)), COMPLEX_ONE],
  ];
}

function buildLayerMatrix(delta: Complex, eta: Complex): Matrix2C {
  const cosD = cCos(delta);
  const sinD = cSin(delta);
  const iSinD = cMul(COMPLEX_I, sinD);
  return [
    [cosD, cDiv(iSinD, eta)],
    [cMul(cMul(COMPLEX_I, eta), sinD), cosD],
  ];
}

function mulMatrixVec(
  m: Matrix2C,
  vec: [Complex, Complex],
): [Complex, Complex] {
  return [
    cAdd(cMul(m[0][0], vec[0]), cMul(m[0][1], vec[1])),
    cAdd(cMul(m[1][0], vec[0]), cMul(m[1][1], vec[1])),
  ];
}

function normalizePhase(rad: number): number {
  let p = rad;
  if (p <= -Math.PI) {
    p += 2 * Math.PI;
  }
  if (Object.is(p, -0)) {
    p = 0;
  }
  return p;
}

function solvePolarization(
  layers: ThinFilmLayer[],
  wavelengthNm: number,
  sinTermSq: number,
  eta0: number,
  subAdmittances: {
    nz: Complex;
    etaS: Complex;
    etaP: Complex;
    isCritical: boolean;
  },
  pol: 's' | 'p',
): {
  R: number;
  T: number;
  A: number;
  admittance: Complex;
  reflectionPhase: number;
} {
  if (eta0 <= 1e-15 || !Number.isFinite(eta0)) {
    return {
      R: 1,
      T: 0,
      A: 0,
      admittance: complex(0, 0),
      reflectionPhase: Math.PI,
    };
  }

  const etaSub = pol === 's' ? subAdmittances.etaS : subAdmittances.etaP;
  let B = subAdmittances.isCritical && pol === 'p' ? complex(0, 0) : COMPLEX_ONE;
  let C = subAdmittances.isCritical
    ? pol === 's'
      ? complex(0, 0)
      : COMPLEX_ONE
    : etaSub;

  const twoPiOverLambda = (2 * Math.PI) / wavelengthNm;

  // Scan from incident side (j=0) toward substrate: if any layer has |Im(delta)| > 350
  // (intensity transmittance < e^-700 ~ 0), treat it as semi-infinite termination to prevent cosh/sinh overflow.
  let startLayerIdx = layers.length - 1;
  let opaqueTerminated = false;
  for (let j = 0; j < layers.length; j++) {
    const layer = layers[j];
    const info = computeAdmittances(layer.n, layer.k, sinTermSq);
    const imDelta = Math.abs(
      info.nz.im * twoPiOverLambda * layer.physicalThicknessNm,
    );
    if (imDelta > 350) {
      opaqueTerminated = true;
      startLayerIdx = j - 1;
      if (info.isCritical) {
        B = pol === 'p' ? complex(0, 0) : COMPLEX_ONE;
        C = pol === 'p' ? COMPLEX_ONE : complex(0, 0);
      } else {
        B = COMPLEX_ONE;
        C = pol === 's' ? info.etaS : info.etaP;
      }
      break;
    }
  }

  let logScale = 0;

  // Multiply remaining layers right-to-left from termination toward incident medium
  for (let j = startLayerIdx; j >= 0; j--) {
    const layer = layers[j];
    const info = computeAdmittances(layer.n, layer.k, sinTermSq);
    const mj = info.isCritical
      ? buildCriticalLayerMatrix(
          layer.n,
          layer.k,
          twoPiOverLambda * layer.physicalThicknessNm,
          pol,
        )
      : buildLayerMatrix(
          cScale(info.nz, twoPiOverLambda * layer.physicalThicknessNm),
          pol === 's' ? info.etaS : info.etaP,
        );
    [B, C] = mulMatrixVec(mj, [B, C]);

    const maxMag = Math.max(cAbs(B), cAbs(C));
    if (maxMag > 1e100) {
      B = cScale(B, 1 / maxMag);
      C = cScale(C, 1 / maxMag);
      logScale += Math.log(maxMag);
    }
  }

  const eta0C = complex(eta0, 0);
  const eta0B = cMul(eta0C, B);
  const num = cSub(eta0B, C);
  const den = cAdd(eta0B, C);
  const denAbs2 = cAbs2(den);
  const r = denAbs2 > 1e-30 ? cDiv(num, den) : complex(-1, 0);
  const R = cAbs2(r);
  const T =
    opaqueTerminated || subAdmittances.isCritical || logScale > 350 || denAbs2 <= 1e-30
      ? 0
      : ((4 * eta0 * Math.max(0, etaSub.re)) / denAbs2) * Math.exp(-2 * logScale);
  const rawA = 1 - R - T;
  const A = Math.abs(rawA) < 1e-15 ? 0 : Math.max(0, rawA);

  const admittance =
    cAbs2(B) > 1e-30 ? cDiv(C, B) : complex(1e12, 0);
  const reflectionPhase = normalizePhase(Math.atan2(r.im, r.re));

  return { R, T, A, admittance, reflectionPhase };
}

export function evaluateThinFilmAtWavelength(
  stack: ThinFilmStackInput,
  wavelengthNm: number,
  pol: PolarizationMode = 'avg',
): ThinFilmPointResult {
  if (wavelengthNm <= 0) {
    throw new Error(`Wavelength must be positive, got ${wavelengthNm}`);
  }
  const n0 = stack.incidentIndex;
  if (n0 <= 0) {
    throw new Error(`Incident index n0 must be positive, got ${n0}`);
  }
  const thetaRad = (stack.angleDeg * Math.PI) / 180;
  const cosTheta0 = Math.cos(thetaRad);
  const sinTheta0 = Math.sin(thetaRad);
  const sinTermSq = n0 * n0 * sinTheta0 * sinTheta0;

  const eta0S = n0 * cosTheta0;
  const eta0P = n0 / cosTheta0;

  const subK = stack.substrateK ?? 0;
  const subAdmittances = computeAdmittances(
    stack.substrateIndex,
    subK,
    sinTermSq,
  );

  const resS = solvePolarization(
    stack.layers,
    wavelengthNm,
    sinTermSq,
    eta0S,
    subAdmittances,
    's',
  );
  const resP = solvePolarization(
    stack.layers,
    wavelengthNm,
    sinTermSq,
    eta0P,
    subAdmittances,
    'p',
  );

  const R =
    pol === 's' ? resS.R : pol === 'p' ? resP.R : 0.5 * (resS.R + resP.R);
  const T =
    pol === 's' ? resS.T : pol === 'p' ? resP.T : 0.5 * (resS.T + resP.T);
  const A =
    pol === 's' ? resS.A : pol === 'p' ? resP.A : 0.5 * (resS.A + resP.A);

  return {
    wavelengthNm,
    Rs: resS.R,
    Ts: resS.T,
    As: resS.A,
    Rp: resP.R,
    Tp: resP.T,
    Ap: resP.A,
    R,
    T,
    A,
    admittanceS: resS.admittance,
    admittanceP: resP.admittance,
    reflectionPhaseS: resS.reflectionPhase,
    reflectionPhaseP: resP.reflectionPhase,
  };
}

export function sweepThinFilmSpectrum(
  stack: ThinFilmStackInput,
  minNm: number,
  maxNm: number,
  stepNm: number,
  pol: PolarizationMode = 'avg',
): ThinFilmPointResult[] {
  if (stepNm <= 0) {
    throw new Error(`stepNm must be positive, got ${stepNm}`);
  }
  if (maxNm < minNm) {
    return [];
  }
  const results: ThinFilmPointResult[] = [];
  const count = Math.floor((maxNm - minNm) / stepNm + 1e-9) + 1;
  for (let i = 0; i < count; i++) {
    const wl = minNm + i * stepNm;
    results.push(evaluateThinFilmAtWavelength(stack, wl, pol));
  }
  return results;
}

export function computeIncoherentPlateTransmittance(
  R1: number,
  T1: number,
  n0: number,
  ns: number,
  angleDeg: number,
  pol: PolarizationMode,
  R1Back?: number,
): { singleSideT: number; doubleSideT: number } {
  const bare = evaluateThinFilmAtWavelength(
    {
      incidentIndex: n0,
      substrateIndex: ns,
      substrateK: 0,
      angleDeg,
      layers: [],
    },
    550,
    pol,
  );
  const R2 = bare.R;
  const T2 = bare.T;

  const denomSingle = 1 - R1 * R2;
  const singleSideT = denomSingle > 0 ? (T1 * T2) / denomSingle : 0;

  const Rb = R1Back !== undefined ? R1Back : R1;
  const Tb = R1Back !== undefined ? Math.max(0, 1 - R1Back) : T1;
  const denomDouble = 1 - R1 * Rb;
  const doubleSideT = denomDouble > 0 ? (T1 * Tb) / denomDouble : 0;

  return { singleSideT, doubleSideT };
}

export function computeAdmittanceLocus(
  stack: ThinFilmStackInput,
  wavelengthNm: number,
  pol: 's' | 'p',
  stepsPerLayer = 24,
): AdmittanceSample[] {
  if (wavelengthNm <= 0) {
    throw new Error(`Wavelength must be positive, got ${wavelengthNm}`);
  }
  const steps = Math.max(1, Math.floor(stepsPerLayer));
  const n0 = stack.incidentIndex;
  const thetaRad = (stack.angleDeg * Math.PI) / 180;
  const sinTheta0 = Math.sin(thetaRad);
  const sinTermSq = n0 * n0 * sinTheta0 * sinTheta0;

  const subK = stack.substrateK ?? 0;
  const subAdmittances = computeAdmittances(
    stack.substrateIndex,
    subK,
    sinTermSq,
  );
  const etaSub = pol === 's' ? subAdmittances.etaS : subAdmittances.etaP;

  let baseB = subAdmittances.isCritical && pol === 'p' ? complex(0, 0) : COMPLEX_ONE;
  let baseC = subAdmittances.isCritical
    ? pol === 's'
      ? complex(0, 0)
      : COMPLEX_ONE
    : etaSub;
  let cumDepth = 0;

  const samples: AdmittanceSample[] = [
    {
      layerIndex: -1,
      depthNm: 0,
      realY: etaSub.re,
      imagY: etaSub.im,
    },
  ];

  const twoPiOverLambda = (2 * Math.PI) / wavelengthNm;

  for (let j = stack.layers.length - 1; j >= 0; j--) {
    const layer = stack.layers[j];
    const info = computeAdmittances(layer.n, layer.k, sinTermSq);
    const eta = pol === 's' ? info.etaS : info.etaP;
    const totalD = layer.physicalThicknessNm;
    const imRate = twoPiOverLambda * Math.abs(info.nz.im);
    const dCap = imRate > 0 && imRate * totalD > 50 ? 50 / imRate : totalD;

    let endB = baseB;
    let endC = baseC;

    for (let s = 1; s <= steps; s++) {
      const partialD = (s / steps) * dCap;
      const mj = info.isCritical
        ? buildCriticalLayerMatrix(
            layer.n,
            layer.k,
            twoPiOverLambda * partialD,
            pol,
          )
        : buildLayerMatrix(cScale(info.nz, twoPiOverLambda * partialD), eta);
      const [B, C] = mulMatrixVec(mj, [baseB, baseC]);
      const y = cAbs2(B) > 1e-30 ? cDiv(C, B) : complex(1e12, 0);
      samples.push({
        layerIndex: j,
        depthNm: cumDepth + partialD,
        realY: y.re,
        imagY: y.im,
      });
      if (s === steps) {
        endB = B;
        endC = C;
      }
    }

    if (dCap < totalD) {
      endB = info.isCritical && pol === 'p' ? complex(0, 0) : COMPLEX_ONE;
      endC = info.isCritical ? (pol === 's' ? complex(0, 0) : COMPLEX_ONE) : eta;
      samples.push({
        layerIndex: j,
        depthNm: cumDepth + totalD,
        realY: eta.re,
        imagY: eta.im,
      });
    } else {
      const endMax = Math.max(cAbs(endB), cAbs(endC));
      if (endMax > 1e100) {
        endB = cScale(endB, 1 / endMax);
        endC = cScale(endC, 1 / endMax);
      }
    }

    baseB = endB;
    baseC = endC;
    cumDepth += totalD;
  }

  return samples;
}

export function computeHighReflectorBandwidth(
  nH: number,
  nL: number,
  lambda0Nm: number,
  order = 1,
): HrBandwidthResult {
  const ratio = Math.abs(nH - nL) / (nH + nL);
  const deltaG = (2 / Math.PI) * Math.asin(Math.min(1, ratio));
  const wavenumberWidth = 2 * deltaG;

  const gLow = order - deltaG;
  const gHigh = order + deltaG;
  const wavelengthWidthExactNm =
    gLow > 0 ? lambda0Nm * (1 / gLow - 1 / gHigh) : Number.POSITIVE_INFINITY;
  const wavelengthWidthApproxNm = (lambda0Nm * wavenumberWidth) / (order * order);

  return {
    deltaG,
    wavenumberWidth,
    wavelengthWidthExactNm,
    wavelengthWidthApproxNm,
  };
}

export function computeQuarterWaveBrewsterAngleDeg(
  n0: number,
  nH: number,
  nL: number,
): number | null {
  if (n0 <= 0 || nH <= 0 || nL <= 0) {
    return null;
  }
  const sinTheta = (nH * nL) / (n0 * Math.sqrt(nH * nH + nL * nL));
  if (sinTheta > 1) {
    return null;
  }
  return (Math.asin(sinTheta) * 180) / Math.PI;
}
