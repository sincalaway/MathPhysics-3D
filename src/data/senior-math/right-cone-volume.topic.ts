import type { Topic } from '../../types/topic';

export const seniorRightConeVolumeTopic = {
  id: 'senior-right-cone-volume', title: '直圆锥体积：同底同高圆柱的三分之一', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 直圆锥体积',
  formulaLatex: String.raw`r>0,\ h>0,\quad V=\frac{1}{3}\pi r^2h`,
  summary: '只讨论半径 r>0、高 h>0 的直圆锥，理解其体积是同底同高直圆柱体积的三分之一，并观察顶点起相似比例的 p³ 体积规律。',
  variables: [
    { symbol: 'r', name: '直圆锥底面半径', unit: '长度单位；r>0' },
    { symbol: 'h', name: '直圆锥高', unit: '长度单位；h>0' },
    { symbol: 'B', name: '圆锥底面积', unit: '平方长度单位；B=πr²' },
    { symbol: 'V', name: '直圆锥总体积', unit: '立方长度单位；V=Bh/3' },
  ],
  conditions: [
    '只讨论底面为圆、轴线垂直于底面的直圆锥，且 r>0、h>0；排除斜圆锥、表面积和其他体积公式。',
    '同底同高的直圆柱可看作三个同体积直圆锥的总体积参照，因此直圆锥 V=Bh/3=πr²h/3。',
    '动画进度 p∈[0,1] 表示从顶点起量到高度 h·p 的相似小圆锥；其半径为 r·p，体积 V(p)=V·p³，而不是 V·p。',
    '滑块仅提供 r∈[1,6]、h∈[2,10] 的有限演示范围，不构成 r>0、h>0 的数学定义域限制。',
    '年级、教材模块映射与学科审核尚未完成；本条保持 draft，lastReviewed 为 null。',
  ],
  derivation: [
    '半径为 r 的圆底面积为 B=πr²。',
    '同底同高直圆柱的体积为 Bh；直圆锥体积是该体积的三分之一，所以 V=Bh/3=πr²h/3。',
    '从顶点起取高度比例 p 的相似小圆锥，所有长度按 p 缩放，故体积按三次方缩放：V(p)=V·p³。',
  ],
  parameters: [
    { key: 'radius', label: '底面半径 r（演示范围）', min: 1, max: 6, step: 0.5, initial: 3, unit: 'cm' },
    { key: 'height', label: '圆锥高 h（演示范围）', min: 2, max: 10, step: 1, initial: 6, unit: 'cm' },
  ],
  animationType: 'right-cone-volume-3d', difficulty: '基础',
  examples: [
    { prompt: 'r=3 cm、h=4 cm 的直圆锥体积是多少？', answer: '12π cm³（约37.70 cm³）。', explanation: 'V=πr²h/3=π×3²×4÷3=12π cm³；同底同高圆柱体积为36π cm³，圆锥正好是三分之一。' },
    { prompt: '从顶点起取 h 的一半，直圆锥体积变为总体积的多少？', answer: '1/8。', explanation: '相似小圆锥的长度比例 p=1/2，体积比例为 p³=(1/2)³=1/8，不是1/2。' },
  ],
  exercises: [
    { id: 'senior-right-cone-volume-1', prompt: '直圆锥 r=3 cm、h=4 cm，求总体积（用 π 表示）。', answer: '12π cm³', explanation: 'V=πr²h/3=π×9×4/3=12π cm³。' },
    { id: 'senior-right-cone-volume-2', prompt: '从顶点起的相似小圆锥高度比例 p=0.5，体积比例是多少？', answer: '1/8', explanation: '长度按 p 缩放，体积按 p³ 缩放，所以 (0.5)³=1/8。' },
  ],
  relatedTopics: ['senior-right-cylinder-volume', 'primary-circle-area-derivation'], curriculumTags: ['直圆锥', '体积', '三分之一', '相似比', 'πr²h/3'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: 'OpenStax Prealgebra 2e · 9.6 Solve Geometry Applications: Volume and Surface Area', url: 'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area', note: '公开教材中的圆锥体积关系参考；本专题限定为直圆锥 r>0、h>0，并用 πr²h/3 表示体积。' },
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作高中课程背景，不作年级、教材或模块映射。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
