import { describe, it, expect } from 'vitest';
import {
  qwotToPhysicalNm,
  evaluateThinFilmAtWavelength,
  sweepThinFilmSpectrum,
  computeIncoherentPlateTransmittance,
  computeAdmittanceLocus,
  computeHighReflectorBandwidth,
  computeQuarterWaveBrewsterAngleDeg,
  type ThinFilmStackInput,
} from '../../src/physics/thinFilm';

describe('Thin Film Transfer Matrix Engine (SPEC §4.1 Ground Truth)', () => {
  it('Target 1 (HW2 Calc 1): Single MgF2 layer at lambda0/4 and lambda0/2', () => {
    const lambda0 = 550;
    const n1 = 1.38;

    const quarterWaveStack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 0,
      layers: [
        {
          name: 'MgF2 (L/4)',
          n: n1,
          k: 0,
          physicalThicknessNm: qwotToPhysicalNm(1, n1, lambda0),
        },
      ],
    };

    const resQ = evaluateThinFilmAtWavelength(quarterWaveStack, lambda0, 's');
    expect(resQ.admittanceS.re).toBeCloseTo(1.2528947, 6);
    expect(Math.abs(resQ.admittanceS.im)).toBeLessThan(1e-9);
    expect(resQ.R).toBeCloseTo(0.01260079, 6);
    expect(resQ.R + resQ.T).toBeCloseTo(1, 12);

    const halfWaveStack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 0,
      layers: [
        {
          name: 'MgF2 (L/2)',
          n: n1,
          k: 0,
          physicalThicknessNm: qwotToPhysicalNm(2, n1, lambda0),
        },
      ],
    };

    const resH = evaluateThinFilmAtWavelength(halfWaveStack, lambda0, 's');
    expect(resH.admittanceS.re).toBeCloseTo(1.52, 6);
    expect(Math.abs(resH.admittanceS.im)).toBeLessThan(1e-9);
    expect(resH.R).toBeCloseTo(0.042579995, 6);
  });

  it('Target 2: Ideal quarter-wave AR (n1 = sqrt(n0 * ns)) yields zero reflectance', () => {
    const lambda0 = 550;
    const n0 = 1.0;
    const ns = 1.52;
    const nIdeal = Math.sqrt(n0 * ns);

    const stack: ThinFilmStackInput = {
      incidentIndex: n0,
      substrateIndex: ns,
      angleDeg: 0,
      layers: [
        {
          name: 'Ideal AR',
          n: nIdeal,
          k: 0,
          physicalThicknessNm: qwotToPhysicalNm(1, nIdeal, lambda0),
        },
      ],
    };

    const res = evaluateThinFilmAtWavelength(stack, lambda0, 'avg');
    expect(res.R).toBeLessThan(1e-12);
    expect(res.T).toBeGreaterThan(1 - 1e-12);
  });

  it('Target 3 (Courseware 1.4 P11): MgF2 d=100nm at lambda=600nm', () => {
    const stack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 0,
      layers: [
        {
          name: 'MgF2',
          n: 1.38,
          k: 0,
          physicalThicknessNm: 100,
        },
      ],
    };

    const res = evaluateThinFilmAtWavelength(stack, 600, 'avg');
    expect(res.R).toBeCloseTo(0.01308622, 6);
    expect(res.T).toBeCloseTo(0.98691378, 6);
  });

  it('Target 4 (HW2 Calc 2): 3-layer AR S|M 2H L|A -> [L, 2H, M], plate T, and negative reversed order', () => {
    const lambda0 = 530;
    const nM = 1.62;
    const nH = 2.0;
    const nL = 1.38;

    const stack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 0,
      layers: [
        { name: 'L', n: nL, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, nL, lambda0) },
        { name: '2H', n: nH, k: 0, physicalThicknessNm: qwotToPhysicalNm(2, nH, lambda0) },
        { name: 'M', n: nM, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, nM, lambda0) },
      ],
    };

    const res = evaluateThinFilmAtWavelength(stack, lambda0, 'avg');
    expect(res.R).toBeCloseTo(0.002398385, 6);
    expect(res.T).toBeCloseTo(0.997601615, 6);

    const plate = computeIncoherentPlateTransmittance(res.R, res.T, 1.0, 1.52, 0, 'avg');
    expect(plate.singleSideT).toBeCloseTo(0.95522129, 6);
    expect(plate.doubleSideT).toBeCloseTo(0.99521471, 6);

    // Negative test: reversed layer order [M, 2H, L] must NOT match the AR result
    const reversedStack: ThinFilmStackInput = {
      ...stack,
      layers: [...stack.layers].reverse(),
    };
    const reversedRes = evaluateThinFilmAtWavelength(reversedStack, lambda0, 'avg');
    expect(reversedRes.R).toBeCloseTo(0.125123, 5);
    expect(reversedRes.R).toBeGreaterThan(0.1);
  });

  it('Target 5 (HW2 Calc 3): 4-layer AR S|SiO2(L/4) Al2O3(L/4) ZrO2(L/2) MgF2(L/4)|A', () => {
    const lambda0 = 550;
    const stack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 0,
      layers: [
        { name: 'MgF2', n: 1.38, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, 1.38, lambda0) },
        { name: 'ZrO2', n: 2.05, k: 0, physicalThicknessNm: qwotToPhysicalNm(2, 2.05, lambda0) },
        { name: 'Al2O3', n: 1.62, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, 1.62, lambda0) },
        { name: 'SiO2', n: 1.46, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, 1.46, lambda0) },
      ],
    };

    const res = evaluateThinFilmAtWavelength(stack, lambda0, 's');
    expect(res.admittanceS.re).toBeCloseTo(1.01763086, 6);
    expect(res.R).toBeCloseTo(0.00007635956, 7);
  });

  it('Target 6 (HW3 Calc 2): HR stack G|(HL)^3 H|A and stopband width', () => {
    const lambda0 = 600;
    const nH = 2.35;
    const nL = 1.38;
    const dH = qwotToPhysicalNm(1, nH, lambda0);
    const dL = qwotToPhysicalNm(1, nL, lambda0);

    const stack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 0,
      layers: [
        { name: 'H', n: nH, k: 0, physicalThicknessNm: dH },
        { name: 'L', n: nL, k: 0, physicalThicknessNm: dL },
        { name: 'H', n: nH, k: 0, physicalThicknessNm: dH },
        { name: 'L', n: nL, k: 0, physicalThicknessNm: dL },
        { name: 'H', n: nH, k: 0, physicalThicknessNm: dH },
        { name: 'L', n: nL, k: 0, physicalThicknessNm: dL },
        { name: 'H', n: nH, k: 0, physicalThicknessNm: dH },
      ],
    };

    const res = evaluateThinFilmAtWavelength(stack, lambda0, 's');
    expect(res.admittanceS.re).toBeCloseTo(88.598178, 5);
    expect(res.R).toBeCloseTo(0.95585450, 6);
    expect(res.T).toBeCloseTo(0.04414550, 6);

    const bw = computeHighReflectorBandwidth(nH, nL, lambda0, 1);
    expect(bw.wavenumberWidth).toBeCloseTo(0.33496097, 6);
    expect(bw.wavelengthWidthExactNm).toBeCloseTo(206.77661, 4);
  });

  it('Target 7: Oblique incidence conservation, Brewster angle, TIR, and admittance locus continuity', () => {
    const lambda0 = 550;
    const stack: ThinFilmStackInput = {
      incidentIndex: 1.0,
      substrateIndex: 1.52,
      angleDeg: 35,
      layers: [
        { name: 'H', n: 2.2, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, 2.2, lambda0) },
        { name: 'L', n: 1.46, k: 0, physicalThicknessNm: qwotToPhysicalNm(1, 1.46, lambda0) },
      ],
    };

    for (const angle of [0, 15, 35, 60]) {
      const res = evaluateThinFilmAtWavelength({ ...stack, angleDeg: angle }, 580, 'avg');
      expect(Math.abs(res.Rs + res.Ts - 1)).toBeLessThan(1e-12);
      expect(Math.abs(res.Rp + res.Tp - 1)).toBeLessThan(1e-12);
      expect(Math.abs(res.As)).toBeLessThan(1e-12);
      expect(Math.abs(res.Ap)).toBeLessThan(1e-12);
    }

    // Bare glass Brewster angle: Rp < 1e-12
    const brewsterDeg = (Math.atan(1.52 / 1.0) * 180) / Math.PI;
    const brewsterRes = evaluateThinFilmAtWavelength(
      { incidentIndex: 1.0, substrateIndex: 1.52, angleDeg: brewsterDeg, layers: [] },
      lambda0,
      'p',
    );
    expect(brewsterRes.Rp).toBeLessThan(1e-12);
    expect(brewsterRes.Rs).toBeGreaterThan(0.1);

    // Quarter-wave polarizing Brewster angle helper (MacNeille prism cube n0 = 1.52; in air n0=1.0 sin > 1 -> null)
    expect(computeQuarterWaveBrewsterAngleDeg(1.0, 2.35, 1.38)).toBeNull();
    const qwBrewster = computeQuarterWaveBrewsterAngleDeg(1.52, 2.35, 1.38);
    expect(qwBrewster).not.toBeNull();
    expect(qwBrewster!).toBeCloseTo(51.528, 2);
    expect(qwBrewster!).toBeGreaterThan(45);
    expect(qwBrewster!).toBeLessThan(90);

    // Total Internal Reflection (TIR): n0 > ns, sin(theta0) > ns/n0
    const tirRes = evaluateThinFilmAtWavelength(
      { incidentIndex: 1.52, substrateIndex: 1.0, angleDeg: 50, layers: [] },
      lambda0,
      'avg',
    );
    expect(tirRes.Rs).toBeCloseTo(1, 12);
    expect(tirRes.Rp).toBeCloseTo(1, 12);
    expect(tirRes.Ts).toBeCloseTo(0, 12);
    expect(tirRes.Tp).toBeCloseTo(0, 12);

    // Admittance locus continuity & boundary matching
    const normalStack: ThinFilmStackInput = { ...stack, angleDeg: 0 };
    const evalEnd = evaluateThinFilmAtWavelength(normalStack, lambda0, 's');
    const locus = computeAdmittanceLocus(normalStack, lambda0, 's', 20);
    expect(locus.length).toBeGreaterThan(20);
    expect(locus[0].layerIndex).toBe(-1);
    expect(locus[0].realY).toBeCloseTo(1.52, 9);
    expect(locus[0].imagY).toBeCloseTo(0, 9);

    const last = locus[locus.length - 1];
    expect(last.realY).toBeCloseTo(evalEnd.admittanceS.re, 6);
    expect(last.imagY).toBeCloseTo(evalEnd.admittanceS.im, 6);
    for (const pt of locus) {
      expect(Number.isFinite(pt.realY)).toBe(true);
      expect(Number.isFinite(pt.imagY)).toBe(true);
    }

    // Spectrum sweep sanity
    const sweep = sweepThinFilmSpectrum(normalStack, 400, 700, 10, 'avg');
    expect(sweep.length).toBe(31);
    expect(sweep[0].wavelengthNm).toBe(400);
    expect(sweep[sweep.length - 1].wavelengthNm).toBe(700);
  });
});
