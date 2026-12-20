export interface CorrespondencePair {
  first: string;
  second: string;
}

export interface CongruentTriangleCorrespondenceState {
  vertices: [CorrespondencePair, CorrespondencePair, CorrespondencePair];
  sides: [CorrespondencePair, CorrespondencePair, CorrespondencePair];
  angles: [CorrespondencePair, CorrespondencePair, CorrespondencePair];
}

function validateTriangleOrder(order: unknown, name: string): string {
  if (typeof order !== 'string' || !/^[A-Z]{3}$/.test(order) || new Set(order).size !== 3) {
    throw new RangeError(`${name} must contain exactly three different uppercase English letters`);
  }
  return order;
}

function pair(first: string, second: string): CorrespondencePair {
  return { first, second };
}

export function computeJuniorCongruentTriangleCorrespondence(
  firstOrder: string,
  secondOrder: string,
): CongruentTriangleCorrespondenceState {
  const first = validateTriangleOrder(firstOrder, 'firstOrder');
  const second = validateTriangleOrder(secondOrder, 'secondOrder');

  return {
    vertices: [
      pair(first[0], second[0]),
      pair(first[1], second[1]),
      pair(first[2], second[2]),
    ],
    sides: [
      pair(`${first[0]}${first[1]}`, `${second[0]}${second[1]}`),
      pair(`${first[1]}${first[2]}`, `${second[1]}${second[2]}`),
      pair(`${first[0]}${first[2]}`, `${second[0]}${second[2]}`),
    ],
    angles: [
      pair(`∠${first[0]}`, `∠${second[0]}`),
      pair(`∠${first[1]}`, `∠${second[1]}`),
      pair(`∠${first[2]}`, `∠${second[2]}`),
    ],
  };
}
