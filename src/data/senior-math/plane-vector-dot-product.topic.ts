import type { Topic } from '../../types/topic';

export const seniorPlaneVectorDotProductTopic = {
  id: 'senior-plane-vector-dot-product',
  title: '平面向量坐标与数量积',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '平面向量 · 坐标与数量积',
  formulaLatex: '\\vec u=(a,b),\\quad \\vec v=(c,d),\\quad \\vec u\\cdot\\vec v=ac+bd;\\quad \\text{当 }\\vec u,\\vec v\\ne\\vec 0\\text{ 时，}\\vec u\\cdot\\vec v=|\\vec u||\\vec v|\\cos\\theta',
  summary: '在二维整数分量范围内调节两个向量，观察坐标、点积、长度与夹角如何同步变化，并识别非零向量的垂直关系。',
  variables: [
    { symbol: 'a,b', name: '向量 u 的横、纵分量', unit: '整数' },
    { symbol: 'c,d', name: '向量 v 的横、纵分量', unit: '整数' },
    { symbol: 'u·v', name: '数量积', unit: '数值' },
    { symbol: 'θ', name: '非零向量夹角', unit: '°' },
  ],
  conditions: [
    'u=(a,b)、v=(c,d)，四个分量为二维整数，交互范围为 −5 到 5；该范围仅用于演示，不是数学定义域。',
    '分量形式 u·v=ac+bd 对零向量也成立；只有两个向量都非零时，才有 u·v=|u||v|cosθ，且夹角 θ∈[0°,180°]。',
    '只有点积为 0 且两个向量都非零时，才能判定垂直；零向量允许参与点积，但其夹角未定义，不能据此宣称垂直。',
    '浮点计算夹角时先把 |u||v| 分母得到的比值裁剪到 [−1,1] 再取 arccos；近似读数使用“≈”，精确特殊角使用“=”。',
  ],
  derivation: [
    '由坐标分量直接计算 u·v=ac+bd，并分别用勾股关系求 |u|=√(a²+b²)、|v|=√(c²+d²)。',
    '当 u、v 都非零时，由 u·v=|u||v|cosθ 得 cosθ=(u·v)/(|u||v|)，从而取 θ=arccos(cosθ)。',
    '若 u·v=0 且两向量非零，则 cosθ=0、θ=90°，因此可判定垂直；若有零向量，夹角表达式无定义。',
  ],
  parameters: [
    { key: 'ux', label: 'u 的横分量 a', min: -5, max: 5, step: 1, initial: 3, unit: '' },
    { key: 'uy', label: 'u 的纵分量 b', min: -5, max: 5, step: 1, initial: 2, unit: '' },
    { key: 'vx', label: 'v 的横分量 c', min: -5, max: 5, step: 1, initial: -2, unit: '' },
    { key: 'vy', label: 'v 的纵分量 d', min: -5, max: 5, step: 1, initial: 3, unit: '' },
  ],
  animationType: 'plane-vector-dot-product-2d',
  difficulty: '基础',
  examples: [{ prompt: 'u=(3,2)、v=(−2,3) 时，求 u·v 及两向量夹角。', answer: '0；90°', explanation: 'u·v=3×(−2)+2×3=0；两向量均非零，所以 θ=90°，可判定它们垂直。' }],
  exercises: [{ id: 'senior-plane-vector-dot-product-1', prompt: '若 u=(1,2)、v=(3,−1)，则 u·v 等于多少？请输入数值。', answer: '1', explanation: 'u·v=1×3+2×(−1)=3−2=1。' }],
  relatedTopics: ['senior-unit-circle-trigonometry'],
  curriculumTags: ['平面向量', '坐标表示', '数量积', '夹角', '垂直'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本、模块与年级映射待核对'],
  sources: [
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '用于标注高中课程标准背景；不代表已完成教材版本、模块或年级映射。' },
    { label: 'OpenStax Precalculus 2e · 8.8 Vectors', url: 'https://openstax.org/books/precalculus-2e/pages/8-8-vectors', note: '用于核对二维向量分量、长度、夹角与数量积关系；不用于中国教材年级映射。' },
    { label: 'OpenStax Calculus Volume 3 · 2.3 The Dot Product', url: 'https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product', note: '用于核对点积与夹角、垂直判定的数学关系；不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
