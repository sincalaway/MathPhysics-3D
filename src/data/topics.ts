import { TopicSchema, type Topic } from '../types/topic';
import { juniorMathTopics } from './junior-math/topics';
import { juniorPhysicsTopics } from './junior-physics/topics';
import { primaryMathTopics } from './primary-math/topics';
import { seniorMathTopics } from './senior-math/topics';
import { seniorPhysicsTopics } from './senior-physics/topics';

const topicRecords: Topic[] = [];

const migratedUniformMotion = primaryMathTopics.find((topic) => topic.id === 'uniform-motion');
export const topics: Topic[] = [
  ...topicRecords.map((topic) => TopicSchema.parse(topic)),
  ...primaryMathTopics.filter((topic) => topic.id !== 'uniform-motion'),
  ...juniorMathTopics,
  ...juniorPhysicsTopics,
  ...seniorMathTopics,
  ...seniorPhysicsTopics,
  ...(migratedUniformMotion ? [migratedUniformMotion] : []),
];
export const topicById = (id: string): Topic | undefined => topics.find((topic) => topic.id === id);
