import { TopicSchema, type Topic } from '../../types/topic';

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
] satisfies Topic[];

export const seniorMathTopics: Topic[] = seniorMathTopicRecords.map((topic) => TopicSchema.parse(topic));
