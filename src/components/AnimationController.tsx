import { Suspense, useEffect, useMemo, useState } from 'react';
import { Gauge, Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { animationRegistry } from '../animations/registry';
import type { Quality } from '../animations/types';
import type { Topic } from '../types/topic';
import { linearForceWorkState, workEnergyTheoremState } from '../lib/physics';
import { piecewiseForceWorkState } from '../lib/physics.piecewise-force';
import { roughInclineWorkState } from '../lib/physics.rough-incline';
import { seniorIdealLcOscillationState } from '../lib/seniorIdealLcOscillation';
import { seniorUnderdampedSeriesRlcState } from '../lib/seniorUnderdampedSeriesRlc';
import { seniorCriticalOverdampedSeriesRlcState } from '../lib/seniorCriticalOverdampedSeriesRlc';
import { getJuniorLinearInequalityStep } from '../lib/juniorLinearInequality';
import { getJuniorLinearSystemEliminationStep } from '../lib/juniorLinearSystemElimination';
import { getSameDenominatorFractionAddition } from '../data/primary-math/fraction-addition-same-denominator.model';
import { getSameDenominatorFractionSubtraction } from '../data/primary-math/fraction-subtraction-same-denominator.model';
import { getDifferentDenominatorFractionAddition } from '../data/primary-math/fraction-addition-different-denominators.model';
import { getDifferentDenominatorFractionSubtraction } from '../data/primary-math/fraction-subtraction-different-denominators.model';
import { getDifferentDenominatorFractionComparison } from '../data/primary-math/fraction-comparison-different-denominators.model';

const qualityLabels: Record<Quality, string> = { low: '低', medium: '中', high: '高' };
const explanationAnimationTypes = new Set<string>([
  'mechanical-power-2d', 'mechanical-efficiency-2d', 'object-buoyancy-condition-2d',
  'electric-power-energy-2d', 'sound-wave-relation-2d', 'senior-doppler-effect-2d', 'sound-intensity-level-2d',
  'atmospheric-pressure-2d', 'fixed-pulley-2d', 'pulley-system-2d', 'kinetic-friction-2d',
  'newtons-third-law-2d',
  'fraction-addition-same-denominator-2d',
  'fraction-addition-different-denominators-2d',
  'fraction-subtraction-same-denominator-2d',
  'fraction-subtraction-different-denominators-2d',
  'fraction-comparison-different-denominators-2d',
  'primary-number-composition-2d',
  'junior-linear-inequality',
  'probability-from-relative-frequency-2d',
  'junior-linear-system-elimination', 'junior-inverse-proportional-function',
  'junior-similar-triangle-proportions',
  'junior-acute-angle-trigonometry',
  'junior-circle-tangent-radius-perpendicular',
  'universal-gravitation-2d',
  'senior-ideal-gas-state-equation-2d',
  'senior-ideal-gas-pressure-rms-speed-2d',
  'senior-maxwell-boltzmann-speed-distribution-2d',
  'uniform-electric-potential-2d',
  'newtons-first-law-2d',
  'junior-newtons-second-law-2d',
  'free-fall-2d',
  'hyperbola-focus-directrix-2d',
  'parabola-latus-rectum-2d',
  'parabola-tangent-2d',
  'parabola-normal-2d',
  'parabola-normals-from-point-2d',
  'ratio-allocation-2d',
  'three-part-ratio-allocation-2d',
  'primary-length-unit-conversion-2d',
  'trapezoid-area-2d',
  'decimal-integer-division-2d',
  'regular-triangular-prism-3d',
  'regular-tetrahedron-3d',
  'square-pyramid-volume-surface-area-3d',
  'senior-square-pyramid-circumsphere-2d',
  'senior-square-pyramid-insphere-2d',
  'square-pyramid-parallel-section-3d',
  'senior-square-pyramid-slicing-integral-2d',
  'magnetic-wire-force-2d', 'photoelectric-effect-2d',
]);

function numberText(value: number, step = 1): string {
  const precision = step < 1 ? Math.min(6, (String(step).split('.')[1] ?? '').length) : 0;
  const formatted = value.toFixed(precision);
  return precision === 0 ? formatted : formatted.replace(/\.?0+$/, '');
}

function handleAnimationViewportKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const stage = event.target;
  if (!(stage instanceof HTMLElement) || !stage.matches('.senior-animation-stage, .senior-physics-stage, .senior-ideal-lc-stage, .senior-underdamped-rlc-stage, .senior-critical-overdamped-rlc-stage, .senior-doppler-stage, .young-double-slit-stage, .junior-linear-inequality-stage, .junior-similar-triangle-proportions-stage, .junior-acute-angle-trigonometry-stage, .junior-congruent-triangle-correspondence-stage, .junior-inscribed-central-angle-stage, .junior-perpendicular-chord-bisector-stage, .junior-circle-tangent-radius-perpendicular-stage')) return;

  const maxScrollLeft = stage.scrollWidth - stage.clientWidth;
  if (maxScrollLeft <= 0) return;
  const direction = event.key === 'ArrowRight' ? 1 : -1;
  const nextScrollLeft = Math.max(0, Math.min(maxScrollLeft, stage.scrollLeft + direction * 80));
  if (nextScrollLeft === stage.scrollLeft) return;

  event.preventDefault();
  stage.scrollLeft = nextScrollLeft;
}

