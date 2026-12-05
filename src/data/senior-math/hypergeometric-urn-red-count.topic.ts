import type { Topic } from '../../types/topic';

export const seniorHypergeometricUrnRedCountTopic: Topic = {
  id: 'senior-hypergeometric-urn-red-count',
  title: '无放回抽球中红球数的超几何分布',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 超几何分布',
  formulaLatex: 'P(X=x)=\\frac{\\binom{3}{x}\\binom{2}{2-x}}{\\binom{5}{2}},\\quad x=0,1,2',
  summary: '固定 3 个可区分红球和 2 个可区分蓝球，等概率无放回抽取 2 球。令 X 为抽到的红球数；十个等可能无序球对按 X=0、1、2 分组，计数为 1、6、3，概率为 1/10、6/10、3/10。',
  variables: [
    { symbol: 'X', name: '抽取的两球中红球的数量', unit: '个' },
    { symbol: 'x', name: '红球数的一个可能取值', unit: '个' },
    { symbol: 'Ω', name: '忽略抽取顺序后的两球组合样本空间', unit: '个球对' },
    { symbol: 'P(X=x)', name: '红球数恰为 x 的理论概率', unit: '概率' },
  ],
  conditions: [
    '袋中固定有 3 个不同红球 R₁、R₂、R₃ 和 2 个不同蓝球 B₁、B₂；无放回抽取 2 球，且最终只记录所选球对，不区分先后顺序。',
    '抽取机制假设为随机均匀：每个球都等可能，按顺序连续抽取时每一步都从剩余球中等概率抽取。20 个有序结果中每个无序球对恰对应 2 种次序，因此 10 个无序球对等可能。',
    'X 只可能取 0、1、2；总体颜色数量、样本量和不放回机制固定，本主题不是可任意输入总体参数的通用计算器。',
    '本例关注红球数量的超几何概率质量分布，与同一袋球主题中的条件概率问题不同；无放回抽样的各次抽取不独立。',
    '主题及课程来源用于说明课程框架和概率分布背景，不代表已核对具体教材版本、年级或模块映射。',
  ],
  derivation: [
    '袋中共有 5 个可区分球。忽略抽取顺序时，抽取 2 球的等可能组合数为 C(5,2)=10；这也可由 5×4=20 个等可能有序结果配对得到，每个无序球对恰有 2 种次序。',
    '恰好抽到 x 个红球，需要从 3 个红球中选 x 个，并从 2 个蓝球中选 2−x 个，因此有 C(3,x)C(2,2−x) 个有利球对。',
    'x=0 时有 C(3,0)C(2,2)=1 个球对，故 P(X=0)=1/10；x=1 时有 C(3,1)C(2,1)=6 个，故 P(X=1)=6/10。',
    'x=2 时有 C(3,2)C(2,0)=3 个球对，故 P(X=2)=3/10。三类球对互不重叠且合计 1+6+3=10，所以三项概率之和为 1。',
  ],
  parameters: [],
  animationType: 'senior-hypergeometric-urn-red-count-2d',
  difficulty: '基础',
  examples: [{
    prompt: '从 3 红 2 蓝的袋中无放回抽取 2 球。恰好抽到 1 个红球的概率是多少？',
    answer: '6/10',
    explanation: '从 3 个红球中选 1 个、从 2 个蓝球中选 1 个，有 C(3,1)C(2,1)=6 个有利无序球对；全部 C(5,2)=10 个球对等可能，所以概率为 6/10（即 3/5）。',
  }],
  exercises: [{
    id: 'senior-hypergeometric-urn-red-count-1',
    prompt: '从 3 红 2 蓝的袋中无放回抽取 2 球。恰好抽到 2 个红球的概率是多少？请输入最简分数或等价分数。',
    answer: '3/10',
    explanation: '恰好 2 个红球的有利球对数为 C(3,2)C(2,0)=3，总球对数为 C(5,2)=10，因此概率为 3/10。',
  }],
  relatedTopics: ['senior-conditional-probability-urn', 'senior-classical-probability-die'],
  curriculumTags: ['概率与统计', '超几何分布', '无放回抽样', '离散随机变量', '组合计数'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    {
      label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
      note: '仅标注普通高中课程标准版本；通知本身不证明本主题的具体年级、教材模块或映射。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 4.5 Hypergeometric Distribution',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution',
      note: '用于核对超几何实验的有限总体、无放回抽样以及随机变量 X 表示样本中目标组数量等条件；本主题 3 红 2 蓝的具体计数由项目按等可能球对独立推导。',
    },
    {
      label: 'Penn State STAT 414 · Lesson 7: Discrete Random Variables',
      url: 'https://online.stat.psu.edu/stat414/Lesson07.html',
      note: '第 7.4 节说明超几何分布与无放回抽样相关；第 7.5 节以有利组合数和总样本组合数描述概率质量函数的计数思路。网页公式抽取不完整，未据其缺失公式转录；本例公式为项目独立组合计数。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
