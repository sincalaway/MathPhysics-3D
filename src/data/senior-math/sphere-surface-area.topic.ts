import type { Topic } from '../../types/topic';

export const seniorSphereSurfaceAreaTopic = {
  id: 'senior-sphere-surface-area', title: '球的表面积：平方关系', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 球的表面积',
  formulaLatex: String.raw`r>0,\quad S=4\pi r^2=\pi d^2,\quad d=2r`,
  summary: '只讨论半径 r>0 的球面，理解表面积 S=4πr² 及等价形式 S=πd²；平方单位与实心球体积严格分开。',
  variables: [
    { symbol: 'r', name: '球面半径', unit: '长度单位；r>0' },
    { symbol: 'd', name: '球面直径', unit: '长度单位；d=2r' },
    { symbol: 'S', name: '球面表面积', unit: '平方长度单位；S=4πr²=πd²' },
  ],
  conditions: [
    '只讨论半径 r>0 的球面（球的边界），表面积单位为平方长度单位；不把表面积当作实心球体积。',
    '直径 d=2r，因此 S=4πr²=πd²；不扩展半球总面积、球冠的一般问题、球壳、椭球、材料厚度或内外壁。',
    '动画进度 p∈[0,1] 表示从南极向北极的球冠高度 h 与直径 2r 的比；球冠曲面面积为 pS，包含背面、不含截面。它不是体积填充、真实展开或测量比例，p=0 和 p=1 是极限端点。',
    'SVG 与文字是二维图形对三维球面的示意；等价圆只用于表达公式关系，不声称球面可以无失真展开为一个圆。',
    '滑块仅提供 r∈[1,6] 的有限演示范围，不构成 r>0 的数学定义域限制；年级、教材模块映射与学科审核尚未完成，本条保持 draft。',
  ],
  derivation: [
    '球的表面积公式为 S=4πr²；半径平方说明长度放大时表面积按平方变化。',
    '由 d=2r 得 r=d/2，代入 S=4π(d/2)²，化简为 S=πd²。',
    '以球冠曲面面积 2πrh 作辅助示意：h=2rp，因此覆盖曲面面积 2πr(2rp)=pS；总表面积 S 固定。图形投影面积不等于实际曲面面积，覆盖包含看不到的背面。',
  ],
  parameters: [{ key: 'radius', label: '球面半径 r（演示范围）', min: 1, max: 6, step: 0.5, initial: 3, unit: 'cm' }],
  animationType: 'sphere-surface-area-3d', difficulty: '基础',
  examples: [
    { prompt: '球面半径 r=3 cm，表面积是多少？', answer: '36π cm²（约113.10 cm²）。', explanation: 'S=4πr²=4π×3²=36π cm²；这是平方厘米，不是体积。' },
    { prompt: '球面直径 d=6 cm，表面积是多少？', answer: '36π cm²（约113.10 cm²）。', explanation: 'S=πd²=π×6²=36π cm²，与 4πr² 等价。' },
  ],
  exercises: [
    { id: 'senior-sphere-surface-area-1', prompt: '球面半径 r=3 cm，求表面积（用 π 表示）。', answer: '36π cm²', explanation: 'S=4πr²=4π×3²=36π cm²。' },
    { id: 'senior-sphere-surface-area-2', prompt: '球面直径 d=10 cm，求表面积（用 π 表示）。', answer: '100π cm²', explanation: 'S=πd²=π×10²=100π cm²。' },
  ],
  relatedTopics: ['senior-sphere-volume', 'senior-right-cylinder-surface-area'], curriculumTags: ['球面', '表面积', '半径', '直径', '平方关系', '4πr²'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: 'CK-12 Middle School Math Concepts · Surface Area of Spheres', url: 'https://flexbooks.ck12.org/cbook/ck-12-middle-school-math-concepts-grade-8/section/8.14/primary/lesson/surface-area-of-spheres-msm8/', note: '经编辑团队事实核查的公开教学页面，明确给出 SA=4πr²，并由 d=2r 得到等价关系；不作中国教材映射。' },
    { label: 'OpenStax Prealgebra 2e · 9.6 Volume and Surface Area', url: 'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area', note: '公开教材的表面积概念与平方单位参考；不作中国教材映射。' },
    { label: 'MathWorld · Spherical Cap', url: 'https://mathworld.wolfram.com/SphericalCap.html', note: '球冠曲面面积 2πrh 用于覆盖进度辅助示意，不包括截面。' },
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作高中课程背景，不作年级、教材或模块映射。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
