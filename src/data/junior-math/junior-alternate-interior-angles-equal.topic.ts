import type { Topic } from '../../types/topic';

export const juniorAlternateInteriorAnglesEqualTopic: Topic = {
  id: 'junior-alternate-interior-angles-equal',
  title: '平行线被截线所截：内错角相等',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '图形与几何 · 相交线与平行线',
  formulaLatex: String.raw`\ell_1\parallel\ell_2,\quad m(\angle APQ)=m(\angle PQR)=\theta`,
  summary: '两条平行线被截线所截时，一对位于两平行线之间、分居截线两侧的内错角相等；动画用 ∠APQ 与 ∠PQR 演示。',
  variables: [
    { symbol: 'ℓ₁、ℓ₂', name: '两条不同的平行直线', unit: '无' },
    { symbol: 't', name: '分别交 ℓ₁、ℓ₂ 于 P、Q 的截线', unit: '无' },
    { symbol: '∠APQ、∠PQR', name: '位于两平行线之间且分居截线两侧的一对内错角', unit: '度（°）' },
    { symbol: 'θ', name: '两内错角的共同度数；动画仅示例 30°–150°', unit: '度（°）' },
  ],
  conditions: [
    '只研究两条不同的平行直线 ℓ₁、ℓ₂ 被一条截线 t 所截；t 分别交 ℓ₁、ℓ₂ 于 P、Q。',
    '∠APQ 与 ∠PQR 均在两平行线之间，并位于截线 t 的两侧，构成一对内错角。',
    '平行线被截线所截时，每一对内错角的度数相等：m(∠APQ)=m(∠PQR)。',
    '动画角度 θ∈[30°,150°] 只用于展示可调示例，不是内错角定理的一般成立范围。',
    '本专题只演示一对内错角相等；不讨论逆命题、同位角、外错角、同旁内角互补或多步综合角追踪。',
  ],
  derivation: [
    '令平行线 ℓ₁、ℓ₂ 与截线 t 分别交于 P、Q；取 A 在 P 所在直线上且位于 P 左侧，取 R 在 Q 所在直线上且位于 Q 右侧。',
    '∠APQ 的顶点是 P，角内区域位于两平行线之间；∠PQR 的顶点是 Q，也位于两平行线之间。',
    '两角分居截线 t 的两侧，因此它们是一对内错角。',
    '由平行线被截线所截的内错角定理，m(∠APQ)=m(∠PQR)；若其中一角示例为 θ，则另一角也为 θ。',
  ],
  parameters: [
    { key: 'angle', label: '内错角 θ', min: 30, max: 150, step: 1, initial: 60, unit: '°' },
  ],
  animationType: 'junior-alternate-interior-angles-equal',
  difficulty: '基础',
  examples: [{
    prompt: '两条平行线被截线所截，∠APQ 与 ∠PQR 是一对内错角。若 ∠APQ=72°，求 ∠PQR。',
    answer: '72°',
    explanation: '平行线被截线所截时，内错角相等，因此 m(∠PQR)=m(∠APQ)=72°。',
  }],
  exercises: [{
    id: 'junior-alternate-interior-angles-equal-1',
    prompt: '两条平行线被截线所截，∠APQ 与 ∠PQR 是一对内错角。若 ∠APQ=125°，∠PQR 是多少度？只输入数值。',
    answer: '125',
    explanation: '内错角相等，所以 m(∠PQR)=m(∠APQ)=125°。',
  }],
  relatedTopics: ['junior-vertical-angles-equal', 'junior-parallelogram-opposite-sides'],
  curriculumTags: ['图形与几何', '平行线', '截线', '内错角'],
  textbookVersions: ['义务教育数学课程标准（2022年版）第四学段范围参考；具体教材版本、年级与单元待核对，不据此声称教材映射已审核'],
  sources: [
    { label: '教育部《义务教育数学课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作第四学段课程范围背景；不据此推断具体年级、教材版本或单元顺序。' },
    { label: 'OpenStax · Contemporary Mathematics §10.2 Angles', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles', note: '核对截线与内角定义，并明确指出内错角位于截线两侧且度数相等；不用于推定中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
