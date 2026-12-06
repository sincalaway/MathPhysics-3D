import { linearForceWorkState } from '../lib/physics';
import type { AnimationProps } from './types';

function format(value: number): string { return (Math.abs(value) < 0.0005 ? 0 : value).toFixed(2); }

export default function LinearForceWorkAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const initialSpeed = params.initialSpeed ?? 1;
  const force0N = params.force0N ?? 2;
  const force1N = params.force1N ?? 6;
  const totalDistanceM = params.totalDistanceM ?? 4;
  const state = linearForceWorkState(massKg, initialSpeed, force0N, force1N, totalDistanceM, progress);
  const plot = { left: 70, right: 430, top: 68, bottom: 260 };
  const x = plot.left + (state.displacement / totalDistanceM) * (plot.right - plot.left);
  const maxForce = Math.max(force0N, force1N, 1);
  const yForce = (force: number) => plot.bottom - (force / maxForce) * (plot.bottom - plot.top);
  const endpointY = yForce(state.forceAtDisplacementN);
  const curvePath = `M ${plot.left} ${yForce(force0N)} L ${plot.right} ${yForce(force1N)}`;
  const areaPath = `M ${plot.left} ${plot.bottom} L ${plot.left} ${yForce(force0N)} L ${x} ${endpointY} L ${x} ${plot.bottom} Z`;
  const accessible = `线性变力做功图：质量 ${massKg.toFixed(1)} 千克，初速度 ${initialSpeed.toFixed(1)} 米每秒，F0=${force0N.toFixed(1)} 牛顿，F1=${force1N.toFixed(1)} 牛顿，总路程 L=${totalDistanceM.toFixed(1)} 米；当前位移 ${format(state.displacement)} 米，占 ${Math.round(state.progress * 100)}%；力 ${format(state.forceAtDisplacementN)} 牛顿，已扫面积净功 ${format(state.work)} 焦耳，当前动能 ${format(state.kineticEnergy)} 焦耳，速度 ${format(state.speed)} 米每秒`;
  return <div className="senior-physics-stage linear-force-stage" role="region" tabIndex={0} aria-label="线性变力做功示意图，聚焦后使用左右方向键" data-testid="linear-force-stage" data-progress={state.progress.toFixed(2)} data-displacement-m={state.displacement.toFixed(2)} data-force-n={state.forceAtDisplacementN.toFixed(2)} data-work-j={state.work.toFixed(2)} data-kinetic-energy-j={state.kineticEnergy.toFixed(2)} data-speed-ms={state.speed.toFixed(2)}>
    <svg className="senior-physics-svg" viewBox="0 0 600 350" role="img" aria-label={accessible}>
      <text x="28" y="28" className="senior-physics-title">线性变力 · F–s 图像下的面积 = 功</text>
      <line x1={plot.left} y1={plot.bottom} x2={plot.right + 10} y2={plot.bottom} className="senior-physics-axis" />
      <line x1={plot.left} y1={plot.bottom} x2={plot.left} y2={plot.top - 10} className="senior-physics-axis" />
      <path d={areaPath} className="linear-force-swept-area" data-testid="linear-force-swept-area" />
      <path d={curvePath} className="linear-force-curve" data-testid="linear-force-curve" />
      <line x1={x} y1={plot.bottom} x2={x} y2={endpointY} className="linear-force-scan" />
      <circle cx={x} cy={endpointY} r="6" className="linear-force-current-point" />
      <text x={plot.left - 10} y={plot.top - 18} textAnchor="end" className="senior-physics-small">F（N）</text>
      <text x={plot.right + 8} y={plot.bottom + 24} className="senior-physics-small">s（m）</text>
      <text x={plot.left - 4} y={plot.bottom + 24} textAnchor="end" className="senior-physics-small">0</text>
      <text x={plot.right} y={plot.bottom + 24} textAnchor="end" className="senior-physics-small">L={totalDistanceM.toFixed(1)} m</text>
      <text x={plot.left} y={yForce(force0N) - 10} className="senior-physics-small">F₀={force0N.toFixed(1)} N</text>
      <text x={plot.right} y={yForce(force1N) - 10} textAnchor="end" className="senior-physics-small">F₁={force1N.toFixed(1)} N</text>
      <text x={Math.max(plot.left + 8, x - 42)} y={plot.bottom + 45} className="senior-physics-small">s={format(state.displacement)} m</text>
      <text x="470" y="82" className="senior-physics-small">已扫面积</text>
      <text x="470" y="108" className="linear-force-readout">W={format(state.work)} J</text>
      <text x="470" y="150" className="senior-physics-small">当前动能 K</text>
      <text x="470" y="176" className="linear-force-readout">{format(state.kineticEnergy)} J</text>
      <text x="470" y="218" className="senior-physics-small">速度 v</text>
      <text x="470" y="244" className="linear-force-readout">{format(state.speed)} m/s</text>
      <text x="28" y="322" className="senior-physics-caption">进度 = 位移比例，不是时间；阴影只表示 0≤s≤当前位移 的非负面积。</text>
    </svg>
    <div className="senior-physics-readouts" aria-live="off" data-testid="linear-force-readouts"><div><span>位移 s</span><strong>{format(state.displacement)} m</strong></div><div><span>当前力 F(s)</span><strong>{format(state.forceAtDisplacementN)} N</strong></div><div><span>已扫面积 W</span><strong>{format(state.work)} J</strong></div><div><span>当前动能 K</span><strong>{format(state.kineticEnergy)} J</strong></div><div><span>速度 v</span><strong>{format(state.speed)} m/s</strong></div></div>
    <p className="senior-physics-note">限定恒质量、沿 +x 单向且非负位移、F₀,F₁≥0 的线性净力；不模拟负功、反向运动、多段力或任意函数积分。初速度必须为正，因此不把 F₀=0 且静止的不可自发启动边界误示为可达运动；F₀=F₁ 时图形为矩形。</p>
  </div>;
}
