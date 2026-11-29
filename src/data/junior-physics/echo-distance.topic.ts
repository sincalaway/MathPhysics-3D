import type { Topic } from '../../types/topic';

export const juniorEchoDistanceTopic: Topic = {
  id: 'junior-echo-distance',
  title: '回声测距：声音往返时间与距离',
  subject: 'physics',
  stage: 'junior',
  grade: '年级与教材待核',
  chapter: '声现象 · 声音的传播与回声',
  formulaLatex: 'd=\\frac{vt_e}{2};\\qquad t_e=\\frac{2d}{v};\\qquad vt_e=2d',
  summary: '利用回声从发声处传播到固定反射面再返回的往返时间测量单程距离：声音总路程为 2d，因此 d=vt_e/2。默认空气中 v=343 m/s、t_e=0.40 s 时，单程距离 d=68.6 m，声音总往返路程为 137.2 m。',
  variables: [
    { symbol: 'd', name: '声源到反射面的单程距离', unit: 'm' },
    { symbol: 'v', name: '声音在同一介质中的传播速度', unit: 'm/s' },
    { symbol: 'tₑ', name: '从发声到听到回声的经过时间（包含往返两段）', unit: 's' },
    { symbol: '2d', name: '声音从声源到反射面再返回的总路程', unit: 'm' },
  ],
  conditions: [
    '模型假设声源静止、反射面固定，声音沿一条直线往返传播；d 是声源到反射面的单程距离，不是声音走过的总路程。',
    '假设声音在同一介质中传播速度 v 已知且恒定，反射和接收端的延迟可以忽略；实际测得的 tₑ 包含去程和回程，不能当作单程时间。',
    '声音速度随介质和温度变化；343 m/s 只是 20°C 左右空气中的近似值，不是普适常数。空气温度、湿度以及介质改变都可能使 v 改变。',
    '忽略空气流动、反射面不平整、声能衰减、多重回声和环境噪声；若回声不清晰或反射面移动，简单公式的测距结果会产生误差。',
    '动画中的 v 范围 331–343 m/s 用于演示空气中随温度变化的近似速度，tₑ 范围用于演示，不代表所有介质或全部实际测量条件。',
  ],
  derivation: [
    '声源到固定反射面的单程距离为 d，声音返回声源处还要再走距离 d，所以回声对应的总传播路程为 d+d=2d。',
    '按匀速传播关系“路程=速度×时间”，总路程满足 vtₑ=2d，其中 tₑ 是发声到回声返回所经过的总时间。',
    '两边除以 2 得到测距公式 d=vtₑ/2；若要求往返时间，则由同一关系得到 tₑ=2d/v。',
    '代入默认值 v=343 m/s、tₑ=0.40 s：d=(343×0.40)/2=68.6 m；声音总往返路程为 2d=137.2 m。',
    '量纲检查：vtₑ=(m/s)·s=m，因此 d=vtₑ/2 的单位为 m；若把 tₑ 错当作单程时间，就会少除以 2，得到两倍的距离。',
  ],
  parameters: [
    { key: 'speedOfSoundMPerS', label: '声音速度 v', min: 331, max: 343, step: 1, initial: 343, unit: 'm/s' },
    { key: 'echoTimeS', label: '回声往返时间 tₑ', min: 0.1, max: 0.6, step: 0.05, initial: 0.4, unit: 's' },
  ],
  animationType: 'echo-distance-2d',
  difficulty: '基础',
  examples: [{
    prompt: '在空气中取声音速度 v=343 m/s，测得从发声到听到回声的时间 tₑ=0.40 s。求声源到反射面的距离以及声音走过的总往返路程。',
    answer: 'd=68.6 m；总往返路程 2d=137.2 m',
    explanation: '回声时间包括去程和回程，因此 vtₑ=2d。d=vtₑ/2=343×0.40/2=68.6 m；总往返路程为 2d=137.2 m。',
  }],
  exercises: [
    { id: 'junior-echo-distance-1', prompt: '声音速度 v=343 m/s，回声往返时间 tₑ=0.50 s。声源到反射面的单程距离 d 是多少米？', answer: '85.75', explanation: 'd=vtₑ/2=343×0.50/2=85.75 m。' },
    { id: 'junior-echo-distance-2', prompt: '声源到反射面的距离 d=51.45 m，声音速度 v=343 m/s。回声往返时间 tₑ 是多少秒？', answer: '0.30', explanation: 'tₑ=2d/v=2×51.45/343=0.30 s。' },
    { id: 'junior-echo-distance-3', prompt: '声源到反射面的距离 d=68.6 m，测得回声往返时间 tₑ=0.40 s。声音速度 v 是多少米每秒？', answer: '343', explanation: '由 vtₑ=2d，v=2d/tₑ=2×68.6/0.40=343 m/s。' },
  ],
  relatedTopics: ['junior-sound-wave-speed-frequency-wavelength'],
  curriculumTags: ['声现象', '声音的传播', '回声', '测距', '速度与路程时间关系'],
  textbookVersions: ['年级与教材对应关系待核；本主题仅提供初中物理声现象中的回声测距模型背景，不宣称具体教材或年级对齐。'],
  sources: [
    { label: 'OpenStax《Physics》§14.1 Speed of Sound, Frequency, and Wavelength', url: 'https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength', note: '核对回声返回时间与传播距离的关系，以及利用回声或回波进行测距/定位的基本思想。' },
    { label: 'OpenStax《College Physics 2e》§17.2 Speed of Sound, Frequency, and Wavelength', url: 'https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength', note: '核对声音速度随介质和温度变化，以及空气中约 0°C 为 331 m/s、20°C 为 343 m/s 的近似值。' },
    { label: 'OpenStax《University Physics Volume 1》§17.2 Speed of Sound', url: 'https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound', note: '补充声音传播速度与介质性质、温度相关的背景；不据此宣称本主题与具体年级或教材章节对齐。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
