import type { Topic } from '../../types/topic';

export const juniorRefractionTopic: Topic = {
  id: 'junior-refraction',
  title: '光的折射：入射角与折射角',
  subject: 'physics', stage: 'junior', grade: '七至九年级常见编排参考', chapter: '光现象 · 光的折射',
  formulaLatex: 'n_1\\sin\\theta_1=n_2\\sin\\theta_2',
  summary: '在单平面二维界面中，角度都相对法线测量；改变折射率或入射角，按斯涅尔定律计算折射角。',
  variables: [
    { symbol: 'n₁', name: '入射介质折射率', unit: '无量纲；本演示 1–1.7' },
    { symbol: 'n₂', name: '折射介质折射率', unit: '无量纲；本演示 1–1.7' },
    { symbol: 'θ₁', name: '入射角（相对法线）', unit: '°' },
    { symbol: 'θ₂', name: '折射角（相对法线）', unit: '°' },
  ],
  conditions: [
    '角度始终从入射点处法线量起，不是从界面量起；模型为单平面二维界面。',
    '仅使用斯涅尔定律 n₁sinθ₁=n₂sinθ₂；默认空气 n=1、水 n=1.333，参数范围 n₁、n₂ 为 1–1.7。',
    '当 n₁>n₂ 且 n₁sinθ₁/n₂ 严格大于 1 时发生全反射；临界角处比值等于 1，θ₂=90°，仍显示可折射边界。',
    '发生全反射时本页不模拟反射光，不伪造折射角；不讨论色散、透镜成像和反射强度。',
    '播放进度只表示公式讲解步骤，不代表光传播时间；光线方向仅作示意，未按光强或速度比例绘制。入射角控件为 0°–89°；90° 是掠入极限，仅保留给数学边界模型。',
    '显示的计算结果带“≈”表示四舍五入近似；法线入射的 0° 与临界边界的 90° 可直接展示。模型在浮点边界比较中使用 1e-12 容差。',
  ],
  derivation: [
    '在界面交点处作垂直于界面的法线，并将入射角、折射角都相对这条法线量取。',
    '由斯涅尔定律 n₁sinθ₁=n₂sinθ₂，先计算 sinθ₂=(n₁/n₂)sinθ₁。',
    '若 sinθ₂≤1，取 θ₂=arcsin(sinθ₂)；若严格大于 1，则发生全反射，只报告条件而不伪造折射角。',
  ],
  parameters: [
    { key: 'n1', label: '入射介质折射率 n₁', min: 1, max: 1.7, step: 0.001, initial: 1, unit: '' },
    { key: 'n2', label: '折射介质折射率 n₂', min: 1, max: 1.7, step: 0.001, initial: 1.333, unit: '' },
    { key: 'incidentAngle', label: '入射角 θ₁（相对法线，0°–89°；90°为数学边界）', min: 0, max: 89, step: 1, initial: 45, unit: '°' },
  ],
  animationType: 'refraction-2d', difficulty: '基础',
  examples: [{ prompt: '空气 n₁=1.000 中的光以 45° 入射到水 n₂=1.333，折射角是多少？', answer: '约 32.04°（相对法线）', explanation: 'θ₂=arcsin((1.000/1.333)sin45°)≈32.04°（sinθ₂≈0.5305）；角度相对法线测量。' }],
  exercises: [
    { id: 'junior-refraction-1', prompt: '空气 n₁=1.000 到水 n₂=1.333，入射角（相对法线）为 30°，折射角是多少度？四舍五入保留两位小数，仅输入数值。', answer: '22.03', explanation: 'θ₂=arcsin((1/1.333)sin30°)=arcsin(0.37509)≈22.03°。' },
    { id: 'junior-refraction-2', prompt: '玻璃 n₁=1.500 到空气 n₂=1.000，入射角（相对法线）为 30°，折射角是多少度？四舍五入保留两位小数，仅输入数值。', answer: '48.59', explanation: 'θ₂=arcsin((1.5/1)sin30°)=arcsin(0.75)≈48.59°。' },
    { id: 'junior-refraction-3', prompt: '光线沿法线入射（θ₁=0°），无论 n₁=1.000、n₂=1.500，折射角是多少度？请输入数值 0。', answer: '0', explanation: 'sinθ₂=(n₁/n₂)sin0°=0，因此 θ₂=0°；沿法线入射时方向不偏折。' },
  ],
  relatedTopics: ['junior-plane-mirror-reflection'], curriculumTags: ['光现象', '光的折射', '法线', '斯涅尔定律', '全反射'],
  textbookVersions: ['义务教育物理课程标准（2022年版）；具体教材版本、年级与单元待核对'],
  sources: [
    { label: 'OpenStax《College Physics 2e》§25.3 The Law of Refraction', url: 'https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction', note: '核对斯涅尔定律及角度相对法线测量。' },
    { label: 'OpenStax《Physics》§16.2 Refraction', url: 'https://openstax.org/books/physics/pages/16-2-refraction', note: '交叉核对折射关系、法线和折射角定义。' },
    { label: 'OpenStax《College Physics 2e》§25.4 Total Internal Reflection', url: 'https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection', note: '核对临界角边界与严格大于临界条件的全反射判定。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
};
