import type { Topic } from '../../types/topic';

export const seniorRightConeSurfaceAreaTopic = {
  id: 'senior-right-cone-surface-area', title: '直圆锥侧面积与表面积', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 直圆锥表面积',
  formulaLatex: String.raw`r>0,\ h>0,\ l=\sqrt{r^2+h^2},\quad S_{侧}=\pi rl,\quad S_{底}=\pi r^2,\quad S_{全}=\pi rl+\pi r^2`,
  summary: '只讨论半径 r>0、高 h>0 的直圆锥，用勾股关系得到母线 l，并把侧面展开为半径 l、外弧长 2πr 的扇形。',
  variables: [
    { symbol: 'r', name: '直圆锥底面半径', unit: '长度单位；r>0' },
    { symbol: 'h', name: '直圆锥高', unit: '长度单位；h>0' },
    { symbol: 'l', name: '直圆锥母线', unit: '长度单位；l=√(r²+h²)' },
    { symbol: 'S侧', name: '圆锥侧面积', unit: '平方长度单位；S侧=πrl' },
    { symbol: 'S底', name: '圆锥底面积', unit: '平方长度单位；S底=πr²' },
    { symbol: 'S全', name: '圆锥总表面积', unit: '平方长度单位；S全=S侧+S底' },
  ],
  conditions: [
    '只讨论封闭的直圆锥，且 r>0、h>0；排除斜锥、圆台、厚度和裁剪余量。',
    '母线 l 是顶点到底面圆周的斜边，满足 l=√(r²+h²)，不可把 h 与 l 混淆。',
    '侧面展开为半径 l 的扇形：外弧长为底面圆周 2πr，圆心角为 2πr/l 弧度，即 360r/l 度。',
    '侧面积 S侧=πrl，底面积 S底=πr²，全表面积 S全=πrl+πr²；总表面积包含一个底面。',
    '动画进度 p∈[0,1] 只表示扇形圆心角、外弧长和侧面积的完成比例；使用等尺度静态展开表示，不虚构精确三维折叠，也不把透明度当作面积。',
    '滑块范围是有限演示范围，不是 r>0、h>0 的定义域限制；年级、教材模块映射与学科审核尚未完成，本条保持 draft，lastReviewed 为 null。',
  ],
  derivation: [
    '由轴截面中的直角三角形，母线满足 l²=r²+h²，因此 l=√(r²+h²)。',
    '沿一条母线剪开侧面，得到半径 l 的扇形；扇形外弧正好等于底面圆周 2πr，所以圆心角为 2πr/l。',
    '扇形面积为圆心角占整圆的比例乘 πl²，即 (2πr/l)/(2π)×πl²=πrl；再加底面 πr²，得到 S全=πrl+πr²。',
  ],
  parameters: [
    { key: 'radius', label: '底面半径 r（演示范围）', min: 1, max: 6, step: 0.5, initial: 3, unit: 'cm' },
    { key: 'height', label: '圆锥高 h（演示范围）', min: 2, max: 10, step: 1, initial: 4, unit: 'cm' },
  ],
  animationType: 'right-cone-surface-area-3d', difficulty: '基础',
  examples: [
    { prompt: 'r=3 cm、h=4 cm 的直圆锥侧面积、底面积、全表面积和展开角是多少？', answer: 'l=5 cm；S侧=15π cm²；S底=9π cm²；S全=24π cm²；扇形角216°。', explanation: 'l=√(3²+4²)=5；S侧=π×3×5=15π，S底=π×3²=9π，S全=24π；角度=360×3/5=216°。' },
    { prompt: '侧面展开图的扇形半径和外弧长分别是什么？', answer: '半径 l，外弧长 2πr。', explanation: '扇形半径来自圆锥母线，外弧与底面圆周重合，所以外弧长为2πr。' },
  ],
  exercises: [
    { id: 'senior-right-cone-surface-area-1', prompt: '直圆锥 r=3 cm、h=4 cm，求侧面积（用 π 表示）。', answer: '15π cm²', explanation: 'l=√(3²+4²)=5，S侧=πrl=π×3×5=15π cm²。' },
    { id: 'senior-right-cone-surface-area-2', prompt: '直圆锥 r=3 cm、h=4 cm，求全表面积（用 π 表示）。', answer: '24π cm²', explanation: 'S全=S侧+S底=15π+9π=24π cm²。' },
  ],
  relatedTopics: ['senior-right-cone-volume', 'senior-right-cylinder-surface-area'], curriculumTags: ['直圆锥', '母线', '侧面积', '底面积', '表面积', '扇形展开'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: '教育部 · 普通高中课程方案和语文等学科课程标准（2017年版2020年修订）', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作为普通高中课程背景来源；不据此声称本专题对应特定教材版本、年级或模块。' },
    { label: 'OpenStax Calculus Volume 1 · 6.4 Arc Length of a Curve and Surface Area', url: 'https://openstax.org/books/calculus-volume-1/pages/6-4-arc-length-of-a-curve-and-surface-area', note: '曲面面积与旋转曲面展开关系的公开数学参考。' },
    { label: 'Mathwords · Right Circular Cone', url: 'https://www.mathwords.com/r/right_circular_cone.htm', note: '直圆锥半径、高、母线及表面积关系参考。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
