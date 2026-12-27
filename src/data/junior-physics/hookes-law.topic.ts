import type { Topic } from '../../types/topic';

export const juniorHookesLawTopic: Topic = {
  id: 'junior-hookes-law',
  title: '弹簧弹力与伸长量：胡克定律',
  subject: 'physics',
  stage: 'junior',
  grade: '年级与教材待核',
  chapter: '力学 · 弹力 · 胡克定律',
  formulaLatex: String.raw`F_s=-kx;\qquad |F_s|=k|x|`,
  summary: '把 x 定义为从平衡位置起的带符号位移，向右为正；在线性弹性范围内，弹簧恢复力与位移成正比且方向相反。',
  variables: [
    { symbol: 'Fₛ', name: '弹簧对物体施加的带符号恢复力；向右为正', unit: 'N' },
    { symbol: 'k', name: '弹簧劲度系数，衡量弹簧的刚度', unit: 'N/m' },
    { symbol: 'x', name: '沿弹簧轴线从平衡位置起的带符号位移；向右为正', unit: 'm' },
  ],
  conditions: [
    '仅研究单根理想弹簧沿一条直线的小形变线性弹性区域；对超出线性区或发生永久形变的情况，不能继续外推 Fₛ=−kx。',
    '规定平衡位置 x=0、向右为正；x>0 表示向右伸长，x<0 表示向左压缩，弹簧恢复力方向与位移相反。大小关系为 |Fₛ|=k|x|，带符号公式为 Fₛ=−kx。',
    'k>0，单位 N/m；x 必须以 m 代入，Fₛ 以 N 表示。控件范围 k=10–100 N/m、x=−0.10–0.10 m 仅为动画示例，不限制公式在相同物理条件下的适用数值。',
    '动画进度只把示意位置从平衡位置移动到所选位移，不表示真实时间、速度或加速度；不模拟弹簧振荡、阻尼或物体质量。',
    '弹簧形状、滑块移动距离和力箭头长度均为示意，不按物理比例；图中只画弹簧恢复力，未画可由外部提供的保持力。',
    '不涵盖非线性弹簧、弹簧串并联、竖直弹簧的重力平衡、材料应力与弹性极限计算、弹性势能、振动周期或频率。',
  ],
  derivation: [
    '以弹簧未偏离平衡位置时为 x=0，并选定向右为正方向；x 的正负同时记录位移方向和大小。',
    '在小形变线性弹性范围内，弹簧恢复力的大小与形变量成正比，比例常量 k>0，故 |Fₛ|=k|x|。',
    '恢复力总是指向平衡位置，与位移方向相反，所以带符号关系为 Fₛ=−kx；单位检查为 (N/m)×m=N。',
    '默认 k=40 N/m、x=+0.050 m，弹簧向左的恢复力为 Fₛ=−40×0.050=−2.0 N；若 x=0，恢复力为 0。',
  ],
  parameters: [
    { key: 'springConstantNPerM', label: '劲度系数 k', min: 10, max: 100, step: 10, initial: 40, unit: 'N/m' },
    { key: 'displacementM', label: '目标位移 x', min: -0.1, max: 0.1, step: 0.01, initial: 0.05, unit: 'm' },
  ],
  animationType: 'hookes-law-2d',
  difficulty: '基础',
  examples: [{ prompt: '一根理想弹簧的劲度系数为 40 N/m，物体从平衡位置向右移动 0.050 m。取向右为正，弹簧恢复力是多少？', answer: '−2.0 N（向左）', explanation: 'Fₛ=−kx=−40 N/m×(+0.050 m)=−2.0 N。负号表示恢复力向左，与向右的位移方向相反；这里假设形变仍在线性弹性范围内。' }],
  exercises: [
    { id: 'junior-hookes-law-1', prompt: '劲度系数 k=30 N/m，位移 x=+0.040 m（向右为正）。弹簧恢复力 Fₛ 是多少牛？请输入带符号数值。', answer: '-1.2', explanation: 'Fₛ=−kx=−30×(+0.040)=−1.2 N；负号表示向左。' },
    { id: 'junior-hookes-law-2', prompt: '劲度系数 k=40 N/m，位移 x=−0.050 m。弹簧恢复力 Fₛ 是多少牛？请输入带符号数值。', answer: '2', explanation: 'Fₛ=−kx=−40×(−0.050)=+2.0 N；正号表示向右，指向平衡位置。' },
    { id: 'junior-hookes-law-3', prompt: '弹簧劲度系数 k=60 N/m，带符号恢复力 Fₛ=+3.0 N。按 Fₛ=−kx，位移 x 是多少米？', answer: '-0.05', explanation: 'x=−Fₛ/k=−3.0/60=−0.050 m；位移向左，恢复力向右。' },
  ],
  relatedTopics: ['junior-spring-elastic-potential-energy'],
  curriculumTags: ['力学', '弹力', '弹簧', '胡克定律', '线性弹性'],
  textbookVersions: ['义务教育课程标准（2022年版）仅作学段背景；具体课程内容、教材版本、年级与单元映射待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围背景；不据此宣称本主题对应具体年级、教材或单元。' },
    { label: 'OpenStax《College Physics 2e》§5.3 Elasticity: Stress and Strain', url: 'https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain', note: '核对小形变下形变量与作用力成正比、弹性形变与线性区域；不将线性关系外推到永久形变或断裂。' },
    { label: 'OpenStax《Physics》§5.5 Simple Harmonic Motion', url: 'https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion', note: '核对弹簧恢复力 F=−kx、劲度系数单位 N/m，以及负号表示恢复力与相对平衡位置的位移方向相反。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