export function AnimationController({ topic }: { topic: Topic }) {
  const initialParams = useMemo(() => Object.fromEntries(topic.parameters.map((parameter) => [parameter.key, parameter.initial])), [topic]);
  const [params, setParams] = useState<Record<string, number>>(initialParams);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState<Quality>('medium');
  const Animation = animationRegistry[topic.animationType];
  const isExplanationAnimation = explanationAnimationTypes.has(topic.animationType);
  const isStaticCapacitor = topic.animationType === 'senior-parallel-plate-capacitor-energy-2d';
  const isRcCharging = topic.animationType === 'senior-rc-charging-2d';
  const isRcDischarging = topic.animationType === 'senior-rc-discharging-2d';
  const isRlEnergizing = topic.animationType === 'senior-ideal-rl-energizing-2d';
  const isRlDischarging = topic.animationType === 'senior-ideal-rl-discharging-2d';
  const isIdealLcOscillation = topic.animationType === 'senior-ideal-lc-oscillation-2d';
  const isRlcOscillation = topic.animationType === 'senior-underdamped-series-rlc-oscillation-2d';
  const isCriticalOverdampedRlc = topic.animationType === 'senior-critical-overdamped-series-rlc-response-2d';
  const isFractionAdditionSameDenominator = topic.animationType === 'fraction-addition-same-denominator-2d';
  const fractionAdditionModel = isFractionAdditionSameDenominator
    ? getSameDenominatorFractionAddition(params.a ?? Number.NaN, params.b ?? Number.NaN, params.n ?? Number.NaN)
    : null;
  const fractionAdditionInvalid = isFractionAdditionSameDenominator && fractionAdditionModel === null;
  const isFractionAdditionDifferentDenominators = topic.animationType === 'fraction-addition-different-denominators-2d';
  const fractionAdditionDifferentDenominatorsModel = isFractionAdditionDifferentDenominators
    ? getDifferentDenominatorFractionAddition(params.numeratorA ?? Number.NaN, params.denominatorA ?? Number.NaN, params.numeratorB ?? Number.NaN, params.denominatorB ?? Number.NaN)
    : null;
  const fractionAdditionDifferentDenominatorsInvalid = isFractionAdditionDifferentDenominators && fractionAdditionDifferentDenominatorsModel === null;
  const isFractionSubtractionSameDenominator = topic.animationType === 'fraction-subtraction-same-denominator-2d';
  const fractionSubtractionModel = isFractionSubtractionSameDenominator
    ? getSameDenominatorFractionSubtraction(params.a ?? Number.NaN, params.b ?? Number.NaN, params.n ?? Number.NaN)
    : null;
  const fractionSubtractionInvalid = isFractionSubtractionSameDenominator && fractionSubtractionModel === null;
  const isFractionSubtractionDifferentDenominators = topic.animationType === 'fraction-subtraction-different-denominators-2d';
  const fractionSubtractionDifferentDenominatorsModel = isFractionSubtractionDifferentDenominators
    ? getDifferentDenominatorFractionSubtraction(params.numeratorA ?? Number.NaN, params.denominatorA ?? Number.NaN, params.numeratorB ?? Number.NaN, params.denominatorB ?? Number.NaN)
    : null;
  const fractionSubtractionDifferentDenominatorsInvalid = isFractionSubtractionDifferentDenominators && fractionSubtractionDifferentDenominatorsModel === null;
  const isFractionComparisonDifferentDenominators = topic.animationType === 'fraction-comparison-different-denominators-2d';
  const fractionComparisonDifferentDenominatorsModel = isFractionComparisonDifferentDenominators
    ? getDifferentDenominatorFractionComparison(params.numeratorA ?? Number.NaN, params.denominatorA ?? Number.NaN, params.numeratorB ?? Number.NaN, params.denominatorB ?? Number.NaN)
    : null;
  const fractionComparisonDifferentDenominatorsInvalid = isFractionComparisonDifferentDenominators && fractionComparisonDifferentDenominatorsModel === null;
  const fractionOperationInvalid = fractionComparisonDifferentDenominatorsInvalid || fractionAdditionInvalid || fractionAdditionDifferentDenominatorsInvalid || fractionSubtractionInvalid || fractionSubtractionDifferentDenominatorsInvalid;
  const fractionInvalidMessage = fractionComparisonDifferentDenominatorsInvalid
    ? '参数不合法：需要两个分母各在 2 到 10 之间且不同，两个分子为正整数并小于对应分母；请调整参数后再显示比较结果。'
    : fractionAdditionInvalid
    ? '参数不合法：需要 n 在 2 到 12 之间，a、b 为非负整数，且 a+b≤n。请调整参数后再显示结果。'
    : fractionAdditionDifferentDenominatorsInvalid
      ? '参数不合法：需要两个分母各在 2 到 10 之间且不同、分子为非负整数并小于对应分母，且和不超过 1。请调整参数后再显示结果。'
      : fractionSubtractionDifferentDenominatorsInvalid
        ? '参数不合法：需要两个分母各在 2 到 10 之间且不同、分子为非负整数并小于对应分母，且第一分数不小于第二分数。请调整参数后再显示结果。'
        : '参数不合法：需要 n 在 2 到 12 之间，a、b 为非负整数，且 0≤a≤b≤n。请调整参数后再显示结果。';
  const isDopplerEffect = topic.animationType === 'senior-doppler-effect-2d';
  const isSeniorSquarePyramidSlicingIntegral = topic.animationType === 'senior-square-pyramid-slicing-integral-2d';
  const squarePyramidSlicingStep = isSeniorSquarePyramidSlicingIntegral
    ? progress < 0.18 ? { index: 0, title: '把锥体分解成与底面平行的薄片' } : progress < 0.68 ? { index: 1, title: '累积截面积到当前高度' } : { index: 2, title: '代入截面积并计算定积分' }
    : null;
  const isJuniorLinearInequality = topic.animationType === 'junior-linear-inequality';
  const isRelativeFrequencyEstimate = topic.animationType === 'probability-from-relative-frequency-2d';
  const relativeFrequencyStep = isRelativeFrequencyEstimate ? Math.min(4, Math.floor(progress * 4) + 1) : null;
  const juniorLinearInequalityStep = isJuniorLinearInequality ? getJuniorLinearInequalityStep(progress) : null;
  const isJuniorLinearSystemElimination = topic.animationType === 'junior-linear-system-elimination';
  const isJuniorInverseProportionalFunction = topic.animationType === 'junior-inverse-proportional-function';
  const isJuniorSimilarTriangleProportions = topic.animationType === 'junior-similar-triangle-proportions';
  const isJuniorAcuteAngleTrigonometry = topic.animationType === 'junior-acute-angle-trigonometry';
  const isJuniorCircleTangentRadiusPerpendicular = topic.animationType === 'junior-circle-tangent-radius-perpendicular';
  const juniorCircleTangentRadiusPerpendicularStep = isJuniorCircleTangentRadiusPerpendicular ? Math.min(3, Math.floor(progress * 3) + 1) : null;
  const juniorLinearSystemEliminationStep = isJuniorLinearSystemElimination ? getJuniorLinearSystemEliminationStep(progress) : null;
  const isFresnelPositionScan = topic.animationType === 'fresnel-single-slit-diffraction-2d';
  const isGratingAngleScan = topic.animationType === 'senior-diffraction-grating-2d';
  const isVacuumPlaneWave = topic.animationType === 'senior-vacuum-plane-wave-2d';
  const isMaxwellBoltzmannScan = topic.animationType === 'senior-maxwell-boltzmann-speed-distribution-2d';
  const fresnelScanWavelengthNm = Math.max(450, Math.min(650, params.wavelengthNm ?? 550));
  const fresnelScanDistanceM = Math.max(0.03, Math.min(0.5, params.screenDistanceM ?? 0.1));
  const fresnelScanXmm = isFresnelPositionScan
    ? (2 * progress - 1) * 3 * Math.sqrt(fresnelScanWavelengthNm * 1e-9 * fresnelScanDistanceM) * 1000
    : null;
  const isTimeConstantAnimation = isRcCharging || isRcDischarging || isRlEnergizing || isRlDischarging;
  const lcOscillationProgress = isIdealLcOscillation
    ? seniorIdealLcOscillationState(params.inductanceH ?? 2, params.capacitanceF ?? 0.005, params.initialChargeC ?? 0.02, progress)
    : null;
  const rlcOscillationProgress = isRlcOscillation
    ? seniorUnderdampedSeriesRlcState(params.inductanceH ?? 0.01, params.capacitanceF ?? 0.0001, params.resistanceOhm ?? 2, params.initialChargeC ?? 0.005, progress)
    : null;
  const criticalOverdampedRlcProgress = isCriticalOverdampedRlc
    ? seniorCriticalOverdampedSeriesRlcState(params.inductanceH ?? 0.01, params.capacitanceF ?? 0.0001, params.dampingRatio ?? 2, params.initialChargeC ?? 0.005, progress)
    : null;
  const isDisplacementAnimation = ['mechanical-work-2d', 'hookes-law-2d', 'work-energy-theorem-2d', 'linear-force-work-2d', 'piecewise-force-work-2d', 'rough-incline-work-2d'].includes(topic.animationType);
  const linearForceProgress = topic.animationType === 'linear-force-work-2d'
    ? linearForceWorkState(params.massKg ?? 2, params.initialSpeed ?? 1, params.force0N ?? 2, params.force1N ?? 6, params.totalDistanceM ?? 4, progress)
    : null;
  const workEnergyProgress = topic.animationType === 'work-energy-theorem-2d'
    ? workEnergyTheoremState(params.massKg ?? 2, params.initialSpeed ?? 2, params.netForceN ?? 6, params.displacementM ?? 4, progress)
    : null;
  const piecewiseForceProgress = topic.animationType === 'piecewise-force-work-2d'
    ? piecewiseForceWorkState(params.massKg ?? 2, params.initialSpeed ?? 3, [params.force0N ?? 4, params.force1N ?? -2, params.force2N ?? -8, params.force3N ?? -8], params.totalDistanceM ?? 6, progress)
    : null;
  const roughInclineProgress = topic.animationType === 'rough-incline-work-2d'
    ? roughInclineWorkState(params.massKg ?? 2, params.initialSpeed ?? 3, params.angleDeg ?? 30, params.frictionCoefficient ?? 0.8, params.totalDistanceM ?? 6, progress)
    : null;

  useEffect(() => {
    if (fractionOperationInvalid) setPlaying(false);
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 1) {
          setPlaying(false);
          return 1;
        }
        return Math.min(1, current + 0.008 * speed);
      });
    }, 50);
    return () => window.clearInterval(timer);
  }, [fractionOperationInvalid, playing, speed]);

  const togglePlayback = () => {
    if (fractionOperationInvalid) {
      setPlaying(false);
      return;
    }
    if (!playing && progress >= 1) setProgress(0);
    setPlaying((value) => !value);
  };

  const reset = () => {
    setPlaying(false);
    setProgress(0);
    setParams(initialParams);
    setSpeed(1);
  };

  return (
    <section className="experiment-card" aria-labelledby="experiment-heading">
      <div className="experiment-heading">
        <div>
          <span className="eyebrow"><span className="live-dot" /> INTERACTIVE MODEL</span>
          <h2 id="experiment-heading">{isStaticCapacitor ? '静态交互示意' : isJuniorLinearSystemElimination ? '二元一次方程组消元法讲解' : isJuniorInverseProportionalFunction ? '反比例函数图像讲解' : isJuniorSimilarTriangleProportions ? '相似三角形对应边比例讲解' : isJuniorAcuteAngleTrigonometry ? '锐角三角函数讲解' : isJuniorCircleTangentRadiusPerpendicular ? '圆的切线性质讲解' : isJuniorLinearInequality ? '一元一次不等式讲解' : isRelativeFrequencyEstimate ? '相对频率概率估计讲解' : isSeniorSquarePyramidSlicingIntegral ? '正四棱锥截面积积分讲解' : isDopplerEffect ? '多普勒效应讲解' : isRcCharging ? '0–5τ 充电演示' : isRcDischarging ? '0–5τ RC 放电演示' : isRlEnergizing ? '0–5τ RL 通电演示' : isRlDischarging ? '0–5τ RL 断电演示' : isIdealLcOscillation ? '0–T 理想 LC 振荡演示' : isRlcOscillation ? '0–5Td 欠阻尼 RLC 自由振荡演示' : isCriticalOverdampedRlc ? '0–5τslow 临界/过阻尼 RLC 自由响应演示' : '动态演示'}</h2>
        </div>
        {!isStaticCapacitor && <div className="quality-control" role="group" aria-label="画质">
          <Gauge size={15} aria-hidden="true" />
          {(['low', 'medium', 'high'] as Quality[]).map((level) => (
            <button key={level} type="button" className={quality === level ? 'quality-button is-active' : 'quality-button'} aria-pressed={quality === level} onClick={() => setQuality(level)}>
              {qualityLabels[level]}
            </button>
          ))}
        </div>}
      </div>

      <div className={`animation-viewport animation-viewport--${topic.animationType}`} onKeyDown={handleAnimationViewportKeyDown}>
        <Suspense fallback={<div className="animation-loading" role="status" aria-live="polite"><span className="animation-loading-shimmer" aria-hidden="true" />正在加载此演示…</div>}>
          {fractionOperationInvalid ? (
            <div className="animation-loading" role="status" aria-live="polite">{fractionInvalidMessage}</div>
          ) : (
            <Animation params={params} progress={progress} quality={quality} />
          )}
        </Suspense>
      </div>

      {isStaticCapacitor ? <div className="playback-controls"><button className="icon-button" type="button" onClick={reset} aria-label="重置参数"><RotateCcw size={17} /></button><span>静态参数对照，不模拟充放电过程</span></div> : <>
      <div className="playback-controls">
        <div className="playback-buttons">
          <button className="play-button" type="button" onClick={togglePlayback} disabled={fractionOperationInvalid} aria-label={isJuniorLinearSystemElimination ? (playing ? '暂停消元法讲解' : '开始消元法讲解') : isJuniorLinearInequality ? (playing ? '暂停不等式讲解' : '开始不等式讲解') : isRelativeFrequencyEstimate ? (playing ? '暂停相对频率讲解' : '开始相对频率讲解') : isSeniorSquarePyramidSlicingIntegral ? (playing ? '暂停正四棱锥积分讲解' : '开始正四棱锥积分讲解') : isJuniorSimilarTriangleProportions ? (playing ? '暂停相似三角形比例讲解' : '开始相似三角形比例讲解') : isJuniorAcuteAngleTrigonometry ? (playing ? '暂停锐角三角函数讲解' : '开始锐角三角函数讲解') : isJuniorCircleTangentRadiusPerpendicular ? (playing ? '暂停圆的切线性质讲解' : '开始圆的切线性质讲解') : isGratingAngleScan ? (playing ? '暂停观察角扫描' : '开始观察角扫描') : isFresnelPositionScan ? (playing ? '暂停屏上位置扫描' : '开始屏上位置扫描') : isMaxwellBoltzmannScan ? (playing ? '暂停速率扫描' : '开始速率扫描') : (playing ? '暂停动画' : '播放动画')}>
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <button className="icon-button" type="button" onClick={reset} aria-label="重置动画和参数"><RotateCcw size={17} /></button>
          <span className="playback-label">{isJuniorLinearSystemElimination ? (playing ? '消元法讲解进行中' : '消元法讲解就绪') : isJuniorLinearInequality ? (playing ? '不等式讲解进行中' : '不等式讲解就绪') : isRelativeFrequencyEstimate ? (playing ? '相对频率讲解进行中' : '相对频率讲解就绪') : isSeniorSquarePyramidSlicingIntegral ? (playing ? '正四棱锥积分讲解进行中' : '正四棱锥积分讲解就绪') : isJuniorSimilarTriangleProportions ? (playing ? '相似三角形比例讲解进行中' : '相似三角形比例讲解就绪') : isJuniorAcuteAngleTrigonometry ? (playing ? '锐角三角函数讲解进行中' : '锐角三角函数讲解就绪') : isJuniorCircleTangentRadiusPerpendicular ? (playing ? '圆的切线性质讲解进行中' : '圆的切线性质讲解就绪') : isGratingAngleScan ? (playing ? '观察角扫描进行中' : '观察角扫描就绪') : isFresnelPositionScan ? (playing ? '位置扫描进行中' : '位置扫描就绪') : isMaxwellBoltzmannScan ? (playing ? '速率扫描进行中' : '速率扫描就绪') : (playing ? '演示进行中' : '准备就绪')}</span>
        </div>
        <label className="speed-control">
          <span>{topic.animationType === 'hookes-law-2d' || topic.animationType === 'mechanical-work-2d' || topic.animationType === 'linear-force-work-2d' || topic.animationType === 'piecewise-force-work-2d' ? '播放速度' : isGratingAngleScan ? '角度扫描速度' : isFresnelPositionScan ? '位置扫描速度' : isMaxwellBoltzmannScan ? '速率扫描速度' : isExplanationAnimation ? '讲解速度' : '速度'}</span>
          <select aria-label={isGratingAngleScan ? '角度扫描速度' : isFresnelPositionScan ? '位置扫描速度' : isMaxwellBoltzmannScan ? '速率扫描速度' : isExplanationAnimation ? '讲解速度' : '播放速度'} value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={1.5}>1.5×</option>
            <option value={2}>2×</option>
          </select>
        </label>
      </div>

      <label className="timeline-control">
          <span>{isIdealLcOscillation ? '0–T LC 物理时间与相位' : isRlcOscillation ? '0–5Td RLC 物理时间与阻尼相位' : isCriticalOverdampedRlc ? '0–5τslow RLC 物理时间' : topic.animationType === 'parabola-tangent-2d' ? '切点参数 t' : topic.animationType === 'parabola-normal-2d' ? '法线参数 t' : topic.animationType === 'parabola-normals-from-point-2d' || topic.animationType === 'parabola-tangents-from-point-2d' ? '演示进度' : isDisplacementAnimation ? '位移进度' : topic.animationType === 'uniform-electric-potential-2d' ? '位置/讲解进度' : isTimeConstantAnimation ? '0–5τ 物理时间' : isGratingAngleScan ? '观察角扫描进度' : isExplanationAnimation || isJuniorInverseProportionalFunction || topic.animationType === 'refraction-2d' || topic.animationType === 'regular-tetrahedron-3d' || topic.animationType === 'square-pyramid-volume-surface-area-3d' || topic.animationType === 'senior-square-pyramid-circumsphere-2d' ? '讲解进度' : isMaxwellBoltzmannScan ? '0–速率轴上限观察扫描' : isFresnelPositionScan ? '屏上位置扫描进度' : '时间进度'}</span>
        <input aria-label={isDopplerEffect || isJuniorLinearInequality || isJuniorLinearSystemElimination || isJuniorInverseProportionalFunction || isJuniorSimilarTriangleProportions || isJuniorAcuteAngleTrigonometry || isJuniorCircleTangentRadiusPerpendicular || isExplanationAnimation ? '讲解进度' : isMaxwellBoltzmannScan ? '观察速率扫描进度' : isGratingAngleScan ? '观察角扫描进度' : isVacuumPlaneWave ? '一个周期相位进度' : isIdealLcOscillation ? '0–T LC 物理时间与相位进度' : isRlcOscillation ? '0–5Td RLC 物理时间与阻尼相位进度' : isCriticalOverdampedRlc ? '0–5τslow RLC 物理时间进度' : isTimeConstantAnimation ? '0–5τ 物理时间进度' : workEnergyProgress || piecewiseForceProgress || roughInclineProgress || topic.animationType === 'linear-force-work-2d' ? '位移进度' : topic.animationType === 'universal-gravitation-2d' ? '讲解进度' : isFresnelPositionScan ? '屏上位置扫描进度' : '动画进度'} aria-valuetext={isJuniorSimilarTriangleProportions || isJuniorAcuteAngleTrigonometry ? `第 ${Math.min(3, Math.floor(progress * 3) + 1)} 步，共 3 步；讲解进度 ${Math.round(progress * 100)}%；只切换步骤，不表示真实时间` : juniorLinearSystemEliminationStep ? `第 ${juniorLinearSystemEliminationStep.index + 1} 步，共 7 步：${juniorLinearSystemEliminationStep.title}；讲解进度 ${Math.round(progress * 100)}%；只切换步骤，不表示真实时间` : relativeFrequencyStep ? `第 ${relativeFrequencyStep} 步，共 4 步；讲解进度 ${Math.round(progress * 100)}%；只切换有限记录计数的说明，不表示随机过程或真实时间` : juniorLinearInequalityStep ? `第 ${juniorLinearInequalityStep.index + 1} 步，共 4 步：${juniorLinearInequalityStep.title}；讲解进度 ${Math.round(progress * 100)}%；不表示真实时间` : juniorCircleTangentRadiusPerpendicularStep ? `第 ${juniorCircleTangentRadiusPerpendicularStep} 步，共 3 步；讲解进度 ${Math.round(progress * 100)}%；只切换步骤，不表示真实时间` : squarePyramidSlicingStep ? `第 ${squarePyramidSlicingStep.index + 1} 步，共 3 步：${squarePyramidSlicingStep.title}；讲解进度 ${Math.round(progress * 100)}%；只切换讲解内容，不表示真实时间` : isMaxwellBoltzmannScan ? `观察速率扫描进度 ${Math.round(progress * 100)}%；只扫描 0 到速率轴上限，不是时间，也不是单粒子运动` : isDopplerEffect ? `第 ${Math.min(4, Math.floor(progress * 4) + 1)} 步，共 4 步；讲解进度 ${Math.round(progress * 100)}%` : isGratingAngleScan ? `观察角 ${((2 * progress - 1) * 75).toFixed(2)}°；扫描进度 ${Math.round(progress * 100)}%；不是时间` : isVacuumPlaneWave ? `一个周期相位进度 ${Math.round(progress * 100)}%；模型时间 ${(progress / (params.frequencyMHz ?? 100) / 1e6 * 1e9).toFixed(3)} ns；不是波的产生过程` : lcOscillationProgress ? `t=${lcOscillationProgress.timeS.toFixed(3)} s；相位 ${(lcOscillationProgress.phaseRad / Math.PI).toFixed(2)}π；一个周期的 ${Math.round(progress * 100)}%` : rlcOscillationProgress ? `t=${rlcOscillationProgress.timeS.toFixed(6)} s；阻尼相位 ${(rlcOscillationProgress.phaseRad / Math.PI).toFixed(2)}π；${(rlcOscillationProgress.timeS / rlcOscillationProgress.dampedPeriodS).toFixed(2)} 个阻尼周期；进度 ${Math.round(progress * 100)}%` : criticalOverdampedRlcProgress ? `t=${criticalOverdampedRlcProgress.timeS.toFixed(6)} s；${criticalOverdampedRlcProgress.regime === 'critical' ? '临界阻尼' : '过阻尼'}；τslow=${criticalOverdampedRlcProgress.slowTimeConstantS.toFixed(6)} s；进度 ${Math.round(progress * 100)}%` : isTimeConstantAnimation ? `${Math.round(progress * 500) / 100}τ；物理时间占 5τ 的 ${Math.round(progress * 100)}%` : topic.animationType === 'universal-gravitation-2d' ? `${Math.round(progress * 100)}%；静态示意箭头呈现进度，不表示时间、力大小比例或真实运动` : roughInclineProgress ? `${Math.round(progress * 100)}%；请求位移 ${roughInclineProgress.requestedDisplacement.toFixed(2)} 米；实际位移 ${roughInclineProgress.displacement.toFixed(2)} 米；净功 ${roughInclineProgress.netWork.toFixed(2)} 焦耳；动能 ${roughInclineProgress.kineticEnergy.toFixed(2)} 焦耳${roughInclineProgress.stopped ? '；已停止' : ''}` : workEnergyProgress ? `${Math.round(progress * 100)}%；请求位移 ${workEnergyProgress.requestedDisplacement.toFixed(2)} 米；实际位移 ${workEnergyProgress.displacement.toFixed(2)} 米${workEnergyProgress.stopped ? '；已停止' : ''}` : linearForceProgress ? `${Math.round(progress * 100)}%；位移 ${linearForceProgress.displacement.toFixed(2)} 米；已扫面积功 ${linearForceProgress.work.toFixed(2)} 焦耳` : piecewiseForceProgress ? `${Math.round(progress * 100)}%；请求位移 ${piecewiseForceProgress.requestedDisplacement.toFixed(2)} 米；实际位移 ${piecewiseForceProgress.displacement.toFixed(2)} 米；累计净功 ${piecewiseForceProgress.work.toFixed(2)} 焦耳；动能 ${piecewiseForceProgress.kineticEnergy.toFixed(2)} 焦耳${piecewiseForceProgress.stopped ? '；已停止' : piecewiseForceProgress.stoppingDisplacement === null ? '；无停止点' : `；预计首停 ${piecewiseForceProgress.stoppingDisplacement.toFixed(2)} 米`}` : isFresnelPositionScan ? `屏上位置 x=${fresnelScanXmm?.toFixed(3)} 毫米；位置扫描进度 ${Math.round(progress * 100)}%；不是时间` : undefined} aria-describedby={isMaxwellBoltzmannScan ? 'maxwell-boltzmann-progress-description' : lcOscillationProgress ? 'lc-progress-description' : rlcOscillationProgress ? 'rlc-progress-description' : criticalOverdampedRlcProgress ? 'critical-overdamped-rlc-progress-description' : workEnergyProgress || piecewiseForceProgress || roughInclineProgress ? 'work-energy-progress-description' : isGratingAngleScan ? 'diffraction-grating-progress-description' : isVacuumPlaneWave ? 'vacuum-plane-wave-progress-description' : isFresnelPositionScan ? 'fresnel-progress-description' : isRelativeFrequencyEstimate ? 'relative-frequency-progress-description' : isJuniorLinearInequality ? 'junior-linear-inequality-progress-description' : isJuniorCircleTangentRadiusPerpendicular ? 'junior-circle-tangent-radius-perpendicular-progress-description' : undefined} type="range" min="0" max="1" step="0.01" value={progress} onChange={(event) => { setProgress(Number(event.target.value)); setPlaying(false); }} style={{ '--range-progress': `${progress * 100}%` } as React.CSSProperties} />
        <output>{Math.round(progress * 100)}%</output>
        {relativeFrequencyStep && <span id="relative-frequency-progress-description" className="sr-only">滑块把进度映射到四个相对频率讲解步骤；播放速度只切换说明内容，不表示随机过程或真实时间。当前为第 {relativeFrequencyStep} 步。</span>}
        {(workEnergyProgress || piecewiseForceProgress || roughInclineProgress) && <span id="work-energy-progress-description" className="sr-only">进度表示请求位移比例而不是时间；使用有符号净功计算动能，首次 K=0 时实际位移截停，后续不可达区域不继续累计功。</span>}
        {lcOscillationProgress && <span id="lc-progress-description" className="sr-only">一个完整周期的进度映射物理时间 t={lcOscillationProgress.timeS.toFixed(3)} 秒和相位 φ={(lcOscillationProgress.phaseRad / Math.PI).toFixed(2)}π；播放速度不代表物理时间。</span>}
        {rlcOscillationProgress && <span id="rlc-progress-description" className="sr-only">进度映射 0 至 5 个阻尼周期的模型时间 t={rlcOscillationProgress.timeS.toFixed(6)} 秒和相位 φ={(rlcOscillationProgress.phaseRad / Math.PI).toFixed(2)}π；播放速度不代表物理时间。</span>}
        {criticalOverdampedRlcProgress && <span id="critical-overdamped-rlc-progress-description" className="sr-only">进度映射 0 至 5 个慢衰减时间常数的模型时间 t={criticalOverdampedRlcProgress.timeS.toFixed(6)} 秒；当前为{criticalOverdampedRlcProgress.regime === 'critical' ? '临界阻尼' : '过阻尼'}；播放速度不代表物理时间。</span>}
        {isFresnelPositionScan && <span id="fresnel-progress-description" className="sr-only">滑块扫描屏幕上的横向位置 x，从负侧到正侧；播放仅逐点扫描位置，不表示波随时间传播。</span>}
        {isMaxwellBoltzmannScan && <span id="maxwell-boltzmann-progress-description" className="sr-only">进度把观察速率从 0 扫描到速率轴上限，并在曲线上读取该速率的 f(v)；只表示分布观察扫描，不表示真实时间或单个分子运动。</span>}
        {isVacuumPlaneWave && <span id="vacuum-plane-wave-progress-description" className="sr-only">进度映射 t=p/f 的一个周期相位；播放速度不是物理时间，也不表示电磁波产生过程。</span>}
        {isGratingAngleScan && <span id="diffraction-grating-progress-description" className="sr-only">进度映射观察角 −75° 至 +75°，只扫描角度，不表示时间或光传播过程。</span>}
        {juniorLinearInequalityStep && <span id="junior-linear-inequality-progress-description" className="sr-only">滑块把进度映射到四个不等式推导步骤；播放速度只控制步骤切换，不表示真实时间。当前为第 {juniorLinearInequalityStep.index + 1} 步：{juniorLinearInequalityStep.title}。</span>}
        {juniorCircleTangentRadiusPerpendicularStep && <span id="junior-circle-tangent-radius-perpendicular-progress-description" className="sr-only">滑块把进度映射到圆的切线性质三个讲解步骤；播放速度只控制步骤切换，不表示真实时间。当前为第 {juniorCircleTangentRadiusPerpendicularStep} 步。</span>}
      </label></>}

      <div className="parameter-panel">
        <div className="parameter-heading"><SlidersHorizontal size={16} /><span>调整参数</span><small>画面与计算同步变化</small></div>
        <div className="parameter-grid">
          {topic.parameters.map((parameter) => {
            const conditions = parameter.visibleWhen ? (Array.isArray(parameter.visibleWhen) ? parameter.visibleWhen : [parameter.visibleWhen]) : [];
            if (conditions.length > 0 && !conditions.some((condition) => {
              const controller = topic.parameters.find((candidate) => candidate.key === condition.parameterKey);
              return Boolean(controller && (params[condition.parameterKey] ?? controller.initial) === condition.value);
            })) return null;
            return (
              <div className="parameter-control" key={parameter.key}>
              <span className="parameter-label" id={`parameter-label-${parameter.key}`}>{parameter.label}</span>
              <span className="parameter-value">{parameter.choices?.find((choice) => choice.value === (params[parameter.key] ?? parameter.initial))?.label ?? numberText(params[parameter.key] ?? parameter.initial, parameter.step)} {parameter.unit && <small>{parameter.unit}</small>}</span>
              {parameter.choices ? (
                <div className="parameter-choice-group" role="group" aria-labelledby={`parameter-label-${parameter.key}`}>
                  {parameter.choices.map((choice) => (
                    <button
                      key={choice.value}
                      type="button"
                      className={`parameter-choice-button${(params[parameter.key] ?? parameter.initial) === choice.value ? ' is-active' : ''}`}
                      aria-pressed={(params[parameter.key] ?? parameter.initial) === choice.value}
                      onClick={() => setParams((current) => ({ ...current, [parameter.key]: choice.value }))}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <input
                    id={`parameter-${parameter.key}`}
                    aria-label={parameter.label}
                    type="range"
                    min={parameter.min}
                    max={parameter.max}
                    step={parameter.step}
                    value={params[parameter.key] ?? parameter.initial}
                    onChange={(event) => setParams((current) => ({ ...current, [parameter.key]: Number(event.target.value) }))}
                    style={{ '--range-progress': `${(((params[parameter.key] ?? parameter.initial) - parameter.min) / (parameter.max - parameter.min)) * 100}%` } as React.CSSProperties}
                  />
                  <span className="range-endpoints"><small>{numberText(parameter.min, parameter.step)}</small><small>{numberText(parameter.max, parameter.step)} {parameter.unit}</small></span>
                  {topic.animationType === 'damped-harmonic-motion-2d' && parameter.key === 'dampingCoefficientNsPerM' && <button type="button" className="parameter-choice-button" onClick={() => setParams((current) => ({ ...current, dampingCoefficientNsPerM: 2 * Math.sqrt((current.massKg ?? 1) * (current.springConstantNPerM ?? 40)) }))}>设为精确临界值 c₍crit₎</button>}
                  {topic.animationType === 'damped-harmonic-motion-2d' && parameter.key === 'dampingCoefficientNsPerM' && <small>显示值经四舍五入；临界按钮使用未按显示位数取整的浮点计算值。</small>}
                </>
              )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
