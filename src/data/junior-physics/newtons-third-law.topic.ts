import type { Topic } from '../../types/topic';

export const juniorNewtonsThirdLawTopic: Topic = {
  id: 'junior-newtons-third-law',
  title: '牛顿第三定律：相互作用中的一对力',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '力学 · 力与运动 · 相互作用力',
  formulaLatex: '\\vec F_{A\\to B}=-\\vec F_{B\\to A};\\quad |\\vec F_{A\\to B}|=|\\vec F_{B\\to A}|',
  summary: 'A 对 B 施力时，B 同时对 A 施加大小相等、方向相反的力；这两力作用在不同物体上，不是同一物体上的平衡力。',
  variables: [
    { symbol: 'F⃗_A→B', name: '物体 A 对物体 B 的力（+x 向右）', unit: 'N' },
    { symbol: 'F⃗_B→A', name: '物体 B 对物体 A 的力（+x 向右）', unit: 'N' },
    { symbol: 'F', name: '这对相互作用力各自的大小', unit: 'N；动画 0–50 N' },
  ],
  conditions: [
    '只比较同一相互作用中的两个力：A 作用于 B 的力与 B 作用于 A 的力同时产生、大小相等、方向相反。',
    '一维模型约定向右为 +x；F_A→B=+F、F_B→A=−F。力对中的两个力分别作用在 B 和 A 上，不作用于同一个物体。',
    '第三定律力对不能作为同一物体上的平衡力相互抵消；画单个物体的自由体图时，只画作用在该物体上的力。',
    '若把 A 与 B 合并为一个系统，这对力属于系统内部相互作用；在合系统的外力图中不把它们画成外力。系统还可能受到其他外力。',
    '两物体受到的这对力等大，不代表它们的加速度相同；加速度还取决于各自质量及各自所受的其他力，本主题不计算运动。',
    '动画参数为相互作用力大小 0–50 N、步长 1 N；范围只用于演示，不限制定律适用的力值。零力端点表示该理想化交互力大小为零。',
    '播放进度只切换概念讲解步骤，不表示力随时间变化，也不模拟碰撞时长、形变、冲量或物体运动。',
  ],
  derivation: [
    '选定两个相互作用的物体 A 和 B，并给水平方向规定统一的 +x 正方向（向右）。',
    '把施力者与受力者写进符号：A 对 B 的力记作 F⃗_A→B；B 对 A 的力记作 F⃗_B→A。',
    '牛顿第三定律给出这对力大小相等、方向相反，因此 F⃗_A→B=−F⃗_B→A，且两力分别作用在 B 与 A 上。',
    '分别画 A、B 的自由体图：A 的图中出现 B 对 A 的力，B 的图中出现 A 对 B 的力；不能把两支箭头在同一个物体图中抵消。',
  ],
  parameters: [
    { key: 'forceN', label: '相互作用力大小 F', min: 0, max: 50, step: 1, initial: 20, unit: 'N' },
  ],
  animationType: 'newtons-third-law-2d',
  difficulty: '基础',
  examples: [{
    prompt: '小车 A 向右推小车 B，接触力大小为 20 N。以向右为正，写出 A 对 B、B 对 A 两个力的带符号数值。',
    answer: 'A 对 B：+20 N；B 对 A：−20 N',
    explanation: '这是一对相互作用力，大小相等、方向相反。A 对 B 的力向右为 +20 N；B 对 A 的力向左为 −20 N。它们分别作用在 B 和 A 上，不在单个小车的自由体图中相消。',
  }],
  exercises: [
    { id: 'junior-newtons-third-law-1', prompt: 'A 对 B 的力大小为 12 N。B 对 A 的力大小是多少牛？请输入数值。', answer: '12', explanation: '同一相互作用力对的两个力大小相等，因此 B 对 A 的力大小也是 12 N；其方向与 A 对 B 的力相反。' },
    { id: 'junior-newtons-third-law-2', prompt: 'A 对 B 的力向右，大小为 30 N。B 对 A 的力方向是什么？', answer: '向左', explanation: '第三定律力对方向相反，所以 B 对 A 的力向左，大小同为 30 N。' },
    { id: 'junior-newtons-third-law-3', prompt: '苹果受到的重力与桌面对苹果的支持力都作用在苹果上。它们是否构成一对牛顿第三定律力？', answer: '不是', explanation: '这两个力都作用在苹果上，可能作为苹果受力图中的不同力；第三定律的配对力应作用在不同物体上，例如苹果对桌面的压力与桌面对苹果的支持力。',
    },
  ],
  relatedTopics: ['senior-newton-second-law'],
  curriculumTags: ['力学', '力与运动', '牛顿第三定律', '相互作用力', '自由体图'],
  textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围参照；具体课程条目层级、教材版本与年级映射仍待核对。' },
    { label: 'OpenStax《University Physics Volume 1》§5.5 Newton’s Third Law', url: 'https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law', note: '核对同一相互作用中的两力等大反向，并明确它们作用在不同物体上；不作中国教材映射。' },
    { label: 'NASA Glenn Research Center：Newton’s Laws of Motion', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/', note: '交叉核对作用与反作用同时产生、大小相等且方向相反；仅作概念参考。' },
    { label: 'University of Tennessee：Newton’s 3rd law', url: 'https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html', note: '交叉核对作用—反作用力作用于不同物体，不能与同一物体上的平衡力混淆。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
