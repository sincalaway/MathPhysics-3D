import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { primaryMathGrades } from './curriculum';
import { primaryMathTopics } from './topics';

const officialPdf = 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf';

describe('阶段二小学数学首批内容', () => {
  it('目录覆盖一至六年级，并且明示标准学段而非固定年级规定', () => {
    expect(primaryMathGrades.map((grade) => grade.grade)).toEqual(['一年级', '二年级', '三年级', '四年级', '五年级', '六年级']);
    expect(primaryMathGrades.map((grade) => grade.learningBand)).toEqual([
      '第一学段 · 1–2 年级', '第一学段 · 1–2 年级',
      '第二学段 · 3–4 年级', '第二学段 · 3–4 年级',
      '第三学段 · 5–6 年级', '第三学段 · 5–6 年级',
    ]);
    expect(primaryMathGrades.every((grade) => grade.focusAreas.length >= 3 && grade.plannedTopics.length >= 2)).toBe(true);
    expect(primaryMathGrades[5].plannedTopics.join(' ')).toContain('圆周长与圆面积');
  });

  it('当前六十四条内容各有专属模型，数据都保留草稿审核状态和来源', () => {
    expect(primaryMathTopics.map((topic) => topic.id)).toEqual([
      'primary-number-composition',
      'primary-fraction-comparison',
      'primary-fraction-comparison-different-denominators',
      'primary-fraction-addition-same-denominator',
      'primary-fraction-subtraction-same-denominator',
      'primary-equivalent-fractions',
      'primary-fraction-simplification',
      'primary-fraction-multiplication-area',
      'primary-integer-times-proper-fraction',
      'primary-proper-fraction-divided-by-integer',
      'primary-improper-fraction-mixed-number-conversion',
      'primary-fraction-addition-different-denominators',
      'primary-fraction-subtraction-different-denominators',
      'primary-rectangle-area',
      'cuboid-volume',
      'primary-triangle-area',
      'primary-parallelogram-area',
      'primary-trapezoid-area',
      'primary-angle-measurement-protractor',
      'primary-angle-classification',
      'primary-angle-complementary-supplementary',
      'primary-circle-area-derivation',
      'primary-circle-circumference',
      'primary-decimal-addition',
      'primary-decimal-addition-thousandths',
      'primary-decimal-subtraction',
      'primary-decimal-subtraction-thousandths',
      'primary-decimal-number-line',
      'primary-decimal-place-value',
      'primary-percent-meaning',
      'primary-ratio-meaning',
      'primary-percent-of-quantity',
      'primary-percent-change',
      'primary-successive-percent-change',
      'primary-percent-rate',
      'primary-average-meaning',
      'primary-scaled-pictograph',
      'primary-simple-bar-chart',
      'primary-double-bar-chart',
      'primary-simple-line-chart',
      'primary-dot-plot-fixed-integer-data',
      'primary-histogram-equal-width-fixed-integer-data',
      'primary-box-plot-fixed-integer-data',
      'primary-stem-and-leaf-fixed-integer-data',
      'primary-median-fixed-integer-data',
      'primary-mode-fixed-integer-data',
      'primary-frequency-table-fixed-integer-data',
      'primary-range-fixed-integer-data',
      'primary-interquartile-range-fixed-integer-data',
      'primary-mean-absolute-deviation-fixed-integer-data',
      'primary-variance-standard-deviation-fixed-integer-data',
      'primary-pie-chart-fixed-categories',
      'primary-whole-from-percent',
      'primary-decimal-times-integer',
      'primary-decimal-times-integer-thousandths',
      'primary-decimal-times-decimal',
      'primary-decimal-integer-division',
      'primary-proportion-solving',
      'primary-map-scale',
      'primary-ratio-allocation',
      'primary-three-part-ratio-allocation',
      'primary-length-unit-conversion',
      'uniform-motion',
      'primary-simple-likelihood',
    ]);
    expect(primaryMathTopics).toHaveLength(64);
    expect(new Set(primaryMathTopics.map((topic) => topic.animationType)).size).toBe(64);
    for (const topic of primaryMathTopics) {
      expect(topic.stage).toBe('primary');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      const expectedSource = topic.id === 'primary-angle-measurement-protractor'
        ? 'https://www.thecorestandards.org/Math/Content/4/MD/C/6/'
        : topic.id === 'primary-angle-classification'
        ? 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles'
        : topic.id === 'primary-angle-complementary-supplementary'
        ? 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles'
        : topic.id === 'primary-frequency-table-fixed-integer-data'
        ? 'https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement'
        : ['primary-mode-fixed-integer-data', 'primary-median-fixed-integer-data'].includes(topic.id)
        ? 'https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data'
        : topic.id === 'primary-mean-absolute-deviation-fixed-integer-data'
        ? 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/other-measures-of-spread/a/mean-absolute-deviation-mad-review'
        : topic.id === 'primary-variance-standard-deviation-fixed-integer-data'
        ? 'https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data'
        : topic.id === 'primary-interquartile-range-fixed-integer-data'
        ? 'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/iqrange.htm'
        : topic.id === 'primary-range-fixed-integer-data'
        ? 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm'
        : topic.id === 'primary-box-plot-fixed-integer-data'
        ? 'https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots'
        : topic.id === 'primary-histogram-equal-width-fixed-integer-data'
        ? 'https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs'
        : topic.id === 'primary-stem-and-leaf-fixed-integer-data'
        ? 'https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs'
        : topic.id === 'primary-pie-chart-fixed-categories'
        ? 'https://openstax.org/books/contemporary-mathematics/pages/8-2-visualizing-data'
        : topic.id === 'primary-double-bar-chart'
        ? 'https://www.open.edu/openlearn/ocw/mod/oucontent/view.php?id=83404&section=3.1.3'
        : topic.id === 'primary-dot-plot-fixed-integer-data'
          ? 'https://www.thecorestandards.org/Math/Content/6/SP/B/4/'
        : topic.id === 'primary-fraction-comparison-different-denominators'
        ? 'https://www2.cde.ca.gov/cacs/id/web/377'
        : ['primary-fraction-addition-different-denominators', 'primary-fraction-subtraction-different-denominators'].includes(topic.id)
        ? 'https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators'
        : ['primary-equivalent-fractions', 'primary-improper-fraction-mixed-number-conversion'].includes(topic.id)
        ? 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions'
        : topic.id === 'primary-fraction-multiplication-area'
          ? 'https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4'
        : topic.id === 'primary-integer-times-proper-fraction'
          ? 'https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4'
        : topic.id === 'primary-proper-fraction-divided-by-integer'
          ? 'https://curriculum.illustrativemathematics.org/k5/teachers/grade-5/unit-3/lesson-11/lesson.html'
        : topic.id === 'primary-fraction-simplification'
          ? 'https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions'
        : ['primary-fraction-addition-same-denominator', 'primary-fraction-subtraction-same-denominator'].includes(topic.id)
          ? 'https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators'
          : officialPdf;
      expect(topic.sources.some((source) => source.url === expectedSource)).toBe(true);
      if (topic.id === 'primary-proper-fraction-divided-by-integer') {
        expect(topic.sources.some((source) => source.url === 'https://corestandards.org/wp-content/uploads/2023/09/ADA-Compliant-Math-Standards.pdf')).toBe(true);
      }
      expect(topic.exercises.length).toBeGreaterThan(0);
      expect(topic.variables.length).toBeGreaterThan(0);
      expect(topic.conditions.length).toBeGreaterThan(0);
      expect(topic.derivation.length).toBeGreaterThan(0);
    }
  });

  it('扇形图只把互斥且穷尽的固定计数转换为份额和圆心角', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-pie-chart-fixed-categories');
    expect(topic).toMatchObject({
      title: '扇形统计图：固定分类数据的整体份额',
      animationType: 'primary-pie-chart-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      parameters: [],
    });
    expect(topic?.formulaLatex).toContain('p_i=\\frac{f_i}{N}');
    expect(topic?.formulaLatex).toContain('360^\\circ p_i');
    expect(topic?.conditions.join(' ')).toContain('互斥且穷尽');
    expect(topic?.conditions.join(' ')).toContain('四类份额依次为 1/2、1/4、1/8、1/8');
    expect(topic?.conditions.join(' ')).toContain('不讲百分率、随机概率、总体代表性推断');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['1/4', '1/2；180°', '画画和音乐；各 45°']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['1/4', '180', '画画和音乐']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/contemporary-mathematics/pages/8-2-visualizing-data',
      'https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling',
    ]);
  });

  it('箱线图明确排除总体中位数后分别取两半中位数，并只画五数概括对应的箱与须', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-box-plot-fixed-integer-data');
    expect(topic).toMatchObject({
      title: '箱线图：由五数概括画出箱与须',
      animationType: 'primary-box-plot-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      parameters: [],
    });
    expect(topic?.formulaLatex).toContain('Q_2');
    expect(topic?.conditions.join(' ')).toContain('排除总体中位数');
    expect(topic?.conditions.join(' ')).toContain('五数概括依次为最小值 2、Q₁=3、Q₂=5、Q₃=9、最大值 11');
    expect(topic?.conditions.join(' ')).toContain('不使用异常值围栏、IQR 规则');
    expect(topic?.examples[2].answer).toBe('(2, 3, 5, 9, 11)');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['2', '5', '9']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots',
      'https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm',
      'https://stats.libretexts.org/Courses/Rio_Hondo_College/Math_130%3A_Statistics/02%3A_Descriptive_Statistics/2.1.1%3A_Five_Number_Summary_and_Box_Plots_Part_1',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('中位数作为独立专题先排序并分别处理奇数条和偶数条记录', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-median-fixed-integer-data');
    expect(topic).toMatchObject({
      title: '中位数：排序后寻找中央值',
      animationType: 'primary-median-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      parameters: [],
    });
    expect(topic?.formulaLatex).toContain('x_{(1)}\\leq');
    expect(topic?.conditions.join(' ')).toContain('第 4 项 8 是唯一中央值');
    expect(topic?.conditions.join(' ')).toContain('第 3、4 项是 6 和 7');
    expect(topic?.conditions.join(' ')).toContain('不扩展到众数');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['8', '6.5']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['5', '5', '7']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data',
      'https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('固定整数记录的极差只由最大值与最小值决定', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-range-fixed-integer-data');
    expect(topic).toMatchObject({
      title: '极差：最大值与最小值之差',
      animationType: 'primary-range-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      parameters: [],
    });
    expect(topic?.formulaLatex).toBe('R=x_{\\max}-x_{\\min}');
    expect(topic?.conditions.join(' ')).toContain('中间记录不同但极差相同');
    expect(topic?.conditions.join(' ')).toContain('不能描述中间记录怎样分散');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['12', '12', '5']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['9', '12', '0']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('四分位距按明示的两半中位数约定计算 Q₃−Q₁', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-interquartile-range-fixed-integer-data');
    expect(topic).toMatchObject({
      title: '四分位距：Q₃−Q₁ 表示中间一半数据的跨度',
      animationType: 'primary-interquartile-range-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      parameters: [],
    });
    expect(topic?.formulaLatex).toBe('IQR=Q_3-Q_1');
    expect(topic?.conditions.join(' ')).toContain('奇数条记录先排除总体中位数');
    expect(topic?.conditions.join(' ')).toContain('IQR=14−5=9');
    expect(topic?.conditions.join(' ')).toContain('IQR=11−5=6');
    expect(topic?.conditions.join(' ')).toContain('不扩展到异常值围栏');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['9', '6']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['6', '8', '4']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/iqrange.htm',
      'https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data',
      'https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('平均绝对偏差以算术平均数为中心并保留固定记录范围', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-mean-absolute-deviation-fixed-integer-data');
    expect(topic).toMatchObject({
      title: '平均绝对偏差：平均每条记录离算术平均数多远',
      animationType: 'primary-mean-absolute-deviation-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
      parameters: [],
    });
    expect(topic?.formulaLatex).toContain('x_i-\\bar{x}');
    expect(topic?.conditions.join(' ')).toContain('MAD 分别为 1 和 2');
    expect(topic?.conditions.join(' ')).toContain('以中位数为中心的中位绝对偏差是不同概念');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['1', '2']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['1', '2', '2']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/other-measures-of-spread/a/mean-absolute-deviation-mad-review',
      'https://statisticsbyjim.com/basics/mean-absolute-deviation/',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('20以内数的组成只描述完整的十和剩下的个位', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-number-composition');
    expect(topic).toMatchObject({
      title: '20 以内数的组成：十和个位',
      animationType: 'primary-number-composition-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toBe('n=10t+u,\\quad 0\\le n\\le20,\\quad t=\\lfloor n/10\\rfloor,\\quad u=n-10t');
    expect(topic?.parameters).toEqual([{ key: 'number', label: '整体数 n', min: 0, max: 20, step: 1, initial: 14, unit: '个' }]);
    expect(topic?.conditions.join(' ')).toContain('若 t=2，则 u=0');
    expect(topic?.conditions.join(' ')).toContain('不讨论其他加法拆分、一般加减策略');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['1 个十和 4 个一', '17', '2 个十和 0 个一']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['1', '17', '2']);
    expect(topic?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('同分母分数减法只从起始份数中取走相同大小的部分', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-fraction-subtraction-same-denominator');
    expect(topic).toMatchObject({
      title: '同分母分数减法：从相同大小的份数中取走',
      animationType: 'fraction-subtraction-same-denominator-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toBe('\\frac{b}{n}-\\frac{a}{n}=\\frac{b-a}{n}');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['n', 'a', 'b']);
    expect(topic?.conditions.join(' ')).toContain('0≤a≤b≤n');
    expect(topic?.conditions.join(' ')).toContain('不涉及异分母、负结果或约分');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['5/8', '0/8', '6/12']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['5/8', '0/8', '7/12']);
    expect(topic?.relatedTopics).toEqual(['primary-fraction-comparison', 'primary-fraction-addition-same-denominator']);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators')).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('异分母分数减法先通分后相减，只显示非负且未约分结果', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-fraction-subtraction-different-denominators');
    expect(topic).toMatchObject({
      title: '异分母分数减法：先通分再相减',
      animationType: 'fraction-subtraction-different-denominators-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('lcm');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['numeratorA', 'denominatorA', 'numeratorB', 'denominatorB']);
    expect(topic?.conditions.join(' ')).toContain('b、d 为 2–10 的不同整数');
    expect(topic?.conditions.join(' ')).toContain('第一分数不小于第二分数');
    expect(topic?.conditions.join(' ')).toContain('不生成负差');
    expect(topic?.conditions.join(' ')).toContain('不约分');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['5/12', '3/6', '0/4']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['1/6', '7/12', '3/8']);
    expect(topic?.relatedTopics).toEqual(['primary-fraction-addition-different-denominators', 'primary-fraction-subtraction-same-denominator', 'primary-equivalent-fractions']);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators')).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('等值分数只对同一整体的分子分母同乘相同正整数', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-equivalent-fractions');
    expect(topic).toMatchObject({
      title: '等值分数：同乘分子和分母表示同一部分',
      animationType: 'equivalent-fractions-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toBe('\\frac{a}{n}=\\frac{ka}{kn}\\quad(n>0,\\ k\\in\\mathbb{Z}_{>0})');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['n', 'a', 'k']);
    expect(topic?.conditions.join(' ')).toContain('0≤a≤n');
    expect(topic?.conditions.join(' ')).toContain('不涉及约分、通分');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['1/2=2/4', '6/9', '12/20']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['2/4', '6/9', '12/15']);
    expect(topic?.relatedTopics).toContain('primary-fraction-comparison');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions')).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('正真分数同除最大公因数约为最简形式并检查无剩余公因数', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-fraction-simplification');
    expect(topic).toMatchObject({
      title: '分数约分为最简分数',
      animationType: 'fraction-simplification-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('g=\\gcd(a,b)');
    expect(topic?.parameters).toEqual([
      { key: 'numerator', label: '分子 a', min: 1, max: 19, step: 1, initial: 10, unit: '份' },
      { key: 'denominator', label: '分母 b', min: 2, max: 20, step: 1, initial: 15, unit: '份' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('0<a<b');
    expect(topic?.conditions.join(' ')).toContain('分数值保持不变');
    expect(topic?.conditions.join(' ')).toContain('最大公因数为 1');
    expect(topic?.conditions.join(' ')).toContain('不处理零分子、假分数、带分数');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['2/3', '2/3', '不能，2/3 已最简']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['2/3', '2/3', '19/20']);
    expect(topic?.relatedTopics).toContain('primary-equivalent-fractions');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions')).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('正真分数乘法以矩形交叉面积计数并约分乘积', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-fraction-multiplication-area');
    expect(topic).toMatchObject({
      title: '分数乘法：用矩形面积模型理解分数相乘',
      animationType: 'fraction-multiplication-area-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toBe('\\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd},\\quad 0<a<b,\\ 0<c<d');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['denominatorA', 'numeratorA', 'denominatorB', 'numeratorB']);
    expect(topic?.conditions.join(' ')).toContain('2≤b,d≤12');
    expect(topic?.conditions.join(' ')).toContain('共 ac 格');
    expect(topic?.conditions.join(' ')).toContain('最大公因数');
    expect(topic?.conditions.join(' ')).toContain('不处理零分数、假分数、带分数');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['2/5', '1/4', '3/10']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['2/5', '1/8', '3/10']);
    expect(topic?.relatedTopics).toEqual(['primary-fraction-comparison', 'primary-rectangle-area', 'primary-fraction-simplification']);
    expect(topic?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions')).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('整数乘正真分数用重复等组推导并保留未约分分数结果', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-integer-times-proper-fraction');
    expect(topic).toMatchObject({
      title: '整数乘正真分数：把同一分数重复 n 组',
      animationType: 'integer-times-proper-fraction-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toBe('n\\times\\frac{a}{b}=\\frac{na}{b},\\quad n\\in\\mathbb{Z}_{>0},\\ 0<a<b');
    expect(topic?.parameters).toEqual([
      { key: 'multiplier', label: '整数倍数 n', min: 1, max: 6, step: 1, initial: 4, unit: '组' },
      { key: 'numerator', label: '分子 a', min: 1, max: 11, step: 1, initial: 2, unit: '份' },
      { key: 'denominator', label: '分母 b', min: 2, max: 12, step: 1, initial: 5, unit: '份' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('n×(a/b) 看作 n 个相同的 a/b 相加');
    expect(topic?.conditions.join(' ')).toContain('不做约分');
    expect(topic?.conditions.join(' ')).toContain('不扩展到分数乘分数矩形面积模型');
    expect(topic?.derivation.join(' ')).toContain('n×(a/b)=(n×a)/b');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['8/5=1 3/5', '3/4', '24/11=2 2/11']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['8/5=1 3/5', '3/4', '24/11=2 2/11']);
    expect(topic?.relatedTopics).toContain('primary-fraction-multiplication-area');
    expect(topic?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4/tasks/857')).toBe(true);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('梯形面积专题只使用两条平行底边、垂直高与对角线分解', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-trapezoid-area');
    expect(topic).toMatchObject({
      title: '梯形面积：两底之和乘高的一半',
      animationType: 'trapezoid-area-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toBe('S=\\frac{1}{2}(a+b)h');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['baseA', 'baseB', 'height']);
    expect(topic?.conditions.join(' ')).toContain('斜边不是高');
    expect(topic?.conditions.join(' ')).toContain('不延伸到周长、复合图形或不规则图形');
    expect(topic?.derivation.join(' ')).toContain('S=½ah+½bh');
    expect(topic?.exercises[0].answer).toBe('16.5');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids')).toBe(true);
  });

  it('量角器专题只测量和画 0°–180° 整度角，不重复三角函数或角分类', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-angle-measurement-protractor');
    expect(topic).toMatchObject({
      title: '用量角器测量和画整度角',
      animationType: 'primary-angle-measurement-protractor-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('0^\\circ');
    expect(topic?.parameters).toEqual([
      { key: 'angleDeg', label: '目标角 θ', min: 0, max: 180, step: 1, initial: 60, unit: '°' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('每一小格表示 1°');
    expect(topic?.conditions.join(' ')).toContain('0°–180° 的整度角');
    expect(topic?.conditions.join(' ')).toContain('不扩展到锐角、直角、钝角或平角分类');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.thecorestandards.org/Math/Content/4/MD/C/6/',
      'https://www.thecorestandards.org/Math/Content/4/MD/C/5/a/',
    ]);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['75', '120', '180']);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('角分类专题严格区分四类角并与量角器的测量范围排重', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-angle-classification');
    expect(topic).toMatchObject({
      title: '角的分类：锐角、直角、钝角与平角',
      animationType: 'primary-angle-classification-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('0^\\circ<\\theta<90^\\circ');
    expect(topic?.formulaLatex).toContain('90^\\circ<\\theta<180^\\circ');
    expect(topic?.parameters).toEqual([
      { key: 'angleDeg', label: '角度 θ', min: 1, max: 180, step: 1, initial: 60, unit: '°' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('0°是零角');
    expect(topic?.conditions.join(' ')).toContain('大于 180°的反角不在本专题范围');
    expect(topic?.conditions.join(' ')).toContain('不讲量角器测量/作图');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['锐角', '直角', '钝角', '平角']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['锐角', '直角', '钝角', '平角']);
    expect(topic?.relatedTopics).toEqual(['primary-angle-measurement-protractor']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('余角与补角只按两角和建立关系，不要求相邻或共顶点', () => {
    const topic = primaryMathTopics.find((item) => item.id === 'primary-angle-complementary-supplementary');
    expect(topic).toMatchObject({
      title: '余角与补角：角度和决定关系',
      animationType: 'primary-angle-complementary-supplementary-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('\\alpha+\\beta=90^\\circ');
    expect(topic?.formulaLatex).toContain('\\alpha+\\beta=180^\\circ');
    expect(topic?.parameters).toEqual([
      { key: 'angleDeg', label: '演示角 θ', min: 1, max: 89, step: 1, initial: 30, unit: '°' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('不必相邻，也不必共顶点');
    expect(topic?.conditions.join(' ')).toContain('β=90°−α');
    expect(topic?.conditions.join(' ')).toContain('β=180°−α');
    expect(topic?.conditions.join(' ')).toContain('不扩展到量角器测量/作图、角分类');
    expect(topic?.examples.map((example) => example.answer)).toEqual(['60°', '150°', '互补']);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['55', '140', '互余', '互补']);
    expect(topic?.relatedTopics).toEqual(['primary-angle-measurement-protractor', 'primary-angle-classification']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles',
    ]);
    expect(TopicSchema.safeParse(topic).success).toBe(true);
  });

  it('练习答案与逐步算式相符，演示说明突出适用边界', () => {
    const answers = Object.fromEntries(primaryMathTopics.map((topic) => [topic.id, topic.exercises[0].answer]));
    expect(answers).toEqual({
      'primary-number-composition': '1',
      'primary-fraction-comparison': '7/8',
      'primary-fraction-comparison-different-denominators': '>',
      'primary-rectangle-area': '21',
      'cuboid-volume': '24',
      'primary-triangle-area': '20',
      'primary-parallelogram-area': '36',
      'primary-trapezoid-area': '16.5',
      'primary-angle-measurement-protractor': '75',
      'primary-angle-classification': '锐角',
      'primary-angle-complementary-supplementary': '55',
      'primary-circle-area-derivation': '78.5',
      'primary-circle-circumference': '31.4',
      'primary-decimal-addition': '5.80',
      'primary-decimal-addition-thousandths': '8.003',
      'primary-decimal-subtraction': '2.26',
      'primary-decimal-subtraction-thousandths': '3.655',
      'primary-decimal-number-line': '1.6',
      'primary-decimal-place-value': '0.90',
      'primary-percent-meaning': '25%；25/100；0.25',
      'primary-ratio-meaning': '6:4',
      'primary-percent-of-quantity': '18',
      'primary-percent-rate': '50%',
      'primary-percent-change': '增加 50%',
      'primary-successive-percent-change': '96',
      'primary-whole-from-percent': '60',
      'primary-average-meaning': '5',
      'primary-scaled-pictograph': '6',
      'primary-simple-bar-chart': '8',
      'primary-double-bar-chart': '7',
      'primary-simple-line-chart': '22',
      'primary-dot-plot-fixed-integer-data': '4',
      'primary-histogram-equal-width-fixed-integer-data': '6',
      'primary-box-plot-fixed-integer-data': '2',
      'primary-stem-and-leaf-fixed-integer-data': '23',
      'primary-median-fixed-integer-data': '5',
      'primary-mode-fixed-integer-data': '6',
      'primary-frequency-table-fixed-integer-data': '4',
      'primary-range-fixed-integer-data': '9',
      'primary-interquartile-range-fixed-integer-data': '6',
      'primary-mean-absolute-deviation-fixed-integer-data': '1',
      'primary-variance-standard-deviation-fixed-integer-data': '1；1',
      'primary-pie-chart-fixed-categories': '1/4',
      'primary-decimal-times-integer': '0.72',
      'primary-decimal-times-integer-thousandths': '8.148',
      'primary-decimal-times-decimal': '0.0864',
      'primary-decimal-integer-division': '0.18',
      'primary-proportion-solving': '10',
      'primary-map-scale': '500',
      'primary-length-unit-conversion': '350',
      'primary-ratio-allocation': '30',
      'primary-three-part-ratio-allocation': '60',
      'uniform-motion': '36',
      'primary-simple-likelihood': '可能',
      'primary-fraction-addition-same-denominator': '5/8',
      'primary-fraction-addition-different-denominators': '7/12',
      'primary-fraction-subtraction-different-denominators': '1/6',
      'primary-fraction-subtraction-same-denominator': '5/8',
      'primary-equivalent-fractions': '2/4',
      'primary-fraction-simplification': '2/3',
      'primary-fraction-multiplication-area': '2/5',
      'primary-integer-times-proper-fraction': '8/5=1 3/5',
      'primary-proper-fraction-divided-by-integer': '2/12',
      'primary-improper-fraction-mixed-number-conversion': '1 3/5',
    });
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-triangle-area')?.conditions.join(' ')).toContain('垂直高度');
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-parallelogram-area')?.conditions.join(' ')).toContain('斜边长度不能直接代替高');
    const simpleLikelihood = primaryMathTopics.find((topic) => topic.id === 'primary-simple-likelihood');
    expect(simpleLikelihood?.animationType).toBe('simple-likelihood-2d');
    expect(simpleLikelihood?.parameters[0].choices).toEqual([
      { value: 0, label: '转到红色' },
      { value: 1, label: '转到紫色' },
      { value: 2, label: '转到任意颜色' },
    ]);
    expect(simpleLikelihood?.conditions.join(' ')).toContain('可能但非必然');
    expect(simpleLikelihood?.conditions.join(' ')).toContain('不引入数值概率');
    expect(simpleLikelihood?.sources.some((source) => source.url === 'https://mathslinks.net/browse/2_ACMSP047')).toBe(true);
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-rectangle-area')?.conditions.join(' ')).toContain('平方');
    expect(primaryMathTopics.find((topic) => topic.id === 'primary-decimal-number-line')?.conditions.join(' ')).toContain('十分位');
    const decimalPlaceValue = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-place-value');
    expect(decimalPlaceValue?.formulaLatex).toBe('x=\\frac{a}{10}+\\frac{b}{100}');
    expect(decimalPlaceValue?.parameters.map((parameter) => parameter.key)).toEqual(['tenths', 'hundredths']);
    expect(decimalPlaceValue?.conditions.join(' ')).toContain('0.00–0.99');
    expect(decimalPlaceValue?.conditions.join(' ')).toContain('十个百分之一');
    expect(decimalPlaceValue?.examples.map((example) => example.answer)).toEqual(['0.34', '0.09', '0.90', '0.99']);
    expect(decimalPlaceValue?.relatedTopics).toEqual(['primary-decimal-number-line', 'primary-fraction-comparison']);
    const decimalAddition = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-addition');
    expect(decimalAddition?.animationType).toBe('decimal-addition-2d');
    expect(decimalAddition?.formulaLatex).toBe('\\begin{aligned}x&=m+\\frac{a}{10}+\\frac{b}{100}\\\\y&=n+\\frac{c}{10}+\\frac{d}{100}\\\\x+y&=m+n+\\frac{a+c}{10}+\\frac{b+d}{100}\\end{aligned}');
    expect(decimalAddition?.parameters.map((parameter) => parameter.key)).toEqual(['precisionMode', 'wholeA', 'tenthsA', 'hundredthsA', 'wholeB', 'tenthsB', 'hundredthsB']);
    expect(decimalAddition?.parameters[0]).toMatchObject({ min: 0, max: 3, step: 1 });
    expect(decimalAddition?.parameters[0].choices).toEqual([{ value: 0, label: '都到百分位' }, { value: 1, label: 'A 到十分位，B 到百分位' }, { value: 2, label: 'A 到百分位，B 到十分位' }, { value: 3, label: '都到十分位' }]);
    expect(decimalAddition?.parameters.find((parameter) => parameter.key === 'hundredthsA')?.visibleWhen).toEqual([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 2 }]);
    expect(decimalAddition?.parameters.find((parameter) => parameter.key === 'hundredthsB')?.visibleWhen).toEqual([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 1 }]);
    expect(TopicSchema.safeParse(decimalAddition).success).toBe(true);
    expect(decimalAddition?.parameters.filter((parameter) => parameter.key.startsWith('whole')).every((parameter) => parameter.min === 1 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalAddition?.parameters.filter((parameter) => !['wholeA', 'wholeB', 'precisionMode'].includes(parameter.key)).every((parameter) => parameter.min === 0 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalAddition?.conditions.join(' ')).toContain('1.00–9.99');
    expect(decimalAddition?.conditions.join(' ')).toContain('加数 A 到十分位/B 到百分位');
    expect(decimalAddition?.conditions.join(' ')).toContain('加数 A 到百分位/B 到十分位');
    expect(decimalAddition?.conditions.join(' ')).toContain('双十分位');
    expect(decimalAddition?.conditions.join(' ')).toContain('每满 10 个一进 1 个十');
    expect(decimalAddition?.textbookVersions.join(' ')).toContain('不代表标准原句');
    expect(decimalAddition?.examples.map((example) => example.answer)).toEqual(['6.55', '5.85', '12.25', '5.80', '19.98', '12.17', '12.18', '12.10']);
    expect(decimalAddition?.exercises.map((exercise) => exercise.answer)).toEqual(['5.80', '12.25', '19.98', '12.17', '12.18', '12.10']);
    expect(decimalAddition?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7')).toBe(true);
    expect(decimalAddition?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalAddition?.reviewStatus).toBe('draft');
    expect(decimalAddition?.lastReviewed).toBeNull();
    expect(decimalAddition?.conditions.join(' ')).toContain('千分位及更高精度');
    const decimalAdditionThousandths = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-addition-thousandths');
    expect(decimalAdditionThousandths).toMatchObject({
      title: '千分位小数加法中的数位对齐与连续进位',
      animationType: 'decimal-addition-thousandths-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(decimalAdditionThousandths?.formulaLatex).toBe('\\begin{aligned}N_A&=1000m+100a+10b+c\\\\N_B&=1000n+100d+10e+f\\\\x&=N_A/1000,\\quad y=N_B/1000\\\\x+y&=(N_A+N_B)/1000\\end{aligned}');
    expect(decimalAdditionThousandths?.parameters.map((parameter) => parameter.key)).toEqual(['wholeA', 'tenthsA', 'hundredthsA', 'thousandthsA', 'wholeB', 'tenthsB', 'hundredthsB', 'thousandthsB']);
    expect(decimalAdditionThousandths?.parameters.filter((parameter) => parameter.key.startsWith('whole')).every((parameter) => parameter.min === 1 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalAdditionThousandths?.parameters.filter((parameter) => !parameter.key.startsWith('whole')).every((parameter) => parameter.min === 0 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalAdditionThousandths?.conditions.join(' ')).toContain('1.000–9.999');
    expect(decimalAdditionThousandths?.conditions.join(' ')).toContain('最小输入和为 2.000，最大输入和为 19.998');
    expect(decimalAdditionThousandths?.conditions.join(' ')).toContain('千分位可能进到百分位');
    expect(decimalAdditionThousandths?.conditions.join(' ')).toContain('个位满十时向十位进 1');
    expect(decimalAdditionThousandths?.conditions.join(' ')).toContain('不含负数输入、混合精度');
    expect(decimalAdditionThousandths?.derivation.join(' ')).toContain('5.997+2.006');
    expect(decimalAdditionThousandths?.derivation.join(' ')).toContain('1.999+8.001');
    expect(decimalAdditionThousandths?.examples.map((example) => example.answer)).toEqual(['5.555', '8.003', '10.000', '19.998']);
    expect(decimalAdditionThousandths?.exercises.map((exercise) => exercise.answer)).toEqual(['8.003', '10.000', '19.998']);
    expect(decimalAdditionThousandths?.relatedTopics).toEqual(['primary-decimal-addition', 'primary-decimal-subtraction-thousandths', 'primary-decimal-place-value']);
    expect(decimalAdditionThousandths?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(decimalAdditionThousandths?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalAdditionThousandths?.textbookVersions.join(' ')).toContain('不代表标准原文');
    expect(TopicSchema.safeParse(decimalAdditionThousandths).success).toBe(true);
    const decimalSubtraction = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-subtraction');
    expect(decimalSubtraction?.animationType).toBe('decimal-subtraction-2d');
    expect(decimalSubtraction?.formulaLatex).toBe('\\begin{aligned}x&=m+\\frac{a}{10}+\\frac{b}{100}\\\\y&=n+\\frac{c}{10}+\\frac{d}{100}\\\\x-y&=\\frac{100m+10a+b-(100n+10c+d)}{100}\\end{aligned}');
    expect(decimalSubtraction?.parameters.map((parameter) => parameter.key)).toEqual(['precisionMode', 'wholeA', 'tenthsA', 'hundredthsA', 'wholeB', 'tenthsB', 'hundredthsB']);
    expect(decimalSubtraction?.parameters[0]).toMatchObject({ min: 0, max: 3, step: 1 });
    expect(decimalSubtraction?.parameters[0].choices).toEqual([{ value: 0, label: '都到百分位' }, { value: 1, label: 'A 到十分位，B 到百分位' }, { value: 2, label: 'A 到百分位，B 到十分位' }, { value: 3, label: '都到十分位' }]);
    expect(decimalSubtraction?.parameters.find((parameter) => parameter.key === 'hundredthsA')?.visibleWhen).toEqual([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 2 }]);
    expect(decimalSubtraction?.parameters.find((parameter) => parameter.key === 'hundredthsB')?.visibleWhen).toEqual([{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 1 }]);
    expect(decimalSubtraction?.parameters.filter((parameter) => parameter.key.startsWith('whole')).every((parameter) => parameter.min === 1 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalSubtraction?.parameters.filter((parameter) => !['wholeA', 'wholeB', 'precisionMode'].includes(parameter.key)).every((parameter) => parameter.min === 0 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalSubtraction?.conditions.join(' ')).toContain('x≥y');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('10 个百分之一');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('10 个十分之一');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('1.00–9.99');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('−8.99–8.99');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('A 到十分位/B 到百分位');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('A 到百分位/B 到十分位');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('双十分位四种模式');
    expect(decimalSubtraction?.conditions.join(' ')).toContain('同时令 b=d=0');
    expect(decimalSubtraction?.derivation.join(' ')).toContain('B 到十分位时令 d=0');
    expect(decimalSubtraction?.derivation.join(' ')).toContain('补成 2.80');
    expect(decimalSubtraction?.derivation.join(' ')).toContain('5.10−2.80=2.30');
    expect(decimalSubtraction?.textbookVersions.join(' ')).toContain('不代表标准原句');
    expect(decimalSubtraction?.examples.map((example) => example.answer)).toEqual(['4.64', '2.26', '2.84', '8.99', '0.00', '2.23', '2.33', '2.30', '−0.25']);
    expect(decimalSubtraction?.examples.find((example) => example.answer === '2.30')?.explanation).toContain('2.80');
    expect(decimalSubtraction?.exercises.map((exercise) => exercise.answer)).toEqual(['2.26', '3.24', '2.84', '2.23', '2.33', '2.30', '−0.25']);
    expect(decimalSubtraction?.exercises.find((exercise) => exercise.answer === '2.30')?.explanation).toContain('2.80');
    expect(decimalSubtraction?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7')).toBe(true);
    expect(decimalSubtraction?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalSubtraction?.reviewStatus).toBe('draft');
    expect(decimalSubtraction?.lastReviewed).toBeNull();
    const decimalSubtractionThousandths = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-subtraction-thousandths');
    expect(decimalSubtractionThousandths).toMatchObject({
      title: '千分位小数减法中的数位对齐与连续退位',
      animationType: 'decimal-subtraction-thousandths-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(decimalSubtractionThousandths?.formulaLatex).toBe('\\begin{aligned}N_A&=1000m+100a+10b+c\\\\N_B&=1000n+100d+10e+f\\\\x&=N_A/1000,\\quad y=N_B/1000\\\\x-y&=(N_A-N_B)/1000\\quad(N_A\\ge N_B)\\end{aligned}');
    expect(decimalSubtractionThousandths?.parameters.map((parameter) => parameter.key)).toEqual(['wholeA', 'tenthsA', 'hundredthsA', 'thousandthsA', 'wholeB', 'tenthsB', 'hundredthsB', 'thousandthsB']);
    expect(decimalSubtractionThousandths?.parameters.filter((parameter) => parameter.key.startsWith('whole')).every((parameter) => parameter.min === 1 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalSubtractionThousandths?.parameters.filter((parameter) => !parameter.key.startsWith('whole')).every((parameter) => parameter.min === 0 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalSubtractionThousandths?.conditions.join(' ')).toContain('1.000–9.999');
    expect(decimalSubtractionThousandths?.conditions.join(' ')).toContain('A≥B');
    expect(decimalSubtractionThousandths?.conditions.join(' ')).toContain('整数千分之一份数');
    expect(decimalSubtractionThousandths?.conditions.join(' ')).toContain('不交换顺序、不生成负差');
    expect(decimalSubtractionThousandths?.derivation.join(' ')).toContain('5003−2678=2325');
    expect(decimalSubtractionThousandths?.examples.map((example) => example.answer)).toEqual(['4.444', '2.325', '3.655', '0.000', '8.999']);
    expect(decimalSubtractionThousandths?.exercises.map((exercise) => exercise.answer)).toEqual(['3.655', '3.305', '8.998']);
    expect(decimalSubtractionThousandths?.relatedTopics).toEqual(['primary-decimal-subtraction', 'primary-decimal-place-value']);
    expect(decimalSubtractionThousandths?.sources.some((source) => source.url === 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf')).toBe(true);
    expect(decimalSubtractionThousandths?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalSubtractionThousandths?.textbookVersions.join(' ')).toContain('不代表标准原文');
    expect(TopicSchema.safeParse(decimalSubtractionThousandths).success).toBe(true);
    const circleArea = primaryMathTopics.find((topic) => topic.id === 'primary-circle-area-derivation');
    expect(circleArea?.formulaLatex).toBe('S=\\pi r^2');
    expect(circleArea?.conditions.join(' ')).toContain('极限意义');
    expect(circleArea?.conditions.join(' ')).toContain('圆周长另由独立草稿主题说明');
    expect(circleArea?.parameters.map((parameter) => parameter.key)).toEqual(['radius', 'sectors']);
    expect(circleArea?.sources.some((source) => source.url === 'https://academo.org/demos/circle-area-rearrangement-method/')).toBe(true);

    const circleCircumference = primaryMathTopics.find((topic) => topic.id === 'primary-circle-circumference');
    expect(circleCircumference?.formulaLatex).toBe('C=\\pi d=2\\pi r');
    expect(circleCircumference?.parameters.map((parameter) => parameter.key)).toEqual(['diameter', 'readingError']);
    expect(circleCircumference?.conditions.join(' ')).toContain('实测数据');
    expect(circleCircumference?.conditions.join(' ')).toContain('π 是精确常数');
    expect(circleCircumference?.sources.some((source) => source.url === 'https://www.nctm.org/Classroom-Resources/ARCs/Measures-of-Circles/Circles-Lesson-1/')).toBe(true);
    expect(circleCircumference?.sources.find((source) => source.url?.includes('nctm.org'))?.note).toContain('不代表中国课程的年级映射');
    expect(circleCircumference?.exercises[0]).toMatchObject({ answer: '31.4' });
    expect(circleCircumference?.reviewStatus).toBe('draft');
    expect(circleCircumference?.lastReviewed).toBeNull();

    const ratio = primaryMathTopics.find((topic) => topic.id === 'primary-ratio-meaning');
    expect(ratio?.animationType).toBe('ratio-meaning-2d');
    expect(ratio?.formulaLatex).toBe('a:b=a\\div b=\\frac{a}{b}\\quad(b>0)');
    expect(ratio?.parameters).toEqual([
      { key: 'redCount', label: '红球数（前项）', min: 0, max: 12, step: 1, initial: 6, unit: '个' },
      { key: 'blueCount', label: '蓝球数（后项）', min: 1, max: 12, step: 1, initial: 4, unit: '个' },
    ]);
    expect(ratio?.conditions.join(' ')).toContain('有顺序');
    expect(ratio?.conditions.join(' ')).toContain('后项不可为 0');
    expect(ratio?.conditions.join(' ')).toContain('同类量统一');
    expect(ratio?.conditions.join(' ')).toContain('前项允许为 0');
    expect(ratio?.conditions.join(' ')).toContain('不扩展到比例方程');
    expect(ratio?.examples.map((example) => example.answer)).toEqual(['6:4=3:2', '1.5', '0:4，0']);
    expect(ratio?.exercises.map((exercise) => exercise.answer)).toEqual(['6:4', '3:2', '1.5']);
    expect(ratio?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/6/RP/A/1')).toBe(true);
    expect(ratio?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/5-4-ratios-and-proportions')).toBe(true);
    expect(ratio?.reviewStatus).toBe('draft');
    expect(ratio?.lastReviewed).toBeNull();

    const proportion = primaryMathTopics.find((topic) => topic.id === 'primary-proportion-solving');
    expect(proportion?.title).toBe('比例的基本性质与解比例');
    expect(proportion?.animationType).toBe('proportion-2d');
    expect(proportion?.formulaLatex).toBe('a:b=c:d\\iff ad=bc\\;(b,d\\ne0),\\quad a:b=c:x\\Rightarrow x=\\frac{bc}{a}\\;(a,b,c>0)');
    expect(proportion?.parameters).toEqual([
      { key: 'a', label: '第一比前项 a', min: 1, max: 99, step: 1, initial: 3, unit: '' },
      { key: 'b', label: '第一比后项 b', min: 1, max: 99, step: 1, initial: 5, unit: '' },
      { key: 'c', label: '第二比前项 c', min: 1, max: 99, step: 1, initial: 6, unit: '' },
    ]);
    expect(proportion?.conditions.join(' ')).toContain('外项积');
    expect(proportion?.conditions.join(' ')).toContain('循环小数');
    expect(proportion?.examples.map((example) => example.answer)).toEqual(['10', '21/2', '4/3']);
    expect(proportion?.exercises.map((exercise) => exercise.answer)).toEqual(['10', '21/2', '4/3']);
    expect(proportion?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-5-solve-proportions')).toBe(true);
    expect(proportion?.reviewStatus).toBe('draft');
    expect(proportion?.lastReviewed).toBeNull();

    const percent = primaryMathTopics.find((topic) => topic.id === 'primary-percent-meaning');
    expect(percent?.animationType).toBe('percent-meaning-2d');
    expect(percent?.formulaLatex).toBe('p\\%=\\frac{p}{100}');
    expect(percent?.parameters).toEqual([
      { key: 'targetPercent', label: '目标百分数', min: 0, max: 100, step: 1, initial: 34, unit: '%' },
    ]);
    expect(percent?.conditions.join(' ')).toContain('0–100 的整数');
    expect(percent?.conditions.join(' ')).toContain('0 格表示 0%，100 格表示 100%');
    expect(percent?.conditions.join(' ')).toContain('34%=34/100=0.34');
    expect(percent?.examples.map((example) => example.answer)).toEqual([
      '34%=34/100=0.34',
      '0%=0/100=0.00',
      '100%=100/100=1.00',
      '0.09=9%，0.90=90%',
    ]);
    expect(percent?.exercises).toHaveLength(3);
    expect(percent?.exercises.map((exercise) => exercise.answer)).toEqual([
      '25%；25/100；0.25',
      '9%；9/100',
      '90%；0.90',
    ]);
    expect(percent?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(percent?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent')).toBe(true);
    expect(percent?.relatedTopics).toEqual(['primary-decimal-place-value', 'primary-fraction-comparison', 'primary-ratio-meaning']);
    expect(percent?.reviewStatus).toBe('draft');
    expect(percent?.lastReviewed).toBeNull();

    const percentOfQuantity = primaryMathTopics.find((topic) => topic.id === 'primary-percent-of-quantity');
    expect(percentOfQuantity?.title).toBe('求一个数量的百分之几');
    expect(percentOfQuantity?.animationType).toBe('percent-of-quantity-2d');
    expect(percentOfQuantity?.formulaLatex).toBe('A=N\\times p\\%=N\\times\\frac{p}{100}');
    expect(percentOfQuantity?.parameters).toEqual([
      { key: 'whole', label: '整体量 N', min: 10, max: 100, step: 10, initial: 60, unit: '个' },
      { key: 'percent', label: '百分率 p', min: 0, max: 100, step: 10, initial: 30, unit: '%' },
    ]);
    expect(percentOfQuantity?.conditions.join(' ')).toContain('整体量作为单位 1');
    expect(percentOfQuantity?.conditions.join(' ')).toContain('无单位的比值');
    expect(percentOfQuantity?.conditions.join(' ')).toContain('80 的 25%=20');
    expect(percentOfQuantity?.examples.map((example) => example.answer)).toEqual(['18 个', '0% 得 0；100% 得整体量', '20']);
    expect(percentOfQuantity?.exercises).toHaveLength(3);
    expect(percentOfQuantity?.exercises.map((exercise) => exercise.answer)).toEqual(['18', '20', '0']);
    expect(percentOfQuantity?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(percentOfQuantity?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent')).toBe(true);
    expect(percentOfQuantity?.reviewStatus).toBe('draft');
    expect(percentOfQuantity?.lastReviewed).toBeNull();

    const percentRate = primaryMathTopics.find((topic) => topic.id === 'primary-percent-rate');
    expect(percentRate?.title).toBe('一个数是另一个数的百分之几');
    expect(percentRate?.animationType).toBe('percent-rate-2d');
    expect(percentRate?.formulaLatex).toBe('p\\%=\\frac{A}{N}\\times100\\%\\quad(N>0)');
    expect(percentRate?.parameters).toEqual([
      { key: 'reference', label: '基准量 N', min: 50, max: 100, step: 10, initial: 60, unit: '个' },
      { key: 'compared', label: '比较量 A', min: 0, max: 200, step: 10, initial: 40, unit: '个' },
    ]);
    expect(percentRate?.conditions.join(' ')).toContain('A>N 时大于 100%');
    expect(percentRate?.conditions.join(' ')).toContain('“≈”');
    expect(percentRate?.examples.map((example) => example.answer)).toEqual(['约 66.67%', '160%', '0%']);
    expect(percentRate?.exercises.map((exercise) => exercise.answer)).toEqual(['50%', '160%', '0%']);
    expect(percentRate?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(percentRate?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent')).toBe(true);
    expect(percentRate?.reviewStatus).toBe('draft');
    expect(percentRate?.lastReviewed).toBeNull();
    const wholeFromPercent = primaryMathTopics.find((topic) => topic.id === 'primary-whole-from-percent');
    expect(wholeFromPercent?.title).toBe('已知百分率与比较量求基准量');
    expect(wholeFromPercent?.animationType).toBe('whole-from-percent-2d');
    expect(wholeFromPercent?.formulaLatex).toBe('N=A÷(p/100)=100A/p');
    expect(wholeFromPercent?.parameters).toEqual([
      { key: 'part', label: '比较量 A', min: 10, max: 100, step: 10, initial: 30, unit: 'kg' },
      { key: 'percent', label: '百分率 p', min: 10, max: 200, step: 10, initial: 50, unit: '%' },
    ]);
    expect(wholeFromPercent?.conditions.join(' ')).toContain('A>0、p>0');
    expect(wholeFromPercent?.conditions.join(' ')).toContain('p=0 且 A>0 时');
    expect(wholeFromPercent?.conditions.join(' ')).toContain('A=0、p>0');
    expect(wholeFromPercent?.conditions.join(' ')).toContain('不讲由变化率倒求');
    expect(wholeFromPercent?.examples.map((example) => example.answer)).toEqual(['60 kg', '50 kg', '25 kg']);
    expect(wholeFromPercent?.exercises).toHaveLength(3);
    expect(wholeFromPercent?.exercises.map((exercise) => exercise.answer)).toEqual(['60', '50', '25']);
    expect(wholeFromPercent?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(wholeFromPercent?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent')).toBe(true);
    expect(wholeFromPercent?.relatedTopics).toEqual(['primary-percent-of-quantity', 'primary-percent-rate', 'primary-percent-meaning']);
    expect(wholeFromPercent?.reviewStatus).toBe('draft');
    expect(wholeFromPercent?.lastReviewed).toBeNull();
    const cuboidVolume = primaryMathTopics.find((topic) => topic.id === 'cuboid-volume');
    expect(cuboidVolume).toMatchObject({
      title: '长方体与正方体的体积',
      stage: 'primary',
      animationType: 'cuboid-3d',
      formulaLatex: 'V=lwh=Bh,\\quad V_{\\mathrm{cube}}=a^3',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(cuboidVolume?.parameters).toEqual([
      { key: 'length', label: '长 l', min: 1, max: 6, step: 0.5, initial: 4, unit: 'cm' },
      { key: 'width', label: '宽 w', min: 1, max: 6, step: 0.5, initial: 3, unit: 'cm' },
      { key: 'height', label: '高 h', min: 1, max: 6, step: 0.5, initial: 2, unit: 'cm' },
    ]);
    expect(cuboidVolume?.examples.map((example) => example.answer)).toEqual(['24 cm³', '27 cm³', '30 cm³']);
    expect(cuboidVolume?.exercises.map((exercise) => exercise.answer)).toEqual(['24', '27', '18']);
    expect(cuboidVolume?.conditions.join(' ')).toContain('长度单位的三次方');
    expect(cuboidVolume?.conditions.join(' ')).toContain('具体年级');
    expect(cuboidVolume?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area')).toBe(true);
    expect(cuboidVolume?.sources.some((source) => source.url === 'https://access.openupresources.org/curricula/our6-8math-v3/en/acc/grade-7/unit-6/section-d/lesson-14/student.html')).toBe(true);
    expect(cuboidVolume?.relatedTopics).toEqual(['primary-rectangle-area']);
    expect(cuboidVolume?.textbookVersions.join(' ')).toContain('具体年级');
    const percentChange = primaryMathTopics.find((topic) => topic.id === 'primary-percent-change');
    expect(percentChange?.title).toBe('百分比增加与减少');
    expect(percentChange?.animationType).toBe('percent-change-2d');
    expect(percentChange?.parameters).toEqual([
      { key: 'original', label: '原量 O', min: 20, max: 100, step: 10, initial: 60, unit: '个' },
      { key: 'next', label: '新量 N', min: 0, max: 200, step: 10, initial: 90, unit: '个' },
    ]);
    expect(percentChange?.conditions.join(' ')).toContain('原量 O>0');
    expect(percentChange?.conditions.join(' ')).toContain('增加率可以超过 100%');
    expect(percentChange?.examples.map((example) => example.answer)).toEqual(['增加 50%', '增加 900%', '减少 100%', '不变 0%']);
    expect(percentChange?.exercises.map((exercise) => exercise.answer)).toEqual(['增加 50%', '减少 100%', '不变 0%']);
    expect(percentChange?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent')).toBe(true);
    expect(percentChange?.reviewStatus).toBe('draft');
    expect(percentChange?.lastReviewed).toBeNull();

    const successivePercentChange = primaryMathTopics.find((topic) => topic.id === 'primary-successive-percent-change');
    expect(successivePercentChange?.title).toBe('连续两次百分比变化');
    expect(successivePercentChange?.animationType).toBe('successive-percent-change-2d');
    expect(successivePercentChange?.formulaLatex).toBe('M=O(1+\\frac{r_1}{100}),\\quad N=M(1+\\frac{r_2}{100}),\\quad \\frac{N-O}{O}\\times100=r_1+r_2+\\frac{r_1r_2}{100}\\quad(O>0)');
    expect(successivePercentChange?.parameters).toEqual([
      { key: 'original', label: '原量 O', min: 20, max: 100, step: 10, initial: 100, unit: '元' },
      { key: 'firstRate', label: '第一次变化率 r₁', min: -90, max: 100, step: 10, initial: 20, unit: '%' },
      { key: 'secondRate', label: '第二次变化率 r₂', min: -100, max: 100, step: 10, initial: -20, unit: '%' },
    ]);
    expect(successivePercentChange?.conditions.join(' ')).toContain('带符号');
    expect(successivePercentChange?.conditions.join(' ')).toContain('简单相加');
    expect(successivePercentChange?.conditions.join(' ')).toContain('第 1 步取 −100%');
    expect(successivePercentChange?.conditions.join(' ')).toContain('r₁>−100');
    expect(successivePercentChange?.conditions.join(' ')).toContain('不覆盖倒求');
    expect(successivePercentChange?.examples.map((example) => example.answer)).toEqual([
      '96 元，总体减少 4%',
      '96 元，总体减少 4%',
      '121 元，总体增加 21%',
    ]);
    expect(successivePercentChange?.exercises).toHaveLength(3);
    expect(successivePercentChange?.exercises.map((exercise) => exercise.answer)).toEqual(['96', '96', '121']);
    expect(successivePercentChange?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(successivePercentChange?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent')).toBe(true);
    expect(successivePercentChange?.sources.find((source) => source.url?.includes('openstax.org'))?.note).toContain('不声称直接证明连续多次变化');
    expect(successivePercentChange?.reviewStatus).toBe('draft');
    expect(successivePercentChange?.lastReviewed).toBeNull();
    const average = primaryMathTopics.find((topic) => topic.id === 'primary-average-meaning');
    expect(average).toMatchObject({
      title: '平均数的意义与求平均数',
      stage: 'primary',
      animationType: 'average-2d',
      formulaLatex: '\\bar{x}=\\frac{x_1+x_2+\\cdots+x_n}{n}=\\frac{T}{n}\\quad(n>0)',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(average?.parameters).toEqual([
      { key: 'value1', label: '第 1 个数据 x₁', min: 0, max: 20, step: 1, initial: 2, unit: '分' },
      { key: 'value2', label: '第 2 个数据 x₂', min: 0, max: 20, step: 1, initial: 4, unit: '分' },
      { key: 'value3', label: '第 3 个数据 x₃', min: 0, max: 20, step: 1, initial: 6, unit: '分' },
      { key: 'value4', label: '第 4 个数据 x₄', min: 0, max: 20, step: 1, initial: 8, unit: '分' },
    ]);
    expect(average?.conditions.join(' ')).toContain('相同单位');
    expect(average?.conditions.join(' ')).toContain('小数');
    expect(average?.conditions.join(' ')).toContain('不等同于中位数、众数');
    expect(average?.examples.map((example) => example.answer)).toEqual(['7 分', '7.5 分', '5 分']);
    expect(average?.exercises.map((exercise) => exercise.answer)).toEqual(['5', '6', '7.5']);
    expect(average?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability')).toBe(true);
    expect(average?.sources.some((source) => source.url === 'https://education.ti.com/en/building-concepts/activities/statistics/sequence1/mean-as-fair-share')).toBe(true);
    expect(average?.relatedTopics).toEqual([]);

    const simpleBarChart = primaryMathTopics.find((topic) => topic.id === 'primary-simple-bar-chart');
    expect(simpleBarChart).toMatchObject({
      title: '简单条形统计图：分类数据的数量比较',
      animationType: 'simple-bar-chart-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(simpleBarChart?.formulaLatex).toBe('h_i=kf_i\\quad(f_i\\ge0,\\;k>0)');
    expect(simpleBarChart?.parameters.map((parameter) => parameter.key)).toEqual(['appleCount', 'bananaCount', 'orangeCount', 'pearCount']);
    expect(simpleBarChart?.parameters.every((parameter) => parameter.min === 0 && parameter.max === 20 && parameter.step === 1)).toBe(true);
    expect(simpleBarChart?.conditions.join(' ')).toContain('纵轴从 0 起');
    expect(simpleBarChart?.conditions.join(' ')).toContain('数量为 0 时仍保留类别标签');
    expect(simpleBarChart?.exercises.map((exercise) => exercise.answer)).toEqual(['8', '橙子', '6']);
    expect(simpleBarChart?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/8-2-visualizing-data')).toBe(true);
    expect(simpleBarChart?.relatedTopics).toEqual(['primary-average-meaning']);

    const simpleLineChart = primaryMathTopics.find((topic) => topic.id === 'primary-simple-line-chart');
    expect(simpleLineChart).toMatchObject({
      title: '简单折线统计图：按时间观察变化',
      animationType: 'simple-line-chart-2d',
      formulaLatex: 'P_i=(t_i,y_i),\\quad \\Delta_i=y_{i+1}-y_i',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(simpleLineChart?.parameters.map((parameter) => parameter.key)).toEqual([
      'mondayValue', 'tuesdayValue', 'wednesdayValue', 'thursdayValue', 'fridayValue',
    ]);
    expect(simpleLineChart?.parameters.every((parameter) => parameter.min === 0 && parameter.max === 30 && parameter.step === 1)).toBe(true);
    expect(simpleLineChart?.conditions.join(' ')).toContain('不表示中间每一刻都测量过');
    expect(simpleLineChart?.conditions.join(' ')).toContain('不能仅凭已画线段预测');
    expect(simpleLineChart?.examples.map((example) => example.answer)).toEqual(['周四，22°C', '上升 8°C', '8°C']);
    expect(simpleLineChart?.exercises.map((exercise) => exercise.answer)).toEqual(['22', '8', '8']);
    expect(simpleLineChart?.sources.some((source) => source.url === 'https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs')).toBe(true);
    expect(simpleLineChart?.relatedTopics).toEqual(['primary-simple-bar-chart', 'primary-average-meaning']);
  });

  it('固定整数点图按值堆叠每条记录，并限制在读数与频数比较', () => {
    const dotPlot = primaryMathTopics.find((topic) => topic.id === 'primary-dot-plot-fixed-integer-data');
    expect(dotPlot).toMatchObject({
      title: '点图：在数轴上读取数值频数',
      animationType: 'primary-dot-plot-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(dotPlot?.formulaLatex).toBe('f(v)=\\text{数值 }v\\text{ 的点数}');
    expect(dotPlot?.parameters).toEqual([]);
    expect(dotPlot?.conditions.join(' ')).toContain('12 条虚构整数记录：0、1、1、2、2、2、2、3、3、4、4、4');
    expect(dotPlot?.conditions.join(' ')).toContain('每条观测恰好对应一个点');
    expect(dotPlot?.conditions.join(' ')).toContain('不计算均值、中位数、极差、分布形状或概率');
    expect(dotPlot?.exercises.map((exercise) => exercise.answer)).toEqual(['4', '3', '4']);
    expect(dotPlot?.sources.map((source) => source.url)).toEqual([
      'https://www.thecorestandards.org/Math/Content/6/SP/B/4/',
      'https://tasks.illustrativemathematics.org/content-standards/6/SP/B/4/tasks/1026',
    ]);
  });

  it('小数乘整数草稿用百分之一整数模型覆盖两种精度并保留草稿状态', () => {
    const decimalTimesInteger = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-times-integer');
    expect(decimalTimesInteger).toMatchObject({
      title: '小数乘整数：把小数转化为整数计算',
      animationType: 'decimal-integer-multiplication-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(decimalTimesInteger?.formulaLatex).toBe('\\begin{aligned}H&=100m+10a+b\\\\x&=H/100\\\\P&=nx=\\frac{nH}{100}\\quad(n\\in\\mathbb{Z}_{\\ge0})\\end{aligned}');
    expect(decimalTimesInteger?.parameters.map((parameter) => parameter.key)).toEqual(['precisionMode', 'wholePart', 'tenths', 'hundredths', 'multiplier']);
    expect(decimalTimesInteger?.parameters[0]).toMatchObject({ min: 0, max: 1, step: 1, choices: [{ value: 0, label: '到百分位' }, { value: 1, label: '到十分位，补 0' }] });
    expect(decimalTimesInteger?.parameters.find((parameter) => parameter.key === 'hundredths')?.visibleWhen).toEqual({ parameterKey: 'precisionMode', value: 0 });
    expect(decimalTimesInteger?.parameters.filter((parameter) => parameter.key !== 'precisionMode').every((parameter) => parameter.min === 0 && parameter.max === 9 && parameter.step === 1)).toBe(true);
    expect(decimalTimesInteger?.conditions.join(' ')).toContain('0.00–9.99');
    expect(decimalTimesInteger?.conditions.join(' ')).toContain('n=0');
    expect(decimalTimesInteger?.conditions.join(' ')).toContain('不限制一般小数乘整数公式');
    expect(decimalTimesInteger?.conditions.join(' ')).toContain('1.3=1.30');
    expect(decimalTimesInteger?.conditions.join(' ')).toContain('9.9×9=89.10');
    expect(decimalTimesInteger?.examples.map((example) => example.answer)).toEqual(['0.72', '1.52', '9.52', '89.91', '0.30', '5.20']);
    expect(decimalTimesInteger?.exercises.map((exercise) => exercise.answer)).toEqual(['0.72', '5.52', '89.91', '5.20']);
    expect(decimalTimesInteger?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalTimesInteger?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7')).toBe(true);
  });

  it('小数乘小数草稿以百分位面积格演示万分之一乘积且不夸大学科审核', () => {
    const decimalTimesDecimal = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-times-decimal');
    expect(decimalTimesDecimal).toMatchObject({
      title: '小数乘小数：百分位因数与面积格',
      animationType: 'decimal-decimal-multiplication-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(decimalTimesDecimal?.formulaLatex).toBe('x=\\frac{A}{100},\\quad y=\\frac{B}{100},\\quad P=xy=\\frac{AB}{10000}');
    expect(decimalTimesDecimal?.parameters).toEqual([
      { key: 'precisionMode', label: '因数精度模式', min: 0, max: 3, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '都到百分位' }, { value: 1, label: 'A 到十分位，B 到百分位' }, { value: 2, label: 'A 到百分位，B 到十分位' }, { value: 3, label: '都到十分位' }] },
      { key: 'hundredthsA', label: '因数 A 百分位份数 A', min: 0, max: 100, step: 1, initial: 24, unit: '份', visibleWhen: [{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 2 }] },
      { key: 'tenthsA', label: '因数 A 十分位份数 T', min: 0, max: 10, step: 1, initial: 6, unit: '份', visibleWhen: [{ parameterKey: 'precisionMode', value: 1 }, { parameterKey: 'precisionMode', value: 3 }] },
      { key: 'hundredthsB', label: '因数 B 百分位份数 B', min: 0, max: 100, step: 1, initial: 36, unit: '份', visibleWhen: [{ parameterKey: 'precisionMode', value: 0 }, { parameterKey: 'precisionMode', value: 1 }] },
      { key: 'tenthsB', label: '因数 B 十分位份数', min: 0, max: 10, step: 1, initial: 3, unit: '份', visibleWhen: [{ parameterKey: 'precisionMode', value: 2 }, { parameterKey: 'precisionMode', value: 3 }] },
    ]);
    expect(decimalTimesDecimal?.conditions.join(' ')).toContain('不是一般小数乘法公式的定义域限制');
    expect(decimalTimesDecimal?.conditions.join(' ')).toContain('0.3=0.30');
    expect(decimalTimesDecimal?.conditions.join(' ')).toContain('0.6=0.60');
    expect(decimalTimesDecimal?.conditions.join(' ')).toContain('每格面积是 1/10,000 平方单位');
    expect(decimalTimesDecimal?.examples.map((example) => example.answer)).toEqual(['0.0864', '0.0100', '0.6000', '1.0000', '0.2160', '0.0720', '0.1800']);
    expect(decimalTimesDecimal?.exercises.map((exercise) => exercise.answer)).toEqual(['0.0864', '0.0100', '0.6000', '0.2160', '0.0720', '0.1800']);
    expect(decimalTimesDecimal?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalTimesDecimal?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4')).toBe(true);
  });

  it('小数除以整数草稿以百分之一份数计算，并把近似舍入和范围边界说清楚', () => {
    const decimalDivision = primaryMathTopics.find((topic) => topic.id === 'primary-decimal-integer-division');
    expect(decimalDivision).toMatchObject({
      title: '小数除以整数：按百分之一份数做竖式',
      animationType: 'decimal-integer-division-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(decimalDivision?.formulaLatex).toContain('H=100m+10a+b');
    expect(decimalDivision?.parameters).toEqual([
      { key: 'precisionMode', label: '被除数精度', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '到百分位' }, { value: 1, label: '到十分位，补 0' }] },
      { key: 'dividendHundredths', label: '被除数百分之一份数 H', min: 0, max: 999, step: 1, initial: 648, unit: '份', visibleWhen: { parameterKey: 'precisionMode', value: 0 } },
      { key: 'dividendTenths', label: '被除数十分之一份数 T', min: 0, max: 99, step: 1, initial: 64, unit: '份', visibleWhen: { parameterKey: 'precisionMode', value: 1 } },
      { key: 'divisor', label: '正整数除数 n', min: 1, max: 9, step: 1, initial: 3, unit: '整数' },
    ]);
    expect(decimalDivision?.conditions.join(' ')).toContain('小数点对齐');
    expect(decimalDivision?.conditions.join(' ')).toContain('十分位模式在末尾补百分位 0');
    expect(decimalDivision?.conditions.join(' ')).toContain('用“≈”标示近似值');
    expect(decimalDivision?.conditions.join(' ')).toContain('不表示精确商等于零');
    expect(decimalDivision?.examples.map((example) => example.answer)).toEqual(['2.16', '0.04', '约 0.50', '约 0.17', '3.20']);
    expect(decimalDivision?.exercises.map((exercise) => exercise.answer)).toEqual(['0.18', '0.31', '0.17', '3.20']);
    expect(decimalDivision?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations')).toBe(true);
    expect(decimalDivision?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7')).toBe(true);
    expect(decimalDivision?.grade).toContain('年级与教材版本待核对');
    expect(decimalDivision?.textbookVersions.join(' ')).toContain('学科审核待核对');
  });

  it('迁移后的匀速直线运动位于小学目录末尾并提供三道练习', () => {
    const uniformMotion = primaryMathTopics.find((topic) => topic.id === 'uniform-motion');
    expect(uniformMotion).toMatchObject({
      id: 'uniform-motion',
      title: '路程、速度与时间：匀速直线运动',
      stage: 'primary',
      animationType: 'physics-motion',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(uniformMotion?.parameters.map((parameter) => parameter.key)).toEqual(['speed', 'duration']);
    expect(uniformMotion?.parameters).toEqual([
      { key: 'speed', label: expect.any(String), min: 0, max: 12, step: expect.any(Number), initial: 6, unit: expect.any(String) },
      { key: 'duration', label: expect.any(String), min: 1, max: 10, step: expect.any(Number), initial: 6, unit: expect.any(String) },
    ]);
    expect(uniformMotion?.exercises).toHaveLength(3);
    expect(uniformMotion?.exercises.map((exercise) => exercise.answer)).toEqual(['36', '5', '6']);
  });

  it('三部分按比例分配保持独立主题，只输出可整分的三项整数份额', () => {
    const allocation = primaryMathTopics.find((topic) => topic.id === 'primary-three-part-ratio-allocation');
    expect(allocation).toMatchObject({
      title: '三部分按比例分配',
      stage: 'primary',
      animationType: 'three-part-ratio-allocation-2d',
      formulaLatex: 'T=(p+q+r)u,\\quad u=\\frac{T}{p+q+r},\\quad A=pu,\\quad B=qu,\\quad C=ru',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(allocation?.grade).toContain('年级与教材版本待核对');
    expect(allocation?.parameters).toEqual([
      { key: 'total', label: '总量 T', min: 0, max: 180, step: 1, initial: 120, unit: '个' },
      { key: 'firstRatioPart', label: '第一部分份数 p', min: 1, max: 5, step: 1, initial: 2, unit: '份' },
      { key: 'secondRatioPart', label: '第二部分份数 q', min: 1, max: 5, step: 1, initial: 3, unit: '份' },
      { key: 'thirdRatioPart', label: '第三部分份数 r', min: 1, max: 5, step: 1, initial: 5, unit: '份' },
    ]);
    expect(allocation?.conditions.join(' ')).toContain('T%(p+q+r)=0');
    expect(allocation?.conditions.join(' ')).toContain('不四舍五入、不丢弃余数');
    expect(allocation?.conditions.join(' ')).toContain('0:0:0 比值未定义');
    expect(allocation?.examples.map((example) => example.answer)).toEqual(['24 个、36 个和 60 个', '12 kg、24 kg 和 48 kg', '20 个、30 个和 40 个']);
    expect(allocation?.exercises.map((exercise) => exercise.answer)).toEqual(['60', '48', '30']);
    expect(allocation?.relatedTopics).toEqual(['primary-ratio-allocation', 'primary-ratio-meaning', 'primary-proportion-solving']);
    expect(allocation?.sources.some((source) => source.url === 'https://thirdspacelearning.com/us/math-resources/topic-guides/ratio-and-proportion/dividing-ratios/')).toBe(true);
    expect(allocation?.sources.some((source) => source.url === officialPdf)).toBe(true);
  });

  it('按比例分配主题限定可整分的非负整数总量，并把年级映射留待核对', () => {
    const allocation = primaryMathTopics.find((topic) => topic.id === 'primary-ratio-allocation');
    expect(allocation).toMatchObject({
      title: '按比例分配',
      stage: 'primary',
      animationType: 'ratio-allocation-2d',
      formulaLatex: 'T=(p+q)u,\\quad u=\\frac{T}{p+q},\\quad A=pu,\\quad B=qu',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(allocation?.grade).toContain('年级与教材版本待核对');
    expect(allocation?.parameters).toEqual([
      { key: 'total', label: '总量 T', min: 0, max: 150, step: 1, initial: 75, unit: '个' },
      { key: 'firstRatioPart', label: '第一部分份数 p', min: 1, max: 6, step: 1, initial: 2, unit: '份' },
      { key: 'secondRatioPart', label: '第二部分份数 q', min: 1, max: 6, step: 1, initial: 3, unit: '份' },
    ]);
    expect(allocation?.conditions.join(' ')).toContain('T%(p+q)=0');
    expect(allocation?.conditions.join(' ')).toContain('不四舍五入、不丢弃余数');
    expect(allocation?.conditions.join(' ')).toContain('0:0 比值未定义');
    expect(allocation?.examples.map((example) => example.answer)).toEqual(['30 个和 45 个', '36 kg 和 48 kg', '60 个和 30 个']);
    expect(allocation?.exercises.map((exercise) => exercise.answer)).toEqual(['30', '48', '30']);
    expect(allocation?.relatedTopics).toEqual(['primary-ratio-meaning', 'primary-proportion-solving', 'primary-map-scale']);
    expect(allocation?.textbookVersions.join(' ')).toContain('具体年级、教材版本、章节与单元顺序待核对');
    expect(allocation?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/5-4-ratios-and-proportions')).toBe(true);
    expect(allocation?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate')).toBe(true);
    expect(allocation?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/6/RP/A/3')).toBe(true);
    expect(allocation?.sources.some((source) => source.url === officialPdf)).toBe(true);
  });
});
