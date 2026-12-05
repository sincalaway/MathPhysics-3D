import type { Topic } from '../../types/topic';

export const seniorSquarePyramidCircumsphereTopic = {
  id: 'senior-square-pyramid-circumsphere',
  title: '正四棱锥的外接球',
  subject: 'math', stage: 'senior', grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 正四棱锥外接球',
  formulaLatex: String.raw`a>0,\ h>0,\quad z=\frac{h^2-a^2/2}{2h},\quad R=\frac{a^2+2h^2}{4h}`,
  summary: '在正四棱锥顶点位于底面中心正上方的条件下，沿锥顶与底面对角线作真实比例轴截面，用等距代数求过锥顶和底面四角的外接球球心与半径。',
  variables: [
    { symbol: 'a', name: '底面正方形边长', unit: 'cm；a>0' },
    { symbol: 'h', name: '锥顶到底面的垂直高', unit: 'cm；h>0' },
    { symbol: 'z', name: '外接球球心在高所在直线上的有向高度', unit: 'cm；底面为 z=0' },
    { symbol: 'R', name: '外接球半径', unit: 'cm' },
  ],
  conditions: [
    '严格限定为正四棱锥：底面是边长 a 的正方形，顶点在底面中心正上方，a>0、h>0；球过锥顶和底面四角。',
    '球心因对称性在高所在直线上；令底面为 z=0、锥顶为 z=h，由底面角到球心的距离等于锥顶到球心的距离得到 z=(h²−a²/2)/(2h)，R=(a²+2h²)/(4h)。这是等距代数推导，不声称所列来源直接给出外接球式。',
    '当 h=a/√2 时球心在底面；h>a/√2 时在底面上方；h<a/√2 时允许球心在底面下方。默认 a=6 cm、h=4 cm 时 z=−0.25 cm、R=4.25 cm。',
    '动画采用过顶点及底面对角线的轴截面，底面两个角截距为 ±a/√2；不以底面边中点作截面，也不把斜高、垂高混淆，不暗示圆与边中点相切。',
    '二维截面按真实比例绘制但不是透视图，不能从透视图测量三维距离；进度仅是逐步讲解，不是实际运动或体积变化。本专题不加入内切球。',
  ],
  derivation: [
    '取底面中心 O 为 z=0，顶点 T 的坐标为 (0,h)，底面任一角在对角线轴截面中的横坐标为 ±a/√2。',
    '设球心为 C=(0,z)。由 C 到底面角与 C 到顶点等距：a²/2+z²=(h−z)²。展开并约去 z²，得 z=(h²−a²/2)/(2h)。',
    '代回 R²=(h−z)²，化简得 R=(a²+2h²)/(4h)，且 R>0；符号 z 决定球心在底面下方、底面上或底面上方。',
  ],
  parameters: [
    { key: 'side', label: '底面边长 a', min: 2, max: 10, step: 1, initial: 6, unit: 'cm' },
    { key: 'height', label: '垂直高 h', min: 1, max: 10, step: 1, initial: 4, unit: 'cm' },
  ],
  animationType: 'senior-square-pyramid-circumsphere-2d', difficulty: '进阶',
  examples: [{ prompt: 'a=6 cm、h=4 cm 的正四棱锥外接球球心高度和半径是多少？', answer: 'z=−0.25 cm，R=4.25 cm', explanation: 'z=(4²−6²/2)/(2×4)=−0.25；R=(6²+2×4²)/(4×4)=4.25。球心在底面下方。' }],
  exercises: [{ id: 'senior-square-pyramid-circumsphere-1', prompt: '当 a=6 cm、h=6/√2 cm 时，外接球球心相对底面在哪里？', answer: '在底面上（z=0）', explanation: 'h=a/√2 时 h²=a²/2，代入 z=(h²−a²/2)/(2h) 得 z=0。' }],
  relatedTopics: ['senior-square-pyramid-volume-surface-area'], curriculumTags: ['正四棱锥', '外接球', '球心', '垂直高', '底面对角线', '等距'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: 'Wolfram MathWorld · Square Pyramid', url: 'https://mathworld.wolfram.com/SquarePyramid.html', note: '只用于底面和高之定义；外接球式由本专题的等距代数推导。' },
    { label: 'Mathwords · Square Pyramid', url: 'https://www.mathwords.com/s/square_pyramid.htm', note: '只用于底面和高之定义；不声称直接给出本专题外接球公式。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
