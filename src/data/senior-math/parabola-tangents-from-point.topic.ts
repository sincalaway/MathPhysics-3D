import type { Topic } from '../../types/topic';
export const seniorParabolaTangentsFromPointTopic = {
  id: 'senior-parabola-tangents-from-point', title: '给定点作标准抛物线切线的条数与参数', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '圆锥曲线 · 抛物线',
  formulaLatex: String.raw`y^2=4px,\quad Q=(h,k),\quad T=(pt^2,2pt),\quad x-ty+pt^2=0,\quad pt^2-kt+h=0,\quad S=k^2-4ph`,
  summary: '给定点 Q=(h,k)，求原点为顶点的右开口标准抛物线 y²=4px（p>0）的不同实切线条数与切点参数 t。',
  variables: [
    { symbol: 'p', name: '顶点到焦点的正参数', unit: '坐标单位；p>0' }, { symbol: 'Q', name: '给定平面点', unit: 'Q=(h,k)' },
    { symbol: 'h', name: '给定点横坐标', unit: '坐标单位' }, { symbol: 'k', name: '给定点纵坐标', unit: '坐标单位' },
    { symbol: 't', name: '切点参数', unit: '实数；t∈R' }, { symbol: 'S', name: '关于 t 的二次方程判别式', unit: 'S=k²−4ph' },
  ],
  conditions: [
    '只讨论顶点在原点、p>0 的右开口标准抛物线 y²=4px；不扩展到平移、旋转或其他开口方向。',
    '给定点 Q=(h,k)，切点 T=(pt²,2pt)，对应切线为 x−ty+pt²=0；把 Q 代入得到 pt²−kt+h=0。',
    'S=k²−4ph>0、=0、<0 分别对应两条、 一条、零条不同实切线；重根只对应一条切线。',
    't=0 时 T=(0,0)，切线是 x=0，即顶点处竖直切线，不能称为水平切线；模型直接使用一般式，不除以 t。',
    '滑块只提供 p∈[1,5]、h∈[−4,16]、k∈[−12,12] 的有限演示范围，不限制数学中的 p>0、h、k 或 t∈R。接近 S=0 时显示数值估计与分类不确定，不把非零 S 当成精确零。',
    '教材版本、年级与模块映射待核，本条保持 draft，尚未完成人工学科审核。',
  ],
  derivation: [
    '由 y²=4px 取切点纵坐标 y=2pt，得到 T=(pt²,2pt)。',
    '标准参数切线为 x−ty+pt²=0；将 Q=(h,k) 代入，得到关于切点参数的方程 pt²−kt+h=0。',
    '其判别式 S=(−k)²−4p h=k²−4ph。二次方程的两个、一个或零个不同实根，分别给出两条、一条或零条不同实切线。',
    '当 S≥0 时 t=(k±√S)/(2p)，S=0 时两式合并为 t=k/(2p)。根 t=0 的切线仍是 x=0，是顶点处的竖直线。',
  ],
  parameters: [
    { key: 'p', label: '正参数 p（演示范围）', min: 1, max: 5, step: 1, initial: 2, unit: '坐标单位' },
    { key: 'h', label: 'Q 横坐标 h（演示范围）', min: -4, max: 16, step: 1, initial: -2, unit: '坐标单位' },
    { key: 'k', label: 'Q 纵坐标 k（演示范围）', min: -12, max: 12, step: 1, initial: 0, unit: '坐标单位' },
  ],
  animationType: 'parabola-tangents-from-point-2d', difficulty: '进阶',
  examples: [
    { prompt: 'p=2，Q=(−2,0) 时有几条切线？求 t。', answer: '2 条；t=−1,1。', explanation: 'S=0²−4·2·(−2)=16>0，故 t=(0±4)/4=−1,1。' },
    { prompt: 'p=2，Q=(2,4) 时有几条切线？', answer: '1 条；t=1。', explanation: 'S=4²−4·2·2=0，重根 t=4/(2·2)=1，只对应一条切线。' },
    { prompt: 'p=2，Q=(2,0) 时有几条切线？', answer: '0 条。', explanation: 'S=0−4·2·2=−16<0，方程 2t²+2=0 无实根。' },
  ],
  exercises: [
    { id: 'senior-parabola-tangents-from-point-1', prompt: 'p=2，Q=(0,0) 时切线参数 t 是什么？切线是否水平？', answer: 't=0；切线 x=0，是顶点处竖直切线，不是水平线。', explanation: 'S=0，t=0。代入 x−ty+pt²=0 得 x=0；这里不能把 t=0 误称为水平切线。' },
    { id: 'senior-parabola-tangents-from-point-2', prompt: 'p=2，Q=(4,6) 时不同实切线参数 t 有哪些？', answer: 't=1,2。', explanation: 'S=6²−4·2·4=4，t=(6±2)/4=1,2。' },
  ],
  relatedTopics: ['senior-parabola-tangent-equation', 'senior-parabola-standard-form', 'senior-parabola-normals-from-point'],
  curriculumTags: ['圆锥曲线', '抛物线', '切线', '判别式', '参数方程'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；具体教材版本与模块映射待核对。'],
  sources: [
    { label: '教育部 · 普通高中课程标准修订通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作课程背景；教材、模块与年级映射待核。' },
    { label: 'OpenStax College Algebra 2e §8.3 The Parabola', url: 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola', note: '支持抛物线标准式与切线背景；本专题参数方程、二次判别式与条数结论为项目推导。' },
    { label: 'Simply.science · Parabola new theorems and proofs', url: 'https://www.simply.science/popups/Parabola_new_theorems_proofs.html', note: '用于交叉参考抛物线切线性质；本专题的数值模型与边界提示为项目实现。' },
    { label: 'Wolfram MathWorld · Parabola', url: 'https://mathworld.wolfram.com/Parabola.html', note: '用于核对标准抛物线参数表示与几何性质；不据此声称教材映射。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
