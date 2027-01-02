import type { Topic } from '../../types/topic';

export const juniorVerticalAnglesEqualTopic: Topic = {
  id: 'junior-vertical-angles-equal',
  title: '对顶角相等：两条相交直线的角关系',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '图形与几何 · 相交线与角',
  formulaLatex: String.raw`m(\angle AOB)=m(\angle COD),\quad m(\angle BOC)=m(\angle DOA)`,
  summary: '两条直线 AC 与 BD 相交于 O 时，两组对顶角分别相等；用两组平角等于 180° 的关系逐步消去共同邻角证明。',
  variables: [
    { symbol: 'A、O、C', name: '同一直线 AC 上的三点，O 为交点', unit: '无' },
    { symbol: 'B、O、D', name: '另一条直线 BD 上的三点，O 为交点', unit: '无' },
    { symbol: 'θ=m(∠BOC)', name: '一组对顶角的角度；动画仅示例 30°–150°', unit: '度（°）' },
    { symbol: '180°−θ', name: '与 θ 相邻的两个角各自的度数', unit: '度（°）' },
  ],
  conditions: [
    '只研究两条不同直线 AC 与 BD 在 O 点相交；A、O、C 共线，B、O、D 共线，且 O 是交点。',
    '∠AOB 与 ∠COD 是一组对顶角，∠BOC 与 ∠DOA 是另一组对顶角；对顶角由相交两直线的两对相反射线形成。',
    '沿直线 AOC，m(∠AOB)+m(∠BOC)=180°；沿直线 BOD，m(∠BOC)+m(∠COD)=180°。两式减去共同的 m(∠BOC)，得 m(∠AOB)=m(∠COD)。',
    '同理，m(∠AOB)+m(∠BOC)=180°，m(∠AOB)+m(∠DOA)=180°；两式减去共同的 m(∠AOB)，得 m(∠BOC)=m(∠DOA)。',
    '动画仅展示 θ∈[30°,150°] 的非退化示例；有限滑块范围不是对顶角定理的成立条件。',
    '本专题只证明两组对顶角分别相等；不扩展到平行线与截线、其他角追踪、三角形或多步综合几何。',
  ],
  derivation: [
    '两条直线 AC、BD 相交于 O。因为 OA 与 OC 是反向射线，m(∠AOB)+m(∠BOC)=180°。',
    '因为 OB 与 OD 是反向射线，m(∠BOC)+m(∠COD)=180°。两式都有共同的 m(∠BOC)，相减得 m(∠AOB)=m(∠COD)。',
    '再比较 m(∠AOB)+m(∠BOC)=180° 与 m(∠AOB)+m(∠DOA)=180°；消去共同的 m(∠AOB)，得 m(∠BOC)=m(∠DOA)。',
  ],
  parameters: [
    { key: 'angle', label: '对顶角 θ=m(∠BOC)', min: 30, max: 150, step: 1, initial: 60, unit: '°' },
  ],
  animationType: 'junior-vertical-angles-equal',
  difficulty: '基础',
  examples: [{
    prompt: '两条直线 AC、BD 交于 O，已知 ∠BOC=60°。求其余三个角。',
    answer: '∠DOA=60°；∠AOB=∠COD=120°',
    explanation: '对顶角相等，所以 ∠DOA=∠BOC=60°。与 60° 相邻的角组成平角，各为 180°−60°=120°，因此 ∠AOB=∠COD=120°。',
  }],
  exercises: [{
    id: 'junior-vertical-angles-equal-1',
    prompt: '两条直线 AC、BD 交于 O，若 ∠AOB=128°，则对顶角 ∠COD 是多少度？只输入数值。',
    answer: '128',
    explanation: '∠AOB 与 ∠COD 是一组对顶角，对顶角相等，所以 ∠COD=128°。',
  }],
  relatedTopics: [],
  curriculumTags: ['图形与几何', '相交线', '对顶角', '平角'],
  textbookVersions: ['义务教育数学课程标准（2022年版）第四学段范围参考；具体教材版本、年级与单元待核对，不据此声称教材映射已审核'],
  sources: [
    { label: '教育部《义务教育数学课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作第四学段课程范围背景；不用于推定具体年级、教材版本或单元顺序。' },
    { label: 'OpenStax · Contemporary Mathematics §10.2 Angles', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles', note: '核对相交直线的对顶角定义与两对对顶角相等；本专题的证明按两组平角关系展开，不用于推定中国教材映射。' },
    { label: 'Khan Academy · Vertical angles are equal proof', url: 'https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-geometry/cc-7th-angles/v/proof-vertical-angles-are-equal', note: '核对共享邻角的两组 180° 关系相减得到对顶角相等的证明思路；不采用来源页以外的角追踪扩展，也不用于推定中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
