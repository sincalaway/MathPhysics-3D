import type { Topic } from '../../types/topic';

export const juniorParallelogramOppositeSidesTopic: Topic = {
  id: 'junior-parallelogram-opposite-sides',
  title: '平行四边形的对边相等：对角线与 ASA 全等证明',
  subject: 'math',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '图形与几何 · 四边形',
  formulaLatex: String.raw`AB=CD,\quad AD=BC`,
  summary: '在平行四边形 ABCD 中作对角线 BD，利用两组内错角和公共边 BD 按 ASA 证明 △ABD≅△CDB，再由对应边相等得到两组对边相等。',
  variables: [
    { symbol: 'ABCD', name: '按顺序命名的平行四边形', unit: '无' },
    { symbol: 'AB∥CD、AD∥BC', name: '平行四边形定义中的两组对边平行', unit: '无' },
    { symbol: 'BD', name: '连接 B、D 的辅助对角线，也是两个三角形的公共边', unit: '示意长度' },
    { symbol: 'AB、CD、AD、BC', name: '平行四边形的四条边', unit: '示意长度' },
  ],
  conditions: [
    '只讨论平行四边形 ABCD；按定义，AB∥CD 且 AD∥BC。',
    '作对角线 BD 后，AB∥CD 给出一组内错角相等，AD∥BC 给出另一组内错角相等；BD 是 △ABD 与 △CDB 的公共边。',
    '由两组角相等及其夹边 BD 相等，按角边角（ASA）得 △ABD≅△CDB；按顶点顺序 A↔C、B↔D、D↔B，对应边给出 AB=CD、AD=CB。',
    '交互参数只构造非退化示意图；宽度、高度和切变范围是显示示例，不是定理成立条件。',
    '本专题只讲对边相等及上述 ASA 证明；不扩展到逆命题、对角线性质、角性质、矩形/菱形判定、面积或其他四边形。具体教材版本、年级与单元映射待核对。',
  ],
  derivation: [
    '因 ABCD 是平行四边形，AB∥CD 且 AD∥BC。',
    '作对角线 BD。以 BD 为截线，由 AB∥CD 得 ∠ABD=∠CDB；由 AD∥BC 得 ∠ADB=∠CBD。',
    'BD 是两个三角形的公共边，因此 BD=DB。',
    '两组角及其夹边分别相等，故 △ABD≅△CDB（ASA）。',
    '由全等三角形的对应边相等，AB=CD 且 AD=CB。',
  ],
  parameters: [
    { key: 'width', label: '底边 AB 长度', min: 3, max: 6, step: 0.5, initial: 5, unit: '示意单位' },
    { key: 'height', label: '垂直高度', min: 2, max: 4, step: 0.5, initial: 4, unit: '示意单位' },
    { key: 'shear', label: '顶边水平切变', min: -2, max: 2, step: 0.5, initial: 1, unit: '示意单位' },
  ],
  animationType: 'junior-parallelogram-opposite-sides',
  difficulty: '基础',
  examples: [{
    prompt: '平行四边形 ABCD 中，AB=7 cm。由对边相等可得 CD 等于多少？',
    answer: '7 cm',
    explanation: '作对角线 BD。因为 AB∥CD、AD∥BC，所以 ∠ABD=∠CDB、∠ADB=∠CBD；BD 是公共边。由 ASA，△ABD≅△CDB，因此对应边 AB=CD=7 cm。',
  }],
  exercises: [{
    id: 'junior-parallelogram-opposite-sides-1',
    prompt: '平行四边形 ABCD 中，AD=8 cm。求 BC（cm），只输入数值。',
    answer: '8',
    explanation: '平行四边形两组对边分别相等，AD=BC，所以 BC=8 cm。该性质可由对角线 BD、两组内错角和公共边 BD 按 ASA 证明。',
  }],
  relatedTopics: ['junior-congruent-triangle-correspondence'],
  curriculumTags: ['图形与几何', '四边形', '平行四边形', '全等三角形', 'ASA'],
  textbookVersions: ['义务教育数学课程标准（2022年版）第四学段范围参考；具体教材版本、年级与单元待核对，不据此声称教材映射已审核'],
  sources: [
    { label: '教育部《义务教育数学课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作第四学段课程范围背景；不用于推定具体年级、教材版本或单元顺序。' },
    { label: 'K12 LibreTexts · Parallelograms', url: 'https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/05%3A_Quadrilaterals_and_Polygons/5.09%3A_Parallelograms', note: '用于核对平行四边形定义（两组对边分别平行）、对边全等性质，以及作对角线 BD 后由内错角、公共边和 ASA 得出两组三角形全等的证明；不用于推定中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
