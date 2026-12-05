import type { Topic } from '../../types/topic';

export const seniorHyperbolaEccentricityTopic = {
  id: 'senior-hyperbola-eccentricity',
  title: '双曲线离心率与半轴比关系',
  subject: 'math',
  stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核',
  chapter: '圆锥曲线 · 双曲线离心率',
  formulaLatex: 'c^2=a^2+b^2,\\quad e=\\frac{c}{a}=\\sqrt{1+\\left(\\frac{b}{a}\\right)^2}>1,\\quad \\frac{b}{a}=\\sqrt{e^2-1}',
  summary: '在中心为原点、实轴与共轭轴平行于坐标轴的标准双曲线中，调节半共轭轴与半实轴之比，观察焦距和离心率的对应变化。',
  variables: [
    { symbol: 'a', name: '半实轴（横向或纵向实轴的一半）', unit: '坐标单位；a>0' },
    { symbol: 'b', name: '半共轭轴', unit: '坐标单位；b>0' },
    { symbol: 'c', name: '中心到任一焦点的距离，c=√(a²+b²)', unit: '坐标单位；c>a' },
    { symbol: 'e', name: '离心率，e=c/a', unit: '无量纲；e>1' },
    { symbol: 'b/a', name: '半共轭轴与半实轴之比', unit: '无量纲；b/a>0，不要求≤1' },
  ],
  conditions: [
    '只讨论中心在原点、实轴与共轭轴分别平行于坐标轴、没有平移或旋转的标准双曲线；实轴可水平或竖直。',
    'a>0 是半实轴，b>0 是半共轭轴，两者互相独立，不要求 a≥b 或 b≥a；水平式为 x²/a²−y²/b²=1，竖直式为 y²/a²−x²/b²=1。',
    '两种方向均满足 c²=a²+b²，焦点到中心距离为 c；双曲线离心率定义为 e=c/a。',
    '令 r=b/a，则 r>0 且无数学上的有限上界；由半轴关系得到 e=√(1+r²)>1，反向关系为 r=√(e²−1)。r 越大，e 越大；r 趋近 0 时 e 趋近 1 但不等于 1。',
    'e 只由轴比 b/a 决定；同时按相同比例缩放 a、b、c 不改变 e。e 和半轴长度均为几何量，不代表物理量。',
    '动画仅将 a 限定在 2–4、目标 b/a 限定在 0.25–2 作为可视化示例；该有限交互范围不是公式定义域，也不表示 b/a≤1。',
    '本专题不扩展平移/旋转双曲线、一般二次曲线配方、准线/焦准距、轨道力学或其他圆锥曲线的离心率；教材版本映射和人工学科审核待完成。',
  ],
  derivation: [
    '原点中心的水平标准式 x²/a²−y²/b²=1 与竖直标准式 y²/a²−x²/b²=1 都有焦距关系 c²=a²+b²；其中 a 是实轴半轴，b 是共轭轴半轴。',
    '双曲线离心率按定义为 e=c/a。将 c²=a²+b² 两边除以 a²，得 e²=c²/a²=1+(b/a)²。因 a>0 且 c>0，取正平方根得到 e=√(1+(b/a)²)。',
    '因 b/a>0，故 e²>1、e>1；反解平方关系得 b/a=√(e²−1)。该映射在正轴比上唯一且递增。',
    '公式只含比值 b/a，因此将 a、b、c 同时乘任意正数不会改变 e；水平/竖直方向只交换坐标变量，不改变焦距关系或离心率关系。',
  ],
  parameters: [
    { key: 'transverseSemiAxis', label: '半实轴 a', min: 2, max: 4, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'axisRatio', label: '目标半共轭轴比 b/a', min: 0.25, max: 2, step: 0.25, initial: 1.25, unit: '' },
    { key: 'orientation', label: '实轴方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平实轴' }, { value: 1, label: '竖直实轴' }] },
  ],
  animationType: 'hyperbola-eccentricity-2d',
  difficulty: '基础',
  examples: [
    { prompt: '双曲线 x²/9−y²/16=1 的离心率和半轴比 b/a 是多少？', answer: 'e=5/3，b/a=4/3', explanation: 'a=3、b=4，所以 c²=a²+b²=9+16=25，c=5；e=c/a=5/3，b/a=4/3。' },
  ],
  exercises: [
    { id: 'senior-hyperbola-eccentricity-1', prompt: '双曲线 y²/4−x²/12=1 的离心率是多少？', answer: '2', explanation: '实轴在 y 轴上，a=2，b²=12。由 c²=a²+b²=4+12=16 得 c=4，故 e=c/a=4/2=2；同时 b/a=√3，符合 e²=1+(b/a)²。' },
  ],
  relatedTopics: ['senior-hyperbola-standard-form', 'senior-ellipse-eccentricity'],
  curriculumTags: ['圆锥曲线', '双曲线', '离心率', '半轴比', '标准方程'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；具体教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本专题的教材、年级或模块映射。' },
    { label: 'OpenStax Precalculus 2e §10.2 The Hyperbola', url: 'https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola', note: '核对原点中心、坐标轴平行的水平/竖直标准式，以及 a、b、c 与焦点关系；半轴比和离心率关系由项目据定义推导。' },
    { label: 'OpenStax Calculus Volume 2 §7.5 Conic Sections', url: 'https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections', note: '核对双曲线离心率定义 e=c/a 且 e>1；将其与 c²=a²+b² 合并得到本专题关系式，不用于中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
