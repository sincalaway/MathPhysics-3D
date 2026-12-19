import type { Topic } from '../types/topic';
import type { TopicIndexEntry } from './topic-index';

const topicGroupLoaders: Record<string, () => Promise<Topic[]>> = {
  'primary-math': async () => (await import('./primary-math/topics')).primaryMathTopics,
  'junior-math': async () => (await import('./junior-math/topics')).juniorMathTopics,
  'junior-physics': async () => (await import('./junior-physics/topics')).juniorPhysicsTopics,
  'senior-math': async () => (await import('./senior-math/topics')).seniorMathTopics,
  'senior-physics': async () => (await import('./senior-physics/topics')).seniorPhysicsTopics,
};

/** Load only the subject-and-stage data group containing the requested index entry. */
export async function loadTopic(entry: Pick<TopicIndexEntry, 'id' | 'stage' | 'subject'>): Promise<Topic | undefined> {
  const loadGroup = topicGroupLoaders[`${entry.stage}-${entry.subject}`];
  if (!loadGroup) return undefined;
  const topics = await loadGroup();
  return topics.find((topic) => topic.id === entry.id);
}
