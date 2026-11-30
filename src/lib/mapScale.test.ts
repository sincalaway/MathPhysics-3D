import { describe, expect, it } from 'vitest';
import { calculateMapScale } from './mapScale';

describe('比例尺距离换算模型', () => {
  it('把默认地图距离 3 cm 与 1:50,000 换算为 1.5 km', () => {
    expect(calculateMapScale({ mapDistanceCm: 3, denominator: 50_000 })).toEqual({
      mapDistanceCm: 3,
      denominator: 50_000,
      scaleLabel: '1:50,000',
      oneCmGroundCm: 50_000,
      oneCmGroundMeters: 500,
      groundDistanceCm: 150_000,
      groundDistanceMeters: 1_500,
      groundDistanceKm: 1.5,
      groundDistanceText: '1.5 km',
    });
  });

  it('先在相同单位下相乘，再正确换算为米', () => {
    expect(calculateMapScale({ mapDistanceCm: 2.5, denominator: 20_000 })).toMatchObject({
      oneCmGroundMeters: 200,
      groundDistanceCm: 50_000,
      groundDistanceMeters: 500,
      groundDistanceKm: 0.5,
      groundDistanceText: '500 m',
    });
  });

  it('实际距离达到 1000 m 时切换为 km 且格式紧凑', () => {
    expect(calculateMapScale({ mapDistanceCm: 4, denominator: 100_000 })).toMatchObject({
      groundDistanceMeters: 4_000,
      groundDistanceKm: 4,
      groundDistanceText: '4 km',
    });
  });

  it('覆盖最小和最大动画输入端点', () => {
    expect(calculateMapScale({ mapDistanceCm: 1, denominator: 10_000 }).groundDistanceText).toBe('100 m');
    expect(calculateMapScale({ mapDistanceCm: 10, denominator: 100_000 })).toMatchObject({
      groundDistanceMeters: 10_000,
      groundDistanceKm: 10,
      groundDistanceText: '10 km',
    });
  });

  it('每组合法输入都满足同单位的比例换算关系', () => {
    for (let mapDistanceCm = 1; mapDistanceCm <= 10; mapDistanceCm += 0.5) {
      for (let denominator = 10_000; denominator <= 100_000; denominator += 10_000) {
        const result = calculateMapScale({ mapDistanceCm, denominator });
        expect(result.groundDistanceCm).toBe(mapDistanceCm * denominator);
        expect(result.groundDistanceMeters).toBe(result.groundDistanceCm / 100);
        expect(result.groundDistanceKm).toBe(result.groundDistanceCm / 100_000);
      }
    }
  });

  it.each([
    { mapDistanceCm: 0.5, denominator: 50_000 },
    { mapDistanceCm: 10.5, denominator: 50_000 },
    { mapDistanceCm: 2.2, denominator: 50_000 },
    { mapDistanceCm: Number.NaN, denominator: 50_000 },
    { mapDistanceCm: Number.POSITIVE_INFINITY, denominator: 50_000 },
    { mapDistanceCm: 3, denominator: 0 },
    { mapDistanceCm: 3, denominator: 9_999 },
    { mapDistanceCm: 3, denominator: 55_000 },
    { mapDistanceCm: 3, denominator: 100_001 },
    { mapDistanceCm: 3, denominator: 50_000.5 },
  ])('拒绝超范围、非步进、非有限或非法比例分母输入 %#', (input) => {
    expect(() => calculateMapScale(input)).toThrow(RangeError);
  });
});
