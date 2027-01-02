import { describe, expect, it } from 'vitest';
import { juniorMathGrades } from './curriculum';
import { juniorMathTopics } from './topics';

const officialPdf = 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf';

describe('阶段三初中数学首批内容', () => {
  it('目录列出七至九年级，并将其标为第四学段的参考编排', () => {
    expect(juniorMathGrades.map((grade) => grade.grade)).toEqual(['七年级', '八年级', '九年级']);
    expect(juniorMathGrades.every((grade) => grade.learningBand === '第四学段 · 7–9 年级')).toBe(true);
    expect(juniorMathGrades.every((grade) => grade.focusAreas.length >= 3 && grade.plannedTopics.length >= 2)).toBe(true);
  });

  it('结构化记录涵盖函数、方程、几何证明、有理数运算和整式化简，并保留草稿状态', () => {
    expect(juniorMathTopics.map((topic) => topic.id)).toEqual([
      'linear-function',
      'junior-linear-equation',
      'junior-linear-inequality',
      'junior-linear-system-elimination',
      'junior-inverse-proportional-function',
      'junior-similar-triangle-proportions',
      'junior-congruent-triangle-correspondence',
      'junior-pythagorean-theorem',
      'junior-quadratic-function',
      'junior-number-line-addition',
      'junior-number-line-subtraction',
      'junior-rational-multiplication-sign',
      'junior-common-factor',
      'junior-monomial-multiply-polynomial',
      'junior-binomial-multiply-binomial',
      'junior-difference-of-squares',
      'junior-binomial-square',
      'junior-combine-like-terms',
      'junior-rational-division',
      'junior-real-number-classification',
      'junior-acute-angle-trigonometry',
      'junior-perpendicular-chord-bisector',
      'junior-inscribed-central-angle',
      'junior-circle-tangent-radius-perpendicular',
      'junior-circle-tangent-segments-equal',
      'junior-parallelogram-opposite-sides',
      'junior-vertical-angles-equal',
      'junior-alternate-interior-angles-equal',
      'junior-corresponding-angles-equal',
      'junior-same-side-interior-angles-supplementary',
      'junior-triangle-interior-angle-sum',
      'probability-from-relative-frequency',
    ]);
    expect(juniorMathTopics.map((topic) => topic.animationType)).toEqual([
      'function-2d',
      'linear-equation-2d',
      'junior-linear-inequality',
      'junior-linear-system-elimination',
      'junior-inverse-proportional-function',
      'junior-similar-triangle-proportions',
      'junior-congruent-triangle-correspondence',
      'pythagorean-proof-2d',
      'quadratic-function-2d',
      'junior-number-line-addition',
      'junior-number-line-subtraction',
      'junior-rational-multiplication-sign',
      'junior-common-factor',
      'junior-monomial-multiply-polynomial',
      'junior-binomial-multiply-binomial',
      'junior-difference-of-squares',
      'junior-binomial-square',
      'junior-combine-like-terms',
      'junior-rational-division',
      'junior-real-number-line',
      'junior-acute-angle-trigonometry',
      'junior-perpendicular-chord-bisector',
      'junior-inscribed-central-angle',
      'junior-circle-tangent-radius-perpendicular',
      'junior-circle-tangent-segments-equal',
      'junior-parallelogram-opposite-sides',
      'junior-vertical-angles-equal',
      'junior-alternate-interior-angles-equal',
      'junior-corresponding-angles-equal',
      'junior-same-side-interior-angles-supplementary',
      'junior-triangle-interior-angle-sum',
      'probability-from-relative-frequency-2d',
    ]);
    for (const topic of juniorMathTopics) {
      expect(topic.stage).toBe('junior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.grade).toContain('常见编排参考');
      expect(topic.sources.some((source) => source.url === officialPdf)).toBe(true);
      expect(topic.exercises.length).toBeGreaterThan(0);
      expect(topic.variables.length).toBeGreaterThan(0);
      expect(topic.conditions.length).toBeGreaterThan(0);
      expect(topic.derivation.length).toBeGreaterThan(0);
    }
  });

  it('锐角三角函数专题只覆盖直角三角形中的三个边比，并保留未审核状态', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-acute-angle-trigonometry');
    expect(topic).toMatchObject({ animationType: 'junior-acute-angle-trigonometry', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('\\sin\\theta');
    expect(topic?.formulaLatex).toContain('\\cos\\theta');
    expect(topic?.formulaLatex).toContain('\\tan\\theta');
    expect(topic?.conditions.join(' ')).toContain('0°<θ<90°');
    expect(topic?.conditions.join(' ')).toContain('不包含单位圆、反三角函数');
    expect(topic?.derivation.join(' ')).toContain('tan θ=sin θ/cos θ');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-right-triangle-trigonometry')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-8-right-triangle-trigonometry')).toBe(true);
  });

  it('全等三角形专题只按给定顺序识别对应元素并保留草稿审核状态', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-congruent-triangle-correspondence');
    expect(topic).toMatchObject({ animationType: 'junior-congruent-triangle-correspondence', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('A\\leftrightarrow D');
    expect(topic?.conditions.join(' ')).toContain('不讨论如何判定');
    expect(topic?.conditions.join(' ')).toContain('对应边长相等');
    expect(topic?.sources.some((source) => source.url === 'https://www.ck12.org/studyguides/geometry/triangle-congruence-study-guide.html')).toBe(true);
  });

  it('练习结果与逐步推导一致，并注明已有专题的适用边界', () => {
    const answers = Object.fromEntries(juniorMathTopics.map((topic) => [topic.id, topic.exercises[0].answer]));
    expect(answers).toEqual({
      'linear-function': '5',
      'junior-linear-equation': '5',
      'junior-linear-inequality': 'x≤4',
      'junior-linear-system-elimination': '(4,-2)',
      'junior-inverse-proportional-function': '第四象限',
      'junior-similar-triangle-proportions': '6',
      'junior-congruent-triangle-correspondence': 'DF',
      'junior-acute-angle-trigonometry': '3/5',
      'junior-perpendicular-chord-bisector': '6',
      'junior-inscribed-central-angle': '60',
      'junior-circle-tangent-radius-perpendicular': '90',
      'junior-circle-tangent-segments-equal': '12',
      'junior-pythagorean-theorem': '10',
      'junior-quadratic-function': '1',
      'junior-number-line-addition': '-2.5',
      'junior-number-line-subtraction': '-2.5',
      'junior-parallelogram-opposite-sides': '8',
      'junior-vertical-angles-equal': '128',
      'junior-alternate-interior-angles-equal': '125',
      'junior-corresponding-angles-equal': '125',
      'junior-same-side-interior-angles-supplementary': '52',
      'junior-triangle-interior-angle-sum': '53',
      'junior-rational-multiplication-sign': '-3',
      'junior-common-factor': '4x(2+3x)',
      'junior-monomial-multiply-polynomial': '8x+12x²',
      'junior-binomial-multiply-binomial': '6x²+7x+2',
      'junior-difference-of-squares': 'x²−25',
      'junior-binomial-square': 'x²−10x+25',
      'junior-combine-like-terms': '5',
      'junior-rational-division': '-2',
      'junior-real-number-classification': '无理数',
      'probability-from-relative-frequency': '3/8；0.375；37.5%',
    });
    expect(juniorMathTopics.find((topic) => topic.id === 'linear-function')?.conditions.join(' ')).toContain('k ≠ 0');
    expect(juniorMathTopics.find((topic) => topic.id === 'junior-linear-equation')?.derivation.join(' ')).toContain('同时除以 a');
    expect(juniorMathTopics.find((topic) => topic.id === 'junior-pythagorean-theorem')?.conditions.join(' ')).toContain('直角三角形');
    const quadratic = juniorMathTopics.find((topic) => topic.id === 'junior-quadratic-function');
    expect(quadratic?.conditions.join(' ')).toContain('a=0');
    expect(quadratic?.sources.some((source) => source.url?.includes('openstax.org'))).toBe(true);
  });

  it('方程组消元专题限定唯一解参数族，步骤、练习和方法来源一致', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-linear-system-elimination');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe(String.raw`\begin{cases}ax+y=u\\x-ky=v\end{cases}\quad(a,k\in\mathbb{Z}_{>0})`);
    expect(topic?.animationType).toBe('junior-linear-system-elimination');
    expect(topic?.parameters.map(({ key, min, max, initial }) => ({ key, min, max, initial }))).toEqual([
      { key: 'a', min: 1, max: 4, initial: 2 },
      { key: 'k', min: 1, max: 4, initial: 2 },
      { key: 'u', min: -6, max: 12, initial: 7 },
      { key: 'v', min: -6, max: 12, initial: 6 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('每组参数都对应唯一解');
    expect(topic?.conditions.join(' ')).toContain('不包括图像法、代入法、三元方程组');
    expect(topic?.derivation.join(' ')).toContain('(ak+1)x=ku+v');
    expect(topic?.examples[0]?.answer).toBe('(4,−1)');
    expect(topic?.exercises[0]?.answer).toBe('(4,-2)');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/5-3-solve-systems-of-equations-by-elimination')).toBe(true);
    expect(topic?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('单项式乘多项式专题明确正整数范围、分配律和 x=0 边界', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-monomial-multiply-polynomial');
    expect(topic?.formulaLatex).toBe('kx(a+bx)=kax+kbx^2');
    expect(topic?.parameters.map(({ key, min, max, initial }) => ({ key, min, max, initial }))).toEqual([
      { key: 'k', min: 1, max: 6, initial: 3 },
      { key: 'a', min: 1, max: 6, initial: 2 },
      { key: 'b', min: 1, max: 6, initial: 3 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('包括 x=0');
    expect(topic?.derivation.join(' ')).toContain('x·x');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/6-3-multiply-polynomials')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('两个二项式相乘专题覆盖四次分配、同类项合并和正整数范围', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-binomial-multiply-binomial');
    expect(topic?.formulaLatex).toBe('(ax+b)(cx+d)=acx^2+(ad+bc)x+bd');
    expect(topic?.parameters.map(({ key, min, max, initial }) => ({ key, min, max, initial }))).toEqual([
      { key: 'a', min: 1, max: 6, initial: 2 },
      { key: 'b', min: 1, max: 6, initial: 3 },
      { key: 'c', min: 1, max: 6, initial: 1 },
      { key: 'd', min: 1, max: 6, initial: 4 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('四项');
    expect(topic?.derivation.join(' ')).toContain('ad+bc');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/6-3-multiply-polynomials')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('完全平方公式并列呈现正负两式，说明同号交叉项及有限示例范围', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-binomial-square');
    expect(topic?.formulaLatex).toBe(String.raw`(x\pm a)^2=x^2\pm2ax+a^2`);
    expect(topic?.animationType).toBe('junior-binomial-square');
    expect(topic?.parameters.map(({ key, min, max, initial }) => ({ key, min, max, initial }))).toEqual([
      { key: 'a', min: 1, max: 6, initial: 4 },
      { key: 'sign', min: -1, max: 1, initial: 1 },
    ]);
    expect(topic?.parameters[1]?.choices?.map(({ value, label }) => ({ value, label }))).toEqual([
      { value: 1, label: '加号 (x+a)' },
      { value: -1, label: '减号 (x−a)' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('对所有实数 x、a 均成立');
    expect(topic?.conditions.join(' ')).toContain('不限制恒等式的适用范围');
    expect(topic?.derivation.join(' ')).toContain('不是平方差公式中的相反项，不会相消');
    expect(topic?.examples[0]?.answer).toBe('x²+8x+16');
    expect(topic?.exercises[0]?.answer).toBe('x²−10x+25');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('二次函数公式保留 LaTeX 的 quad 命令而不是把反斜杠吞掉', () => {
    const quadratic = juniorMathTopics.find((topic) => topic.id === 'junior-quadratic-function');
    expect(quadratic?.formulaLatex).toBe('y=ax^2+bx+c\\quad(a\\ne 0)');
  });

  it('数轴加法专题使用 a、b 参数并明确第二段进度语义', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-number-line-addition');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe('a+b');
    expect(topic?.animationType).toBe('junior-number-line-addition');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '第一个加数 a', min: -10, max: 10, step: 0.5, initial: -2, unit: '' },
      { key: 'b', label: '第二个加数 b', min: -10, max: 10, step: 0.5, initial: 3, unit: '' },
    ]);
    expect(topic?.derivation.join(' ')).toContain('从 0 到 a');
    expect(topic?.conditions.join(' ')).toContain('进度仅代表第二段路径的位置');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/1-3-add-and-subtract-integers')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('数轴减法专题展示相反数规则、有限交互范围和有效练习', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-number-line-subtraction');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe('a-b=a+(-b)');
    expect(topic?.animationType).toBe('junior-number-line-subtraction');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '被减数 a', min: -10, max: 10, step: 0.5, initial: -2, unit: '' },
      { key: 'b', label: '减数 b', min: -10, max: 10, step: 0.5, initial: 3, unit: '' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('a−b=a+(−b)');
    expect(topic?.conditions.join(' ')).toContain('不声称提供任意有理数输入');
    expect(topic?.derivation.join(' ')).toContain('b>0 时向左移动');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/1-3-add-and-subtract-integers')).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('ck12.org/cbook'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('有理数乘法专题分别呈现符号规则与绝对值乘法并标注有限演示范围', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-rational-multiplication-sign');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toContain('sgn');
    expect(topic?.animationType).toBe('junior-rational-multiplication-sign');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '第一个因数 a', min: -4, max: 4, step: 0.5, initial: -2, unit: '' },
      { key: 'b', label: '第二个因数 b', min: -4, max: 4, step: 0.5, initial: -3, unit: '' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('同号');
    expect(topic?.conditions.join(' ')).toContain('普通几何面积始终非负');
    expect(topic?.conditions.join(' ')).toContain('不代表只适用于这些输入');
    expect(topic?.derivation.join(' ')).toContain('ab=(sgn(a)sgn(b))|a||b|');
    expect(topic?.examples[0].answer).toBe('6');
    expect(topic?.exercises[0].answer).toBe('-3');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/1-4-multiply-and-divide-integers')).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('multiplication-of-rational-numbers-bsc-alg'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('有理数除法专题限定半步参数、除数非零规则与来源', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-rational-division');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('junior-rational-division');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '被除数 a', min: -5, max: 5, step: 0.5, initial: -3, unit: '' },
      { key: 'b', label: '除数 b', min: -5, max: 5, step: 0.5, initial: 1.5, unit: '' },
    ]);
    expect(topic?.formulaLatex).toContain(String.raw`a\div b=a\times`);
    expect(topic?.conditions.join(' ')).toContain('不能除以 0');
    expect(topic?.conditions.join(' ')).toContain('不宣称覆盖全部有理数');
    expect(topic?.derivation.join(' ')).toContain('a÷b=a×(1/b)');
    expect(topic?.examples[0].answer).toBe('−2');
    expect(topic?.exercises[0].answer).toBe('-2');
    expect(topic?.sources.some((source) => source.url === 'https://math.libretexts.org/Bookshelves/Applied_Mathematics/Developmental_Math_(NROC)/09%3A_Real_Numbers/9.02%3A_Operations_with_Real_Numbers/9.2.04%3A_Multiplying_and_Dividing_Real_Numbers')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/1-5-divide-whole-numbers')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('实数专题区分有理数、无理数与数轴点，并保留官方课程来源', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-real-number-classification');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toContain(String.raw`\mathbb{R}=\mathbb{Q}\cup(\mathbb{R}\setminus\mathbb{Q})`);
    expect(topic?.animationType).toBe('junior-real-number-line');
    expect(topic?.parameters).toEqual([
      { key: 'radicand', label: '根号内整数 n', min: 2, max: 10, step: 1, initial: 2, unit: '' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('数轴上的每个点对应唯一一个实数');
    expect(topic?.conditions.join(' ')).toContain('无限且不循环');
    expect(topic?.derivation.join(' ')).toContain('√4=2 是有理数');
    expect(topic?.examples[0].answer).toContain('π 是无理数');
    expect(topic?.exercises[0].answer).toBe('无理数');
    expect(topic?.sources.some((source) => source.url === officialPdf)).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('ecnupress.com.cn'))).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/1-8-the-real-numbers')).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('2.03%3A_The_Real_Number_Line'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('合并同类项专题区分字母部分与指数，且只演示系数相加', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-combine-like-terms');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('junior-combine-like-terms');
    expect(topic?.formulaLatex).toContain('ax^2+3x^2=(a+3)x^2');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: 'x² 项系数 a', min: -5, max: 5, step: 0.5, initial: -2, unit: '' },
      { key: 'b', label: 'x 项系数 b', min: -5, max: 5, step: 0.5, initial: 3, unit: '' },
      { key: 'c', label: '常数项系数 c', min: -5, max: 5, step: 0.5, initial: -1, unit: '' },
    ]);
    expect(topic?.conditions.join(' ')).toContain('x² 与 x、x 与 y');
    expect(topic?.conditions.join(' ')).toContain('不涉及多项式乘法、因式分解或方程求解');
    expect(topic?.examples[0].answer).toBe('x²+5x+4');
    expect(topic?.exercises[0].answer).toBe('5');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/6-1-add-and-subtract-polynomials')).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('khanacademy.org/math/cc-sixth-grade-math'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('提取公因式专题限定两个正系数单项式并保留来源与边界', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-common-factor');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('junior-common-factor');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: 'x 项系数 a', min: 1, max: 12, step: 1, initial: 6, unit: '' },
      { key: 'b', label: 'x² 项系数 b', min: 1, max: 12, step: 1, initial: 9, unit: '' },
    ]);
    expect(topic?.formulaLatex).toContain('g=\\gcd(a,b)');
    expect(topic?.conditions.join(' ')).toContain('不涵盖零或负系数');
    expect(topic?.conditions.join(' ')).toContain('x¹=x');
    expect(topic?.conditions.join(' ')).toContain('所有实数 x（包括 x=0）');
    expect(topic?.conditions.join(' ')).toContain('不是把 g 与数字指数相乘');
    expect(topic?.derivation.join(' ')).toContain('gcd(6,9)=3');
    expect(topic?.derivation.join(' ')).toContain('6x=3x·2');
    expect(topic?.derivation.join(' ')).not.toContain('÷');
    expect(topic?.examples[0].answer).toBe('3x(2+3x)');
    expect(topic?.exercises[0].answer).toBe('4x(2+3x)');
    expect(topic?.sources.some((source) => source.url?.includes('7-1-greatest-common-factor'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('一元一次不等式专题说明负数除法反向、数轴端点和有限演示范围', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-linear-inequality');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe('ax+b\\bowtie c\\quad(a\\ne0)');
    expect(topic?.animationType).toBe('junior-linear-inequality');
    expect(topic?.parameters).toEqual([
      { key: 'a', label: '系数 a（不取 0）', min: -3, max: 3, step: 1, initial: -2, unit: '', choices: [{ value: -3, label: '−3' }, { value: -2, label: '−2' }, { value: -1, label: '−1' }, { value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }] },
      { key: 'b', label: '常数项 b', min: -6, max: 6, step: 1, initial: 2, unit: '' },
      { key: 'c', label: '右侧常数 c', min: -6, max: 6, step: 1, initial: 6, unit: '' },
      { key: 'relation', label: '不等号', min: 0, max: 3, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '<' }, { value: 1, label: '≤' }, { value: 2, label: '>' }, { value: 3, label: '≥' }] },
    ]);
    expect(topic?.conditions.join(' ')).toContain('a≠0');
    expect(topic?.conditions.join(' ')).toContain('乘除负数时方向反转');
    expect(topic?.conditions.join(' ')).toContain('不等式组、绝对值不等式');
    expect(topic?.derivation.join(' ')).toContain('关系符反向');
    expect(topic?.examples[0].answer).toBe('x>−2');
    expect(topic?.exercises[0].answer).toBe('x≤4');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/2-7-solve-linear-inequalities')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('相似三角形专题只用已知相似关系和对应边比例求未知边', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-similar-triangle-proportions');
    expect(topic).toBeDefined();
    expect(topic?.formulaLatex).toBe(String.raw`\triangle ABC\sim\triangle DEF\Rightarrow\frac{AB}{DE}=\frac{BC}{EF}=\frac{AC}{DF},\quad x=\frac{DE\cdot BC}{AB}`);
    expect(topic?.animationType).toBe('junior-similar-triangle-proportions');
    expect(topic?.parameters).toEqual([
      { key: 'scaleNumerator', label: '相似比 λ（小三角形到大三角形）', min: 1, max: 4, step: 1, initial: 3, unit: '', choices: [{ value: 1, label: '1/2' }, { value: 2, label: '1' }, { value: 3, label: '3/2' }, { value: 4, label: '2' }] },
    ]);
    expect(topic?.conditions.join(' ')).toContain('A↔D、B↔E、C↔F');
    expect(topic?.conditions.join(' ')).toContain('不证明两三角形为何相似');
    expect(topic?.conditions.join(' ')).toContain('不扩展相似判定');
    expect(topic?.derivation.join(' ')).toContain('4/6=3/x');
    expect(topic?.derivation.join(' ')).toContain('4x=18');
    expect(topic?.examples[0].answer).toBe('4.5 cm');
    expect(topic?.exercises[0].answer).toBe('6');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications')).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/5-3-'))).toBe(false);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

  it('圆周角与圆心角专题限定同圆、小弧与 C 的位置并保留草稿审核状态', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-inscribed-central-angle');
    expect(topic).toMatchObject({ animationType: 'junior-inscribed-central-angle', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
      { key: 'angle', min: 40, max: 160, step: 1, initial: 80 },
      { key: 'vertexAngle', min: 140, max: 220, step: 1, initial: 180 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('小弧 AB 不含圆周角顶点 C');
    expect(topic?.conditions.join(' ')).toContain('C 位于 AB 优弧内部');
    expect(topic?.derivation.join(' ')).toContain('∠ACB=θ/2');
    expect(topic?.sources.some((source) => source.url === 'https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.14%3A_Inscribed_Angles_in_Circles')).toBe(true);
  });

  it('对顶角相等专题仅覆盖两条相交直线的两组对顶角及平角相减证明', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-vertical-angles-equal');
    expect(topic).toMatchObject({ animationType: 'junior-vertical-angles-equal', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe(String.raw`m(\angle AOB)=m(\angle COD),\quad m(\angle BOC)=m(\angle DOA)`);
    expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
      { key: 'angle', min: 30, max: 150, step: 1, initial: 60 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('m(∠AOB)=m(∠COD)');
    expect(topic?.conditions.join(' ')).toContain('m(∠BOC)=m(∠DOA)');
    expect(topic?.conditions.join(' ')).toContain('不扩展到平行线与截线');
    expect(topic?.derivation.join(' ')).toContain('消去共同的 m(∠AOB)');
    expect(topic?.examples[0]?.answer).toBe('∠DOA=60°；∠AOB=∠COD=120°');
    expect(topic?.exercises[0]?.answer).toBe('128');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-geometry/cc-7th-angles/v/proof-vertical-angles-are-equal')).toBe(true);
  });

  it('平行线内错角专题仅覆盖一对内角及两侧位置关系', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-alternate-interior-angles-equal');
    expect(topic).toMatchObject({ animationType: 'junior-alternate-interior-angles-equal', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe(String.raw`\ell_1\parallel\ell_2,\quad m(\angle APQ)=m(\angle PQR)=\theta`);
    expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
      { key: 'angle', min: 30, max: 150, step: 1, initial: 60 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('均在两平行线之间');
    expect(topic?.conditions.join(' ')).toContain('位于截线 t 的两侧');
    expect(topic?.conditions.join(' ')).toContain('不讨论逆命题、同位角');
    expect(topic?.exercises[0]?.answer).toBe('125');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
  });

  it('平行线同位角专题只覆盖一对相同相对位置的角', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-corresponding-angles-equal');
    expect(topic).toMatchObject({ animationType: 'junior-corresponding-angles-equal', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe(String.raw`\ell_1\parallel\ell_2,\quad m(\angle BPR)=m(\angle DQP)=\theta`);
    expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
      { key: 'angle', min: 30, max: 150, step: 1, initial: 60 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('处于相同相对位置');
    expect(topic?.conditions.join(' ')).toContain('不讨论逆命题、内错角');
    expect(topic?.exercises[0]?.answer).toBe('125');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
  });

  it('平行线同旁内角专题只覆盖一对同侧内角互补', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-same-side-interior-angles-supplementary');
    expect(topic).toMatchObject({ animationType: 'junior-same-side-interior-angles-supplementary', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe(String.raw`\ell_1\parallel\ell_2,\quad m(\angle APQ)+m(\angle BQP)=180^\circ`);
    expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
      { key: 'angle', min: 30, max: 150, step: 1, initial: 60 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('位于两平行线之间');
    expect(topic?.conditions.join(' ')).toContain('位于截线 t 的同一侧');
    expect(topic?.conditions.join(' ')).toContain('不扩展为对应角关系的独立教学');
    expect(topic?.derivation.join(' ')).toContain('构成平角');
    expect(topic?.examples[0]?.answer).toBe('116°');
    expect(topic?.exercises[0]?.answer).toBe('52');
    expect(topic?.sources.some((source) => source.url === 'https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/3.6/primary/lesson/same-side-interior-angles-bsc-geom/')).toBe(true);
  });

  it('三角形内角和专题只覆盖非退化平面三角形的 180° 定理及平行线辅助证明', () => {
    const topic = juniorMathTopics.find((item) => item.id === 'junior-triangle-interior-angle-sum');
    expect(topic).toMatchObject({ animationType: 'junior-triangle-interior-angle-sum', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe(String.raw`m(\angle A)+m(\angle B)+m(\angle C)=180^\circ`);
    expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
      { key: 'alpha', min: 30, max: 70, step: 1, initial: 50 },
      { key: 'beta', min: 30, max: 60, step: 1, initial: 60 },
    ]);
    expect(topic?.conditions.join(' ')).toContain('欧氏平面内的非退化三角形');
    expect(topic?.conditions.join(' ')).toContain('范围只用于交互');
    expect(topic?.conditions.join(' ')).toContain('不扩展到三角形外角定理');
    expect(topic?.derivation.join(' ')).toContain('组成平角');
    expect(topic?.examples[0]?.answer).toBe('70°');
    expect(topic?.exercises[0]?.answer).toBe('53');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://www.khanacademy.org/math/geometry/hs-geo-congruence/hs-geo-congruence-theorems/v/proof-sum-of-measures-of-angles-in-a-triangle-are-180')).toBe(true);
  });

  it('垂径定理专题限定圆心垂线平分弦，并以半弦直角三角形求弦长', () => {
  const topic = juniorMathTopics.find((item) => item.id === 'junior-perpendicular-chord-bisector');
  expect(topic).toMatchObject({ animationType: 'junior-perpendicular-chord-bisector', reviewStatus: 'draft', lastReviewed: null });
  expect(topic?.formulaLatex).toBe(String.raw`OM\perp AB\Rightarrow AM=MB,\quad AB=2\sqrt{r^2-d^2}`);
  expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
    { key: 'radius', min: 3, max: 6, step: 0.5, initial: 5 },
    { key: 'distanceRatio', min: 0.1, max: 0.8, step: 0.1, initial: 0.6 },
  ]);
  expect(topic?.conditions.join(' ')).toContain('AM=MB');
  expect(topic?.conditions.join(' ')).toContain('0<d<r');
  expect(topic?.conditions.join(' ')).toContain('不扩展到弧平分、逆命题');
  expect(topic?.derivation.join(' ')).toContain('斜边及一条直角边对应相等');
  expect(topic?.examples[0]?.answer).toBe('AM=MB=4 cm，AB=8 cm');
  expect(topic?.exercises[0]?.answer).toBe('6');
  expect(topic?.sources.some((source) => source.url === 'https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.02%3A_Circles')).toBe(true);
  expect(topic?.sources.some((source) => source.url === 'https://education.ti.com/en/timathnspired/us/detail?id=4A7753BDF5514E25A169AFA465EC1FBE&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB')).toBe(true);
});

it('圆的切线性质专题仅说明切线在切点处垂直于半径，并保留草稿状态', () => {
  const topic = juniorMathTopics.find((item) => item.id === 'junior-circle-tangent-radius-perpendicular');
  expect(topic).toMatchObject({ animationType: 'junior-circle-tangent-radius-perpendicular', reviewStatus: 'draft', lastReviewed: null });
  expect(topic?.formulaLatex).toBe(String.raw`\ell\text{ 在 }T\text{ 处切圆 }O\Rightarrow OT\perp\ell,\quad \vec{OT}\cdot\vec{u}_{\ell}=0`);
  expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
    { key: 'radius', min: 3, max: 6, step: 0.5, initial: 5 },
    { key: 'angleDeg', min: 30, max: 150, step: 1, initial: 60 },
  ]);
  expect(topic?.conditions.join(' ')).toContain('夹角为 90°');
  expect(topic?.conditions.join(' ')).toContain('不讨论逆命题、两条切线段关系');
  expect(topic?.derivation.join(' ')).toContain('OT·uℓ=');
  expect(topic?.examples[0]?.answer).toBe('90°');
  expect(topic?.exercises[0]?.answer).toBe('90');
  expect(topic?.sources.some((source) => source.url === 'https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines')).toBe(true);
  expect(topic?.sources.some((source) => source.url?.includes('id=781A8E99FD1843E19F448C7AF38667CA'))).toBe(true);
});

it('圆外一点引两条切线专题限定同圆同外点，并用 HL/RHS 证明切线段相等', () => {
  const topic = juniorMathTopics.find((item) => item.id === 'junior-circle-tangent-segments-equal');
  expect(topic).toMatchObject({ animationType: 'junior-circle-tangent-segments-equal', reviewStatus: 'draft', lastReviewed: null });
  expect(topic?.formulaLatex).toBe(String.raw`PA=PB,\quad PA^2=OP^2-r^2`);
  expect(topic?.parameters.map(({ key, min, max, step, initial }) => ({ key, min, max, step, initial }))).toEqual([
    { key: 'radius', min: 2, max: 6, step: 1, initial: 3 },
    { key: 'clearance', min: 1, max: 4, step: 1, initial: 2 },
  ]);
  expect(topic?.conditions.join(' ')).toContain('OP>r');
  expect(topic?.conditions.join(' ')).toContain('δ 定义为 OP−r');
  expect(topic?.conditions.join(' ')).toContain('不扩展到逆命题、割线、圆幂');
  expect(topic?.derivation.join(' ')).toContain('HL/RHS');
  expect(topic?.examples[0]?.answer).toBe('PA=PB=4 cm');
  expect(topic?.exercises[0]?.answer).toBe('12');
  expect(topic?.sources.some((source) => source.url?.includes('Tangent_Lines'))).toBe(true);
  expect(topic?.sources.some((source) => source.url?.includes('7.03%3A_Tangents_to_the_Circle'))).toBe(true);
  expect(topic?.sources.some((source) => source.url?.includes('tangent-lines-bsc-geom'))).toBe(true);
});
