import type { Topic } from '../../types/topic';

export const juniorGravityWeightTopic: Topic = {
  id: 'junior-gravity-weight',
  title: '重力与质量：地球和月球上的重量对比',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '力学 · 重力 · 质量与重量',
  formulaLatex: '\\vec F_g=m\\vec g;\\qquad F_g=mg',
  summary: '同一物体的质量不因地点改变；在天体表面附近，重力大小 F_g=mg，会随当地重力加速度而改变。',
  variables: [
    { symbol: 'm', name: '物体质量（地球和月球上相同）', unit: 'kg；动画 1–10 kg' },
    { symbol: 'g', name: '当地重力加速度大小', unit: 'm/s²；地球取 9.80，月球取 1.62' },
    { symbol: 'F_g', name: '重力大小；重力方向指向相应天体中心', unit: 'N；1 N = 1 kg·m/s²' },
  ],
  conditions: [
    '质量 m 是物体本身的属性；把同一物体从地球表面移至月球表面，质量在本模型中保持不变。',
    'F_g=mg 计算的是重力（引力）的大小；其矢量方向指向产生该重力的天体中心。页面不模拟其他力、运动或秤的表观读数。',
    '仅作天体表面附近的近地重力比较，并把当地 g 视为常量：地球取代表值 9.80 m/s²，月球取代表值 1.62 m/s²。地球表面重力会随位置略有变化；动画中的选值不是所有地点的精确值。',
    '动画质量范围 1–10 kg 只为展示；它不限制 F_g=mg 的一般适用范围。动画进度只推进讲解步骤，不表示真实运动或时间。',
  ],
  derivation: [
    '先选定同一个物体。它的质量 m 不会因为地点从地球变为月球而改变。',
    '天体表面附近的重力大小由 F_g=mg 计算；在同一地点，质量越大，重力越大。',
    '地球表面用 g_E=9.80 m/s²；对 m=5 kg，F_g=5×9.80=49.0 N。',
    '月球表面用 g_M=1.62 m/s²；同一个 5 kg 物体的重力为 5×1.62=8.10 N。质量仍是 5 kg，改变的是当地 g 和重力大小。',
  ],
  parameters: [
    { key: 'massKg', label: '物体质量 m', min: 1, max: 10, step: 1, initial: 5, unit: 'kg' },
  ],
  animationType: 'junior-gravity-weight-2d',
  difficulty: '基础',
  examples: [{
    prompt: '一个质量为 2 kg 的物体分别在地球表面和月球表面附近，重力大小各是多少？取 g_E=9.80 m/s²、g_M=1.62 m/s²。',
    answer: '地球 19.6 N；月球 3.24 N',
    explanation: '分别用 F_g=mg：地球为 2×9.80=19.6 N，月球为 2×1.62=3.24 N。两处的质量都是 2 kg；重量（重力）不同是因为当地 g 不同。',
  }],
  exercises: [
    { id: 'junior-gravity-weight-1', prompt: '质量为 4 kg 的物体在月球表面附近，取 g_M=1.62 m/s²，它受到的重力大小是多少牛？请输入数值。', answer: '6.48', explanation: 'F_g=mg=4×1.62=6.48 N。' },
    { id: 'junior-gravity-weight-2', prompt: '质量为 10 kg 的物体在地球表面附近取 g_E=9.80 m/s²、在月球表面取 g_M=1.62 m/s²。两处重力大小分别是多少？请按“地球，月球”顺序填写数值（单位 N）。', answer: '98,16.2', explanation: '地球：10×9.80=98 N；月球：10×1.62=16.2 N。物体质量在两处都为 10 kg。' },
    { id: 'junior-gravity-weight-3', prompt: '一个物体在地球上的质量为 5 kg。把同一物体带到月球后，它的质量是多少千克？请输入数值。', answer: '5', explanation: '质量是物体本身的属性，不因从地球移到月球而改变，因此仍为 5 kg；变化的是重力大小。' },
  ],
  relatedTopics: ['junior-density', 'junior-newtons-second-law'],
  curriculumTags: ['力学', '重力', '质量', '重量', '重力加速度', '地球与月球'],
  textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围参照；具体知识点、教材版本和年级映射仍待核对。' },
    { label: 'OpenStax《University Physics Volume 1》§5.4 Mass and Weight', url: 'https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight', note: '核对质量不随地点改变、重量是重力及 F_g=mg 的关系，并核对地球与月球示例；仅作物理关系参考，不代表中国教材映射。' },
    { label: 'NASA/NSSDC Moon Fact Sheet', url: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html', note: '核对 Moon/Earth Comparison 表中的 surface gravity：月球 1.62 m/s²、地球 9.80 m/s²；本主题将其作为表面代表值。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
