import type { Topic } from '../../types/topic';

export const seniorEllipseStandardFormTopic = {
  id: 'senior-ellipse-standard-form',
  title: '椭圆标准方程与焦点',
  subject: 'math',
  stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核',
  chapter: '圆锥曲线 · 椭圆',
  formulaLatex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\ (a\\ge b>0),\\quad c^2=a^2-b^2;\\quad PF_1+PF_2=2a',
  summary: '在以原点为中心、长短轴与坐标轴平行的椭圆上，改变短半轴并观察标准方程、顶点、焦点，以及椭圆上任一点到两焦点距离之和。',
  variables: [
    { symbol: 'a', name: '长半轴（半长轴）', unit: '坐标单位；a>0' },
    { symbol: 'b', name: '短半轴（半短轴）', unit: '坐标单位；0<b≤a' },
    { symbol: 'c', name: '中心到焦点的距离，c=√(a²−b²)', unit: '坐标单位；c≥0' },
    { symbol: 'x、y', name: '椭圆上点的坐标', unit: '坐标单位' },
    { symbol: 'P、F₁、F₂', name: '椭圆上的点与两个焦点', unit: '平面点' },
  ],
  conditions: [
    '本主题只讨论中心在原点、长轴和短轴分别平行于 x 轴与 y 轴、没有平移或旋转的标准位置椭圆；不推广到一般二次曲线。',
    'a、b 为正半轴长度且 a≥b>0；c=√(a²−b²)，所以 a²=b²+c²。水平长轴时方程为 x²/a²+y²/b²=1、焦点为 (±c,0)；竖直长轴时方程为 x²/b²+y²/a²=1、焦点为 (0,±c)。',
    '椭圆定义为到两个固定焦点距离之和为常数的点集；对本标准式，任意椭圆点 P 满足 PF₁+PF₂=2a。坐标轴、方程和图中长度单位仅为数学示意，不代表物理量。',
    '当 b=a 时，方程退化为半径 a 的圆，c=0 且两个焦点重合于原点；此时长、短轴方向不唯一，水平/竖直选择只改变参数化表示。',
    '动画固定 a=5，b 使用 1–5 的整数滑块，并用水平/竖直按钮选方向；这些是有限演示取值，不是椭圆的完整合法范围，数学上允许任意 0<b≤a。',
    '播放进度用参数式描点并以数值近似显示焦点距离和；动画不是测量实验，也不包含平移、旋转、离心率、一般式配方、弧长或面积。',
  ],
  derivation: [
    '设水平椭圆的两个焦点为 F₁=(−c,0)、F₂=(c,0)，长轴顶点为 (±a,0)。在顶点处，两段焦距之和为 (a−c)+(a+c)=2a；按椭圆定义，椭圆上任一点 P=(x,y) 都满足 PF₁+PF₂=2a。',
    '将两段距离分别代入距离公式并整理，得到 x²/a²+y²/b²=1，其中 b²=a²−c²；因此 c²=a²−b²。竖直长轴时交换 x、y 的分母位置，方程为 x²/b²+y²/a²=1，焦点转到 y 轴。',
    '水平椭圆可参数化为 P=(a cos t,b sin t)，竖直椭圆为 P=(b cos t,a sin t)。这两个点均满足相应标准方程；代入距离公式，两焦点距离之和保持为 2a。',
  ],
  parameters: [
    { key: 'minor', label: '短半轴 b', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'orientation', label: '长轴方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平长轴' }, { value: 1, label: '竖直长轴' }] },
  ],
  animationType: 'ellipse-standard-form-2d',
  difficulty: '基础',
  examples: [
    { prompt: '椭圆 x²/25+y²/9=1 的长半轴、短半轴和焦点在哪里？', answer: 'a=5，b=3，焦点为 (−4,0) 与 (4,0)', explanation: '分母较大的 25 在 x² 下，所以长轴水平，a²=25、b²=9。由 c²=a²−b²=25−9=16 得 c=4，焦点坐标为 (±4,0)。' },
  ],
  exercises: [
    { id: 'senior-ellipse-standard-form-1', prompt: '椭圆 x²/25+y²/9=1 的两个焦点坐标是什么？', answer: '(−4,0)，(4,0)', explanation: '长轴水平，a=5、b=3；c²=a²−b²=25−9=16，所以 c=4，焦点是 (−c,0) 与 (c,0)。' },
  ],
  relatedTopics: [],
  curriculumTags: ['圆锥曲线', '椭圆', '标准方程', '焦点'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本主题的年级、教材或模块映射。' },
    { label: 'OpenStax Precalculus 2e §10.2 The Ellipse（LibreTexts 镜像）', url: 'https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.02%3A_The_Ellipse', note: '核对椭圆的两焦点距离和定义、原点为中心的水平/竖直标准式、长短轴与焦点位置，以及 c²=a²−b²；该来源不用于中国教材年级映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
