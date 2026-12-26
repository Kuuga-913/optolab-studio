export interface Complex {
  re: number;
  im: number;
}

export const COMPLEX_ZERO: Complex = { re: 0, im: 0 };
export const COMPLEX_ONE: Complex = { re: 1, im: 0 };
export const COMPLEX_I: Complex = { re: 0, im: 1 };

export function complex(re: number, im = 0): Complex {
  return { re, im };
}

export function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function cSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}

export function cMul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function cDiv(a: Complex, b: Complex): Complex {
  const denom = b.re * b.re + b.im * b.im;
  if (denom === 0) {
    throw new Error('Complex division by zero');
  }
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
}

export function cScale(a: Complex, s: number): Complex {
  return { re: a.re * s, im: a.im * s };
}

export function cNeg(a: Complex): Complex {
  return { re: -a.re, im: -a.im };
}

export function cConj(a: Complex): Complex {
  return { re: a.re, im: -a.im };
}

export function cInv(a: Complex): Complex {
  const denom = a.re * a.re + a.im * a.im;
  if (denom === 0) {
    throw new Error('Complex inversion of zero');
  }
  return { re: a.re / denom, im: -a.im / denom };
}

export function cAbs2(a: Complex): number {
  return a.re * a.re + a.im * a.im;
}

export function cAbs(a: Complex): number {
  return Math.hypot(a.re, a.im);
}

export function cArg(a: Complex): number {
  return Math.atan2(a.im, a.re);
}

/**
 * Principal complex square root with Re >= 0 (and Im >= 0 when Re === 0).
 */
export function cSqrt(a: Complex): Complex {
  const r = Math.hypot(a.re, a.im);
  if (r === 0) {
    return { re: 0, im: 0 };
  }
  if (a.re >= 0) {
    const u = Math.sqrt((r + a.re) * 0.5);
    const v = u === 0 ? 0 : a.im / (2 * u);
    return { re: u, im: v };
  }
  const vMag = Math.sqrt((r - a.re) * 0.5);
  const v = a.im >= 0 ? vMag : -vMag;
  const u = v === 0 ? 0 : a.im / (2 * v);
  return { re: u, im: v };
}

export function cCos(a: Complex): Complex {
  return {
    re: Math.cos(a.re) * Math.cosh(a.im),
    im: -Math.sin(a.re) * Math.sinh(a.im),
  };
}

export function cSin(a: Complex): Complex {
  return {
    re: Math.sin(a.re) * Math.cosh(a.im),
    im: Math.cos(a.re) * Math.sinh(a.im),
  };
}

export function cExp(a: Complex): Complex {
  const mag = Math.exp(a.re);
  return {
    re: mag * Math.cos(a.im),
    im: mag * Math.sin(a.im),
  };
}
