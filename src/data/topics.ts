import { TopicSchema, type Topic } from '../types/topic';
import { juniorMathTopics } from './junior-math/topics';
import { juniorPhysicsTopics } from './junior-physics/topics';
import { primaryMathTopics } from './primary-math/topics';
import { seniorMathTopics } from './senior-math/topics';
import { seniorPhysicsTopics } from './senior-physics/topics';

const topicRecords = [
  {
    id: 'cuboid-volume',
    title: '长方体的体积',
    subject: 'math',
    stage: 'demo',
    grade: '演示条目（年级待教材核验）',
    chapter: '立体图形与体积',
    formulaLatex: 'V=l\\times w\\times h',
    summary: '用可旋转的三维长方体观察长、宽、高与体积之间的乘积关系。',
    variables: [
      { symbol: 'V', name: '体积', unit: 'm³（示例单位）' },
      { symbol: 'l', name: '长', unit: 'm（示例单位）' },
      { symbol: 'w', name: '宽', unit: 'm（示例单位）' },
      { symbol: 'h', name: '高', unit: 'm（示例单位）' },
    ],
    conditions: ['长、宽、高采用相同长度单位。', '长方体体积等于三个互相垂直方向长度的乘积；本演示使用连续几何模型。'],
    derivation: ['先求底面的长方形面积：底面积 = l × w。', '长方体由相同底面积沿高度 h 延展，因此体积 = 底面积 × h。', '合并得到 V = l × w × h；长度单位的三次方构成体积单位。'],
    parameters: [
      { key: 'length', label: '长 l', min: 1, max: 6, step: 0.5, initial: 4, unit: 'm' },
      { key: 'width', label: '宽 w', min: 1, max: 6, step: 0.5, initial: 3, unit: 'm' },
      { key: 'height', label: '高 h', min: 1, max: 6, step: 0.5, initial: 2, unit: 'm' },
    ],
    animationType: 'cuboid-3d',
    difficulty: '基础',
    examples: [{ prompt: '若长 4 m、宽 3 m、高 2 m，体积是多少？', answer: '24 m³', explanation: 'V = 4 × 3 × 2 = 24 m³。示例仅用于检验乘法关系。' }],
    exercises: [],
    relatedTopics: [],
    curriculumTags: [],
    textbookVersions: [],
    sources: [],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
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
