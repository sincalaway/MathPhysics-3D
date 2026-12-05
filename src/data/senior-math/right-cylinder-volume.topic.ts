import type { Topic } from '../../types/topic';

export const seniorRightCylinderVolumeTopic = {
  id: 'senior-right-cylinder-volume', title: '直圆柱体积：底面积与高', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 直圆柱体积',
  formulaLatex: String.raw`r>0,\ h>0,\quad B=\pi r^2,\quad V=Bh=\pi r^2h`,
  summary: '只讨论半径 r>0、高 h>0 的直圆柱，观察底面积 B=πr² 与体积 V=Bh 如何随参数和填充进度变化。',
  variables: [
    { symbol: 'r', name: '直圆柱底面半径', unit: '长度单位；r>0' },
    { symbol: 'h', name: '直圆柱高', unit: '长度单位；h>0' },
    { symbol: 'B', name: '圆柱底面积', unit: '平方长度单位；B=πr²' },
    { symbol: 'V', name: '总体积', unit: '立方长度单位；V=Bh' },
  ],
  conditions: [
    '只讨论底面为圆、轴线垂直于底面的直圆柱，且 r>0、h>0；排除斜柱、表面积和其他体积公式。',
    '圆柱底面积 B=πr²；因直圆柱各水平截面与底面全等，体积为底面积乘高：V=Bh=πr²h。',
    '动画进度 p∈[0,1] 只表示从底部向上填充到当前高度 h·p；当前填充体积 V(p)=B·h·p，不等同于总体积 V=Bh。',
    '滑块仅提供 r∈[1,5]、h∈[2,10] 的有限演示范围，不构成 r>0、h>0 的数学定义域限制。',
    '年级、教材模块映射与学科审核尚未完成；本条保持 draft，lastReviewed 为 null。',
  ],
  derivation: [
    '半径为 r 的圆底面积为 B=πr²。',
    '直圆柱的每个与底面平行的截面都与底面全等，截面积恒为 B。',
    '把恒定截面积沿高 h 叠加，得到 V=B·h=πr²h；演示进度 p∈[0,1] 时当前高度为 h·p，因此当前填充体积记为 V(p)=B·h·p。',
  ],
  parameters: [
    { key: 'radius', label: '底面半径 r（演示范围）', min: 1, max: 5, step: 0.5, initial: 2, unit: 'cm' },
    { key: 'height', label: '圆柱高 h（演示范围）', min: 2, max: 10, step: 1, initial: 6, unit: 'cm' },
  ],
  animationType: 'right-cylinder-volume-3d', difficulty: '基础',
  examples: [
    { prompt: 'r=2 cm、h=6 cm 的直圆柱体积是多少？', answer: '24π cm³（约75.40 cm³）。', explanation: 'B=πr²=4π cm²，V=Bh=4π×6=24π cm³。' },
    { prompt: 'r=3 cm、h=5 cm 时底面积 B 是多少？', answer: '9π cm²（约28.27 cm²）。', explanation: 'B=πr²=π×3²=9π cm²；再乘高才得到总体积。' },
  ],
  exercises: [
    { id: 'senior-right-cylinder-volume-1', prompt: '直圆柱 r=1 cm、h=4 cm，求总体积（用 π 表示）。', answer: '4π cm³', explanation: 'V=πr²h=π×1²×4=4π cm³。' },
    { id: 'senior-right-cylinder-volume-2', prompt: '若 r=2 cm、h=6 cm，进度 p=0.5 时当前填充体积是多少？', answer: '12π cm³', explanation: 'B=4π cm²，当前高度为3 cm，所以 V(p)=B×3=12π cm³；总体积仍是24π cm³。' },
  ],
  relatedTopics: ['cuboid-volume', 'primary-circle-area-derivation'], curriculumTags: ['直圆柱', '底面积', '体积', 'πr²h'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '作为高中课程背景来源；不用于宣称本专题的年级、教材或模块映射。' },
    { label: 'OpenStax Contemporary Mathematics · 10.7 Volume and Surface Area（Right Cylinders）', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area', note: '说明直圆柱体积等于底面积乘高；本项目只采用体积部分，不讨论表面积。' },
    { label: 'OpenStax Calculus Volume 1 · 6.2 Determining Volumes by Slicing', url: 'https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing', note: '支持用截面叠加理解直圆柱的恒定截面积；本专题结合圆面积自行推导 V=πr²h。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
