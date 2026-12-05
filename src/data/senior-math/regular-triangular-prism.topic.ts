import type { Topic } from '../../types/topic';
export const seniorRegularTriangularPrismTopic = {
  id: 'senior-regular-triangular-prism', title: '正三棱柱的体积、侧面积与表面积', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 正三棱柱',
  formulaLatex: String.raw`s>0,\quad h>0,\quad B=\frac{\sqrt{3}}{4}s^2,\quad V=Bh,\quad S_{\rm 侧}=3sh,\quad S_{\rm 全}=2B+3sh`,
  summary: '只讨论两个正三角形底面、侧棱垂直底面的正三棱柱；从底面积乘高得到体积，并拆分侧面积与表面积。',
  variables: [
    { symbol: 's', name: '正三角形底面边长', unit: '长度单位；s>0' }, { symbol: 'h', name: '柱高（侧棱长）', unit: '长度单位；h>0' },
    { symbol: 'B', name: '一个正三角形底面积', unit: '平方长度单位' }, { symbol: 'V', name: '棱柱体积', unit: '立方长度单位' },
    { symbol: 'S侧', name: '三个侧面的总面积', unit: '平方长度单位' }, { symbol: 'S全', name: '两个底面与三个侧面总面积', unit: '平方长度单位' },
  ],
  conditions: ['只讨论正三棱柱：两个底面是全等正三角形，侧棱垂直底面，且 s>0、h>0。', '底面面积 B=√3s²/4；体积 V=Bh；三个侧面均为边长 s、高 h 的长方形。', 'S侧=3sh，S全=2B+3sh；不扩展斜棱柱、任意三角形、材料厚度或一般截面问题。', '动画为二维斜投影示意，不冒充真实折叠或三维测量；讲解进度 p 表示沿柱高截取的子棱柱高度比例，当前体积 pV，透明度不代表体积。', '参数范围仅为有限演示范围；教材映射、人工学科审核、真机读屏验收尚未完成，reviewStatus 保持 draft。'],
  derivation: ['正三角形底面积由 B=底×高/2，且其高为 √3s/2，得到 B=√3s²/4。', '正三棱柱的每个水平截面都与底面全等，因此体积等于底面积乘垂直高：V=Bh。', '三个侧面各为 s×h 的长方形，故 S侧=3sh；加上两个底面得到 S全=2B+3sh。'],
  parameters: [{ key: 'side', label: '底面边长 s（演示范围）', min: 1, max: 8, step: 1, initial: 4, unit: 'cm' }, { key: 'height', label: '柱高 h（演示范围）', min: 2, max: 10, step: 1, initial: 6, unit: 'cm' }],
  animationType: 'regular-triangular-prism-3d', difficulty: '基础',
  examples: [{ prompt: 's=4 cm、h=6 cm 时，B、V、S侧、S全分别是多少？', answer: 'B=4√3 cm²；V=24√3 cm³；S侧=72 cm²；S全=(72+8√3) cm²。', explanation: 'B=√3×4²/4=4√3；V=Bh=24√3；S侧=3×4×6=72；S全=2×4√3+72=72+8√3。' }],
  exercises: [{ id: 'senior-regular-triangular-prism-1', prompt: '正三棱柱 s=4 cm、h=6 cm，求体积（用 √3 表示）。', answer: '24√3 cm³', explanation: 'B=√3×4²/4=4√3 cm²，V=Bh=4√3×6=24√3 cm³。' }, { id: 'senior-regular-triangular-prism-2', prompt: '正三棱柱 s=4 cm、h=6 cm，求全表面积（用 √3 表示）。', answer: '(72+8√3) cm²', explanation: 'S全=2B+3sh=2×4√3+3×4×6=(72+8√3) cm²。' }],
  relatedTopics: ['senior-right-cylinder-volume', 'senior-right-cone-volume'], curriculumTags: ['正三棱柱', '底面积', '体积', '侧面积', '表面积'], textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [{ label: 'OpenStax Contemporary Mathematics · 10.7 Volume and Surface Area', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area', note: '体积与表面积的一般关系参考，不作中国教材映射。' }, { label: 'OpenStax Contemporary Mathematics · Formula Review', url: 'https://openstax.org/books/contemporary-mathematics/pages/10-formula-review', note: '几何公式复核参考。' }, { label: '教育部课程方案通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作课程背景。' }], reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
