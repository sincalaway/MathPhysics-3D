import type { Topic } from '../../types/topic';

export const seniorSampleMeanStandardErrorTopic: Topic = {
  id: 'senior-standard-error-fixed-integer-sample',
  title: '固定整数样本的样本均值标准误估计',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 样本均值的标准误估计',
  formulaLatex: '\\operatorname{SE}(\\bar{x})=\\frac{\\sigma}{\\sqrt{n}},\\quad \\widehat{\\operatorname{SE}}(\\bar{x})=\\frac{s}{\\sqrt{n}}',
  summary: '在独立同分布抽样模型下，样本均值的标准差为总体标准差 σ 除以 √n；σ 未知时，以样本标准差 s 得到标准误估计 s/√n。对固定记录 [2,4,6]，n=3、x̄=4、s=2u，因此估计值为 2/√3 u≈1.1547u。固定记录只用于展示计算，不证明抽样模型或实际重复抽样波动。',
  variables: [
    { symbol: 'n', name: '样本记录条数', unit: '条' },
    { symbol: 'x̄', name: '样本均值', unit: 'u' },
    { symbol: 'σ', name: '抽样模型中的总体标准差', unit: 'u' },
    { symbol: 's', name: '样本标准差（对 σ 的估计）', unit: 'u' },
    { symbol: 'SE(x̄)', name: '样本均值的标准误', unit: 'u' },
  ],
  conditions: [
    '默认固定整数记录为 [2,4,6]，n=3、x̄=4；前一专题已算得 s²=4 u²、s=2 u。本专题借用这些汇总量代入，不重新展开样本方差推导。',
    '标准误描述样本均值在独立同分布抽样模型下的抽样标准差：SE(x̄)=σ/√n；本专题用文字说明该关系，不模拟重复抽样或绘制抽样分布。',
    '总体标准差 σ 未知时，以样本标准差 s 代替，得到估计值 SE_hat(x̄)=s/√n。固定数据本身不能证明它来自该模型，也不能提供重复抽样波动的观测证据。',
    '公式对照控件把示例的 s=2 u 暂时固定，仅改变假设样本量 n=2…12；这是公式数值对照，不生成、补充或暗示新的样本记录。实际样本的 s 可能随样本量变化。',
    '不进行随机抽样或随机模拟；不扩展到抽样分布形状、中心极限定理、置信区间、假设检验、p 值或其他总体推断。教材版本、模块与年级映射仍待核对。',
  ],
  derivation: [
    '在相互独立、来自同一总体且总体方差为 σ² 的抽样模型中，样本均值的方差为 σ²/n；取平方根得到 SE(x̄)=σ/√n。',
    '当总体标准差 σ 未知时，用样本标准差 s 估计 σ，于是样本均值标准误的估计式为 SE_hat(x̄)=s/√n。',
    '固定记录 [2,4,6] 的样本量 n=3、均值 x̄=4；平方离差和为 8，因此前一专题得到 s²=8/(3−1)=4 u²、s=2 u。',
    '代入估计式：SE_hat(x̄)=2/√3 u≈1.1547 u。该数值是公式估计，不是从重复抽样中测出的标准差。',
    '交互图把 s 暂固定为 2 u 并改变假设 n，展示 s/√n 的数值关系；它不生成样本，也不说明真实样本的 s 保持不变。',
  ],
  parameters: [
    { key: 'comparisonSampleSize', label: '公式对照样本量 n（保持 s=2 u）', min: 2, max: 12, step: 1, initial: 3, unit: '条' },
  ],
  animationType: 'senior-sample-mean-standard-error-2d',
  difficulty: '基础',
  examples: [{
    prompt: '固定整数样本 [2,4,6] 的样本量为 3，样本标准差已算得 s=2u。求样本均值标准误的估计值。',
    answer: '2/√3 u≈1.1547 u',
    explanation: '总体标准差未知时使用估计式 s/√n。代入 s=2u、n=3，得到 2/√3u≈1.1547u。该固定记录只展示代入，不能单独证明独立抽样模型。',
  }],
  exercises: [{
    id: 'senior-standard-error-fixed-integer-sample-1',
    prompt: '固定整数样本 [1,4,7] 的样本量为 3，样本标准差已算得 s=3u。求样本均值标准误的估计值。',
    answer: '3/√3 u=√3 u≈1.7321 u',
    explanation: '按估计式 s/√n，代入 s=3u、n=3，得到 3/√3u=√3u≈1.7321u；这仍是模型公式的估计值，不是固定记录中观察到的重复抽样波动。',
  }],
  relatedTopics: ['senior-sample-variance-standard-deviation-fixed-integer-data'],
  curriculumTags: ['概率与统计', '样本均值', '标准误', '固定整数样本', '抽样模型'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    {
      label: 'OpenStax Introductory Statistics 2e · §7.1 The Central Limit Theorem for Sample Means (Averages)',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages',
      note: '核对独立随机抽样模型中样本均值抽样标准差 σ/√n 的关系；不扩展中心极限定理或抽样分布形状教学。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · §8.2 A Single Population Mean using the Student t Distribution',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/8-2-a-single-population-mean-using-the-student-t-distribution',
      note: '核对 σ 未知时以样本标准差 s 估计并使用 s/√n；本专题不讲 t 分布、区间估计或检验。',
    },
    {
      label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
      note: '仅作普通高中课程框架背景；具体教材、模块与年级映射仍待核对。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
