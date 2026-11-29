export type ElectricPowerEnergyState = {
  voltageV: number;
  resistanceOhm: number;
  durationSeconds: number;
  currentA: number;
  powerW: number;
  energyJ: number;
  energyWh: number;
  energyKWh: number;
};

/** Steady-state ideal DC source feeding one constant ohmic resistor. */
export function electricPowerEnergyState(
  voltageV: number,
  resistanceOhm: number,
  durationSeconds: number,
): ElectricPowerEnergyState {
  if (![voltageV, resistanceOhm, durationSeconds].every(Number.isFinite)
    || voltageV <= 0 || resistanceOhm <= 0 || durationSeconds < 0) {
    throw new RangeError('电压和电阻必须是正有限数值，持续时间必须是非负有限秒数');
  }

  const currentA = voltageV / resistanceOhm;
  const powerW = voltageV * currentA;
  const energyJ = powerW * durationSeconds;
  const energyWh = energyJ / 3600;
  const energyKWh = energyJ / 3_600_000;
  if (![currentA, powerW, energyJ, energyWh, energyKWh].every(Number.isFinite)) {
    throw new RangeError('电流、功率或电能计算结果超出有限数值范围');
  }

  return {
    voltageV,
    resistanceOhm,
    durationSeconds,
    currentA,
    powerW,
    energyJ,
    energyWh,
    energyKWh,
  };
}
