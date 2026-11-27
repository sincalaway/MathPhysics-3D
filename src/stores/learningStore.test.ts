import { beforeEach, describe, expect, it } from 'vitest';
import { useLearningStore } from './learningStore';

const storageKey = 'mathphysics3d-learning-v1';

beforeEach(() => {
  localStorage.removeItem(storageKey);
  useLearningStore.setState({ favoriteTopicIds: [], completedTopicIds: [] });
});

describe('本地学习记录', () => {
  it('可以收藏、取消收藏并把状态保存到版本化本地存储', () => {
    useLearningStore.getState().toggleFavorite('junior-density');
    expect(useLearningStore.getState().favoriteTopicIds).toEqual(['junior-density']);

    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}') as { version: number; state: { favoriteTopicIds: string[] } };
    expect(saved.version).toBe(1);
    expect(saved.state.favoriteTopicIds).toEqual(['junior-density']);

    useLearningStore.getState().toggleFavorite('junior-density');
    expect(useLearningStore.getState().favoriteTopicIds).toEqual([]);
  });

  it('可以独立切换已学完记录，且重复标记不会产生重复 ID', () => {
    useLearningStore.getState().toggleCompleted('primary-rectangle-area');
    useLearningStore.getState().toggleCompleted('primary-rectangle-area');
    useLearningStore.getState().toggleCompleted('primary-rectangle-area');

    expect(useLearningStore.getState().completedTopicIds).toEqual(['primary-rectangle-area']);
    expect(useLearningStore.getState().favoriteTopicIds).toEqual([]);
  });
});
