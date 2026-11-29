import type { Topic } from '../../types/topic';

export const juniorSoundWaveRelationTopic: Topic = {
  id: 'junior-sound-wave-speed-frequency-wavelength',
  title: '声音的波速、频率与波长',
  subject: 'physics',
  stage: 'junior',
  grade: '年级与教材待核',
  chapter: '声现象 · 声音的传播',
  formulaLatex: 'v=f\\lambda;\\qquad \\lambda=\\frac{v}{f};\\qquad f=\\frac{v}{\\lambda}',
  summary: '对周期性声音波，在同一传播条件下，波速 v、声源频率 f 与波长 λ 满足 v=fλ。空气约 20°C 时取 v≈343 m/s，频率 500 Hz 对应 λ=0.686 m；若同一频率的声波在淡水约 20°C 中取 v≈1480 m/s，则 λ≈2.96 m。',
  variables: [
    { symbol: 'v', name: '声音在所选介质中的传播速度（波速）', unit: 'm/s' },
    { symbol: 'f', name: '声源频率，即每秒振动次数', unit: 'Hz' },
    { symbol: 'λ', name: '相邻压缩区之间的距离（波长）', unit: 'm' },
    { symbol: 'T', name: '一个完整周期所用时间', unit: 's' },
  ],
  conditions: [
    '研究周期性纵向声波；波长 λ 是相邻两个相同相位位置之间的距离，在纵波图示中可用相邻压缩区的距离表示；它不是介质质点振动的路程。',
    '在一个周期 T 内，波传播一个波长 λ，因此 v=λ/T；频率 f=1/T，代入得 v=fλ。三者使用 SI 单位时，m/s = Hz·m。',
    '比较空气和淡水时，分别把介质及温度固定在约 20°C，采用代表近似值：空气 343 m/s，淡水 1480 m/s。这些不是所有温度、成分或环境下的精确常数。',
    '在所选固定介质的近似模型中，把波速 v 视为常量；频率范围 200–1000 Hz 仅为交互演示范围。未模拟频散、声强、振幅、衰减、反射或完整的介质边界过程。',
    'f 表示声源频率。声源和介质边界静止且声源持续振动时，波进入另一介质后频率通常保持为声源频率；若传播速度改变，波长随之改变。本主题仅比较两种介质，不模拟界面反射与透射。',
    '动画中的小点沿传播方向排列以示意纵波疏密，不是上下振动曲线；进度控制讲解步骤，不代表真实传播时间。',
  ],
  derivation: [
    '周期性波在一个周期 T 内向前传播一个波长 λ，所以波速 v=λ/T。',
    '频率是周期的倒数，即 f=1/T；将其代入上一关系，得到 v=fλ。',
    '整理关系式，可得 λ=v/f 和 f=v/λ。量纲检查为 (m/s)/(1/s)=m。',
    '默认空气例：v≈343 m/s、f=500 Hz，因此 λ=343/500=0.686 m。固定空气条件下，f 增大时 λ 按反比例变短。',
    '在同样 f=500 Hz 下，若改选约 20°C 淡水的代表值 v≈1480 m/s，则 λ=1480/500=2.96 m。频率由声源决定，比较中未改变；更大的波速对应更长的波长。',
  ],
  parameters: [
    { key: 'soundSpeedMPerS', label: '传播介质（约 20°C）', min: 343, max: 1480, step: 1, initial: 343, unit: '', choices: [{ value: 343, label: '空气' }, { value: 1480, label: '淡水' }] },
    { key: 'frequencyHz', label: '声源频率 f', min: 200, max: 1000, step: 100, initial: 500, unit: 'Hz' },
  ],
  animationType: 'sound-wave-relation-2d',
  difficulty: '基础',
  examples: [{
    prompt: '声源以 500 Hz 发声，声波分别在约 20°C 的空气（343 m/s）和淡水（1480 m/s）中传播。两种情况下的波长各是多少？',
    answer: '空气：0.686 m；淡水：2.96 m',
    explanation: '使用 λ=v/f。空气中 λ=343/500=0.686 m；淡水中 λ=1480/500=2.96 m。比较时声源频率保持 500 Hz，介质变化使波速和波长改变。',
  }],
  exercises: [
    { id: 'junior-sound-wave-relation-1', prompt: '约 20°C 的空气中声速取 343 m/s，声源频率为 200 Hz。波长是多少米？请输入数值。', answer: '1.715', explanation: 'λ=v/f=343/200=1.715 m。' },
    { id: 'junior-sound-wave-relation-2', prompt: '空气中声速取 343 m/s，测得波长为 0.490 m。声源频率是多少赫兹？请输入数值。', answer: '700', explanation: 'f=v/λ=343/0.490=700 Hz。' },
    { id: 'junior-sound-wave-relation-3', prompt: '约 20°C 的淡水中声速取 1480 m/s，声源频率为 1000 Hz。波长是多少米？请输入数值。', answer: '1.480', explanation: 'λ=v/f=1480/1000=1.480 m。' },
  ],
  relatedTopics: ['junior-echo-distance', 'junior-sound-intensity-level'],
  curriculumTags: ['声现象', '声音的传播', '波速', '频率', '波长', '纵波'],
  textbookVersions: ['年级、教材版本和课程单元对应关系待核；OpenStax 来源只用于核对物理关系，不代表中国教材映射。'],
  sources: [
    { label: 'OpenStax《College Physics 2e》§17.2 Speed of Sound, Frequency, and Wavelength', url: 'https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength', note: '核对声波 v=fλ、相邻压缩定义的波长、声源频率，以及空气/水的代表声速和介质/温度影响。' },
    { label: 'OpenStax《College Physics 2e》§16.9 Waves', url: 'https://openstax.org/books/college-physics-2e/pages/16-9-waves', note: '由 v=λ/T 和 f=1/T 核对波速公式推导及波传播与介质质点运动的区别。' },
    { label: 'OpenStax《Physics》§14.1 Speed of Sound, Frequency, and Wavelength', url: 'https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength', note: '交叉核对声音跨越静止介质边界时频率通常由声源决定，而速度变化会改变波长。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
