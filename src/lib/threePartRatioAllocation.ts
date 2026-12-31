export type ThreePartRatioAllocationInput = {
  total: number;
  firstRatioPart: number;
  secondRatioPart: number;
  thirdRatioPart: number;
};

export type ThreePartRatioAllocationResult = ThreePartRatioAllocationInput & {
  totalRatioParts: number;
  oneRatioUnit: number;
  firstShare: number;
  secondShare: number;
  thirdShare: number;
};

function assertSafeInteger(value: number, label: string, minimum: number): void {
  if (!Number.isSafeInteger(value) || value < minimum) {
    throw new RangeError(`${label} must be a safe integer greater than or equal to ${minimum}`);
  }
}

/**
 * Allocates a divisible non-negative integer total into three positive integer ratio parts.
 * Exact whole-number shares are required; rounding and remainder rules are out of scope.
 */
export function calculateThreePartRatioAllocation({
  total,
  firstRatioPart,
  secondRatioPart,
  thirdRatioPart,
}: ThreePartRatioAllocationInput): ThreePartRatioAllocationResult {
  assertSafeInteger(total, 'total', 0);
  assertSafeInteger(firstRatioPart, 'firstRatioPart', 1);
  assertSafeInteger(secondRatioPart, 'secondRatioPart', 1);
  assertSafeInteger(thirdRatioPart, 'thirdRatioPart', 1);

  const totalRatioParts = firstRatioPart + secondRatioPart + thirdRatioPart;
  if (!Number.isSafeInteger(totalRatioParts)) {
    throw new RangeError('the sum of ratio parts must be a safe integer');
  }
  if (total % totalRatioParts !== 0) {
    throw new RangeError('total must be divisible by the sum of ratio parts');
  }

  const oneRatioUnit = total / totalRatioParts;
  const firstShare = oneRatioUnit * firstRatioPart;
  const secondShare = oneRatioUnit * secondRatioPart;
  const thirdShare = oneRatioUnit * thirdRatioPart;

  return {
    total,
    firstRatioPart,
    secondRatioPart,
    thirdRatioPart,
    totalRatioParts,
    oneRatioUnit,
    firstShare,
    secondShare,
    thirdShare,
  };
}
