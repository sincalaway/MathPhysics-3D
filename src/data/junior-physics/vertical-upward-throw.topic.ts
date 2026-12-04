import type { Topic } from '../../types/topic';

export const juniorVerticalUpwardThrowTopic: Topic = {
  id: 'junior-vertical-upward-throw',
  title: '竖直上抛：速度变化与最大高度',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级（主题方向参考；具体年级待核）',
  chapter: '运动和力 · 重力作用下的运动',
  formulaLatex: 'a=-g,\\quad v=v_0-gt,\\quad h=v_0t-\\frac{1}{2}gt^2;\\qquad v=0\\Rightarrow t_{\\max}=\\frac{v_0}{g}, h_{\\max}=\\frac{v_0^2}{2g}',
  summary: '向上为正，观察物体被竖直抛出后在重力作用下逐渐减速，直到最高点；此时速度为零，加速度仍竖直向下。',
  variables: [
    { symbol: 'v₀', name: '抛出瞬间的向上初速度', unit: 'm/s；本演示 4–30' },
    { symbol: 'v', name: '相对向上正方向的瞬时速度', unit: 'm/s；上升阶段 v≥0' },
    { symbol: 'h', name: '相对抛出位置的竖直位移', unit: 'm；上升时 h≥0' },
    { symbol: 't', name: '从抛出到当前时刻的时间', unit: 's；上升至 t=v₀/g' },
    { symbol: 'g', name: '近地重力加速度大小', unit: 'm/s²；默认 9.8' },
    { symbol: 'a', name: '竖直方向加速度（向上为正）', unit: 'm/s²；a=−g' },
  ],
  conditions: [
    '竖直向上为正方向；初速度 v₀>0，重力加速度大小 g>0 且恒定，因此有符号加速度 a=−g，速度 v=v₀−gt，位移 h=v₀t−½gt²。',
    '仅讨论从抛出到最高点的上升阶段 0≤t≤v₀/g；最高点 v=0，但加速度仍为 −g、方向竖直向下，并未变为零。最大上升高度相对抛出位置 h_max=v₀²/(2g)。',
    '取地表附近 g=9.8 m/s² 作默认示例；初速度 4–30 m/s、重力加速度 9.0–10.6 m/s² 是演示参数范围，不限制同一理想模型的一般应用。',
    '忽略空气阻力与风，假设运动方向保持竖直；图形高度不按真实比例绘制，抛出位置只是位移零点，不表示地面。',
    '讲解进度只映射到本模型上升阶段的计算时刻，不是实验计时。此主题不模拟最高点后的下降、返回起点、地面、碰撞或反弹。',
  ],
  derivation: [
    '取竖直向上为正，重力方向向下，因此加速度 a=−g，其中 g 是正的重力加速度大小。',
    '匀加速直线运动关系 v=v₀+at，代入 a=−g 得 v=v₀−gt。',
    '位移关系 h=v₀t+½at²，代入 a=−g 得 h=v₀t−½gt²。',
    '最高点的瞬时速度 v=0；由 v₀−gt=0 得 t_max=v₀/g，再代入位移式，得到 h_max=v₀²/(2g)。最高点的速度为零不改变重力加速度 a=−g。',
  ],
  parameters: [
    { key: 'initialSpeed', label: '向上初速度 v₀', min: 4, max: 30, step: 2, initial: 20, unit: 'm/s' },
    { key: 'gravity', label: '重力加速度大小 g', min: 9, max: 10.6, step: 0.2, initial: 9.8, unit: 'm/s²' },
  ],
  animationType: 'vertical-upward-throw-2d',
  difficulty: '基础',
  examples: [{
    prompt: '以 20 m/s 的初速度竖直向上抛出物体，取 g=9.8 m/s²，忽略空气阻力。到达最高点需多久，最大上升高度是多少？',
    answer: '约 2.04 s；约 20.41 m',
    explanation: '最高点 v=0，所以 t_max=v₀/g=20/9.8≈2.04 s；h_max=v₀²/(2g)=400/19.6≈20.41 m。到达最高点时速度为零，但重力加速度仍为 9.8 m/s²、方向向下。',
  }],
  exercises: [
    { id: 'junior-vertical-upward-throw-1', prompt: '以 20 m/s 竖直向上抛出物体，取 g=10 m/s²。最高点离抛出位置多高？请输入米数值。', answer: '20', explanation: 'h_max=v₀²/(2g)=20²/(2×10)=20 m。' },
    { id: 'junior-vertical-upward-throw-2', prompt: '以 15 m/s 竖直向上抛出物体，取 g=10 m/s²。到达最高点需多久？请输入秒数值。', answer: '1.5', explanation: '最高点 v=0，故 t_max=v₀/g=15/10=1.5 s。' },
    { id: 'junior-vertical-upward-throw-3', prompt: '以 24 m/s 竖直向上抛出物体，取 g=9.8 m/s²。最大上升高度约为多少米？保留两位小数。', answer: '29.39', explanation: 'h_max=v₀²/(2g)=24²/(2×9.8)=576/19.6≈29.39 m。' },
  ],
  relatedTopics: ['junior-free-fall', 'junior-gravity-weight', 'junior-vertical-upward-descent'],
  curriculumTags: ['运动和力', '重力', '竖直上抛', '匀变速直线运动', '最高点'],
  textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围参照；未据此完成具体教材映射或年级定位。' },
    { label: 'OpenStax《College Physics 2e》§2.5 Motion Equations for Constant Acceleration in One Dimension', url: 'https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension', note: '核对恒加速度运动的一维关系；本主题取向上为正、a=−g，再推得上升阶段各式。' },
    { label: 'OpenStax《College Physics 2e》§2.7 Falling Objects', url: 'https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects', note: '核对忽略空气阻力时抛体在最高点速度为零而加速度仍向下；仅作物理关系参考，不代表中国教材映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
