import type { Topic } from '../../types/topic';

export const juniorLatentHeatOfFusionTopic: Topic = {
  id: 'junior-latent-heat-of-fusion',
  title: '冰在熔点熔化时的潜热',
  subject: 'physics',
  stage: 'junior',
  grade: '年级待核',
  chapter: '热学 · 物态变化与潜热',
  formulaLatex: 'Q=m_{\\mathrm{melt}}L_f',
  summary: '在标准大气压、初始处于 0°C 的纯冰熔化过程中，输入能量只用于完成冰水相变；熔化期间温度保持 0°C。',
  variables: [
    { symbol: 'Q', name: '从 0% 到当前熔化分数所需的输入能量', unit: 'J' },
    { symbol: 'm_melt', name: '已经熔化的冰的质量', unit: 'kg' },
    { symbol: 'L_f', name: '冰的熔化潜热', unit: 'J/kg；本模型取 334000' },
    { symbol: 'f', name: '熔化分数，已熔化质量占初始冰质量的比例', unit: '0–1；也可表示为 0%–100%' },
  ],
  conditions: [
    '只讨论纯冰在标准大气压下、初始温度为 0°C 的熔化；初始冰质量为 0.1–1.0 kg，步长 0.1 kg，默认 0.5 kg。',
    '输入能量仅用于从 0% 到 100% 的熔化，相应熔化质量 m_melt=fm；使用 Q=m_melt L_f，L_f=334000 J/kg。',
    'f=0 表示熔化未开始；0<f<1 表示冰水共存且温度仍为 0°C；f=1 表示刚刚完全熔化且仍为 0°C。',
    '动画 progress 表示熔化分数而不是时间速率；不模拟低于 0°C 的加热、完全熔化后的继续升温、混合、热损失或实际熔化时间。',
  ],
  derivation: [
    '令初始冰质量为 m，熔化分数为 f，则已经完成相变的冰质量为 m_melt=fm。',
    '熔化潜热 L_f 表示单位质量的冰在熔点完成熔化所需的能量，因此相变输入能量为 Q=m_melt L_f=fmL_f。',
    '默认 m=0.5 kg 时，完全熔化需要 Q=0.5×334000=167000 J；当 f=0.5 时，Q=0.25×334000=83500 J。',
  ],
  parameters: [
    { key: 'initialMassKg', label: '初始冰质量 m', min: 0.1, max: 1, step: 0.1, initial: 0.5, unit: 'kg' },
  ],
  animationType: 'latent-heat-of-fusion-2d',
  difficulty: '基础',
  examples: [{ prompt: '0.5 kg 的纯冰在 0°C、标准大气压下刚好完全熔化，需要输入多少能量？', answer: '167000 J', explanation: '完全熔化时 m_melt=0.5 kg，Q=m_melt L_f=0.5×334000=167000 J；冰从 0°C 熔化期间温度保持 0°C。' }],
  exercises: [
    { id: 'junior-latent-heat-of-fusion-1', prompt: '0.2 kg 的纯冰在 0°C 完全熔化，取 L_f=334000 J/kg。需要多少焦耳？请输入数值。', answer: '66800', explanation: 'Q=m_melt L_f=0.2 kg×334000 J/kg=66800 J。' },
    { id: 'junior-latent-heat-of-fusion-2', prompt: '0.6 kg 的冰已经吸收 100200 J 并处于熔化过程中，取 L_f=334000 J/kg。已经熔化的质量是多少千克？请输入数值。', answer: '0.3', explanation: 'm_melt=Q/L_f=100200 J÷334000 J/kg=0.3 kg；这表示初始冰质量中的一部分已经熔化。' },
    { id: 'junior-latent-heat-of-fusion-3', prompt: '0.5 kg 的冰吸收 83500 J，取 L_f=334000 J/kg。已经熔化了初始质量的百分之多少？请输入百分数数值。', answer: '50', explanation: '熔化质量 m_melt=Q/L_f=83500÷334000=0.25 kg；熔化分数 f=m_melt/0.5=0.5，所以已熔化 50%。这里 50 的单位是 %，题意是求熔化分数，不是求能量。' },
  ],
  relatedTopics: ['junior-specific-heat-temperature-change', 'junior-thermal-equilibrium-mixing'],
  curriculumTags: ['热学', '物态变化', '熔化', '熔化潜热', '冰水共存'],
  textbookVersions: ['义务教育物理课程标准（2022年版）仅作学段背景；具体教材版本、年级与单元映射待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围背景；不据此宣称对应具体年级、教材或单元。' },
    { label: 'OpenStax《Physics》§11.3 Phase Change and Latent Heat', url: 'https://openstax.org/books/physics/pages/11-3-phase-change-and-latent-heat', note: '核对相变期间温度保持不变、Q=mL 与熔化潜热的物理关系；本条模型边界和中文表述为独立内容。' },
    { label: 'OpenStax《University Physics Volume 2》§1.5 Phase Changes', url: 'https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes', note: '交叉核对熔化、潜热及相变能量描述；不代表中国教材映射或学科审核。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
