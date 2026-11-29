export type SpringElasticPotentialEnergyState = {
  springConstantNPerM: number;
  displacementM: number;
  elasticPotentialEnergyJ: number;
  quasistaticExternalWorkJ: number;
  springWorkJ: number;
};

/**
 * Models one ideal, linear-elastic spring with zero potential energy at its
 * undeformed position. Work values describe moving quasistatically from x=0
 * to x; arbitrary motion may also change kinetic energy or involve other work.
 */
export function springElasticPotentialEnergyState(
  springConstantNPerM: number,
  displacementM: number,
): SpringElasticPotentialEnergyState {
  if (!Number.isFinite(springConstantNPerM) || springConstantNPerM <= 0) {
    throw new RangeError('弹簧劲度系数必须是正的有限数值');
  }
  if (!Number.isFinite(displacementM)) {
    throw new RangeError('弹簧形变量必须是有限数值');
  }

  const magnitudeM = Math.abs(displacementM);
  const elasticPotentialEnergyJ = 0.5 * springConstantNPerM * magnitudeM * magnitudeM;
  if (!Number.isFinite(elasticPotentialEnergyJ)) {
    throw new RangeError('弹性势能计算结果超出有效有限数值范围');
  }

  const energyJ = elasticPotentialEnergyJ === 0 ? 0 : elasticPotentialEnergyJ;
  return {
    springConstantNPerM,
    displacementM,
    elasticPotentialEnergyJ: energyJ,
    quasistaticExternalWorkJ: energyJ,
    springWorkJ: energyJ === 0 ? 0 : -energyJ,
  };
}
