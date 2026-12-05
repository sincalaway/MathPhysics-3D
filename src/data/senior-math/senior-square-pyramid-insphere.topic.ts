import type { Topic } from '../../types/topic';

export const seniorSquarePyramidInsphereTopic = {
  id: 'senior-square-pyramid-insphere',
  title: '正四棱锥的内切球',
  subject: 'math', stage: 'senior', grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 正四棱锥内切球',
  formulaLatex: String.raw`a>0,\,h>0,\quad \ell=\sqrt{h^2+(a/2)^2},\quad r=\frac{ah}{a+2\ell}`,
  summary: '在顶点位于底面中心正上方的正四棱锥中，通过顶点和一对底边中点作轴截面，展示与底面及两腰相切但不通过顶点的内切球。',
  variables: [
    { symbol: 'a', name: '底面正方形边长', unit: 'cm；a>0' },
    { symbol: 'h', name: '锥顶到底面的垂直高', unit: 'cm；h>0' },
    { symbol: 'ℓ', name: '侧面三角形的斜高', unit: 'cm' },
    { symbol: 'r', name: '内切球半径及球心高度', unit: 'cm' },
  ],
  conditions: [
    '严格限定为正四棱锥：底面是边长 a 的正方形，顶点在底面中心正上方，a>0、h>0。',
    '斜高 ℓ=hypot(h,a/2)；默认 a=6 cm、h=4 cm 时 ℓ=5 cm、r=1.5 cm，球心高度为 r。',
    '通过顶点及一对底边中点的轴截面，底边截距为 ±a/2；这是边中点截面，不是外接球底面对角线截面 ±a/√2，二者不可混淆。',
    '截面三角形的内切圆与底边和两腰相切但不通过顶点；动画按真实比例展示在线段上的正确切点，并分阶段实际显隐几何构造。',
    '数值模型对有限正输入采用稳定比例计算，仍受 JavaScript 可表示的有限正数范围约束；不把来源误称为本公式的直接出处。',
  ],
  derivation: [
    '在轴截面中取底边中心 O 为 z=0，顶点 T 为 z=h，左右底边中点横坐标为 ±a/2；侧腰长度为 ℓ=√(h²+(a/2)²)。',
    '球心因对称性为 C=(0,r)，它到截面底边的距离是 r；到任一侧面的距离为 a(h−r)/(2ℓ)。',
    '令两距离相等：a(h−r)/(2ℓ)=r，整理得 r=ah/(a+2ℓ)；该圆与底边和两腰相切，切点均在线段上且不在顶点。',
  ],
  parameters: [
    { key: 'side', label: '底面边长 a', min: 2, max: 10, step: 1, initial: 6, unit: 'cm' },
    { key: 'height', label: '垂直高 h', min: 1, max: 10, step: 1, initial: 4, unit: 'cm' },
  ],
  animationType: 'senior-square-pyramid-insphere-2d', difficulty: '进阶',
  examples: [{ prompt: 'a=6 cm、h=4 cm 的正四棱锥内切球斜高和半径是多少？', answer: 'ℓ=5 cm，r=1.5 cm', explanation: 'ℓ=√(4²+3²)=5；由 r=ah/(a+2ℓ)=24/(6+10)=1.5 cm，球心高度也是 1.5 cm。' }],
  exercises: [{ id: 'senior-square-pyramid-insphere-1', prompt: '当 a=6 cm、h=4 cm 时，内切球球心高度是多少？', answer: '1.5 cm', explanation: '球心在对称轴上，且与底面相切，所以球心高度等于半径 r=1.5 cm。' }],
  relatedTopics: ['senior-square-pyramid-circumsphere', 'senior-square-pyramid-volume-surface-area'], curriculumTags: ['正四棱锥', '内切球', '斜高', '切点', '轴截面'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: 'Wolfram MathWorld · Slant Height', url: 'https://mathworld.wolfram.com/SlantHeight.html', note: '用于斜高概念与定义；不声称直接给出本专题内切球公式。' },
    { label: 'Wolfram Language Documentation · Insphere', url: 'https://reference.wolfram.com/language/ref/Insphere.html', note: '用于内切球概念；不声称直接给出本专题正四棱锥公式。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
