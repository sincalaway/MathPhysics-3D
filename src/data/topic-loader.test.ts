import { describe, expect, it } from 'vitest';
import { topicIndex } from './topic-index';
import { loadTopic } from './topic-loader';
import { topicById } from './topics';

describe('topic loader', () => {
  it('loads each indexed topic from its stage and subject group', async () => {
    const loadedTopics = await Promise.all(topicIndex.map((entry) => loadTopic(entry)));
    expect(loadedTopics).toHaveLength(topicIndex.length);
    expect(loadedTopics.map((topic) => topic?.id)).toEqual(topicIndex.map((entry) => entry.id));
    for (const topic of loadedTopics) {
      expect(topic).toEqual(topicById(topic!.id));
    }
  });
});
