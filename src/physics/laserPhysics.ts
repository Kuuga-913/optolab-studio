import { C_LIGHT } from './resonator.ts';

export { C_LIGHT };

export function computeSpectralLinewidth(
  wavelengthNm: number,
  deltaLambdaNm: number,
): {
  deltaNuHz: number;
  coherenceLengthMm: number;
  coherenceLengthM: number;
} {
  if (wavelengthNm <= 0) {
    throw new Error(`Wavelength must be positive, got ${wavelengthNm}`);
  }
  if (deltaLambdaNm < 0) {
    throw new Error(`deltaLambdaNm must be non-negative, got ${deltaLambdaNm}`);
  }
  if (deltaLambdaNm === 0) {
    return {
      deltaNuHz: 0,
      coherenceLengthMm: Number.POSITIVE_INFINITY,
      coherenceLengthM: Number.POSITIVE_INFINITY,
    };
  }
  const lambdaM = wavelengthNm * 1e-9;
  const deltaLambdaM = deltaLambdaNm * 1e-9;
  const deltaNuHz = (C_LIGHT * deltaLambdaM) / (lambdaM * lambdaM);
  const coherenceLengthM = C_LIGHT / deltaNuHz;
  const coherenceLengthMm = coherenceLengthM * 1e3;

  return {
    deltaNuHz,
    coherenceLengthMm,
    coherenceLengthM,
  };
}

export function computeGaussianBeamAtZ(
  w0Mm: number,
  wavelengthNm: number,
  zMm: number,
): {
  rayleighRangeMm: number;
  wMm: number;
  radiusOfCurvatureMm: number | null;
  halfDivergenceRad: number;
} {
  if (w0Mm <= 0) {
    throw new Error(`Beam waist w0Mm must be positive, got ${w0Mm}`);
  }
  if (wavelengthNm <= 0) {
    throw new Error(`Wavelength must be positive, got ${wavelengthNm}`);
  }

  const lambdaMm = wavelengthNm * 1e-6;
  const rayleighRangeMm = (Math.PI * w0Mm * w0Mm) / lambdaMm;
  const zRatio = zMm / rayleighRangeMm;
  const wMm = w0Mm * Math.sqrt(1 + zRatio * zRatio);
  const radiusOfCurvatureMm =
    zMm === 0 ? null : zMm * (1 + (rayleighRangeMm / zMm) ** 2);
  const halfDivergenceRad = lambdaMm / (Math.PI * w0Mm);

  return {
    rayleighRangeMm,
    wMm,
    radiusOfCurvatureMm,
    halfDivergenceRad,
  };
}

export function transformGaussianByThinLens(
  w0Mm: number,
  wavelengthNm: number,
  s0Mm: number,
  focalLengthMm: number,
): {
  w0OutMm: number;
  s0OutMm: number;
  rayleighOutMm: number;
} {
  if (w0Mm <= 0) {
    throw new Error(`Beam waist w0Mm must be positive, got ${w0Mm}`);
  }
  if (wavelengthNm <= 0) {
    throw new Error(`Wavelength must be positive, got ${wavelengthNm}`);
  }
  if (focalLengthMm === 0) {
    throw new Error('Focal length cannot be zero');
  }

  const lambdaMm = wavelengthNm * 1e-6;
  const zR = (Math.PI * w0Mm * w0Mm) / lambdaMm;
  const diff = s0Mm - focalLengthMm;
  const denom = diff * diff + zR * zR;

  const w0OutMm = (w0Mm * Math.abs(focalLengthMm)) / Math.sqrt(denom);
  const rayleighOutMm = (focalLengthMm * focalLengthMm * zR) / denom;
  const s0OutMm =
    focalLengthMm + (focalLengthMm * focalLengthMm * diff) / denom;

  return {
    w0OutMm,
    s0OutMm,
    rayleighOutMm,
  };
}

export function computeModeLockingParams(
  opticalLengthMm: number,
  oscBandwidthHz: number,
): {
  repRateHz: number;
  pulseIntervalNs: number;
  pulseWidthPs: number;
} {
  if (opticalLengthMm <= 0) {
    throw new Error(
      `Optical length must be positive, got ${opticalLengthMm}`,
    );
  }
  if (oscBandwidthHz <= 0) {
    throw new Error(
      `Oscillation bandwidth must be positive, got ${oscBandwidthHz}`,
    );
  }

  const opticalLengthM = opticalLengthMm * 1e-3;
  const repRateHz = C_LIGHT / (2 * opticalLengthM);
  const pulseIntervalNs = (1 / repRateHz) * 1e9;
  const pulseWidthPs = (1 / oscBandwidthHz) * 1e12;

  return {
    repRateHz,
    pulseIntervalNs,
    pulseWidthPs,
  };
}

export function computeGainProfile(
  broadening: 'homogeneous' | 'inhomogeneous',
  detuningGHz: number[],
  lineWidthGHz: number,
  pumpRatio: number,
  saturationRatio: number,
  holeDetuningGHz = 0,
): {
  smallSignalGain: number[];
  saturatedGain: number[];
} {
  if (lineWidthGHz <= 0) {
    throw new Error(`Line width must be positive, got ${lineWidthGHz}`);
  }
  const sat = Math.max(0, saturationRatio);

  if (broadening === 'homogeneous') {
    const holeNorm = (2 * holeDetuningGHz) / lineWidthGHz;
    const oscLineshape = 1 / (1 + holeNorm * holeNorm);
    const denom = 1 + sat * oscLineshape;

    const smallSignalGain = detuningGHz.map((nu) => {
      const x = (2 * nu) / lineWidthGHz;
      return pumpRatio / (1 + x * x);
    });
    const saturatedGain = smallSignalGain.map((g0) => g0 / denom);
    return { smallSignalGain, saturatedGain };
  }

  // Inhomogeneous (Gaussian Doppler envelope + Bennett hole burning at holeDetuningGHz)
  const fourLn2 = 4 * Math.LN2;
  const homogeneousPacketWidth = lineWidthGHz * 0.08;
  const powerBroadenedPacketWidth =
    homogeneousPacketWidth * Math.sqrt(1 + sat);
  const peakHoleDepthFactor = 1 - 1 / Math.sqrt(1 + sat);

  const smallSignalGain = detuningGHz.map((nu) => {
    const u = nu / lineWidthGHz;
    return pumpRatio * Math.exp(-fourLn2 * u * u);
  });

  const saturatedGain = detuningGHz.map((nu, idx) => {
    const dNu = nu - holeDetuningGHz;
    const xHole = (2 * dNu) / powerBroadenedPacketWidth;
    const holeLorentzian = 1 / (1 + xHole * xHole);
    return smallSignalGain[idx] * (1 - peakHoleDepthFactor * holeLorentzian);
  });

  return { smallSignalGain, saturatedGain };
}
