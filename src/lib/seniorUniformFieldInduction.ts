export type SeniorUniformFieldInductionState = {
  time: number; fieldT: number; fieldChangeRateTPerS: number; fluxWb: number;
  emfV: number; currentA: number;
  currentDirection: 'clockwise' | 'counterclockwise' | 'none';
  inducedFieldDirection: 'positive-normal' | 'negative-normal' | 'none';
};

export function seniorUniformFieldInductionState(turns: number, areaM2: number, initialFieldT: number, finalFieldT: number, durationS: number, resistanceOhm: number, progress: number): SeniorUniformFieldInductionState {
  if (![turns, areaM2, initialFieldT, finalFieldT, durationS, resistanceOhm, progress].every(Number.isFinite) || !Number.isInteger(turns) || turns < 1 || areaM2 <= 0 || durationS <= 0 || resistanceOhm <= 0 || progress < 0 || progress > 1) throw new RangeError('invalid induction parameters');
  const time = progress * durationS;
  const fieldChangeRateTPerS = (finalFieldT - initialFieldT) / durationS;
  const fieldT = initialFieldT + fieldChangeRateTPerS * time;
  const fluxWb = fieldT * areaM2;
  const emfV = -turns * areaM2 * fieldChangeRateTPerS;
  const currentA = emfV / resistanceOhm;
  const currentDirection = currentA === 0 ? 'none' : currentA > 0 ? 'counterclockwise' : 'clockwise';
  const inducedFieldDirection = fieldChangeRateTPerS === 0 ? 'none' : fieldChangeRateTPerS > 0 ? 'negative-normal' : 'positive-normal';
  if (![time, fieldChangeRateTPerS, fieldT, fluxWb, emfV, currentA].every(Number.isFinite)) throw new RangeError('induction result overflow');
  return { time, fieldT, fieldChangeRateTPerS, fluxWb, emfV, currentA, currentDirection, inducedFieldDirection };
}
