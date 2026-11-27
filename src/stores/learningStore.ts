import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type LearningData = {
  favoriteTopicIds: string[];
  completedTopicIds: string[];
};

type LearningState = LearningData & {
  toggleFavorite: (topicId: string) => void;
  toggleCompleted: (topicId: string) => void;
};

function toggleId(ids: string[], topicId: string): string[] {
  if (!topicId) return ids;
  return ids.includes(topicId) ? ids.filter((id) => id !== topicId) : [...ids, topicId];
}

export const useLearningStore = create<LearningState>()(persist(
  (set) => ({
    favoriteTopicIds: [],
    completedTopicIds: [],
    toggleFavorite: (topicId) => set((state) => ({ favoriteTopicIds: toggleId(state.favoriteTopicIds, topicId) })),
    toggleCompleted: (topicId) => set((state) => ({ completedTopicIds: toggleId(state.completedTopicIds, topicId) })),
  }),
  {
    name: 'mathphysics3d-learning-v1',
    version: 1,
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
      favoriteTopicIds: state.favoriteTopicIds,
      completedTopicIds: state.completedTopicIds,
    }),
  },
));
