import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '用于标注高中课程框架来源；该通知本身不证明本主题的具体年级或教材位置，本条未完成教材映射。',
};

export const seniorConditionalProbabilityUrnTopic: Topic = {
  id: 'senior-conditional-probability-urn',
  title: '无放回抽球的条件概率',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 条件概率',
  formulaLatex: 'P(B\\mid A)=\\frac{P(A\\cap B)}{P(A)},\\quad P(A)>0',
  summary: '从 3 个可区分红球、2 个可区分蓝球中随机依次无放回抽 2 球。先限定首球为红，再观察次球为蓝；动画把 20 个等可能有序结果缩小到满足条件的 12 个，并突出其中 6 个成功结果。',
  variables: [
    { symbol: 'A', name: '条件事件：第一次抽到所选颜色', unit: '事件' },
    { symbol: 'B', name: '目标事件：第二次抽到蓝球', unit: '事件' },
    { symbol: 'Ω', name: '两次有序且球可区分的抽取结果', unit: '个结果' },
    { symbol: 'P(B|A)', name: '已知第一次颜色后，第二次为蓝球的条件概率', unit: '概率' },
  ],
  conditions: [
    '袋中固定有 3 个不同红球 R₁、R₂、R₃ 和 2 个不同蓝球 B₁、B₂；随机连续抽取两球，不放回，顺序有别。',
    '模型假设每一步都在剩余球中等概率抽取；把不同球的身份和抽取顺序都区分后，20 个有序结果等可能。若抽取不随机或球身份概率不等，不能直接按结果个数相除。',
    'A 是“第一球为所选颜色”，B 是“第二球为蓝球”；默认所选颜色为红球。条件 A 发生后，只在 A 所含的结果中计算，且 P(A)>0。',
    '不放回会改变第二次抽取时袋内球的组成；本例不把两次抽取当作独立事件，也不把此结果推广到其他球数或抽取机制。',
    '主题与交互模型用于说明有限等可能样本空间中的条件概率，不代表已核对具体教材版本、年级或学期安排。',
  ],
  derivation: [
    '将每个球标记为不同个体，并按“第一球、第二球”记录结果。无放回时首球有 5 种选择，第二球有 4 种选择，所以 |Ω|=5×4=20，且按随机均匀抽取假设这些有序结果等可能。',
    '令 A={第一球为红球}、B={第二球为蓝球}。在 A 中，第一球有 3 种选择，第二球可为其余 4 个球，因此 |A|=3×4=12，P(A)=12/20=3/5。',
    'A∩B 中第一球有 3 种红球选择、第二球有 2 种蓝球选择，因此 |A∩B|=3×2=6，P(A∩B)=6/20=3/10。',
    '按条件概率定义，P(B|A)=P(A∩B)/P(A)=(6/20)/(12/20)=6/12=1/2。动画中的筛选先保留满足 A 的 12 个结果，再在其中标出 6 个 B 结果。',
  ],
  parameters: [
    {
      key: 'givenFirstColor',
      label: '条件事件（第一次抽到）',
      min: 0,
      max: 1,
      step: 1,
      initial: 0,
      unit: '',
      choices: [
        { value: 0, label: '红球' },
        { value: 1, label: '蓝球' },
      ],
    },
  ],
  animationType: 'senior-conditional-probability-urn-2d',
  difficulty: '基础',
  examples: [{
    prompt: '3 红 2 蓝的袋中依次不放回抽两球。已知第一球为红，第二球为蓝的概率是多少？',
    answer: '1/2',
    explanation: '按可区分的有序抽取结果计数，首红共有 3×4=12 种，首红次蓝有 3×2=6 种。因此条件概率是 6/12=1/2，也等于 (6/20)/(12/20)。',
  }],
  exercises: [{
    id: 'senior-conditional-probability-urn-1',
    prompt: '3 红 2 蓝的袋中依次不放回抽两球。已知第一球为蓝，第二球也为蓝的概率是多少？请输入最简分数。',
    answer: '1/4',
    explanation: '第一球为蓝时共有 2×4=8 种有序结果；第一、二球均为蓝时共有 2×1=2 种，因此条件概率为 2/8=1/4。',
  }],
  relatedTopics: ['senior-classical-probability-die', 'senior-complementary-events-die'],
  curriculumTags: ['概率与统计', '条件概率', '无放回抽样', '有限样本空间', '有序结果'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · 3.1 Terminology',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology',
      note: '说明条件概率在给定事件发生后从缩小的样本空间计算，并给出 P(B|A)=P(A∩B)/P(A)、P(A)>0；本主题的 3 红 2 蓝计数为独立构造的项目示例。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 3.3 Two Basic Rules of Probability',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability',
      note: '用于交叉核对条件概率与乘法规则；本条不据此宣称中国教材年级映射。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
