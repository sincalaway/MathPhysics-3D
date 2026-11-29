export const WATER_SPECIFIC_HEAT_J_PER_KG_C = 4184;

export type ThermalEquilibriumMixingState = {
  hotMassKg: number;
  coldMassKg: number;
  hotTemperatureC: number;
  coldTemperatureC: number;
  specificHeatJPerKgC: number;
  totalMassKg: number;
  finalTemperatureC: number;
  heatLostJ: number;
  heatGainedJ: number;
};

export function thermalEquilibriumMixingState(
  hotMassKg: number,
  coldMassKg: number,
  hotTemperatureC: number,
  coldTemperatureC: number,
  specificHeatJPerKgC = WATER_SPECIFIC_HEAT_J_PER_KG_C,
): ThermalEquilibriumMixingState {
  if (!Number.isFinite(hotMassKg) || hotMassKg <= 0) {
    throw new RangeError('热水质量必须是正的有限数值');
  }
  if (!Number.isFinite(coldMassKg) || coldMassKg <= 0) {
    throw new RangeError('冷水质量必须是正的有限数值');
  }
  if (!Number.isFinite(specificHeatJPerKgC) || specificHeatJPerKgC <= 0) {
    throw new RangeError('比热容必须是正的有限数值');
  }
  if (!Number.isFinite(hotTemperatureC) || !Number.isFinite(coldTemperatureC)) {
    throw new RangeError('初始温度必须是有限数值');
  }
  if (hotTemperatureC <= 0 || hotTemperatureC >= 100 || coldTemperatureC <= 0 || coldTemperatureC >= 100) {
    throw new RangeError('水温必须在 0°C 和 100°C 之间');
  }
  if (hotTemperatureC <= coldTemperatureC) {
    throw new RangeError('热水初温必须高于冷水初温');
  }

  const totalMassKg = hotMassKg + coldMassKg;
  if (!Number.isFinite(totalMassKg)) {
    throw new RangeError('总质量超出有限数值范围');
  }

  // For the same substance, equal specific heat cancels from the energy balance.
  const hotMassFraction = hotMassKg / totalMassKg;
  const finalTemperatureC = coldTemperatureC + (hotTemperatureC - coldTemperatureC) * hotMassFraction;
  const heatLostJ = hotMassKg * specificHeatJPerKgC * (hotTemperatureC - finalTemperatureC);
  const heatGainedJ = coldMassKg * specificHeatJPerKgC * (finalTemperatureC - coldTemperatureC);
  if (![finalTemperatureC, heatLostJ, heatGainedJ].every(Number.isFinite)) {
    throw new RangeError('热平衡计算结果超出有限数值范围');
  }

  return {
    hotMassKg,
    coldMassKg,
    hotTemperatureC,
    coldTemperatureC,
    specificHeatJPerKgC,
    totalMassKg,
    finalTemperatureC,
    heatLostJ,
    heatGainedJ,
  };
}
