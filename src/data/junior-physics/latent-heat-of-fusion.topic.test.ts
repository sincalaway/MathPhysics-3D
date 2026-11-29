import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { juniorLatentHeatOfFusionTopic } from './latent-heat-of-fusion.topic';


describe('冰在熔点熔化时的潜热主题契约', () => {
  it('uses the requested topic identity, animation, draft status, and mass range', () => {
    expect(juniorLatentHeatOfFusionTopic).toMatchObject({
      id: 'junior-latent-heat-of-fusion',
      title: '冰在熔点熔化时的潜热',
      animationType: 'latent-heat-of-fusion-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      formulaLatex: 'Q=m_{\\mathrm{melt}}L_f',
    });
    expect(juniorLatentHeatOfFusionTopic.parameters).toEqual([
      expect.objectContaining({ key: 'initialMassKg', min: 0.1, max: 1, step: 0.1, initial: 0.5, unit: 'kg' }),
    ]);
  });

  it('states the phase-change-only boundaries and required numerical anchors', () => {
    const text = [...juniorLatentHeatOfFusionTopic.conditions, ...juniorLatentHeatOfFusionTopic.derivation].join(' ');
    expect(text).toContain('标准大气压');
    expect(text).toContain('0°C');
    expect(text).toContain('progress');
    expect(text).toContain('不模拟低于 0°C 的加热');
    expect(text).toContain('167000 J');
    expect(text).toContain('83500 J');
    expect(juniorLatentHeatOfFusionTopic.exercises.map((exercise) => exercise.answer)).toEqual(['66800', '0.3', '50']);
    expect(juniorLatentHeatOfFusionTopic.exercises[2]?.explanation).toContain('50%');
  });

  it('cites both requested OpenStax phase-change pages and is globally registered', () => {
    expect(juniorLatentHeatOfFusionTopic.sources.some((source) => source.url?.endsWith('/physics/pages/11-3-phase-change-and-latent-heat'))).toBe(true);
    expect(juniorLatentHeatOfFusionTopic.sources.some((source) => source.url?.endsWith('/university-physics-volume-2/pages/1-5-phase-changes'))).toBe(true);
    expect(topics.find((topic) => topic.id === juniorLatentHeatOfFusionTopic.id)).toEqual(juniorLatentHeatOfFusionTopic);
  });
});
