import { TopicSchema, type Topic } from '../types/topic';
import { juniorMathTopics } from './junior-math/topics';
import { juniorPhysicsTopics } from './junior-physics/topics';
import { primaryMathTopics } from './primary-math/topics';
import { seniorMathTopics } from './senior-math/topics';
import { seniorPhysicsTopics } from './senior-physics/topics';

const topicRecords = [
  {
    id: 'uniform-motion',
    title: '匀速直线运动',
    subject: 'physics',
    stage: 'demo',
    grade: '演示条目（年级待教材核验）',
    chapter: '机械运动',
    formulaLatex: 's=vt',
    summary: '调节速度与观察时间，物体按匀速模型移动，并同步显示路程的计算结果。',
    variables: [
      { symbol: 's', name: '路程（沿运动方向）', unit: 'm' },
      { symbol: 'v', name: '恒定速度大小', unit: 'm/s' },
      { symbol: 't', name: '时间间隔', unit: 's' },
    ],
    conditions: ['物体沿直线运动，速度大小保持不变。', '位移方向与选定正方向一致时，路程大小可写为 s = vt（v ≥ 0，t ≥ 0）。', '该演示为理想模型，不含加速、制动和测量误差。'],
    derivation: ['匀速直线运动中，单位时间内通过相同路程。', '速度定义为路程与时间之比：v = s / t（t > 0）。', '整理得到 s = vt；速度或时间增大时，路程按比例增大。'],
    parameters: [
      { key: 'speed', label: '速度 v', min: 0, max: 12, step: 0.5, initial: 6, unit: 'm/s' },
      { key: 'duration', label: '总时间', min: 1, max: 10, step: 0.5, initial: 6, unit: 's' },
    ],
    animationType: 'physics-motion',
    difficulty: '基础',
    examples: [{ prompt: '物体以 6 m/s 匀速运动 6 s，通过的路程是多少？', answer: '36 m', explanation: 's = vt = 6 × 6 = 36 m。' }],
    exercises: [],
    relatedTopics: [],
    curriculumTags: [],
    textbookVersions: [],
    sources: [],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
] satisfies Topic[];

export const topics: Topic[] = [...topicRecords.map((topic) => TopicSchema.parse(topic)), ...primaryMathTopics, ...juniorMathTopics, ...juniorPhysicsTopics, ...seniorMathTopics, ...seniorPhysicsTopics];
export const topicById = (id: string): Topic | undefined => topics.find((topic) => topic.id === id);
