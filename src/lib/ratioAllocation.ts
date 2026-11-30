export type RatioAllocationInput = {
  total: number;
  firstRatioPart: number;
  secondRatioPart: number;
};

export type RatioAllocationResult = RatioAllocationInput & {
  totalRatioParts: number;
  oneRatioUnit: number;
  firstShare: number;
  secondShare: number;
};

function assertSafeInteger(value: number, label: string, minimum: number): void {
  if (!Number.isSafeInteger(value) || value < minimum) {
    throw new RangeError(`${label} must be a safe integer greater than or equal to ${minimum}`);
  }
}

/**
 * Allocates a divisible non-negative integer total into two positive integer ratio parts.
 * Exact whole-number shares are required; rounding and remainder rules are out of scope.
 */
export function calculateRatioAllocation({
  total,
  firstRatioPart,
  secondRatioPart,
}: RatioAllocationInput): RatioAllocationResult {
  assertSafeInteger(total, 'total', 0);
  assertSafeInteger(firstRatioPart, 'firstRatioPart', 1);
  assertSafeInteger(secondRatioPart, 'secondRatioPart', 1);

  const totalRatioParts = firstRatioPart + secondRatioPart;
  if (!Number.isSafeInteger(totalRatioParts)) {
    throw new RangeError('the sum of ratio parts must be a safe integer');
  }
  if (total % totalRatioParts !== 0) {
    throw new RangeError('total must be divisible by the sum of ratio parts');
  }

  const oneRatioUnit = total / totalRatioParts;
  const firstShare = oneRatioUnit * firstRatioPart;
  const secondShare = oneRatioUnit * secondRatioPart;

  return {
    total,
    firstRatioPart,
    secondRatioPart,
    totalRatioParts,
    oneRatioUnit,
    firstShare,
    secondShare,
  };
}
