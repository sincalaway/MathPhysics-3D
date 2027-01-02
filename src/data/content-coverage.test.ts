import { describe, expect, it } from 'vitest';
import coverageDocument from '../../docs/CONTENT-COVERAGE.md?raw';
import { topics } from './topics';

const coverageLines = coverageDocument.split(/\r?\n/);
const detailedRows = coverageLines.flatMap((line, index) => {
  if (line.trim() !== '| ID | 主题 | 学段 | 状态 |') return [];
  const tableRows: { id: string; title: string; stage: string; status: string }[] = [];
  for (let rowIndex = index + 2; rowIndex < coverageLines.length && coverageLines[rowIndex].startsWith('|'); rowIndex += 1) {
    const match = coverageLines[rowIndex].match(/^\|\s*`([^`\r\n]+)`\s*\|\s*([^|\r\n]+?)\s*\|\s*([^|\r\n]+?)\s*\|\s*([^|\r\n]+?)\s*\|\s*$/);
    if (match) tableRows.push({ id: match[1], title: match[2].trim(), stage: match[3].trim(), status: match[4].trim() });
  }
  return tableRows;
});

const summarySection = coverageDocument.split('## 当前结构化记录')[1]?.split(/\n## /, 1)[0] ?? '';
const historicalIds = [
  'senior-two-fair-coin-heads-binomial',
  'senior-die-expected-value',
  'senior-die-variance-standard-deviation',
  'senior-two-fair-dice-sum-distribution',
  'senior-two-fair-dice-sum-cumulative',
  'senior-two-fair-dice-sum-expected-value',
  'senior-two-fair-dice-sum-variance',
];

describe('内容覆盖结构化索引', () => {
  it('内容覆盖文档记录当前运行时主题总数', () => {
    const match = coverageDocument.match(/当前运行时主题总数 \*\*(\d+)\*/);
    expect(match?.[1]).toBe(String(topics.length));
    expect(topics).toHaveLength(257);
    expect(topics.filter((topic) => topic.stage === 'primary' && topic.subject === 'math')).toHaveLength(64);
  });

  it('初中同旁内角专题同时记录定理条件、来源与覆盖表', () => {
    const topic = topics.find((item) => item.id === 'junior-same-side-interior-angles-supplementary');
    expect(topic).toMatchObject({
      stage: 'junior',
      subject: 'math',
      title: '平行线被截线所截：同旁内角互补',
      animationType: 'junior-same-side-interior-angles-supplementary',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('180^\\circ');
    expect(topic?.conditions.join(' ')).toContain('位于截线 t 的同一侧');
    expect(topic?.sources.some((source) => source.url === 'https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/3.6/primary/lesson/same-side-interior-angles-bsc-geom/')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-same-side-interior-angles-supplementary` |'));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toContain('m(∠APQ)+m(∠BQP)=180°');
    expect(rows[0]).toContain('以平角关系及一对对应角作辅助证明');
  });

  it('初中三角形内角和专题独立登记非退化条件、证明范围与来源', () => {
    const topic = topics.find((item) => item.id === 'junior-triangle-interior-angle-sum');
    expect(topic).toMatchObject({
      stage: 'junior',
      subject: 'math',
      title: '三角形内角和：三个内角之和为 180°',
      animationType: 'junior-triangle-interior-angle-sum',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('180^\\circ');
    expect(topic?.conditions.join(' ')).toContain('非退化三角形');
    expect(topic?.conditions.join(' ')).toContain('不扩展到三角形外角定理');
    expect(topic?.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles',
      'https://www.khanacademy.org/math/geometry/hs-geo-congruence/hs-geo-congruence-theorems/v/proof-sum-of-measures-of-angles-in-a-triangle-are-180',
    ]));
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-triangle-interior-angle-sum` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('α+β+γ=180°');
    expect(cells[3]).toContain('非退化平面三角形');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不含三角形外角定理');
  });

  it('高中固定整数样本方差独立登记 n−1 分母、单位与固定示例', () => {
    const topic = topics.find((item) => item.id === 'senior-sample-variance-standard-deviation-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'senior',
      subject: 'math',
      title: '固定整数样本的样本方差与样本标准差',
      animationType: 'senior-sample-variance-standard-deviation-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('n-1');
    expect(topic?.conditions.join(' ')).toContain('s²=8/(3−1)=4 u²');
    expect(topic?.conditions.join(' ')).toContain('不进行随机抽样或随机模拟');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '高中（模块与年级待教材映射）', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-sample-variance-standard-deviation-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('n−1');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('[2,4,6]');
    expect(cells[5]).toContain('不做抽样模拟');
  });

  it('高中固定整数样本标准误独立登记抽样模型前提与估计边界', () => {
    const topic = topics.find((item) => item.id === 'senior-standard-error-fixed-integer-sample');
    expect(topic).toMatchObject({
      stage: 'senior',
      subject: 'math',
      title: '固定整数样本的样本均值标准误估计',
      animationType: 'senior-sample-mean-standard-error-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('s');
    expect(topic?.conditions.join(' ')).toContain('独立同分布抽样模型');
    expect(topic?.conditions.join(' ')).toContain('固定数据本身不能证明');
    expect(topic?.conditions.join(' ')).toContain('不进行随机抽样或随机模拟');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '高中（模块与年级待教材映射）', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-standard-error-fixed-integer-sample` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('s/√n');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('[2,4,6]');
    expect(cells[5]).toContain('不证明抽样模型');
  });

  it('定积分入门专题独立登记本例左右黎曼和、收敛边界与来源', () => {
    const topic = topics.find((item) => item.id === 'senior-riemann-sums-linear-area');
    expect(topic).toMatchObject({
      stage: 'senior',
      subject: 'math',
      title: '定积分入门：用左右矩形和逼近 y=x 的面积',
      animationType: 'senior-riemann-sums-linear-area-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('L_n=2-\\frac{2}{n}');
    expect(topic?.conditions.join(' ')).toContain('Rₙ−Lₙ=4/n');
    expect(topic?.conditions.join(' ')).toContain('有限 n 的矩形和是近似');
    expect(topic?.sources.map((source) => source.url)).toEqual(expect.arrayContaining([
      'https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas',
      'https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral',
    ]));
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '高中（模块与年级待教材映射）', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-riemann-sums-linear-area` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('Lₙ=2−2/n');
    expect(cells[5]).toContain('n→∞');
    expect(cells[5]).toContain('有限 n 是近似');
  });

  it('固定整数茎叶图在主题登记、逐条覆盖表和六列表主表中保持位值与重复叶边界', () => {
    const topic = topics.find((item) => item.id === 'primary-stem-and-leaf-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '茎叶图：按位分组并读取固定整数记录',
      animationType: 'primary-stem-and-leaf-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('x=10s+\\ell');
    expect(topic?.conditions.join(' ')).toContain('叶也重复出现');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-stem-and-leaf-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('x=10s+ℓ');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('20 条固定虚构两位整数记录');
    expect(cells[5]).toContain('重复叶保留');
    expect(cells[5]).toContain('不含并列茎叶图');
  });

  it('中位数在登记表和主汇总表中独立记录奇偶中央值规则', () => {
    const topic = topics.find((item) => item.id === 'primary-median-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '中位数：排序后寻找中央值',
      animationType: 'primary-median-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.conditions.join(' ')).toContain('奇数组排序后为 5、5、7、8、9、12、14');
    expect(topic?.conditions.join(' ')).toContain('偶数组排序后为 2、4、6、7、10、12');
    expect(topic?.conditions.join(' ')).toContain('不扩展到众数、异常值');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-median-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('奇数 `n` 取一个中央值');
    expect(cells[3]).toContain('偶数 `n` 取两个中央值的算术平均');
    expect(cells[5]).toContain('M=8');
    expect(cells[5]).toContain('M=(6+7)/2=6.5');
    expect(cells[5]).toContain('不含众数');
  });

  it('固定整数众数在登记表和主汇总表中涵盖唯一、并列与无众数', () => {
    const topic = topics.find((item) => item.id === 'primary-mode-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '众数：用最高频数识别最常见数值',
      animationType: 'primary-mode-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.conditions.join(' ')).toContain('频数 3→2、4→1、5→1、6→3');
    expect(topic?.conditions.join(' ')).toContain('1 和 2 都是 2');
    expect(topic?.conditions.join(' ')).toContain('没有哪个值比其他值更常出现');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data',
      'https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-mode-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('f(v)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('1、2 并列为众数');
    expect(cells[5]).toContain('四个不同值均只出现一次时无众数');
  });

  it('固定整数频数表独立记录升序逐值计数与合计校验，不重复众数判断', () => {
    const topic = topics.find((item) => item.id === 'primary-frequency-table-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '固定整数数据的频数表：逐值计数与总数核验',
      animationType: 'primary-frequency-table-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('f(v)');
    expect(topic?.formulaLatex).toContain('n');
    expect(topic?.conditions.join(' ')).toContain('不同数值按升序列为 1、2、3、4、5');
    expect(topic?.conditions.join(' ')).toContain('频数合计 3+4+3+3+2=15');
    expect(topic?.conditions.join(' ')).toContain('不讲众数判定、相对频数或百分率');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement',
      'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/intfreq.htm',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-frequency-table-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('f(v)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('3+4+3+3+2=15');
    expect(cells[5]).toContain('不比较众数');
  });

  it('量角器专题登记 0°–180°整度测量和作图，范围不扩展到角关系', () => {
    const topic = topics.find((item) => item.id === 'primary-angle-measurement-protractor');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '用量角器测量和画整度角',
      animationType: 'primary-angle-measurement-protractor-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('m(\\angle AOB)');
    expect(topic?.formulaLatex).toContain('0^\\circ');
    expect(topic?.conditions.join(' ')).toContain('每一小格表示 1°');
    expect(topic?.conditions.join(' ')).toContain('不扩展到锐角、直角、钝角或平角分类');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.thecorestandards.org/Math/Content/4/MD/C/6/',
      'https://www.thecorestandards.org/Math/Content/4/MD/C/5/a/',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-angle-measurement-protractor` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('m(∠AOB)=θ°');
    expect(cells[3]).toContain('0°≤θ≤180°');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不扩展到角分类');
  });

  it('角分类专题单独登记四种严格边界，不重复量角器测量和作图', () => {
    const topic = topics.find((item) => item.id === 'primary-angle-classification');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '角的分类：锐角、直角、钝角与平角',
      animationType: 'primary-angle-classification-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('0^\\circ<\\theta<90^\\circ');
    expect(topic?.formulaLatex).toContain('\\theta=90^\\circ');
    expect(topic?.formulaLatex).toContain('90^\\circ<\\theta<180^\\circ');
    expect(topic?.formulaLatex).toContain('\\theta=180^\\circ');
    expect(topic?.conditions.join(' ')).toContain('0°是零角');
    expect(topic?.conditions.join(' ')).toContain('大于 180°的反角不在本专题范围');
    expect(topic?.conditions.join(' ')).toContain('不讲量角器测量/作图');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-angle-classification` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('0°<θ<90°');
    expect(cells[3]).toContain('θ=90°');
    expect(cells[3]).toContain('90°<θ<180°');
    expect(cells[3]).toContain('θ=180°');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不含量角器测量/作图');
  });

  it('余角与补角以90°或180°角度和单独登记，不把相邻作为条件', () => {
    const topic = topics.find((item) => item.id === 'primary-angle-complementary-supplementary');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '余角与补角：角度和决定关系',
      animationType: 'primary-angle-complementary-supplementary-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('90^\\circ');
    expect(topic?.formulaLatex).toContain('180^\\circ');
    expect(topic?.conditions.join(' ')).toContain('不必相邻，也不必共顶点');
    expect(topic?.conditions.join(' ')).toContain('不扩展到量角器测量/作图、角分类');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-angle-complementary-supplementary` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('α+β=90°');
    expect(cells[3]).toContain('α+β=180°');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不要求相邻');
  });

  it('固定整数极差独立记录最大值减最小值及相同端点对照', () => {
    const topic = topics.find((item) => item.id === 'primary-range-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '极差：最大值与最小值之差',
      animationType: 'primary-range-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('x_{\\max}-x_{\\min}');
    expect(topic?.conditions.join(' ')).toContain('记录 A 与 B 的中间记录不同但极差相同');
    expect(topic?.conditions.join(' ')).toContain('不能描述中间记录怎样分散');
    expect(topic?.sources.some((source) => source.url === 'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-range-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('R=x_max−x_min');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('极差都为 12');
    expect(cells[5]).toContain('极差不描述中间数据的分散情况');
  });

  it('固定整数四分位距说明半组约定并只计算 Q₃−Q₁', () => {
    const topic = topics.find((item) => item.id === 'primary-interquartile-range-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '四分位距：Q₃−Q₁ 表示中间一半数据的跨度',
      animationType: 'primary-interquartile-range-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('Q_3-Q_1');
    expect(topic?.conditions.join(' ')).toContain('奇数条记录先排除总体中位数');
    expect(topic?.conditions.join(' ')).toContain('四分位数在不同资料中存在多种计算约定');
    expect(topic?.conditions.join(' ')).toContain('不扩展到异常值围栏');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/iqrange.htm',
      'https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data',
      'https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-interquartile-range-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('IQR=Q3−Q1');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('IQR=9');
    expect(cells[5]).toContain('IQR=6');
  });

  it('固定整数平均绝对偏差明确以算术平均数为中心并区分中位绝对偏差', () => {
    const topic = topics.find((item) => item.id === 'primary-mean-absolute-deviation-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '平均绝对偏差：平均每条记录离算术平均数多远',
      animationType: 'primary-mean-absolute-deviation-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('x_i-\\bar{x}');
    expect(topic?.conditions.join(' ')).toContain('第一组绝对偏差为 [2,0,0,2]，第二组为 [3,1,1,3]');
    expect(topic?.conditions.join(' ')).toContain('中位绝对偏差是不同概念');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/other-measures-of-spread/a/mean-absolute-deviation-mad-review',
      'https://statisticsbyjim.com/basics/mean-absolute-deviation/',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-mean-absolute-deviation-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('MAD=(1/n)Σabs(xᵢ−x̄)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('MAD 分别为 1、2');
    expect(cells[5]).toContain('不含中位绝对偏差');
  });

  it('固定整数记录方差与标准差使用总体分母并区别样本方差', () => {
    const topic = topics.find((item) => item.id === 'primary-variance-standard-deviation-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '固定整数记录的方差与标准差：平均平方偏差与开平方',
      animationType: 'primary-variance-standard-deviation-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('\\frac{1}{N}');
    expect(topic?.conditions.join(' ')).toContain('方差为 1、标准差为 1');
    expect(topic?.conditions.join(' ')).toContain('不使用样本方差的 n−1 分母');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data',
      'https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-variance-standard-deviation-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('σ²=(1/N)Σ(xᵢ−μ)²');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('方差为 1、4、0');
    expect(cells[5]).toContain('不使用样本 n−1');
  });

  it('分数乘法矩形面积模型在登记表与主汇总表中保留公式、范围和示例', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-multiplication-area');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '分数乘法：用矩形面积模型理解分数相乘',
      animationType: 'fraction-multiplication-area-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('\\frac{ac}{bd}');
    expect(topic?.conditions.join(' ')).toContain('不处理零分数');
    expect(topic?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-multiplication-area` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('ac/(bd)');
    expect(cells[5]).toContain('6/15=2/5');
    expect(cells[5]).toContain('不含零分数');
  });

  it('整数乘正真分数以重复等组关系独立登记，且不混入分数乘分数模型', () => {
    const topic = topics.find((item) => item.id === 'primary-integer-times-proper-fraction');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '整数乘正真分数：把同一分数重复 n 组',
      animationType: 'integer-times-proper-fraction-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('n\\times\\frac{a}{b}=\\frac{na}{b}');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['multiplier', 'numerator', 'denominator']);
    expect(topic?.conditions.join(' ')).toContain('不扩展到分数乘分数矩形面积模型');
    expect(topic?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4/tasks/857')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-integer-times-proper-fraction` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('n×(a/b)=(n×a)/b');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('4×2/5=8/5=1 3/5');
    expect(cells[5]).toContain('不约分');
    expect(cells[5]).toContain('不含分数乘分数');
  });

  it('正真分数除以正整数主题明确等分推导、来源范围与未约分边界', () => {
    const topic = topics.find((item) => item.id === 'primary-proper-fraction-divided-by-integer');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '正真分数除以正整数：平均分成 n 份',
      animationType: 'proper-fraction-divided-by-integer-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('\\frac{a}{b}\\div n=\\frac{a}{bn}');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['numerator', 'denominator', 'divisor']);
    expect(topic?.conditions.join(' ')).toContain('不扩展到分数除分数');
    expect(topic?.sources.some((source) => source.url === 'https://curriculum.illustrativemathematics.org/k5/teachers/grade-5/unit-3/lesson-11/lesson.html')).toBe(true);
    expect(topic?.sources.some((source) => source.url === 'https://corestandards.org/wp-content/uploads/2023/09/ADA-Compliant-Math-Standards.pdf')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-proper-fraction-divided-by-integer` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('a/b÷n=a/(bn)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('2/3÷4=2/12');
    expect(cells[5]).toContain('一般式由单位分数等分模型推导');
    expect(cells[5]).toContain('不含分数除分数');
  });

  it('假分数与带分数双向互化主题在详情和主表中保持正数、原分母与整除边界', () => {
    const topic = topics.find((item) => item.id === 'primary-improper-fraction-mixed-number-conversion');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '假分数与带分数互化：按分母成组',
      animationType: 'improper-fraction-mixed-number-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('p=kq+r');
    expect(topic?.parameters.map((parameter) => parameter.key)).toEqual(['direction', 'numerator', 'denominator', 'whole', 'remainder']);
    expect(topic?.conditions.join(' ')).toContain('不自动约分');
    expect(topic?.conditions.join(' ')).toContain('不处理真分数转带分数');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-improper-fraction-mixed-number-conversion` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('p=kq+r');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('8/5=1 3/5');
    expect(cells[5]).toContain('12/4=3');
    expect(cells[5]).toContain('不约分');
  });

  it('分数约分专题在详情登记与主汇总表中保留正真分数和最简边界', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-simplification');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '分数约分为最简分数',
      animationType: 'fraction-simplification-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.conditions.join(' ')).toContain('0<a<b');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-simplification` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('g=gcd(a,b)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('10/15=2/3');
    expect(cells[5]).toContain('gcd(2,3)=1');
    expect(cells[5]).toContain('不含零分子');
  });

  it('固定数据象形图在详情登记和主汇总表中保留图例单位与整图标边界', () => {
    const topic = topics.find((item) => item.id === 'primary-scaled-pictograph');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '象形统计图：读图例并比较分类数量', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.parameters).toEqual([{ key: 'keyUnit', label: '图例：每个完整星形代表', min: 1, max: 5, step: 1, initial: 2, unit: '票' }]);
    expect(topic?.conditions.join(' ')).toContain('不使用半图标');
    expect(topic?.sources.some((source) => source.url === 'https://www.thecorestandards.org/Math/Content/3/MD/B/3/')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-scaled-pictograph` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('小学数学主题参考');
    expect(cells[3]).toContain('Nᵢ=pᵢ×u');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('四类固定数据');
    expect(cells[5]).toContain('不含半图标');
  });

  it('梯形面积专题在详情登记表和六列表中保留推导与垂直高范围', () => {
    const topic = topics.find((item) => item.id === 'primary-trapezoid-area');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '梯形面积：两底之和乘高的一半',
      animationType: 'trapezoid-area-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('\\frac{1}{2}(a+b)h');
    expect(topic?.conditions.join(' ')).toContain('斜边不是高');
    expect(topic?.derivation.join(' ')).toContain('½ah 与 ½bh');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-trapezoid-area` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('具体年级与教材版本待核');
    expect(cells[3]).toContain('S=½(a+b)h');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('沿对角线');
    expect(cells[5]).toContain('18 cm²');
    expect(cells[5]).toContain('16.5 cm²');
    expect(cells[5]).toContain('斜边不是高');
  });

  it('千分位小数加法在详情登记表和六列表中保留范围与连续进位边界', () => {
    const topic = topics.find((item) => item.id === 'primary-decimal-addition-thousandths');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '千分位小数加法中的数位对齐与连续进位',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('N_A+N_B');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；千分位方法扩展示例，不绑定年级或教材', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-decimal-addition-thousandths` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('千分位方法扩展示例');
    expect(cells[3]).toContain('N_A+N_B');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('5.997+2.006=8.003');
    expect(cells[5]).toContain('进至十位');
  });

  it('千分位小数减法在详情登记表和六列表中保持固定三位、非负差范围', () => {
    const topic = topics.find((item) => item.id === 'primary-decimal-subtraction-thousandths');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '千分位小数减法中的数位对齐与连续退位',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('N_A-N_B');
    expect(topic?.formulaLatex).toContain('N_A\\ge N_B');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；千分位方法扩展示例，不绑定年级或教材', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-decimal-subtraction-thousandths` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('千分位方法扩展示例');
    expect(cells[3]).toContain('N_A−N_B');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('5.003−2.678=2.325');
    expect(cells[5]).toContain('A<B 显示范围提示');
  });

  it('正四棱锥截面积积分专题在详情登记表和六列表中保持范围一致', () => {
    const topic = topics.find((item) => item.id === 'senior-square-pyramid-volume-slicing-integral');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'math', title: '正四棱锥体积：截面积积分', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('s=a');
    expect(topic?.formulaLatex).toContain('A=a^2');
    expect(topic?.formulaLatex).toContain('V=\\int_0^h A');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '高中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-square-pyramid-volume-slicing-integral` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('高中数学');
    expect(cells[3]).toContain('A=a²(1−z/h)²');
    expect(cells[3]).toContain('V=∫₀ʰA dz=a²h/3');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('a=6 cm、h=4 cm');
    expect(cells[5]).toContain('48 cm³');
    expect(cells[5]).toContain('不扩展表面积、棱台');
  });

  it('长度单位换算专题在登记表与主汇总表中保持独立范围', () => {
    const topic = topics.find((item) => item.id === 'primary-length-unit-conversion');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '长度单位换算：mm、cm、m、km', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe('10\\,\\mathrm{mm}=1\\,\\mathrm{cm},\\quad100\\,\\mathrm{cm}=1\\,\\mathrm{m},\\quad1000\\,\\mathrm{m}=1\\,\\mathrm{km}');
    expect(detailedRows.filter((row) => row.id === 'primary-length-unit-conversion')).toEqual([
      { id: 'primary-length-unit-conversion', title: topic!.title, stage: '小学数学长度主题参考；年级与教材版本待核对', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-length-unit-conversion` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('10 mm=1 cm');
    expect(cells[3]).toContain('1000 m=1 km');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不涉及地图、面积、体积、速度');
  });

  it('三部分按比例分配专题在登记表与主汇总表中保持三项范围', () => {
    const topic = topics.find((item) => item.id === 'primary-three-part-ratio-allocation');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '三部分按比例分配', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'primary-three-part-ratio-allocation')).toEqual([
      { id: 'primary-three-part-ratio-allocation', title: topic!.title, stage: '小学数学比例应用参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-three-part-ratio-allocation` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('n=p+q+r');
    expect(cells[3]).toContain('C=ru');
    expect(cells[5]).toContain('三部分正整数份数比');
    expect(cells[5]).toContain('零总量三份为 0');
  });

  it('单点电荷电势差在登记表与主表中保持 B 减 A 的范围', () => {
    const topic = topics.find((item) => item.id === 'senior-point-charge-potential-difference');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', title: '单个点电荷产生的两点间电势差', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-point-charge-potential-difference')).toEqual([
      { id: 'senior-point-charge-potential-difference', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-point-charge-potential-difference` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('V_B−V_A');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不含电场矢量');
  });

  it('平行四边形对边相等专题在登记表与主汇总表中保持一致', () => {
    const topic = topics.find((item) => item.id === 'junior-parallelogram-opposite-sides');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'junior-parallelogram-opposite-sides')).toEqual([
      { id: 'junior-parallelogram-opposite-sides', title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-parallelogram-opposite-sides` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('AB=CD');
    expect(cells[3]).toContain('ASA');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('不含逆命题');
  });

  it('对顶角相等专题在登记表与主汇总表中限定两条相交直线', () => {
    const topic = topics.find((item) => item.id === 'junior-vertical-angles-equal');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', title: '对顶角相等：两条相交直线的角关系', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.conditions.join(' ')).toContain('不扩展到平行线与截线');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
    expect(detailedRows.filter((row) => row.id === 'junior-vertical-angles-equal')).toEqual([
      { id: 'junior-vertical-angles-equal', title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-vertical-angles-equal` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('m(∠AOB)=m(∠COD)');
    expect(cells[3]).toContain('m(∠BOC)=m(∠DOA)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('两条相交直线');
    expect(cells[5]).toContain('不扩展到平行线');
  });

  it('平行线内错角专题在登记表和主汇总表中限定一对内错角', () => {
    const topic = topics.find((item) => item.id === 'junior-alternate-interior-angles-equal');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', title: '平行线被截线所截：内错角相等', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.conditions.join(' ')).toContain('位于截线 t 的两侧');
    expect(topic?.conditions.join(' ')).toContain('不讨论逆命题、同位角');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-alternate-interior-angles-equal` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('m(∠APQ)=m(∠PQR)=θ');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不含逆命题');
  });

  it('平行线同位角专题在登记表和主汇总表中限定一对同位角', () => {
    const topic = topics.find((item) => item.id === 'junior-corresponding-angles-equal');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', title: '平行线被截线所截：同位角相等', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.conditions.join(' ')).toContain('处于相同相对位置');
    expect(topic?.conditions.join(' ')).toContain('不讨论逆命题、内错角');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/contemporary-mathematics/pages/10-2-angles')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-corresponding-angles-equal` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('m(∠BPR)=m(∠DQP)=θ');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不含逆命题');
  });

  it('垂径定理专题在登记表与六列表主索引中各有一条一致的草稿记录', () => {
    const topic = topics.find((item) => item.id === 'junior-perpendicular-chord-bisector');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', title: '垂径定理：圆心垂线平分弦', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'junior-perpendicular-chord-bisector')).toEqual([
      { id: 'junior-perpendicular-chord-bisector', title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-perpendicular-chord-bisector` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[0]).toBe('`junior-perpendicular-chord-bisector`');
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('七至九年级常见编排参考');
    expect(cells[3]).toContain('OM⊥AB⇒AM=MB');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不含弧平分、逆命题');
  });

  it('圆周角专题在六列表主汇总表中标明同圆、所对小弧与范围边界', () => {
    const topic = topics.find((item) => item.id === 'junior-inscribed-central-angle');
    expect(topic).toMatchObject({ reviewStatus: 'draft', lastReviewed: null });
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-inscribed-central-angle` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toBe('`∠ACB=½∠AOB`');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('关于 O 的水平中心线对称');
    expect(cells[5]).toContain('位于 AB 优弧内部');
    expect(cells[5]).toContain('不含直径/半圆特例');
  });

  it('圆切线专题在登记表和六列表主表中仅登记切点处垂直性质', () => {
    const topic = topics.find((item) => item.id === 'junior-circle-tangent-radius-perpendicular');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', title: '圆的切线性质：切线垂直于切点半径', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'junior-circle-tangent-radius-perpendicular')).toEqual([
      { id: 'junior-circle-tangent-radius-perpendicular', title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-circle-tangent-radius-perpendicular` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[0]).toBe('`junior-circle-tangent-radius-perpendicular`');
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('七至九年级常见编排参考');
    expect(cells[2]).toContain('教材映射待核');
    expect(cells[3]).toContain('OT⊥ℓ');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不含逆命题、两切线段关系');
  });

  it('两切线段相等专题在登记表和六列表主表中限定同圆、同外点与 HL/RHS 证明', () => {
    const topic = topics.find((item) => item.id === 'junior-circle-tangent-segments-equal');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', title: '圆外一点引两条切线：切线段相等', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'junior-circle-tangent-segments-equal')).toEqual([
      { id: 'junior-circle-tangent-segments-equal', title: topic!.title, stage: '初中数学', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-circle-tangent-segments-equal` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('七至九年级常见编排参考');
    expect(cells[2]).toContain('教材映射待核');
    expect(cells[3]).toContain('PA=PB');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('HL/RHS');
    expect(cells[5]).toContain('不含逆命题、割线、圆幂');
  });

  it('当前专题在六列表主汇总表中恰有一条与运行时数据一致的记录', () => {
    const topic = topics.find((item) => item.id === 'junior-linear-inequality');
    expect(topic).toBeDefined();
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-linear-inequality` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[0]).toBe('`junior-linear-inequality`');
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toBe('七至九年级常见编排参考');
    expect(cells[3]).toBe('`ax+b⋈c`（`a≠0`）；a<0 时乘除反向关系');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不含不等式组、绝对值、含参和应用题解析');
  });

  it('平行板电场能量密度专题在登记表与主汇总表中保持独立范围', () => {
    const topic = topics.find((item) => item.id === 'senior-parallel-plate-field-energy-density');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', title: '理想平行板间电场能量密度', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-parallel-plate-field-energy-density')).toEqual([
      { id: 'senior-parallel-plate-field-energy-density', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-parallel-plate-field-energy-density` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[0]).toBe('`senior-parallel-plate-field-energy-density`');
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('高中物理');
    expect(cells[3]).toContain('u_E=½ε₀E²');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('静态均匀场 SVG');
    expect(cells[5]).toContain('不含介质');
  });

  it('库仑定律专题在登记表和主汇总表中限定两个静止点电荷', () => {
    const topic = topics.find((item) => item.id === 'senior-coulombs-law-point-charges');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-coulombs-law-point-charges')).toEqual([
      { id: 'senior-coulombs-law-point-charges', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-coulombs-law-point-charges` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('F=kₑ|q₁q₂|/r²');
    expect(cells[3]).toContain('同号排斥、异号吸引');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('真空静止点电荷一维 SVG');
    expect(cells[5]).toContain('不含多电荷叠加、介质和运动电荷');
  });

  it('单点电荷电场专题在登记表与主汇总表中限定静止单源径向场', () => {
    const topic = topics.find((item) => item.id === 'senior-point-charge-electric-field');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-point-charge-electric-field')).toEqual([
      { id: 'senior-point-charge-electric-field', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-point-charge-electric-field` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('E=kₑ|Q|/r²');
    expect(cells[3]).toContain('正源向外、负源向内');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('单个静止点电荷径向 SVG');
    expect(cells[5]).toContain('不含多源叠加');
  });

  it('两点电荷场叠加专题在主索引中明确带符号一维方向', () => {
    const topic = topics.find((item) => item.id === 'senior-two-point-charge-electric-field-superposition');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', title: '同一直线上两个点电荷的电场叠加', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-two-point-charge-electric-field-superposition')).toEqual([
      { id: 'senior-two-point-charge-electric-field-superposition', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-two-point-charge-electric-field-superposition` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('Eₓ=E₁ₓ+E₂ₓ');
    expect(cells[3]).toContain('q₁/r₁²−q₂/r₂²');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('带符号分量');
    expect(cells[5]).toContain('不含二维/三维分量');
  });

  it('点电荷电势与电势能专题在主表中区分源电势和相互作用能', () => {
    const topic = topics.find((item) => item.id === 'senior-point-charge-electric-potential-energy');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', title: '点电荷的电势与电势能', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-point-charge-electric-potential-energy')).toEqual([
      { id: 'senior-point-charge-electric-potential-energy', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-point-charge-electric-potential-energy` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('V=kₑQ/r');
    expect(cells[3]).toContain('U=qV=kₑQq/r');
    expect(cells[3]).toContain('V(∞)=U(∞)=0');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('标量');
    expect(cells[5]).toContain('不含多源叠加');
  });

  it('两点电荷电势叠加专题在主表中明确带符号标量代数和', () => {
    const topic = topics.find((item) => item.id === 'senior-two-point-charge-electric-potential-superposition');
    expect(topic).toMatchObject({ stage: 'senior', subject: 'physics', title: '同一直线上两个点电荷的标量电势叠加', reviewStatus: 'draft', lastReviewed: null });
    expect(detailedRows.filter((row) => row.id === 'senior-two-point-charge-electric-potential-superposition')).toEqual([
      { id: 'senior-two-point-charge-electric-potential-superposition', title: topic!.title, stage: '高中物理', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `senior-two-point-charge-electric-potential-superposition` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('V=V₁+V₂');
    expect(cells[3]).toContain('q₁/r₁+q₂/r₂');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('带符号标量代数相加');
    expect(cells[5]).toContain('不含电场矢量');
  });

  it('方程组消元专题在六列表主汇总表中明确唯一解边界与懒加载动画', () => {
    const topic = topics.find((item) => item.id === 'junior-linear-system-elimination');
    expect(topic).toBeDefined();
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-linear-system-elimination` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[0]).toBe('`junior-linear-system-elimination`');
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toBe('七至九年级常见编排参考');
    expect(cells[3]).toContain('ak+1');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不含图像法、代入法、三元方程组');
  });

  it('反比例函数在主汇总表中列明非零范围、图像与审核状态', () => {
    const topic = topics.find((item) => item.id === 'junior-inverse-proportional-function');
    expect(topic).toMatchObject({ reviewStatus: 'draft', lastReviewed: null });
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-inverse-proportional-function` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('k≠0');
    expect(cells[3]).toContain('x≠0');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('坐标轴为渐近线');
    expect(cells[5]).toContain('不把控件范围当定义域');
  });

  it('相似三角形专题在主汇总表中限定给定相似条件和对应边比例', () => {
    const topic = topics.find((item) => item.id === 'junior-similar-triangle-proportions');
    expect(topic).toMatchObject({ reviewStatus: 'draft', lastReviewed: null });
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-similar-triangle-proportions` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('△ABC~△DEF');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不演示相似判定');
  });

  it('锐角三角函数专题在主汇总表中只列三种直角三角形边比并保留审核边界', () => {
    const topic = topics.find((item) => item.id === 'junior-acute-angle-trigonometry');
    expect(topic).toMatchObject({ reviewStatus: 'draft', lastReviewed: null });
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-acute-angle-trigonometry` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('sin θ=对边/斜边');
    expect(cells[3]).toContain('tan θ=对边/邻边');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('固定角度下同比缩放边比不变');
    expect(cells[5]).toContain('不含单位圆、反三角函数');
  });

  it('全等三角形专题在主汇总表中限定已知全等后的对应元素识别', () => {
    const topic = topics.find((item) => item.id === 'junior-congruent-triangle-correspondence');
    expect(topic).toMatchObject({ reviewStatus: 'draft', lastReviewed: null });
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `junior-congruent-triangle-correspondence` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('△ABC≅△DEF');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('专属懒加载 SVG');
    expect(cells[5]).toContain('不演示全等判定');
  });

  it('七个历史索引行与运行时标题、学段及未审核状态一致', () => {
    for (const id of historicalIds) {
      const topic = topics.find((item) => item.id === id);
      expect(topic, id).toBeDefined();
      expect(topic).toMatchObject({ stage: 'senior', subject: 'math', reviewStatus: 'draft', lastReviewed: null });
      expect(detailedRows.find((row) => row.id === id)).toEqual({
        id,
        title: topic!.title,
        stage: '高中数学',
        status: '`draft`',
      });
    }
  });
  it('同分母分数加法专题在登记表与主汇总表中保持不约分边界', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-addition-same-denominator');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '同分母分数加法：合并相同大小的份数', animationType: 'fraction-addition-same-denominator-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe('\\frac{a}{n}+\\frac{b}{n}=\\frac{a+b}{n}');
    expect(topic?.conditions.join(' ')).toContain('a+b≤n');
    expect(topic?.conditions.join(' ')).toContain('不涉及异分母、通分、约分或超过一个整体');
    expect(topic?.exercises[1].answer).toBe('8/8');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([{ id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' }]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-addition-same-denominator` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('小学数学主题参考');
    expect(cells[3]).toContain('a/n+b/n');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('3/8+2/8=5/8');
    expect(cells[5]).toContain('不约分');
  });

  it('异分母分数加法专题限定通分、非负真分数和不约分结果', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-addition-different-denominators');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '异分母分数加法：先通分再合并相同份数', animationType: 'fraction-addition-different-denominators-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('lcm');
    expect(topic?.conditions.join(' ')).toContain('b、d 为 2–10 的不同整数');
    expect(topic?.conditions.join(' ')).toContain('不涉及减法、乘除');
    expect(topic?.exercises[0].answer).toBe('7/12');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([{ id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' }]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-addition-different-denominators` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('lcm(b,d)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('最小公分母');
    expect(cells[5]).toContain('不约分');
  });

  it('异分母分数减法专题限定通分、非负真分数和不约分结果', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-subtraction-different-denominators');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '异分母分数减法：先通分再相减', animationType: 'fraction-subtraction-different-denominators-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('lcm}(b,d)');
    expect(topic?.conditions.join(' ')).toContain('0≤a<b、0≤c<d');
    expect(topic?.conditions.join(' ')).toContain('不生成负差');
    expect(topic?.exercises[1].answer).toBe('7/12');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([{ id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' }]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-subtraction-different-denominators` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('lcm(b,d)');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('3/4−1/3=9/12−4/12=5/12');
    expect(cells[5]).toContain('不约分');
  });

  it('异分母分数大小比较专题只用最小公分母通分法且登记文档示例', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-comparison-different-denominators');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '异分母分数大小比较：先通分再比较', animationType: 'fraction-comparison-different-denominators-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('\\operatorname{lcm}(b,d)');
    expect(topic?.conditions.join(' ')).toContain('1≤a<b、1≤c<d');
    expect(topic?.conditions.join(' ')).toContain('不采用其他比较方法');
    expect(topic?.sources.some((source) => source.url === 'https://www2.cde.ca.gov/cacs/id/web/377')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([{ id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' }]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-comparison-different-denominators` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('L=lcm(b,d)');
    expect(cells[5]).toContain('2/3>3/5');
    expect(cells[5]).toContain('不含零分数');
  });

  it('同分母分数减法专题在登记表与主汇总表中保持 a≤b 且结果非负', () => {
    const topic = topics.find((item) => item.id === 'primary-fraction-subtraction-same-denominator');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '同分母分数减法：从相同大小的份数中取走', animationType: 'fraction-subtraction-same-denominator-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toBe('\\frac{b}{n}-\\frac{a}{n}=\\frac{b-a}{n}');
    expect(topic?.conditions.join(' ')).toContain('0≤a≤b≤n');
    expect(topic?.conditions.join(' ')).toContain('不涉及异分母、负结果或约分');
    expect(topic?.exercises[1].answer).toBe('0/8');
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([{ id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' }]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-fraction-subtraction-same-denominator` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('小学数学主题参考');
    expect(cells[3]).toContain('b/n−a/n');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('7/8−2/8=5/8');
    expect(cells[5]).toContain('保留同分母原始形式');
  });

  it('等值分数只展示同一个整体内分子分母同乘正整数', () => {
    const topic = topics.find((item) => item.id === 'primary-equivalent-fractions');
    expect(topic).toMatchObject({ stage: 'primary', subject: 'math', title: '等值分数：同乘分子和分母表示同一部分', animationType: 'equivalent-fractions-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('\\frac{a}{n}=\\frac{ka}{kn}');
    expect(topic?.conditions.join(' ')).toContain('0≤a≤n');
    expect(topic?.conditions.join(' ')).toContain('不涉及约分、通分');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions')).toBe(true);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([{ id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' }]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-equivalent-fractions` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('a/n=(ka)/(kn)');
    expect(cells[5]).toContain('1/2=2/4');
    expect(cells[5]).toContain('不含约分');
  });

  it('双条形统计图在登记表与主汇总表中保留固定数据、共用轴和草稿边界', () => {
    const topic = topics.find((item) => item.id === 'primary-double-bar-chart');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '双条形统计图：比较两组固定分类数据',
      animationType: 'double-bar-chart-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.formulaLatex).toContain('h_{ij}=k f_{ij}');
    expect(topic?.parameters).toEqual([]);
    expect(topic?.conditions.join(' ')).toContain('苹果 (9,4)、香蕉 (4,7)、橙子 (5,5)、梨 (2,4)');
    expect(topic?.conditions.join(' ')).toContain('0–10 人、每格 2 人');
    expect(topic?.conditions.join(' ')).toContain('不做代表性推断');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['7', '5', '相同']);
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.open.edu/openlearn/ocw/mod/oucontent/view.php?id=83404&section=3.1.3',
      'https://k12.libretexts.org/Bookshelves/Mathematics/Statistics/02%3A_Visualizing_Data_-_Data_Representation/2.03%3A_Bar_Graphs/2.3.02%3A_Double_Bar_Graphs',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-double-bar-chart` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[2]).toContain('小学数学主题参考');
    expect(cells[3]).toContain('hᵢⱼ=kfᵢⱼ');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('两班各 20 人');
    expect(cells[5]).toContain('非真实调查');
    expect(cells[5]).toContain('不推断中国教材年级映射');
  });

  it('点图只表示固定虚构整数记录，且覆盖表与主汇总行一致', () => {
    const topic = topics.find((item) => item.id === 'primary-dot-plot-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '点图：在数轴上读取数值频数',
      animationType: 'primary-dot-plot-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.parameters).toEqual([]);
    expect(topic?.conditions.join(' ')).toContain('12 条虚构整数记录');
    expect(topic?.conditions.join(' ')).toContain('同值点逐个向上等间距堆叠');
    expect(topic?.conditions.join(' ')).toContain('不计算均值、中位数、极差、分布形状或概率');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://www.thecorestandards.org/Math/Content/6/SP/B/4/',
      'https://tasks.illustrativemathematics.org/content-standards/6/SP/B/4/tasks/1026',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-dot-plot-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('每个点=1 条');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('12 条虚构整数记录');
    expect(cells[5]).toContain('不推断中国教材年级映射');
  });

  it('等组距直方图只统计固定整数记录的半开区间频数，且覆盖表与主汇总行一致', () => {
    const topic = topics.find((item) => item.id === 'primary-histogram-equal-width-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '直方图：按等宽区间读取整数数据频数',
      animationType: 'primary-histogram-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.parameters).toEqual([]);
    expect(topic?.formulaLatex).toContain('a_j\\le x_i<a_j+w');
    expect(topic?.conditions.join(' ')).toContain('20 条虚构的整数阅读时长记录');
    expect(topic?.conditions.join(' ')).toContain('左端点计入本区间、右端点不计入');
    expect(topic?.conditions.join(' ')).toContain('频率密度、相对频率/百分率、概率推断');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs',
      'https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-histogram-equal-width-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('fⱼ');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('20 条固定虚构整数阅读时长记录');
    expect(cells[5]).toContain('频数 4、5、6、5');
    expect(cells[5]).toContain('不含不等宽区间');
  });

  it('箱线图固定七条整数记录并按排除中位数的两半约定计算五数概括', () => {
    const topic = topics.find((item) => item.id === 'primary-box-plot-fixed-integer-data');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '箱线图：由五数概括画出箱与须',
      animationType: 'primary-box-plot-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.parameters).toEqual([]);
    expect(topic?.conditions.join(' ')).toContain('固定的虚构整数记录');
    expect(topic?.conditions.join(' ')).toContain('Q₂=5');
    expect(topic?.conditions.join(' ')).toContain('Q₁=3、Q₃=9');
    expect(topic?.conditions.join(' ')).toContain('不使用异常值围栏');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots',
      'https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm',
      'https://stats.libretexts.org/Courses/Rio_Hondo_College/Math_130%3A_Statistics/02%3A_Descriptive_Statistics/2.1.1%3A_Five_Number_Summary_and_Box_Plots_Part_1',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-box-plot-fixed-integer-data` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('S₅');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('五数概括为 2、3、5、9、11');
    expect(cells[5]).toContain('不推断中国教材年级映射');
  });

  it('扇形图只表示互斥且完整的固定分类份额，且覆盖表与主汇总行一致', () => {
    const topic = topics.find((item) => item.id === 'primary-pie-chart-fixed-categories');
    expect(topic).toMatchObject({
      stage: 'primary',
      subject: 'math',
      title: '扇形统计图：固定分类数据的整体份额',
      animationType: 'primary-pie-chart-2d',
      reviewStatus: 'draft',
      lastReviewed: null,
    });
    expect(topic?.parameters).toEqual([]);
    expect(topic?.conditions.join(' ')).toContain('16 名学生各选一种课余活动');
    expect(topic?.conditions.join(' ')).toContain('四类互斥且穷尽');
    expect(topic?.conditions.join(' ')).toContain('份额依次为 1/2、1/4、1/8、1/8');
    expect(topic?.conditions.join(' ')).toContain('不讲百分率、随机概率、总体代表性推断');
    expect(topic?.sources.map((source) => source.url)).toEqual([
      'https://openstax.org/books/contemporary-mathematics/pages/8-2-visualizing-data',
      'https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling',
    ]);
    expect(detailedRows.filter((row) => row.id === topic!.id)).toEqual([
      { id: topic!.id, title: topic!.title, stage: '小学数学主题参考；具体年级与教材版本待核', status: '`draft`' },
    ]);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `primary-pie-chart-fixed-categories` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells).toHaveLength(6);
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('pᵢ=fᵢ/N');
    expect(cells[4]).toBe('草稿');
    expect(cells[5]).toContain('16 名学生');
    expect(cells[5]).toContain('不推断中国教材年级映射');
  });

  it('有限重复试验频率专题在初中数学主汇总表中明确标为估计', () => {
    const topic = topics.find((item) => item.id === 'probability-from-relative-frequency');
    expect(topic).toMatchObject({ stage: 'junior', subject: 'math', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain('\\frac{m}{n}');
    expect(topic?.conditions.join(' ')).toContain('不生成随机记录');
    expect(topic?.conditions.join(' ')).toContain('不表示有限频率必然稳定或收敛');
    expect(topic?.sources.some((source) => source.url === 'https://openstax.org/books/principles-data-science/pages/3-4-probability-theory')).toBe(true);
    const rows = summarySection.split(/\r?\n/).filter((line) => line.startsWith('| `probability-from-relative-frequency` |'));
    expect(rows).toHaveLength(1);
    const cells = rows[0].slice(1, -1).split(' | ').map((cell) => cell.trim());
    expect(cells[1]).toBe(topic!.title);
    expect(cells[3]).toContain('m/n');
    expect(cells[5]).toContain('有限记录');
    expect(cells[5]).toContain('不生成随机试验');
  });

});
