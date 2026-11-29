import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { juniorNewtonsThirdLawTopic } from './newtons-third-law.topic';

describe('junior-newtons-third-law topic', () => {
  it('validates as a junior physics draft with interaction-specific bounds and sources', () => {
    expect(TopicSchema.safeParse(juniorNewtonsThirdLawTopic).success).toBe(true);
    expect(juniorNewtonsThirdLawTopic).toMatchObject({
      id: 'junior-newtons-third-law',
      stage: 'junior',
      subject: 'physics',
      animationType: 'newtons-third-law-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(juniorNewtonsThirdLawTopic.formulaLatex).toContain('\\vec F_{A\\to B}=-\\vec F_{B\\to A}');
    expect(juniorNewtonsThirdLawTopic.conditions.join(' ')).toContain('不能作为同一物体上的平衡力相互抵消');
    expect(juniorNewtonsThirdLawTopic.conditions.join(' ')).toContain('不代表它们的加速度相同');
    expect(juniorNewtonsThirdLawTopic.parameters).toEqual([
      { key: 'forceN', label: '相互作用力大小 F', min: 0, max: 50, step: 1, initial: 20, unit: 'N' },
    ]);
    expect(juniorNewtonsThirdLawTopic.exercises).toHaveLength(3);
    expect(juniorNewtonsThirdLawTopic.sources.length).toBeGreaterThanOrEqual(3);
    expect(juniorNewtonsThirdLawTopic.sources.some((source) => source.url?.includes('/5-5-newtons-third-law'))).toBe(true);
    expect(juniorNewtonsThirdLawTopic.sources.some((source) => source.url?.includes('grc.nasa.gov'))).toBe(true);
  });
});
