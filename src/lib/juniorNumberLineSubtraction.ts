import { computeJuniorNumberLineAddition } from './juniorNumberLineAddition';
import type { JuniorNumberLineAdditionDirection } from './juniorNumberLineAddition';

export type JuniorNumberLineSubtractionResult = {
  a: number;
  b: number;
  result: number;
  current: number;
  progress: number;
  /** Direction of the second, signed displacement −b. */
  direction: JuniorNumberLineAdditionDirection;
};

/**
 * Model a − b as a + (−b), with progress locating the current point on only
 * the second number-line segment. The shared addition model handles finite
 * input validation, decimal cleanup, clamping, and overflow consistently.
 */
export function computeJuniorNumberLineSubtraction(
  a: number,
  b: number,
  progress: number,
): JuniorNumberLineSubtractionResult {
  const minuend = a === 0 ? 0 : a;
  const subtrahend = b === 0 ? 0 : b;
  const addition = computeJuniorNumberLineAddition(minuend, -subtrahend, progress);

  return {
    a: minuend,
    b: subtrahend,
    result: addition.result,
    current: addition.current,
    progress: addition.progress,
    direction: addition.direction,
  };
}
