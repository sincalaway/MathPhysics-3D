import type { Topic } from '../../types/topic';

export const seniorParabolaTangentTopic = {
  id: 'senior-parabola-tangent-equation',
  title: '标准抛物线切线方程与切点参数',
  subject: 'math',
  stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核',
  chapter: '圆锥曲线 · 抛物线',
  formulaLatex: String.raw`y^2=4px,\quad P=(pt^2,2pt),\quad x-ty+pt^2=0;\quad x^2=4py,\quad P=(2pt,pt^2),\quad y-tx+pt^2=0,\quad p>0,\ t\in\mathbb R`,
  summary: '在原点为顶点的两种标准抛物线上，用实参数 t 表示切点，并由代入验证对应切线在切点处产生二重根；动画进度控制 t，p 与开口方向作为交互参数。',
  variables: [
    { symbol: 'p', name: '顶点到焦点的正参数', unit: '坐标单位；p>0' },
    { symbol: 't', name: '切点参数', unit: '实数；t∈R，由动画进度控制' },
    { symbol: 'orientation', name: '抛物线开口方向', unit: '0=水平向右，1=竖直向上' },
    { symbol: 'T', name: '抛物线上的切点', unit: '平面点' },
  ],
  conditions: [
    '本主题只讨论顶点在原点、p>0 的两种标准位置：水平向右 y²=4px 与竖直向上 x²=4py；不扩展到平移、旋转、左/下开口或一般圆锥。',
    '水平向右时 y²=4px，切点参数化为 T=(pt²,2pt)，对应切线为 x−ty+pt²=0；竖直向上时 x²=4py，切点参数化为 T=(2pt,pt²)，对应切线为 y−tx+pt²=0。',
    '将水平情形的切线 x=ty−pt² 代入 y²=4px，得到 (y−2pt)²=0；将竖直情形的切线 y=tx−pt² 代入 x²=4py，得到 (x−2pt)²=0。二重根说明交点在切点处重合，故该直线为切线。',
    't=0 时两种切点都为原点：水平右开口的切线为 x=0，竖直上开口的切线为 y=0。',
    '动画进度对应切点参数 t 而不是时间；示例将 t 从 −1.5 到 1.5 映射到进度，p 取 1–5 便于观察，方向数值为 0 或 1。这些交互示例值不限定公式的定义域：公式仍适用于任意 p>0 与 t∈R。',
    '参数只设置 p 和 orientation；交互参数 t 由动画进度控制，不作为独立可调参数。教材版本、年级与模块映射待核，本条保持 draft，尚未完成人工学科审核。',
  ],
  derivation: [
    '对 y²=4px，令切点的纵坐标写成 y=2pt，则由原方程 x=y²/(4p)=pt²，得到 T=(pt²,2pt)。过 T 的参数直线取为 x−ty+pt²=0；当 t≠0 时可写成 x=ty−pt²，当 t=0 时该式直接给出 x=0。',
    '将水平情形的切线改写为 x=ty−pt² 后代入 y²=4px，得到 y²−4pty+4p²t²=(y−2pt)²=0；t=0 时原式为 x=0，仍在顶点相切。',
    '对 x²=4py，令切点的横坐标写成 x=2pt，则由原方程 y=x²/(4p)=pt²，得到 T=(2pt,pt²)。对应直线 y−tx+pt²=0，即 y=tx−pt²；代入 x²=4py 得 x²−4ptx+4p²t²=(x−2pt)²=0。',
    '当 t=0 时，水平式给出 T=(0,0)、x=0，竖直式给出 T=(0,0)、y=0；这分别是两条标准抛物线在顶点处的切线。',
  ],
  parameters: [
    { key: 'p', label: '顶点到焦点距离 p', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'orientation', label: '开口方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平向右' }, { value: 1, label: '竖直向上' }] },
  ],
  animationType: 'parabola-tangent-2d',
  difficulty: '基础',
  examples: [
    {
      prompt: '在抛物线 y²=12x 上取参数 t=2，求切点与切线方程。',
      answer: 'p=3，切点 T=(12,12)，切线 x−2y+12=0。',
      explanation: '由 y²=4px 得 p=3。水平右开口的参数化给出 T=(pt²,2pt)=(3·4,2·3·2)=(12,12)；切线为 x−ty+pt²=0，即 x−2y+12=0。改写为 x=2y−12 后代入 y²=12x，得 y²=24y−144，即 (y−12)²=0。',
    },
    {
      prompt: '在抛物线 x²=20y 上取参数 t=−1，求切点与切线方程。',
      answer: 'p=5，切点 T=(−10,5)，切线 y+x+5=0。',
      explanation: '由 x²=4py 得 p=5。竖直上开口的参数化给出 T=(2pt,pt²)=(2·5·(−1),5·1)=(−10,5)；切线为 y−tx+pt²=0，即 y+x+5=0。改写为 x=−y−5 后代入 x²=20y，得 (x+10)²=0。',
    },
  ],
  exercises: [
    {
      id: 'senior-parabola-tangent-equation-1',
      prompt: '在抛物线 y²=8x 上，求参数 t=−2 对应的切点和切线方程，并验证代入后得到二重根。',
      answer: 'p=2，T=(8,−8)，切线 x+2y+8=0；代入后为 (y+8)²=0。',
      explanation: '由 y²=4px 得 p=2。T=(pt²,2pt)=(8,−8)，切线 x−ty+pt²=0 化为 x+2y+8=0；写成 y=−x/2−4 后可得 x=−2y−8，代入 y²=8x 并整理得 (y+8)²=0。',
    },
    {
      id: 'senior-parabola-tangent-equation-2',
      prompt: '在抛物线 x²=16y 上，求顶点处的切线，并用参数 t 表示该结论。',
      answer: 'p=4，t=0，切点 T=(0,0)，切线 y=0。',
      explanation: '由 x²=4py 得 p=4。取 t=0，参数化切点 T=(2pt,pt²)=(0,0)，切线 y−tx+pt²=0 退化为 y=0；代入 x²=16y 得 x²=0，交点在顶点处重合。',
    },
  ],
  relatedTopics: ['senior-parabola-standard-form', 'senior-parabola-latus-rectum'],
  curriculumTags: ['圆锥曲线', '抛物线', '标准方程', '切线', '切点参数', '二重根'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    {
      label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
      note: '仅作普通高中课程背景；本条具体年级、模块与教材版本映射仍待核对。',
    },
    {
      label: 'OpenStax College Algebra 2e §8.3 The Parabola',
      url: 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola',
      note: '支持标准式与切线定义；切点参数化、切线方程的代入验证与二重根是本项目推导，不称为来源原文。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
