import { describe, expect, it } from 'vitest';
import { uniformDistance, uniformMotionState, uniformSpeed, uniformTime } from './uniformMotion';

describe('匀速直线运动模型', () => {
  it('按 s=vt 计算并随进度得到轨迹状态', () => {
    expect(uniformDistance(6, 6)).toBe(36);
    expect(uniformMotionState(6, 6, 0.5)).toEqual({ time: 3, distance: 18, totalDistance: 36, progress: 0.5 });
  });

  it('在正除数时分别反求速度和时间', () => {
    expect(uniformSpeed(20, 4)).toBe(5);
    expect(uniformTime(18, 3)).toBe(6);
  });

  it('精确避免除零，并保留零速率的物理边界', () => {
    expect(uniformDistance(0, 8)).toBe(0);
    expect(uniformSpeed(0, 0)).toBeNull();
    expect(uniformTime(0, 0)).toBeNull();
    expect(uniformTime(12, 0)).toBeNull();
    expect(() => uniformSpeed(1, -1)).toThrow(RangeError);
  });
});
