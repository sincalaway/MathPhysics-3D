import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '仅用于高中课程框架背景；不证明本主题的具体教材版本、模块或年级映射。',
};

export const seniorTwoFairDiceSumExpectedValueTopic: Topic = {
  id: 'senior-two-fair-dice-sum-expected-value',
  title: '两枚公平六面骰点数和的期望值',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 离散随机变量的期望值',
  formulaLatex: 'E(S)=\\sum_{s=2}^{12}sP(S=s)=\\frac{252}{36}=7',
  summary: '沿用两枚独立公平六面骰点数和的离散分布，逐项计算 sP(S=s)，得到理论期望 E(S)=7；7 是可能的点数和，但不是每次投掷的保证结果。',
  variables: [
    { symbol: 'D₁', name: '第一枚公平六面骰的点数', unit: '点' },
    { symbol: 'D₂', name: '第二枚公平六面骰的点数', unit: '点' },
    { symbol: 'S', name: '两枚骰子的点数和 D₁+D₂', unit: '点' },
    { symbol: 'Nₛ', name: '点数和等于 s 的有序结果数', unit: '个' },
    { symbol: 'P(S=s)', name: '点数和为 s 的理论概率', unit: '无量纲' },
    { symbol: 'E(S)', name: '点数和随机变量的理论期望', unit: '点' },
  ],
  conditions: [
    '只讨论两枚相互独立的公平六面骰；每枚骰六个面各以概率 1/6 出现，36 个有序骰面组合等可能，每个组合概率为 1/36。',
    '随机变量 S=D₁+D₂ 的可能值仅为整数 2 至 12；其有序结果数 Nₛ 依次为 1、2、3、4、5、6、5、4、3、2、1，且 P(S=s)=Nₛ/36。',
    '离散随机变量期望按 E(S)=Σₛ sP(S=s) 计算，即对可能取值逐项乘以对应概率并求和；本主题沿用前置的两骰概率质量分布。',
    '本模型中 E(S)=7，且 7 恰好也是可能的点数和；这不表示每次投掷都得到 7，也不保证有限次数的样本平均恰为 7。',
    '动画枚举理论模型并逐项累加，不模拟真实掷骰、不显示实测频率、不作抽样推断；不扩展到方差、更多骰子或偏骰。',
    '教材版本、模块及年级映射仍待逐项核对，本条保持草稿，学科审核、真机触控与读屏测试尚未完成。',
  ],
  derivation: [
    '构造 Ω={(d₁,d₂): d₁,d₂∈{1,2,3,4,5,6}}，共有 36 个等可能有序结果，令 S=d₁+d₂。',
    '对 s=2,…,12，结果数 Nₛ 依次为 1、2、3、4、5、6、5、4、3、2、1，因此 P(S=s)=Nₛ/36。',
    '按期望定义 E(S)=Σₛ sP(S=s)，各项加权分子 sNₛ 依次为 2、6、12、20、30、42、40、36、30、22、12。',
    '将 11 项相加得 (2+6+12+20+30+42+40+36+30+22+12)/36=252/36=7；这是一种理论概率加权平均。',
  ],
  parameters: [],
  animationType: 'fair-two-dice-sum-expected-value-2d',
  difficulty: '基础',
  examples: [{ prompt: '两枚独立公平六面骰的点数和 S 的理论期望是多少？', answer: '7', explanation: '按 E(S)=ΣₛsP(S=s)，36 个有序结果按点数和归类后的加权分子总和为 252，因此 E(S)=252/36=7 点；单次点数和仍可能是 2 至 12 中的其他值。' }],
  exercises: [{ id: 'senior-two-fair-dice-sum-expected-value-1', prompt: '两枚独立公平六面骰的点数和的理论期望是多少？请输入数值。', answer: '7', explanation: '点数和 s=2 至 12 的计数 Nₛ 为 1、2、3、4、5、6、5、4、3、2、1。故 E(S)=ΣₛsNₛ/36=252/36=7。' }],
  relatedTopics: ['senior-two-fair-dice-sum-distribution', 'senior-two-fair-dice-sum-cumulative'],
  curriculumTags: ['概率与统计', '离散随机变量', '期望值', '概率分布', '两枚公平六面骰'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation',
      note: '支持离散概率分布期望值为各可能值乘对应概率后求和，以及长期平均的解释；本主题两骰完整计数和 E(S)=7 为项目基于 36 个有序结果自行推导，不声称为该教材原例。',
    },
    {
      label: 'OpenStax Contemporary Mathematics · 7.9 Conditional Probability and the Multiplication Rule',
      url: 'https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule',
      note: '用于核对两枚骰子保留顺序的 36 个有序结果语境；本主题点数和计数与期望值由项目自行枚举，不用于中国教材映射。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
