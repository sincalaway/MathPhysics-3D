import type { Topic } from '../../types/topic';

export const seniorDieUnionProbabilityTopic: Topic = {
  id: 'senior-die-union-probability',
  title: '两事件的并与概率加法',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 事件的并与概率加法',
  formulaLatex: 'P(A\\cup B)=P(A)+P(B)-P(A\\cap B),\\quad A\\cap B=\\varnothing\\Rightarrow P(A\\cup B)=P(A)+P(B)',
  summary: '在一枚公平六面骰的一次投掷中，通过四组事件预设枚举 A、B、A∩B 与 A∪B，理解并集概率的一般加法公式；当两事件互斥时交集概率为 0，才可把并集概率简化为两概率相加。',
  variables: [
    { symbol: 'Ω', name: '六面骰所有可能点数构成的样本空间', unit: '结果集合' },
    { symbol: 'A', name: '事件 A 的结果集合', unit: '结果集合' },
    { symbol: 'B', name: '事件 B 的结果集合', unit: '结果集合' },
    { symbol: 'A∩B', name: '同时属于 A 和 B 的交集事件', unit: '结果集合' },
    { symbol: 'A∪B', name: '属于 A 或 B（或同时属于二者）的并集事件', unit: '结果集合' },
    { symbol: 'P(A∪B)', name: '事件 A 与 B 至少一个发生的概率', unit: '0–1' },
  ],
  conditions: [
    '模型固定为一枚公平六面骰的一次投掷；样本空间 Ω={1,2,3,4,5,6}，六个结果等可能，因此本主题中事件概率可按有利结果个数除以 6 计算。',
    '一般公式为 P(A∪B)=P(A)+P(B)−P(A∩B)；减去交集是为了避免把同时属于 A、B 的结果重复计算。',
    '只有当 A 与 B 互斥，即 A∩B=∅ 时，才可简化为 P(A∪B)=P(A)+P(B)；互斥不等于互补，互斥事件不一定合起来覆盖 Ω。',
    '等可能计数除以 6 只适用于本主题设定的公平六面骰；不外推到偏骰或不等可能结果。动画枚举理论结果，不是实际掷骰或实测频率。',
    '本主题不涉及独立性、条件概率、重复投掷或多次试验；教材版本、模块/年级映射及教师/学科审核待核。教育部链接仅作课程背景引用，不证明年级映射。',
  ],
  derivation: [
    '对一次掷公平六面骰，Ω={1,2,3,4,5,6}。把 A 和 B 的结果分别列出，A∪B 收集属于至少一个事件的结果，A∩B 收集同时属于两个事件的结果。',
    '先计算 P(A)+P(B) 时，A∩B 中的结果会在两项中各计一次，因此要减去一次 P(A∩B)，得到 P(A∪B)=P(A)+P(B)−P(A∩B)。',
    '若 A∩B=∅，则 P(A∩B)=0，公式才变为 P(A∪B)=P(A)+P(B)。例如 A 为偶数、B={3} 时，A∪B={2,3,4,6}，P(A∪B)=4/6=2/3。',
    '若事件有交集，例如 A 为偶数、B={4,5,6}，则 A∩B={4,6}，必须扣除重复计数：3/6+3/6−2/6=4/6=2/3。',
  ],
  parameters: [
    {
      key: 'preset',
      label: '事件预设（0 偶数与 {3}；1 偶数与奇数；2 偶数与 ≥4；3 空集与 {1}）',
      min: 0,
      max: 3,
      step: 1,
      initial: 0,
      unit: '预设索引',
      choices: [
        { value: 0, label: '0：A={2,4,6}，B={3}（互斥但非互补）' },
        { value: 1, label: '1：A={2,4,6}，B={1,3,5}（互补且互斥）' },
        { value: 2, label: '2：A={2,4,6}，B={4,5,6}（交集={4,6}）' },
        { value: 3, label: '3：A=∅，B={1}（互斥）' },
      ],
    },
  ],
  animationType: 'die-union-probability-2d',
  difficulty: '基础',
  examples: [
    {
      prompt: '公平六面骰掷一次，取预设 0：A={2,4,6}，B={3}。求 P(A∪B)。',
      answer: '2/3',
      explanation: 'A 与 B 互斥，A∪B={2,3,4,6}，共有 4 个等可能结果，因此 P(A∪B)=4/6=2/3；也可由 3/6+1/6−0 得到。',
    },
  ],
  exercises: [
    {
      id: 'senior-die-union-probability-1',
      prompt: '公平六面骰掷一次，取预设 2：A={2,4,6}，B={4,5,6}。请用概率加法公式求 P(A∪B)，并用最简分数回答。',
      answer: '2/3',
      explanation: 'A∩B={4,6}，所以 P(A∪B)=3/6+3/6−2/6=4/6=2/3。',
    },
  ],
  relatedTopics: ['senior-classical-probability-die', 'senior-complementary-events-die'],
  curriculumTags: ['概率', '事件的并', '概率加法公式', '互斥事件', '交集', '古典概型'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    {
      label: 'OpenStax Introductory Statistics 2e · 3.3 Two Basic Rules of Probability',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability',
      note: '直接核对概率并集的一般公式及互斥事件时的加法简化；不用于中国教材年级映射。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 3.2 Independent and Mutually Exclusive Events',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events',
      note: '核对公平骰的互斥事件与有交集示例；本主题不扩展到独立性。',
    },
    {
      label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
      note: '仅作高中课程背景引用，不证明本主题的年级、模块或教材版本映射。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
