import type { Topic } from '../../types/topic';

export const juniorFreeFallTopic: Topic = {
  id: 'junior-free-fall',
  title: '竖直自由落体：下落距离与速度',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '运动和力 · 重力作用下的运动',
  formulaLatex: 'h=\\frac{1}{2}gt^2\\quad v=gt',
  summary: '研究物体从静止开始、只受重力作用的竖直下落，联动下落时间、距离和速度。',
  variables: [
    { symbol: 'h', name: '下落距离', unit: 'm' },
    { symbol: 'v', name: '末速度大小', unit: 'm/s' },
    { symbol: 't', name: '下落时间', unit: 's；动画 0–4' },
    { symbol: 'g', name: '重力加速度大小', unit: 'm/s²；取 9.8' },
  ],
  conditions: [
    '物体从静止释放，竖直向下为正方向，且只在重力作用显著、空气阻力可忽略时使用本模型。',
    '取地表附近代表值 g=9.8 m/s²；h=½gt² 与 v=gt 是从初速度为零的匀加速运动关系，不能直接用于任意初速度。',
    '动画目标时间范围 0–4 s 只是演示边界，不限制公式的一般定义；讲解进度映射到计算用时刻，但不是实验计时；图形高度不按真实比例绘制。',
    '图中没有设定地面或初始高度，不推断撞击时刻；不模拟空气阻力、风、碰撞、反弹、终端速度或真实实验计时误差。',
  ],
  derivation: [
    '从静止释放，所以初速度 v₀=0；竖直方向加速度为 g。',
    '由 v=v₀+gt 得 v=gt。',
    '由位移关系 h=v₀t+½gt²，代入 v₀=0 得 h=½gt²。',
    '默认 t=2 s 时，h=½×9.8×2²=19.6 m，v=9.8×2=19.6 m/s。',
  ],
  parameters: [
    { key: 'timeS', label: '目标下落时间 t', min: 0, max: 4, step: 0.1, initial: 2, unit: 's' },
  ],
  animationType: 'free-fall-2d',
  difficulty: '基础',
  examples: [{
    prompt: '物体从静止开始自由落体 2.0 s，取 g=9.8 m/s²。下落距离和速度分别是多少？',
    answer: 'h=19.6 m；v=19.6 m/s',
    explanation: 'h=½gt²=½×9.8×2.0²=19.6 m；v=gt=9.8×2.0=19.6 m/s。',
  }],
  exercises: [
    { id: 'junior-free-fall-1', prompt: '物体从静止开始自由落体 1.0 s，取 g=9.8 m/s²。下落距离是多少米？请输入数值。', answer: '4.9', explanation: 'h=½gt²=½×9.8×1²=4.9 m。' },
    { id: 'junior-free-fall-2', prompt: '物体从静止开始自由落体 3.0 s，取 g=9.8 m/s²。末速度是多少 m/s？请输入数值。', answer: '29.4', explanation: 'v=gt=9.8×3=29.4 m/s。' },
    { id: 'junior-free-fall-3', prompt: '物体从静止开始自由落体 2.0 s，取 g=9.8 m/s²。下落距离是多少米？请输入数值。', answer: '19.6', explanation: 'h=½×9.8×2²=19.6 m。', },
  ],
  relatedTopics: ['junior-gravity-weight', 'junior-newtons-second-law'],
  curriculumTags: ['运动和力', '重力', '自由落体', '匀变速直线运动'],
  textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围参照；具体教材映射仍待核对。' },
    { label: 'OpenStax《College Physics 2e》§2.7 Falling Objects', url: 'https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects', note: '核对忽略空气阻力时的自由落体匀加速关系；不代表中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
