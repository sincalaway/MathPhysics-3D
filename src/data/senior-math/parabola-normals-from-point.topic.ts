import type { Topic } from '../../types/topic';

export const seniorParabolaNormalsFromPointTopic = {
  id: 'senior-parabola-normals-from-point', title: '给定平面点作抛物线的法线', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '圆锥曲线 · 抛物线',
  formulaLatex: String.raw`y^2=4px,
 Q=(h,k),
 pt^3+(2p-h)t-k=0,
 \Delta=\frac{4(h-2p)^3-27pk^2}{p^3}`,
  summary: '给定平面点 Q=(h,k)，对原点为顶点、右开口的 y²=4px（p>0）求全部不同实法线；动画明确区分不同根数与代数重数。',
  variables: [
    { symbol: 'p', name: '顶点到焦点的正参数', unit: '坐标单位；p>0' }, { symbol: 'h', name: '给定点 Q 的横坐标', unit: '坐标单位' }, { symbol: 'k', name: '给定点 Q 的纵坐标', unit: '坐标单位' }, { symbol: 't', name: '法线参数', unit: '实数；t∈R' }, { symbol: 'Q', name: '给定平面点', unit: 'Q=(h,k)' },
  ],
  conditions: ['只讨论原点为顶点、右开口的 y²=4px 且 p>0；不扩展到平移、旋转、左/下/上开口或一般圆锥。', 'Q 不限制为外点，允许 Q 为顶点或在抛物线上。', '法线参数式为 y+tx−pt(t²+2)=0；代入 Q 得 pt³+(2p−h)t−k=0。', 'Δ>0 有三个不同实参数，Δ<0 有一个；Δ=0 可能是一个三重根或一个双根加一个单根。不同法线条数按不同实根计，不把重数当作法线条数。', '控件仅用 p∈[1,5]、h∈[−4,16]、k∈[−12,12] 的有限范围便于观察，不限制公式定义域；数值计算使用有限输入、按量级缩放的舍入误差界、去重和回代残差；接近重根时报告数值分类不确定，不把非零判别式伪装为精确零。', '教材版本、年级与模块映射待核，本条保持 draft，尚未完成人工学科审核。'],
  derivation: ['右开口标准抛物线参数切点 T=(pt²,2pt)，法线为 y+tx−pt(t²+2)=0。', '将 Q=(h,k) 代入法线式，整理为 pt³+(2p−h)t−k=0；除以 p 得 t³+((2p−h)/p)t−k/p=0。', '按降幂三次方程判别式 Δ=−4a³−27b²，代入 a=(2p−h)/p、b=−k/p 得项目使用的 Δ=(4(h−2p)³−27pk²)/p³。', '动画对 Δ=0 显式显示双根/三重根，并将代数重数总计 3（含复根）与不同实法线条数分开；浮点临界区显示接近重根且数值分类不确定。'],
  parameters: [{ key: 'p', label: '正参数 p（演示范围）', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' }, { key: 'h', label: 'Q 横坐标 h（演示范围）', min: -4, max: 16, step: 1, initial: 9, unit: '坐标单位' }, { key: 'k', label: 'Q 纵坐标 k（演示范围）', min: -12, max: 12, step: 1, initial: 0, unit: '坐标单位' }],
  animationType: 'parabola-normals-from-point-2d', difficulty: '进阶',
  examples: [{ prompt: 'p=3,Q=(9,0) 时有几条不同实法线？', answer: '3 条；t=−1,0,1。', explanation: '方程为 3t³−3t=0，即 3t(t−1)(t+1)=0。' }, { prompt: 'p=3,Q=(6,0) 时有几条？', answer: '1 条；t=0 为三重根。', explanation: '方程为 3t³=0，根的代数重数为 3 但只有一条不同法线 y=0。' }, { prompt: 'p=1,Q=(5,2) 的边界根如何计数？', answer: '2 条；t=2 为单根，t=−1 为双根。', explanation: 't³−3t−2=(t−2)(t+1)²，双根只对应一条法线。' }],
  exercises: [{ id: 'senior-parabola-normals-from-point-1', prompt: 'p=3,Q=(9,0) 时不同实法线参数 t 有哪些？', answer: '−1,0,1', explanation: '代入得到 3t³−3t=0。' }, { id: 'senior-parabola-normals-from-point-2', prompt: 'p=3,Q=(6,0) 时不同实法线有几条？', answer: '1', explanation: 't=0 是三重根，重数不是法线条数。' }],
  relatedTopics: ['senior-parabola-normal-equation', 'senior-parabola-tangent-equation', 'senior-parabola-standard-form'], curriculumTags: ['圆锥曲线', '抛物线', '法线', '三次方程', '判别式'], textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [{ label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作普通高中课程背景；不据此声称本专题已完成具体教材、模块或年级映射。' }, { label: 'OpenStax College Algebra 2e §8.3 The Parabola', url: 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola', note: '核对抛物线标准式与参数背景；三次方程、判别式及法线结论为项目推导。' }, { label: 'AMSI Senior Mathematics · The Parabola', url: 'https://amsi.org.au/ESA_Senior_Years/SeniorTopic2/2a/2a_2content_12.html', note: '交叉参考抛物线参数表示；本专题三次与判别式说明为项目推导。' }], reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
