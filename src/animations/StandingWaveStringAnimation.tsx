import { standingWaveDisplacement, standingWaveStringState } from '../lib/standingWaveString';
import type { AnimationProps } from './types';
const fmt = (value: number, digits = 4) => value === 0 ? '0.0000' : value.toFixed(digits);
export default function StandingWaveStringAnimation({ params, progress }: AnimationProps) {
  const length = params.lengthM ?? 1;
  const tension = params.tensionN ?? 40;
  const density = params.linearDensityKgPerM ?? 0.01;
  const amplitude = params.amplitudeM ?? 0.0005;
  const mode = Math.round(params.mode ?? 2);
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = standingWaveStringState(length, tension, density, amplitude, mode, p);
  const left = 62; const right = 638; const baseline = 160; const scale = 45000;
  const points = Array.from({ length: 121 }, (_, i) => {
    const x = length * i / 120; return `${left + (right - left) * i / 120},${baseline - standingWaveDisplacement(state, x) * scale}`;
  }).join(' ');
  const nodes = Array.from({ length: mode + 1 }, (_, i) => left + (right - left) * i / mode);
  const antinodes = Array.from({ length: mode }, (_, i) => left + (right - left) * (i + 0.5) / mode);
  return <div className="senior-physics-stage standing-wave-stage" role="region" tabIndex={0} aria-label="两端固定弦驻波示意图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-physics-svg" viewBox="0 0 700 330" role="img" aria-label={`两端固定弦第 ${mode} 模驻波，${Math.round(p * 100)}%，弦端为节点`}>
      <text x="28" y="27" className="senior-physics-title">均匀弦两端固定 · 单一正常模</text>
      <line x1={left} y1={baseline} x2={right} y2={baseline} className="senior-physics-guide--horizontal" />
      <polyline data-testid="standing-wave-curve" points={points} fill="none" stroke="#70d8c0" strokeWidth="3" />
      {nodes.map((x, i) => <g key={`node-${x}`}><circle data-testid="standing-wave-node" cx={x} cy={baseline} r="5" fill="#edc879" /><text x={x} y="205" textAnchor="middle" className="senior-physics-small">{i === 0 ? '端点' : i === mode ? '端点' : '节点'}</text></g>)}
      {antinodes.map((x, i) => <g key={`antinode-${x}`}><circle data-testid="standing-wave-antinode" cx={x} cy={baseline} r="4" fill="#a299ff" /><text x={x} y="95" textAnchor="middle" className="senior-physics-small">腹 x={(length * (i + 0.5) / mode).toFixed(2)}m</text></g>)}
      <line x1={left} y1="145" x2={left} y2="178" className="senior-physics-ground" /><line x1={right} y1="145" x2={right} y2="178" className="senior-physics-ground" />
      <text x="280" y="250" className="senior-physics-small">黄：节点（含两固定端） · 紫：平衡线上的腹位置 x · 青：瞬时弦形</text>
      <text x="275" y="274" className="senior-physics-caption">A 是每个行波振幅；驻波腹最大振幅为 2A；纵向放大 45000×，视觉非等比例</text>
    </svg>
    <div className="senior-animation-readout standing-wave-readouts" data-testid="standing-wave-readouts" aria-live="polite">
      <div><span>模式 n</span><strong>{mode}</strong></div><div><span>进度 / 时间</span><strong>{Math.round(p * 100)}% · {fmt(state.timeS)} s</strong></div><div><span>波速 v</span><strong>{fmt(state.waveSpeedMPerS)} m/s</strong></div><div><span>波长 λₙ</span><strong>{fmt(state.wavelengthM)} m</strong></div><div><span>频率 fₙ</span><strong>{fmt(state.frequencyHz)} Hz</strong></div><div><span>腹最大振幅</span><strong>{fmt(state.maximumStandingAmplitudeM)} m = 2A</strong></div>
    </div>
    <p className="senior-physics-note">固定端始终是节点；第 n 模有 n 个半波、n+1 个节点和 n 个腹。A=0 时弦静止，节点/腹点仅表示模式位置。进度 0→100% 映射一个周期 T，播放是演示节拍而非实时；n=1…6 仅为展示范围。相邻腹反相，经过 T/2 整体反相；A 为每个行波的振幅，不是驻波腹的最大振幅。纵向位移按 45000× 放大，图形与横向不等比例。</p>
  </div>;
}
