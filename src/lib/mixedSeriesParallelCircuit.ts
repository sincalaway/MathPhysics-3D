export type MixedSeriesParallelCircuitState = {
  parallelResistance: number;
  equivalentResistance: number;
  sourceCurrent: number;
  currentR1: number;
  currentR2: number;
  currentR3: number;
  voltageR1: number;
  parallelVoltage: number;
};

/**
 * Ideal steady-state DC circuit with R1 in series with the parallel pair R2 || R3.
 * The source voltage may be zero; all resistances must be positive finite values.
 * Source internal resistance, wire resistance, and non-ohmic behavior are ignored.
 */
export function mixedSeriesParallelCircuitState(
  voltage: number,
  resistance1: number,
  resistance2: number,
  resistance3: number,
): MixedSeriesParallelCircuitState {
  if (![voltage, resistance1, resistance2, resistance3].every(Number.isFinite)
    || voltage < 0 || resistance1 <= 0 || resistance2 <= 0 || resistance3 <= 0) {
    throw new RangeError('电源电压须为非负有限数值；三个电阻须为正的有限数值');
  }

  // Use the smaller branch resistance to avoid overflowing R2 * R3.
  const smallerBranchResistance = Math.min(resistance2, resistance3);
  const largerBranchResistance = Math.max(resistance2, resistance3);
  const parallelResistance = smallerBranchResistance
    / (1 + smallerBranchResistance / largerBranchResistance);
  const equivalentResistance = resistance1 + parallelResistance;
  if (!Number.isFinite(parallelResistance) || parallelResistance <= 0
    || !Number.isFinite(equivalentResistance) || equivalentResistance <= 0) {
    throw new RangeError('混联电路等效电阻超出有限数值范围');
  }

  const sourceCurrent = voltage / equivalentResistance;
  // Fractions keep the voltage division within the finite source-voltage range.
  const voltageR1 = voltage * (resistance1 / equivalentResistance);
  const parallelVoltage = voltage * (parallelResistance / equivalentResistance);
  const currentR2 = parallelVoltage / resistance2;
  const currentR3 = parallelVoltage / resistance3;
  const results = [sourceCurrent, voltageR1, parallelVoltage, currentR2, currentR3];
  if (!results.every(Number.isFinite)) {
    throw new RangeError('混联电路计算结果超出有限数值范围');
  }

  return {
    parallelResistance,
    equivalentResistance,
    sourceCurrent,
    currentR1: sourceCurrent,
    currentR2,
    currentR3,
    voltageR1,
    parallelVoltage,
  };
}
