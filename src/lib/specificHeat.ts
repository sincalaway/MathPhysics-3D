export type SpecificHeatState = {
  massKg: number;
  specificHeatJPerKgC: number;
  temperatureChangeC: number;
  heatJ: number;
  heatKJ: number;
};

export function specificHeatState(
  massKg: number,
  specificHeatJPerKgC: number,
  temperatureChangeC: number,
): SpecificHeatState {
  if (!Number.isFinite(massKg) || massKg <= 0) {
    throw new RangeError('质量必须是正的有限数值');
  }
  if (!Number.isFinite(specificHeatJPerKgC) || specificHeatJPerKgC <= 0) {
    throw new RangeError('比热容必须是正的有限数值');
  }
  if (!Number.isFinite(temperatureChangeC) || temperatureChangeC < 0) {
    throw new RangeError('温度升高值必须是非负有限数值');
  }

  const heatJ = massKg * specificHeatJPerKgC * temperatureChangeC;
  if (!Number.isFinite(heatJ)) {
    throw new RangeError('比热容计算结果超出有限数值范围');
  }

  return {
    massKg,
    specificHeatJPerKgC,
    temperatureChangeC,
    heatJ,
    heatKJ: heatJ / 1000,
  };
}
