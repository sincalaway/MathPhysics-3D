import type { Topic } from '../../types/topic';

export const seniorComplementaryEventsTopic: Topic = {
  id: 'senior-complementary-events-die',
  title: '互补事件与补事件概率',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 事件及其补事件',
  formulaLatex: 'A=\\{x\\in Ω:x\\ge k\\},\\quad A^c=\\{x\\in Ω:x<k\\},\\quad P(A^c)=1-P(A)',
  summary: '在一枚公平六面骰的一次投掷中，把“点数至少为 k”的事件 A 与“不发生 A”的补事件 Aᶜ 并列观察，理解两者互斥、合起来覆盖样本空间，并用 P(Aᶜ)=1−P(A) 求补事件概率。',
  variables: [
    { symbol: 'Ω', name: '六面骰所有可能点数构成的样本空间', unit: '结果集合' },
    { symbol: 'A', name: '掷出的点数至少为 k 的事件', unit: '结果集合' },
    { symbol: 'Aᶜ', name: '事件 A 不发生的补事件，即点数小于 k', unit: '结果集合' },
    { symbol: 'k', name: '事件阈值，整数 1–6', unit: '点' },
    { symbol: 'P(Aᶜ)', name: '补事件 Aᶜ 的概率', unit: '0–1' },
  ],
  conditions: [
    '模型是一枚公平六面骰的一次投掷；样本空间 Ω={1,2,3,4,5,6}，六个结果等可能。若结果不等可能，不能直接用结果个数除以 6。',
    '阈值 k 为 1 至 6 的整数；事件 A={x∈Ω:x≥k}，补事件 Aᶜ={x∈Ω:x<k}，二者互斥且 A∪Aᶜ=Ω。',
    '补事件规则 P(Aᶜ)=1−P(A) 来自概率模型总概率为 1 且 A 与 Aᶜ 划分样本空间；本动画另用等可能计数核对 P(A)=|A|/6 与 P(Aᶜ)=|Aᶜ|/6。',
    '动画枚举理论结果，不是实际掷骰或重复试验频率；不扩展到偏骰、条件概率、多次投掷、独立性或复合试验。',
    '教育部课程标准通知仅作高中课程背景引用；教材版本、模块/年级映射及教师/学科审核待核。',
  ],
  derivation: [
    '对一次掷骰，Ω={1,2,3,4,5,6}。事件 A={x∈Ω:x≥k}，而“不发生 A”的所有可能结果组成 Aᶜ={x∈Ω:x<k}。',
    'A 与 Aᶜ 没有共同结果，且每个样本结果恰好属于其中一个，因此 A∪Aᶜ=Ω。概率模型中所有样本结果的概率总和为 1，故 P(A)+P(Aᶜ)=1。',
    '移项得到 P(Aᶜ)=1−P(A)。例如 k=5 时，A={5,6}，P(A)=2/6=1/3；Aᶜ={1,2,3,4}，P(Aᶜ)=4/6=2/3=1−1/3。',
  ],
  parameters: [
    { key: 'threshold', label: '事件阈值 k（点数 ≥ k）', min: 1, max: 6, step: 1, initial: 5, unit: '点' },
  ],
  animationType: 'complementary-events-die-2d',
  difficulty: '基础',
  examples: [{ prompt: '公平六面骰掷一次，A 为点数至少为 5；P(Aᶜ) 是多少？', answer: '2/3', explanation: 'A={5,6}，所以 P(A)=2/6=1/3。Aᶜ={1,2,3,4}，因此 P(Aᶜ)=4/6=2/3；也可用 1−P(A)=1−1/3=2/3。' }],
  exercises: [{ id: 'senior-complementary-events-die-1', prompt: '公平六面骰掷一次，A 为点数至少为 4。补事件 Aᶜ 的概率是多少？请用最简分数回答。', answer: '1/2', explanation: 'A={4,5,6}，Aᶜ={1,2,3}，有 3 个结果；P(Aᶜ)=3/6=1/2，也等于 1−P(A)=1−3/6=1/2。' }],
  relatedTopics: ['senior-classical-probability-die'],
  curriculumTags: ['概率', '互补事件', '补事件概率', '样本空间', '古典概型'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作课程标准背景引用，不用于证明本主题的年级、模块或教材版本映射。' },
    { label: 'OpenStax College Algebra 2e · 9.7 Probability', url: 'https://openstax.org/books/college-algebra-2e/pages/9-7-probability', note: '核对补事件由样本空间中不属于事件的结果构成、概率模型总和为 1，以及从 1 减去事件概率求补事件概率；标准公式形式依据该文字关系推导。' },
    { label: 'OpenStax Introductory Statistics 2e · 3.1 Terminology', url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology', note: '核对公平六面骰样本空间与等可能结果条件下的事件概率计数；不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
