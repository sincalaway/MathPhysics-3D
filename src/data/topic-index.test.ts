import { describe, expect, it } from 'vitest';
import { topics } from './topics';
import { createTopicIndexEntry, topicIndex } from './topic-index';
import { searchTopics } from '../lib/search';

describe('首页主题轻量索引', () => {
  it('逐条覆盖完整主题，并只保留目录、卡片与搜索所需字段', () => {
    expect(topicIndex).toEqual(topics.map(createTopicIndexEntry));
    expect(new Set(topicIndex.map(({ id }) => id)).size).toBe(topics.length);
    expect(Object.keys(topicIndex[0]).sort()).toEqual([
      'animationType',
      'chapter',
      'formulaLatex',
      'grade',
      'id',
      'searchText',
      'stage',
      'subject',
      'summary',
      'title',
    ]);
  });

  it('轻量索引与完整主题数据保留相同的搜索命中和顺序', () => {
    const queries = [
      '长方体',
      '机械运动',
      's=vt',
      '斜率',
      '三至四年级',
      '百分之一',
      '小数加法',
      '进位',
      '比的意义',
      '简单可能性',
      '红球计数',
      'a:b',
      '电容器充电',
      '截止电压',
      '受迫 RLC 正弦稳态与共振',
      '  ',
    ];

    for (const query of queries) {
      expect(searchTopics(topicIndex, query).map(({ id }) => id), query)
        .toEqual(searchTopics(topics, query).map(({ id }) => id));
    }
  });
});
