import { TopicSchema, type Topic } from '../../types/topic';
import { juniorMechanicalEfficiencyTopic } from './mechanical-efficiency.topic';
import { juniorMovablePulleyTopic } from './movable-pulley.topic';
import { juniorSolidPressureTopic } from './solid-pressure.topic';
import { juniorObjectBuoyancyConditionTopic } from './object-buoyancy-condition.topic';
import { juniorFloatingEquilibriumTopic } from './floating-equilibrium.topic';
import { juniorCommunicatingVesselsTopic } from './communicating-vessels.topic';
import { juniorElectricPowerEnergyTopic } from './electric-power-energy.topic';
import { juniorRefractionTopic } from './refraction.topic';
import { juniorPlaneMirrorImageTopic } from './plane-mirror-image.topic';
import { juniorConvergingLensRealImageTopic } from './converging-lens-real-image.topic';
import { juniorConvergingLensVirtualImageTopic } from './converging-lens-virtual-image.topic';
import { juniorDivergingLensVirtualImageTopic } from './diverging-lens-virtual-image.topic';
import { juniorMixedSeriesParallelCircuitTopic } from './mixed-series-parallel-circuit.topic';
import { juniorJouleHeatingTopic } from './joule-heating.topic';
import { juniorSpecificHeatTemperatureChangeTopic } from './specific-heat-temperature-change.topic';
import { juniorThermalEquilibriumMixingTopic } from './thermal-equilibrium-mixing.topic';
import { juniorLatentHeatOfFusionTopic } from './latent-heat-of-fusion.topic';
import { juniorLinearThermalExpansionTopic } from './linear-thermal-expansion.topic';
import { juniorHookesLawTopic } from './hookes-law.topic';
import { juniorSpringElasticPotentialEnergyTopic } from './spring-elastic-potential-energy.topic';
import { juniorEchoDistanceTopic } from './echo-distance.topic';
import { juniorSoundWaveRelationTopic } from './sound-wave-relation.topic';
import { juniorSoundIntensityLevelTopic } from './sound-intensity-level.topic';
import { juniorAtmosphericPressureTopic } from './atmospheric-pressure.topic';
import { juniorFixedPulleyTopic } from './fixed-pulley.topic';
import { juniorPulleySystemTopic } from './pulley-system.topic';
import { juniorKineticFrictionTopic } from './kinetic-friction.topic';
import { juniorStaticFrictionTopic } from './static-friction.topic';
import { juniorNewtonsThirdLawTopic } from './newtons-third-law.topic';
import { juniorNewtonsFirstLawTopic } from './newtons-first-law.topic';
import { juniorNewtonsSecondLawTopic } from './newtons-second-law.topic';
import { juniorGravityWeightTopic } from './gravity-weight.topic';
import { juniorFreeFallTopic } from './free-fall.topic';
import { juniorVerticalUpwardThrowTopic } from './vertical-upward-throw.topic';
import { juniorVerticalUpwardDescentTopic } from './vertical-upward-descent.topic';
const curriculumSource = {
  label: '教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf',
  note: '仅作义务教育物理课程范围参照；具体知识点的教材版本、年级与单元顺序仍待核对。',
};

