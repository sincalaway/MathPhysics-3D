import { describe, expect, it } from 'vitest';
import { seniorMathDirectory } from './curriculum';
import { seniorMathTopics } from './topics';
import { arithmeticSequence, arithmeticSequenceSum, arithmeticTerm, exponentialValue, unitCircleCoordinates } from '../../lib/seniorMath';
import { dotProduct, vectorAngleDegrees } from '../../lib/planeVector';
import { quadraticSecantSlope, quadraticTangentSlope, quadraticTangentY, quadraticValue } from '../../lib/quadraticDerivative';
import { fairDieAtLeastProbability, fairDieComplementProbability } from '../../lib/classicalProbability';
import { conditionalUrnProbability, enumerateUrnOutcomes } from '../../lib/conditionalProbability';
import { independentFairCoinTossModel } from '../../lib/independentCoinTosses';
import { twoFairCoinHeadsDistribution } from '../../lib/twoFairCoinHeadsDistribution';
import { twoFairCoinHeadsVarianceModel } from '../../lib/twoFairCoinHeadsVariance';
import { threeFairCoinHeadsDistribution } from '../../lib/threeFairCoinHeadsDistribution';
import { threeFairCoinHeadsExpectedValueModel } from '../../lib/threeFairCoinHeadsExpectedValue';
import { threeFairCoinHeadsVarianceModel } from '../../lib/threeFairCoinHeadsVariance';
import { threeFairCoinHeadsCumulativeAt, threeFairCoinHeadsCumulativeModel } from '../../lib/threeFairCoinHeadsCumulative';
import { geometricFirstHeadDistribution } from '../../lib/geometricFirstHead';
import { fairSixSidedDieExpectedValueModel } from '../../lib/fairDieExpectedValue';
import { fairSixSidedDieVarianceStandardDeviationModel } from '../../lib/fairDieVarianceStandardDeviation';
import { fairTwoSixSidedDiceSumDistribution } from '../../lib/fairTwoDiceSumDistribution';
import { fairTwoSixSidedDiceSumCumulativeAt, fairTwoSixSidedDiceSumCumulativeDistribution } from '../../lib/fairTwoDiceSumCumulative';
import { fairTwoSixSidedDiceSumExpectedValueModel } from '../../lib/fairTwoDiceSumExpectedValue';
import { fairTwoSixSidedDiceSumVarianceModel } from '../../lib/fairTwoDiceSumVariance';
import { hypergeometricUrnRedCountDistribution } from '../../lib/hypergeometricUrnRedCount';
import { hypergeometricUrnRedCountExpectedValueModel } from '../../lib/hypergeometricUrnRedCountExpectedValue';
import { hypergeometricUrnRedCountVarianceModel } from '../../lib/hypergeometricUrnRedCountVariance';

const officialNotice = 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html';

