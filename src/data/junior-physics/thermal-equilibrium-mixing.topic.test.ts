import { describe, expect, it } from 'vitest';
import { juniorPhysicsTopics } from './topics';

describe('同种液体混合后的热平衡温度主题', () => {
  const topic = juniorPhysicsTopics.find((item) => item.id === 'junior-thermal-equilibrium-mixing');

  it('publishes the energy-balance relationship as a scoped draft with three exercises and sources', () => {
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('同种液体混合后的热平衡温度');
    expect(topic?.animationType).toBe('thermal-equilibrium-mixing-2d');
    expect(topic?.formulaLatex).toContain('T_f');
    expect(topic?.conditions.join(' ')).toContain('理想绝热');
    expect(topic?.conditions.join(' ')).toContain('同种液态水');
    expect(topic?.conditions.join(' ')).toContain('杯壁');
    expect(topic?.conditions.join(' ')).toContain('相变');
    expect(topic?.exercises).toHaveLength(3);
    expect(topic?.relatedTopics).toEqual(['junior-specific-heat-temperature-change']);
    expect(topic?.sources.some((source) => source.url?.includes('/1-4-heat-transfer-specific-heat-and-calorimetry'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/5-2-calorimetry'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});
