export type JouleHeatingState = {
  currentA: number;
  resistanceOhm: number;
  durationSeconds: number;
  powerW: number;
  heatJ: number;
  heatWh: number;
};

/** Ideal steady current through one fixed ohmic resistor; temperature is not modeled. */
export function jouleHeatingState(
  currentA: number,
  resistanceOhm: number,
  durationSeconds: number,
): JouleHeatingState {
  if (![currentA, resistanceOhm, durationSeconds].every(Number.isFinite)
    || currentA < 0 || resistanceOhm <= 0 || durationSeconds < 0) {
    throw new RangeError('电流必须为非负有限值，电阻必须为正有限值，持续时间必须为非负有限秒数');
  }

  const powerW = currentA * currentA * resistanceOhm;
  const heatJ = powerW * durationSeconds;
  const heatWh = heatJ / 3600;
  if (![powerW, heatJ, heatWh].every(Number.isFinite)) {
    throw new RangeError('功率或热量计算结果超出有限数值范围');
  }

  return { currentA, resistanceOhm, durationSeconds, powerW, heatJ, heatWh };
}
