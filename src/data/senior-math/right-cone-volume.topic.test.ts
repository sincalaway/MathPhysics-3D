import { describe, expect, it } from 'vitest';
import { seniorRightConeVolumeTopic } from './right-cone-volume.topic';

describe('seniorRightConeVolumeTopic', () => {
  it('保持直圆锥范围、公式、OpenStax 来源和草稿状态', () => {
    expect(seniorRightConeVolumeTopic.id).toBe('senior-right-cone-volume');
    expect(seniorRightConeVolumeTopic.animationType).toBe('right-cone-volume-3d');
    expect(seniorRightConeVolumeTopic.formulaLatex).toContain('\\frac{1}{3}\\pi r^2h');
    expect(seniorRightConeVolumeTopic.conditions.join(' ')).toMatch(/p³/);
    expect(seniorRightConeVolumeTopic.sources[0].url).toContain('prealgebra-2e/pages/9-6');
    expect(seniorRightConeVolumeTopic.reviewStatus).toBe('draft');
    expect(seniorRightConeVolumeTopic.lastReviewed).toBeNull();
  });
});
