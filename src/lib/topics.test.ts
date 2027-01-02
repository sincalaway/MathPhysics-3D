import { describe, expect, it } from 'vitest';
import { topics } from '../data/topics';
import { TopicSchema } from '../types/topic';
import { fairTwoSixSidedDiceSumVarianceModel } from './fairTwoDiceSumVariance';
import { negativeBinomialSecondHeadDistribution } from './negativeBinomialSecondHead';
import { hypergeometricUrnRedCountDistribution } from './hypergeometricUrnRedCount';

describe('阶段一演示与阶段二小学知识点数据', () => {
  it('所有记录符合结构化 Schema，且 ID 唯一', () => {
    const ids = topics.map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);
    topics.forEach((topic) => expect(TopicSchema.safeParse(topic).success).toBe(true));
  });

  it('参数范围正确，示例条目均清晰标记为草稿', () => {
    for (const topic of topics) {
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      for (const parameter of topic.parameters) {
        expect(parameter.max).toBeGreaterThan(parameter.min);
        expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
        expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
      }
    }
  });

  it('条件显隐必须引用其他离散选择参数的有效选项', () => {
    const addition = topics.find((topic) => topic.id === 'primary-decimal-addition')!;
    const withCondition = (parameterKey: string, value: number) => ({
      ...addition,
      parameters: addition.parameters.map((parameter) => parameter.key === 'hundredthsA'
        ? { ...parameter, visibleWhen: { parameterKey, value } }
        : parameter),
    });
    expect(TopicSchema.safeParse(withCondition('precisionMode', 0)).success).toBe(true);
    expect(TopicSchema.safeParse(withCondition('missing', 0)).success).toBe(false);
    expect(TopicSchema.safeParse(withCondition('hundredthsA', 0)).success).toBe(false);
    expect(TopicSchema.safeParse(withCondition('wholeA', 1)).success).toBe(false);
    expect(TopicSchema.safeParse(withCondition('precisionMode', 2)).success).toBe(true);
    expect(TopicSchema.safeParse(withCondition('precisionMode', 3)).success).toBe(true);
  });

  it('多个显隐条件按可选项处理，且每一个条件都必须有效', () => {
    const multiplication = topics.find((topic) => topic.id === 'primary-decimal-times-decimal')!;
    const withConditions = (visibleWhen: { parameterKey: string; value: number }[]) => ({
      ...multiplication,
      parameters: multiplication.parameters.map((parameter) => parameter.key === 'hundredthsA'
        ? { ...parameter, visibleWhen }
        : parameter),
    });
    expect(TopicSchema.safeParse(withConditions([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 2 }])).success).toBe(true);
    expect(TopicSchema.safeParse(withConditions([])).success).toBe(false);
    expect(TopicSchema.safeParse(withConditions([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'missing', value: 2 }])).success).toBe(false);
    expect(TopicSchema.safeParse(withConditions([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 4 }])).success).toBe(false);
    expect(TopicSchema.safeParse(withConditions([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'hundredthsA', value: 0 }])).success).toBe(false);
  });

  it('两骰和方差主题已接入Schema、模型与全局主题集合', () => {
    const topic = topics.find((entry) => entry.id === 'senior-two-fair-dice-sum-variance');
    expect(topic).toMatchObject({
      id: 'senior-two-fair-dice-sum-variance',
      animationType: 'fair-two-dice-sum-variance-2d',
      stage: 'senior',
      subject: 'math',
    });
    expect(TopicSchema.safeParse(topic).success).toBe(true);
    const model = fairTwoSixSidedDiceSumVarianceModel();
    expect(model.varianceLabel).toContain('35/6');
    expect(model.standardDeviationLabel).toContain('√(35/6)');
  });

  it('第二次正面负二项主题已接入Schema，模型保留窗口尾部', () => {
    const topic = topics.find((entry) => entry.id === 'senior-negative-binomial-second-head');
    expect(topic).toMatchObject({
      id: 'senior-negative-binomial-second-head',
      animationType: 'negative-binomial-second-head-2d',
      stage: 'senior',
      subject: 'math',
    });
    expect(TopicSchema.safeParse(topic).success).toBe(true);
    const model = negativeBinomialSecondHeadDistribution();
    expect(model.outcomes[2]).toMatchObject({ trials: 4, probabilityLabel: '3/16', cumulativeProbabilityLabel: '11/16' });
    expect(model.totalProbabilityLabel).toBe('15/16 + 1/16 = 1');
  });

  it('固定球袋红球数超几何主题已接入Schema且概率质量准确', () => {
    const topic = topics.find((entry) => entry.id === 'senior-hypergeometric-urn-red-count');
    expect(topic).toMatchObject({
      id: 'senior-hypergeometric-urn-red-count',
      animationType: 'senior-hypergeometric-urn-red-count-2d',
      stage: 'senior',
      subject: 'math',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(TopicSchema.safeParse(topic).success).toBe(true);
    const model = hypergeometricUrnRedCountDistribution();
    expect(model.outcomes.map(({ value, favorableCount, probabilityLabel }) => [value, favorableCount, probabilityLabel])).toEqual([
      [0, 1, '1/10'], [1, 6, '6/10'], [2, 3, '3/10'],
    ]);
  });

  it('每条相关知识链接都指向已存在的知识条目', () => {
    const ids = new Set(topics.map((topic) => topic.id));
    for (const topic of topics) {
      for (const relatedId of topic.relatedTopics) expect(ids.has(relatedId)).toBe(true);
    }
  });

  it('平行四边形对边相等专题保留ASA证明边界和草稿状态', () => {
    const topic = topics.find((entry) => entry.id === 'junior-parallelogram-opposite-sides');
    expect(topic).toMatchObject({
      title: '平行四边形的对边相等：对角线与 ASA 全等证明',
      animationType: 'junior-parallelogram-opposite-sides',
      stage: 'junior',
      subject: 'math',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('AB=CD');
    expect(topic?.derivation.join(' ')).toContain('ASA');
    expect(topic?.sources.some((source) => source.url?.includes('5.09%3A_Parallelograms') ?? false)).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('对顶角相等专题保留两组相交线角的平角证明边界', () => {
    const topic = topics.find((entry) => entry.id === 'junior-vertical-angles-equal');
    expect(topic).toMatchObject({
      title: '对顶角相等：两条相交直线的角关系',
      animationType: 'junior-vertical-angles-equal',
      stage: 'junior',
      subject: 'math',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain(String.raw`m(\angle AOB)`);
    expect(topic?.derivation.join(' ')).toContain('m(∠BOC)=m(∠DOA)');
    expect(topic?.conditions.join(' ')).toContain('不扩展到平行线与截线');
    expect(topic?.sources.some((source) => source.url?.includes('proof-vertical-angles-are-equal') ?? false)).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('迁移后总记录与阶段分布保持稳定', () => {
    expect(topics).toHaveLength(255);
    expect(topics.filter((topic) => topic.stage === 'primary')).toHaveLength(64);
    expect(topics.filter((topic) => topic.stage === 'junior' && topic.subject === 'math')).toHaveLength(30);
    expect(topics.filter((topic) => topic.stage === 'junior' && topic.subject === 'physics')).toHaveLength(44);
    expect(topics.filter((topic) => topic.stage === 'senior' && topic.subject === 'physics')).toHaveLength(60);
    expect(topics.filter((topic) => topic.stage === 'senior' && topic.subject === 'math')).toHaveLength(57);
    expect(topics.filter((topic) => topic.stage === 'demo')).toHaveLength(0);
    expect(topics.find((topic) => topic.id === 'senior-rough-incline-work')).toMatchObject({ id: 'senior-rough-incline-work', animationType: 'rough-incline-work-2d', stage: 'senior', subject: 'physics' });
    expect(topics.find((topic) => topic.id === 'primary-map-scale')).toMatchObject({
      id: 'primary-map-scale',
      title: '比例尺：地图距离与实际距离',
      stage: 'primary',
    });
    expect(topics.find((topic) => topic.id === 'primary-ratio-allocation')).toMatchObject({
      id: 'primary-ratio-allocation',
      title: '按比例分配',
      stage: 'primary',
    });
    expect(topics.find((topic) => topic.id === 'primary-three-part-ratio-allocation')).toMatchObject({
      id: 'primary-three-part-ratio-allocation',
      title: '三部分按比例分配',
      animationType: 'three-part-ratio-allocation-2d',
      stage: 'primary',
    });
    expect(topics.find((topic) => topic.id === 'primary-fraction-addition-same-denominator')).toMatchObject({
      id: 'primary-fraction-addition-same-denominator',
      title: '同分母分数加法：合并相同大小的份数',
      animationType: 'fraction-addition-same-denominator-2d',
      stage: 'primary',
      subject: 'math',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topics.find((topic) => topic.id === 'primary-fraction-subtraction-same-denominator')).toMatchObject({
      id: 'primary-fraction-subtraction-same-denominator',
      title: '同分母分数减法：从相同大小的份数中取走',
      animationType: 'fraction-subtraction-same-denominator-2d',
      stage: 'primary',
      subject: 'math',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topics.find((topic) => topic.id === 'primary-decimal-integer-division')).toMatchObject({
      id: 'primary-decimal-integer-division',
      title: '小数除以整数：按百分之一份数做竖式',
      stage: 'primary',
    });
    expect(topics.at(-1)).toMatchObject({
      id: 'uniform-motion',
      title: '路程、速度与时间：匀速直线运动',
      stage: 'primary',
    });
  });
});
