export const LINEAR_EXPANSION_MICRO_SCALE = 1_000_000;

export type LinearThermalExpansionState = {
  initialLengthM: number;
  alphaMicroPerC: number;
  alphaPerC: number;
  temperatureChangeC: number;
  lengthChangeM: number;
  lengthChangeMm: number;
  finalLengthM: number;
  relativeChange: number;
};

/**
 * Models the small-temperature-change linear approximation for a freely
 * expanding or contracting solid. Alpha is supplied in micro-units per °C.
 */
export function linearThermalExpansionState(
  initialLengthM: number,
  alphaMicroPerC: number,
  temperatureChangeC: number,
): LinearThermalExpansionState {
  if (!Number.isFinite(initialLengthM) || initialLengthM <= 0) {
    throw new RangeError('初始长度必须是正的有限数值');
  }
  if (!Number.isFinite(alphaMicroPerC) || alphaMicroPerC <= 0) {
    throw new RangeError('线膨胀系数必须是正的有限数值');
  }
  if (!Number.isFinite(temperatureChangeC)) {
    throw new RangeError('温度变化必须是有限数值');
  }

  const alphaPerC = alphaMicroPerC / LINEAR_EXPANSION_MICRO_SCALE;
  const lengthChangeM = alphaPerC * initialLengthM * temperatureChangeC;
  const lengthChangeMm = lengthChangeM * 1000;
  const finalLengthM = initialLengthM + lengthChangeM;
  const relativeChange = lengthChangeM / initialLengthM;

  if (![alphaPerC, lengthChangeM, lengthChangeMm, finalLengthM, relativeChange].every(Number.isFinite)
    || finalLengthM <= 0) {
    throw new RangeError('线膨胀计算结果超出有效有限数值范围');
  }

  return {
    initialLengthM,
    alphaMicroPerC,
    alphaPerC,
    temperatureChangeC,
    lengthChangeM,
    lengthChangeMm,
    finalLengthM,
    relativeChange,
  };
}
