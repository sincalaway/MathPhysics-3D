import type { Topic } from '../../types/topic';

export const juniorTriangleInteriorAngleSumTopic: Topic = {
  id: 'junior-triangle-interior-angle-sum',
  title: '三角形内角和：三个内角之和为 180°',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '图形与几何 · 三角形',
  formulaLatex: String.raw`m(\angle A)+m(\angle B)+m(\angle C)=180^\circ`,
  summary: '对任意非退化平面三角形，三个内角的度数之和为 180°；用过顶点作平行线把角拼成平角来证明。',
  variables: [
    { symbol: '△ABC', name: '非退化的平面三角形', unit: '无' },
    { symbol: 'α=m(∠A)', name: '顶点 A 处的内角度数', unit: '度（°）' },
    { symbol: 'β=m(∠B)', name: '顶点 B 处的内角度数', unit: '度（°）' },
    { symbol: 'γ=m(∠C)', name: '顶点 C 处的内角度数', unit: '度（°）' },
  ],
  conditions: [
    '只讨论欧氏平面内的非退化三角形 △ABC；其三个内角 α、β、γ 均为正，且 α+β+γ=180°。',
    '动画在 α∈[30°,70°]、β∈[30°,60°] 的有限示例范围内调整两个角，并计算 γ=180°−α−β；范围只用于交互，不能当作定理适用范围。',
    '证明过 C 作 ℓ∥AB，借助平行线截线角相等及平角性质；辅助角关系只用于本证明，不扩展为另一专题。',
    '不扩展到三角形外角定理、三角形分类、角度追踪综合题或非欧几何。',
  ],
  derivation: [
    '设非退化三角形 △ABC 的三个内角分别为 α=m(∠A)、β=m(∠B)、γ=m(∠C)。',
    '过顶点 C 作直线 ℓ，使 ℓ∥AB；边 AC、BC 分别作为截线。',
    '由平行线截线角关系，直线 ℓ 在 C 点两侧形成的两个辅助角分别等于 α、β。',
    '这两个辅助角与 γ 在同一直线一侧首尾相接，组成平角，因此 α+γ+β=180°；交换加数顺序即得 α+β+γ=180°。',
  ],
  parameters: [
    { key: 'alpha', label: '∠A 的度数 α', min: 30, max: 70, step: 1, initial: 50, unit: '°' },
    { key: 'beta', label: '∠B 的度数 β', min: 30, max: 60, step: 1, initial: 60, unit: '°' },
  ],
  animationType: 'junior-triangle-interior-angle-sum',
  difficulty: '基础',
  examples: [{
    prompt: '在 △ABC 中，∠A=50°、∠B=60°。求 ∠C。',
    answer: '70°',
    explanation: '三角形内角和为 180°，所以 ∠C=180°−50°−60°=70°。',
  }],
  exercises: [{
    id: 'junior-triangle-interior-angle-sum-1',
    prompt: '在 △ABC 中，∠A=74°、∠B=53°。∠C 是多少度？只输入数值。',
    answer: '53',
    explanation: '∠C=180°−74°−53°=53°，三个正角相加为 180°。',
  }],
  relatedTopics: ['junior-alternate-interior-angles-equal'],
  curriculumTags: ['图形与几何', '三角形', '三角形内角和', '平行线辅助证明'],
  textbookVersions: ['义务教育数学课程标准（2022年版）第四学段范围参考；具体教材版本、年级与单元待核对，不据此声称已审核教材映射'],
  sources: [
    { label: '教育部《义务教育数学课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作第四学段课程范围背景；不据此推断具体年级、教材版本或单元顺序。' },
    { label: 'OpenStax Contemporary Mathematics §10.3 · Triangles', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles', note: '直接核对三角形内角和为 180°，以及过第三顶点作底边平行线、利用平行线内错角与平角完成证明的步骤。' },
    { label: 'Khan Academy · Angles in a triangle sum to 180° proof', url: 'https://www.khanacademy.org/math/geometry/hs-geo-congruence/hs-geo-congruence-theorems/v/proof-sum-of-measures-of-angles-in-a-triangle-are-180', note: '交叉核对任意三角形内角和与作平行线后拼成平角的证明；不据此推断中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
