import { describe, expect, it } from 'vitest';
import { fresnelNumber, fresnelSlitState, integrateAmplitude } from './fresnelDiffraction';

const input = { wavelengthM: 550e-9, slitWidthM: 0.2e-3, screenDistanceM: 0.1 };

function gaussLegendreAmplitude(xM: number, parameters = input, order = 64): [number, number] {
  const halfWidth = parameters.slitWidthM / 2;
  let real = 0;
  let imag = 0;
  for (let i = 0; i < order / 2; i += 1) {
    let root = Math.cos(Math.PI * (i + 0.75) / (order + 0.5));
    let derivative = 0;
    for (let iteration = 0; iteration < 20; iteration += 1) {
      let previous = 1;
      let current = root;
      for (let degree = 2; degree <= order; degree += 1) {
        const next = ((2 * degree - 1) * root * current - (degree - 1) * previous) / degree;
        previous = current;
        current = next;
      }
      derivative = order * (root * current - previous) / (root * root - 1);
      const nextRoot = root - current / derivative;
      if (Math.abs(nextRoot - root) < 1e-15) {
        root = nextRoot;
        break;
      }
      root = nextRoot;
    }
    let previous = 1;
    let current = root;
    for (let degree = 2; degree <= order; degree += 1) {
      const next = ((2 * degree - 1) * root * current - (degree - 1) * previous) / degree;
      previous = current;
      current = next;
    }
    derivative = order * (root * current - previous) / (root * root - 1);
    const weight = 2 / ((1 - root * root) * derivative * derivative);
    const xi = halfWidth * root;
    for (const slitPosition of [-xi, xi]) {
      const phase = Math.PI * (xM - slitPosition) ** 2 / (parameters.wavelengthM * parameters.screenDistanceM);
      real += weight * Math.cos(phase);
      imag += weight * Math.sin(phase);
    }
  }
  return [halfWidth * real, halfWidth * imag];
}

describe('傍轴单缝 Fresnel 数值模型', () => {
  it('默认参数的全缝宽 Fresnel 数约为 0.727273', () => expect(fresnelNumber(input)).toBeCloseTo(0.727272727, 8));
  it('与独立 Gauss–Legendre oracle 一致，并覆盖滑块参数边界', () => {
    const cases = [
      { parameters: input, positions: [-0.00021, -0.00007, 0, 0.00013, 0.00021] },
      { parameters: { wavelengthM: 450e-9, slitWidthM: 0.5e-3, screenDistanceM: 0.03 }, positions: [-0.00042, 0, 0.00042] },
      { parameters: { wavelengthM: 650e-9, slitWidthM: 0.05e-3, screenDistanceM: 0.5 }, positions: [-0.0015, 0, 0.0015] },
    ];
    for (const { parameters, positions } of cases) {
      const ref0 = gaussLegendreAmplitude(0, parameters);
      const referenceMagnitudeSquared = ref0[0] ** 2 + ref0[1] ** 2;
      for (const x of positions) {
        const [refReal, refImag] = gaussLegendreAmplitude(x, parameters);
        const state = fresnelSlitState(x, parameters, 1024);
        const expected = (refReal ** 2 + refImag ** 2) / referenceMagnitudeSquared;
        const scaledFieldError = Math.hypot(state.amplitudeReal - refReal, state.amplitudeImag - refImag) / parameters.slitWidthM;
        expect(scaledFieldError).toBeLessThan(2e-7);
        expect(state.intensity).toBeCloseTo(expected, 6);
      }
    }
  });
  it('满足中心对称性并保留不超过 1 的可能性', () => {
    for (const x of [0.00003, 0.00011, 0.0002]) expect(fresnelSlitState(x, input).intensity).toBeCloseTo(fresnelSlitState(-x, input).intensity, 12);
    const highFresnelInput = { ...input, slitWidthM: 0.5e-3, screenDistanceM: 0.03 };
    const values = Array.from({ length: 81 }, (_, i) => fresnelSlitState((i - 40) * 0.00001, highFresnelInput).intensity);
    expect(values.some((value) => value > 1)).toBe(true);
  });
  it('远场小缝极限接近按轴上归一化的 sinc²', () => {
    const far = { wavelengthM: 550e-9, slitWidthM: 20e-6, screenDistanceM: 10 };
    for (const x of [-0.08, -0.03, 0.03, 0.08]) {
      const beta = Math.PI * far.slitWidthM * x / (far.wavelengthM * far.screenDistanceM);
      const expected = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
      expect(fresnelSlitState(x, far, 1024).intensity).toBeCloseTo(expected, 3);
    }
  });
  it.each([[NaN, 1, 1], [0, 1, 1], [1, -1, 1], [1, 1, Infinity]])('拒绝有限性或正值不满足的输入 %s/%s/%s', (wavelengthM, slitWidthM, screenDistanceM) => {
    expect(() => fresnelSlitState(0, { wavelengthM, slitWidthM, screenDistanceM })).toThrow(RangeError);
  });
  it('拒绝奇数积分段和非有限屏位', () => {
    expect(() => integrateAmplitude(0, input, 3)).toThrow(RangeError);
    expect(() => fresnelSlitState(Infinity, input)).toThrow(RangeError);
  });
  it('批量位置扫描在合理时间内完成，避免交互卡顿回归', () => {
    const start = performance.now();
    for (let i = 0; i < 80; i += 1) fresnelSlitState((i - 40) * 1e-5, input);
    expect(performance.now() - start).toBeLessThan(1000);
  });
});
