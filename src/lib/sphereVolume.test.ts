import { describe, expect, it } from 'vitest';
import { sphereVolume, sphereVolumeFromDiameter } from './sphereVolume';

describe('sphereVolume', () => {
  it('计算半径、直径和总体积，并在边界使用 p³', () => {
    const model = sphereVolume(3, 0.5);
    expect(model.diameter).toBe(6);
    expect(model.volume).toBeCloseTo(36 * Math.PI, 12);
    expect(model.currentRadius).toBe(1.5);
    expect(model.volumeRatio).toBe(0.125);
    expect(model.currentVolume).toBeCloseTo(4.5 * Math.PI, 12);
    expect(sphereVolume(3, 0).currentVolume).toBe(0);
    expect(sphereVolume(3, 1).currentVolume).toBeCloseTo(36 * Math.PI, 12);
  });

  it('支持直径公式并钳制进度', () => {
    expect(sphereVolumeFromDiameter(6)).toBeCloseTo(36 * Math.PI, 12);
    expect(sphereVolume(3, -1).progress).toBe(0);
    expect(sphereVolume(3, 2).progress).toBe(1);
  });

  it('拒绝非正半径或直径', () => {
    expect(() => sphereVolume(0)).toThrow(RangeError);
    expect(() => sphereVolume(-2)).toThrow(RangeError);
    expect(() => sphereVolumeFromDiameter(0)).toThrow(RangeError);
  });
});
