import type { Topic } from '../../types/topic';

export const seniorRightCylinderSurfaceAreaTopic = {
  id: 'senior-right-cylinder-surface-area', title: '直圆柱侧面积与表面积', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 直圆柱表面积',
  formulaLatex: String.raw`r>0,\,h>0,\quad S_{侧}=2\pi rh,\quad S_{全}=2\pi rh+2\pi r^2`,
  summary: '只讨论半径 r>0、高 h>0 的直圆柱，把曲面展开为长方形、两个底面展开为圆，区分侧面积与包含两个底面的总表面积。',
  variables: [
    { symbol: 'r', name: '直圆柱底面半径', unit: '长度单位；r>0' },
    { symbol: 'h', name: '直圆柱高', unit: '长度单位；h>0' },
    { symbol: 'S侧', name: '圆柱侧面积', unit: '平方长度单位；S侧=2πrh' },
    { symbol: 'S全', name: '圆柱总表面积', unit: '平方长度单位；S全=S侧+2πr²' },
  ],
  conditions: [
    '只讨论底面为圆、轴线垂直于底面的直圆柱，且 r>0、h>0；不扩展斜柱、圆锥或其他曲面。',
    '侧面积只计曲面；沿母线剪开并展开后，侧面是长为底面周长 2πr、宽为高 h 的长方形，所以 S侧=2πrh。',
    '总表面积计数学表面本身：侧面积加上上下两个圆底面，即 S全=2πrh+2πr²；不讨论材料厚度、内外壁或开放容器。',
    '动画进度 p∈[0,1] 只表示侧面长方形已展开宽度占完整宽度的比例，并作为两个圆底面的显示强度；不把透明度或进度解释为已显示总表面积。滑块范围是有限演示范围，不是 r>0、h>0 的定义域限制。',
    '年级、教材模块映射与学科审核尚未完成；本条保持 draft，lastReviewed 为 null。',
  ],
  derivation: [
    '沿直圆柱的一条母线剪开曲面，侧面展开为长方形；长方形一边是底面周长 2πr，另一边是圆柱高 h。',
    '因此侧面积为 S侧=(2πr)h=2πrh；展开图还包含上下两个全等圆底面，每个面积为 πr²。',
    '把三块数学表面相加，得到 S全=S侧+2πr²=2πrh+2πr²；动画进度只控制侧面展开宽度和底面显示强度，不改变完整公式与几何量。',
  ],
  parameters: [
    { key: 'radius', label: '底面半径 r（演示范围）', min: 1, max: 5, step: 0.5, initial: 2, unit: 'cm' },
    { key: 'height', label: '圆柱高 h（演示范围）', min: 2, max: 10, step: 1, initial: 6, unit: 'cm' },
  ],
  animationType: 'right-cylinder-surface-area-3d', difficulty: '基础',
  examples: [
    { prompt: 'r=2 cm、h=6 cm 的直圆柱侧面积与总表面积是多少？', answer: 'S侧=24π cm²；S全=32π cm²（约75.40 cm²、100.53 cm²）。', explanation: 'S侧=2πrh=2π×2×6=24π；两个底面合计 2πr²=8π，所以 S全=24π+8π=32π。' },
    { prompt: '若 r=3 cm、h=5 cm，展开后的侧面长方形尺寸是什么？', answer: '宽为 2πr=6π cm，高为 5 cm。', explanation: '侧面长方形的一边等于底面圆周长 2πr，另一边等于圆柱高 h。' },
  ],
  exercises: [
    { id: 'senior-right-cylinder-surface-area-1', prompt: '直圆柱 r=1 cm、h=4 cm，求侧面积（用 π 表示）。', answer: '8π cm²', explanation: 'S侧=2πrh=2π×1×4=8π cm²。' },
    { id: 'senior-right-cylinder-surface-area-2', prompt: '直圆柱 r=2 cm、h=6 cm，求总表面积（用 π 表示）。', answer: '32π cm²', explanation: 'S全=2πrh+2πr²=24π+8π=32π cm²；总表面积包含两个圆底面。' },
  ],
  relatedTopics: ['senior-right-cylinder-volume', 'primary-circle-area-derivation'], curriculumTags: ['直圆柱', '侧面积', '表面积', '展开图', '2πrh+2πr²'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '作为高中课程背景来源；不用于宣称本专题的年级、教材或模块映射。' },
    { label: 'OpenStax Contemporary Mathematics · 10.7 Volume and Surface Area', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area', note: '说明圆柱表面积由侧面展开的长方形与两个圆底面组成，并给出直圆柱表面积关系。' },
    { label: 'OpenStax Prealgebra 2e · 9.6 Solve Geometry Applications: Volume and Surface Area', url: 'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area', note: '明确总表面积等于侧面长方形面积加两个圆面积。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
