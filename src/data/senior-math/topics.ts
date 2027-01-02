import { TopicSchema, type Topic } from '../../types/topic';
import { seniorComplexPlaneTopic } from './complex-plane.topic';
import { seniorEllipseEccentricityTopic } from './ellipse-eccentricity.topic';
import { seniorEllipseFocusDirectrixTopic } from './ellipse-focus-directrix.topic';
import { seniorEllipseStandardFormTopic } from './ellipse.topic';
import { seniorHyperbolaEccentricityTopic } from './hyperbola-eccentricity.topic';
import { seniorHyperbolaFocusDirectrixTopic } from './hyperbola-focus-directrix.topic';
import { seniorHyperbolaStandardFormTopic } from './hyperbola.topic';
import { seniorParabolaStandardFormTopic } from './parabola.topic';
import { seniorParabolaLatusRectumTopic } from './parabola-latus-rectum.topic';
import { seniorParabolaTangentTopic } from './parabola-tangent.topic';
import { seniorParabolaNormalTopic } from './parabola-normal.topic';
import { seniorParabolaNormalsFromPointTopic } from './parabola-normals-from-point.topic';
import { seniorParabolaTangentsFromPointTopic } from './parabola-tangents-from-point.topic';
import { seniorRightCylinderVolumeTopic } from './right-cylinder-volume.topic';
import { seniorRightCylinderSurfaceAreaTopic } from './right-cylinder-surface-area.topic';
import { seniorRightConeVolumeTopic } from './right-cone-volume.topic';
import { seniorRightConeSurfaceAreaTopic } from './right-cone-surface-area.topic';
import { seniorSphereVolumeTopic } from './sphere-volume.topic';
import { seniorSphereSurfaceAreaTopic } from './sphere-surface-area.topic';
import { seniorRegularTriangularPrismTopic } from './regular-triangular-prism.topic';
import { seniorRegularTetrahedronTopic } from './regular-tetrahedron.topic';
import { seniorSquarePyramidVolumeSurfaceAreaTopic } from './square-pyramid-volume-surface-area.topic';
import { seniorSquarePyramidParallelSectionTopic } from './square-pyramid-parallel-section.topic';
import { seniorSquarePyramidVolumeSlicingIntegralTopic } from './senior-square-pyramid-volume-slicing-integral.topic';
import { seniorSquarePyramidCircumsphereTopic } from './senior-square-pyramid-circumsphere.topic';
import { seniorSquarePyramidInsphereTopic } from './senior-square-pyramid-insphere.topic';
import { seniorPlaneVectorDotProductTopic } from './plane-vector-dot-product.topic';
import { seniorQuadraticSecantTangentDerivativeTopic } from './secant-tangent-derivative.topic';
import { seniorClassicalProbabilityDieTopic } from './classical-probability.topic';
import { seniorComplementaryEventsTopic } from './complementary-events.topic';
import { seniorDieUnionProbabilityTopic } from './die-union-probability.topic';
import { seniorConditionalProbabilityUrnTopic } from './conditional-probability-urn.topic';
import { seniorIndependentEventsCoinTossesTopic } from './independent-events-coin-tosses.topic';
import { seniorTwoFairCoinHeadsBinomialTopic } from './two-fair-coin-heads-binomial.topic';
import { seniorTwoFairCoinHeadsVarianceTopic } from './two-fair-coin-heads-variance.topic';
import { seniorThreeFairCoinHeadsBinomialTopic } from './three-fair-coin-heads-binomial.topic';
import { seniorThreeFairCoinHeadsExpectedValueTopic } from './three-fair-coin-heads-expected-value.topic';
import { seniorThreeFairCoinHeadsVarianceTopic } from './three-fair-coin-heads-variance.topic';
import { seniorThreeFairCoinHeadsCumulativeTopic } from './three-fair-coin-heads-cumulative.topic';
import { seniorGeometricFirstHeadTopic } from './geometric-first-head.topic';
import { seniorNegativeBinomialSecondHeadTopic } from './negative-binomial-second-head.topic';
import { seniorHypergeometricUrnRedCountTopic } from './hypergeometric-urn-red-count.topic';
import { seniorHypergeometricUrnRedCountExpectedValueTopic } from './hypergeometric-urn-red-count-expected-value.topic';
import { seniorHypergeometricUrnRedCountVarianceTopic } from './hypergeometric-urn-red-count-variance.topic';
import { seniorDieExpectedValueTopic } from './die-expected-value.topic';
import { seniorDieVarianceStandardDeviationTopic } from './die-variance-standard-deviation.topic';
import { seniorTwoFairDiceSumDistributionTopic } from './two-fair-dice-sum-distribution.topic';
import { seniorTwoFairDiceSumCumulativeTopic } from './two-fair-dice-sum-cumulative.topic';
import { seniorTwoFairDiceSumExpectedValueTopic } from './two-fair-dice-sum-expected-value.topic';
import { seniorTwoFairDiceSumVarianceTopic } from './two-fair-dice-sum-variance.topic';
import { seniorSampleVarianceStandardDeviationTopic } from './sample-variance-standard-deviation.topic';
import { seniorSampleMeanStandardErrorTopic } from './sample-mean-standard-error.topic';
import { seniorRiemannSumsLinearAreaTopic } from './riemann-sums-linear-area.topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '教育部印发普通高中课程方案及各学科课程标准；本项目按数学主题逐步建设，年级、模块与教材版本映射仍需逐项核对。',
};

