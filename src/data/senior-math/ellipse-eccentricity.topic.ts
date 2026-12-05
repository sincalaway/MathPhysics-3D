import type { Topic } from '../../types/topic';

export const seniorEllipseEccentricityTopic = {
  id: 'senior-ellipse-eccentricity',
  title: '椭圆离心率与扁圆程度',
  subject: 'math',
  stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核',
  chapter: '圆锥曲线 · 椭圆离心率',
  formulaLatex: 'e=\\frac{c}{a}=\\sqrt{1-\\left(\\frac{b}{a}\\right)^2},\\quad c^2=a^2-b^2,\\quad 0\\le e<1',
  summary: '固定椭圆的中心与长轴方向，调节短半轴和长半轴的比值，观察焦点距离 c 与无量纲离心率 e 如何随椭圆扁平程度变化。',
  variables: [
    { symbol: 'a', name: '椭圆半长轴', unit: '坐标单位；a>0' },
    { symbol: 'b', name: '椭圆半短轴', unit: '坐标单位；0<b≤a' },
    { symbol: 'c', name: '中心到任一焦点的距离，c=√(a²−b²)', unit: '坐标单位；c≥0' },
    { symbol: 'e', name: '离心率，e=c/a', unit: '无量纲；0≤e<1' },
    { symbol: 'b/a', name: '短半轴与长半轴之比', unit: '无量纲；0<b/a≤1' },
  ],
  conditions: [
    '本专题只讨论中心在原点、长轴水平且没有平移或旋转的标准椭圆 x²/a²+y²/b²=1；其长半轴 a 与短半轴 b 满足 0<b≤a。',
    '焦点位于 (±c,0)，其中 c²=a²−b²。椭圆离心率定义为 e=c/a，代入半轴关系得到 e=√(1−(b/a)²)。',
    '因 0<b≤a，椭圆离心率满足 0≤e<1；b=a 时椭圆为圆且两个焦点重合，e=0。b/a 越小，e 越接近 1；只要 b>0，e 就不会等于 1。',
    'e 是无量纲比例，仅取决于 b/a；同时按同一比例缩放 a、b、c 不会改变 e。坐标和长度单位仅为数学示意，不代表物理量。',
    '动画进度从圆 (b/a=1、e=0) 连续变到用户所选目标比例；比例选项为有限演示值，不限制椭圆的全部合法范围。',
    '本条只解释椭圆离心率，不扩展双曲线/抛物线的离心率、准线性质、极坐标、轨道力学或圆锥曲线统一分类；中国教材版本、年级模块映射和人工学科审核仍待核。',
  ],
  derivation: [
    '水平椭圆的标准方程为 x²/a²+y²/b²=1，焦点在 (±c,0)，由半轴直角三角形得 c²=a²−b²。',
    '椭圆离心率是中心到焦点距离相对半长轴的比例，即 e=c/a。因为 a>0，可将 c²=a²−b² 两边除以 a²，再开非负平方根，得到 e=√(1−(b/a)²)。',
    '由 0<b≤a 得 0≤1−(b/a)²<1，因此 0≤e<1。b=a 时 c=0、焦点重合，e=0；b/a 逐渐减小时，e 逐渐增大并趋近 1。',
    '公式只含轴比 b/a，所以若把 a、b 和 c 同时乘以同一正比例因子，e 保持不变；离心率刻画形状比例，而不是椭圆的绝对大小。',
  ],
  parameters: [
    { key: 'majorAxis', label: '半长轴 a', min: 3, max: 5, step: 1, initial: 5, unit: '坐标单位' },
    { key: 'axisRatio', label: '目标短长轴比 b/a', min: 0.2, max: 1, step: 0.2, initial: 0.6, unit: '', choices: [
      { value: 0.2, label: '0.2' },
      { value: 0.4, label: '0.4' },
      { value: 0.6, label: '0.6' },
      { value: 0.8, label: '0.8' },
      { value: 1, label: '1（圆）' },
    ] },
  ],
  animationType: 'ellipse-eccentricity-2d',
  difficulty: '基础',
  examples: [
    { prompt: '椭圆 x²/25+y²/9=1 的离心率是多少？', answer: '4/5 = 0.8', explanation: 'a=5、b=3；c²=25−9=16，所以 c=4，e=c/a=4/5=0.8。' },
  ],
  exercises: [
    { id: 'senior-ellipse-eccentricity-1', prompt: '椭圆 x²/36+y²/11=1 的离心率是多少？请用最简分数回答。', answer: '5/6', explanation: 'a²=36、b²=11，故 c²=36−11=25、c=5；离心率 e=c/a=5/6。' },
  ],
  relatedTopics: ['senior-ellipse-standard-form'],
  curriculumTags: ['圆锥曲线', '椭圆', '离心率', '半轴比例', '图形性质'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本主题的年级、教材或模块映射。' },
    { label: 'OpenStax College Algebra 2e §8.1 The Ellipse', url: 'https://openstax.org/books/college-algebra-2e/pages/8-1-the-ellipse', note: '核对椭圆标准形式、长短半轴和焦点关系 c²=a²−b²；具体离心率式结合该关系由项目推导。' },
    { label: 'OpenStax Calculus Volume 2 §7.5 Conic Sections', url: 'https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections', note: '核对圆锥曲线离心率定义、圆 e=0、椭圆 e<1，并交叉核对椭圆示例 e=c/a；不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
