import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '仅用于高中课程框架背景；不证明本主题的具体教材版本、模块或年级映射。',
};

export const seniorTwoFairDiceSumVarianceTopic: Topic = {
  id: 'senior-two-fair-dice-sum-variance',
  title: '两枚公平六面骰点数和的方差与标准差',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 离散随机变量的方差与标准差',
  formulaLatex: '\\operatorname{Var}(S)=\\sum_{s=2}^{12}(s-7)^2P(S=s)=\\frac{35}{6},\\quad \\sigma_S=\\sqrt{\\frac{35}{6}}\\approx2.415',
  summary: '在两枚相互独立公平六面骰的 36 个等可能有序结果上，按点数和 S 的理论分布逐项计算平方偏差贡献，得到 Var(S)=35/6≈5.833，标准差 σ_S=√(35/6)≈2.415。',
  variables: [
    { symbol: 'D₁', name: '第一枚公平六面骰的点数', unit: '点' },
    { symbol: 'D₂', name: '第二枚公平六面骰的点数', unit: '点' },
    { symbol: 'S', name: '两枚骰子的点数和 D₁+D₂', unit: '点' },
    { symbol: 's', name: '随机变量 S 的一个可能取值', unit: '点' },
    { symbol: 'Nₛ', name: '点数和等于 s 的有序结果数', unit: '个' },
    { symbol: 'P(S=s)', name: '点数和为 s 的理论概率', unit: '无量纲' },
    { symbol: 'Var(S)', name: '点数和的理论方差', unit: '点数²' },
    { symbol: 'σ_S', name: '点数和的理论标准差', unit: '点数' },
  ],
  conditions: [
    '只讨论两枚相互独立的公平六面骰；每枚骰六个面各以概率 1/6 出现，36 个有序骰面组合等可能，每个组合概率为 1/36。',
    '随机变量 S=D₁+D₂ 的可能值为整数 2 至 12；点数和为 s 的有序结果数 Nₛ 依次为 1、2、3、4、5、6、5、4、3、2、1，因此 P(S=s)=Nₛ/36。',
    '由对称分布或逐项计算可得理论均值 μ=E(S)=7；方差按 Var(S)=Σₛ(s−7)²P(S=s) 计算，标准差定义为 σ_S=√Var(S)。',
    '本模型的理论方差为 Var(S)=35/6≈5.833，单位是点数²；理论标准差为 σ_S=√(35/6)≈2.415，单位是点数。',
    '两骰点数和的方差 35/6 不同于单枚公平六面骰方差 35/12；独立变量之和的方差等于各自方差之和，因此 35/12+35/12=35/6。',
    '这些数值是概率模型的理论分布量，不是有限次数实验的样本方差或样本标准差；方差的平方单位也不应与标准差的点数单位混淆。',
    '动画枚举 36 个理论有序结果并按点数和累加平方偏差贡献，不模拟真实掷骰、不显示实测频率、不作抽样推断；教材版本、模块及年级映射仍待核对。',
  ],
  derivation: [
    '建立有序样本空间 Ω={(d₁,d₂):d₁,d₂∈{1,2,3,4,5,6}}，共有 36 个等可能结果，令 S=d₁+d₂；按和归类后的计数为 Nₛ=(1,2,3,4,5,6,5,4,3,2,1)。',
    '对称分布关于 7 对称，所以 μ=E(S)=7；也可按前置主题的分布逐项求和得到 E(S)=ΣₛsP(S=s)=7。',
    '逐项计算加权平方偏差：Σₛ(s−7)²Nₛ=(25+32+27+16+5+0+5+16+27+32+25)=210。',
    '除以 36 个等可能有序结果，Var(S)=Σₛ(s−7)²P(S=s)=210/36=35/6≈5.833（点数²）。',
    '开平方得到 σ_S=√Var(S)=√(35/6)≈2.415（点数）；这表示理论分布的离散程度，不是有限样本估计。',
    '独立性还给出校验：Var(D₁+D₂)=Var(D₁)+Var(D₂)=35/12+35/12=35/6；这解释了为什么两骰和的方差是单骰方差的两倍。',
  ],
  parameters: [],
  animationType: 'fair-two-dice-sum-variance-2d',
  difficulty: '基础',
  examples: [{
    prompt: '两枚独立公平六面骰的点数和 S 的理论方差和标准差分别是多少？',
    answer: 'Var(S)=35/6≈5.833，σ_S=√(35/6)≈2.415',
    explanation: '36 个有序结果按点数和计数后，Σₛ(s−7)²Nₛ=210，所以方差为 210/36=35/6；标准差是方差开平方。方差单位为点数²，标准差单位为点数。',
  }],
  exercises: [{
    id: 'senior-two-fair-dice-sum-variance-1',
    prompt: '两枚独立公平六面骰的点数和 S 的理论方差等于多少？请输入最简分数。',
    answer: '35/6',
    explanation: '点数和 s=2 至 12 的有序结果数为 1、2、3、4、5、6、5、4、3、2、1，关于均值 7 的加权平方偏差总和为 210，故 Var(S)=210/36=35/6。',
  }],
  relatedTopics: ['senior-two-fair-dice-sum-distribution', 'senior-two-fair-dice-sum-expected-value', 'senior-die-variance-standard-deviation'],
  curriculumTags: ['概率与统计', '离散随机变量', '方差', '标准差', '独立变量之和', '两枚公平六面骰'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation',
      note: '参考离散随机变量方差为各平方偏差乘概率后求和、标准差为方差平方根的一般公式；本主题两骰计数与 35/6、√(35/6) 数值为项目基于 36 个有序结果自行推导，不声称为该教材原例。',
    },
    {
      label: 'Penn State STAT 414 · Lesson 24: Sums of Independent Random Variables',
      url: 'https://online.stat.psu.edu/stat414/Lesson24.html',
      note: '参考独立随机变量之和的方差等于各方差之和；本主题应用于两枚公平骰的数值为项目自行推导，不声称中国教材映射或原例。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
