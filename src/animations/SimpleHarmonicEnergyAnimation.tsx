import { simpleHarmonicEnergyState } from '../lib/simpleHarmonicEnergy';
import type { AnimationProps } from './types';

const fmt = (value: number) => (Math.abs(value) < 0.0005 ? 0 : value).toFixed(3);

export default function SimpleHarmonicEnergyAnimation({ params, progress }: AnimationProps) {
  const amplitude = params.amplitudeM ?? 0.05;
  const mass = params.massKg ?? 1;
  const spring = params.springConstantNPerM ?? 40;
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = simpleHarmonicEnergyState(amplitude, mass, spring, p);
  const x = 350 + (amplitude === 0 ? 0 : state.positionM / amplitude * 180);
  const energyFraction = (energy: number) => state.totalEnergyJ > 0 ? energy / state.totalEnergyJ : 0;
  const key = Math.round(p * 4);
  const phaseLabel = amplitude === 0
    ? '平衡位置静止，能量为零'
    : Math.abs(p * 4 - key) < 1e-9
      ? (key % 2 === 0 ? '最大位移，势能最大' : '平衡位置，动能最大')
      : '能量连续转化中';
  const springPath = Array.from({ length: 25 }, (_, i) => `${75 + i * ((x - 25 - 75) / 24)},${150 + (i === 0 || i === 24 ? 0 : i % 2 ? 17 : -17)}`).join(' ');

  return <div className="senior-physics-stage harmonic-energy-stage" role="region" tabIndex={0} aria-label="一维简谐运动能量图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-physics-svg" viewBox="0 0 700 330" role="img" aria-label={`一维水平弹簧质点能量转化示意，进度 ${Math.round(p * 100)}%，位移 ${fmt(state.positionM)} 米，弹性势能 ${fmt(state.elasticPotentialJ)} 焦耳，动能 ${fmt(state.kineticJ)} 焦耳，机械能 ${fmt(state.totalEnergyJ)} 焦耳，周期 ${fmt(state.periodS)} 秒`}>
      <text x="28" y="27" className="senior-physics-title">一维简谐运动：动能与弹性势能</text><line x1="40" y1="205" x2="660" y2="205" className="senior-physics-ground"/><line x1="350" y1="82" x2="350" y2="218" className="senior-physics-height-guide"/><text x="322" y="238" className="senior-physics-small">平衡位置 x=0</text><line x1="75" y1="115" x2="75" y2="185" stroke="#9db4c4" strokeWidth="4"/><polyline points={springPath} fill="none" stroke="#9db4c4" strokeWidth="3"/><rect x={x - 25} y="126" width="50" height="48" rx="7" fill="#a299ff" stroke="#e6e0ff" strokeWidth="2"/><text x={x} y="155" textAnchor="middle" className="senior-physics-label">m</text>
      <text x="70" y="266" className="senior-physics-small">弹簧—质点二维示意（非比例测量）</text><text x="70" y="286" className="senior-physics-small">紫：U=kx²/2　青：K=mv²/2　黄：E=U+K</text>
      <rect x="470" y="54" width={150 * energyFraction(state.totalEnergyJ)} height="12" className="energy-total-bar"/><rect x="470" y="78" width={150 * energyFraction(state.elasticPotentialJ)} height="12" className="energy-potential-bar"/><rect x="470" y="102" width={150 * energyFraction(state.kineticJ)} height="12" className="energy-kinetic-bar"/><text x="628" y="64" className="senior-physics-small">E</text><text x="628" y="88" className="senior-physics-small">U</text><text x="628" y="112" className="senior-physics-small">K</text>
    </svg>
    <div className="senior-physics-readouts harmonic-energy-readouts" data-testid="harmonic-energy-readouts" aria-live="polite"><div><span>相位 / 进度</span><strong>{Math.round(p * 100)}% · {phaseLabel}</strong></div><div><span>位移 x</span><strong>{fmt(state.positionM)} m</strong></div><div><span>弹性势能 U</span><strong>{fmt(state.elasticPotentialJ)} J</strong></div><div><span>动能 K</span><strong>{fmt(state.kineticJ)} J</strong></div><div><span>机械能 E</span><strong>{fmt(state.totalEnergyJ)} J</strong></div><div><span>周期 T</span><strong>{fmt(state.periodS)} s</strong></div></div>
    <p className="senior-physics-note">只观察一个周期；进度到 100% 只是回到同一相位并暂停，不表示运动结束。A=0 时质点在平衡位置静止、E=0，T 仍是模型特征周期。图示用于示意，能量读数由模型计算；非零能量条按当前总能量归一化。</p>
  </div>;
}
