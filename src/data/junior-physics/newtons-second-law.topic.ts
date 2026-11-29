import type { Topic } from '../../types/topic';

export const juniorNewtonsSecondLawTopic: Topic = {
  id: 'junior-newtons-second-law',
  title: '牛顿第二定律：合力、质量与加速度',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '力学 · 力与运动 · 牛顿运动定律',
  formulaLatex: '\\sum \\vec F_{\\mathrm{ext}}=m\\vec a;\\quad F_{\\mathrm{net}}=F_R-F_L,\\quad a=\\frac{F_{\\mathrm{net}}}{m}',
  summary: '在惯性参考系的一维水平恒质量模型中，物体的加速度等于合外力除以质量，方向与合外力相同。',
  variables: [
    { symbol: 'F_R', name: '向右水平外力分量总和', unit: 'N；动画 0–50 N' },
    { symbol: 'F_L', name: '向左水平外力分量总和', unit: 'N；动画 0–50 N' },
    { symbol: 'F_net', name: '水平合外力（向右为正）', unit: 'N；1 N = 1 kg·m/s²' },
    { symbol: 'm', name: '研究对象质量（恒定）', unit: 'kg；动画 1–10 kg' },
    { symbol: 'a', name: '水平方向加速度（向右为正）', unit: 'm/s²' },
  ],
  conditions: [
    '只在惯性参考系中讨论同一物体的一维水平平动；研究对象的质量 m 保持不变且 m>0，向右定义为 +x。',
    'F_R 和 F_L 分别表示作用于该物体的全部向右、向左水平外力分量大小之和；F_net=F_R−F_L。其他方向不在本动画中展开，假定其合力为零或另行分析。',
    '牛顿第二定律的矢量形式为 ΣF⃗_ext=m a⃗；本模型的一维形式为 a=F_net/m。加速度方向与合外力方向相同，大小与合力成正比、与质量成反比。',
    'F_net=0 时 a=0，但这不表示物体一定静止；它也可能保持原有速度，这与牛顿第一定律相衔接。',
    '滑块的质量和力值范围仅为示意选值；力箭头与加速度箭头分别表示方向，不可比较箭头长度。本页不计算速度、位移、时间过程、变质量或非惯性参考系。',
  ],
  derivation: [
    '在惯性参考系中先选定一个研究对象，并把水平方向向右规定为正方向。',
    '把所有水平外力按方向相加；向右为正、向左为负，因此 F_net=F_R−F_L。',
    '对这个物体使用牛顿第二定律 ΣF⃗_ext=m a⃗。因质量为正，水平方向加速度 a=F_net/m，符号表示方向。',
    '固定质量时，合力变大则加速度大小变大；固定合力时，质量变大则加速度大小变小。合力为零时加速度为零，但不能据此断定速度为零。',
  ],
  parameters: [
    { key: 'massKg', label: '质量 m', min: 1, max: 10, step: 0.5, initial: 2, unit: 'kg' },
    { key: 'forceRightN', label: '向右水平外力 F_R', min: 0, max: 50, step: 1, initial: 20, unit: 'N' },
    { key: 'forceLeftN', label: '向左水平外力 F_L', min: 0, max: 50, step: 1, initial: 10, unit: 'N' },
  ],
  animationType: 'junior-newtons-second-law-2d',
  difficulty: '基础',
  examples: [{
    prompt: '一个 4 kg 物体受到向右 30 N、向左 10 N 的水平外力。以向右为正，它的水平加速度是多少？',
    answer: '5 m/s²，向右',
    explanation: '先求合外力 F_net=30−10=+20 N，再用 a=F_net/m=20/4=+5 m/s²。正号表示加速度向右。',
  }],
  exercises: [
    { id: 'junior-newtons-second-law-1', prompt: '质量 2 kg 的物体受到向右 18 N、向左 6 N 的水平外力。以向右为正，加速度是多少 m/s²？请输入数值。', answer: '6', explanation: 'F_net=18−6=12 N，a=F_net/m=12/2=+6 m/s²，方向向右。' },
    { id: 'junior-newtons-second-law-2', prompt: '质量 4 kg 的物体受到向右 10 N、向左 6 N 的水平外力。以向右为正，加速度是多少 m/s²？请输入数值。', answer: '1', explanation: 'F_net=10−6=4 N，a=4/4=+1 m/s²，方向向右。' },
    { id: 'junior-newtons-second-law-3', prompt: '一个物体受到大小相等、方向相反的水平外力。它的加速度大小是多少 m/s²？请输入数值。', answer: '0', explanation: '水平方向合外力为零，由 a=F_net/m 得加速度为零；这并不能说明物体一定静止，它也可能保持原有速度。' },
  ],
  relatedTopics: ['junior-newtons-first-law', 'junior-newtons-third-law'],
  curriculumTags: ['力学', '力与运动', '牛顿运动定律', '牛顿第二定律', '合力', '质量', '加速度'],
  textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围参照；具体课程条目层级、教材版本与年级映射仍待核对。' },
    { label: 'OpenStax《University Physics Volume 1》§5.3 Newton’s Second Law', url: 'https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law', note: '核对合外力、质量和加速度的矢量关系，加速度与合力同向，以及质量增大时同一合力产生的加速度减小；不作中国教材映射。' },
    { label: 'OpenStax《College Physics 2e》§4.3 Newton’s Second Law of Motion: Concept of a System', url: 'https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system', note: '交叉核对系统边界、外力、合力、质量与加速度关系，以及水平分析中竖直力平衡的示例条件；仅作一般物理关系参考。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
