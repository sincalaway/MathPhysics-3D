import type { Topic } from '../../types/topic';

export const seniorClassicalProbabilityDieTopic: Topic = {
  id: 'senior-classical-probability-die',
  title: '古典概型：公平六面骰的事件概率',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 等可能有限样本空间',
  formulaLatex: 'P(A)=\\frac{|A|}{|Ω|},\\quad Ω=\\{1,2,3,4,5,6\\},\\quad A=\\{x\\in Ω:x\\ge k\\}',
  summary: '在公平六面骰的等可能样本空间中，选择阈值 k，观察事件“点数至少为 k”的有利结果数，并用有利结果数除以样本空间总数计算概率。',
  variables: [
    { symbol: 'Ω', name: '六面骰所有可能点数构成的样本空间', unit: '结果集合' },
    { symbol: 'A', name: '掷出的点数至少为 k 的事件', unit: '结果集合' },
    { symbol: 'k', name: '事件阈值，整数 1–6', unit: '点' },
    { symbol: 'P(A)', name: '事件 A 的概率', unit: '0–1' },
  ],
  conditions: [
    '实验模型是一枚公平的六面骰，六个结果 1、2、3、4、5、6 等可能；若结果并非等可能，不能直接使用有利结果数除以结果总数。',
    '样本空间 Ω={1,2,3,4,5,6}；本主题只研究一次掷骰，事件 A={x∈Ω:x≥k}，阈值 k 为 1 至 6 的整数。',
    '在所有样本点等可能时，P(A)=|A|/|Ω|；概率为 0 到 1 之间的数，分数可以约成既约分数。',
    '动画枚举可能结果以展示理论概率，不是实际掷骰或重复试验频率；不扩展到复合事件、条件概率、独立性或统计推断。',
    '教育部课程标准通知仅作高中课程背景引用；教材版本、模块/年级映射与教师/学科审核待核。',
  ],
  derivation: [
    '一枚公平六面骰的样本空间是 Ω={1,2,3,4,5,6}，其中共有 6 个等可能结果。',
    '事件 A 为“点数至少为 k”；当 k∈{1,2,3,4,5,6} 时，A={k,k+1,…,6}，因此有利结果数为 7−k。',
    '由于各结果等可能，P(A)=|A|/|Ω|=(7−k)/6；例如 k=5 时，A={5,6}，P(A)=2/6=1/3。',
  ],
  parameters: [
    { key: 'threshold', label: '事件阈值 k（点数 ≥ k）', min: 1, max: 6, step: 1, initial: 5, unit: '点' },
  ],
  animationType: 'classical-probability-die-2d',
  difficulty: '基础',
  examples: [{ prompt: '公平六面骰掷一次，点数至少为 5 的概率是多少？', answer: '1/3', explanation: '样本空间有 6 个等可能结果，事件 {5,6} 有 2 个结果，因此 P=2/6=1/3。' }],
  exercises: [{ id: 'senior-classical-probability-die-1', prompt: '公平六面骰掷一次，点数至少为 4 的概率是多少？请用最简分数回答。', answer: '1/2', explanation: '有利结果为 {4,5,6}，共 3 个；样本空间共有 6 个等可能结果，P=3/6=1/2。' }],
  relatedTopics: [],
  curriculumTags: ['概率', '古典概型', '样本空间', '等可能', '事件概率'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作课程标准背景引用，不用于证明本主题的年级、模块或教材版本映射。' },
    { label: 'OpenStax Introductory Statistics 2e · 3.1 Terminology', url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology', note: '核对样本空间、事件、等可能结果，以及等可能条件下以有利结果数除以总结果数的概率规则。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
