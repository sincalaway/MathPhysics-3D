import { describe, expect, it } from 'vitest';
import coverageDocument from '../../docs/CONTENT-COVERAGE.md?raw';
import { topics } from './topics';

const rows = [...coverageDocument.matchAll(/^\|[ \t]*`([^`\r\n]+)`[ \t]*\|[ \t]*([^|\r\n]+?)[ \t]*\|[ \t]*([^|\r\n]+?)[ \t]*\|[ \t]*([^|\r\n]+?)[ \t]*\|/gm)]
  .map((match) => ({ id: match[1], title: match[2].trim(), stage: match[3].trim(), status: match[4].trim() }));

const historicalIds = [
  'senior-two-fair-coin-heads-binomial',
  'senior-die-expected-value',
  'senior-die-variance-standard-deviation',
  'senior-two-fair-dice-sum-distribution',
  'senior-two-fair-dice-sum-cumulative',
  'senior-two-fair-dice-sum-expected-value',
  'senior-two-fair-dice-sum-variance',
];

describe('内容覆盖结构化索引', () => {
  it('每个运行时主题均恰有一条四列索引记录', () => {
    for (const topic of topics) {
      expect(rows.filter((row) => row.id === topic.id), topic.id).toHaveLength(1);
    }
  });

  it('七个历史索引行与运行时标题、学段及未审核状态一致', () => {
    for (const id of historicalIds) {
      const topic = topics.find((item) => item.id === id);
      expect(topic, id).toBeDefined();
      expect(topic).toMatchObject({ stage: 'senior', subject: 'math', reviewStatus: 'draft', lastReviewed: null });
      expect(rows.find((row) => row.id === id)).toEqual({
        id,
        title: topic!.title,
        stage: '高中数学',
        status: '`draft`',
      });
    }
  });
});
