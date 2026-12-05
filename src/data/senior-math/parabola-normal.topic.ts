import type { Topic } from '../../types/topic';

export const seniorParabolaNormalTopic = {
  id: 'senior-parabola-normal-equation',
  title: '标准抛物线法线方程与切点参数', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '圆锥曲线 · 抛物线',
  formulaLatex: String.raw`y^2=4px,
 P=(pt^2,2pt),
 y+tx-pt(t^2+2)=0;
 x^2=4py,
 P=(2pt,pt^2),
 x+ty-pt(t^2+2)=0,
 p>0,
 t\in\mathbb R`,
  summary: '在原点为顶点的两种标准抛物线上，用实参数 t 表示切点，并观察对应法线；动画仅用有限区间演示，不限制公式定义域。',
  variables: [
    { symbol: 'p', name: '顶点到焦点的正参数', unit: '坐标单位；p>0' },
    { symbol: 't', name: '切点参数', unit: '实数；t∈R，由动画进度控制' },
    { symbol: 'orientation', name: '抛物线开口方向', unit: '0=水平向右，1=竖直向上' },
    { symbol: 'T', name: '抛物线上的切点', unit: '平面点' },
  ],
  conditions: [
    '只讨论顶点在原点、p>0 的水平向右 y²=4px 与竖直向上 x²=4py；不扩展到平移、旋转、左/下开口或一般圆锥。',
    '水平向右切点 T=(pt²,2pt)，法线为 y+tx−pt(t²+2)=0；竖直向上切点 T=(2pt,pt²)，法线为 x+ty−pt(t²+2)=0。',
    't=0 时水平式为 y=0，竖直式为 x=0；这两条法线均经过顶点，模型直接使用一般系数式，不除以 t。',
    '动画将 t 从 −1.5 到 1.5 映射到有限进度，p 取 1–5 便于观察；这不限制数学定义域，公式适用于任意 p>0 与 t∈R。',
    '教材版本、年级与模块映射待核，本条保持 draft，尚未完成人工学科审核。',
  ],
  derivation: [
    '对 y²=4px，参数切点为 T=(pt²,2pt)；当 t≠0 时切线斜率为 1/t、法线斜率为 −t。t=0 时切线可用向量 (0,1) 表示，法线用向量 (1,0) 表示，直接使用一般方程。',
    '过 T 的法线写成 y−2pt=−t(x−pt²)，整理得 y+tx−pt(t²+2)=0；代入 T 可直接验证为 0。',
    '对 x²=4py，参数切点为 T=(2pt,pt²)；当 t≠0 时切线斜率为 t、法线斜率为 −1/t。t=0 时切线可用向量 (1,0) 表示，法线可用向量 (0,1) 表示，直接使用一般方程。',
    '过 T 的法线写成 x−2pt=−t(y−pt²)，整理得 x+ty−pt(t²+2)=0；t=0 时分别得到 y=0 与 x=0。',
  ],
  parameters: [
    { key: 'p', label: '顶点到焦点距离 p', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'orientation', label: '开口方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平向右' }, { value: 1, label: '竖直向上' }] },
  ],
  animationType: 'parabola-normal-2d', difficulty: '基础',
  examples: [
    { prompt: '在 y²=12x 上取 t=2，求切点与法线。', answer: 'p=3，T=(12,12)，法线 y+2x−36=0。', explanation: 'p=3，T=(pt²,2pt)=(12,12)；代入 y+tx−pt(t²+2)=0 得 y+2x−36=0。' },
    { prompt: '在 x²=20y 上取 t=−1，求切点与法线。', answer: 'p=5，T=(−10,5)，法线 x−y+15=0。', explanation: 'p=5，T=(2pt,pt²)=(−10,5)；代入 x+ty−pt(t²+2)=0 得 x−y+15=0。' },
  ],
  exercises: [
    { id: 'senior-parabola-normal-equation-1', prompt: '在 y²=8x 上取 t=−2，求切点和法线方程。', answer: 'p=2，T=(8,−8)，法线 y−2x+24=0。', explanation: 'T=(8,−8)，法线 y−2x−2·(−2)·(4+2)=+24，即 y−2x+24=0。' },
    { id: 'senior-parabola-normal-equation-2', prompt: '在 x²=16y 上取顶点参数 t=0，求法线。', answer: 'p=4，T=(0,0)，法线 x=0。', explanation: '竖直上开口的法线式在 t=0 时直接化为 x=0。' },
  ],
  relatedTopics: ['senior-parabola-tangent-equation', 'senior-parabola-standard-form', 'senior-parabola-latus-rectum'],
  curriculumTags: ['圆锥曲线', '抛物线', '法线', '切点参数'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作普通高中课程背景；具体教材映射待核对。' },
    { label: 'OpenStax College Algebra 2e §8.3 The Parabola', url: 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola', note: '支持标准式与切线定义；本专题法线参数式为项目推导。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
