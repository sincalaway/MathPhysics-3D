import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { juniorPulleySystemTopic } from './pulley-system.topic';

describe('junior-pulley-system topic record', () => {
  it('is discoverable and keeps its subject-review draft status', () => {
    expect(topics.some((topic) => topic.id === juniorPulleySystemTopic.id)).toBe(true);
    expect(juniorPulleySystemTopic.subject).toBe('physics');
    expect(juniorPulleySystemTopic.stage).toBe('junior');
    expect(juniorPulleySystemTopic.reviewStatus).toBe('draft');
    expect(juniorPulleySystemTopic.lastReviewed).toBeNull();
    expect(juniorPulleySystemTopic.animationType).toBe('pulley-system-2d');
    expect(juniorPulleySystemTopic.formulaLatex).toContain('s_{\\mathrm{rope}}=Nh');
    expect(juniorPulleySystemTopic.formulaLatex).toContain('\\mathrm{MA}');
    expect(juniorPulleySystemTopic.conditions.join(' ')).toContain('不是滑轮个数');
    expect(juniorPulleySystemTopic.conditions.join(' ')).toContain('奇数 N');
    expect(juniorPulleySystemTopic.conditions.join(' ')).toContain('影响实际机械优势和效率');
    expect(juniorPulleySystemTopic.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'weight', min: 40, max: 160, initial: 120 }),
      expect.objectContaining({ key: 'height', min: 0.2, max: 1, initial: 0.5 }),
      expect.objectContaining({
        key: 'supportingStrands', initial: 4,
        choices: expect.arrayContaining([
          expect.objectContaining({ value: 2 }),
          expect.objectContaining({ value: 3 }),
          expect.objectContaining({ value: 4 }),
          expect.objectContaining({ value: 5 }),
          expect.objectContaining({ value: 6 }),
        ]),
      }),
    ]));
    expect(juniorPulleySystemTopic.examples[0]?.answer).toContain('F=30 N');
    expect(juniorPulleySystemTopic.exercises.map((exercise) => exercise.answer)).toEqual(['30', '2.4', '100']);
    expect(juniorPulleySystemTopic.relatedTopics).toContain('junior-movable-pulley');
    expect(juniorPulleySystemTopic.sources.some((source) => source.url?.includes('/9-3-simple-machines'))).toBe(true);
    expect(juniorPulleySystemTopic.sources.some((source) => source.url?.includes('/9-5-simple-machines'))).toBe(true);
  });
});
