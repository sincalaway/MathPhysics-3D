import type { Topic } from '../../types/topic';

export const seniorRiemannSumsLinearAreaTopic: Topic = {
  id: 'senior-riemann-sums-linear-area',
  title: '定积分入门：用左右矩形和逼近 y=x 的面积',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '导数与积分基础 · 定积分与黎曼和',
  formulaLatex: '\\Delta x=\\frac{2}{n},\\quad L_n=2-\\frac{2}{n},\\quad R_n=2+\\frac{2}{n},\\quad \\int_0^2x\\,dx=2',
  summary: '把 y=x 在 [0,2] 上的曲边区域分成 n 个等宽小区间，用左端点矩形和与右端点矩形和夹住面积。两和分别为 2−2/n 与 2+2/n；n 增大时二者都趋于 2，因此该区域面积为定积分 ∫₀²x dx=2。',
  variables: [
    { symbol: 'x', name: '区间 [0,2] 上的横坐标', unit: '长度单位' },
    { symbol: 'y', name: '直线 y=x 的函数值', unit: '高度单位' },
    { symbol: 'n', name: '等分区间数', unit: '正整数' },
    { symbol: 'Δx', name: '每个等分区间的宽度', unit: '长度单位' },
    { symbol: 'Lₙ', name: '左端点矩形面积和', unit: '面积单位' },
    { symbol: 'Rₙ', name: '右端点矩形面积和', unit: '面积单位' },
    { symbol: 'A', name: '[0,2] 上 y=x 下方的面积', unit: '面积单位' },
  ],
  conditions: [
    '只研究 f(x)=x 在闭区间 [0,2] 上的非负面积；该函数在此区间单调递增，且 x≥0。',
    '把区间等分为 n 个子区间，n 为正整数；Δx=2/n，分点 xᵢ=2i/n（i=0,1,…,n）。',
    '左端点和 Lₙ=Σᵢ₌₁ⁿ f(xᵢ₋₁)Δx=2−2/n；右端点和 Rₙ=Σᵢ₌₁ⁿ f(xᵢ)Δx=2+2/n。对本例有 Lₙ≤A≤Rₙ，且 Rₙ−Lₙ=4/n。',
    '当 n→∞ 时，Lₙ 与 Rₙ 都趋于 2，故 A=∫₀²x dx=2。有限 n 的矩形和是近似，不是已经精确等于 2 的面积。',
    '页面滑块只显示 n=1…16 的有限个交互例子；该控件范围不限制数学定义中 n 可取的正整数。专题不扩展到一般函数的积分技巧、体积或其他积分应用。',
  ],
  derivation: [
    '将 [0,2] 等分为 n 段，Δx=(2−0)/n=2/n，分点为 xᵢ=2i/n。',
    '左端点取每段左侧高度 f(xᵢ₋₁)=2(i−1)/n，因此 Lₙ=(2/n)Σᵢ₌₁ⁿ 2(i−1)/n=(4/n²)·n(n−1)/2=2−2/n。',
    '右端点取每段右侧高度 f(xᵢ)=2i/n，因此 Rₙ=(2/n)Σᵢ₌₁ⁿ 2i/n=(4/n²)·n(n+1)/2=2+2/n。',
    '因为 y=x 在 [0,2] 单调递增，左端点矩形位于曲线下方，右端点矩形覆盖曲边区域；两和之差为 Rₙ−Lₙ=4/n，并随 n 增大趋于 0。',
    '取 n→∞，得到 lim Lₙ=lim Rₙ=2，所以该非负曲边区域的面积 A=∫₀²x dx=2。',
  ],
  parameters: [
    { key: 'partitionCount', label: '等分区间数 n', min: 1, max: 16, step: 1, initial: 4, unit: '段' },
  ],
  animationType: 'senior-riemann-sums-linear-area-2d',
  difficulty: '基础',
  examples: [{
    prompt: '把 [0,2] 等分为 4 段时，y=x 的左端点矩形和与右端点矩形和分别是多少？',
    answer: 'L₄=1.5，R₄=2.5',
    explanation: 'Δx=2/4=0.5。左端点高度为 0、0.5、1、1.5，面积和是 1.5；右端点高度为 0.5、1、1.5、2，面积和是 2.5。真实曲边面积在两者之间。',
  }],
  exercises: [
    {
      id: 'senior-riemann-sums-linear-area-1',
      prompt: 'n=4 时，左端点矩形和 L₄=2−2/n 等于多少？',
      answer: '1.5',
      explanation: '代入 n=4，L₄=2−2/4=1.5。它是本例曲边面积的下近似。',
    },
    {
      id: 'senior-riemann-sums-linear-area-2',
      prompt: 'n=10 时，左右矩形和的差 R₁₀−L₁₀ 是多少？',
      answer: '0.4',
      explanation: '对本例 Rₙ−Lₙ=4/n，所以 R₁₀−L₁₀=4/10=0.4。',
    },
    {
      id: 'senior-riemann-sums-linear-area-3',
      prompt: '当 n 趋于无穷大时，∫₀²x dx 等于多少？',
      answer: '2',
      explanation: 'Lₙ=2−2/n 与 Rₙ=2+2/n 都趋于 2，因此本例曲边区域面积为 2。',
    },
  ],
  relatedTopics: ['senior-square-pyramid-volume-slicing-integral'],
  curriculumTags: ['导数与积分基础', '黎曼和', '定积分', '曲边面积', '左端点和', '右端点和'],
  textbookVersions: ['OpenStax Calculus Volume 1；高中教材版本、模块与年级映射仍待核对'],
  sources: [
    {
      label: 'OpenStax Calculus Volume 1 · §5.1 Approximating Areas',
      url: 'https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas',
      note: '支持把区间等分、以矩形面积和逼近曲线下方区域，以及左端点和与右端点和的写法。本专题的 y=x 通项由该定义针对 [0,2] 推导，并非教材原例公式。',
    },
    {
      label: 'OpenStax Calculus Volume 1 · §5.2 The Definite Integral',
      url: 'https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral',
      note: '支持定积分由黎曼和极限定义；本专题只用此极限解释给定的非负线性函数面积，不讲一般求积技巧。',
    },
    {
      label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
      note: '仅作普通高中课程框架背景；具体教材、模块与年级映射仍待核对。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