const juniorPhysicsRecords = [
  {
    id: 'junior-density',
    title: '密度与排水法测体积',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '质量与密度 · 密度测量',
    formulaLatex: '\\rho=\\frac{m}{V}',
    summary: '先测物体质量，再用排水前后的液面差求体积，计算物体的平均密度。',
    variables: [
      { symbol: 'ρ', name: '平均密度', unit: 'g/cm³（演示）；SI 单位 kg/m³' },
      { symbol: 'm', name: '物体质量', unit: 'g（演示）' },
      { symbol: 'V', name: '物体体积', unit: 'cm³（演示）' },
      { symbol: 'V₀、V₁', name: '浸入前、后的量筒读数', unit: 'cm³' },
    ],
    conditions: [
      'V 必须大于 0；本页用排水法测不溶于水、不会吸水且能完全浸没的固体，物体体积 V=V₁−V₀。',
      '质量和体积单位须配套；本演示以 g、cm³ 计算，1 g/cm³ = 1000 kg/m³。',
      'ρ=m/V 对整个物体给出平均密度；若物体内部不均匀，它不一定等于每一处材料的局部密度。',
      '量筒刻度、读数误差、气泡和物体未完全浸没未纳入数值模型；动画是理想测量示意，不是实验数据。',
    ],
    derivation: [
      '用天平测得物体质量 m；排水前量筒读数为 V₀。',
      '将物体完全浸没且不接触量筒壁，读取 V₁；排开液体体积等于物体体积，故 V=V₁−V₀。',
      '按密度定义用质量除以体积：ρ=m/(V₁−V₀)，并检查质量、体积单位是否一致。',
    ],
    parameters: [
      { key: 'massGram', label: '物体质量 m', min: 100, max: 1000, step: 10, initial: 270, unit: 'g' },
      { key: 'volumeCm3', label: '物体体积 V', min: 100, max: 500, step: 10, initial: 100, unit: 'cm³' },
    ],
    animationType: 'density-measure-2d',
    difficulty: '基础',
    examples: [{ prompt: '物体质量为 270 g，排水前后读数分别为 100 cm³ 和 200 cm³，平均密度是多少？', answer: '2.70 g/cm³（即 2700 kg/m³）', explanation: '物体体积 V=200−100=100 cm³；ρ=270 g÷100 cm³=2.70 g/cm³。按 1 g/cm³=1000 kg/m³ 换算为 2700 kg/m³。' }],
    exercises: [{ id: 'junior-density-1', prompt: '一个物体质量为 540 g，排水法测得体积为 200 cm³。它的平均密度是多少？请输入 g/cm³ 数值。', answer: '2.7', explanation: 'ρ=m/V=540 g÷200 cm³=2.7 g/cm³。' }],
    relatedTopics: [],
    curriculumTags: ['物质的物理属性', '质量与密度', '实验测量', '排水法'],
    textbookVersions: ['义务教育物理课程标准（2022年版）；具体教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§11.2 Density', url: 'https://openstax.org/books/college-physics-2e/pages/11-2-density', note: '核对密度定义为质量与体积之比，以及 SI 单位 kg/m³；本条中文教学内容为独立表述。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-plane-mirror-reflection',
    title: '平面镜的光反射定律',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '光现象 · 光的反射',
    formulaLatex: '\\theta_{\\mathrm{i}}=\\theta_{\\mathrm{r}}',
    summary: '改变入射角，观察入射光线与反射光线相对法线对称，入射角等于反射角。',
    variables: [
      { symbol: 'θᵢ', name: '入射角（光线与法线的夹角）', unit: '°（角度制）' },
      { symbol: 'θᵣ', name: '反射角（光线与法线的夹角）', unit: '°（角度制）' },
      { symbol: 'n', name: '镜面法线（垂直于镜面）', unit: '方向基准；无数值单位' },
    ],
    conditions: [
      '入射角和反射角都从入射点处的法线量起，不是从镜面量起；动画角度范围为 0°–75°。',
      '适用于光滑平面镜的镜面反射理想模型；粗糙表面会将光散射到多个方向，不由单一反射光线表示。',
      '图中是二维剖面示意，镜面水平、法线垂直；不模拟光强、波动效应、镜面误差或折射。',
    ],
    derivation: [
      '在入射点作垂直于镜面的法线，作为测量角度和判断方向的基准。',
      '反射光线位于入射光线与法线所在的平面内，并位于法线另一侧。',
      '理想镜面反射满足 θᵣ=θᵢ；因此改变入射角时，反射角以法线为对称基准同步改变。',
    ],
    parameters: [
      { key: 'incidentAngle', label: '入射角 θᵢ', min: 0, max: 75, step: 5, initial: 40, unit: '°' },
    ],
    animationType: 'reflection-2d',
    difficulty: '基础',
    examples: [{ prompt: '光线与法线的夹角为 35°，射到理想平面镜上，反射角是多少？', answer: '35°', explanation: '反射角也从法线量起。按光的反射定律 θᵣ=θᵢ=35°。' }],
    exercises: [{ id: 'junior-reflection-1', prompt: '入射角（相对法线）为 50°，反射角是多少？请输入度数。', answer: '50', explanation: '平面镜反射时 θᵣ=θᵢ；两角均相对法线测量，所以反射角为 50°。' }],
    relatedTopics: [],
    curriculumTags: ['光现象', '光的反射', '平面镜', '光路图'],
    textbookVersions: ['义务教育物理课程标准（2022年版）；具体教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§25.2 The Law of Reflection', url: 'https://openstax.org/books/college-physics-2e/pages/25-2-the-law-of-reflection', note: '核对反射角等于入射角，且两角相对入射点处的垂线（法线）测量。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-ohms-law',
    title: '欧姆定律与简单电路',
    subject: 'physics',
    stage: 'junior',
    grade: '九年级（常见编排参考）',
    chapter: '电学 · 电流、电压与电阻',
    formulaLatex: 'U=IR',
    summary: '在电阻保持不变的欧姆导体上，电压 U 与电流 I 满足 U=IR；调节电压或电阻可实时复算电流。',
    variables: [
      { symbol: 'U', name: '电阻两端的电压', unit: 'V' },
      { symbol: 'I', name: '常规电流强度', unit: 'A' },
      { symbol: 'R', name: '电阻', unit: 'Ω；1 Ω = 1 V/A' },
    ],
    conditions: [
      '本模型假设电阻是欧姆导体且工作条件（尤其温度）不变，使 R 可视为常量；并非所有电器元件都满足线性欧姆关系。',
      '使用单电源、单电阻的闭合直流回路；忽略导线电阻和电源内阻，因此电源电压等于电阻两端电压。',
      '电流方向采用常规电流方向：在电源外部从正极经电阻流向负极；这与电子定向移动方向相反。',
      '动画参数 U=1–6 V、R=10–60 Ω 仅为演示范围；电流按 I=U/R 计算，电流箭头和流动虚线只示方向，不按漂移速度或电流大小缩放。',
    ],
    derivation: [
      '对满足欧姆关系且温度等条件不变的导体，电流与导体两端电压成正比，比例系数为 1/R。',
      '由电阻定义 R=U/I（I≠0），整理得到 U=IR，也可求得 I=U/R。',
      '简单串联回路中，元件两端电压与电阻共同决定电流；动画每次依据当前 U、R 重新计算 I。',
    ],
    parameters: [
      { key: 'voltage', label: '电压 U', min: 1, max: 6, step: 0.5, initial: 6, unit: 'V' },
      { key: 'resistance', label: '电阻 R', min: 10, max: 60, step: 5, initial: 20, unit: 'Ω' },
    ],
    animationType: 'ohms-law-2d',
    difficulty: '基础',
    examples: [{ prompt: '一个 20 Ω 的欧姆电阻两端电压为 6 V，电流是多少？', answer: '0.30 A', explanation: 'I=U/R=6 V÷20 Ω=0.30 A；该计算假设电阻值在工作过程中保持不变。' }],
    exercises: [{ id: 'junior-ohms-law-1', prompt: '一个 20 Ω 的欧姆电阻两端电压为 4 V，电流是多少安培？请输入数值。', answer: '0.2', explanation: 'I=U/R=4 V÷20 Ω=0.20 A。' }],
    relatedTopics: [],
    curriculumTags: ['电学', '电流', '电压', '电阻', '欧姆定律'],
    textbookVersions: ['义务教育物理课程标准（2022年版）；常见教材将相关内容安排在九年级，具体版本与册次待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§20.2 Ohm’s Law: Resistance and Simple Circuits', url: 'https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits', note: '核对欧姆导体的线性关系、U=IR、简单电路假设和电源外部的常规电流方向。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-series-parallel-circuit',
    title: '串联与并联电路中的电流、电压关系',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '电学 · 电流、电压与电阻',
    formulaLatex: '\\text{串联： } I_1=I_2=I,\\ U=U_1+U_2,\\ R_{\\mathrm{s}}=R_1+R_2;\\qquad \\text{并联： } U_1=U_2=U,\\ I=I_1+I_2,\\ \\frac{1}{R_{\\mathrm{p}}}=\\frac{1}{R_1}+\\frac{1}{R_2}',
    summary: '在理想直流电路中，串联元件电流相同且分压；并联支路电压相同且分流，两个拓扑的等效电阻由欧姆定律求得。',
    variables: [
      { symbol: 'U', name: '电源端电压', unit: 'V' },
      { symbol: 'U₁、U₂', name: '电阻 R₁、R₂ 两端电压', unit: 'V' },
      { symbol: 'I', name: '电源提供的总电流', unit: 'A' },
      { symbol: 'I₁、I₂', name: '流经电阻 R₁、R₂ 的电流', unit: 'A' },
      { symbol: 'R₁、R₂', name: '欧姆电阻', unit: 'Ω' },
      { symbol: 'Rₛ、Rₚ', name: '串联、并联等效电阻', unit: 'Ω' },
    ],
    conditions: [
      '只研究两个正值欧姆电阻组成的纯串联或纯并联闭合直流电路；电阻工作条件（尤其温度）不变，R₁、R₂ 可视为常量。',
      '串联时只有一条电流路径，电流相同；电源电压等于各电阻电压降之和。',
      '并联时各支路连接在相同两个节点间，支路电压等于电源电压；节点处总电流等于各支路电流之和。',
      '电源视为理想电压源，忽略导线电阻与电源内阻；电源外常规电流从正极流向负极，箭头仅表示方向。',
      '本页不包含混联、三条及以上支路、开关瞬态、电容、电感、功率计算或故障诊断；动画参数范围只是示例。',
    ],
    derivation: [
      '串联：电荷不会在支路中积累或漏失，单一路径上每个元件通过相同电流 I；依次经过电阻时的电势降相加，因此 U=U₁+U₂。',
      '对两个欧姆电阻分别用 U₁=IR₁、U₂=IR₂，得 U=I(R₁+R₂)。与 U=IRₛ 比较，Rₛ=R₁+R₂。',
      '并联：两个电阻接在同一对节点上，所以 U₁=U₂=U；由电荷守恒，流入节点的总电流为 I=I₁+I₂。',
      '用欧姆定律 I₁=U/R₁、I₂=U/R₂、I=U/Rₚ，得 1/Rₚ=1/R₁+1/R₂，因此正电阻并联的等效电阻小于任一支路电阻。',
    ],
    parameters: [
      { key: 'connectionMode', label: '电路连接方式', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '串联' }, { value: 1, label: '并联' }] },
      { key: 'voltage', label: '电源电压 U', min: 1, max: 12, step: 1, initial: 6, unit: 'V' },
      { key: 'resistance1', label: '电阻 R₁', min: 10, max: 60, step: 5, initial: 20, unit: 'Ω' },
      { key: 'resistance2', label: '电阻 R₂', min: 10, max: 60, step: 5, initial: 30, unit: 'Ω' },
    ],
    animationType: 'series-parallel-circuit-2d',
    difficulty: '基础',
    examples: [{ prompt: '电源电压为 6 V，两个 20 Ω 和 30 Ω 的欧姆电阻先按串联、再按并联接入，比较电流、电压。', answer: '串联：Rₛ=50 Ω，I=0.12 A，U₁=2.4 V、U₂=3.6 V；并联：Rₚ=12 Ω，I=0.50 A，U₁=U₂=6 V，I₁=0.30 A、I₂=0.20 A。', explanation: '串联时 Rₛ=20+30=50 Ω，I=6/50=0.12 A，电阻电压为 IR₁=2.4 V、IR₂=3.6 V 且相加为 6 V。并联时 1/Rₚ=1/20+1/30=1/12 Ω⁻¹，两个支路各承受 6 V，支路电流分别为 0.30 A 和 0.20 A，总电流为 0.50 A。' }],
    exercises: [
      { id: 'junior-series-parallel-circuit-1', prompt: '12 V 电源与 20 Ω、40 Ω 两个欧姆电阻串联，总电流是多少安培？请输入数值。', answer: '0.2', explanation: '串联等效电阻 Rₛ=20+40=60 Ω，所以 I=U/Rₛ=12/60=0.20 A；两只电阻电流相同。' },
      { id: 'junior-series-parallel-circuit-2', prompt: '6 V 电源与 30 Ω、60 Ω 两个欧姆电阻并联，两支路总电流是多少安培？请输入数值。', answer: '0.3', explanation: '每个支路电压均为 6 V；I₁=6/30=0.20 A，I₂=6/60=0.10 A，故 I=I₁+I₂=0.30 A。' },
      { id: 'junior-series-parallel-circuit-3', prompt: '9 V 电源与 10 Ω、20 Ω 两个欧姆电阻串联，20 Ω 电阻两端电压是多少伏？请输入数值。', answer: '6', explanation: '总电阻为 30 Ω，电流 I=9/30=0.30 A；20 Ω 电阻两端电压 U₂=IR₂=0.30×20=6 V。' },
    ],
    relatedTopics: ['junior-ohms-law'],
    curriculumTags: ['电学', '串联电路', '并联电路', '电流', '电压', '电阻', '欧姆定律'],
    textbookVersions: ['义务教育物理课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§21.1 Resistors in Series and Parallel', url: 'https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel', note: '核对串联电流相同、电压降相加及电阻相加；并联各支路电压相等、电流相加及倒数电阻相加。' },
      { label: 'OpenStax《College Physics 2e》§21.3 Kirchhoff’s Rules', url: 'https://openstax.org/books/college-physics-2e/pages/21-3-kirchhoffs-rules', note: '以电荷守恒解释节点电流关系，以能量守恒解释闭合回路电势变化；仅作关系推导参考。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-archimedes-buoyancy',
    title: '浮力与阿基米德原理',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '力学 · 浮力',
    formulaLatex: 'F_{\\text{浮}}=G_{\\text{排}}=m_{\\text{排}}g=\\rho_{\\text{液}}gV_{\\text{排}}',
    summary: '物体受到的浮力大小等于它排开的液体所受的重力；增大液体密度或排开体积会增大浮力。',
    variables: [
      { symbol: 'F浮', name: '液体对物体的浮力，方向竖直向上', unit: 'N' },
      { symbol: 'ρ液', name: '液体密度', unit: 'kg/m³' },
      { symbol: 'V排', name: '物体浸入部分排开的液体体积', unit: 'm³；动画用 L 并换算' },
      { symbol: 'm排', name: '被排开液体的质量', unit: 'kg' },
      { symbol: 'g', name: '重力加速度（本模型取常量）', unit: 'm/s²；取 9.8' },
      { symbol: 'G排', name: '被排开液体所受的重力', unit: 'N' },
    ],
    conditions: [
      '阿基米德原理适用于物体部分或全部浸入液体；V排是浸入部分排开液体的体积，不一定等于物体总体积。',
      '按 SI 单位代入 F浮=ρ液gV排；动画体积使用 L，须先按 1 L=0.001 m³ 换算。',
      '模型把液体视为密度均匀、静止且近似不可压缩，g 取 9.8 m/s²；忽略表面张力、液体流动和测量误差。',
      '播放进度只表示物体从液面逐渐浸入的示意比例，不是自由落体的时间演化；图形尺寸及力箭头长度不按实际比例绘制。',
      '本条只计算浮力与排开液体的重量，不设置物体质量、不判断上浮/下沉或悬浮平衡；液体压强深度关系另见 junior-liquid-pressure。',
      '液体密度 500–1500 kg/m³、完全浸没体积 0.5–5 L 为动画选值范围，不限制公式适用范围。',
    ],
    derivation: [
      '液体压强随深度增加；浸入物体下表面受到的向上压力作用通常大于上表面的向下作用，侧向分量相互抵消，合力竖直向上。',
      '若用同体积、同种液体替代物体浸入的部分，该液体原本由周围液体支撑，因此物体所受浮力等于这部分液体的重力：F浮=G排。',
      '由密度定义 m排=ρ液V排，且 G排=m排g，得到 F浮=ρ液gV排；这里体积应使用 m³。',
    ],
    parameters: [
      { key: 'fluidDensity', label: '液体密度 ρ液', min: 500, max: 1500, step: 100, initial: 1000, unit: 'kg/m³' },
      { key: 'objectVolumeLiters', label: '物体完全浸没体积', min: 0.5, max: 5, step: 0.5, initial: 2, unit: 'L' },
    ],
    animationType: 'archimedes-buoyancy-2d',
    difficulty: '基础',
    examples: [{ prompt: '一个物体在密度为 1000 kg/m³ 的液体中完全浸没，排开液体 2.0 L。取 g=9.8 m/s²，浮力多大？', answer: '19.6 N', explanation: '先换算 V排=2.0 L=0.0020 m³。F浮=ρ液gV排=1000×9.8×0.0020=19.6 N；排开液体质量为 2.0 kg，其重力同为 19.6 N。' }],
    exercises: [
      { id: 'junior-archimedes-buoyancy-1', prompt: '液体密度为 1000 kg/m³，物体排开 3.0 L 液体。取 g=9.8 m/s²，浮力是多少牛？请输入数值。', answer: '29.4', explanation: '3.0 L=0.0030 m³，F浮=1000×9.8×0.0030=29.4 N。' },
      { id: 'junior-archimedes-buoyancy-2', prompt: '液体密度为 800 kg/m³，物体排开 2.5 L 液体。取 g=9.8 m/s²，浮力是多少牛？请输入数值。', answer: '19.6', explanation: '2.5 L=0.0025 m³，F浮=800×9.8×0.0025=19.6 N。' },
      { id: 'junior-archimedes-buoyancy-3', prompt: '液体密度为 1200 kg/m³，物体排开 0.5 L 液体。取 g=9.8 m/s²，浮力是多少牛？请输入数值。', answer: '5.88', explanation: '0.5 L=0.0005 m³，F浮=1200×9.8×0.0005=5.88 N。' },
    ],
    relatedTopics: ['junior-density', 'junior-liquid-pressure'],
    curriculumTags: ['力学', '浮力', '阿基米德原理', '液体密度', '排开液体体积'],
    textbookVersions: ['义务教育物理课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§11.7 Archimedes’ Principle', url: 'https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle', note: '核对浮力等于排开流体的重量，并指出原理适用于部分或全部浸没的物体；本条公式按 SI 单位展开。' },
      { label: 'OpenStax《University Physics Volume 1》§14.4 Archimedes’ Principle and Buoyancy', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy', note: '交叉核对阿基米德原理及浮力来自液体压强随深度变化；仅作物理关系参考，不代表中国教材映射。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-liquid-pressure',
    title: '液体内部压强与深度关系',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '力学 · 液体压强',
    formulaLatex: '\\Delta p=\\rho gh;\\qquad p=p_0+\\rho gh',
    summary: '在静止、密度均匀的液体中，液面以下液柱造成的压强增量随密度和垂直深度增加；同种液体同深处压强相同。',
    variables: [
      { symbol: 'Δp', name: '液柱引起的压强增量（相对液面处）', unit: 'Pa；1 Pa = 1 N/m²' },
      { symbol: 'p', name: '深度处总压强', unit: 'Pa' },
      { symbol: 'p₀', name: '自由液面处压强', unit: 'Pa' },
      { symbol: 'ρ', name: '液体密度', unit: 'kg/m³' },
      { symbol: 'g', name: '重力加速度（本模型取常量）', unit: 'm/s²；取 9.8' },
      { symbol: 'h', name: '从自由液面竖直向下量取的深度', unit: 'm' },
    ],
    conditions: [
      '仅讨论静止、密度均匀的液体；液面以下的垂直深度为 h，液体密度 ρ 和近地重力加速度 g 视为常量。',
      'Δp=ρgh 是液柱相对自由液面带来的压强增量（表压）；深度处总压强为 p=p₀+ρgh，其中 p₀ 是自由液面处外部压强，不可把两式混为一谈。',
      '同一种静止液体中，同一水平深度的压强相同，与容器横截面形状无关；比较不同容器的总压强时，假设各自自由液面处压强 p₀ 相同。',
      '动画密度 500–1500 kg/m³、深度 0–10 m（步长 0.5 m）是示例参数范围，不限制公式；g 固定为 9.8 m/s²。',
      '忽略液体流动、密度随深度变化、毛细效应、容器运动及重力随高度变化；容器轮廓和压强条仅用于概念示意，不按实际尺寸或绝对压强比例绘制。',
    ],
    derivation: [
      '取面积为 A、竖直高度为 h 的液柱，其体积 V=Ah，质量 m=ρV=ρAh。',
      '液柱重力为 G=mg=ρAhg；液柱造成的底面压强增量为 Δp=G/A。',
      '约去面积 A，得到 Δp=ρgh；若液面处已有压强 p₀，则深度 h 处的总压强为 p=p₀+Δp=p₀+ρgh。',
    ],
    parameters: [
      { key: 'liquidDensity', label: '液体密度 ρ', min: 500, max: 1500, step: 100, initial: 1000, unit: 'kg/m³' },
      { key: 'depth', label: '目标深度 h', min: 0, max: 10, step: 0.5, initial: 5, unit: 'm' },
    ],
    animationType: 'liquid-pressure-2d',
    difficulty: '基础',
    examples: [{ prompt: '密度为 1000 kg/m³ 的静止液体中，某点距自由液面 5.0 m。取 g=9.8 m/s²，液柱造成的压强增量是多少？', answer: '49,000 Pa', explanation: 'Δp=ρgh=1000×9.8×5.0=49,000 Pa。该值是相对液面处的压强增量；若求总压强，还需加上液面处压强 p₀。' }],
    exercises: [
      { id: 'junior-liquid-pressure-1', prompt: '密度为 800 kg/m³ 的静止液体中，深度为 5.0 m，取 g=9.8 m/s²。液柱压强增量是多少帕？请输入数值。', answer: '39200', explanation: 'Δp=ρgh=800×9.8×5.0=39,200 Pa。' },
      { id: 'junior-liquid-pressure-2', prompt: '密度为 1200 kg/m³ 的静止液体中，深度为 2.0 m，取 g=9.8 m/s²。液柱压强增量是多少帕？请输入数值。', answer: '23520', explanation: 'Δp=ρgh=1200×9.8×2.0=23,520 Pa。' },
      { id: 'junior-liquid-pressure-3', prompt: '密度为 1000 kg/m³ 的静止液体中，深度为 3.0 m，取 g=9.8 m/s²。液柱压强增量是多少帕？请输入数值。', answer: '29400', explanation: 'Δp=ρgh=1000×9.8×3.0=29,400 Pa。' },
    ],
    relatedTopics: ['junior-density', 'junior-archimedes-buoyancy'],
    curriculumTags: ['力学', '压强', '液体压强', '密度', '深度'],
    textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§11.4 Variation of Pressure with Depth in a Fluid', url: 'https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid', note: '核对液柱压强增量 ρgh、相对液面压强与包含表面压强的总压强；作为物理关系参考，不代表中国教材映射。' },
      { label: 'OpenStax《University Physics Volume 1》§14.1 Fluids, Density, and Pressure', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure', note: '交叉核对静止流体中压强随深度变化及同种流体同深度压强相同、与容器形状无关；不代表学科专家审签。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-lever-balance',
    title: '杠杆平衡条件与力臂',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '力学 · 简单机械 · 杠杆',
    formulaLatex: '\\tau_{\\mathrm{L}}=F_1l_1,\\quad \\tau_{\\mathrm{R}}=F_2l_2,\\quad \\tau_{\\mathrm{net}}=F_1l_1-F_2l_2;\\qquad F_1l_1=F_2l_2',
    summary: '对水平、无质量杠杆两侧的竖直向下力，力臂是支点到力的作用线的垂直距离；两侧力矩相等时杠杆转动平衡。',
    variables: [
      { symbol: 'F₁、F₂', name: '分别作用在支点左侧、右侧的竖直向下力', unit: 'N' },
      { symbol: 'l₁、l₂', name: '支点到对应力作用线的垂直距离（力臂）', unit: 'm' },
      { symbol: 'τ左、τ右', name: '左侧逆时针、右侧顺时针力矩的大小', unit: 'N·m' },
      { symbol: 'τ净', name: '以逆时针为正的合力矩 τ左−τ右', unit: 'N·m' },
      { symbol: 'R', name: '理想支点提供的竖直向上支持力', unit: 'N' },
    ],
    conditions: [
      '只研究水平、刚性且质量可忽略的杠杆；支点 O 固定，两外力均竖直向下并分别作用在支点两侧。',
      '力臂 l 是支点到该力作用线的最短垂直距离；由于杠杆水平、力竖直，图示力臂与杠杆平行。一般情形须用 τ=F·l⊥=rFsinθ，不能把斜向力的支点距离直接当作力臂。',
      '规定左侧向下力产生逆时针正力矩，右侧向下力产生顺时针负力矩；本演示净力矩 τ净=F₁l₁−F₂l₂。',
      '杠杆转动平衡要求绕支点的合外力矩为零。理想支点另提供 R=F₁+F₂ 的向上支持力，使竖直合力为零；支点力作用点在支点上，力矩为零。',
      '不模拟杠杆自身质量、摩擦、多个或斜向外力、弹性形变和真实转动动力学。非平衡时画面只提示转动趋势，水平杠杆图不表示实际角位移。',
      '动画力取 0–50 N、力臂取 0.5–2.5 m；这些控件范围只是演示选值，不限制平衡条件。',
    ],
    derivation: [
      '力矩大小为 τ=rFsinθ，也可写成 τ=F·l，其中 l 是支点到力作用线的垂直距离。力臂不是沿力方向量取的距离。',
      '本演示中杠杆水平、力竖直，故每个力都与其对应的位置矢量垂直；左侧向下力使杠杆趋于逆时针转动，右侧向下力使杠杆趋于顺时针转动。',
      '取逆时针为正，绕支点的净力矩为 τ净=F₁l₁−F₂l₂。转动平衡时 τ净=0，因此 F₁l₁=F₂l₂。',
      '在忽略杠杆质量且支点无摩擦的模型中，支点向上支持力 R=F₁+F₂ 可平衡竖直外力；它通过支点，不额外产生绕 O 的力矩。',
    ],
    parameters: [
      { key: 'leftForce', label: '左侧向下力 F₁', min: 0, max: 50, step: 5, initial: 20, unit: 'N' },
      { key: 'leftArm', label: '左侧力臂 l₁', min: 0.5, max: 2.5, step: 0.5, initial: 1.5, unit: 'm' },
      { key: 'rightForce', label: '右侧向下力 F₂', min: 0, max: 50, step: 5, initial: 30, unit: 'N' },
      { key: 'rightArm', label: '右侧力臂 l₂', min: 0.5, max: 2.5, step: 0.5, initial: 1, unit: 'm' },
    ],
    animationType: 'lever-balance-2d',
    difficulty: '基础',
    examples: [{ prompt: '左侧 20 N 的力作用在距支点 1.5 m 处，右侧 30 N 的力作用在距支点 1.0 m 处，杠杆是否转动平衡？', answer: '平衡；两侧力矩均为 30 N·m，净力矩为 0', explanation: '左侧逆时针力矩 τ左=20×1.5=30 N·m，右侧顺时针力矩 τ右=30×1.0=30 N·m。两侧力矩相等，τ净=30−30=0，因此满足转动平衡条件。理想支点向上支持力为 20+30=50 N。' }],
    exercises: [
      { id: 'junior-lever-balance-1', prompt: '左侧 20 N 的力臂为 1.5 m，右侧 30 N 的力臂为 1.0 m。以逆时针为正，净力矩是多少 N·m？请输入数值。', answer: '0', explanation: 'τ净=F₁l₁−F₂l₂=20×1.5−30×1.0=0 N·m，转动平衡。' },
      { id: 'junior-lever-balance-2', prompt: '左侧 15 N 的力臂为 2.0 m，右侧 30 N 的力臂为 0.5 m。以逆时针为正，净力矩是多少 N·m？请输入数值。', answer: '15', explanation: 'τ净=15×2.0−30×0.5=30−15=+15 N·m，正号表示逆时针转动趋势。' },
      { id: 'junior-lever-balance-3', prompt: '左侧 24 N 的力臂为 0.75 m。若右侧力臂为 1.5 m，要使杠杆平衡，右侧向下力应为多少牛？请输入数值。', answer: '12', explanation: '平衡时 F₁l₁=F₂l₂，所以 F₂=24×0.75÷1.5=12 N。' },
    ],
    relatedTopics: [],
    curriculumTags: ['力学', '简单机械', '杠杆', '力臂', '力矩', '转动平衡'],
    textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§9.2 The Second Condition for Equilibrium', url: 'https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium', note: '核对力矩大小 τ=F·l⊥、力臂为支点到作用线的最短垂直距离、合外力矩为零的转动平衡条件及逆时针取正的常见符号约定；无质量水平杠杆等是本条另设的教学模型边界。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-mechanical-work',
    title: '恒力与直线位移同向时的机械功',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '力学 · 功与机械能 · 机械功',
    formulaLatex: 'W=Fs',
    summary: '在恒力方向与直线位移同向的限定模型中，机械功等于力与位移的乘积。',
    variables: [
      { symbol: 'W', name: '从起点累积的机械功', unit: 'J；1 N·m=1 J' },
      { symbol: 'F', name: '与位移同向的恒力', unit: 'N；本演示 0–50 N' },
      { symbol: 's', name: '直线位移', unit: 'm；本演示 0–10 m' },
    ],
    conditions: [
      '仅讨论恒力大小 F≥0 和直线位移大小 s≥0；当二者非零时方向相同，使用 W=Fs。零力不指定方向；F=0 或 s=0 时 W=0 J。',
      '本页动画控件把 F 限定为 0–50 N、s 限定为 0–10 m；这些是示例参数边界，不限制公式在相同物理条件下的其他数值使用。',
      '1 N·m=1 J；这里的 N·m 是该力做功的单位，虽与力矩使用相同量纲，不能把功与力矩、力或长度混淆。',
      '不讨论非平行力、变力、功率与净功；这些情形需要不同的模型或进一步定义。',
      '播放进度只表示物体当前位置和从起点累积的功，不表示力或功随时间保持运动规律；图中箭头长度也不是力的严格比例尺。',
    ],
    derivation: [
      '在恒力与位移同向时，力在位移方向上的有效分量就是 F。',
      '把位移分成许多小段，每段由同一个恒力完成的功累加，得到 W=F(s₁+s₂+…)=Fs。',
      '因此当前位置为 s_current 时，从起点累积的功为 W_current=F s_current；进度只用来定位 s_current。',
    ],
    parameters: [
      { key: 'force', label: '同向恒力 F', min: 0, max: 50, step: 5, initial: 20, unit: 'N' },
      { key: 'displacement', label: '目标位移 s', min: 0, max: 10, step: 1, initial: 5, unit: 'm' },
    ],
    animationType: 'mechanical-work-2d',
    difficulty: '基础',
    examples: [{ prompt: '用 20 N 的恒力沿直线同向推动物体 5 m，机械功是多少？', answer: '100 J', explanation: '力与位移同向，W=Fs=20 N×5 m=100 N·m=100 J。' }],
    exercises: [
      { id: 'junior-mechanical-work-1', prompt: '沿直线同向用 12 N 恒力推动物体 4 m，机械功是多少焦耳？请输入数值。', answer: '48', explanation: 'W=Fs=12×4=48 N·m=48 J。' },
      { id: 'junior-mechanical-work-2', prompt: '某个恒力为 0 N，物体沿直线位移 8 m。该力做功是多少焦耳？请输入数值。', answer: '0', explanation: 'W=Fs=0×8=0 J；零力没有方向，也不会做功。' },
      { id: 'junior-mechanical-work-3', prompt: '用 50 N 的同向恒力推动物体 10 m，机械功是多少焦耳？请输入数值。', answer: '500', explanation: 'W=Fs=50×10=500 N·m=500 J。' },
    ],
    relatedTopics: ['senior-mechanical-energy-conservation'],
    curriculumTags: ['力学', '功', '机械功', '恒力', '直线运动', '单位换算'],
    textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§7.1 Work: The Scientific Definition', url: 'https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition', note: '作为恒力做功定义和方向条件的物理方法参考；本条内容为独立表述，不复制原文。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  {
    id: 'junior-mechanical-power',
    title: '恒力与直线位移同向时的平均机械功率',
    subject: 'physics',
    stage: 'junior',
    grade: '七至九年级（常见编排参考）',
    chapter: '力学 · 功与机械能 · 功率',
    formulaLatex: 'P_{\\mathrm{avg}}=\\frac{W}{\\Delta t}=\\frac{Fs}{\\Delta t}',
    summary: '对同一段直线运动，先计算单个恒力沿位移方向所做的功，再除以该段正时间间隔，得到这个力的区间平均功率。',
    variables: [
      { symbol: 'P_avg', name: '所选这一恒力在该时间区间内的平均功率', unit: 'W；1 W = 1 J/s' },
      { symbol: 'W', name: '该恒力在同一段过程中所做的机械功', unit: 'J；1 N·m = 1 J' },
      { symbol: 'F', name: '该恒力的大小', unit: 'N；本演示 0–50 N' },
      { symbol: 's', name: '该时间区间内沿直线方向的位移大小', unit: 'm；本演示 0–10 m' },
      { symbol: 'Δt', name: '与 F、s 对应的正时间间隔', unit: 's；本演示 1–10 s' },
    ],
    conditions: [
      '仅讨论一个在该过程内保持不变的恒力矢量，以及同一过程中的直线位移；F、s 分别表示力和位移的大小。非零同向实例要求 F>0、s>0，且恒力矢量与位移矢量平行同向（夹角为 0°）。',
      'W=Fs 计算所选这个恒力在该位移上所做的功；Δt>0，且 F、s、Δt 必须对应同一段过程。',
      'P_avg=W/Δt 是所选这一个力在该时间区间内的平均功率；它不自动等于系统净功率，也不自动等于动能变化率。',
      '若控件取 F=0 或 s=0，则模型另按 W=0 J、P_avg=0 W 计算；零力或零位移时相应方向未定义，这些边界情形不属于 F>0、s>0 的非零同向实例。',
      '动画参数范围为 F=0–50 N、s=0–10 m、Δt=1–10 s，默认 20 N、5 m、10 s；这些是演示选值，不限制在相同条件下公式的应用。',
      '播放进度仅表示公式讲解步骤，不代表物理时间或实际运动变化；不讨论变力、非同向力、负功、瞬时功率、P=Fv 或电功率。',
    ],
    derivation: [
      '先确认讨论的是同一段过程：恒力矢量保持不变，位移沿直线方向，时间间隔 Δt 为正。',
      '恒力与位移矢量平行同向时，力在位移方向的分量为 F，因此该力所做的功为 W=Fs。',
      '该力在这段时间内的平均功率定义为它在该时间间隔内所做的功除以时间间隔：P_avg=W/Δt。',
      '代入 W=Fs，得到 P_avg=Fs/Δt；单位检查为 N·m/s=J/s=W。',
    ],
    parameters: [
      { key: 'force', label: '恒力大小 F', min: 0, max: 50, step: 5, initial: 20, unit: 'N' },
      { key: 'displacement', label: '直线位移大小 s', min: 0, max: 10, step: 1, initial: 5, unit: 'm' },
      { key: 'duration', label: '时间间隔 Δt', min: 1, max: 10, step: 1, initial: 10, unit: 's' },
    ],
    animationType: 'mechanical-power-2d',
    difficulty: '基础',
    examples: [{ prompt: '一个恒力大小为 20 N，与物体的直线位移同向；在 10 s 内物体沿该方向移动 5 m。该力做功多少，区间平均功率是多少？', answer: 'W=100 J；P_avg=10 W', explanation: '先算该力所做的功：W=Fs=20×5=100 J。再除以同一过程的时间间隔：P_avg=W/Δt=100/10=10 W；1 W=1 J/s。' }],
    exercises: [
      { id: 'junior-mechanical-power-1', prompt: '一个 12 N 的恒力与 4 m 直线位移同向，整个过程用时 8 s。该力的区间平均功率是多少瓦？请输入数值。', answer: '6', explanation: 'W=Fs=12×4=48 J；P_avg=W/Δt=48/8=6 W。' },
      { id: 'junior-mechanical-power-2', prompt: '一个 20 N 的恒力与 6 m 直线位移同向，整个过程用时 3 s。该力的区间平均功率是多少瓦？请输入数值。', answer: '40', explanation: 'W=Fs=20×6=120 J；P_avg=W/Δt=120/3=40 W。' },
      { id: 'junior-mechanical-power-3', prompt: '一个 50 N 的恒力与 10 m 直线位移同向，整个过程用时 2 s。该力的区间平均功率是多少瓦？请输入数值。', answer: '250', explanation: 'W=Fs=50×10=500 J；P_avg=W/Δt=500/2=250 W。' },
    ],
    relatedTopics: ['junior-mechanical-work'],
    curriculumTags: ['力学', '功', '功率', '平均功率', '恒力', '直线位移'],
    textbookVersions: ['义务教育课程标准（2022年版）；具体课程内容层级、教材版本、年级与单元待核对'],
    sources: [
      curriculumSource,
      { label: 'OpenStax《College Physics 2e》§7.1 Work: The Scientific Definition', url: 'https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition', note: '核对恒力做功取决于力在位移方向的分量；同向时 W=Fs，并核对 N·m 与 J 的单位关系。仅作物理方法参考。' },
      { label: 'OpenStax《College Physics 2e》§7.7 Power', url: 'https://openstax.org/books/college-physics-2e/pages/7-7-power', note: '核对功率是做功的速率及瓦特单位；本条单独定义并计算区间平均功率。' },
      { label: 'OpenStax《University Physics Volume 1》§7.4 Power', url: 'https://openstax.org/books/university-physics-volume-1/pages/7-4-power', note: '核对平均功率为一段时间内所做的功除以该时间间隔，并与瞬时功率区分；本主题不扩展至瞬时功率。' },
    ],
    reviewStatus: 'draft',
    lastReviewed: null,
  },
  juniorNewtonsFirstLawTopic,
  juniorNewtonsSecondLawTopic,
] satisfies Topic[];

export const juniorPhysicsTopics: Topic[] = [...juniorPhysicsRecords, juniorMechanicalEfficiencyTopic, juniorMovablePulleyTopic, juniorSolidPressureTopic, juniorObjectBuoyancyConditionTopic, juniorFloatingEquilibriumTopic, juniorCommunicatingVesselsTopic, juniorElectricPowerEnergyTopic, juniorRefractionTopic, juniorPlaneMirrorImageTopic, juniorConvergingLensRealImageTopic, juniorConvergingLensVirtualImageTopic, juniorDivergingLensVirtualImageTopic, juniorMixedSeriesParallelCircuitTopic, juniorJouleHeatingTopic, juniorSpecificHeatTemperatureChangeTopic, juniorThermalEquilibriumMixingTopic, juniorLatentHeatOfFusionTopic, juniorLinearThermalExpansionTopic]
  .map((topic) => TopicSchema.parse(topic))
  .concat(TopicSchema.parse(juniorHookesLawTopic), TopicSchema.parse(juniorSpringElasticPotentialEnergyTopic), TopicSchema.parse(juniorEchoDistanceTopic), TopicSchema.parse(juniorSoundWaveRelationTopic), TopicSchema.parse(juniorSoundIntensityLevelTopic), TopicSchema.parse(juniorAtmosphericPressureTopic), TopicSchema.parse(juniorFixedPulleyTopic), TopicSchema.parse(juniorPulleySystemTopic), TopicSchema.parse(juniorKineticFrictionTopic), TopicSchema.parse(juniorStaticFrictionTopic), TopicSchema.parse(juniorNewtonsThirdLawTopic), TopicSchema.parse(juniorGravityWeightTopic), TopicSchema.parse(juniorFreeFallTopic), TopicSchema.parse(juniorVerticalUpwardThrowTopic), TopicSchema.parse(juniorVerticalUpwardDescentTopic));
