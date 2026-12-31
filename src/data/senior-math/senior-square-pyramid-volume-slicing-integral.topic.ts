import type { Topic } from '../../types/topic';

export const seniorSquarePyramidVolumeSlicingIntegralTopic = {
  id: 'senior-square-pyramid-volume-slicing-integral',
  title: '正四棱锥体积：截面积积分',
  subject: 'math', stage: 'senior', grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 截面积积分',
  formulaLatex: String.raw`a>0,\ h>0,\quad s=a\left(1-\frac zh\right),\quad A=a^2\left(1-\frac zh\right)^2,\quad V=\int_0^h A\,\mathrm dz=\frac{a^2h}{3}`,
  summary: '只讨论底边为 a、高为 h 的正四棱锥，沿距底面高度 z 的平行正方形截面建立 A(z)，并积分得到体积 V=a²h/3。',
  variables: [
    { symbol: 'a', name: '底面正方形边长', unit: 'cm；a>0' },
    { symbol: 'h', name: '锥顶到底面的垂直高', unit: 'cm；h>0' },
    { symbol: 'z', name: '从底面向顶点量取的高度', unit: 'cm；0≤z≤h' },
    { symbol: 's', name: '高度 z 处平行截面的正方形边长', unit: 'cm' },
    { symbol: 'A', name: '高度 z 处截面积', unit: 'cm²' },
    { symbol: 'V', name: '正四棱锥体积', unit: 'cm³；V=a²h/3' },
  ],
  conditions: [
    '严格限定为底面边长 a>0、高 h>0、顶点位于底面中心正上方的正四棱锥；z 从底面向顶点量取，0≤z≤h。',
    '截面平面始终与底面平行；相似比为 1−z/h，所以 s=a(1−z/h)，A=a²(1−z/h)²。',
    '只补截面积积分推导：V=∫₀ʰA dz=a²h/3；不扩展表面积、棱台、一般棱锥、旋转体、斜切面或其他积分。',
    '动画类型为二维讲解示意；进度只控制截面位置与积分步骤，不表示真实切割、运动或三维透视测量。',
    'side、height 的滑块范围是有限演示范围，不是 a>0、h>0 的数学定义域限制；专题保持 draft，课程映射与人工审核待定。',
  ],
  derivation: [
    '高度 z 处截面到锥顶的距离为 h−z，与底面到锥顶的距离 h 之比为 (h−z)/h=1−z/h。',
    '由相似截面得到正方形边长 s=a(1−z/h)，因此截面积 A(z)=s²=a²(1−z/h)²。',
    '沿 z 从 0 到 h 叠加截面积：V=∫₀ʰa²(1−z/h)²dz=a²[z−z²/h+z³/(3h²)]₀ʰ=a²h/3。',
  ],
  parameters: [
    { key: 'side', label: '底面边长 a', min: 1, max: 10, step: 1, initial: 6, unit: 'cm' },
    { key: 'height', label: '垂直高 h', min: 1, max: 10, step: 1, initial: 4, unit: 'cm' },
  ],
  animationType: 'senior-square-pyramid-slicing-integral-2d', difficulty: '进阶',
  examples: [
    { prompt: 'a=6 cm、h=4 cm 的正四棱锥，用截面积积分求体积。', answer: 'V=48 cm³。', explanation: 'A(z)=36(1−z/4)²，V=∫₀⁴36(1−z/4)²dz=6²×4/3=48 cm³。' },
    { prompt: '高度 z 处的截面积函数是什么？', answer: 'A(z)=a²(1−z/h)²，0≤z≤h。', explanation: '截面与底面相似，边长按 1−z/h 缩放；正方形面积按长度比的平方缩放。' },
  ],
  exercises: [
    { id: 'senior-square-pyramid-volume-slicing-integral-1', prompt: 'a=6 cm、h=4 cm 时，截面积积分得到的体积是多少？', answer: '48 cm³', explanation: 'V=a²h/3=6²×4/3=48 cm³。' },
    { id: 'senior-square-pyramid-volume-slicing-integral-2', prompt: '写出一般 a、h 下的截面积函数 A(z)。', answer: 'A(z)=a²(1−z/h)²，0≤z≤h。', explanation: '高度 z 处的截面边长为 a(1−z/h)，平方后得到截面积。' },
  ],
  relatedTopics: ['senior-square-pyramid-parallel-section', 'senior-square-pyramid-volume-surface-area'], curriculumTags: ['正四棱锥', '截面积', '定积分', '体积', '相似截面', 'a²h/3'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: 'OpenStax Calculus Volume 1 · §6.2 Determining Volumes by Slicing', url: 'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing', note: '截面积积分求体积的方法来源；本专题按用户限定只应用于正四棱锥的平行正方形截面。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
