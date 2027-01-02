import { describe, expect, it } from 'vitest';
import {
  classifyPrimaryAngleDegrees,
  normalizePrimaryAngleClassificationDegrees,
  PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES,
} from './primaryAngleClassification';

describe('小学数学角分类模型', () => {
  it('按严格边界区分锐角、直角、钝角与平角', () => {
    expect(classifyPrimaryAngleDegrees(1)).toMatchObject({ kind: 'acute', label: '锐角', rule: '0° < θ < 90°' });
    expect(classifyPrimaryAngleDegrees(89)).toMatchObject({ kind: 'acute', angleDegrees: 89 });
    expect(classifyPrimaryAngleDegrees(90)).toMatchObject({ kind: 'right', label: '直角', rule: 'θ = 90°' });
    expect(classifyPrimaryAngleDegrees(91)).toMatchObject({ kind: 'obtuse', angleDegrees: 91 });
    expect(classifyPrimaryAngleDegrees(179)).toMatchObject({ kind: 'obtuse', angleDegrees: 179 });
    expect(classifyPrimaryAngleDegrees(180)).toMatchObject({ kind: 'straight', label: '平角', rule: 'θ = 180°' });
  });

  it('仅接受 1°–180°整度输入，0°、反角与非整数使用安全默认值', () => {
    for (const value of [-1, 0, 181, 12.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(normalizePrimaryAngleClassificationDegrees(value)).toBe(PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES);
      expect(classifyPrimaryAngleDegrees(value).angleDegrees).toBe(PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES);
    }
    expect(normalizePrimaryAngleClassificationDegrees(91, 180)).toBe(91);
    expect(normalizePrimaryAngleClassificationDegrees(91, 0)).toBe(91);
    expect(normalizePrimaryAngleClassificationDegrees(0, 90)).toBe(90);
  });
});
