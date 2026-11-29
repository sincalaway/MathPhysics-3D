export const ICE_LATENT_HEAT_OF_FUSION_J_PER_KG = 334000;

export type LatentHeatOfFusionState = {
  initialMassKg: number;
  fraction: number;
  meltedMassKg: number;
  remainingIceMassKg: number;
  latentHeatJPerKg: number;
  absorbedHeatJ: number;
  completeHeatJ: number;
};

/**
 * Models the latent heat absorbed while pure ice already at 0°C melts at
 * normal atmospheric pressure. Heating beyond complete melting is excluded.
 */
export function latentHeatOfFusionState(
  initialMassKg: number,
  fraction: number,
): LatentHeatOfFusionState {
  if (!Number.isFinite(initialMassKg) || initialMassKg <= 0) {
    throw new RangeError('初始冰质量必须是正的有限数值');
  }
  if (!Number.isFinite(fraction) || fraction < 0 || fraction > 1) {
    throw new RangeError('熔化分数必须是 0 到 1 之间的有限数值');
  }

  const meltedMassKg = initialMassKg * fraction;
  const remainingIceMassKg = initialMassKg - meltedMassKg;
  const completeHeatJ = initialMassKg * ICE_LATENT_HEAT_OF_FUSION_J_PER_KG;
  const absorbedHeatJ = fraction * initialMassKg * ICE_LATENT_HEAT_OF_FUSION_J_PER_KG;

  if (
    ![
      meltedMassKg,
      remainingIceMassKg,
      completeHeatJ,
      absorbedHeatJ,
    ].every(Number.isFinite)
  ) {
    throw new RangeError('熔化潜热计算结果超出有限数值范围');
  }

  return {
    initialMassKg,
    fraction,
    meltedMassKg,
    remainingIceMassKg,
    latentHeatJPerKg: ICE_LATENT_HEAT_OF_FUSION_J_PER_KG,
    absorbedHeatJ,
    completeHeatJ,
  };
}
