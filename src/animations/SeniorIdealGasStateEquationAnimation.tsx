import { idealGasStateAtProgress } from '../lib/seniorIdealGasStateEquation';
import type { AnimationProps } from './types';

const particles = [
  [0.18, 0.18], [0.43, 0.31], [0.72, 0.16], [0.83, 0.43],
  [0.27, 0.54], [0.58, 0.68], [0.16, 0.82], [0.78, 0.77],
] as const;
const clamp = (value: number | undefined, fallback: number, min: number, max: number) => Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
const fmt = (value: number, digits = 2) => Math.abs(value) < 0.5 * 10 ** -digits ? (0).toFixed(digits) : value.toFixed(digits);

function gasColor(temperatureK: number): string {
  const fraction = Math.max(0, Math.min(1, (temperatureK - 250) / 250));
  const cool = [65, 164, 194];
  const warm = [221, 143, 76];
  const rgb = cool.map((value, index) => Math.round(value + (warm[index] - value) * fraction));
  return `rgb(${rgb.join(',')})`;
}

export default function SeniorIdealGasStateEquationAnimation({ params, progress }: AnimationProps) {
  const targetTemperatureK = clamp(params.targetTemperatureK, 450, 200, 600);
  const targetVolumeL = clamp(params.targetVolumeL, 15, 6, 20);
  const p = clamp(progress, 0, 0, 1);
  const state = idealGasStateAtProgress(targetTemperatureK, targetVolumeL, p);
  const accessibleName = `理想气体状态方程状态对比。参考态：温度 ${fmt(state.reference.temperatureK, 0)} K、体积 ${fmt(state.reference.volumeL, 1)} L、绝对压强 ${fmt(state.reference.pressureKPa)} kPa。当前插值态：温度 ${fmt(state.current.temperatureK, 1)} K、体积 ${fmt(state.current.volumeL, 1)} L、绝对压强 ${fmt(state.current.pressureKPa)} kPa；pV/T 等于 nR，进度是展示用状态插值，不代表物理时间或实际热力学过程。`;

  const renderChamber = (volumeL: number, temperatureK: number, x: number, label: string, testId: string) => {
    const chamberWidth = 174;
    const bottom = 294;
    const gasHeight = 55 + ((volumeL - 6) / 14) * 130;
    const pistonTop = bottom - gasHeight;
    const fill = gasColor(temperatureK);
    return <g data-testid={testId} data-volume-l={volumeL.toFixed(3)} data-temperature-k={temperatureK.toFixed(3)}>
      <rect x={x} y="105" width={chamberWidth} height="190" rx="18" fill="rgba(210,228,240,.04)" stroke="#91a6b7" strokeWidth="2" />
      <rect x={x + 9} y={pistonTop + 8} width={chamberWidth - 18} height={bottom - pistonTop - 8} fill={fill} opacity="0.48" />
      {particles.map(([xFraction, yFraction], index) => <circle key={`${testId}-${index}`} cx={x + 18 + xFraction * (chamberWidth - 36)} cy={bottom - 12 - yFraction * (gasHeight - 16)} r="4.5" fill="#f5e7c2" stroke="#122033" strokeWidth="1.2" />)}
      <rect x={x + 8} y={pistonTop - 7} width={chamberWidth - 16} height="14" rx="4" fill="#edc879" stroke="#fff0c0" strokeWidth="1.5" />
      <line x1={x + chamberWidth / 2} y1={pistonTop - 8} x2={x + chamberWidth / 2} y2={pistonTop - 30} stroke="#edc879" strokeWidth="3" />
      <text x={x + chamberWidth / 2} y="87" textAnchor="middle" className="senior-physics-title">{label}</text>
      <text x={x + chamberWidth / 2} y="319" textAnchor="middle" className="senior-physics-small">活塞高度示意 V={fmt(volumeL, 1)} L</text>
    </g>;
  };

  return <div className="senior-physics-stage ideal-gas-state-stage" data-testid="ideal-gas-stage" data-progress={p.toFixed(3)} data-reference-pressure-kpa={state.reference.pressureKPa.toFixed(6)} data-target-pressure-kpa={state.target.pressureKPa.toFixed(6)} data-current-temperature-k={state.current.temperatureK.toFixed(3)} data-current-volume-l={state.current.volumeL.toFixed(3)} data-current-pressure-kpa={state.current.pressureKPa.toFixed(6)} data-pv-over-t-j-per-k={state.current.pressureVolumeOverTemperatureJPerK.toFixed(9)} data-amount-mol={state.current.amountMol.toFixed(2)} tabIndex={0} role="region" aria-label="理想气体状态方程交互舞台；可横向滚动查看">
    <svg className="senior-physics-svg ideal-gas-state-svg" viewBox="0 0 760 365" role="img" aria-label={accessibleName}>
      <title>{accessibleName}</title>
      <text x="26" y="29" className="senior-physics-title">封闭定量理想气体：两态对照</text>
      <text x="26" y="52" className="senior-physics-small">同一气体量 n=0.50 mol · 温度用 K · 压强为绝对压强</text>
      {renderChamber(state.reference.volumeL, state.reference.temperatureK, 118, '参考态 1', 'ideal-gas-reference-chamber')}
      {renderChamber(state.current.volumeL, state.current.temperatureK, 468, '当前态（进度终点为状态 2）', 'ideal-gas-current-chamber')}
      <line x1="320" y1="198" x2="435" y2="198" stroke="#f0c66f" strokeWidth="2.5" />
      <path d="M435 198l-11-7v14z" fill="#f0c66f" />
      <text x="377" y="184" textAnchor="middle" className="senior-physics-small">展示用插值</text>
      <text x="26" y="352" className="senior-physics-caption">粒子数仅作示意 · 活塞高度映射体积 · 进度不代表真实热力学过程或时间</text>
    </svg>
    <div className="senior-physics-readouts ideal-gas-state-readouts" data-testid="ideal-gas-readouts">
      <div><span>参考态压力 p₁（绝对）</span><strong>{fmt(state.reference.pressureKPa)} kPa</strong></div>
      <div><span>参考态 p₁V₁/T₁</span><strong>{fmt(state.reference.pressureVolumeOverTemperatureJPerK, 4)} J/K</strong></div>
      <div><span>当前温度 T</span><strong>{fmt(state.current.temperatureK, 1)} K</strong></div>
      <div><span>当前体积 V</span><strong>{fmt(state.current.volumeL, 1)} L</strong></div>
      <div><span>当前压力 p（绝对）</span><strong>{fmt(state.current.pressureKPa)} kPa</strong></div>
      <div><span>当前 pV/T = nR</span><strong>{fmt(state.current.pressureVolumeOverTemperatureJPerK, 4)} J/K</strong></div>
    </div>
    <p className="senior-physics-note">只比较封闭、物质的量固定的理想气体状态；采用 pV=nRT，体积由 L 换算为 m³，p 为绝对压强、T 为热力学温度 K。理想近似忽略分子自身体积和分子间作用，适用于密度较低或远离液化条件的情形。播放进度只把参考态与目标态的 T、V 作线性参数插值，不指定热力学过程、不计算热量或功，也不代表物理时间。示意粒子数量、速度和活塞尺寸均不按真实尺度绘制。</p>
  </div>;
}
