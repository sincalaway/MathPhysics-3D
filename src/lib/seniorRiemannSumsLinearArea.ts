export type SeniorRiemannSumsLinearArea = {
  partitionCount: number;
  deltaX: number;
  leftSum: number;
  rightSum: number;
  gap: number;
  exactArea: 2;
};

/**
 * Exact formulas for the left- and right-endpoint sums of f(x)=x on [0, 2].
 * The input is any positive safe integer; the UI's smaller range is only a
 * display choice and does not restrict the mathematical definition.
 */
export function seniorRiemannSumsLinearArea(partitionCount: number): SeniorRiemannSumsLinearArea {
  if (!Number.isSafeInteger(partitionCount) || partitionCount <= 0) {
    throw new RangeError('分割数 n 必须是正安全整数。');
  }

  const deltaX = 2 / partitionCount;
  const leftSum = 2 - 2 / partitionCount;
  const rightSum = 2 + 2 / partitionCount;

  return {
    partitionCount,
    deltaX,
    leftSum,
    rightSum,
    gap: rightSum - leftSum,
    exactArea: 2,
  };
}
