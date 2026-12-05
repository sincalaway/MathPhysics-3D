import { simpleHarmonicMotionState } from '../lib/simpleHarmonicMotion';
import type { AnimationProps } from './types';

function format(value: number, digits = 3): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(digits);
}
function direction(value: number, positive: string, negative: string, zero: string): string {
  if (Math.abs(value) < 1e-8) return zero;
  return value > 0 ? positive : negative;
}
export default function SimpleHarmonicMotionAnimation({ params, progress }: AnimationProps) {
  const amplitude = params.amplitudeM ?? 0.05;
  const mass = params.massKg ?? 1;
  const spring = params.springConstantNPerM ?? 40;
  const phaseProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = simpleHarmonicMotionState(amplitude, mass, spring, phaseProgress);
  const x = 350 + state.positionM / amplitude * 180;
  const equilibrium = 350;
  const springStart = 75;
  const coils = 12;
  const springPath = Array.from({ length: coils * 2 + 1 }, (_, i) => {
    const px = springStart + i * ((x - springStart) / (coils * 2));
    const py = i === 0 || i === coils * 2 ? 150 : 150 + (i % 2 ? 17 : -17);
    return `${px},${py}`;
  }).join(' ');
  const arrowEnd = x + (state.velocityMPerS / (amplitude * state.angularFrequencyRadPerS || 1)) * 62;
  const accelerationEnd = x + (state.accelerationMPerS2 / (amplitude * state.angularFrequencyRadPerS ** 2 || 1)) * 62;
  const nearestQuarter = Math.round(phaseProgress * 4);
  const isKeyPhase = Math.abs(phaseProgress - nearestQuarter / 4) <= 0.005;
  const keyLabel = nearestQuarter % 4 === 0 ? '最大正位移' : nearestQuarter === 1 ? '平衡位置，向左' : nearestQuarter === 2 ? '最大负位移' : '平衡位置，向右';
  const phaseLabel = !isKeyPhase ? '周期中的相位' : phaseProgress === nearestQuarter / 4 ? keyLabel : `接近${keyLabel}`;
  return (
    <div className="senior-animation-stage shm-stage" role="region" tabIndex={0} aria-label="一维简谐运动图，可横向滚动查看；聚焦后使用左右方向键">
      <svg className="senior-svg shm-svg" viewBox="0 0 700 300" role="img" aria-label={`一维理想水平弹簧质点简谐运动，进度 ${Math.round(phaseProgress * 100)}%，位移 ${format(state.positionM)} 米，速度 ${format(state.velocityMPerS)} 米每秒，加速度 ${format(state.accelerationMPerS2)} 米每二次方秒`}>
        <defs><marker id="shm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker><marker id="shm-acc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker></defs>
        <text x="28" y="27" className="senior-physics-title">一维理想水平弹簧—质点简谐运动</text>
        <line x1="40" y1="205" x2="660" y2="205" className="senior-physics-ground" />
        <line x1={equilibrium} y1="82" x2={equilibrium} y2="218" className="senior-physics-height-guide" />
        <text x={equilibrium - 26} y="238" className="senior-physics-small">平衡位置 x=0</text>
        <line x1="70" y1="215" x2="630" y2="215" className="senior-physics-axis" />
        <text x="620" y="231" className="senior-physics-small">+x</text>
        <polyline points={springPath} fill="none" stroke="#9db4c4" strokeWidth="3" />
        <rect x={x - 25} y="126" width="50" height="48" rx="7" fill="#a299ff" stroke="#e6e0ff" strokeWidth="2" />
        <text x={x} y="155" textAnchor="middle" className="senior-physics-label">m</text>
        {Math.abs(state.velocityMPerS) > 1e-8 ? <line data-testid="shm-velocity-arrow" x1={x} y1="105" x2={arrowEnd} y2="105" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#shm-arrow)" /> : <text x={x - 38} y="101" className="senior-physics-small">v=0</text>}
        {Math.abs(state.accelerationMPerS2) > 1e-8 ? <line data-testid="shm-acceleration-arrow" x1={x} y1="190" x2={accelerationEnd} y2="190" stroke="#edc879" strokeWidth="3" markerEnd="url(#shm-acc-arrow)" /> : <text x={x - 38} y="199" className="senior-physics-small">a=0</text>}
        <text x="82" y="270" className="senior-physics-small">青：v（速度）</text><text x="250" y="270" className="senior-physics-small">黄：a（加速度）</text><text x="438" y="270" className="senior-physics-small">ω=√(k/m)</text>
      </svg>
      <div className="senior-animation-readout shm-readout" data-testid="simple-harmonic-readouts" aria-live="polite">
        <div><span>相位 / 进度</span><strong>{Math.round(phaseProgress * 100)}% · {phaseLabel}</strong></div>
        <div><span>时间 t</span><strong>{format(state.timeS)} s / T={format(state.periodS)} s</strong></div>
        <div><span>位移 x</span><strong>{format(state.positionM)} m · {direction(state.positionM, '向右', '向左', 'x=0')}</strong></div>
        <div><span>速度 v</span><strong>{format(state.velocityMPerS)} m/s · {direction(state.velocityMPerS, '向右', '向左', 'v=0')}</strong></div>
        <div><span>加速度 a</span><strong>{format(state.accelerationMPerS2)} m/s² · {direction(state.accelerationMPerS2, '向右', '向左', 'a=0')}</strong></div>
        <div><span>角频率 ω</span><strong>{format(state.angularFrequencyRadPerS)} rad/s</strong></div>
        <div><span>周期 T</span><strong>{format(state.periodS)} s</strong></div>
      </div>
      <p className="senior-physics-note">进度映射一个周期 t/T；读数 t 为模型时间，不播放真实秒数。窗口到 100% 不表示运动终止。采用 φ=0 最大正位移释放，x=A cos(ωt)、v=−Aω sin(ωt)、a=−ω²x。</p>
    </div>
  );
}
