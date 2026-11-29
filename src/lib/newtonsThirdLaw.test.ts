import { describe, expect, it } from 'vitest';
import { newtonsThirdLawState } from './newtonsThirdLaw';

describe('newtonsThirdLawState', () => {
  it('给相互作用中的两物体返回等大反向的带符号力', () => {
    expect(newtonsThirdLawState(20)).toEqual({
      forceMagnitudeN: 20,
      forceOnAByB_N: -20,
      forceOnBByA_N: 20,
    });
  });

  it('接受零力与 50 N 参数上端点', () => {
    expect(newtonsThirdLawState(0)).toEqual({ forceMagnitudeN: 0, forceOnAByB_N: 0, forceOnBByA_N: 0 });
    expect(newtonsThirdLawState(50)).toEqual({ forceMagnitudeN: 50, forceOnAByB_N: -50, forceOnBByA_N: 50 });
  });

  it.each([-0.1, 50.1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    '拒绝越界或非有限力值 %s',
    (force) => expect(() => newtonsThirdLawState(force)).toThrow(RangeError),
  );
});
