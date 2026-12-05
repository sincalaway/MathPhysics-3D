import { describe, expect, it } from 'vitest';
import { seniorSphereVolumeTopic } from './sphere-volume.topic';

describe('seniorSphereVolumeTopic', () => {
  it('保持实心球范围、公式、参数、来源和草稿状态', () => {
    expect(seniorSphereVolumeTopic.id).toBe('senior-sphere-volume');
    expect(seniorSphereVolumeTopic.animationType).toBe('sphere-volume-3d');
    expect(seniorSphereVolumeTopic.formulaLatex).toContain('4}{3}\\pi r^3');
    expect(seniorSphereVolumeTopic.formulaLatex).toContain('\\pi d^3');
    expect(seniorSphereVolumeTopic.parameters).toEqual([{ key: 'radius', label: '球半径 r（演示范围）', min: 1, max: 6, step: 0.5, initial: 3, unit: 'cm' }]);
    expect(seniorSphereVolumeTopic.conditions.join(' ')).toContain('实心球');
    expect(seniorSphereVolumeTopic.conditions.join(' ')).toContain('p³');
    expect(seniorSphereVolumeTopic.conditions.join(' ')).toContain('二维');
    expect(seniorSphereVolumeTopic.sources.map((source) => source.url)).toContain('https://www.grc.nasa.gov/www/k-12/airplane/volume.html');
    expect(seniorSphereVolumeTopic.reviewStatus).toBe('draft');
    expect(seniorSphereVolumeTopic.lastReviewed).toBeNull();
  });
});
