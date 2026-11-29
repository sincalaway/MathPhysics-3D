import { describe, expect, it } from 'vitest';
import { juniorMovablePulleyTopic } from './movable-pulley.topic';
import { topics } from '../topics';

describe('junior-movable-pulley topic record', () => {
  it('is a discoverable draft with bounded ideal-model parameters and three exercises', () => {
    expect(topics.some((topic) => topic.id === juniorMovablePulleyTopic.id)).toBe(true);
    expect(juniorMovablePulleyTopic.reviewStatus).toBe('draft');
    expect(juniorMovablePulleyTopic.lastReviewed).toBeNull();
    expect(juniorMovablePulleyTopic.animationType).toBe('movable-pulley-2d');
    expect(juniorMovablePulleyTopic.formulaLatex).toContain('s_{\\mathrm{rope}}=2h');
    expect(juniorMovablePulleyTopic.conditions.join(' ')).toContain('两段近似平行、竖直的绳子');
    expect(juniorMovablePulleyTopic.conditions.join(' ')).toContain('实际效率不保证为 100%');
    expect(juniorMovablePulleyTopic.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'weight', min: 20, max: 100, initial: 40 }),
      expect.objectContaining({ key: 'height', min: 0.2, max: 1, initial: 0.6 }),
    ]));
    expect(juniorMovablePulleyTopic.exercises.map((exercise) => exercise.answer)).toEqual(['40', '0.8', '100']);
    expect(juniorMovablePulleyTopic.sources.some((source) => source.url?.includes('/9-3-simple-machines'))).toBe(true);
    expect(juniorMovablePulleyTopic.sources.some((source) => source.url?.includes('/9-5-simple-machines'))).toBe(true);
  });
});
