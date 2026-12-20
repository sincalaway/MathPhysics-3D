import { maxwellBoltzmannSpeedDensity, maxwellBoltzmannState } from '../lib/seniorMaxwellBoltzmannSpeedDistribution';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
const fmt = (value: number, digits = 2) => value.toFixed(digits);

export default function SeniorMaxwellBoltzmannSpeedDistributionAnimation({ params, progress }: AnimationProps) {
  const temperatureK = clamp(params.temperatureK, 300, 200, 1000);
  const molarMassGPerMol = clamp(params.molarMassGPerMol, 28, 2, 200);
  const input = { temperatureK, molarMassKgPerMol: molarMassGPerMol / 1000 };
  const state = maxwellBoltzmannState(input);
  const p = clamp(progress, 0, 0, 1);
  const plotLeft = 72;
  const plotBottom = 300;
  const plotWidth = 650;
  const plotHeight = 218;
  const speedMax = Math.max(900, state.rmsSpeedMPerS * 2.25);
  const densityMax = maxwellBoltzmannSpeedDensity(state.mostProbableSpeedMPerS, input) * 1.16;
  const scanSpeedMPerS = p * speedMax;
  const scanDensity = maxwellBoltzmannSpeedDensity(scanSpeedMPerS, input);
  const x = (speed: number) => plotLeft + Math.max(0, Math.min(speedMax, speed)) / speedMax * plotWidth;
  const y = (density: number) => plotBottom - Math.max(0, Math.min(densityMax, density)) / densityMax * plotHeight;
  const scanX = x(scanSpeedMPerS);
  const scanLabelOnRight = scanX < plotLeft + plotWidth / 2;
  const scanLabelX = scanX + (scanLabelOnRight ? 8 : -8);
  const scanLabelY = Math.max(plotBottom - plotHeight + 14, y(scanDensity) - 10);
  const points = Array.from({ length: 161 }, (_, index) => {
    const speed = speedMax * index / 160;
    return `${x(speed).toFixed(2)},${y(maxwellBoltzmannSpeedDensity(speed, input)).toFixed(2)}`;
  }).join(' ');
  const sci = (value: number) => value === 0 ? '0' : value.toExponential(2).replace('e+', 'e');
  const marker = (speed: number, color: string, label: string, testId: string, labelY: number) => <g data-testid={testId} data-speed-m-per-s={speed.toFixed(6)}>
    <line x1={x(speed)} y1={plotBottom} x2={x(speed)} y2={y(maxwellBoltzmannSpeedDensity(speed, input))} stroke={color} strokeWidth="2" strokeDasharray="5 4" />
    <circle cx={x(speed)} cy={y(maxwellBoltzmannSpeedDensity(speed, input))} r="5" fill={color} stroke="#081321" strokeWidth="2" />
    <line x1={x(speed)} y1={y(maxwellBoltzmannSpeedDensity(speed, input)) + 7} x2={x(speed)} y2={labelY - 13} stroke={color} strokeWidth="1" opacity=".8" />
    <text x={x(speed)} y={labelY} textAnchor="middle" className="senior-physics-small" fill={color}>{label}</text>
  </g>;
  const accessibleName = `Maxwell–Boltzmann 分子速率分布。温度 ${fmt(temperatureK, 0)} K，摩尔质量 ${fmt(molarMassGPerMol, 1)} g/mol；最概然速率 ${fmt(state.mostProbableSpeedMPerS)} m/s，平均速率 ${fmt(state.meanSpeedMPerS)} m/s，方均根速率 ${fmt(state.rmsSpeedMPerS)} m/s。曲线密度单位 s/m，速率范围从 0 到 ${fmt(speedMax, 0)} m/s。当前扫描速率 ${fmt(scanSpeedMPerS)} m/s，f(v)=${fmt(scanDensity, 6)} s/m；扫描速率轴，不表示真实时间或单粒子运动。`;
  return <div className="senior-physics-stage maxwell-boltzmann-stage" data-testid="maxwell-boltzmann-stage" data-progress={p.toFixed(3)} data-temperature-k={temperatureK.toFixed(3)} data-molar-mass-g-per-mol={molarMassGPerMol.toFixed(3)} data-most-probable-speed-m-per-s={state.mostProbableSpeedMPerS.toFixed(6)} data-mean-speed-m-per-s={state.meanSpeedMPerS.toFixed(6)} data-rms-speed-m-per-s={state.rmsSpeedMPerS.toFixed(6)} data-scan-speed-m-per-s={scanSpeedMPerS.toFixed(6)} data-scan-density-s-per-m={scanDensity.toFixed(9)} data-speed-axis-max-m-per-s={speedMax.toFixed(6)} data-density-unit={state.densityUnit} tabIndex={0} role="region" aria-label="Maxwell–Boltzmann 速率分布交互舞台；聚焦后可用方向键查看">
    <svg className="senior-physics-svg maxwell-boltzmann-svg" viewBox="0 0 760 390" role="img" aria-label={accessibleName}>
      <title>{accessibleName}</title>
      <text x="24" y="28" className="senior-physics-title">Maxwell–Boltzmann 分子速率分布</text>
      <text x="24" y="48" className="senior-physics-small">f(v)=4π(M/(2πRT))³ᐟ²v² exp[−Mv²/(2RT)] · v≥0 · M 用 kg/mol</text>
      <line x1={plotLeft} y1={plotBottom} x2={plotLeft + plotWidth} y2={plotBottom} stroke="#91a6b7" strokeWidth="1.5" />
      <line x1={plotLeft} y1={plotBottom} x2={plotLeft} y2={plotBottom - plotHeight} stroke="#91a6b7" strokeWidth="1.5" />
      <polyline points={points} fill="none" stroke="#77d6c2" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${plotLeft},${plotBottom} ${points} L${plotLeft + plotWidth},${plotBottom} Z`} fill="rgba(119,214,194,.10)" />
      {[0, 0.5, 1].map((fraction) => <g key={`density-${fraction}`}><line x1={plotLeft - 5} y1={plotBottom - plotHeight * fraction} x2={plotLeft} y2={plotBottom - plotHeight * fraction} stroke="#91a6b7" /><text x={plotLeft - 9} y={plotBottom - plotHeight * fraction + 4} textAnchor="end" className="senior-physics-tiny">{sci(densityMax * fraction)}</text></g>)}
      {[0, 0.5, 1].map((fraction) => <g key={fraction}><line x1={plotLeft + plotWidth * fraction} y1={plotBottom} x2={plotLeft + plotWidth * fraction} y2={plotBottom + 5} stroke="#91a6b7" /><text x={plotLeft + plotWidth * fraction} y="319" textAnchor="middle" className="senior-physics-tiny">{fmt(speedMax * fraction, 0)}</text></g>)}
      <text x="398" y="386" textAnchor="middle" className="senior-physics-small">速率 v（m/s）</text><text x="22" y="190" transform="rotate(-90 22 190)" textAnchor="middle" className="senior-physics-small">概率密度 f(v)（s/m）</text>
      {marker(state.mostProbableSpeedMPerS, '#f0bf65', 'vₚ 最概然', 'most-probable-marker', 333)}
      {marker(state.meanSpeedMPerS, '#f29c88', 'v̄ 平均', 'mean-speed-marker', 350)}
      {marker(state.rmsSpeedMPerS, '#9eb8ff', 'vᵣₘₛ 方均根', 'rms-speed-marker', 367)}
      <g data-testid="scan-speed-marker" data-speed-m-per-s={scanSpeedMPerS.toFixed(6)} data-density-s-per-m={scanDensity.toFixed(9)}>
        <line x1={x(scanSpeedMPerS)} y1={plotBottom} x2={x(scanSpeedMPerS)} y2={y(scanDensity)} stroke="#ffffff" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx={x(scanSpeedMPerS)} cy={y(scanDensity)} r="6" fill="#ffffff" stroke="#081321" strokeWidth="2" />
        <text x={scanLabelX} y={scanLabelY} textAnchor={scanLabelOnRight ? 'start' : 'end'} className="senior-physics-small" fill="#ffffff">扫描 v={fmt(scanSpeedMPerS)} m/s</text>
      </g>
    </svg>
    <div className="senior-physics-readouts maxwell-boltzmann-readouts" data-testid="maxwell-boltzmann-readouts">
      <div><span>最概然速率 vₚ=√(2RT/M)</span><strong>{fmt(state.mostProbableSpeedMPerS)} m/s</strong></div>
      <div><span>平均速率 v̄=√(8RT/(πM))</span><strong>{fmt(state.meanSpeedMPerS)} m/s</strong></div>
      <div><span>方均根速率 vᵣₘₛ=√(3RT/M)</span><strong>{fmt(state.rmsSpeedMPerS)} m/s</strong></div>
      <div><span>曲线单位</span><strong>概率密度 s/m</strong></div>
      <div data-testid="maxwell-boltzmann-scan-readout"><span>观察速率扫描 v；f(v)</span><strong>{fmt(scanSpeedMPerS)} m/s；{fmt(scanDensity, 6)} s/m</strong></div>
    </div>
    <p className="senior-physics-note">曲线是热平衡、稀薄理想气体中速率的连续概率密度；从 0 到 ∞ 的积分为 1，因此面积无量纲。纵轴刻度显示 0、绘图上限一半和绘图上限的科学计数值。vₚ、v̄、vᵣₘₛ 是三种不同统计速率且满足 vₚ&lt;v̄&lt;vᵣₘₛ；不是同一分子依次经历的三种速度。温度必须用 K，摩尔质量公式中的 M 必须用 kg/mol（界面 g/mol 已除以 1000）。不适用于明显非平衡、强相互作用或量子简并气体；曲线采样、标记和播放进度仅用于可视化，不代表有限粒子计数或真实时间演化。</p>
  </div>;
}
