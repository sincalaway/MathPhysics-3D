import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { juniorPhysicsTopics } from './topics';

describe('阶段五初中物理首批内容', () => {
  it('只录入边界清楚的代表主题，且共 44 个并全部仍是草稿', () => {
    expect(juniorPhysicsTopics).toHaveLength(44);
    expect(juniorPhysicsTopics.map((topic) => topic.id)).toEqual([
      'junior-density',
      'junior-plane-mirror-reflection',
      'junior-ohms-law',
      'junior-series-parallel-circuit',
      'junior-archimedes-buoyancy',
      'junior-liquid-pressure',
      'junior-lever-balance',
      'junior-mechanical-work',
      'junior-mechanical-power',
      'junior-newtons-first-law',
      'junior-newtons-second-law',
      'junior-mechanical-efficiency',
      'junior-movable-pulley',
      'junior-solid-pressure',
      'junior-object-buoyancy-condition',
      'junior-floating-equilibrium',
      'junior-communicating-vessels',
      'junior-electric-power-energy',
      'junior-refraction',
      'junior-plane-mirror-image',
      'junior-converging-lens-real-image',
      'junior-converging-lens-virtual-image',
      'junior-diverging-lens-virtual-image',
      'junior-mixed-series-parallel-circuit',
      'junior-joule-heating',
      'junior-specific-heat-temperature-change',
      'junior-thermal-equilibrium-mixing',
      'junior-latent-heat-of-fusion',
      'junior-linear-thermal-expansion',
      'junior-hookes-law',
      'junior-spring-elastic-potential-energy',
      'junior-echo-distance',
      'junior-sound-wave-speed-frequency-wavelength',
      'junior-sound-intensity-level',
      'junior-atmospheric-pressure',
      'junior-fixed-pulley',
      'junior-pulley-system',
      'junior-kinetic-friction',
      'junior-static-friction',
      'junior-newtons-third-law',
      'junior-gravity-weight',
      'junior-free-fall',
      'junior-vertical-upward-throw',
      'junior-vertical-upward-descent',
    ]);
    for (const topic of juniorPhysicsTopics) {
      expect(topic.subject).toBe('physics');
      expect(topic.stage).toBe('junior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.sources.length).toBeGreaterThanOrEqual(2);
      for (const parameter of topic.parameters) {
        expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
        expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
      }
    }
  });

  it('关键条件与动画类别分别明确了已有物理模型、同向恒力做功和平均功率模型', () => {
    const density = juniorPhysicsTopics[0];
    const reflection = juniorPhysicsTopics[1];
    const ohms = juniorPhysicsTopics[2];
    const circuits = juniorPhysicsTopics[3];
    const buoyancy = juniorPhysicsTopics[4];
    const liquidPressure = juniorPhysicsTopics[5];
    const lever = juniorPhysicsTopics[6];
    const mechanicalWork = juniorPhysicsTopics[7];
    const mechanicalPower = juniorPhysicsTopics[8];
    const newtonsSecondLaw = juniorPhysicsTopics[10];
    const mechanicalEfficiency = juniorPhysicsTopics[11];
    const movablePulley = juniorPhysicsTopics[12];
    const fixedPulley = juniorPhysicsTopics.find((topic) => topic.id === 'junior-fixed-pulley');
    const solidPressure = juniorPhysicsTopics[13];
    const objectBuoyancyCondition = juniorPhysicsTopics[14];
    const floatingEquilibrium = juniorPhysicsTopics[15];
    const communicatingVessels = juniorPhysicsTopics[16];
    const electricPowerEnergy = juniorPhysicsTopics[17];
    const refraction = juniorPhysicsTopics[18];
    const planeMirrorImage = juniorPhysicsTopics[19];
    const convergingLens = juniorPhysicsTopics[20];
    const virtualLens = juniorPhysicsTopics[21];
    expect(newtonsSecondLaw.animationType).toBe('junior-newtons-second-law-2d');
    expect(newtonsSecondLaw.formulaLatex).toContain('F_{\\mathrm{net}}=F_R-F_L');
    expect(newtonsSecondLaw.conditions.join(' ')).toContain('惯性参考系');
    expect(newtonsSecondLaw.conditions.join(' ')).toContain('质量 m 保持不变');
    expect(newtonsSecondLaw.conditions.join(' ')).toContain('物体一定静止');
    expect(newtonsSecondLaw.conditions.join(' ')).toContain('不计算速度、位移');
    expect(newtonsSecondLaw.exercises).toHaveLength(3);
    expect(newtonsSecondLaw.relatedTopics).toEqual(['junior-newtons-first-law', 'junior-newtons-third-law']);
    expect(newtonsSecondLaw.sources.some((source) => source.url?.includes('/5-3-newtons-second-law'))).toBe(true);
    expect(newtonsSecondLaw.sources.some((source) => source.url?.includes('/4-3-newtons-second-law-of-motion-concept-of-a-system'))).toBe(true);
    expect(density.animationType).toBe('density-measure-2d');
    expect(density.conditions.join(' ')).toContain('V=V₁−V₀');
    expect(density.conditions.join(' ')).toContain('1 g/cm³ = 1000 kg/m³');
    expect(reflection.animationType).toBe('reflection-2d');
    expect(reflection.conditions.join(' ')).toContain('法线');
    expect(ohms.animationType).toBe('ohms-law-2d');
    expect(ohms.conditions.join(' ')).toContain('欧姆导体');
    expect(ohms.conditions.join(' ')).toContain('常规电流');
    expect(circuits.animationType).toBe('series-parallel-circuit-2d');
    expect(circuits.conditions.join(' ')).toContain('纯串联或纯并联');
    expect(circuits.conditions.join(' ')).toContain('不包含混联');
    expect(circuits.formulaLatex).toContain('R_1');
    expect(circuits.exercises).toHaveLength(3);
    expect(circuits.relatedTopics).toEqual(['junior-ohms-law']);
    expect(buoyancy.animationType).toBe('archimedes-buoyancy-2d');
    expect(buoyancy.formulaLatex).toContain('V_{\\text{排}}');
    expect(buoyancy.conditions.join(' ')).toContain('不判断上浮/下沉');
    expect(buoyancy.exercises).toHaveLength(3);
    expect(buoyancy.relatedTopics).toEqual(['junior-density', 'junior-liquid-pressure']);
    expect(liquidPressure.animationType).toBe('liquid-pressure-2d');
    expect(liquidPressure.formulaLatex).toContain('\\Delta p=\\rho gh');
    expect(liquidPressure.formulaLatex).toContain('p=p_0+\\rho gh');
    expect(liquidPressure.conditions.join(' ')).toContain('表压');
    expect(liquidPressure.conditions.join(' ')).toContain('同一水平深度');
    expect(liquidPressure.derivation.join(' ')).toContain('Δp=G/A');
    expect(liquidPressure.parameters).toHaveLength(2);
    expect(liquidPressure.exercises).toHaveLength(3);
    expect(liquidPressure.relatedTopics).toEqual(['junior-density', 'junior-archimedes-buoyancy']);
    expect(liquidPressure.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/11-4-variation-of-pressure-with-depth'))).toBe(true);
    expect(lever.animationType).toBe('lever-balance-2d');
    expect(lever.formulaLatex).toContain('F_1l_1=F_2l_2');
    expect(lever.conditions.join(' ')).toContain('竖直向下');
    expect(lever.conditions.join(' ')).toContain('垂直距离');
    expect(lever.conditions.join(' ')).toContain('不模拟');
    expect(lever.parameters).toHaveLength(4);
    expect(lever.exercises).toHaveLength(3);
    expect(lever.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/9-2-the-second-condition-for-equilibrium'))).toBe(true);
    expect(mechanicalWork.animationType).toBe('mechanical-work-2d');
    expect(mechanicalWork.formulaLatex).toBe('W=Fs');
    expect(mechanicalWork.conditions.join(' ')).toContain('当二者非零时方向相同');
    expect(mechanicalWork.conditions.join(' ')).toContain('零力不指定方向');
    expect(mechanicalWork.conditions.join(' ')).toContain('非平行力、变力、功率与净功');
    expect(mechanicalWork.conditions.join(' ')).toContain('进度只表示物体当前位置');
    expect(mechanicalWork.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'force', min: 0, max: 50 }),
      expect.objectContaining({ key: 'displacement', min: 0, max: 10 }),
    ]));
    expect(mechanicalWork.exercises).toHaveLength(3);
    expect(mechanicalWork.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/7-1-work-the-scientific-definition'))).toBe(true);
    expect(mechanicalPower.animationType).toBe('mechanical-power-2d');
    expect(mechanicalPower.formulaLatex).toBe('P_{\\mathrm{avg}}=\\frac{W}{\\Delta t}=\\frac{Fs}{\\Delta t}');
    expect(mechanicalPower.conditions.join(' ')).toContain('平行同向（夹角为 0°）');
    expect(mechanicalPower.conditions.join(' ')).toContain('Δt>0');
    expect(mechanicalPower.conditions.join(' ')).toContain('F=0 或 s=0');
    expect(mechanicalPower.conditions.join(' ')).toContain('不自动等于系统净功率');
    expect(mechanicalPower.conditions.join(' ')).toContain('公式讲解步骤');
    expect(mechanicalPower.conditions.join(' ')).toContain('瞬时功率、P=Fv');
    expect(mechanicalPower.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'force', min: 0, max: 50, initial: 20 }),
      expect.objectContaining({ key: 'displacement', min: 0, max: 10, initial: 5 }),
      expect.objectContaining({ key: 'duration', min: 1, max: 10, initial: 10 }),
    ]));
    expect(mechanicalPower.examples[0]?.answer).toContain('10 W');
    expect(mechanicalPower.exercises).toHaveLength(3);
    expect(mechanicalPower.exercises.map((exercise) => exercise.answer)).toEqual(['6', '40', '250']);
    expect(mechanicalPower.relatedTopics).toEqual(['junior-mechanical-work']);
    expect(mechanicalPower.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/7-1-work-the-scientific-definition'))).toBe(true);
    expect(mechanicalPower.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/7-7-power'))).toBe(true);
    expect(mechanicalPower.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/7-4-power'))).toBe(true);
    expect(mechanicalEfficiency.animationType).toBe('mechanical-efficiency-2d');
    expect(mechanicalEfficiency.formulaLatex).toContain('F=G\\frac{h}{s}+R');
    expect(mechanicalEfficiency.formulaLatex).toContain('\\eta=\\frac{W_{\\mathrm{useful}}}{W_{\\mathrm{in}}}');
    expect(mechanicalEfficiency.conditions.join(' ')).toContain('恒定等效阻力');
    expect(mechanicalEfficiency.conditions.join(' ')).toContain('R=0 给出理想无损 100% 边界');
    expect(mechanicalEfficiency.conditions.join(' ')).toContain('不分解为热');
    expect(mechanicalEfficiency.parameters).toHaveLength(4);
    expect(mechanicalEfficiency.examples[0]?.answer).toContain('70.59%');
    expect(mechanicalEfficiency.exercises.map((exercise) => exercise.answer)).toEqual(['80', '100', '66.67']);
    expect(mechanicalEfficiency.relatedTopics).toEqual(['junior-mechanical-work', 'junior-mechanical-power', 'junior-lever-balance']);
    expect(mechanicalEfficiency.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/9-3-simple-machines'))).toBe(true);
    expect(movablePulley.animationType).toBe('movable-pulley-2d');
    expect(movablePulley.formulaLatex).toContain('F=T=\\frac{G}{2}');
    expect(movablePulley.formulaLatex).toContain('s_{\\mathrm{rope}}=2h');
    expect(movablePulley.formulaLatex).toContain('\\times100\\%=100\\%');
    expect(movablePulley.conditions.join(' ')).toContain('两段近似平行、竖直的绳子支撑');
    expect(movablePulley.conditions.join(' ')).toContain('不表示真实滑轮装置也达到 100%');
    expect(movablePulley.parameters).toHaveLength(2);
    expect(movablePulley.examples[0]?.answer).toContain('s_rope=1.2 m');
    expect(movablePulley.exercises.map((exercise) => exercise.answer)).toEqual(['40', '0.8', '100']);
    expect(movablePulley.relatedTopics).toEqual(['junior-mechanical-work', 'junior-mechanical-efficiency']);
    expect(movablePulley.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/9-3-simple-machines'))).toBe(true);
    expect(movablePulley.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/9-5-simple-machines'))).toBe(true);
    expect(fixedPulley).toBeDefined();
    expect(fixedPulley?.animationType).toBe('fixed-pulley-2d');
    expect(fixedPulley?.formulaLatex).toContain('F=T=G=mg');
    expect(fixedPulley?.formulaLatex).toContain('s_{\\mathrm{rope}}=h');
    expect(fixedPulley?.conditions.join(' ')).toContain('定滑轮只改变施力方向，不减少所需拉力');
    expect(fixedPulley?.conditions.join(' ')).toContain('加速，拉力一般不等于重力');
    expect(fixedPulley?.parameters).toHaveLength(2);
    expect(fixedPulley?.examples[0]?.answer).toContain('24.5 J');
    expect(fixedPulley?.exercises.map((exercise) => exercise.answer)).toEqual(['29.4', '0.4', '19.6']);
    expect(fixedPulley?.relatedTopics).toEqual(['junior-movable-pulley', 'junior-mechanical-work', 'junior-mechanical-efficiency']);
    expect(fixedPulley?.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/9-3-simple-machines'))).toBe(true);
    expect(fixedPulley?.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html'))).toBe(true);
    expect(fixedPulley?.reviewStatus).toBe('draft');
    expect(fixedPulley?.lastReviewed).toBeNull();
    expect(solidPressure.animationType).toBe('solid-pressure-2d');
    expect(solidPressure.formulaLatex).toBe('p=\\frac{F_{\\perp}}{S}');
    expect(solidPressure.conditions.join(' ')).toContain('实际接触的面积');
    expect(solidPressure.conditions.join(' ')).toContain('没有其他竖直外力或竖直加速度');
    expect(solidPressure.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'normalForce', min: 20, max: 100, initial: 60 }),
      expect.objectContaining({ key: 'contactArea', min: 10, max: 100, initial: 20 }),
    ]));
    expect(solidPressure.examples[0]?.answer).toBe('30,000 Pa');
    expect(solidPressure.exercises.map((exercise) => exercise.answer)).toEqual(['20000', '30000', '15000']);
    expect(solidPressure.relatedTopics).toEqual(['junior-liquid-pressure']);
    expect(solidPressure.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/11-3-pressure'))).toBe(true);
    expect(objectBuoyancyCondition.animationType).toBe('object-buoyancy-condition-2d');
    expect(objectBuoyancyCondition.formulaLatex).toBe('F_{\\text{合}}=F_{\\text{浮}}-G');
    expect(objectBuoyancyCondition.conditions.join(' ')).toContain('释放前物体静止');
    expect(objectBuoyancyCondition.conditions.join(' ')).toContain('不模拟速度、阻力、运动过程、漂浮体积或最终平衡位置');
    expect(objectBuoyancyCondition.parameters).toHaveLength(3);
    expect(objectBuoyancyCondition.exercises.map((exercise) => exercise.answer)).toEqual(['上浮趋势', '中性（无初始加速度）', '下沉趋势']);
    expect(objectBuoyancyCondition.relatedTopics).toEqual(['junior-archimedes-buoyancy', 'junior-density']);
    expect(objectBuoyancyCondition.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/11-7-archimedes-principle'))).toBe(true);
    expect(objectBuoyancyCondition.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/14-4-archimedes-principle-and-buoyancy'))).toBe(true);
    expect(floatingEquilibrium.animationType).toBe('floating-equilibrium-2d');
    expect(floatingEquilibrium.formulaLatex).toContain('V_{\\text{排}}');
    expect(floatingEquilibrium.conditions.join(' ')).toContain('不判断平衡稳定性');
    expect(floatingEquilibrium.conditions.join(' ')).toContain('不模拟下沉过程');
    expect(floatingEquilibrium.parameters).toHaveLength(3);
    expect(floatingEquilibrium.examples[0]?.answer).toContain('60%');
    expect(floatingEquilibrium.exercises.map((exercise) => exercise.answer)).toEqual([
      '60%；1.50 L',
      '浮力等于物重，均为11.76 N',
      '不能；7.84 N；11.76 N',
    ]);
    expect(floatingEquilibrium.relatedTopics).toEqual(['junior-object-buoyancy-condition', 'junior-archimedes-buoyancy', 'junior-density']);
    expect(floatingEquilibrium.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/14-4-archimedes-principle-and-buoyancy'))).toBe(true);
    expect(communicatingVessels.animationType).toBe('communicating-vessels-2d');
    expect(communicatingVessels.formulaLatex).toContain('\\Delta p=\\rho gh');
    expect(communicatingVessels.conditions.join(' ')).toContain('相同外部压强');
    expect(communicatingVessels.conditions.join(' ')).toContain('若外压不同');
    expect(communicatingVessels.conditions.join(' ')).toContain('同一水平面处静液压强相等');
    expect(communicatingVessels.derivation.join(' ')).toContain('hA=hB');
    expect(communicatingVessels.parameters).toHaveLength(2);
    expect(communicatingVessels.examples[0]?.answer).toContain('19,600 Pa');
    expect(communicatingVessels.exercises.map((exercise) => exercise.answer)).toEqual(['1.5', '23520', '不能']);
    expect(communicatingVessels.relatedTopics).toEqual(['junior-liquid-pressure', 'junior-density']);
    expect(communicatingVessels.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/11-conceptual-questions'))).toBe(true);
    expect(communicatingVessels.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/equilibrium-tubes/'))).toBe(true);
    expect(communicatingVessels.reviewStatus).toBe('draft');
    expect(communicatingVessels.lastReviewed).toBeNull();
    expect(electricPowerEnergy.animationType).toBe('electric-power-energy-2d');
    expect(electricPowerEnergy.formulaLatex).toContain('P=UI');
    expect(electricPowerEnergy.conditions.join(' ')).toContain('不能套用于任意电器');
    expect(electricPowerEnergy.conditions.join(' ')).toContain('功率恒定');
    expect(electricPowerEnergy.conditions.join(' ')).toContain('温升');
    expect(electricPowerEnergy.conditions.join(' ')).toContain('不把这一结论推广');
    expect(electricPowerEnergy.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'voltage', min: 1, max: 12, initial: 6 }),
      expect.objectContaining({ key: 'resistance', min: 10, max: 60, step: 5, initial: 20 }),
      expect.objectContaining({ key: 'durationMinutes', min: 1, max: 10, initial: 1, unit: 'min' }),
    ]));
    expect(electricPowerEnergy.examples[0]?.answer).toContain('108 J');
    expect(electricPowerEnergy.exercises).toHaveLength(3);
    expect(electricPowerEnergy.exercises.map((exercise) => exercise.answer)).toEqual([
      '0.40 A；4.80 W；576 J；0.160 Wh',
      '7200 J；2.00 Wh；0.00200 kWh',
      '0.30 A；1.80 W；1080 J；0.300 Wh；不能',
    ]);
    expect(electricPowerEnergy.relatedTopics).toEqual(['junior-ohms-law', 'junior-series-parallel-circuit', 'junior-mechanical-power']);
    expect(electricPowerEnergy.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/20-4-electric-power-and-energy'))).toBe(true);
    expect(electricPowerEnergy.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/20-2-ohms-law-resistance-and-simple-circuits'))).toBe(true);
    expect(electricPowerEnergy.sources.some((source) => typeof source.url === 'string'
      && source.url.includes('/9-5-electrical-energy-and-power'))).toBe(true);
    expect(electricPowerEnergy.reviewStatus).toBe('draft');
    expect(electricPowerEnergy.lastReviewed).toBeNull();
    expect(refraction.animationType).toBe('refraction-2d');
    expect(refraction.formulaLatex).toBe('n_1\\sin\\theta_1=n_2\\sin\\theta_2');
    expect(refraction.conditions.join(' ')).toContain('严格大于');
    expect(refraction.conditions.join(' ')).toContain('不伪造折射角');
    expect(refraction.exercises).toHaveLength(3);
    expect(refraction.sources.some((source) => source.url?.includes('/25-3-the-law-of-refraction'))).toBe(true);
    expect(refraction.sources.some((source) => source.url?.includes('/16-2-refraction'))).toBe(true);
    expect(refraction.reviewStatus).toBe('draft');
    expect(refraction.lastReviewed).toBeNull();
    expect(planeMirrorImage.animationType).toBe('plane-mirror-image-2d');
    expect(planeMirrorImage.formulaLatex).toContain('d_{\\mathrm{i}}=d_{\\mathrm{o}}');
    expect(planeMirrorImage.formulaLatex).toContain('h_{\\mathrm{i}}=h_{\\mathrm{o}}');
    expect(planeMirrorImage.conditions.join(' ')).toContain('虚像');
    expect(planeMirrorImage.conditions.join(' ')).toContain('不能投射到屏幕');
    expect(planeMirrorImage.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'objectDistance', initial: 1.5 }),
      expect.objectContaining({ key: 'objectHeight', initial: 1 }),
    ]));
    expect(planeMirrorImage.exercises.map((exercise) => exercise.answer)).toEqual(['2', '1.2', '0.75']);
    expect(planeMirrorImage.relatedTopics).toEqual(['junior-plane-mirror-reflection']);
    expect(planeMirrorImage.sources.some((source) => source.url?.includes('/25-7-image-formation-by-mirrors'))).toBe(true);
    expect(planeMirrorImage.reviewStatus).toBe('draft');
    expect(planeMirrorImage.lastReviewed).toBeNull();
    expect(convergingLens.animationType).toBe('converging-lens-real-image-2d');
    expect(convergingLens.formulaLatex).toContain('d_{\\mathrm{i}}');
    expect(convergingLens.conditions.join(' ')).toContain('dₒ>f');
    expect(convergingLens.conditions.join(' ')).toContain('倒立');
    expect(convergingLens.exercises).toHaveLength(3);
    expect(convergingLens.sources.some((source) => source.url?.includes('/25-6-image-formation-by-lenses'))).toBe(true);
    expect(convergingLens.reviewStatus).toBe('draft');
    expect(convergingLens.lastReviewed).toBeNull();
    expect(virtualLens.animationType).toBe('converging-lens-virtual-image-2d');
    expect(virtualLens.formulaLatex).toContain('m=');
    expect(virtualLens.conditions.join(' ')).toContain('0<dₒ<f');
    expect(virtualLens.conditions.join(' ')).toContain('反向延长线');
    expect(virtualLens.conditions.join(' ')).toContain('不能投射到屏幕');
    expect(virtualLens.exercises.map((exercise) => exercise.answer)).toEqual(['-10', '1.5', '4']);
    expect(virtualLens.sources.some((source) => source.url?.includes('/25-6-image-formation-by-lenses'))).toBe(true);
    expect(virtualLens.reviewStatus).toBe('draft');
    expect(virtualLens.lastReviewed).toBeNull();
    expect(floatingEquilibrium.reviewStatus).toBe('draft');
    expect(floatingEquilibrium.lastReviewed).toBeNull();
  });

  it('凹透镜主题明确负焦距约定、像的性质和来源', () => {
    const divergingLens = juniorPhysicsTopics.find((topic) => topic.id === 'junior-diverging-lens-virtual-image');
    expect(divergingLens).toBeDefined();
    expect(divergingLens?.animationType).toBe('diverging-lens-image-2d');
    expect(divergingLens?.formulaLatex).toContain('d_{\\mathrm{i}}');
    expect(divergingLens?.conditions.join(' ')).toContain('f<0');
    expect(divergingLens?.conditions.join(' ')).toContain('0<m<1');
    expect(divergingLens?.conditions.join(' ')).toContain('不能由这些光线直接投射到屏幕');
    expect(divergingLens?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'focalLength', min: -1, max: -0.5, initial: -1 }),
      expect.objectContaining({ key: 'objectDistance', min: 0.8, max: 4, initial: 2 }),
      expect.objectContaining({ key: 'objectHeight', min: 0.5, max: 2, initial: 1 }),
    ]));
    expect(divergingLens?.examples[0]?.answer).toContain('−0.67 m');
    expect(divergingLens?.exercises.map((exercise) => exercise.answer)).toEqual(['-5', '0.5', '1.5']);
    expect(divergingLens?.sources.some((source) => source.url?.includes('/25-6-image-formation-by-lenses'))).toBe(true);
    expect(divergingLens?.sources.some((source) => source.url?.includes('farside.ph.utexas.edu/teaching/316/lectures/node141.html'))).toBe(true);
    expect(divergingLens?.reviewStatus).toBe('draft');
    expect(divergingLens?.lastReviewed).toBeNull();
  });

  it('线膨胀主题标明小温差近似、代表系数和模型边界', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-linear-thermal-expansion');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('固体的线膨胀与温度变化');
    expect(topic?.formulaLatex).toContain('\\Delta L=\\alpha L_0\\Delta T');
    expect(topic?.animationType).toBe('linear-thermal-expansion-2d');
    expect(topic?.conditions.join(' ')).toContain('小温差线性近似');
    expect(topic?.conditions.join(' ')).toContain('视觉夸大');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'alphaMicroPerC', initial: 25, choices: expect.arrayContaining([
        expect.objectContaining({ value: 12 }),
        expect.objectContaining({ value: 17 }),
        expect.objectContaining({ value: 25 }),
      ]) }),
      expect.objectContaining({ key: 'temperatureChangeC', min: -50, max: 50, initial: 40 }),
    ]));
    expect(topic?.examples[0]?.answer).toContain('2.000 mm');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['2.55', '-0.48', '0']);
    expect(topic?.sources.some((source) => source.url?.includes('/1-3-thermal-expansion'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('全部初中物理主题都可从全局知识库按 ID 查到', () => {
    const globalIds = new Set(topics.map((topic) => topic.id));
    for (const topic of juniorPhysicsTopics) expect(globalIds.has(topic.id)).toBe(true);
  });

  it('胡克定律主题限定小形变线性弹性区域并明确恢复力方向与来源', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-hookes-law');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('弹簧弹力与伸长量：胡克定律');
    expect(topic?.formulaLatex).toContain('F_s=-kx');
    expect(topic?.animationType).toBe('hookes-law-2d');
    expect(topic?.conditions.join(' ')).toContain('小形变线性弹性区域');
    expect(topic?.conditions.join(' ')).toContain('恢复力方向与位移相反');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'springConstantNPerM', min: 10, max: 100, step: 10, initial: 40, unit: 'N/m' }),
      expect.objectContaining({ key: 'displacementM', min: -0.1, max: 0.1, step: 0.01, initial: 0.05, unit: 'm' }),
    ]));
    expect(topic?.examples[0]?.answer).toContain('−2.0 N');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['-1.2', '2', '-0.05']);
    expect(topic?.sources.some((source) => source.url?.includes('/5-3-elasticity-stress-and-strain'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/5-5-simple-harmonic-motion'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('弹性势能主题限定线性弹性、势能零点和两种功的符号并保留草稿状态', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-spring-elastic-potential-energy');
    const hookesLaw = juniorPhysicsTopics.find((entry) => entry.id === 'junior-hookes-law');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('弹簧的弹性势能与形变量');
    expect(topic?.formulaLatex).toContain('U_s=');
    expect(topic?.formulaLatex).toContain('W_s');
    expect(topic?.animationType).toBe('spring-elastic-potential-energy-2d');
    expect(topic?.conditions.join(' ')).toContain('线性弹性区域');
    expect(topic?.conditions.join(' ')).toContain('势能零点');
    expect(topic?.conditions.join(' ')).toContain('外力功');
    expect(topic?.conditions.join(' ')).toContain('一般运动');
    expect(topic?.relatedTopics).toEqual(['junior-hookes-law']);
    expect(hookesLaw?.relatedTopics).toContain('junior-spring-elastic-potential-energy');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'springConstantNPerM', min: 10, max: 100, step: 10, initial: 40, unit: 'N/m' }),
      expect.objectContaining({ key: 'displacementM', min: -0.1, max: 0.1, step: 0.01, initial: 0.05, unit: 'm' }),
    ]));
    expect(topic?.examples[0]?.answer).toContain('Wₛ=−0.050 J');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['0.05', '0.04', '0.05']);
    expect(topic?.sources.some((source) => source.url?.includes('/7-4-conservative-forces-and-potential-energy'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/8-1-potential-energy-of-a-system'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('回声测距主题将往返时间、声速条件和单程距离定义清楚', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-echo-distance');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('回声测距：声音往返时间与距离');
    expect(topic?.animationType).toBe('echo-distance-2d');
    expect(topic?.formulaLatex).toContain('\\frac{vt_e}{2}');
    expect(topic?.conditions.join(' ')).toContain('包含去程和回程');
    expect(topic?.conditions.join(' ')).toContain('343 m/s');
    expect(topic?.conditions.join(' ')).toContain('不是普适常数');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'speedOfSoundMPerS', min: 331, max: 343, initial: 343, unit: 'm/s' }),
      expect.objectContaining({ key: 'echoTimeS', min: 0.1, max: 0.6, initial: 0.4, unit: 's' }),
    ]));
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['85.75', '0.30', '343']);
    expect(topic?.sources.some((source) => source.url?.includes('/14-1-speed-of-sound-frequency-and-wavelength'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/17-2-speed-of-sound-frequency-and-wavelength'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('声波关系主题限定介质和源频率假设，核对波长计算与草稿状态', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-sound-wave-speed-frequency-wavelength');
    const echoDistance = juniorPhysicsTopics.find((entry) => entry.id === 'junior-echo-distance');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('声音的波速、频率与波长');
    expect(topic?.animationType).toBe('sound-wave-relation-2d');
    expect(topic?.formulaLatex).toContain('v=f\\lambda');
    expect(topic?.conditions.join(' ')).toContain('f 表示声源频率');
    expect(topic?.conditions.join(' ')).toContain('343 m/s');
    expect(topic?.conditions.join(' ')).toContain('1480 m/s');
    expect(topic?.conditions.join(' ')).toContain('不模拟界面反射与透射');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'soundSpeedMPerS', initial: 343, choices: expect.arrayContaining([
        expect.objectContaining({ value: 343, label: '空气' }),
        expect.objectContaining({ value: 1480, label: '淡水' }),
      ]) }),
      expect.objectContaining({ key: 'frequencyHz', min: 200, max: 1000, step: 100, initial: 500, unit: 'Hz' }),
    ]));
    expect(topic?.examples[0]?.answer).toContain('2.96 m');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['1.715', '700', '1.480']);
    expect(topic?.relatedTopics).toEqual(['junior-echo-distance', 'junior-sound-intensity-level']);
    expect(echoDistance?.relatedTopics).toContain(topic?.id);
    expect(topic?.sources.some((source) => source.url?.includes('/17-2-speed-of-sound-frequency-and-wavelength'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/16-9-waves'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.includes('/14-1-speed-of-sound-frequency-and-wavelength'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('比热容主题明确无相变的升温模型、能量定义和近似物性来源', () => {
    const specificHeat = juniorPhysicsTopics.find((topic) => topic.id === 'junior-specific-heat-temperature-change');
    expect(specificHeat).toBeDefined();
    expect(specificHeat?.title).toBe('比热容与温度变化');
    expect(specificHeat?.formulaLatex).toBe('Q=mc\\Delta T');
    expect(specificHeat?.conditions.join(' ')).toContain('固定物态');
    expect(specificHeat?.conditions.join(' ')).toContain('不是物体储存的“热量”');
    expect(specificHeat?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'materialSpecificHeat', initial: 4184 }),
      expect.objectContaining({ key: 'massKg', initial: 0.5 }),
      expect.objectContaining({ key: 'temperatureChangeC', initial: 50 }),
    ]));
    expect(specificHeat?.examples[0]?.answer).toContain('104,600 J');
    expect(specificHeat?.exercises.map((exercise) => exercise.answer)).toEqual(['16736', '19250', '33472']);
    expect(specificHeat?.relatedTopics).toEqual(['junior-joule-heating']);
    expect(specificHeat?.sources.some((source) => source.url?.includes('usgs.gov/water-science-school/science/specific-heat-capacity-and-water'))).toBe(true);
    expect(specificHeat?.sources.some((source) => source.url?.includes('courses.lumenlearning.com/suny-physics/chapter/14-2-temperature-change-and-heat-capacity'))).toBe(true);
    expect(specificHeat?.reviewStatus).toBe('draft');
    expect(specificHeat?.lastReviewed).toBeNull();
  });

  it('声强与分贝主题限定理想自由场点声源，核验平方反比和草稿状态', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-sound-intensity-level');
    const soundWave = juniorPhysicsTopics.find((entry) => entry.id === 'junior-sound-wave-speed-frequency-wavelength');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('声音强度与分贝：距离平方反比');
    expect(topic?.animationType).toBe('sound-intensity-level-2d');
    expect(topic?.formulaLatex).toContain('\\frac{P}{A}');
    expect(topic?.formulaLatex).toContain('\\log_{10}');
    expect(topic?.conditions.join(' ')).toContain('各向同性理想点声源在自由场');
    expect(topic?.conditions.join(' ')).toContain('I₀=1.0×10⁻¹² W/m²');
    expect(topic?.conditions.join(' ')).toContain('不等同于声压级');
    expect(topic?.conditions.join(' ')).toContain('忽略墙面反射、混响');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'referenceLevelDb', min: 40, max: 80, step: 5, initial: 60, unit: 'dB' }),
      expect.objectContaining({ key: 'distanceM', min: 0.5, max: 8, step: 0.5, initial: 1, unit: 'm' }),
    ]));
    expect(topic?.examples[0]?.answer).toContain('2.50×10⁻⁷ W/m²');
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['53.98', '3.01', '40']);
    expect(topic?.relatedTopics).toEqual(['junior-echo-distance', 'junior-sound-wave-speed-frequency-wavelength']);
    expect(soundWave?.relatedTopics).toContain(topic?.id);
    expect(topic?.sources.some((source) => source.url?.includes('/17-3-sound-intensity-and-sound-level'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.endsWith('/17-section-summary'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.endsWith('/17-problems-exercises'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('竖直上抛主题只覆盖上升到最高点，并明确最高点加速度仍向下', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-vertical-upward-throw');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('竖直上抛：速度变化与最大高度');
    expect(topic?.formulaLatex).toContain('a=-g');
    expect(topic?.formulaLatex).toContain('h_{\\max}=\\frac{v_0^2}{2g}');
    expect(topic?.animationType).toBe('vertical-upward-throw-2d');
    expect(topic?.conditions.join(' ')).toContain('最高点 v=0');
    expect(topic?.conditions.join(' ')).toContain('加速度仍为 −g');
    expect(topic?.conditions.join(' ')).toContain('仅讨论从抛出到最高点的上升阶段');
    expect(topic?.conditions.join(' ')).toContain('不模拟最高点后的下降');
    expect(topic?.relatedTopics).toEqual(['junior-free-fall', 'junior-gravity-weight', 'junior-vertical-upward-descent']);
    expect(topic?.parameters).toHaveLength(2);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['20', '1.5', '29.39']);
    expect(topic?.sources.some((source) => source.url?.includes('/2-5-motion-equations-for-constant-acceleration-in-one-dimension'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.endsWith('/2-7-falling-objects'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('竖直上抛下降主题限定最高点至抛出高度，保留有符号速度并维持草稿状态', () => {
    const topic = juniorPhysicsTopics.find((entry) => entry.id === 'junior-vertical-upward-descent');
    const ascent = juniorPhysicsTopics.find((entry) => entry.id === 'junior-vertical-upward-throw');
    expect(topic).toBeDefined();
    expect(topic?.title).toBe('竖直上抛：最高点返回抛出高度');
    expect(topic?.formulaLatex).toContain('h_{\\max}-\\frac{1}{2}g\\tau^2');
    expect(topic?.formulaLatex).toContain('v=-g\\tau');
    expect(topic?.animationType).toBe('vertical-upward-descent-2d');
    expect(topic?.conditions.join(' ')).toContain('0≤τ≤v₀/g');
    expect(topic?.conditions.join(' ')).toContain('返回抛出高度边界 τ=v₀/g 时 h=0、v=−v₀');
    expect(topic?.conditions.join(' ')).toContain('不模拟低于抛出高度的运动、地面、碰撞或反弹');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'initialSpeed', min: 4, max: 30, initial: 20, unit: 'm/s' }),
      expect.objectContaining({ key: 'gravity', min: 9, max: 10.6, initial: 9.8, unit: 'm/s²' }),
    ]));
    expect(topic?.examples).toHaveLength(1);
    expect(topic?.exercises.map((exercise) => exercise.answer)).toEqual(['2', '-10', '4']);
    expect(topic?.relatedTopics).toEqual(['junior-vertical-upward-throw', 'junior-free-fall']);
    expect(ascent?.relatedTopics).toContain(topic?.id);
    expect(topic?.sources.some((source) => source.url?.includes('/2-5-motion-equations-for-constant-acceleration-in-one-dimension'))).toBe(true);
    expect(topic?.sources.some((source) => source.url?.endsWith('/2-7-falling-objects'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});
