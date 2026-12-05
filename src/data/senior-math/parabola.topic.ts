import type { Topic } from '../../types/topic';

export const seniorParabolaStandardFormTopic = {
  id: 'senior-parabola-standard-form',
  title: '抛物线标准方程与焦点',
  subject: 'math', stage: 'senior', grade: '高中数学主题；教材模块与年级待核', chapter: '圆锥曲线 · 抛物线',
  formulaLatex: String.raw`y^2=4px\ (p>0)\quad\text{或}\quad x^2=4py\ (p>0);\quad F=(p,0)/(0,p);\quad d(P,F)=d(P,\text{准线})`,
  summary: '在顶点为原点且 p>0 的标准位置，切换水平向右与竖直向上开口，观察焦点、准线、参数点和等距定义。',
  variables: [
    { symbol: 'p', name: '顶点到焦点的参数', unit: '坐标单位；p>0' },
    { symbol: 't', name: '参数点参数', unit: '无量纲；演示范围' },
    { symbol: 'P', name: '抛物线上的动点', unit: '平面点' },
    { symbol: 'F', name: '焦点', unit: '平面点' },
  ],
  conditions: [
    '本主题只讨论顶点在原点、p>0、没有平移或旋转的标准位置抛物线，不推广到一般二次曲线。',
    '水平向右开口时 y²=4px，焦点为 (p,0)，准线为 x=−p；竖直向上开口时 x²=4py，焦点为 (0,p)，准线为 y=−p。',
    '抛物线定义为到焦点与准线距离相等的点集；动点 P 到焦点的线段与到准线的垂线长度相等。',
    '参数点分别为 P(t)=(pt²,2pt) 与 P(t)=(2pt,pt²)，动画将 p 限制为 1–5、|t|≤0.65，仅作可视化演示，不限制一般定义。',
    '教材版本、年级与模块映射尚待核对；本条为 draft，尚未完成人工学科审核。',
  ],
  derivation: [
    '令水平抛物线参数点 P=(pt²,2pt)，代入得 (2pt)²=4p(pt²)，即 y²=4px；焦点为 (p,0)，准线为 x=−p。',
    '竖直方向交换 x、y，得到 P=(2pt,pt²)、x²=4py，焦点为 (0,p)，准线为 y=−p。',
    '对任一参数 t，计算 PF 与 P 到准线的垂直距离，二者都等于 p(1+t²)，因此验证抛物线的焦点—准线定义。',
  ],
  parameters: [
    { key: 'p', label: '顶点到焦点距离 p', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'orientation', label: '开口方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平向右' }, { value: 1, label: '竖直向上' }] },
  ],
  animationType: 'parabola-standard-form-2d', difficulty: '基础',
  examples: [{ prompt: '抛物线 y²=12x 的焦点和准线是什么？', answer: '焦点 (3,0)，准线 x=−3', explanation: '4p=12，所以 p=3；水平向右标准式的焦点为 (p,0)，准线为 x=−p。' }],
  exercises: [{ id: 'senior-parabola-standard-form-1', prompt: '抛物线 x²=20y 的焦点坐标是什么？', answer: '(0,5)', explanation: '4p=20，所以 p=5；竖直向上标准式的焦点为 (0,p)，因此为 (0,5)。' }],
  relatedTopics: ['senior-ellipse-standard-form', 'senior-hyperbola-standard-form'],
  curriculumTags: ['圆锥曲线', '抛物线', '标准方程', '焦点', '准线'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本主题的年级、教材或模块映射。' },
    { label: 'OpenStax College Algebra 2e §8.3 The Parabola', url: 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola', note: '核对抛物线焦点、准线、标准方程与等距定义；不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
