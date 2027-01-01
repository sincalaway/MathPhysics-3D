import { TopicSchema } from '../../types/topic';

export const probabilityFromRelativeFrequencyTopic = TopicSchema.parse({
  id: 'probability-from-relative-frequency',
  title: '重复试验的相对频率与概率估计',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级常见编排参考；具体年级与教材版本待核',
  chapter: '统计与概率 · 相对频率',
  formulaLatex: String.raw`\hat p_{\mathrm{est}}=\frac{m}{n}\quad(n>0,\ 0\le m\le n)`,
  summary: '用一份有限记录中事件出现次数 m 与总试验次数 n 的比值 m/n 作为事件概率估计，并显示为分数、小数和百分数。',
  variables: [
    { symbol: 'm', name: '记录中事件出现的次数', unit: '次' },
    { symbol: 'n', name: '这份记录的总试验次数', unit: '次（正整数）' },
    { symbol: '\\hat p_{\\mathrm{est}}', name: '根据该记录得到的概率估计', unit: '无量纲；不是已知真实概率' },
  ],
  conditions: [
    '只输入同一类重复试验中已经记录的事件出现次数 m 和总次数 n；每次记录只判断该事件是否出现。',
    'n 必须是正整数，m 必须是整数且 0≤m≤n；其他输入不返回概率估计。',
    'm/n 是这份有限记录中的相对频率，并作为概率估计；它不表示真实概率已知，也不表示有限频率必然稳定或收敛。',
    '分数可约分；小数最多显示四位、百分数最多显示两位，发生舍入时用“≈”标记。',
    '交互仅调整给定计数并可视化数量，不生成随机记录、不模拟下一次结果。',
    '不扩展到等可能样本空间的理论概率、条件概率、复合概率、概率分布或收敛定律。',
  ],
  derivation: [
    '先确认记录针对同一个事件，并读出事件出现次数 m 与试验总次数 n。',
    '把出现次数放在前、总次数放在后，写出这份记录的相对频率 m/n；n 必须大于 0。',
    '将 m/n 约分为分数，再换算为小数和百分数；无法有限表示的结果以“≈”注明舍入。',
    '把结果称为基于这份有限记录的概率估计，不把它当作已知的真实概率或收敛保证。',
  ],
  parameters: [
    { key: 'm', label: '事件出现次数 m', min: 0, max: 20, step: 1, initial: 13, unit: '次' },
    { key: 'n', label: '试验总次数 n', min: 1, max: 20, step: 1, initial: 20, unit: '次' },
  ],
  animationType: 'probability-from-relative-frequency-2d',
  difficulty: '基础',
  examples: [
    { prompt: '一份 10 次投篮记录中，命中 6 次。按这份记录估计命中事件的概率，并写成分数、小数和百分数。', answer: '6/10=3/5=0.6=60%', explanation: '事件出现 6 次、总计 10 次，频率为 6/10；这是这份有限记录给出的概率估计。' },
    { prompt: '12 次记录中，某事件出现 8 次。相对频率的分数和百分数各是多少？', answer: '2/3≈66.67%', explanation: '8/12 约分为 2/3；百分数按两位小数显示并用“≈”表示舍入。' },
  ],
  exercises: [
    { id: 'probability-from-relative-frequency-1', prompt: '一份 8 次试验记录中，事件 A 出现 3 次。按这份记录估计事件 A 的概率，请依次填写最简分数、小数和百分数。', answer: '3/8；0.375；37.5%', explanation: '相对频率为 3/8=0.375=37.5%；它只概括这份有限记录，不是已知的真实概率。' },
    { id: 'probability-from-relative-frequency-2', prompt: '一份 5 次试验记录中，事件 B 出现 0 次。按这份记录得到的相对频率是多少？', answer: '0；0；0%', explanation: '0/5=0=0%；这只是记录中的频率估计，不说明事件在真实概率意义上不可能。' },
  ],
  relatedTopics: ['primary-simple-likelihood'],
  curriculumTags: ['统计与概率', '相对频率', '概率估计', '有限试验记录'],
  textbookVersions: ['初中数学统计与概率主题方向参考；具体年级、教材版本与单元映射待核，不据此声称已审核。'],
  sources: [
    {
      label: '教育部《义务教育数学课程标准（2022年版）》',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf',
      note: '只作义务教育数学内容领域背景参考；不据此推断本专题固定年级或教材单元。',
    },
    {
      label: 'OpenStax · Principles of Data Science §3.4 Probability Theory',
      url: 'https://openstax.org/books/principles-data-science/pages/3-4-probability-theory',
      note: '只参考 Relative Frequency Probability 小节以观测事件次数除以重复次数的关系；本专题明确把有限记录的 m/n 表述为估计值，不采用真实概率精确已知或收敛保证的表述，也不涵盖该页的理论等可能方法。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
});
