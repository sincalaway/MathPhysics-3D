import type { Topic } from '../../types/topic';

export const seniorQuadraticSecantTangentDerivativeTopic = {
  id: 'senior-quadratic-secant-tangent-derivative',
  title: '二次函数割线趋近切线与导数',
  subject: 'math', stage: 'senior', grade: '高中数学主题；教材模块与年级待核', chapter: '函数与导数 · 割线与切线',
  formulaLatex: String.raw`f(x)=x^2;\quad \frac{f(a+h)-f(a)}{h}=2a+h\ (h\ne0);\quad f'(a)=\lim_{h\to0}(2a+h)=2a;\quad y=2a(x-a)+a^2`,
  summary: '固定 f(x)=x²，在 x=a 处让割线步长 h 变化，观察割线斜率趋近切线斜率并定义导数。',
  variables: [
    { symbol: 'a', name: '切点横坐标', unit: '坐标单位；有限演示范围' },
    { symbol: 'h', name: '割线步长', unit: '坐标单位；h≠0 计算差商，h=0 仅表示极限目标' },
    { symbol: 'x', name: '切线上的横坐标', unit: '坐标单位；有限演示范围' },
  ],
  conditions: [
    '本主题只讨论固定二次函数 f(x)=x²，以及在 x=a 处由割线趋近切线并定义导数；不推广到一般求导规则。',
    '当 h≠0 时，割线斜率是差商 (f(a+h)−f(a))/h=2a+h；h=0 不计算差商，只表示 h→0 的极限目标状态。',
    '导数定义为 f′(a)=lim(h→0)(2a+h)=2a；对应切线为 y=2a(x−a)+a²。',
    '参数 a、x 和非零 h 只在有限窗口内连续变化；窗口是可视化范围，不是函数、极限或导数定义域的限制。',
    '本条保持 draft；来源用于核对定义与计算，不据此推断中国教材年级、册次或模块匹配。',
  ],
  derivation: [
    '固定切点 A=(a,a²)，取相邻点 B=(a+h,(a+h)²)，其中 h≠0。',
    '割线斜率为 ((a+h)²−a²)/h=(2ah+h²)/h=2a+h。',
    '令 h→0，割线斜率 2a+h 趋近 2a，因此 f′(a)=2a；过 A 且斜率为 2a 的直线是 y=2a(x−a)+a²。',
  ],
  parameters: [
    { key: 'a', label: '切点横坐标 a', min: -4, max: 4, step: 0.1, initial: 1, unit: '坐标单位' },
    { key: 'h', label: '割线步长 h（含 0 的极限目标）', min: -2, max: 2, step: 0.1, initial: 1, unit: '坐标单位' },
  ],
  animationType: 'quadratic-secant-tangent-2d', difficulty: '基础',
  examples: [{ prompt: '当 a=2 时，f(x)=x² 在 x=a 处的切线斜率和切线方程是什么？', answer: '斜率 4；y=4(x−2)+4', explanation: 'f′(a)=2a=4，且切点为 (2,4)，所以切线为 y=4(x−2)+4。' }],
  exercises: [{ id: 'senior-quadratic-secant-tangent-derivative-1', prompt: '当 a=3、h=0.5 时，差商 (f(a+h)−f(a))/h 是多少？', answer: '6.5', explanation: 'h≠0 时差商等于 2a+h=2×3+0.5=6.5。' }],
  relatedTopics: ['senior-parabola-standard-form'],
  curriculumTags: ['函数', '二次函数', '割线', '切线', '导数定义', '差商'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本主题的年级、教材或模块映射。' },
    { label: 'OpenStax Calculus Volume 1 §2.1 A Preview of Calculus', url: 'https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus', note: '核对用割线斜率趋近切线斜率的直观背景。' },
    { label: 'OpenStax Calculus Volume 1 §3.1 Defining the Derivative', url: 'https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative', note: '核对差商、极限与导数定义；不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
