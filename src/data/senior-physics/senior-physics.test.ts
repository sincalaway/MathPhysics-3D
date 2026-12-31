import { describe, expect, it } from 'vitest';
import { topics } from '../topics';
import { seniorPhysicsTopics } from './topics';

describe('阶段六高中物理首批内容', () => {
  it('录入高中物理首批主题，全部为草稿且保留来源和合法参数', () => {
    expect(seniorPhysicsTopics.map((topic) => topic.id)).toEqual([
      'senior-horizontal-projectile',
      'senior-newton-second-law',
      'senior-mechanical-energy-conservation',
      'senior-momentum-conservation-inelastic-collision',
      'senior-elastic-collision-1d',
      'senior-impulse-momentum-1d',
      'senior-uniform-circular-motion',
      'senior-uniform-electric-field-particle-motion',
      'senior-uniform-electric-potential',
      'senior-coulombs-law-point-charges',
      'senior-point-charge-electric-field',
      'senior-point-charge-electric-potential-energy',
      'senior-two-point-charge-electric-potential-superposition',
      'senior-point-charge-potential-difference',
      'senior-two-point-charge-electric-field-superposition',
      'senior-damped-harmonic-motion',
      'senior-simple-harmonic-motion',
      'senior-simple-harmonic-energy',
      'senior-simple-pendulum',
      'senior-finite-amplitude-pendulum',
      'senior-standing-wave-string',
      'senior-magnetic-wire-force',
      'senior-work-energy-theorem',
      'senior-linear-force-work',
      'senior-piecewise-force-work',
      'senior-rough-incline-work',
      'senior-photoelectric-effect',
      'senior-universal-gravitation-two-point-masses',
      'senior-uniform-magnetic-field-charged-particle',
      'senior-uniform-field-induction',
      'senior-parallel-plate-capacitor-energy',
      'senior-motional-emf',
      'senior-ac-generator',
      'senior-ideal-transformer',
      'senior-ideal-rl-energizing',
      'senior-rc-charging',
      'senior-parallel-plate-field-energy-density',
      'senior-rc-discharging',
      'senior-ideal-rl-discharging',
      'senior-ideal-lc-oscillation',
      'senior-underdamped-series-rlc-oscillation',
      'senior-series-rlc-resonance',
      'senior-critical-overdamped-series-rlc-response',
      'senior-doppler-effect',
      'senior-compton-scattering',
      'senior-young-double-slit-interference',
      'senior-single-slit-diffraction',
      'senior-fresnel-single-slit-diffraction',
      'senior-brewster-angle',
      'senior-malus-law',
      'senior-diffraction-grating',
      'senior-vacuum-plane-wave',
      'senior-transverse-string-traveling-wave',
      'senior-ideal-gas-state-equation',
      'senior-ideal-gas-pressure-rms-speed',
      'senior-maxwell-boltzmann-speed-distribution',
      'senior-ideal-gas-isobaric-first-law',
      'senior-ideal-gas-isochoric-first-law',
      'senior-ideal-gas-isothermal-first-law',
      'senior-ideal-gas-adiabatic-first-law',
    ]);
    for (const topic of seniorPhysicsTopics) {
      expect(topic.subject).toBe('physics');
      expect(topic.stage).toBe('senior');
      expect(topic.reviewStatus).toBe('draft');
      expect(topic.lastReviewed).toBeNull();
      expect(topic.sources.length).toBeGreaterThanOrEqual(3);
      for (const source of topic.sources) expect(source.url).toMatch(/^https:\/\//);
      for (const parameter of topic.parameters) {
        expect(parameter.initial).toBeGreaterThanOrEqual(parameter.min);
        expect(parameter.initial).toBeLessThanOrEqual(parameter.max);
      }
    }
    const brewster = seniorPhysicsTopics.find(({ id }) => id === 'senior-brewster-angle');
    expect(brewster).toMatchObject({ id: 'senior-brewster-angle', animationType: 'senior-brewster-angle-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(brewster?.formulaLatex).toContain(String.raw`\tan\theta_B=\frac{n_2}{n_1}`);
    expect(brewster?.formulaLatex).toContain(String.raw`\theta_i+\theta_t=90^\circ`);
    expect(brewster?.conditions.join(' ')).toContain('非偏振入射光');
    expect(brewster?.conditions.join(' ')).toContain('不是物理容差');
    expect(brewster?.conditions.join(' ')).toContain('不计算 Fresnel 振幅系数');
    expect(brewster?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'refractiveIndexN2', min: 1.1, max: 2, initial: 1.52 }),
      expect.objectContaining({ key: 'incidenceAngleDeg', min: 0, max: 80, step: 0.001, initial: 56.659 }),
    ]));
    expect(brewster?.exercises.map(({ answer }) => answer)).toEqual(['56.7', '33.3', '反射光完全偏振']);
    expect(brewster?.sources.some(({ url }) => url === 'https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization')).toBe(true);
    const isothermal = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-gas-isothermal-first-law');
    expect(isothermal).toMatchObject({ id: 'senior-ideal-gas-isothermal-first-law', animationType: 'senior-ideal-gas-isothermal-first-law-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(isothermal?.formulaLatex).toContain(String.raw`\ln\frac{V_2}{V_1}`);
    expect(isothermal?.formulaLatex).toContain(String.raw`Q=W_{\rm by}`);
    expect(isothermal?.conditions.join(' ')).toContain('理想恒温热源');
    expect(isothermal?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'temperatureK', initial: 300 }),
      expect.objectContaining({ key: 'initialVolumeL', initial: 10 }),
      expect.objectContaining({ key: 'finalVolumeL', initial: 15 }),
    ]));
    expect(isothermal?.sources.some(({ url }) => url?.endsWith('/3-2-work-heat-and-internal-energy'))).toBe(true);
    expect(isothermal?.sources.some(({ url }) => url?.endsWith('/3-3-first-law-of-thermodynamics'))).toBe(true);
    expect(isothermal?.sources.some(({ url }) => url?.endsWith('/3-4-thermodynamic-processes'))).toBe(true);
    const adiabatic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-gas-adiabatic-first-law');
    expect(adiabatic).toMatchObject({ id: 'senior-ideal-gas-adiabatic-first-law', animationType: 'senior-ideal-gas-adiabatic-first-law-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(adiabatic?.formulaLatex).toContain(String.raw`pV^{5/3}`);
    expect(adiabatic?.formulaLatex).toContain(String.raw`W_{\rm by}=-\Delta U`);
    expect(adiabatic?.conditions.join(' ')).toContain('准静态可逆绝热');
    expect(adiabatic?.conditions.join(' ')).toContain('不等于自由膨胀');
    expect(adiabatic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'initialTemperatureK', initial: 600 }),
      expect.objectContaining({ key: 'initialVolumeL', initial: 10 }),
      expect.objectContaining({ key: 'finalVolumeL', initial: 15 }),
    ]));
    expect(adiabatic?.sources.some(({ url }) => url?.endsWith('/3-6-adiabatic-processes-for-an-ideal-gas'))).toBe(true);
    expect(adiabatic?.sources.some(({ url }) => url?.endsWith('/3-3-first-law-of-thermodynamics'))).toBe(true);
    expect(adiabatic?.sources.some(({ url }) => url?.endsWith('/3-5-heat-capacities-of-an-ideal-gas'))).toBe(true);
    const doppler = seniorPhysicsTopics.find(({ id }) => id === 'senior-doppler-effect');
    expect(doppler).toMatchObject({ id: 'senior-doppler-effect', animationType: 'senior-doppler-effect-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(doppler?.formulaLatex).toContain(String.raw`\lambda_+`);
    expect(doppler?.formulaLatex).toContain(String.raw`f_o`);
    expect(doppler?.conditions.join(' ')).toContain('|vₛ|<v');
    expect(doppler?.conditions.join(' ')).toContain('亚声速');
    expect(doppler?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'soundSpeedMPerS', min: 320, max: 360, initial: 343 }),
      expect.objectContaining({ key: 'sourceVelocityMPerS', min: -80, max: 80, initial: 30 }),
      expect.objectContaining({ key: 'observerVelocityMPerS', min: -80, max: 80, initial: -10 }),
    ]));
    expect(doppler?.exercises.map(({ answer }) => answer)).toEqual(['482.173', '478.484']);
    expect(doppler?.sources.some(({ url }) => url?.endsWith('/17-7-the-doppler-effect'))).toBe(true);
    expect(doppler?.sources.some(({ url }) => url?.endsWith('/17-8-shock-waves'))).toBe(true);
    const young = seniorPhysicsTopics.find(({ id }) => id === 'senior-young-double-slit-interference');
    expect(young).toMatchObject({ id: 'senior-young-double-slit-interference', animationType: 'young-double-slit-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(young?.formulaLatex).toContain(String.raw`\Delta l_{\rm exact}`);
    expect(young?.formulaLatex).toContain(String.raw`\beta\simeq\frac{\lambda D}{d}`);
    expect(young?.conditions.join(' ')).toContain('不是有限几何路差的严格等式');
    expect(young?.conditions.join(' ')).toContain('不画也不宣称真实有限缝宽的衍射包络');
    expect(young?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'wavelengthNm', initial: 550 }),
      expect.objectContaining({ key: 'slitSeparationMm', initial: 0.5 }),
      expect.objectContaining({ key: 'screenDistanceM', initial: 1 }),
    ]));
    expect(young?.sources.some(({ url }) => url?.endsWith('/3-1-youngs-double-slit-interference'))).toBe(true);
    expect(young?.sources.some(({ url }) => url?.endsWith('/3-2-mathematics-of-interference'))).toBe(true);
    const singleSlit = seniorPhysicsTopics.find(({ id }) => id === 'senior-single-slit-diffraction');
    expect(singleSlit).toMatchObject({ id: 'senior-single-slit-diffraction', animationType: 'single-slit-diffraction-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(singleSlit?.formulaLatex).toContain(String.raw`\frac{\sin\beta}{\beta}`);
    expect(singleSlit?.conditions.join(' ')).toContain('均匀照明');
    expect(singleSlit?.conditions.join(' ')).toContain('旁瓣极大值');
    expect(singleSlit?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'wavelengthNm', min: 450, max: 650, initial: 550 }),
      expect.objectContaining({ key: 'slitWidthUm', min: 10, max: 50, initial: 20 }),
      expect.objectContaining({ key: 'screenDistanceM', min: 0.5, max: 2, initial: 1 }),
    ]));
    expect(singleSlit?.exercises).toHaveLength(5);
    expect(singleSlit?.sources.some(({ url }) => url?.endsWith('/4-1-single-slit-diffraction'))).toBe(true);
    expect(singleSlit?.sources.some(({ url }) => url?.endsWith('/4-2-intensity-in-single-slit-diffraction'))).toBe(true);
    const fresnel = seniorPhysicsTopics.find((topic) => topic.id === 'senior-fresnel-single-slit-diffraction');
    expect(fresnel).toMatchObject({ id: 'senior-fresnel-single-slit-diffraction', animationType: 'fresnel-single-slit-diffraction-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(fresnel?.formulaLatex).toContain(String.raw`U(x,D)\propto`);
    expect(fresnel?.formulaLatex).toContain(String.raw`I_n(x)=\frac{|U(x,D)|^2}{|U(0,D)|^2}`);
    expect(fresnel?.conditions.join(' ')).toContain('全缝宽 a 定义');
    expect(fresnel?.conditions.join(' ')).toContain('傍轴近似，不是任意近距离的精确 Maxwell 解');
    expect(fresnel?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'wavelengthNm', initial: 550 }),
      expect.objectContaining({ key: 'slitWidthMm', initial: 0.2 }),
      expect.objectContaining({ key: 'screenDistanceM', initial: 0.1 }),
    ]));
    expect(fresnel?.exercises).toHaveLength(3);
    expect(fresnel?.sources.some(({ url }) => url === 'https://dlmf.nist.gov/7.21')).toBe(true);
    expect(fresnel?.sources.some(({ url }) => url?.includes('ModOptNotes2010.pdf'))).toBe(true);
    expect(fresnel?.sources.some(({ url }) => url?.includes('arxiv.org/html/2110.06782v2'))).toBe(true);
    const grating = seniorPhysicsTopics.find(({ id }) => id === 'senior-diffraction-grating');
    expect(grating).toMatchObject({ id: 'senior-diffraction-grating', animationType: 'senior-diffraction-grating-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(grating?.formulaLatex).toContain(String.raw`d=\frac{10^{-3}}{g}`);
    expect(grating?.formulaLatex).toContain(String.raw`d\sin\theta_m=m\lambda`);
    expect(grating?.formulaLatex).toContain(String.raw`\frac{d\theta}{d\lambda}`);
    expect(grating?.conditions.join(' ')).toContain('法向入射');
    expect(grating?.conditions.join(' ')).toContain('掠射边界');
    expect(grating?.conditions.join(' ')).toContain('最高正整数级次为 ceil(d/λ)−1');
    expect(grating?.conditions.join(' ')).toContain('不单独等于仪器的谱线分辨能力');
    expect(grating?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'linesPerMm', min: 100, max: 1000, initial: 500 }),
      expect.objectContaining({ key: 'wavelengthNm', min: 400, max: 700, initial: 550 }),
      expect.objectContaining({ key: 'diffractionOrder', min: 0, max: 5, initial: 2 }),
      expect.objectContaining({ key: 'slitCount', min: 2, max: 32, initial: 8 }),
    ]));
    expect(grating?.exercises.map(({ answer }) => answer)).toEqual(['33.4', '3', '主极大角位置不变，峰变窄']);
    expect(grating?.sources.some(({ url }) => url === 'https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings')).toBe(true);
    expect(grating?.sources.some(({ url }) => url?.includes('UCD%3A_Physics_9B'))).toBe(true);
    expect(grating?.sources.some(({ url }) => url === 'https://www.cis.rit.edu/class/simg401/DiffractionGratingEquation.pdf')).toBe(true);
    const wave = seniorPhysicsTopics.find(({ id }) => id === 'senior-vacuum-plane-wave');
    expect(wave).toMatchObject({ animationType: 'senior-vacuum-plane-wave-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(wave?.conditions.join(' ')).toContain('B_z=sE_y/c');
    expect(wave?.conditions.join(' ')).toContain('s=+1 时固定坐标分量 E_y、B_z 同相，s=−1 时反相');
    expect(wave?.conditions.join(' ')).toContain('数学精确节点 E=B=0 时瞬时 E×B=0、无方向');
    expect(wave?.conditions.join(' ')).toContain('显示分辨率内的近似节点');
    expect(wave?.conditions.join(' ')).toContain('阈值内仍可能有非零场值');
    expect(wave?.conditions.join(' ')).toContain('不模拟天线');
    expect(wave?.sources.find(({ url }) => url?.includes('/16-2-plane-electromagnetic-waves'))?.note).toContain('E₀/B₀=c');
    expect(wave?.sources.some(({ url }) => url?.includes('/16-2-plane-electromagnetic-waves'))).toBe(true);
    const travelingWave = seniorPhysicsTopics.find(({ id }) => id === 'senior-transverse-string-traveling-wave');
    expect(travelingWave).toMatchObject({ animationType: 'senior-transverse-string-traveling-wave-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(travelingWave?.formulaLatex).toContain(String.raw`v_{\rm ph}=s\frac{\omega}{k}`);
    expect(travelingWave?.formulaLatex).toContain(String.raw`v_y\big|_x=\frac{\partial y}{\partial t}=-sA\omega\cos\theta`);
    expect(travelingWave?.conditions.join(' ')).toContain('不是波形相速');
    expect(travelingWave?.conditions.join(' ')).toContain('不是固定端');
    expect(travelingWave?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'amplitudeM', min: 0, max: 0.01, initial: 0.01 }),
      expect.objectContaining({ key: 'wavelengthM', min: 0.8, max: 1.2, initial: 1 }),
      expect.objectContaining({ key: 'linearDensityKgPerM', min: 0.001, max: 0.02, initial: 0.005 }),
    ]));
    expect(travelingWave?.exercises.map(({ answer }) => answer)).toEqual(['1.20', '2.00', '-0.126']);
    expect(travelingWave?.sources.some(({ url }) => url?.endsWith('/16-2-mathematics-of-waves'))).toBe(true);
    expect(travelingWave?.sources.some(({ url }) => url?.endsWith('/16-3-wave-speed-on-a-stretched-string'))).toBe(true);
    const lc = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-lc-oscillation');
    expect(lc?.animationType).toBe('senior-ideal-lc-oscillation-2d');
    expect(lc?.formulaLatex).toContain(String.raw`q(t)=q_0`);
    expect(lc?.formulaLatex).toContain(String.raw`U_C+U_L=U_0`);
    expect(lc?.conditions.join(' ')).toContain('电流参考方向定义为流入该正极板');
    expect(lc?.conditions.join(' ')).toContain('播放速度仅控制演示节奏');
    expect(lc?.conditions.join(' ')).toContain('不包含电阻、阻尼');
    expect(lc?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'inductanceH', min: 0.5, max: 4, initial: 2 }),
      expect.objectContaining({ key: 'capacitanceF', min: 0.001, max: 0.01, initial: 0.005 }),
      expect.objectContaining({ key: 'initialChargeC', min: 0.005, max: 0.04, initial: 0.02 }),
    ]));
    expect(lc?.exercises.map(({ answer }) => answer)).toEqual(['0.62832', '-0.2', '−0.02 C；0.04 J；0 J；0.04 J']);
    expect(lc?.sources.some(({ url }) => url?.endsWith('/14-5-oscillations-in-an-lc-circuit'))).toBe(true);
    expect(lc?.sources.some(({ url }) => url?.endsWith('/23-12-rlc-series-ac-circuits'))).toBe(true);
    expect(lc?.reviewStatus).toBe('draft');
    expect(lc?.lastReviewed).toBeNull();
  });

  it('主题条件显式包含平抛坐标方向、牛顿正负合力与机械能假设', () => {
    const projectile = seniorPhysicsTopics[0];
    const newton = seniorPhysicsTopics[1];
    const energy = seniorPhysicsTopics[2];
    const momentum = seniorPhysicsTopics[3];
    const elastic = seniorPhysicsTopics[4];
    const impulse = seniorPhysicsTopics[5];
    const circular = seniorPhysicsTopics[6];
    const electricField = seniorPhysicsTopics[7];
    const electricPotential = seniorPhysicsTopics[8];
    const pointChargeElectricField = seniorPhysicsTopics[10];
    const superposition = seniorPhysicsTopics[14];
    const damped = seniorPhysicsTopics[15];
    const shm = seniorPhysicsTopics[16];
    const energyTopic = seniorPhysicsTopics[17];
    const pendulum = seniorPhysicsTopics[18];
    const standing = seniorPhysicsTopics[20];
    const magnetic = seniorPhysicsTopics[21];
    expect(projectile.animationType).toBe('projectile-motion-2d');
    expect(projectile.conditions.join(' ')).toContain('竖直向上');
    expect(projectile.conditions.join(' ')).toContain('空气阻力');
    expect(newton.animationType).toBe('newtons-second-law-2d');
    expect(newton.conditions.join(' ')).toContain('Fₙₑₜ<0');
    expect(newton.conditions.join(' ')).toContain('惯性参考系');
    expect(energy.animationType).toBe('mechanical-energy-2d');
    expect(energy.conditions.join(' ')).toContain('忽略空气阻力、摩擦');
    expect(energy.conditions.join(' ')).toContain('Eₚ+Eₖ=mgh₀');
    expect(momentum.animationType).toBe('momentum-conservation-2d');
    expect(momentum.conditions.join(' ')).toContain('系统净外冲量');
    expect(momentum.conditions.join(' ')).toContain('动能减少不代表总能量消失');
    expect(momentum.conditions.join(' ')).toContain('带符号');
    expect(momentum.conditions.join(' ')).toContain('J_net,i=Δp_i');
    expect(momentum.conditions.join(' ')).toContain('其他外力冲量可忽略');
    expect(momentum.conditions.join(' ')).toContain('Δp₁+Δp₂≈0');
    expect(momentum.formulaLatex).toContain('\\Delta p_1+\\Delta p_2');
    expect(momentum.formulaLatex).toContain('\\frac{1}{2}\\mu(u_1-u_2)^2\\ge 0');
    expect(momentum.conditions.join(' ')).toContain('仅当 u₁=u₂ 时为零');
    expect(momentum.conditions.join(' ')).toContain('不表示真实碰撞正在发生');
    expect(momentum.derivation.join(' ')).toContain('ΔK=½[m₁u₁²+m₂u₂²−(m₁u₁+m₂u₂)²/M]');
    expect(momentum.derivation.join(' ')).toContain('定义 μ=m₁m₂/(m₁+m₂)>0');
    expect(momentum.relatedTopics).toContain('senior-impulse-momentum-1d');
    expect(momentum.exercises).toHaveLength(4);
    expect(momentum.exercises.map(({ answer }) => answer)).toEqual(['2', '0', '-4', '0']);
    expect(momentum.exercises.at(-1)?.prompt).toContain('不表示实际发生碰撞');
    expect(momentum.examples[0].answer).toContain('ΔK=15 J');
    expect(momentum.examples[0].explanation).toContain('Δp₁=2(3−6)=−6 kg·m/s');
    expect(momentum.sources.some((source) => source.url?.endsWith('/8-5-inelastic-collisions-in-one-dimension'))).toBe(true);
    expect(momentum.sources.some((source) => source.url?.endsWith('/8-2-impulse'))).toBe(true);
    expect(elastic.animationType).toBe('elastic-collision-1d');
    expect(elastic.conditions.join(' ')).toContain('系统总平动动能守恒');
    expect(elastic.conditions.join(' ')).toContain('动量守恒单独不足以确定碰后速度');
    expect(elastic.conditions.join(' ')).toContain('u₁=u₂');
    expect(elastic.conditions.join(' ')).toContain('不依据位置判断是否接触或追及');
    expect(elastic.conditions.join(' ')).toContain('Δp₁=m₁(v₁′−u₁)');
    expect(elastic.conditions.join(' ')).toContain('浮点误差下近零');
    expect(elastic.conditions.join(' ')).toContain('外力冲量也分别可忽略');
    expect(elastic.relatedTopics).toContain('senior-impulse-momentum-1d');
    expect(elastic.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'velocity1Before', min: -10, max: 10, initial: 5 }),
      expect.objectContaining({ key: 'velocity2Before', min: -10, max: 10, initial: -1 }),
    ]));
    expect(elastic.exercises).toHaveLength(3);
    expect(elastic.exercises.map(({ answer }) => answer)).toEqual(['-2.2', '7', '-3.6']);
    expect(elastic.reviewStatus).toBe('draft');
    expect(elastic.lastReviewed).toBeNull();
    expect(elastic.grade).toContain('课程模块与教材版本待映射');
    expect(elastic.examples[0].answer).toContain('Δp₁=−14.4 kg·m/s');
    expect(elastic.sources.some((source) => source.url?.endsWith('/8-4-elastic-collisions-in-one-dimension'))).toBe(true);
    expect(impulse.id).toBe('senior-impulse-momentum-1d');
    expect(impulse.animationType).toBe('impulse-momentum-1d');
    expect(impulse.formulaLatex).toContain('J=');
    expect(impulse.conditions.join(' ')).toContain('平均合外力');
    expect(impulse.conditions.join(' ')).toContain('零时长区间不定义平均合外力');
    expect(impulse.conditions.join(' ')).toContain('不表示物体静止');
    expect(impulse.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'massKg', min: 0.5, max: 5, initial: 2 }),
      expect.objectContaining({ key: 'velocityBefore', initial: -3 }),
      expect.objectContaining({ key: 'averageNetForce', initial: 10 }),
      expect.objectContaining({ key: 'duration', min: 0, initial: 0.8 }),
    ]));
    expect(impulse.exercises).toHaveLength(4);
    expect(impulse.exercises.map(({ answer }) => answer)).toEqual(['0', '3', '-2', '-1']);
    expect(impulse.sources.some((source) => source.url?.endsWith('/8-2-impulse'))).toBe(true);
    expect(impulse.reviewStatus).toBe('draft');
    expect(impulse.lastReviewed).toBeNull();
    expect(circular.animationType).toBe('uniform-circular-motion-2d');
    expect(circular.conditions.join(' ')).toContain('不是除重力、弹力或摩擦力之外的一种新力');
    expect(circular.conditions.join(' ')).toContain('v=0');
    expect(electricField.animationType).toBe('uniform-electric-field-2d');
    expect(electricField.conditions.join(' ')).toContain('q=0 或 E=0');
    expect(electricField.conditions.join(' ')).toContain('边缘场');
    expect(electricField.conditions.join(' ')).toContain('碰板事件');
    expect(electricField.sources.some((source) => source.url?.includes('/18-4-electric-field-concept-of-a-field-revisited'))).toBe(true);
    expect(electricPotential.animationType).toBe('uniform-electric-potential-2d');
    expect(electricPotential.conditions.join(' ')).toContain('q=0 不意味着电场为零');
    expect(electricPotential.formulaLatex).toContain(String.raw`\quad \Delta V_{AB}`);
    expect(electricPotential.formulaLatex).toContain(String.raw`\quad \Delta U=qV`);
    expect(electricPotential.sources.some((source) => source.url?.endsWith('/19-2-electric-potential-in-a-uniform-electric-field'))).toBe(true);
    expect(pointChargeElectricField.id).toBe('senior-point-charge-electric-field');
    expect(pointChargeElectricField.animationType).toBe('senior-point-charge-electric-field-2d');
    expect(pointChargeElectricField.formulaLatex).toContain('k_e');
    expect(pointChargeElectricField.conditions.join(' ')).toContain('Q=0');
    expect(pointChargeElectricField.conditions.join(' ')).toContain('r=0');
    expect(pointChargeElectricField.exercises).toHaveLength(4);
    expect(pointChargeElectricField.sources.some((source) => source.url?.endsWith('/5-4-electric-field'))).toBe(true);
    expect(pointChargeElectricField.reviewStatus).toBe('draft');
    expect(pointChargeElectricField.lastReviewed).toBeNull();
    expect(superposition.id).toBe('senior-two-point-charge-electric-field-superposition');
    expect(superposition.animationType).toBe('senior-two-point-charge-electric-field-superposition-2d');
    expect(superposition.formulaLatex).toContain(String.raw`\frac{q_1}{r_1^2}-\frac{q_2}{r_2^2}`);
    expect(superposition.conditions.join(' ')).toContain('P 严格位于两者之间');
    expect(superposition.conditions.join(' ')).toContain('E₁ₓ=kₑq₁/r₁²、E₂ₓ=−kₑq₂/r₂²');
    expect(superposition.exercises).toHaveLength(3);
    expect(superposition.sources.some((source) => source.url?.endsWith('/5-4-electric-field'))).toBe(true);
    expect(superposition.reviewStatus).toBe('draft');
    expect(superposition.lastReviewed).toBeNull();
    expect(damped.animationType).toBe('damped-harmonic-motion-2d');
    expect(damped.conditions.join(' ')).toContain('不讨论共振');
    expect(damped.conditions.join(' ')).toContain('A=0');
    expect(damped.variables.find((variable) => variable.symbol === 'ω₀、γ')?.unit).toContain('γ：1/s');
    expect(damped.derivation.join(' ')).toContain('m x¨=−kx−c x˙');
    expect(damped.derivation.join(' ')).not.toContain('m x¨=−kx−cx');
    expect(damped.sources.find((source) => source.url?.endsWith('/16-7-damped-harmonic-motion'))?.note).toContain('未明确推导');
    expect(damped.sources.some((source) => source.url?.endsWith('/16-7-damped-harmonic-motion'))).toBe(true);
    expect(damped.reviewStatus).toBe('draft'); expect(damped.lastReviewed).toBeNull();
    expect(shm.animationType).toBe('simple-harmonic-motion-2d');
    expect(shm.formulaLatex).toContain('x=A\\cos');
    expect(shm.conditions.join(' ')).toContain('无外部驱动力');
    expect(shm.conditions.join(' ')).toContain('竖直重力与支持力平衡');
    expect(shm.conditions.join(' ')).toContain('不表示运动终止');
    expect(shm.summary).not.toContain('同相位');
    expect(shm.conditions.join(' ')).toContain('加速度与位移反相');
    expect(shm.conditions.join(' ')).toContain('相差四分之一周期');
    expect(shm.sources.some((source) => source.url === 'https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion')).toBe(true);
    expect(shm.reviewStatus).toBe('draft'); expect(shm.lastReviewed).toBeNull();
    expect(energyTopic.animationType).toBe('simple-harmonic-energy-2d');
    expect(energyTopic.formulaLatex).toContain('U=\\frac12kx^2');
    expect(energyTopic.conditions.join(' ')).toContain('无摩擦、无阻尼、无外驱动力');
    expect(energyTopic.conditions.join(' ')).toContain('A=0');
    expect(energyTopic.sources.some((source) => source.url?.endsWith('/15-2-energy-in-simple-harmonic-motion'))).toBe(true);
    expect(energyTopic.reviewStatus).toBe('draft'); expect(energyTopic.lastReviewed).toBeNull();
    expect(pendulum.animationType).toBe('simple-pendulum-2d');
    expect(pendulum.formulaLatex).toContain('\\theta');
    expect(pendulum.conditions.join(' ')).toContain('15°');
    expect(pendulum.conditions.join(' ')).toContain('不覆盖大角度');
    expect(pendulum.conditions.join(' ')).toContain('播放到 100% 时界面暂停');
    expect(pendulum.conditions.join(' ')).toContain('零振幅静止');
    expect(pendulum.conditions.join(' ')).toContain('动力学是小角度近似');
    expect(pendulum.variables).toEqual(expect.arrayContaining([
      expect.objectContaining({ symbol: 'θ̇', unit: 'rad/s' }),
      expect.objectContaining({ symbol: 'θ̈', unit: 'rad/s²' }),
    ]));
    expect(pendulum.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'lengthM', min: 0.5, max: 2, initial: 1 }),
      expect.objectContaining({ key: 'amplitudeDeg', min: 0, max: 15, initial: 10 }),
    ]));
    expect(pendulum.exercises[1].prompt).toContain('0.5 m 增至 2 m');
    expect(pendulum.reviewStatus).toBe('draft'); expect(pendulum.lastReviewed).toBeNull();
    expect(standing.animationType).toBe('standing-wave-string-2d');
    expect(standing.formulaLatex).toContain('\lambda_n');
    expect(standing.conditions.join(' ')).toContain('2A');
    expect(standing.conditions.join(' ')).toContain('不讨论受迫共振');
    expect(standing.conditions.join(' ')).toContain('A=0 时弦处于平衡位置且静止');
    expect(standing.conditions.join(' ')).toContain('进度 100% 是一个周期的相位端点');
    expect(standing.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'lengthM', min: 0.5 }),
      expect.objectContaining({ key: 'amplitudeM', min: 0, max: 0.001, step: 0.0001, initial: 0.0005 }),
      expect.objectContaining({ key: 'mode', min: 1, max: 6 }),
    ]));
    expect(2 * 0.001 * 6 * Math.PI / 0.5).toBeLessThan(0.08);
    expect(standing.exercises[2].prompt).toContain('A=0.0005 m');
    expect(standing.exercises[2].answer).toBe('0.0010');
    expect(standing.conditions.join(' ')).toContain('空气柱');
    expect(standing.sources.some((source) => source.url?.endsWith('/16-6-standing-waves-and-resonance'))).toBe(true);
    expect(standing.reviewStatus).toBe('draft'); expect(standing.lastReviewed).toBeNull();
    expect(magnetic.animationType).toBe('magnetic-wire-force-2d');
    expect(magnetic.formulaLatex).toContain('\\vec F=I\\vec\\ell\\times\\vec B');
    expect(magnetic.conditions.join(' ')).toContain('θ=0°或180°');
    expect(magnetic.conditions.join(' ')).toContain('不模拟导线受力运动');
    expect(magnetic.sources.some((source) => source.url?.endsWith('/22-7-magnetic-force-on-a-current-carrying-conductor'))).toBe(true);
    expect(magnetic.reviewStatus).toBe('draft'); expect(magnetic.lastReviewed).toBeNull();

  });

  it('平抛主题覆盖零水平速度边界、分量练习和用户提供的课标材料', () => {
    const projectile = seniorPhysicsTopics[0];
    expect(projectile.parameters).toEqual([
      expect.objectContaining({ key: 'horizontalSpeed', min: 0, max: 20, initial: 10 }),
      expect.objectContaining({ key: 'initialHeight', min: 5, max: 30, initial: 19.6 }),
    ]);
    expect(projectile.conditions.join(' ')).toContain('v₀=0');
    expect(projectile.derivation.join(' ')).toContain('辅助线不是额外轨迹');
    expect(projectile.exercises).toHaveLength(3);
    expect(projectile.exercises.at(-1)).toMatchObject({ answer: '0' });
    expect(projectile.sources.some((source) => source.url?.includes('bksy.ecnu.edu.cn/_upload/article/files'))).toBe(true);
  });
  it('动量主题暴露零与反向共同速度边界而保持草稿状态', () => {
    const momentum = seniorPhysicsTopics[3];
    expect(momentum.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'velocity2Before', min: -10, max: 2, initial: 1 }),
    ]));
    expect(momentum.conditions.join(' ')).toContain('总动量为零或为负时共同速度为零或反向');
    expect(momentum.exercises).toHaveLength(4);
    expect(momentum.exercises[1]).toMatchObject({ answer: '0' });
    expect(momentum.reviewStatus).toBe('draft');
    expect(momentum.lastReviewed).toBeNull();
  });

  it('新增高中物理条目可从应用全局知识库按 ID 查到', () => {
    const globalIds = new Set(topics.map((topic) => topic.id));
    for (const topic of seniorPhysicsTopics) expect(globalIds.has(topic.id)).toBe(true);
  });

  it('分段变力专题只覆盖三段有符号净功与首次停止，保留待审核状态', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-piecewise-force-work');
    expect(topic).toBeDefined();
    expect(topic?.animationType).toBe('piecewise-force-work-2d');
    expect(topic?.formulaLatex).toContain('W_j');
    expect(topic?.conditions.join(' ')).toContain('首次降至 0');
    expect(topic?.conditions.join(' ')).toContain('不模拟停后再启动或反向运动');
    expect(topic?.parameters.map(({ key }) => key)).toEqual(['massKg', 'initialSpeed', 'totalDistanceM', 'force0N', 'force1N', 'force2N', 'force3N']);
    expect(topic?.parameters.slice(3).every(({ min, max }) => min === -8 && max === 8)).toBe(true);
    expect(topic?.examples[0].explanation).toContain('W=−1.5 J');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['9', '-1.5', '4.125']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/7-2-kinetic-energy-and-the-work-energy-theorem'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/7-3-work-energy-theorem'))).toBe(true);
    expect(topic?.grade).toContain('课程模块与教材版本待映射');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });

  it('粗糙斜面专题明确正方向、动摩擦负功、范围和来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-rough-incline-work');
    expect(topic?.animationType).toBe('rough-incline-work-2d');
    expect(topic?.formulaLatex).toContain(String.raw`mg\sin\theta`);
    expect(topic?.formulaLatex).toContain(String.raw`mg\cos\theta`);
    expect(topic?.parameters.map(({ key }) => key)).toEqual(['massKg', 'initialSpeed', 'angleDeg', 'frictionCoefficient', 'totalDistanceM']);
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'massKg', min: 1, max: 10, initial: 2 }), expect.objectContaining({ key: 'initialSpeed', min: 1, max: 8, initial: 3 }),
      expect.objectContaining({ key: 'angleDeg', min: 0, max: 80, initial: 30 }), expect.objectContaining({ key: 'frictionCoefficient', min: 0, max: 1.5, initial: 0.8 }), expect.objectContaining({ key: 'totalDistanceM', min: 1, max: 10, initial: 6 }),
    ]));
    expect(topic?.conditions.join(' ')).toContain('沿斜面向下为正');
    expect(topic?.conditions.join(' ')).toContain('进度只表示请求位移');
    expect(topic?.conditions.join(' ')).toContain('不模拟时间历程、静摩擦平衡或停止后的重新启动/反向运动');
    expect(topic?.examples[0].answer).toContain('W_f=−13.58 J');
    expect(topic?.exercises).toHaveLength(3);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/5-1-friction'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/7-2-kinetic-energy-and-the-work-energy-theorem'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('两点质量万有引力专题', () => {
  it('保留点质量边界、来源和草稿状态', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-universal-gravitation-two-point-masses');
    expect(topic?.animationType).toBe('universal-gravitation-2d'); expect(topic?.formulaLatex).toContain('m_1m_2');
    expect(topic?.conditions.join(' ')).toContain('不模拟时间、轨道、碰撞'); expect(topic?.exercises).toHaveLength(3);
    expect(topic?.reviewStatus).toBe('draft'); expect(topic?.lastReviewed).toBeNull();
    expect(topic?.sources.some(({ url }) => url?.endsWith('/6-5-newtons-universal-law-of-gravitation'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/13-1-newtons-law-of-universal-gravitation'))).toBe(true);
  });
});

describe('滑动导体棒动生电动势专题', () => {
  it('明确符号约定、恒速理想边界、教材来源和练习答案', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-motional-emf');
    expect(topic?.animationType).toBe('senior-motional-emf-2d');
    expect(topic?.formulaLatex).toContain(String.raw`\varepsilon_{\mathrm{CCW}}`);
    expect(topic?.formulaLatex).toContain(String.raw`I^2R`);
    expect(topic?.conditions.join(' ')).toContain('反抗磁通变化而非反抗磁场本身');
    expect(topic?.conditions.join(' ')).toContain('忽略自感/互感');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'fieldMagnitudeT', min: 0, max: 1.5, initial: 0.5 }),
      expect.objectContaining({ key: 'fieldDirection', initial: -1 }),
      expect.objectContaining({ key: 'rodLengthM', min: 0.2, max: 0.8, initial: 0.4 }),
      expect.objectContaining({ key: 'speedMPerS', min: 0, max: 3, initial: 2 }),
      expect.objectContaining({ key: 'resistanceOhm', min: 1, max: 10, initial: 4 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-uniform-field-induction');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['0.4', '顺时针', '0.04']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/13-3-motional-emf'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/23-3-motional-emf'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('旋转线圈交流发电机专题', () => {
  it('定义绕组与滑环端子方向、理想范围、周期参数和教材依据', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ac-generator');
    expect(topic?.animationType).toBe('senior-ac-generator-2d');
    expect(topic?.formulaLatex).toContain(String.raw`\varepsilon_{C^+}`);
    expect(topic?.formulaLatex).toContain(String.raw`NBA\omega\sin\theta`);
    expect(topic?.conditions.join(' ')).toContain('滑环端子 A 到 B');
    expect(topic?.conditions.join(' ')).toContain('ω=0 时线圈保持初始姿态');
    expect(topic?.conditions.join(' ')).toContain('不含换向器整流');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'turns', min: 1, max: 50, initial: 20 }),
      expect.objectContaining({ key: 'fieldMagnitudeT', min: 0, max: 1.5, initial: 0.5 }),
      expect.objectContaining({ key: 'areaM2', min: 0.01, max: 0.1, initial: 0.02 }),
      expect.objectContaining({ key: 'angularVelocityRadPerS', min: 0, max: 20, initial: 10 }),
      expect.objectContaining({ key: 'resistanceOhm', min: 1, max: 20, initial: 5 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-motional-emf');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['2', '0.1571', '-2']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/13-6-electric-generators-and-back-emf'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/23-5-electric-generators'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('理想变压器专题', () => {
  it('明确RMS匝数与反向电流比、平均有功功率、交流边界和教材依据', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-transformer');
    expect(topic?.animationType).toBe('senior-ideal-transformer-2d');
    expect(topic?.formulaLatex).toContain('N_S');
    expect(topic?.formulaLatex).toContain('P}_{\\mathrm{load}');
    expect(topic?.conditions.join(' ')).toContain('正的 RMS 大小');
    expect(topic?.conditions.join(' ')).toContain('平均有功功率');
    expect(topic?.conditions.join(' ')).toContain('稳态直流没有持续变化磁通');
    expect(topic?.conditions.join(' ')).toContain('安全等级');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'primaryTurns', min: 20, max: 200, initial: 200 }),
      expect.objectContaining({ key: 'secondaryTurns', min: 20, max: 200, initial: 25 }),
      expect.objectContaining({ key: 'primaryVoltageRmsV', min: 12, max: 120, initial: 120 }),
      expect.objectContaining({ key: 'loadResistanceOhm', min: 12, max: 120, initial: 12 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-ac-generator');
    expect(topic?.examples[0].answer).toContain('15 V');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['15', '75', '0.15625']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/15-6-transformers'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/23-7-transformers'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('理想串联 RL 通电暂态专题', () => {
  it('记录单电源通电模型、时间常数、渐近储能和教材依据', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-rl-energizing');
    expect(topic?.animationType).toBe('senior-ideal-rl-energizing-2d');
    expect(topic?.formulaLatex).toContain('dI}{dt');
    expect(topic?.formulaLatex).toContain('e^{-t/\\tau}');
    expect(topic?.conditions.join(' ')).toContain('I(0)=0');
    expect(topic?.conditions.join(' ')).toContain('反电动势');
    expect(topic?.conditions.join(' ')).toContain('均不是数学上的精确终值');
    expect(topic?.conditions.join(' ')).toContain('断电衰减');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'resistanceOhm', min: 1, max: 10, initial: 4 }),
      expect.objectContaining({ key: 'inductanceH', min: 0.5, max: 4, initial: 2 }),
      expect.objectContaining({ key: 'sourceVoltageV', min: 2, max: 24, initial: 12 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-rc-charging');
    expect(topic?.examples[0].answer).toContain('1.896 A');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['0.5', '12', '0.63212']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/14-4-rl-circuits'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/23-10-rl-circuits'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('理想串联 RL 断电暂态专题', () => {
  it('明确电源切出后仍闭合的回路、双电压参考、能量耗散和5τ尾项', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-rl-discharging');
    expect(topic?.animationType).toBe('senior-ideal-rl-discharging-2d');
    expect(topic?.formulaLatex).toContain(String.raw`e^{-t/\tau}`);
    expect(topic?.formulaLatex).toContain(String.raw`Q_R=U_0-U_L`);
    expect(topic?.conditions.join(' ')).toContain('R、L 构成闭合回路');
    expect(topic?.conditions.join(' ')).toContain('V_L=L dI/dt=−RI');
    expect(topic?.conditions.join(' ')).toContain('ε_ind=−L dI/dt=+RI');
    expect(topic?.conditions.join(' ')).toContain('不表示电流或储能严格为零');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'resistanceOhm', min: 1, max: 10, initial: 4 }),
      expect.objectContaining({ key: 'inductanceH', min: 0.5, max: 4, initial: 2 }),
      expect.objectContaining({ key: 'initialCurrentA', min: 0.5, max: 5, initial: 3 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-ideal-rl-energizing');
    expect(topic?.examples[0].answer).toContain('1.10364 A');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['0.5', '0.00674', '0.86466']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/14-4-rl-circuits'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/23-10-rl-circuits'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('欠阻尼串联 RLC 自由振荡专题', () => {
  it('锁定满足初值的自由响应、全域欠阻尼参数、能量耗散和教材来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-underdamped-series-rlc-oscillation');
    expect(topic?.animationType).toBe('senior-underdamped-series-rlc-oscillation-2d');
    expect(topic?.formulaLatex).toContain(String.raw`L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{q}{C}=0`);
    expect(topic?.formulaLatex).toContain(String.raw`E_R=U_0-U_C-U_L`);
    expect(topic?.conditions.join(' ')).toContain('q(0)=Q₀>0、i(0)=dq/dt=0');
    expect(topic?.conditions.join(' ')).toContain('全部组合保持欠阻尼');
    expect(topic?.conditions.join(' ')).toContain('最坏阻尼比 ζ=R/2·√(C/L)=0.25<1');
    expect(topic?.conditions.join(' ')).toContain('有限 5Td 时仍有非零储能');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'inductanceH', min: 0.01, max: 0.1, initial: 0.01 }),
      expect.objectContaining({ key: 'capacitanceF', min: 0.00001, max: 0.0001, initial: 0.0001 }),
      expect.objectContaining({ key: 'resistanceOhm', min: 0.1, max: 5, initial: 2 }),
      expect.objectContaining({ key: 'initialChargeC', min: 0.001, max: 0.01, initial: 0.005 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-ideal-lc-oscillation');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['994.987', '0.00631', '0.28281']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/14-6-rlc-series-circuits'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});


describe('受迫串联 RLC 正弦稳态与共振专题', () => {
  it('锁定稳态阻抗、共振峰值、相位符号、功率关系与主要教材来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-series-rlc-resonance');
    expect(topic?.animationType).toBe('senior-series-rlc-resonance-2d');
    expect(topic?.formulaLatex).toContain(String.raw`Z=\sqrt{R^2+(X_L-X_C)^2}`);
    expect(topic?.formulaLatex).toContain(String.raw`\omega_0=\frac{1}{\sqrt{LC}}`);
    expect(topic?.formulaLatex).toContain(String.raw`\overline P=V_{\mathrm{rms}}I_{\mathrm{rms}}\cos\phi`);
    expect(topic?.conditions.join(' ')).toContain('已达到正弦稳态');
    expect(topic?.conditions.join(' ')).toContain('φ>0 为感性');
    expect(topic?.conditions.join(' ')).toContain('低于共振频率时 X꜀>Xₗ');
    expect(topic?.conditions.join(' ')).toContain('只讨论频域正弦稳态');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'inductanceH', min: 0.005, max: 0.05, initial: 0.01 }),
      expect.objectContaining({ key: 'capacitanceF', min: 0.00001, max: 0.0001, initial: 0.0001 }),
      expect.objectContaining({ key: 'resistanceOhm', min: 2, max: 20, initial: 10 }),
      expect.objectContaining({ key: 'sourceVoltageRmsV', min: 6, max: 24, initial: 12 }),
      expect.objectContaining({ key: 'frequencyRatio', min: 0.2, max: 2, initial: 1 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-underdamped-series-rlc-oscillation');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['159.155', '0.666 A；−56.31°', '14.4']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/23-12-rlc-series-ac-circuits'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('理想 RC 电容放电专题', () => {
  it('索引独立的放电模型、公式、能量转化、有效参数和教材来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-rc-discharging');
    expect(topic).toBeDefined();
    expect(topics).toContain(topic);
    expect(topic?.animationType).toBe('senior-rc-discharging-2d');
    expect(topic?.chapter).toBe('直流电路 · 电容器放电');
    expect(topic?.formulaLatex).toContain(String.raw`q(t)=Q_0e^{-t/\tau}`);
    expect(topic?.formulaLatex).toContain(String.raw`I_d=-\frac{dq}{dt}`);
    expect(topic?.formulaLatex).toContain(String.raw`\frac{dU_C}{dt}=-P_R`);
    expect(topic?.formulaLatex).toContain(String.raw`E_R=U_0-U_C`);
    expect(topic?.conditions.join(' ')).toContain('无电源');
    expect(topic?.conditions.join(' ')).toContain('电容正极板经电阻流向负极板的放电电流正方向');
    expect(topic?.conditions.join(' ')).toContain('非零');
    expect(topic?.parameters.map(({ key }) => key)).toEqual(['resistanceOhm', 'capacitanceF', 'initialVoltageV']);
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'resistanceOhm', min: 100, max: 10_000, initial: 1_000 }),
      expect.objectContaining({ key: 'capacitanceF', min: 0.0001, max: 0.01, initial: 0.001 }),
      expect.objectContaining({ key: 'initialVoltageV', min: 1, max: 24, initial: 10 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-rc-charging');
    expect(topic?.examples[0].answer).toContain('43.233 mJ');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['1', '6.767 mJ；43.233 mJ', '0.006738；0.999955']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/10-5-rc-circuits'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.includes('phys.libretexts.org/Courses/University_of_California_Davis'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('临界与过阻尼串联 RLC 自由响应专题', () => {
  it('由自由响应方程和初值推导解析式，限定非振荡范围并记录教材边界', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-critical-overdamped-series-rlc-response');
    expect(topic?.animationType).toBe('senior-critical-overdamped-series-rlc-response-2d');
    expect(topic?.formulaLatex).toContain(String.raw`L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{q}{C}=0`);
    expect(topic?.formulaLatex).toContain(String.raw`q_{\zeta=1}=Q_0(1+\omega_0t)e^{-\omega_0t}`);
    expect(topic?.formulaLatex).toContain(String.raw`q_{\zeta>1}`);
    expect(topic?.formulaLatex).toContain(String.raw`E_R=U_0-U_C-U_L`);
    expect(topic?.conditions.join(' ')).toContain('q(0)=Q₀>0、i(0)=dq/dt=0');
    expect(topic?.conditions.join(' ')).toContain('1≤ζ≤3');
    expect(topic?.conditions.join(' ')).toContain('所有组合保持临界或过阻尼');
    expect(topic?.conditions.join(' ')).toContain('不发生电荷反向振荡');
    expect(topic?.conditions.join(' ')).toContain('t=5τslow p');
    expect(topic?.parameters.map(({ key }) => key)).toEqual(['inductanceH', 'capacitanceF', 'dampingRatio', 'initialChargeC']);
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'inductanceH', min: 0.005, max: 0.05, initial: 0.01 }),
      expect.objectContaining({ key: 'capacitanceF', min: 0.00001, max: 0.0001, initial: 0.0001 }),
      expect.objectContaining({ key: 'dampingRatio', min: 1, max: 3, initial: 2 }),
      expect.objectContaining({ key: 'initialChargeC', min: 0.001, max: 0.01, initial: 0.005 }),
    ]));
    expect(topic?.relatedTopics).toContain('senior-underdamped-series-rlc-oscillation');
    expect(topic?.examples[0].answer).toContain('R=40 Ω');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['1；20 Ω', '−1.839 A', '1.982 mC；−0.531 A']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/14-6-rlc-series-circuits'))).toBe(true);
    expect(topic?.sources.find(({ url }) => url?.endsWith('/14-6-rlc-series-circuits'))?.note).toContain('教材未逐式刊出');
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('康普顿散射专题', () => {
  it('限定初始静止自由电子，覆盖位移、能量、反冲边界及可追溯来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-compton-scattering');
    expect(topic).toBeDefined();
    expect(topics).toContain(topic);
    expect(topic).toMatchObject({ animationType: 'senior-compton-scattering-2d', reviewStatus: 'draft', lastReviewed: null });
    expect(topic?.formulaLatex).toContain(String.raw`\Delta\lambda=\lambda'-\lambda=\lambda_C(1-\cos\theta)`);
    expect(topic?.formulaLatex).toContain(String.raw`\vec p_e=\vec p_\gamma-\vec p_\gamma'`);
    expect(topic?.conditions.join(' ')).toContain('初始静止');
    expect(topic?.conditions.join(' ')).toContain('θ=0°');
    expect(topic?.conditions.join(' ')).toContain('θ=180°');
    expect(topic?.conditions.join(' ')).toContain('不覆盖显著束缚效应');
    expect(topic?.derivation.join(' ')).toContain('Δλ=λ′−λ=λC(1−cosθ)');
    expect(topic?.derivation.join(' ')).not.toContain('1/λ′−1/λ=−(1−cosθ)/λC');
    expect(topic?.parameters).toEqual([
      expect.objectContaining({ key: 'incidentWavelengthPm', min: 60, max: 100, initial: 71 }),
      expect.objectContaining({ key: 'scatteringAngleDeg', min: 0, max: 180, initial: 90 }),
    ]);
    expect(topic?.examples[0].answer).toContain('577.036 eV');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['2.42631 pm；73.42631 pm', '577.036 eV', '4.85262 pm']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/6-3-the-compton-effect'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url === 'https://physics.nist.gov/cgi-bin/cuu/Value?ecomwl')).toBe(true);
    expect(topic?.grade).toContain('课程模块与教材版本待映射');
  });
});


describe('理想气体压强的微观解释与方均根速率专题', () => {
  it('记录动理论压强、速率定义、单位条件与可靠来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-gas-pressure-rms-speed');
    expect(topic?.animationType).toBe('senior-ideal-gas-pressure-rms-speed-2d');
    expect(topic?.formulaLatex).toContain(String.raw`pV=\frac13Nm\langle v^2\rangle`);
    expect(topic?.formulaLatex).toContain(String.raw`v_{\mathrm{rms}}=\sqrt{\langle v^2\rangle}`);
    expect(topic?.conditions.join(' ')).toContain('各向同性');
    expect(topic?.conditions.join(' ')).toContain('不是平均速率或最概然速率');
    expect(topic?.conditions.join(' ')).toContain('M 必须以 kg/mol 代入');
    expect(topic?.conditions.join(' ')).toContain('不代表 Maxwell 速率分布');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'temperatureK', min: 200, max: 600, initial: 300, unit: 'K' }),
      expect.objectContaining({ key: 'molarMassGPerMol', min: 2, max: 44, initial: 28, unit: 'g/mol' }),
      expect.objectContaining({ key: 'volumeL', min: 6, max: 20, initial: 10, unit: 'L' }),
    ]));
    expect(topic?.examples[0].answer).toContain('516.963 m/s');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['483.574', '0.50', '124.717']);
    expect(topic?.relatedTopics).toContain('senior-ideal-gas-state-equation');
    expect(topic?.sources.some(({ url }) => url?.endsWith('/2-2-pressure-temperature-and-rms-speed'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url === 'https://physics.nist.gov/cgi-bin/cuu/Value?k')).toBe(true);
    expect(topic?.sources.some(({ url }) => url === 'https://physics.nist.gov/cgi-bin/cuu/Value?na')).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});

describe('理想气体状态方程与状态变化专题', () => {
  it('记录固定物质的量的两态方程、单位边界和教材来源', () => {
    const topic = seniorPhysicsTopics.find(({ id }) => id === 'senior-ideal-gas-state-equation');
    expect(topic?.animationType).toBe('senior-ideal-gas-state-equation-2d');
    expect(topic?.formulaLatex).toContain('pV=Nk_');
    expect(topic?.formulaLatex).toContain(String.raw`\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}`);
    expect(topic?.conditions.join(' ')).toContain('固定');
    expect(topic?.conditions.join(' ')).toContain('绝对压强');
    expect(topic?.conditions.join(' ')).toContain('开尔文');
    expect(topic?.conditions.join(' ')).toContain('不指定真实热力学过程');
    expect(topic?.parameters).toEqual(expect.arrayContaining([
      expect.objectContaining({ key: 'targetTemperatureK', min: 200, max: 600, initial: 450, unit: 'K' }),
      expect.objectContaining({ key: 'targetVolumeL', min: 6, max: 20, initial: 15, unit: 'L' }),
    ]));
    expect(topic?.examples[0].answer).toContain('124.72 kPa');
    expect(topic?.exercises.map(({ answer }) => answer)).toEqual(['97.002', '140', '1.00']);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/13-3-the-ideal-gas-law'))).toBe(true);
    expect(topic?.sources.some(({ url }) => url?.endsWith('/2-1-molecular-model-of-an-ideal-gas'))).toBe(true);
    expect(topic?.reviewStatus).toBe('draft');
    expect(topic?.lastReviewed).toBeNull();
  });
});