describe('阶段四高中数学主题内容', () => {
  it('路线精选目录数量准确且不作全国统一年级映射', () => {
    expect(seniorMathDirectory.firstSet).toHaveLength(53);
    expect(seniorMathDirectory.firstSet).toContain('概率：三次独立公平抛硬币正面次数的二项分布');
    expect(seniorMathDirectory.firstSet).toContain('概率：三次独立公平抛硬币正面次数的理论期望值');
    expect(seniorMathDirectory.firstSet).toContain('概率：公平硬币首次正面等待时间的几何分布');
    expect(seniorMathDirectory.firstSet).toContain('概率：公平硬币第二次正面等待时间的负二项分布');
    expect(seniorMathDirectory.firstSet).toContain('概率：3 红 2 蓝无放回抽 2 球的超几何分布');
    expect(seniorMathDirectory.firstSet).toContain('概率：3 红 2 蓝无放回抽 2 球红球数的期望值');
    expect(seniorMathDirectory.firstSet).toContain('统计：固定整数样本的样本方差与样本标准差');
    expect(seniorMathDirectory.firstSet).toContain('统计：固定整数样本的样本均值标准误估计');
    expect(seniorMathDirectory.firstSet).toEqual([
      '三角函数：单位圆表示',
      '数列：等差通项与前 n 项和',
      '数列：等比通项与增长/衰减',
      '函数与模型：指数函数增长与衰减图像',
      '平面向量：坐标与数量积',
      '复数：代数形式与复平面',
      '圆锥曲线：椭圆标准方程与焦点',
      '圆锥曲线：椭圆离心率与扁圆程度',
      '圆锥曲线：椭圆焦点—准线距离比与离心率',
      '圆锥曲线：双曲线离心率与半轴比关系',
      '圆锥曲线：双曲线标准方程与焦点',
      '圆锥曲线：双曲线焦点—准线距离比与离心率',
      '圆锥曲线：抛物线标准方程与焦点',
      '圆锥曲线：标准抛物线通径长度',
      '圆锥曲线：标准抛物线切线方程与切点参数',
      '圆锥曲线：标准抛物线法线方程与切点参数',
      '圆锥曲线：给定平面点作抛物线的法线',
      '圆锥曲线：给定点作标准抛物线切线的条数与参数',
      '立体几何：直圆柱底面积与体积',
      '立体几何：直圆柱侧面积与表面积',
      '立体几何：直圆锥体积与同底同高圆柱',
      '立体几何：直圆锥侧面积与表面积',
      '立体几何：球体积与半径三次方关系',
      '立体几何：正四面体的表面积、高与体积',
      '立体几何：正四棱锥的体积与表面积',
      '立体几何：正四棱锥截面积积分求体积',
      '立体几何：正四棱锥的外接球',
      '立体几何：正四棱锥的内切球',
      '函数与导数：二次函数割线趋近切线与导数',
      '概率：等可能有限样本空间与事件概率',
      '概率：互补事件与补事件概率',
      '概率：两事件的并与概率加法',
      '概率：无放回抽球的条件概率',
      '概率：两次公平硬币投掷中的独立事件',
      '概率：两次独立公平抛硬币正面次数的二项分布',
      '概率：两次独立公平抛硬币正面次数的方差与标准差',
      '概率：三次独立公平抛硬币正面次数的二项分布',
      '概率：三次独立公平抛硬币正面次数的理论期望值',
      '概率：三次独立公平抛硬币正面次数的理论方差与标准差',
      '概率：三次独立公平抛硬币正面次数的累积分布函数',
      '概率：公平硬币首次正面等待时间的几何分布',
      '概率：公平硬币第二次正面等待时间的负二项分布',
      '概率：3 红 2 蓝无放回抽 2 球的超几何分布',
      '概率：3 红 2 蓝无放回抽 2 球红球数的期望值',
      '概率：3 红 2 蓝无放回抽 2 球红球数的方差与标准差',
      '概率：离散随机变量的期望值（公平六面骰）',
      '概率：离散随机变量的方差与标准差（公平六面骰）',
      '概率：两枚公平六面骰点数和的离散概率分布',
      '概率：两枚公平六面骰点数和的累积分布函数',
      '概率：两枚公平六面骰点数和的期望值',
      '概率：两枚公平六面骰点数和的方差与标准差',
      '统计：固定整数样本的样本方差与样本标准差',
      '统计：固定整数样本的样本均值标准误估计',
    ]);
    expect(seniorMathDirectory.note).toContain('不把主题绑定到全国统一的年级');
    expect(seniorMathDirectory.laterAreas[0]).toContain('已开始：椭圆离心率');
    expect(seniorMathDirectory.laterAreas[1]).toContain('固定整数样本的样本均值标准误估计');
    expect(seniorMathDirectory.laterAreas[2]).toContain('左右黎曼和');
  });

  it('高中数学记录保持草稿状态并覆盖课程或公式来源', () => {
    expect(seniorMathTopics).toHaveLength(57);
    expect(seniorMathTopics.map((topic) => topic.id)).toEqual([
      'senior-unit-circle-trigonometry',
      'senior-arithmetic-sequence',
      'senior-geometric-sequence',
      'senior-exponential-function-growth',
      'senior-plane-vector-dot-product',
      'senior-complex-plane',
      'senior-ellipse-standard-form',
      'senior-ellipse-eccentricity',
      'senior-ellipse-focus-directrix-eccentricity',
      'senior-hyperbola-eccentricity',
      'senior-hyperbola-focus-directrix-eccentricity',
      'senior-hyperbola-standard-form',
      'senior-parabola-standard-form',
      'senior-parabola-latus-rectum',
      'senior-parabola-tangent-equation',
      'senior-parabola-normal-equation',
      'senior-parabola-normals-from-point',
      'senior-parabola-tangents-from-point',
      'senior-right-cylinder-volume',
      'senior-right-cylinder-surface-area',
      'senior-right-cone-volume',
      'senior-right-cone-surface-area',
      'senior-sphere-volume',
      'senior-sphere-surface-area',
      'senior-regular-triangular-prism',
      'senior-regular-tetrahedron',
      'senior-square-pyramid-volume-surface-area',
      'senior-square-pyramid-parallel-section',
      'senior-square-pyramid-volume-slicing-integral',
      'senior-square-pyramid-circumsphere',
      'senior-square-pyramid-insphere',
      'senior-quadratic-secant-tangent-derivative',
      'senior-classical-probability-die',
      'senior-complementary-events-die',
      'senior-die-union-probability',
      'senior-conditional-probability-urn',
      'senior-independent-events-coin-tosses',
      'senior-two-fair-coin-heads-binomial',
      'senior-two-fair-coin-heads-variance',
      'senior-three-fair-coin-heads-binomial',
      'senior-three-fair-coin-heads-expected-value',
      'senior-three-fair-coin-heads-variance',
      'senior-three-fair-coin-heads-cumulative',
      'senior-geometric-first-head',
      'senior-negative-binomial-second-head',
      'senior-hypergeometric-urn-red-count',
      'senior-hypergeometric-urn-red-count-expected-value',
      'senior-hypergeometric-urn-red-count-variance',
      'senior-die-expected-value',
      'senior-die-variance-standard-deviation',
      'senior-two-fair-dice-sum-distribution',
      'senior-two-fair-dice-sum-cumulative',
      'senior-two-fair-dice-sum-expected-value',
      'senior-two-fair-dice-sum-variance',
      'senior-sample-variance-standard-deviation-fixed-integer-data',
      'senior-standard-error-fixed-integer-sample',
      'senior-riemann-sums-linear-area',
    ]);
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('geometric-sequence-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('two-fair-coin-heads-variance-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('three-fair-coin-heads-binomial-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('three-fair-coin-heads-expected-value-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('three-fair-coin-heads-variance-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('three-fair-coin-heads-cumulative-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('geometric-first-head-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('negative-binomial-second-head-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-hypergeometric-urn-red-count-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-hypergeometric-urn-red-count-expected-value-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-hypergeometric-urn-red-count-variance-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('ellipse-eccentricity-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('ellipse-focus-directrix-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('hyperbola-eccentricity-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('hyperbola-focus-directrix-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('parabola-latus-rectum-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-square-pyramid-circumsphere-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-square-pyramid-insphere-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-square-pyramid-slicing-integral-2d');
    expect(seniorMathTopics.map((topic) => topic.animationType)).toContain('senior-riemann-sums-linear-area-2d');
    for (const topic of seniorMathTopics) {
      expect(topic.stage).toBe('senior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      if (topic.id === 'senior-regular-tetrahedron') {
        expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
          'https://mathworld.wolfram.com/RegularTetrahedron.html',
          'https://uniskills.library.curtin.edu.au/numeracy/geometry-and-trigonometry/surface-area-volume-density/',
        ]));
      } else if (topic.id === 'senior-square-pyramid-volume-surface-area') {
        expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
          'https://mathworld.wolfram.com/SquarePyramid.html',
          'https://www.mathwords.com/s/square_pyramid.htm',
          'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing',
        ]));
      } else if (topic.id === 'senior-square-pyramid-circumsphere') {
        expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
          'https://mathworld.wolfram.com/SquarePyramid.html',
          'https://www.mathwords.com/s/square_pyramid.htm',
        ]));
      } else if (topic.id === 'senior-square-pyramid-insphere') {
        expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
          'https://mathworld.wolfram.com/SlantHeight.html',
          'https://reference.wolfram.com/language/ref/Insphere.html',
        ]));
      } else if (topic.id === 'senior-square-pyramid-volume-slicing-integral') {
        expect(topic.sources.map((source) => source.url)).toContain('https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing');
      } else if (topic.id === 'senior-riemann-sums-linear-area') {
        expect(topic.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
          'https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas',
          'https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral',
        ]));
      } else {
        expect(topic.sources.some((source) => source.url === officialNotice)).toBe(true);
      }
      expect(topic.exercises.length).toBeGreaterThan(0);
      expect(topic.conditions.length).toBeGreaterThan(0);
      expect(topic.derivation.length).toBeGreaterThan(0);
    }
  });

  it('指数函数模型遵守一般底数边界并覆盖增长、衰减演示数值', () => {
    expect(exponentialValue(2, 3)).toBe(8);
    expect(exponentialValue(3, -2)).toBeCloseTo(1 / 9, 12);
    expect(exponentialValue(4, 0)).toBe(1);
    expect(exponentialValue(0.25, 2)).toBeCloseTo(0.0625, 12);
    expect(exponentialValue(0.5, -2)).toBe(4);
    expect(() => exponentialValue(0, 2)).toThrow(RangeError);
    expect(() => exponentialValue(1, 2)).toThrow(RangeError);
    expect(() => exponentialValue(-2, 2)).toThrow(RangeError);
    const exponential = seniorMathTopics.find((topic) => topic.id === 'senior-exponential-function-growth')!;
    expect(exponential.conditions.join(' ')).toContain('a>0 且 a≠1');
    expect(exponential.conditions.join(' ')).toContain('a=0.25、0.5、0.75、2、3、4');
    expect(exponential.reviewStatus).toBe('draft');
    expect(exponential.lastReviewed).toBeNull();
    expect(exponential.parameters[0]).toMatchObject({ key: 'base', label: '底数 a（增长/衰减）', min: 0.25, max: 4, step: 0.25, initial: 3, unit: '' });
    expect(exponential.parameters[0].choices?.map((choice) => choice.value)).toEqual([0.25, 0.5, 0.75, 2, 3, 4]);
    expect(exponential.parameters[0].choices?.map((choice) => choice.value)).not.toContain(1);
  });

  it('单位圆角度制、等差数列和等比数列数值自洽', () => {
    expect(unitCircleCoordinates(0)).toEqual({ x: 1, y: 0 });
    expect(unitCircleCoordinates(90)).toEqual({ x: 0, y: 1 });
    expect(unitCircleCoordinates(180)).toEqual({ x: -1, y: 0 });
    expect(arithmeticTerm(3, 2, 6)).toBe(13);
    expect(arithmeticSequence(3, 2, 6)).toEqual([3, 5, 7, 9, 11, 13]);
    expect(arithmeticSequenceSum(3, 13, 6)).toBe(48);
    expect(arithmeticSequenceSum(2, 14, 5)).toBe(40);
    const geometric = seniorMathTopics.find((topic) => topic.id === 'senior-geometric-sequence');
    expect(geometric?.formulaLatex).toContain('a_n=a_1r^{n-1}');
    expect(geometric?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'firstTerm', min: 1, max: 8, initial: 3 }),
      expect.objectContaining({ key: 'ratio', min: 0.5, max: 3, initial: 2 }),
      expect.objectContaining({ key: 'termCount', min: 1, max: 8, initial: 6 }),
    ]));
    expect(geometric?.conditions.join(' ')).toContain('不覆盖级数、无穷和、概率几何分布、复数或连续自变量');
    expect(geometric?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences');
    expect(seniorMathTopics.map((topic) => topic.exercises[0].answer)).toEqual(['1', '40', '162', '0.0625', '1', '2', '(−4,0)，(4,0)', '5/6', 'F=(0,2)，准线 y=8；D=(3,8)，PF=3，PD=6，PF/PD=1/2=e', '2', 'F=(0,4)，准线 y=1；PF=6，PD=3，PF/PD=2=e', '(−5,0)，(5,0)', '(0,5)', '端点 (−6,3)、(6,3)；长度 12', 'p=2，T=(8,−8)，切线 x+2y+8=0；代入后为 (y+8)²=0。', 'p=2，T=(8,−8)，法线 y−2x+24=0。', '−1,0,1', 't=0；切线 x=0，是顶点处竖直切线，不是水平线。', '4π cm³', '8π cm²', '12π cm³', '15π cm²', '36π cm³', '36π cm²', '24√3 cm³', '16√3 cm²', '96 cm²', '9 cm²', '48 cm³', '在底面上（z=0）', '1.5 cm', '6.5', '1/2', '1/2', '2/3', '1/4', '1/2', '1/4', '1/2', '1/8', '3/2', '3/4', '7/8', '1/8', '5/16', '3/10', '6/5', '9/25', '不是', '35/12', '1/9', '13/18', '7', '35/6', 's²=1，s=1', '3/√3 u=√3 u≈1.7321 u', '1.5']);
  });

  it('标准抛物线通径专题推导两种正向标准位置并保持草稿状态', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-parabola-latus-rectum');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('parabola-latus-rectum-2d');
    expect(topic?.formulaLatex).toContain('L=4p');
    expect(topic?.conditions.join(' ')).toContain('不扩展到平移、旋转、左/下开口或一般焦点弦');
    expect(topic?.derivation.join(' ')).toContain('端点为 (−2p,p)、(2p,p)，长度仍为 4p');
    expect(topic?.exercises[0].answer).toBe('端点 (−6,3)、(6,3)；长度 12');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('标准抛物线切线专题覆盖两种方向、参数定义域和来源边界', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-parabola-tangent-equation');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('parabola-tangent-2d');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['p', 'orientation']);
    expect(topic?.formulaLatex).toContain('x-ty+pt^2=0');
    expect(topic?.formulaLatex).toContain('y-tx+pt^2=0');
    expect(topic?.conditions.join(' ')).toContain('p>0 与 t∈R');
    expect(topic?.conditions.join(' ')).toContain('不扩展到平移、旋转、左/下开口或一般圆锥');
    expect(topic?.conditions.join(' ')).toContain('水平情形的切线 x=ty−pt² 代入 y²=4px');
    expect(topic?.conditions.join(' ')).toContain('竖直情形的切线 y=tx−pt² 代入 x²=4py');
    expect(topic?.derivation.join(' ')).toContain('(y−2pt)²=0');
    expect(topic?.derivation.join(' ')).toContain('(x−2pt)²=0');
    expect(topic?.sources.map((source) => source.url)).toContain(officialNotice);
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('二次函数割线专题明确差商边界、极限目标与切线模型', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-quadratic-secant-tangent-derivative');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('quadratic-secant-tangent-2d');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '切点横坐标 a', min: -4, max: 4, step: 0.1, initial: 1, unit: '坐标单位' },
      { key: 'h', label: '割线步长 h（含 0 的极限目标）', min: -2, max: 2, step: 0.1, initial: 1, unit: '坐标单位' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('h=0 不计算差商');
    expect(topic?.conditions.join(' ')).toContain('f′(a)=lim(h→0)(2a+h)=2a');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative');
    expect(quadraticValue(3)).toBe(9);
    expect(quadraticSecantSlope(3, 0.5)).toBe(6.5);
    expect(quadraticTangentSlope(3)).toBe(6);
    expect(quadraticTangentY(3, 4)).toBe(15);
    expect(() => quadraticSecantSlope(3, 0)).toThrow(RangeError);
    expect(() => quadraticSecantSlope(Number.NaN, 1)).toThrow(RangeError);
  });
  it('数量积专题保持边界声明、来源和默认例题自洽', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-plane-vector-dot-product');
    expect(topic).toBeDefined();
    expect(topic?.parameters).toHaveLength(4);
    expect(topic?.parameters.every((parameter) => parameter.min === -5 && parameter.max === 5 && parameter.step === 1)).toBe(true);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      officialNotice,
      'https://openstax.org/books/precalculus-2e/pages/8-8-vectors',
      'https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product',
    ]);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.formulaLatex).toContain('\\vec u');
    expect(topic?.formulaLatex).toContain('\\vec v');
    expect(topic?.formulaLatex).not.toContain('\v');
    expect(topic?.conditions.join(' ')).toContain('分量形式 u·v=ac+bd');
    expect(dotProduct({ x: 1, y: 2 }, { x: 3, y: -1 })).toBe(1);
    expect(vectorAngleDegrees({ x: 0, y: 0 }, { x: 1, y: 0 })).toBeNull();
    expect(topic?.conditions.join(' ')).toContain('零向量');
  });

  it('复数专题区分虚部系数与虚数项，并明确共轭、模长及演示范围', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-complex-plane');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('complex-plane-2d');
    expect(topic?.parameters).toEqual([
      { key: 'real', label: '实部 a', min: -5, max: 5, step: 1, initial: 3, unit: '' },
      { key: 'imaginary', label: '虚部 b', min: -5, max: 5, step: 1, initial: 4, unit: '' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('a 是实部，b 是虚部');
    expect(topic?.derivation.join(' ')).toContain('虚部是系数 b，而不是 bi');
    expect(topic?.conditions.join(' ')).toContain('不是复数或实部、虚部的定义域限制');
    expect(topic?.conditions.join(' ')).toContain('零复数单独分类');
    expect(topic?.formulaLatex).toContain('i^2=-1');
    expect(topic?.formulaLatex).toContain('a^2+b^2');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.exercises).toHaveLength(1);
  });

  it('椭圆专题声明标准位置方程、焦点关系、圆边界与课程审核状态', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-ellipse-standard-form');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('ellipse-standard-form-2d');
    expect(topic?.formulaLatex).toContain('c^2=a^2-b^2');
    expect(topic?.formulaLatex).toContain('PF_1+PF_2=2a');
    expect(topic?.parameters).toEqual([
      { key: 'minor', label: '短半轴 b', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
      { key: 'orientation', label: '长轴方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平长轴' }, { value: 1, label: '竖直长轴' }] },
    ]);
    expect(topic?.conditions.join(' ')).toContain('中心在原点');
    expect(topic?.conditions.join(' ')).toContain('b=a');
    expect(topic?.conditions.join(' ')).toContain('有限演示取值');
    expect(topic?.sources.map((source) => source.url)).toContain('https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.02%3A_The_Ellipse');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.exercises[0].answer).toBe('(−4,0)，(4,0)');
  });

  it('双曲线专题同时列出两方向标准式、焦点与渐近线且不排序半轴', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-hyperbola-standard-form');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('hyperbola-standard-form-2d');
    expect(topic?.formulaLatex).toContain('\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1');
    expect(topic?.formulaLatex).toContain('\\frac{y^2}{a^2}-\\frac{x^2}{b^2}=1');
    expect(topic?.formulaLatex).toContain('c^2=a^2+b^2');
    expect(topic?.formulaLatex).toContain('|PF_1-PF_2|=2a');
    expect(topic?.parameters.slice(0, 2)).toEqual([
      { key: 'major', label: '半实轴 a', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
      { key: 'conjugate', label: '半共轭轴 b', min: 1, max: 5, step: 1, initial: 4, unit: '坐标单位' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('不要求 a≥b 或 b≥a');
    expect(topic?.conditions.join(' ')).toContain('|PF₁−PF₂|=2a');
    expect(topic?.conditions.join(' ')).toContain('y=±(b/a)x');
    expect(topic?.conditions.join(' ')).toContain('y=±(a/b)x');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.exercises[0].answer).toBe('(−5,0)，(5,0)');
  });

  it('抛物线专题限定原点标准位置、两种正向开口和焦准线定义', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-parabola-standard-form');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('parabola-standard-form-2d');
    expect(topic?.formulaLatex).toContain('y^2=4px');
    expect(topic?.formulaLatex).toContain('x^2=4py');
    expect(topic?.formulaLatex).toContain('\\text{准线}');
    expect(topic?.formulaLatex).toContain('\\quad');
    expect(topic?.formulaLatex).not.toContain('\t');
    expect(topic?.parameters[0].label).toBe('顶点到焦点距离 p');
    expect(topic?.conditions.join(' ')).toContain('顶点在原点');
    expect(topic?.conditions.join(' ')).toContain('焦点为 (p,0)');
    expect(topic?.conditions.join(' ')).toContain('准线为 x=−p');
    expect(topic?.conditions.join(' ')).toContain('仅作可视化演示');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(topic?.exercises[0].answer).toBe('(0,5)');
  });

  it('古典概率主题明确公平骰等可能条件、样本空间与有利结果计数', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-classical-probability-die');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('classical-probability-die-2d');
    expect(topic?.formulaLatex).toContain('P(A)=\\frac{|A|}{|Ω|}');
    expect(topic?.parameters).toEqual([{ key: 'threshold', label: '事件阈值 k（点数 ≥ k）', min: 1, max: 6, step: 1, initial: 5, unit: '点' }]);
    expect(topic?.conditions.join(' ')).toContain('六个结果 1、2、3、4、5、6 等可能');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(fairDieAtLeastProbability(5)).toMatchObject({ eventOutcomes: [5, 6], favorableCount: 2, totalCount: 6, reducedFraction: '1/3' });
    expect(fairDieAtLeastProbability(1).probability).toBe(1);
  });

  it('互补事件专题由样本空间分割推导补概率公式并保留审核边界', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-complementary-events-die');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('complementary-events-die-2d');
    expect(topic?.formulaLatex).toContain('P(A^c)=1-P(A)');
    expect(topic?.conditions.join(' ')).toContain('A∪Aᶜ=Ω');
    expect(topic?.conditions.join(' ')).toContain('不扩展到偏骰、条件概率、多次投掷');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/college-algebra-2e/pages/9-7-probability');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(fairDieComplementProbability(5)).toMatchObject({ complementOutcomes: [1, 2, 3, 4], eventFavorableCount: 2, complementFavorableCount: 4, totalCount: 6, eventReducedFraction: '1/3', complementReducedFraction: '2/3' });
    expect(fairDieComplementProbability(1).complementReducedFraction).toBe('0/1');
  });

  it('两事件并集专题区分一般加法、互斥简化与公平骰等可能计数', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-die-union-probability');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('die-union-probability-2d');
    expect(topic?.formulaLatex).toContain('P(A\\cup B)=P(A)+P(B)-P(A\\cap B)');
    expect(topic?.conditions.join(' ')).toContain('互斥不等于互补');
    expect(topic?.conditions.join(' ')).toContain('等可能计数除以 6 只适用于本主题设定的公平六面骰');
    expect(topic?.parameters[0].choices?.map((choice) => choice.value)).toEqual([0, 1, 2, 3]);
    expect(topic?.exercises[0].answer).toBe('2/3');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });


  it('独立事件专题限定两次公平投掷模型并核对四结果乘法判据', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-independent-events-coin-tosses');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('independent-events-coin-tosses-2d');
    expect(topic?.formulaLatex).toContain('P(A\\cap B)=P(A)P(B)');
    expect(topic?.conditions.join(' ')).toContain('两次投掷相互独立');
    expect(topic?.conditions.join(' ')).toContain('不模拟硬币偏差、相关投掷');
    expect(topic?.conditions.join(' ')).toContain('P(B|A)=1/2 而 P(B)=2/5');
    const urnOutcomes = enumerateUrnOutcomes();
    expect(urnOutcomes.filter((outcome) => outcome.secondColor === 'blue')).toHaveLength(8);
    expect(urnOutcomes).toHaveLength(20);
    expect(conditionalUrnProbability('red').conditionalProbability).toBe('6/12 = 1/2');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    const result = independentFairCoinTossModel();
    expect(result.sampleSpace.map(({ id }) => id)).toEqual(['HH', 'HT', 'TH', 'TT']);
    expect(result.probabilityA).toBe('2/4 = 1/2');
    expect(result.probabilityB).toBe('2/4 = 1/2');
    expect(result.probabilityIntersection).toBe('1/4');
    expect(result.probabilityProduct).toBe('1/2 × 1/2 = 1/4');
    expect(result.conditionalProbabilityBGivenA).toBe('1/2');
    expect(result.independent).toBe(true);
  });

  it('两次公平抛硬币正面次数模型按二项公式得到1、2、1与1/4、1/2、1/4', () => {
    const model = twoFairCoinHeadsDistribution();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-two-fair-coin-heads-binomial');
    expect(model.sampleSpace.map(({ id }) => id)).toEqual(['HH', 'HT', 'TH', 'TT']);
    expect(model.outcomes.map(({ favorableCount, probabilityLabel }) => ({ favorableCount, probabilityLabel }))).toEqual([{ favorableCount: 1, probabilityLabel: '1/4' }, { favorableCount: 2, probabilityLabel: '1/2' }, { favorableCount: 1, probabilityLabel: '1/4' }]);
    expect(model.totalProbabilityLabel).toBe('1/4 + 1/2 + 1/4 = 1');
    expect(topic?.formulaLatex).toContain('\\binom{2}{k}(1/2)^2');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution');
    expect(topic?.sources.map((source) => source.url)).toContain('https://online.stat.psu.edu/stat414/Lesson10.html');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('两次公平抛硬币正面次数方差模型与二项方差公式一致并保持草稿', () => {
    const model = twoFairCoinHeadsVarianceModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-two-fair-coin-heads-variance');
    expect(model.outcomes.map(({ varianceContributionLabel }) => varianceContributionLabel)).toEqual(['1/4', '0', '1/4']);
    expect(model.mean).toBe(1);
    expect(model.variance).toBe(0.5);
    expect(model.standardDeviation).toBeCloseTo(Math.sqrt(2) / 2, 12);
    expect(topic?.animationType).toBe('two-fair-coin-heads-variance-2d');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('三次公平抛硬币正面次数模型按二项公式得到1、3、3、1与1/8、3/8、3/8、1/8', () => {
    const model = threeFairCoinHeadsDistribution();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-three-fair-coin-heads-binomial');
    expect(model.sampleSpace).toHaveLength(8);
    expect(model.outcomes.map(({ favorableCount, probabilityLabel }) => ({ favorableCount, probabilityLabel }))).toEqual([
      { favorableCount: 1, probabilityLabel: '1/8' },
      { favorableCount: 3, probabilityLabel: '3/8' },
      { favorableCount: 3, probabilityLabel: '3/8' },
      { favorableCount: 1, probabilityLabel: '1/8' },
    ]);
    expect(topic?.formulaLatex).toContain('\\binom{3}{k}(1/2)^3');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('三次公平抛硬币期望主题按概率加权得到3/2并与np交叉核对', () => {
    const model = threeFairCoinHeadsExpectedValueModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-three-fair-coin-heads-expected-value');
    expect(topic?.animationType).toBe('three-fair-coin-heads-expected-value-2d');
    expect(topic?.relatedTopics).toContain('senior-three-fair-coin-heads-binomial');
    expect(topic?.conditions.join(' ')).toContain('并非一次三次投掷的可能正面数');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.outcomes.map(({ contributionLabel }) => contributionLabel)).toEqual(['0', '3/8', '3/4', '3/8']);
    expect(model.expectedValueLabel).toBe('12/8 = 3/2 = 1.5');
    expect(model.binomialExpectedValueLabel).toBe('3 × 1/2 = 3/2');
    expect(model.isExpectedValueSingleOutcome).toBe(false);
  });

  it('三次公平抛硬币方差模型按四组平方离差得到3/4并开方', () => {
    const model = threeFairCoinHeadsVarianceModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-three-fair-coin-heads-variance');
    expect(topic?.animationType).toBe('three-fair-coin-heads-variance-2d');
    expect(topic?.relatedTopics).toContain('senior-three-fair-coin-heads-expected-value');
    expect(topic?.conditions.join(' ')).toContain('不使用样本方差的 n−1 分母');
    expect(model.meanLabel).toBe('3/2');
    expect(model.outcomes.map(({ probabilityLabel, varianceContributionLabel }) => [probabilityLabel, varianceContributionLabel])).toEqual([
      ['1/8', '9/32'], ['3/8', '3/32'], ['3/8', '3/32'], ['1/8', '9/32'],
    ]);
    expect(model.varianceLabel).toBe('24/32 = 3/4 = 0.75');
    expect(model.binomialVarianceLabel).toBe('3 × 1/2 × 1/2 = 3/4');
    expect(model.standardDeviationLabel).toBe('√(3/4) = √3/2 ≈ 0.8660');
    expect(model.isMeanPossibleOutcome).toBe(false);
    expect(model.isStandardDeviationPossibleOutcome).toBe(false);
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['3/4', '√3/2', '9/32', '1']);
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('三次公平抛硬币CDF从既有PMF累计并在整数阈值处右连续', () => {
    const model = threeFairCoinHeadsCumulativeModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-three-fair-coin-heads-cumulative');
    expect(topic?.animationType).toBe('three-fair-coin-heads-cumulative-2d');
    expect(topic?.formulaLatex).toContain('F(x)=P(X\\le x)');
    expect(topic?.relatedTopics).toContain('senior-three-fair-coin-heads-binomial');
    expect(topic?.sources.map((source) => source.url)).toContain('https://online.stat.psu.edu/stat414/Lesson07.html');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.segments.map(({ intervalLabel, probabilityLabel }) => [intervalLabel, probabilityLabel])).toEqual([
      ['x<0', '0'], ['0≤x<1', '1/8'], ['1≤x<2', '1/2'], ['2≤x<3', '7/8'], ['x≥3', '1'],
    ]);
    expect([0, 1, 2, 3].map((x) => threeFairCoinHeadsCumulativeAt(x).probabilityLabel)).toEqual(['1/8', '1/2', '7/8', '1']);
    expect(threeFairCoinHeadsCumulativeAt(2.5).probabilityLabel).toBe('7/8');
  });

  it('公平硬币几何等待时间以首次正面编号为变量并明确保留无限尾部', () => {
    const model = geometricFirstHeadDistribution();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-geometric-first-head');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('geometric-first-head-2d');
    expect(topic?.formulaLatex).toContain('P(T=k)');
    expect(topic?.conditions.join(' ')).toContain('支持集为 1,2,3,…');
    expect(topic?.conditions.join(' ')).toContain('P(T>6)=1/64');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution');
    expect(model.outcomes[2]).toMatchObject({ trials: 3, eventPath: 'TTH', probabilityLabel: '1/8', cumulativeProbabilityLabel: '7/8', tailProbabilityLabel: '1/8' });
    expect(model.remainingTail.probabilityLabel).toBe('1/64');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('公平六面骰方差与标准差模型使用精确理论分布量和正确单位', () => {
    const model = fairSixSidedDieVarianceStandardDeviationModel();
    expect(model.mean).toBe(3.5);
    expect(model.outcomes.map((outcome) => outcome.contributionLabel)).toEqual(['25/24', '9/24', '1/24', '1/24', '9/24', '25/24']);
    expect(model.variance).toBeCloseTo(35 / 12, 12);
    expect(model.varianceLabel).toBe('35/12 ≈ 2.9167');
    expect(model.standardDeviation).toBeCloseTo(Math.sqrt(35 / 12), 12);
    expect(model.standardDeviationLabel).toBe('√(35/12) ≈ 1.7078');
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-die-variance-standard-deviation');
    expect(topic?.conditions.join(' ')).toContain('理论分布量');
    expect(topic?.conditions.join(' ')).toContain('不声称 X 服从正态分布');
    expect(topic?.variables.find((variable) => variable.symbol === 'Var(X)')?.unit).toBe('点数²');
    expect(topic?.variables.find((variable) => variable.symbol === 'σ')?.unit).toBe('点数');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
  it('公平六面骰期望值对六个等可能结果逐项加权，并保留长期平均边界', () => {
    const model = fairSixSidedDieExpectedValueModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-die-expected-value');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('fair-die-expected-value-2d');
    expect(topic?.parameters).toEqual([]);
    expect(topic?.formulaLatex).toContain('\\sum_{x=1}^{6}xP(X=x)');
    expect(topic?.conditions.join(' ')).toContain('长期平均');
    expect(topic?.conditions.join(' ')).toContain('不保证有限次数的平均恰好为 3.5');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.outcomes.map(({ value, probabilityLabel, contributionLabel }) => ({ value, probabilityLabel, contributionLabel }))).toEqual([
      { value: 1, probabilityLabel: '1/6', contributionLabel: '1/6' },
      { value: 2, probabilityLabel: '1/6', contributionLabel: '2/6' },
      { value: 3, probabilityLabel: '1/6', contributionLabel: '3/6' },
      { value: 4, probabilityLabel: '1/6', contributionLabel: '4/6' },
      { value: 5, probabilityLabel: '1/6', contributionLabel: '5/6' },
      { value: 6, probabilityLabel: '1/6', contributionLabel: '6/6' },
    ]);
    expect(model.expectedValueNumerator).toBe(21);
    expect(model.expectedValueDenominator).toBe(6);
    expect(model.expectedValue).toBe(3.5);
    expect(model.isExpectedValueSingleOutcome).toBe(false);
  });

  it('两枚公平骰和分布与36个有序结果、概率质量和教材来源自洽', () => {
    const model = fairTwoSixSidedDiceSumDistribution();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-two-fair-dice-sum-distribution');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('fair-two-dice-sum-distribution-2d');
    expect(topic?.formulaLatex).toContain('N_s}{36}');
    expect(topic?.conditions.join(' ')).toContain('36 个有序骰面组合等可能');
    expect(topic?.conditions.join(' ')).toContain('不扩展至不公平骰、更多骰子或抽样推断');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable');
    expect(topic?.relatedTopics).toContain('senior-die-expected-value');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.outcomes.map(({ favorableOutcomeCount }) => favorableOutcomeCount)).toEqual([1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]);
    expect(model.totalProbabilityLabel).toBe('36/36 = 1');
  });

  it('两枚公平骰点数和CDF按36个有序结果累计，并核对阈值、来源和边界', () => {
    const model = fairTwoSixSidedDiceSumCumulativeDistribution();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-two-fair-dice-sum-cumulative');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('fair-two-dice-sum-cumulative-2d');
    expect(topic?.formulaLatex).toContain('F(x)=P(S\\le x)');
    expect(topic?.conditions.join(' ')).toContain('公平和独立是模型前提');
    expect(topic?.conditions.join(' ')).toContain('F(6.5)=F(6)=15/36=5/12');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review');
    expect(topic?.relatedTopics).toContain('senior-two-fair-dice-sum-distribution');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.outcomes.map(({ cumulativeOrderedOutcomeCount }) => cumulativeOrderedOutcomeCount)).toEqual([1, 3, 6, 10, 15, 21, 26, 30, 33, 35, 36]);
    expect(model.totalProbabilityLabel).toBe('36/36 = 1');
    expect(fairTwoSixSidedDiceSumCumulativeAt(6.5).probabilityLabel).toBe('5/12');
    expect(topic?.exercises[0].answer).toBe('13/18');
  });

  it('两骰点数和期望值复用精确概率分布，逐项加权得到252/36=7并保持草稿', () => {
    const model = fairTwoSixSidedDiceSumExpectedValueModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-two-fair-dice-sum-expected-value');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('fair-two-dice-sum-expected-value-2d');
    expect(topic?.formulaLatex).toContain('E(S)=\\sum_{s=2}^{12}sP(S=s)');
    expect(topic?.conditions.join(' ')).toContain('36 个有序骰面组合等可能');
    expect(topic?.conditions.join(' ')).toContain('这不表示每次投掷都得到 7');
    expect(topic?.conditions.join(' ')).toContain('教材版本、模块及年级映射仍待逐项核对');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.sources.some((source) => source.note?.includes('本主题两骰完整计数和 E(S)=7 为项目基于 36 个有序结果自行推导'))).toBe(true);
    expect(topic?.relatedTopics).toContain('senior-two-fair-dice-sum-distribution');
    expect(topic?.relatedTopics).toContain('senior-two-fair-dice-sum-cumulative');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.totalOutcomeCount).toBe(11);
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.expectedValueNumerator).toBe(252);
    expect(model.expectedValueDenominator).toBe(36);
    expect(model.expectedValue).toBe(7);
    expect(model.expectedValueLabel).toBe('252/36 = 7');
    expect(topic?.exercises[0].answer).toBe('7');
  });

  it('两骰点数和方差模型与主题使用35/6及平方单位', () => {
    const model = fairTwoSixSidedDiceSumVarianceModel();
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-two-fair-dice-sum-variance');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('fair-two-dice-sum-variance-2d');
    expect(topic?.formulaLatex).toContain('35}{6}');
    expect(topic?.conditions.join(' ')).toContain('理论方差为 Var(S)=35/6');
    expect(topic?.variables.find((variable) => variable.symbol === 'Var(S)')?.unit).toBe('点数²');
    expect(model.totalOutcomeCount).toBe(11);
    expect(model.totalOrderedOutcomeCount).toBe(36);
    expect(model.variance).toBeCloseTo(35 / 6, 12);
    expect(model.varianceLabel).toBe('210/36 = 35/6');
    expect(model.standardDeviation).toBeCloseTo(Math.sqrt(35 / 6), 12);
    expect(model.standardDeviationLabel).toBe('√(35/6)');
    expect(model.outcomes.map(({ weightedContributionNumerator }) => weightedContributionNumerator)).toEqual([25, 32, 27, 16, 5, 0, 5, 16, 27, 32, 25]);
  });

  it('固定球袋红球数超几何分布按十个无序组合计数并保持草稿状态', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-hypergeometric-urn-red-count');
    const model = hypergeometricUrnRedCountDistribution();
    expect(topic?.animationType).toBe('senior-hypergeometric-urn-red-count-2d');
    expect(topic?.formulaLatex).toContain('\\binom{3}{x}');
    expect(topic?.conditions.join(' ')).toContain('10 个无序球对等可能');
    expect(topic?.conditions.join(' ')).toContain('不代表已核对具体教材版本');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution');
    expect(topic?.sources.map((source) => source.url)).toContain('https://online.stat.psu.edu/stat414/Lesson07.html');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.totalOutcomeCount).toBe(10);
    expect(model.outcomes.map(({ favorableCount, probabilityLabel }) => [favorableCount, probabilityLabel])).toEqual([[1, '1/10'], [6, '6/10'], [3, '3/10']]);
  });

  it('固定超几何红球数期望值同时核对概率加权和与公式来源并保持草稿', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-hypergeometric-urn-red-count-expected-value');
    const model = hypergeometricUrnRedCountExpectedValueModel();
    expect(topic?.animationType).toBe('senior-hypergeometric-urn-red-count-expected-value-2d');
    expect(topic?.formulaLatex).toContain('1.2');
    expect(topic?.conditions.join(' ')).toContain('教材版本、年级及模块映射和人工学科审核未完成');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.expectedValue).toBe(1.2);
    expect(model.expectedValueLabel).toBe('12/10 = 6/5 = 1.2');
  });

  it('固定超几何红球数方差与标准差按平方离差加权和得到9/25与3/5', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-hypergeometric-urn-red-count-variance');
    const model = hypergeometricUrnRedCountVarianceModel();
    expect(topic?.animationType).toBe('senior-hypergeometric-urn-red-count-variance-2d');
    expect(topic?.formulaLatex).toContain('9}{25');
    expect(topic?.conditions.join(' ')).toContain('固定分布的方差为 9/25=0.36');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(model.outcomes.map(({ varianceContributionNumerator }) => varianceContributionNumerator)).toEqual([36, 6, 48]);
    expect(model.varianceLabel).toBe('90/250 = 9/25 = 0.36');
    expect(model.standardDeviationLabel).toBe('√(9/25) = 3/5 = 0.6');
  });

  it('条件概率专题明确等可能有序无放回模型，并核对条件样本空间与来源', () => {
    const topic = seniorMathTopics.find((entry) => entry.id === 'senior-conditional-probability-urn');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('senior-conditional-probability-urn-2d');
    expect(topic?.formulaLatex).toContain('P(B\\mid A)');
    expect(topic?.conditions.join(' ')).toContain('20 个有序结果等可能');
    expect(topic?.conditions.join(' ')).toContain('不把两次抽取当作独立事件');
    expect(topic?.sources.map((source) => source.url)).toContain('https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
    expect(enumerateUrnOutcomes()).toHaveLength(20);
    expect(conditionalUrnProbability('red')).toMatchObject({ conditionOutcomeCount: 12, successCount: 6, conditionalProbability: '6/12 = 1/2' });
    expect(conditionalUrnProbability('blue')).toMatchObject({ conditionOutcomeCount: 8, successCount: 2, conditionalProbability: '2/8 = 1/4' });
  });
});
