import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '用于标注高中课程框架背景；该通知不证明本主题的具体教材版本、模块或年级映射，本条尚未完成逐项教材映射。',
};

export const seniorDieVarianceStandardDeviationTopic: Topic = {
  id: 'senior-die-variance-standard-deviation',
  title: '离散随机变量的方差与标准差：公平六面骰',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 离散随机变量的方差与标准差',
  formulaLatex: '\\operatorname{Var}(X)=\\sum_{x=1}^{6}(x-\\mu)^2P(X=x),\\quad \\sigma=\\sqrt{\\operatorname{Var}(X)}',
  summary: '在一枚公平六面骰一次结果的理论离散分布上，逐项计算平方偏差贡献，得到方差 35/12≈2.9167 与标准差 √(35/12)≈1.7078。',
  variables: [
    { symbol: 'X', name: '公平六面骰一次掷出的点数随机变量', unit: '点' },
    { symbol: 'x', name: '随机变量 X 的一个可能取值', unit: '点' },
    { symbol: 'P(X=x)', name: '一次掷骰得到点数 x 的模型概率', unit: '无量纲' },
    { symbol: 'μ', name: '理论均值 E(X)=3.5', unit: '点' },
    { symbol: 'Var(X)', name: '理论方差', unit: '点数²' },
    { symbol: 'σ', name: '理论标准差', unit: '点数' },
  ],
  conditions: [
    '仅研究一枚公平六面骰的一次结果 X∈{1,2,3,4,5,6}，且 P(X=x)=1/6；不扩展到其他随机变量、非公平骰或多次投掷分布。',
    '均值取 μ=E(X)=3.5；方差按 Var(X)=Σ(x−μ)²P(X=x) 逐项计算，标准差定义为 σ=√Var(X)。',
    '方差 Var(X)=35/12≈2.9167，单位是点数²；标准差 σ=√(35/12)≈1.7078，单位是点数。',
    '这些是该概率模型的理论分布量，不是实测频率、有限次样本方差或样本标准差估计；动画不模拟随机投掷。',
    '本主题不声称 X 服从正态分布、不使用 68% 规则，也不把离散六面骰模型扩展成其他随机变量的结论。',
  ],
  derivation: [
    '令 X 表示公平六面骰一次掷出的点数，六个可能结果各有概率 1/6；先由均值公式得到 μ=E(X)=3.5=7/2。',
    '对每个结果计算偏差 x−μ，再平方并乘以对应概率：Var(X)=Σ(x−3.5)²(1/6)。',
    '六项平方偏差贡献为 25/24、9/24、1/24、1/24、9/24、25/24，累加得到 Var(X)=70/24=35/12≈2.9167（点数²）。',
    '开平方得到 σ=√Var(X)=√(35/12)≈1.7078（点数）；这是理论分布的离散程度量，不是有限样本估计。',
  ],
  parameters: [],
  animationType: 'fair-die-variance-standard-deviation-2d',
  difficulty: '基础',
  examples: [{
    prompt: '公平六面骰一次结果的理论均值为 μ=3.5，求理论方差和标准差。',
    answer: 'Var(X)=35/12≈2.9167，σ=√(35/12)≈1.7078',
    explanation: '按六个结果分别计算 (x−3.5)²×1/6，贡献和为 35/12；标准差是方差开平方，因此为 √(35/12)。方差单位为点数²，标准差单位为点数。',
  }],
  exercises: [{
    id: 'senior-die-variance-standard-deviation-1',
    prompt: '在本理论分布中，方差 Var(X) 等于多少？请输入最简分数。',
    answer: '35/12',
    explanation: '六个平方偏差贡献之和为 (25+9+1+1+9+25)/24=70/24=35/12；方差的单位是点数²。',
  }],
  relatedTopics: ['senior-die-expected-value', 'senior-classical-probability-die'],
  curriculumTags: ['概率与统计', '离散随机变量', '方差', '标准差', '理论分布'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation',
      note: '用于一般定义：逐项计算每个 x−μ 偏差的平方乘 P(x)，求和得到方差，再开平方得到 σ；本公平六面骰取值和计算为项目自建示例，不声称是来源原例，也不用于中国教材年级映射。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