const seniorMathTopicRecords = [
  {
    id: 'senior-unit-circle-trigonometry',
    title: '单位圆上的三角函数',
    subject: 'math',
    stage: 'senior',
    grade: '高中（模块与年级待教材映射）',
    chapter: '三角函数 · 单位圆',
    formulaLatex: '\\cos\\theta=x,\\quad \\sin\\theta=y,\\quad x^2+y^2=1',
    summary: '把角 θ 对应到单位圆上的点，用横、纵坐标分别理解余弦与正弦，并观察正弦曲线如何由圆周运动生成。',
    variables: [
      { symbol: 'θ', name: '从 x 轴正向量起的角', unit: '°（交互输入）' },
      { symbol: 'x', name: '单位圆点的横坐标，即 cos θ', unit: '无量纲' },
      { symbol: 'y', name: '单位圆点的纵坐标，即 sin θ', unit: '无量纲' },
    ],
    conditions: [
      '单位圆半径为 1；角度从 x 轴正向逆时针量取，正弦值对应纵坐标，余弦值对应横坐标。',
      '参数面板以角度制输入，计算时换算为弧度；本演示将一周显示为 0° 到 360°。',
      '单位圆上的坐标满足 x² + y² = 1；图中的三角函数值为无量纲数。',
      '本条聚焦单位圆定义与正弦曲线生成，不代表已覆盖三角恒等变换等高中三角函数全部内容。',
    ],
    derivation: [
      '在单位圆上取与正 x 轴夹角为 θ 的点 P=(x,y)，其半径为 1。',
      '按单位圆定义，P 的横坐标是 cos θ，纵坐标是 sin θ，因此 P=(cos θ,sin θ)。',
      '圆方程 x²+y²=1 给出 cos²θ+sin²θ=1；让 θ 连续变化，点的纵坐标依次描出 y=sin θ 的曲线。',
    ],
    parameters: [
      { key: 'angle', label: '目标角度 θ', min: 0, max: 360, step: 15, initial: 60, unit: '°' },
    ],
    animationType: 'unit-circle-2d',
    difficulty: '基础',
    examples: [{ prompt: '当 θ = 30° 时，单位圆点的坐标是什么？', answer: '(√3/2, 1/2)', explanation: '特殊角 30° 对应 cos 30° = √3/2、sin 30° = 1/2，因此点 P=(cos 30°, sin 30°)=(√3/2, 1/2)。' }],
    exercises: [{ id: 'senior-unit-circle-trigonometry-1', prompt: '单位圆上 θ = 90° 时，sin θ 等于多少？请输入数值。', answer: '1', explanation: '90° 对应单位圆最高点 (0,1)，正弦值是该点的纵坐标，所以 sin 90° = 1。' }],
    relatedTopics: ['linear-function'],
    curriculumTags: ['函数', '三角函数', '单位圆', '正弦与余弦'],
    textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
    sources: [curriculumSource],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'senior-arithmetic-sequence',
    title: '等差数列通项与前 n 项和',
    subject: 'math',
    stage: 'senior',
    grade: '高中（模块与年级待教材映射）',
    chapter: '数列 · 等差数列',
    formulaLatex: 'a_n=a_1+(n-1)d,\\quad S_n=\\frac{n(a_1+a_n)}{2}',
    summary: '调节首项、公差和项数，观察数列逐项变化，并用首末项配对理解等差数列求和。',
    variables: [
      { symbol: 'a₁', name: '数列首项', unit: '与各项相同' },
      { symbol: 'd', name: '公差（相邻两项之差）', unit: '与各项相同' },
      { symbol: 'n', name: '正整数项数', unit: '项' },
      { symbol: 'aₙ', name: '第 n 项', unit: '与首项相同' },
      { symbol: 'Sₙ', name: '前 n 项的和', unit: '与各项相同' },
    ],
    conditions: [
      '等差数列满足相邻两项之差为同一个常数 d；通项公式对正整数 n 成立。',
      '前 n 项和公式适用于正整数 n；本动画将首项和公差设为正整数以便清楚比较各项。',
      '动画只展示有限项；实际数列可继续延伸，本图表的项数范围不构成数学定义的限制。',
      '年级、章节和教材模块安排因教材版本而异，本条尚未完成版本映射或学科审核。',
    ],
    derivation: [
      '从 a₁ 开始，每向后一项都增加同一个公差 d；经过 n−1 次增加后，得到 aₙ=a₁+(n−1)d。',
      '把前 n 项和按正序和倒序各写一次并相加，每对对应项的和都是 a₁+aₙ。',
      '因此 2Sₙ=n(a₁+aₙ)，得到 Sₙ=n(a₁+aₙ)/2；奇数项时中间项与自身配对，关系仍成立。',
    ],
    parameters: [
      { key: 'firstTerm', label: '首项 a₁', min: 1, max: 8, step: 1, initial: 3, unit: '' },
      { key: 'difference', label: '公差 d', min: 1, max: 4, step: 1, initial: 2, unit: '' },
      { key: 'termCount', label: '项数 n', min: 4, max: 10, step: 1, initial: 6, unit: '项' },
    ],
    animationType: 'arithmetic-sequence-2d',
    difficulty: '基础',
    examples: [{ prompt: '等差数列首项为 3、公差为 2，求前 6 项和。', answer: '48', explanation: 'a₆=3+(6−1)×2=13，故 S₆=6×(3+13)/2=48。' }],
    exercises: [{ id: 'senior-arithmetic-sequence-1', prompt: '等差数列首项为 2、公差为 3，前 5 项和是多少？请输入数值。', answer: '40', explanation: 'a₅=2+(5−1)×3=14，S₅=5×(2+14)/2=40。' }],
    relatedTopics: ['linear-function'],
    curriculumTags: ['数列', '等差数列', '通项公式', '前 n 项和'],
    textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
    sources: [curriculumSource],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'senior-geometric-sequence',
    title: '等比数列通项与增长/衰减',
    subject: 'math',
    stage: 'senior',
    grade: '高中（模块与年级待教材映射）',
    chapter: '数列 · 等比数列',
    formulaLatex: String.raw`a_n=a_1r^{n-1},\quad n\in\mathbb{Z}_{>0}`,
    summary: '调节首项、公比和项数，观察离散项按固定倍数增长、衰减或保持恒定。',
    variables: [
      { symbol: 'a₁', name: '数列首项', unit: '与各项相同' },
      { symbol: 'r', name: '公比（相邻两项的比）', unit: '无量纲' },
      { symbol: 'n', name: '正整数项号', unit: '项' },
      { symbol: 'aₙ', name: '第 n 项', unit: '与首项相同' },
    ],
    conditions: [
      '等比数列满足相邻两项的比为同一个常数 r；通项 aₙ=a₁rⁿ⁻¹ 对正整数 n 成立。',
      '可视化限定 a₁∈[1,8]、r∈[0.5,3]，并展示 n=1…8 的有限离散项；这些范围服务于交互清晰度，不是数学定义的限制。',
      'r>1 时数列逐项增长，0<r<1 时逐项衰减，r=1 时恒定；本专题不覆盖负公比。',
      '本专题只讨论通项与有限项可视化，不覆盖级数、无穷和、概率几何分布、复数或连续自变量；仍为草稿，未进行学科审校。',
    ],
    derivation: [
      '从首项 a₁ 开始，每向后一项都乘以同一个公比 r；经过 n−1 次相乘后得到 aₙ=a₁rⁿ⁻¹。',
      '当 r>1 时每次乘法使正项变大；当 0<r<1 时每次乘法使正项变小；r=1 时每项保持不变。',
      '动画将项号限制在正整数 n=1…8 的窗口内，逐项高亮当前项；窗口之外的项仍可按同一通项公式继续定义。',
    ],
    parameters: [
      { key: 'firstTerm', label: '首项 a₁', min: 1, max: 8, step: 1, initial: 3, unit: '' },
      { key: 'ratio', label: '公比 r', min: 0.5, max: 3, step: 0.5, initial: 2, unit: '' },
      { key: 'termCount', label: '项数 n', min: 1, max: 8, step: 1, initial: 6, unit: '项' },
    ],
    animationType: 'geometric-sequence-2d',
    difficulty: '基础',
    examples: [{ prompt: '等比数列首项为 3、公比为 2，求第 6 项。', answer: '96', explanation: 'a₆=3×2⁽⁶⁻¹⁾=3×32=96。' }],
    exercises: [{ id: 'senior-geometric-sequence-1', prompt: '等比数列首项为 2、公比为 3，求第 5 项。请输入数值。', answer: '162', explanation: 'a₅=2×3⁽⁵⁻¹⁾=2×81=162。' }],
    relatedTopics: ['senior-arithmetic-sequence', 'senior-exponential-function-growth'],
    curriculumTags: ['数列', '等比数列', '通项公式', '公比', '增长', '衰减'],
    textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
    sources: [curriculumSource, { label: 'OpenStax College Algebra 2e · Geometric Sequences', url: 'https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences', note: '核对 aₙ=a₁rⁿ⁻¹ 与正整数项号的数学参考；不用于教材映射或学科审校声明。' }],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'senior-exponential-function-growth',
    title: '指数函数增长与衰减图像',
    subject: 'math',
    stage: 'senior',
    grade: '高中（模块与年级待教材映射）',
    chapter: '函数与模型 · 指数函数',
    formulaLatex: 'y=a^x,\\quad a>0,\\ a\\ne 1',
    summary: '选择底数 a，沿有限的 x 区间观察 y=a^x 的增长或衰减图像、当前点和函数值；覆盖 0<a<1 与 a>1 两类合法底数。',
    variables: [
      { symbol: 'a', name: '指数函数底数', unit: '无量纲' },
      { symbol: 'x', name: '自变量（本动画图窗）', unit: '无量纲' },
      { symbol: 'y', name: '函数值 aˣ', unit: '无量纲' },
    ],
    conditions: [
      '指数函数的一般定义要求 a>0 且 a≠1；本动画用离散选项 a=0.25、0.5、0.75、2、3、4，排除非法底数与 a=1。',
      '图窗仅展示 x∈[−2,2] 的有限区间；这只是可视化范围，不是指数函数定义域的限制。',
      '对所有合法底数都有 y(0)=1 且 y>0；当 a>1 时 y=aˣ 严格递增，当 0<a<1 时严格递减。当前点随播放进度从 x=−2 移动到 x=2。',
      '年级、章节、教材版本与模块映射尚待核对；本条保持草稿状态，未进行学科审核。',
    ],
    derivation: [
      '对固定底数 a，按指数定义计算每个横坐标的函数值 y=aˣ；本图以连续采样点连成曲线。',
      '当 a>1 且 x₂>x₁ 时有 aˣ²>aˣ¹，曲线从左向右严格上升；当 0<a<1 时不等号方向相反，曲线严格下降。',
      '播放进度 p∈[0,1] 映射到 x=−2+4p，读数点同步显示当前 x 与 aˣ；进度边界分别对应图窗左右端。',
    ],
    parameters: [
      { key: 'base', label: '底数 a（增长/衰减）', min: 0.25, max: 4, step: 0.25, initial: 3, unit: '', choices: [
        { value: 0.25, label: '0.25（衰减）' },
        { value: 0.5, label: '0.5（衰减）' },
        { value: 0.75, label: '0.75（衰减）' },
        { value: 2, label: '2（增长）' },
        { value: 3, label: '3（增长）' },
        { value: 4, label: '4（增长）' },
      ] },
    ],
    animationType: 'exponential-function-2d',
    difficulty: '基础',
    examples: [{ prompt: '当 a=0.5、x=−2 时，指数函数 y=aˣ 的函数值是多少？', answer: '4', explanation: '代入 y=0.5⁻²=(1/2)⁻²=2²=4；虽然图像衰减，但函数值始终为正。' }],
    exercises: [{ id: 'senior-exponential-function-growth-1', prompt: '当底数 a=0.25、x=2 时，y=aˣ 等于多少？请输入数值。', answer: '0.0625', explanation: 'y=0.25²=0.0625。因为 0<a<1，x 增大时函数严格递减；a=1 不在可选底数中。' }],
    relatedTopics: ['linear-function', 'junior-quadratic-function'],
    curriculumTags: ['函数与模型', '指数函数', '增长', '衰减', '函数图像'],
    textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
    sources: [curriculumSource, { label: 'OpenStax College Algebra 2e · Graphs of Exponential Functions', url: 'https://openstax.org/books/college-algebra-2e/pages/6-2-graphs-of-exponential-functions', note: '增长、衰减图像及坐标特征的公开数学参考，不用于中国教材年级映射。' }],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  seniorPlaneVectorDotProductTopic,
  seniorComplexPlaneTopic,
  seniorEllipseStandardFormTopic,
  seniorEllipseEccentricityTopic,
  seniorEllipseFocusDirectrixTopic,
  seniorHyperbolaEccentricityTopic,
  seniorHyperbolaFocusDirectrixTopic,
  seniorHyperbolaStandardFormTopic,
  seniorParabolaStandardFormTopic,
  seniorParabolaLatusRectumTopic,
  seniorParabolaTangentTopic,
  seniorParabolaNormalTopic,
  seniorParabolaNormalsFromPointTopic,
  seniorParabolaTangentsFromPointTopic,
  seniorRightCylinderVolumeTopic,
  seniorRightCylinderSurfaceAreaTopic,
  seniorRightConeVolumeTopic,
  seniorRightConeSurfaceAreaTopic,
  seniorSphereVolumeTopic,
  seniorSphereSurfaceAreaTopic,
  seniorRegularTriangularPrismTopic,
  seniorRegularTetrahedronTopic,
  seniorSquarePyramidVolumeSurfaceAreaTopic,
  seniorSquarePyramidParallelSectionTopic,
  seniorSquarePyramidVolumeSlicingIntegralTopic,
  seniorSquarePyramidCircumsphereTopic,
  seniorSquarePyramidInsphereTopic,
  seniorQuadraticSecantTangentDerivativeTopic,
  seniorClassicalProbabilityDieTopic,
  seniorComplementaryEventsTopic,
  seniorDieUnionProbabilityTopic,
  seniorConditionalProbabilityUrnTopic,
  seniorIndependentEventsCoinTossesTopic,
  seniorTwoFairCoinHeadsBinomialTopic,
  seniorTwoFairCoinHeadsVarianceTopic,
  seniorThreeFairCoinHeadsBinomialTopic,
  seniorThreeFairCoinHeadsExpectedValueTopic,
  seniorThreeFairCoinHeadsVarianceTopic,
  seniorThreeFairCoinHeadsCumulativeTopic,
  seniorGeometricFirstHeadTopic,
  seniorNegativeBinomialSecondHeadTopic,
  seniorHypergeometricUrnRedCountTopic,
  seniorHypergeometricUrnRedCountExpectedValueTopic,
  seniorHypergeometricUrnRedCountVarianceTopic,
  seniorDieExpectedValueTopic,
  seniorDieVarianceStandardDeviationTopic,
  seniorTwoFairDiceSumDistributionTopic,
  seniorTwoFairDiceSumCumulativeTopic,
  seniorTwoFairDiceSumExpectedValueTopic,
  seniorTwoFairDiceSumVarianceTopic,
  seniorSampleVarianceStandardDeviationTopic,
  seniorSampleMeanStandardErrorTopic,
  seniorRiemannSumsLinearAreaTopic,
] satisfies Topic[];

export const seniorMathTopics: Topic[] = seniorMathTopicRecords.map((topic) => TopicSchema.parse(topic));
