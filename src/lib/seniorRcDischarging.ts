export type SeniorRcDischargingState = {
  resistanceOhm: number;
  capacitanceF: number;
  initialVoltageV: number;
  timeConstantS: number;
  timeS: number;
  initialChargeC: number;
  initialEnergyJ: number;
  chargeC: number;
  chargeFraction: number;
  capacitorVoltageV: number;
  dischargeCurrentA: number;
  resistorVoltageV: number;
  storedEnergyJ: number;
  dissipatedEnergyJ: number;
  resistorPowerW: number;
  energyBalanceErrorJ: number;
  powerBalanceErrorW: number;
};

const assertFinitePositive = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be a positive finite number`);
};

/** Ideal, source-free single-R/single-C discharge; discharge current is positive along its actual direction. */
export function seniorRcDischargingState(
  resistanceOhm: number,
  capacitanceF: number,
  initialVoltageV: number,
  progress: number,
): SeniorRcDischargingState {
  assertFinitePositive(resistanceOhm, 'resistance');
  assertFinitePositive(capacitanceF, 'capacitance');
  assertFinitePositive(initialVoltageV, 'initial voltage');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const timeConstantS = resistanceOhm * capacitanceF;
  const timeS = 5 * timeConstantS * progress;
  if (!Number.isFinite(timeConstantS) || timeConstantS <= 0 || !Number.isFinite(timeS)) {
    throw new RangeError('time values are outside the finite numeric range');
  }

  const initialChargeC = capacitanceF * initialVoltageV;
  const initialEnergyJ = 0.5 * capacitanceF * initialVoltageV ** 2;
  const decay = Math.exp(-timeS / timeConstantS);
  const chargeC = initialChargeC * decay;
  const capacitorVoltageV = initialVoltageV * decay;
  const dischargeCurrentA = (initialVoltageV / resistanceOhm) * decay;
  const resistorVoltageV = resistanceOhm * dischargeCurrentA;
  const storedEnergyJ = 0.5 * capacitanceF * capacitorVoltageV ** 2;
  const dissipatedEnergyJ = initialEnergyJ - storedEnergyJ;
  const resistorPowerW = dischargeCurrentA ** 2 * resistanceOhm;
  const energyBalanceErrorJ = storedEnergyJ + dissipatedEnergyJ - initialEnergyJ;
  const powerBalanceErrorW = resistorPowerW - capacitorVoltageV * dischargeCurrentA;
  const result = {
    resistanceOhm, capacitanceF, initialVoltageV, timeConstantS, timeS,
    initialChargeC, initialEnergyJ, chargeC, chargeFraction: decay,
    capacitorVoltageV, dischargeCurrentA, resistorVoltageV, storedEnergyJ,
    dissipatedEnergyJ, resistorPowerW, energyBalanceErrorJ, powerBalanceErrorW,
  };
  if (Object.values(result).some((value) => !Number.isFinite(value))) {
    throw new RangeError('RC result is outside the finite numeric range');
  }
  return result;
}
