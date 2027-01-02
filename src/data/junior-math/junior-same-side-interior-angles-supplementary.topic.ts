import type { Topic } from '../../types/topic';

export const juniorSameSideInteriorAnglesSupplementaryTopic: Topic = {
  id: 'junior-same-side-interior-angles-supplementary',
  title: '平行线被截线所截：同旁内角互补',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '图形与几何 · 相交线与平行线',
  formulaLatex: String.raw`\ell_1\parallel\ell_2,\quad m(\angle APQ)+m(\angle BQP)=180^\circ`,
  summary: '两条平行线被一条截线所截时，位于两线之间且在截线同一侧的一对同旁内角互补；动画只演示 ∠APQ 与 ∠BQP。',
  variables: [
    { symbol: 'ℓ₁、ℓ₂', name: '两条不同的平行直线', unit: '无' },
    { symbol: 't', name: '分别交 ℓ₁、ℓ₂ 于 P、Q 的截线', unit: '无' },
    { symbol: '∠APQ、∠BQP', name: '位于两平行线之间、在截线同一侧的一对同旁内角', unit: '度（°）' },
    { symbol: 'θ', name: 'm(∠APQ) 的示例度数；动画仅示例 30°–150°', unit: '度（°）' },
  ],
  conditions: [
    '只研究两条不同的平行直线 ℓ₁、ℓ₂ 被同一条截线 t 所截；t 分别交 ℓ₁、ℓ₂ 于 P、Q。',
    '∠APQ 与 ∠BQP 均位于两平行线之间，且位于截线 t 的同一侧，构成一对同旁内角。',
    '平行线被截线所截时，这一对同旁内角互补：m(∠APQ)+m(∠BQP)=180°。',
    '动画令 θ=m(∠APQ)∈[30°,150°]，并计算 m(∠BQP)=180°−θ；区间仅为示例，不是定理的一般成立范围。',
    '证明中只把一对对应角作为辅助步骤，不扩展为对应角关系的独立教学；不讨论逆命题、其他截线角关系或综合角追踪。',
  ],
  derivation: [
    '令 ℓ₁∥ℓ₂，截线 t 依次经过上方交点 P 和下方交点 Q；A、B 分别沿两平行线向左，D 在 t 上且位于 P 的另一侧。',
    '∠APQ 与 ∠BQP 都位于 ℓ₁、ℓ₂ 之间，并位于截线 t 同一侧，因此是一对同旁内角。',
    '射线 PQ 与 PD 是 t 上的反向射线，所以 ∠APQ 与 ∠APD 构成平角：m(∠APQ)+m(∠APD)=180°。',
    '由 ℓ₁∥ℓ₂，∠APD 与 ∠BQP 处于相同相对位置，是一对对应角，故 m(∠APD)=m(∠BQP)。',
    '代入平角关系，得到 m(∠APQ)+m(∠BQP)=180°；若 m(∠APQ)=θ，则 m(∠BQP)=180°−θ。',
  ],
  parameters: [
    { key: 'angle', label: '同旁内角 θ', min: 30, max: 150, step: 1, initial: 60, unit: '°' },
  ],
  animationType: 'junior-same-side-interior-angles-supplementary',
  difficulty: '基础',
  examples: [{
    prompt: '两条平行线被截线所截，∠APQ 与 ∠BQP 是一对同旁内角。若 ∠APQ=64°，求 ∠BQP。',
    answer: '116°',
    explanation: '同旁内角互补，所以 m(∠BQP)=180°−m(∠APQ)=180°−64°=116°。',
  }],
  exercises: [{
    id: 'junior-same-side-interior-angles-supplementary-1',
    prompt: '两条平行线被截线所截，∠APQ 与 ∠BQP 是一对同旁内角。若 ∠APQ=128°，∠BQP 是多少度？只输入数值。',
    answer: '52',
    explanation: '同旁内角互补，m(∠BQP)=180°−128°=52°。',
  }],
  relatedTopics: ['junior-corresponding-angles-equal', 'junior-alternate-interior-angles-equal'],
  curriculumTags: ['图形与几何', '平行线', '截线', '同旁内角', '互补角'],
  textbookVersions: ['义务教育数学课程标准（2022年版）第四学段范围参考；具体教材版本、年级与单元待核对，不据此声称教材映射已审核'],
  sources: [
    { label: '教育部《义务教育数学课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作第四学段课程范围背景；不据此推断具体年级、教材版本或单元顺序。' },
    { label: 'CK-12 Basic Geometry Concepts §3.6 · Same Side Interior Angles', url: 'https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/3.6/primary/lesson/same-side-interior-angles-bsc-geom/', note: '直接核对同旁内角的两线之间、截线同侧位置定义，以及平行线被截时同旁内角互补定理；不用于推定中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
