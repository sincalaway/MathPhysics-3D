import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorRegularTetrahedronTopic } from './regular-tetrahedron.topic';

describe('正四面体专题数据', () => {
  it('schema、默认值、公式、练习、来源和草稿状态正确', () => {
    const topic = TopicSchema.parse(seniorRegularTetrahedronTopic);
    expect(topic.id).toBe('senior-regular-tetrahedron');
    expect(topic.title).toBe('正四面体的表面积、高与体积');
    expect(topic.animationType).toBe('regular-tetrahedron-3d');
    expect(topic.parameters).toEqual([{ key: 'side', label: '边长 a（演示范围）', min: 1, max: 8, step: 1, initial: 4, unit: 'cm' }]);
    expect(topic.formulaLatex).toContain('S=\\sqrt{3}a^2');
    expect(topic.formulaLatex).toContain('h=\\frac{\\sqrt{6}}{3}a');
    expect(topic.formulaLatex).toContain('V=\\frac{\\sqrt{2}}{12}a^3');
    expect(topic.conditions.join(' ')).toContain('a>0');
    expect(topic.conditions.join(' ')).toContain('体积为 p³V');
    expect(topic.conditions.join(' ')).toContain('二维投影不是实际三维测量');
    expect(topic.conditions.join(' ')).toContain('V=S面h/3');
    expect(topic.derivation.join(' ')).toContain('a/√3');
    expect(topic.derivation.join(' ')).toContain('(1/3)(√3a²/4)(√6a/3)');
    expect(topic.exercises).toHaveLength(2);
    expect(topic.exercises.map(({ answer }) => answer)).toEqual(['16√3 cm²', '16√2/3 cm³']);
    expect(topic.sources.map(({ url }) => url)).toEqual([
      'https://mathworld.wolfram.com/RegularTetrahedron.html',
      'https://uniskills.library.curtin.edu.au/numeracy/geometry-and-trigonometry/surface-area-volume-density/',
    ]);
    expect(topic.reviewStatus).toBe('draft');
    expect(topic.lastReviewed).toBeNull();
  });
});
