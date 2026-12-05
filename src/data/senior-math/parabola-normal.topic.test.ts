import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorParabolaNormalTopic } from './parabola-normal.topic';
describe('标准抛物线法线专题数据', () => {
  it('符合结构并保持草稿状态', () => {
    const parsed = TopicSchema.parse(seniorParabolaNormalTopic);
    expect(parsed.id).toBe('senior-parabola-normal-equation');
    expect(parsed.animationType).toBe('parabola-normal-2d');
    expect(parsed.reviewStatus).toBe('draft'); expect(parsed.lastReviewed).toBeNull();
    expect(parsed.conditions.join(' ')).toContain('任意 p>0 与 t∈R');
    expect(parsed.conditions.join(' ')).toContain('不扩展到平移、旋转');
    expect(parsed.sources.some((source) => source.url === 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola')).toBe(true);
    expect(parsed.formulaLatex).toContain('pt(t^2+2)');
  });
  it('锁定专题算例常数、练习展开和 t=0 的非斜率解释', () => {
    expect(seniorParabolaNormalTopic.examples[0].answer).toContain('−36');
    expect(seniorParabolaNormalTopic.examples[1].answer).toContain('+15');
    expect(seniorParabolaNormalTopic.exercises[0].explanation).toContain('−2·(−2)·(4+2)=+24');
    expect(seniorParabolaNormalTopic.derivation.join(' ')).toContain('当 t≠0');
    expect(seniorParabolaNormalTopic.derivation.join(' ')).toContain('向量 (1,0)');
    expect(seniorParabolaNormalTopic.derivation.join(' ')).not.toContain('t=0 时用');
  });
});
