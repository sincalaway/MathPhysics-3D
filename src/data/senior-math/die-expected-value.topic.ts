import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '用于标注高中课程框架背景；该通知不证明本主题的具体教材版本、模块或年级映射，本条尚未完成逐项教材映射。',
};

export const seniorDieExpectedValueTopic: Topic = {
  id: 'senior-die-expected-value',
  title: '离散随机变量的期望值：公平六面骰',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 离散随机变量的期望值',
  formulaLatex: '\\mathbb{E}(X)=\\sum_{x=1}^{6}xP(X=x)=\\frac{1+2+3+4+5+6}{6}=\\frac{21}{6}=3.5',
  summary: '把公平六面骰一次掷出的点数看作离散随机变量，按各结果的概率加权求和，得到理论期望 3.5；区分长期平均与单次结果。',
  variables: [
    { symbol: 'X', name: '公平六面骰一次掷出的点数随机变量', unit: '点' },
    { symbol: 'x', name: '随机变量 X 的一个可能取值', unit: '点' },
    { symbol: 'P(X=x)', name: '一次掷骰得到点数 x 的模型概率', unit: '无量纲' },
    { symbol: 'E(X)', name: '随机变量 X 的理论期望值', unit: '点' },
  ],
  conditions: [
    '仅研究一枚公平六面骰的一次掷骰，随机变量 X 的可能值为 1、2、3、4、5、6；模型假设六个结果各以概率 1/6 出现。',
    '离散随机变量的期望按 E(X)=ΣxP(X=x) 计算，即把每个可能值乘以它的概率后求和。',
    '本例的 E(X)=3.5 是理论长期平均，不是一次掷骰可以出现的点数，也不保证有限次数的平均恰好为 3.5。公平性是模型前提，动画不做实物测量或随机模拟。',
    '不扩展标准差、方差、非公平骰、多次掷骰的概率分布或统计推断；教材版本、模块与年级映射仍待逐项核对，本条保持草稿状态。',
  ],
  derivation: [
    '令 X 表示一枚公平六面骰一次掷出的点数，因此 X∈{1,2,3,4,5,6}，并按模型假设对每个 x 都有 P(X=x)=1/6。',
    '按离散随机变量期望公式，将六个可能值分别乘以对应概率：E(X)=ΣxP(X=x)=1×1/6+2×1/6+3×1/6+4×1/6+5×1/6+6×1/6。',
    '提取共同因子 1/6，得到 (1+2+3+4+5+6)/6=21/6=3.5。',
    '因此 3.5 表示该概率模型下重复观察时的理论长期平均；它不属于单次掷骰的可能点数集合 {1,2,3,4,5,6}，也不是短期结果保证。',
  ],
  parameters: [],
  animationType: 'fair-die-expected-value-2d',
  difficulty: '基础',
  examples: [{
    prompt: '随机变量 X 是一枚公平六面骰一次掷出的点数，求 E(X)。',
    answer: '3.5',
    explanation: '六个结果各以概率 1/6 出现，因此 E(X)=1×1/6+2×1/6+3×1/6+4×1/6+5×1/6+6×1/6=(1+2+3+4+5+6)/6=21/6=3.5。',
  }],
  exercises: [{
    id: 'senior-die-expected-value-1',
    prompt: '公平六面骰单次掷出的可能点数是 1 至 6。期望值 3.5 是一次掷骰可能出现的点数吗？',
    answer: '不是',
    explanation: '单次结果只能是 1、2、3、4、5、6；3.5 是按概率加权得到的理论期望，也可解释为长期平均，不是单次结果。',
  }],
  relatedTopics: ['senior-classical-probability-die'],
  curriculumTags: ['概率与统计', '离散随机变量', '期望值', '概率加权平均'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation',
      note: '用于核对离散随机变量期望 E(X)=ΣxP(X=x) 的概率加权定义及长期平均解释；公平六面骰的具体取值与计算为本项目自建示例，不声称是教材原题，也不用于中国教材年级映射。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
