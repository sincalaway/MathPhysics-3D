import { describe, expect, it } from 'vitest';
import { classifySimpleLikelihood, LIKELIHOOD_EVENT_CHOICES } from './simpleLikelihood';

describe('simpleLikelihood', () => {
  it('keeps the fixed four-color wheel and classifies the three events', () => {
    expect(LIKELIHOOD_EVENT_CHOICES.map((choice) => choice.label)).toEqual(['转到红色', '转到紫色', '转到任意颜色']);
    expect(classifySimpleLikelihood(0)).toMatchObject({ eventLabel: '转到红色', classification: '可能' });
    expect(classifySimpleLikelihood(1)).toMatchObject({ eventLabel: '转到紫色', classification: '不可能' });
    expect(classifySimpleLikelihood(2)).toMatchObject({ eventLabel: '转到任意颜色', classification: '必然' });
    expect(classifySimpleLikelihood(0).colors.map((color) => color.label)).toEqual(['红色', '蓝色', '黄色', '绿色']);
  });

  it('explains that possible does not mean certain', () => {
    expect(classifySimpleLikelihood(0).explanation).toContain('可能');
    expect(classifySimpleLikelihood(0).explanation).toContain('不是必然');
    expect(classifySimpleLikelihood(1).explanation).toContain('没有紫色格');
    expect(classifySimpleLikelihood(2).explanation).toContain('必然');
  });

  it('falls back to the initial event for missing or invalid values', () => {
    for (const input of [undefined, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, -1, 3, 0.5]) {
      expect(classifySimpleLikelihood(input)).toMatchObject({ event: 0, eventLabel: '转到红色', classification: '可能' });
    }
  });
});
