import type { Topic } from '../../types/topic';

export const juniorPlaneMirrorImageTopic: Topic = {
  id: 'junior-plane-mirror-image',
  title: '平面镜成像的物像关系',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级常见编排参考',
  chapter: '光现象 · 平面镜成像',
  formulaLatex: 'd_{\\mathrm{i}}=d_{\\mathrm{o}},\\qquad h_{\\mathrm{i}}=h_{\\mathrm{o}}',
  summary: '理想平面镜所成的像在镜后与物体等距、等高、正立；镜后虚像由反射光线的反向延长线确定。',
  variables: [
    { symbol: 'dₒ', name: '物体到镜面的垂直距离', unit: 'm' },
    { symbol: 'dᵢ', name: '像到镜面的垂直距离', unit: 'm' },
    { symbol: 'hₒ', name: '物体高度', unit: 'm' },
    { symbol: 'hᵢ', name: '像的高度', unit: 'm' },
  ],
  conditions: [
    '仅讨论理想平面镜与镜前直立物体；物距、像距均沿垂直镜面的方向测量，像位于镜后。',
    '镜面反射定律和几何对称给出 dᵢ=dₒ、hᵢ=hₒ；像与物大小相同、正立。',
    '镜后像是虚像：镜前反射光线并未实际汇聚于镜后，只有反向延长线看似交于像点；该像不能投射到屏幕。',
    '动画为二维剖面光路示意；对象高度及距离为模型输入，不表示真实物体光线强度或传播速度。',
    '不讨论曲面镜、透镜、视野范围、镜面误差和三维观察者位置；“左右颠倒”不作为本主题的物理结论。',
  ],
  derivation: [
    '在平面镜前取物体上的一点；射向镜面的光线按反射定律反射进入观察者眼中。',
    '把反射光线向镜后反向延长，延长线相交于看似发光的像点；该点到镜面的垂直距离等于物点到镜面的距离，因此 dᵢ=dₒ。',
    '物体和像关于平面镜对称，竖直方向尺寸与方向相同，故 hᵢ=hₒ，像为正立、等大的虚像。',
  ],
  parameters: [
    { key: 'objectDistance', label: '物距 dₒ', min: 0.5, max: 3, step: 0.5, initial: 1.5, unit: 'm' },
    { key: 'objectHeight', label: '物高 hₒ', min: 0.5, max: 2, step: 0.5, initial: 1, unit: 'm' },
  ],
  animationType: 'plane-mirror-image-2d',
  difficulty: '基础',
  examples: [{
    prompt: '一支高 1.0 m 的物体直立在平面镜前 1.5 m 处，它所成的像在哪里、多高？',
    answer: '镜后 1.5 m，高 1.0 m；正立虚像',
    explanation: '平面镜成像满足 dᵢ=dₒ、hᵢ=hₒ，因此像位于镜后 1.5 m，像高 1.0 m，且为正立虚像。',
  }],
  exercises: [
    { id: 'junior-plane-mirror-image-1', prompt: '物体在平面镜前 2.0 m，像在镜后多远？请输入米数值。', answer: '2', explanation: '平面镜像距等于物距，dᵢ=dₒ=2.0 m。' },
    { id: 'junior-plane-mirror-image-2', prompt: '物体高 1.2 m，平面镜所成的像高多少米？请输入数值。', answer: '1.2', explanation: '平面镜像与物等高，hᵢ=hₒ=1.2 m。' },
    { id: 'junior-plane-mirror-image-3', prompt: '平面镜中的像在镜后 0.75 m，物体距镜面多少米？请输入数值。', answer: '0.75', explanation: '由 dᵢ=dₒ，物距等于像距，为 0.75 m。' },
  ],
  relatedTopics: ['junior-plane-mirror-reflection'],
  curriculumTags: ['光现象', '平面镜成像', '虚像', '物像对称', '像距'],
  textbookVersions: ['义务教育物理课程标准（2022年版）；具体教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围参照；具体教材版本、年级和单元仍待核。' },
    { label: 'OpenStax《College Physics 2e》§25.7 Image Formation by Mirrors', url: 'https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors', note: '核对平面镜像等大、镜后等距、反射光线反向延长形成虚像，不能投射到屏幕。' },
    { label: 'OpenStax《Physics》§16.1 Reflection', url: 'https://openstax.org/books/physics/pages/16-1-reflection', note: '交叉核对像距等于物距及虚像定义；不代表中国教材映射或学科审核。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
