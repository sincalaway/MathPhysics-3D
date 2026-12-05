import type { Topic } from '../../types/topic';

export const seniorSquarePyramidParallelSectionTopic = {
  id: 'senior-square-pyramid-parallel-section',
  title: '正四棱锥平行底面的正方形截面边长与面积',
  subject: 'math', stage: 'senior', grade: '高中数学专题；教材模块与年级待核', chapter: '立体几何 · 正四棱锥截面',
  formulaLatex: String.raw`0\le z\le h,\quad s=a\left(1-\frac zh\right),\quad A=a^2\left(1-\frac zh\right)^2`,
  summary: '在正四棱锥中沿距底面垂直高度 z 作平行底面的正方形截面，观察截面边长与面积如何按相似比缩小。',
  variables: [
    { symbol: 'a', name: '底面正方形边长', unit: 'cm；a>0' },
    { symbol: 'h', name: '顶点到底面的垂直高', unit: 'cm；h>0' },
    { symbol: 'z', name: '距底面的垂直高度', unit: 'cm；0≤z≤h' },
    { symbol: 's', name: '高度 z 处截面的正方形边长', unit: 'cm' },
    { symbol: 'A', name: '高度 z 处截面面积', unit: 'cm²' },
  ],
  conditions: [
    '只讨论底面为正方形、顶点在底面中心正上方的正四棱锥，a>0、h>0。',
    'z 是从底面沿垂直方向向上的高度，满足 0≤z≤h；z=0 在底面，z=h 在顶点。',
    '截面平面始终与底面平行，0≤z<h 时截面是正方形，z=h 时退化为顶点；不讨论斜截面、棱台、积分或体积。',
    '截面边长 s=a(1−z/h)，面积 A=s²=a²(1−z/h)²；端点分别为 (a,a²) 与 (0,0)。',
    '本专题的动画进度仅控制 z/h 的位置与讲解，不表示真实切割或运动；reviewStatus 保持 draft。',
  ],
  derivation: [
    '顶点到底面的垂直距离为 h。高度 z 处的平行截面到顶点的距离为 h−z。',
    '截面与底面相似且对应长度比为 (h−z)/h=1−z/h，故 s=a(1−z/h)。',
    '截面为正方形，面积是边长的平方，因此 A=s²=a²(1−z/h)²。',
  ],
  parameters: [
    { key: 'side', label: '底面边长 a', min: 1, max: 10, step: 1, initial: 6, unit: 'cm' },
    { key: 'height', label: '垂直高 h', min: 1, max: 10, step: 1, initial: 4, unit: 'cm' },
  ],
  animationType: 'square-pyramid-parallel-section-3d', difficulty: '基础',
  examples: [{ prompt: 'a=6 cm、h=4 cm，在距底面 z=1 cm 处作平行截面，求边长和面积。', answer: 's=4.5 cm；A=20.25 cm²', explanation: 's=6(1−1/4)=4.5 cm，A=4.5²=20.25 cm²。' }],
  exercises: [{ id: 'senior-square-pyramid-parallel-section-1', prompt: 'a=6 cm、h=4 cm，在距底面 z=2 cm 处的平行正方形截面面积是多少？', answer: '9 cm²', explanation: 'A=6²(1−2/4)²=36×1/4=9 cm²。' }],
  relatedTopics: ['senior-square-pyramid-volume-surface-area'], curriculumTags: ['正四棱锥', '平行截面', '相似', '截面边长', '截面面积'], textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '课程建设背景来源；不用于具体年级或教材映射。' },
    { label: 'Wolfram MathWorld · Pyramid', url: 'https://mathworld.wolfram.com/Pyramid.html', note: '棱锥与平行截面相似关系核对。' },
    { label: 'Wolfram MathWorld · Square Pyramid', url: 'https://mathworld.wolfram.com/SquarePyramid.html', note: '正四棱锥定义核对。' },
    { label: 'OpenStax Calculus Volume 1 · Determining Volumes by Slicing', url: 'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing', note: '平行截面与相似思想的公开参考；本专题不展开积分。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
