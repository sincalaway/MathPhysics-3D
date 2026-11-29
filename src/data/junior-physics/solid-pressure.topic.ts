import type { Topic } from '../../types/topic';

export const juniorSolidPressureTopic = {
  id: 'junior-solid-pressure',
  title: '固体压强与受力面积',
  subject: 'physics',
  stage: 'junior',
  grade: '七至九年级（常见编排参考）',
  chapter: '力学 · 压强 · 固体压强',
  formulaLatex: 'p=\\frac{F_{\\perp}}{S},\\qquad 1\\ \mathrm{Pa}=1\\ \mathrm{N/m^2}',
  summary: '比较垂直作用力与实际接触面积，观察平均压强如何随力增大或面积增大而变化。',
  variables: [
    { symbol: 'p', name: '接触面上的平均压强（标量）', unit: 'Pa；1 Pa=1 N/m²' },
    { symbol: 'F⊥', name: '垂直于接触面的合压力大小', unit: 'N' },
    { symbol: 'S', name: '实际接触面积', unit: 'm²；动画控件以 cm² 输入' },
  ],
  conditions: [
    'p=F⊥/S 给出该接触面上的平均压强；F⊥ 是垂直于接触面的力大小，不包含沿面切向的力。局部压强可能不均匀，本模型不求局部分布。',
    '动画只讨论静止物体放在水平、刚性支承面上的情形，且没有其他竖直外力或竖直加速度；此时支承面对物体的支持力大小等于物体重力 G。一般情况下不能直接把 F⊥ 等同于 G。',
    'S 是物体与支承面实际接触的面积，不是物体所有表面积；1 cm²=10⁻⁴ m²，代入 SI 公式后 p 的单位为 Pa。',
    '动画力取 20–100 N、接触面积取 10–100 cm²，仅为交互示例范围，不限制公式；同一垂直受力下，面积越大，平均压强越小。',
    '图中方块宽度和接触色带只作面积变化示意，力箭头仅示方向，不表示局部压力分布或实际比例；不讨论倾斜支承、运动物体、材料形变、摩擦及液体压强。',
  ],
  derivation: [
    '平均压强描述垂直作用力分布在单位接触面积上的程度，定义为 p=F⊥/S。',
    '把面积统一换算为平方米：若 S 以 cm² 给出，则 S(m²)=S(cm²)×10⁻⁴；再将力以 N 代入，得到 p 的单位 N/m²，即 Pa。',
    '保持 S 不变时，F⊥ 增大使 p 按比例增大；保持 F⊥ 不变时，S 增大使 p 按比例减小。',
    '对静止在水平支承面且没有其他竖直外力的物体，竖直方向受力平衡，所以支承面受到的垂直压力大小等于物体重力；这一等式不适用于所有受力情形。',
  ],
  parameters: [
    { key: 'normalForce', label: '垂直压力 F⊥', min: 20, max: 100, step: 10, initial: 60, unit: 'N' },
    { key: 'contactArea', label: '接触面积 S', min: 10, max: 100, step: 10, initial: 20, unit: 'cm²' },
  ],
  animationType: 'solid-pressure-2d',
  difficulty: '基础',
  examples: [{
    prompt: '一个静止物体对水平支承面的垂直压力为 60 N，实际接触面积为 20 cm²。平均压强是多少？',
    answer: '30,000 Pa',
    explanation: '先换算 S=20 cm²=20×10⁻⁴ m²=0.002 m²，再算 p=F⊥/S=60 N÷0.002 m²=30,000 Pa。',
  }],
  exercises: [
    { id: 'junior-solid-pressure-1', prompt: '垂直压力为 40 N，接触面积为 20 cm²。平均压强是多少帕？请输入数值。', answer: '20000', explanation: '20 cm²=0.002 m²，p=40÷0.002=20,000 Pa。' },
    { id: 'junior-solid-pressure-2', prompt: '垂直压力为 60 N，接触面积为 20 cm²。平均压强是多少帕？请输入数值。', answer: '30000', explanation: '20 cm²=0.002 m²，p=60÷0.002=30,000 Pa。' },
    { id: 'junior-solid-pressure-3', prompt: '同样为 60 N 的垂直压力作用在 40 cm² 接触面上，平均压强是多少帕？请输入数值。', answer: '15000', explanation: '40 cm²=0.004 m²，p=60÷0.004=15,000 Pa；同一压力下，面积加倍，平均压强减半。' },
  ],
  relatedTopics: ['junior-liquid-pressure'],
  curriculumTags: ['力学', '压强', '压力', '受力面积'],
  textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
  sources: [
    { label: '教育部《义务教育课程方案和课程标准（2022年版）》', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf', note: '仅作义务教育物理课程范围背景，不据此声称具体教材映射或学科审核已经完成。' },
    { label: 'OpenStax《College Physics 2e》§11.3 Pressure', url: 'https://openstax.org/books/college-physics-2e/pages/11-3-pressure', note: '核对压强为垂直受力除以作用面积、帕斯卡单位及相同力作用于不同面积会产生不同压强；本条中文说明独立撰写。' },
    { label: 'OpenStax《University Physics Volume 1》§14.1 Fluids, Density, and Pressure', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure', note: '交叉核验压强是单位面积法向力及面积变化对压强的影响；仅作定义参考，不作中国教材年级映射。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
