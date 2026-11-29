export type UniformMotionInputs = {
  speed: number;
  time: number;
};

function assertNonNegativeFinite(value: number, label: string): void {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${label}必须是非负有限数值`);
}

export function uniformDistance(speed: number, time: number): number {
  assertNonNegativeFinite(speed, '速度');
  assertNonNegativeFinite(time, '时间');
  const distance = speed * time;
  if (!Number.isFinite(distance)) throw new RangeError('计算得到的路程超出有限数值范围');
  return distance;
}

export function uniformSpeed(distance: number, time: number): number | null {
  assertNonNegativeFinite(distance, '路程');
  assertNonNegativeFinite(time, '时间');
  if (time === 0) return null;
  const speed = distance / time;
  if (!Number.isFinite(speed)) throw new RangeError('计算得到的速度超出有限数值范围');
  return speed;
}

export function uniformTime(distance: number, speed: number): number | null {
  assertNonNegativeFinite(distance, '路程');
  assertNonNegativeFinite(speed, '速度');
  if (speed === 0) return null;
  const time = distance / speed;
  if (!Number.isFinite(time)) throw new RangeError('计算得到的时间超出有限数值范围');
  return time;
}

export function uniformMotionState(speed: number, duration: number, progress: number) {
  assertNonNegativeFinite(speed, '速度');
  assertNonNegativeFinite(duration, '总时间');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) throw new RangeError('进度必须在 0 到 1 之间');
  const time = duration * progress;
  const distance = uniformDistance(speed, time);
  const totalDistance = uniformDistance(speed, duration);
  return { time, distance, totalDistance, progress };
}
