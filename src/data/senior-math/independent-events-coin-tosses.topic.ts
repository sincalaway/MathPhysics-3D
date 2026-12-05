import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '用于标注高中课程框架背景；该通知不证明本主题的具体教材版本、模块或年级映射，本条尚未完成逐项教材映射。',
};

export const seniorIndependentEventsCoinTossesTopic: Topic = {
  id: 'senior-independent-events-coin-tosses',
  title: '两次公平硬币投掷中的独立事件',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 独立事件',
  formulaLatex: 'P(A\\cap B)=P(A)P(B),\\quad P(B\\mid A)=P(B)',
  summary: '把同一枚硬币在模型中独立地投掷两次，列出四个等可能的有序结果；比较“第一次为正面”与“第二次为正面”，观察交集概率等于边际概率之积。',
  variables: [
    { symbol: 'Ω', name: '两次投掷的有序样本空间', unit: '个结果' },
    { symbol: 'A', name: '第一次投掷为正面', unit: '事件' },
    { symbol: 'B', name: '第二次投掷为正面', unit: '事件' },
    { symbol: 'P(A∩B)', name: '两次都为正面的概率', unit: '概率' },
  ],
  conditions: [
    '本主题假设每次投掷都是公平硬币，且两次投掷相互独立；这些是理论模型前提，不是由结果枚举本身推出的实物实验结论。',
    '保留投掷顺序，Ω={HH, HT, TH, TT}，四种有序结果在公平且独立的模型下等可能；H 表示正面，T 表示反面。',
    'A={HH, HT} 表示第一次为正面；B={HH, TH} 表示第二次为正面；A∩B={HH}。',
    '主题仅说明两次公平、独立投掷的有限样本空间；不模拟硬币偏差、相关投掷、真实实验频率或统计估计，也不扩展到更多次投掷。',
    '对照关联的 3 红 2 蓝无放回抽球例子：若 A 表示首球红、B 表示次球蓝，则 P(B|A)=1/2 而 P(B)=2/5，两个事件依赖；这与本硬币模型的独立假设不同。',
    'OpenStax 来源用于核对样本空间、独立事件定义与乘法规则；本主题事件 A、B 的组合展示为项目自建例子，不声称是教材原题或已完成中国教材映射。',
  ],
  derivation: [
    '按先后顺序记录两次结果，四种可能为 HH、HT、TH、TT。模型假设公平且独立，因此每种组合概率均为 1/2×1/2=1/4。',
    '事件 A={HH,HT}，所以 P(A)=2/4=1/2；事件 B={HH,TH}，所以 P(B)=2/4=1/2。',
    'A 与 B 同时发生只对应 HH，因此 P(A∩B)=1/4；又有 P(A)P(B)=1/2×1/2=1/4，符合独立事件的乘法判据。',
    '给定 A 后，条件结果为 HH、HT，其中 HH 满足 B，故 P(B|A)=1/2=P(B)。这也体现知道第一次为正面并不改变模型中第二次为正面的概率。',
  ],
  parameters: [],
  animationType: 'independent-events-coin-tosses-2d',
  difficulty: '基础',
  examples: [{
    prompt: '在两次独立公平投掷中，至少出现一个正面的概率是多少？',
    answer: '3/4',
    explanation: '除 TT 外，HH、HT、TH 三种结果都至少有一个正面，因此概率为 3/4。这里的四结果等可能性依赖公平且独立的模型假设。',
  }],
  exercises: [{
    id: 'senior-independent-events-coin-tosses-1',
    prompt: '已知第一次投掷为正面，第二次也为正面的条件概率是多少？请输入最简分数。',
    answer: '1/2',
    explanation: '条件 A 下只剩 HH、HT 两种等可能结果，只有 HH 还满足第二次为正面 B，因此 P(B|A)=1/2；它等于 P(B)，与两次独立的模型假设一致。',
  }],
  relatedTopics: ['senior-conditional-probability-urn', 'senior-classical-probability-die'],
  curriculumTags: ['概率与统计', '独立事件', '乘法规则', '等可能有限样本空间'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · 3.1 Terminology',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology',
      note: '用于核对样本空间、事件、等可能结果及两次公平硬币投掷的四结果示例；本主题 A/B 的演示属于项目自建例子。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 3.2 Independent and Mutually Exclusive Events',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events',
      note: '用于核对独立事件定义与 P(B|A)=P(B)、P(A∩B)=P(A)P(B) 等判据；不用于中国教材年级映射。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 3.3 Two Basic Rules of Probability',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability',
      note: '用于核对一般乘法规则及独立事件时的乘法特例；项目案例的具体集合和数字为自行列举。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
