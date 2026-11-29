import { describe, expect, it } from 'vitest';
import { juniorFixedPulleyTopic } from './fixed-pulley.topic';
import { topics } from '../topics';

describe('junior-fixed-pulley topic record', () => {
  it('is discoverable, keeps draft review status, and documents an ideal fixed-pulley model', () => {
    expect(topics.some((topic) => topic.id === juniorFixedPulleyTopic.id)).toBe(true);
    expect(juniorFixedPulleyTopic.reviewStatus).toBe('draft');
    expect(juniorFixedPulleyTopic.lastReviewed).toBeNull();
    expect(juniorFixedPulleyTopic.animationType).toBe('fixed-pulley-2d');
    expect(juniorFixedPulleyTopic.formulaLatex).toContain('F=T=G=mg');
    expect(juniorFixedPulleyTopic.formulaLatex).toContain('s_{\\mathrm{rope}}=h');
    expect(juniorFixedPulleyTopic.conditions.join(' ')).toContain('机械优势 MA=1');
    expect(juniorFixedPulleyTopic.conditions.join(' ')).toContain('若负载加速');
    expect(juniorFixedPulleyTopic.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'mass', min: 1, max: 10, initial: 5 }),
      expect.objectContaining({ key: 'height', min: 0.2, max: 1, initial: 0.5 }),
    ]));
    expect(juniorFixedPulleyTopic.examples[0]?.answer).toContain('24.5 J');
    expect(juniorFixedPulleyTopic.exercises.map((exercise) => exercise.answer)).toEqual(['29.4', '0.4', '19.6']);
    expect(juniorFixedPulleyTopic.sources.some((source) => source.url?.includes('/9-3-simple-machines'))).toBe(true);
    expect(juniorFixedPulleyTopic.sources.some((source) => source.url?.includes('lipa.physics.oregonstate.edu/sec_ideal-pulleys.html'))).toBe(true);
    expect(juniorFixedPulleyTopic.sources.some((source) => source.url?.includes('ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html'))).toBe(true);
  });
});
