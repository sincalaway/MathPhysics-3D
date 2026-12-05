import type { Topic } from '../../types/topic';

export const seniorHyperbolaStandardFormTopic = {
  id: 'senior-hyperbola-standard-form',
  title: '双曲线标准方程与焦点',
  subject: 'math',
  stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核',
  chapter: '圆锥曲线 · 双曲线',
  formulaLatex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\quad\\text{或}\\quad\\frac{y^2}{a^2}-\\frac{x^2}{b^2}=1\\quad(a,b>0),\\quad c^2=a^2+b^2;\\quad |PF_1-PF_2|=2a',
  summary: '独立调节半实轴 a 与半共轭轴 b，在水平或竖直标准位置间切换，观察双曲线分支、渐近线、焦点和焦点距离差。',
  variables: [
    { symbol: 'a', name: '半实轴长度', unit: '坐标单位；a>0' },
    { symbol: 'b', name: '半共轭轴长度', unit: '坐标单位；b>0，独立于 a' },
    { symbol: 'c', name: '中心到焦点的距离，c=√(a²+b²)', unit: '坐标单位；c>a' },
    { symbol: 'x、y', name: '双曲线上点的坐标', unit: '坐标单位' },
    { symbol: 'P、F₁、F₂', name: '双曲线上的点与两个焦点', unit: '平面点' },
  ],
  conditions: [
    '本主题只讨论中心在原点、实轴和共轭轴分别平行于坐标轴、没有平移或旋转的标准位置双曲线；不推广到一般二次曲线。',
    'a、b 是彼此独立的正半轴长度，a>0 且 b>0；不要求 a≥b 或 b≥a。令 c=√(a²+b²)，则 c²=a²+b² 且 c>a。',
    '实轴水平时方程为 x²/a²−y²/b²=1，焦点为 (±c,0)，渐近线为 y=±(b/a)x；实轴竖直时方程为 y²/a²−x²/b²=1，焦点为 (0,±c)，渐近线为 y=±(a/b)x。',
    '双曲线定义为平面上到两个固定焦点距离之差的绝对值为常数的点集；本标准式每一支上的点 P 满足 |PF₁−PF₂|=2a。',
    '动画把 a、b 分别限制为 1–5 的整数，并只绘制参数 |u|≤0.9 的有限曲线片段；这些是可视化取值，不限制一般双曲线的半轴或参数范围。',
    '坐标轴、长度和焦点距离差仅为数学示意，不代表物理量；本主题不包括平移、旋转、离心率、焦准距、一般式配方或曲线的无穷远绘制。',
  ],
  derivation: [
    '水平双曲线的焦点为 F₁=(−c,0)、F₂=(c,0)。在右支顶点 P=(a,0)，有 |PF₁−PF₂|=(a+c)−(c−a)=2a；按双曲线定义，每一支都保持这个距离差。',
    '将水平双曲线的距离差条件代入两点距离公式并整理，得到 x²/a²−y²/b²=1，其中 c²=a²+b²；两焦点为 (±c,0)。',
    '把水平式中的 x、y 交换，得到实轴竖直的标准式 y²/a²−x²/b²=1，焦点转到 y 轴。由标准式的二次项主部令其为零，得到水平渐近线 y=±(b/a)x、竖直渐近线 y=±(a/b)x。',
  ],
  parameters: [
    { key: 'major', label: '半实轴 a', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'conjugate', label: '半共轭轴 b', min: 1, max: 5, step: 1, initial: 4, unit: '坐标单位' },
    { key: 'orientation', label: '实轴方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平实轴' }, { value: 1, label: '竖直实轴' }] },
    { key: 'branch', label: '显示分支', min: -1, max: 1, step: 2, initial: 1, unit: '', choices: [{ value: -1, label: '左／下支' }, { value: 1, label: '右／上支' }] },
  ],
  animationType: 'hyperbola-standard-form-2d',
  difficulty: '基础',
  examples: [
    { prompt: '双曲线 x²/9−y²/16=1 的焦点和渐近线分别是什么？', answer: '焦点 (−5,0)、(5,0)；渐近线 y=±(4/3)x', explanation: 'a=3、b=4，c²=a²+b²=9+16=25，所以 c=5，焦点为 (±5,0)。水平标准式的渐近线为 y=±(b/a)x=±(4/3)x。' },
  ],
  exercises: [
    { id: 'senior-hyperbola-standard-form-1', prompt: '双曲线 x²/9−y²/16=1 的焦点坐标是什么？', answer: '(−5,0)，(5,0)', explanation: 'a²=9、b²=16，因此 c²=a²+b²=25，c=5；水平实轴的焦点是 (−c,0) 与 (c,0)。' },
  ],
  relatedTopics: ['senior-ellipse-standard-form'],
  curriculumTags: ['圆锥曲线', '双曲线', '标准方程', '焦点', '渐近线'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本主题的年级、教材或模块映射。' },
    { label: 'OpenStax Precalculus 2e §10.2 The Hyperbola', url: 'https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola', note: '核对双曲线标准式、a/b 独立为正、c²=a²+b²、焦点及渐近线关系；该来源不用于中国教材年级映射。' },
    { label: 'OpenStax Precalculus 2e §10.2 The Hyperbola（LibreTexts 镜像）', url: 'https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.03%3A_The_Hyperbola', note: '辅助核对双曲线定义、两种方向的标准位置和焦点距离差；该来源不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
