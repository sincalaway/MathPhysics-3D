import type { Topic } from '../../types/topic';

export const juniorCorrespondingAnglesEqualTopic: Topic = {
  id: 'junior-corresponding-angles-equal',
  title: '平行线被截线所截：同位角相等',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '图形与几何 · 相交线与平行线',
  formulaLatex: String.raw`\ell_1\parallel\ell_2,\quad m(\angle BPR)=m(\angle DQP)=\theta`,
  summary: '两条平行线被一条截线所截时，处于两个交点相同相对位置的一对同位角相等；动画只演示 ∠BPR 与 ∠DQP。',
  variables: [
    { symbol: 'ℓ₁、ℓ₂', name: '两条不同的平行直线', unit: '无' },
    { symbol: 't', name: '分别交 ℓ₁、ℓ₂ 于 P、Q 的截线', unit: '无' },
    { symbol: '∠BPR、∠DQP', name: '位于两个交点相同相对位置的一对同位角', unit: '度（°）' },
    { symbol: 'θ', name: '两同位角的共同度数；动画仅示例 30°–150°', unit: '度（°）' },
  ],
  conditions: [
    '只研究两条不同的平行直线 ℓ₁、ℓ₂ 被一条截线 t 所截；t 分别交 ℓ₁、ℓ₂ 于 P、Q。',
    '∠BPR 与 ∠DQP 在两个交点处处于相同相对位置，构成一对同位角；本图中一个在平行线外、一个在平行线内。',
    '平行线被截线所截时，每一对同位角的度数相等：m(∠BPR)=m(∠DQP)。',
    '动画角度 θ∈[30°,150°] 只用于展示可调示例，不是同位角定理的一般成立范围。',
    '本专题只演示一对同位角相等；不讨论逆命题、内错角、外错角、同旁内角互补或多步综合角追踪。',
  ],
  derivation: [
    '令平行线 ℓ₁、ℓ₂ 与截线 t 分别交于 P、Q；在每个交点标出一条沿平行线向右的射线。',
    '∠BPR 位于 P 点右上方；∠DQP 位于 Q 点右上方，两角处在交点相同的相对位置，因此是一对同位角。',
    '已知 ℓ₁∥ℓ₂，由平行线被截线所截的同位角定理，m(∠BPR)=m(∠DQP)。',
    '若其中一角的示例度数为 θ，则另一角也为 θ；交互范围只展示该定理的数值实例。',
  ],
  parameters: [
    { key: 'angle', label: '同位角 θ', min: 30, max: 150, step: 1, initial: 60, unit: '°' },
  ],
  animationType: 'junior-corresponding-angles-equal',
  difficulty: '基础',
  examples: [{
    prompt: '两条平行线被截线所截，∠BPR 与 ∠DQP 是一对同位角。若 ∠BPR=72°，求 ∠DQP。',
    answer: '72°',
    explanation: '平行线被截线所截时，同位角相等，因此 m(∠DQP)=m(∠BPR)=72°。',
  }],
  exercises: [{
    id: 'junior-corresponding-angles-equal-1',
    prompt: '两条平行线被截线所截，∠BPR 与 ∠DQP 是一对同位角。若 ∠BPR=125°，∠DQP 是多少度？只输入数值。',
    answer: '125',
    explanation: '同位角相等，所以 m(∠DQP)=m(∠BPR)=125°。',
  }],
  relatedTopics: ['junior-alternate-interior-angles-equal', 'junior-vertical-angles-equal'],
  curriculumTags: ['图形与几何', '平行线', '截线', '同位角'],
  textbookVersions: ['义务教育数学课程标准（2022年版）第四学段范围参考；具体教材版本、年级与单元待核对，不据此声称教材映射已审核'],
  sources: [
    { label: '教育部《义务教育数学课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作第四学段课程范围背景；不据此推断具体年级、教材版本或单元顺序。' },
    { label: 'OpenStax · Contemporary Mathematics §10.2 Angles', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles', note: '核对截线、同位角的位置描述以及平行线被截时同位角相等的关系；不用于推定中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
