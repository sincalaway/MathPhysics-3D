import { idealGasIsochoricProcess, ISOCHORIC_DEFAULT_VOLUME_L } from '../lib/seniorIdealGasIsochoricFirstLaw';
import type { AnimationProps } from './types';
const clamp = (v: number | undefined, fallback: number, min: number, max: number) => Number.isFinite(v) ? Math.max(min, Math.min(max, v as number)) : fallback;
const fmt = (v: number, d = 2) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d);

export default function SeniorIdealGasIsochoricFirstLawAnimation({ params, progress }: AnimationProps) {
  const n = clamp(params.amountMol, .5, .1, 1);
  const volume = clamp(params.volumeL, ISOCHORIC_DEFAULT_VOLUME_L, 6, 20);
  const t1 = clamp(params.initialTemperatureK, 300, 200, 600);
  const t2 = clamp(params.finalTemperatureK, 450, 200, 600);
  const s = idealGasIsochoricProcess(n, volume, t1, t2, clamp(progress, 0, 0, 1));
  const sign = Math.sign(s.deltaTemperatureK);
  const direction = sign > 0 ? '升温' : sign < 0 ? '降温' : '无变化';
  const directionKey = sign > 0 ? 'heating' : sign < 0 ? 'cooling' : 'zero';
  const zero = sign === 0;
  const box = { left: 70, right: 390, top: 96, bottom: 250 };
  const plot = { left: 510, right: 900, top: 92, bottom: 350 };
  const pressureMax = Math.max(s.initial.pressurePa, s.final.pressurePa) / 1000 * 1.25;
  const pressureY = (pa: number) => plot.bottom - (pa / 1000 / pressureMax) * (plot.bottom - plot.top);
  const yInitial = pressureY(s.initial.pressurePa);
  const yFinal = pressureY(s.final.pressurePa);
  const yCurrent = pressureY(s.current.pressurePa);
  const volumeAxisMax = volume * 1.5;
  const xVolume = plot.left + (plot.right - plot.left) * (volume / volumeAxisMax);
  const accessible = `单原子理想气体等容过程与热力学第一定律。真实刚性密闭容器，体积固定 ${fmt(volume, 3)} L，无移动活塞。当前温度 ${fmt(s.current.temperatureK, 1)} K，绝对压强 ${fmt(s.current.pressurePa / 1000, 2)} kPa；${direction}，进度 ${fmt(s.progress * 100, 0)}%。W_by=0 J，ΔU=${fmt(s.deltaU_J)} J，Q=${fmt(s.heat_J)} J。Q>0 表示吸热；进度是理想化状态插值，不是真实时间。`;
  return <div className="senior-physics-stage isochoric-first-law-stage" data-testid="isochoric-first-law-stage" data-progress={s.progress.toFixed(3)} data-current-temperature-k={s.current.temperatureK.toFixed(3)} data-current-pressure-kpa={(s.current.pressurePa / 1000).toFixed(6)} data-delta-u-j={s.deltaU_J.toFixed(6)} data-work-by-j="0.000000" data-heat-j={s.heat_J.toFixed(6)} data-direction={directionKey} data-zero-state={String(zero)} data-volume-l={volume.toFixed(3)} tabIndex={0} role="region" aria-label="等容过程交互舞台；真实刚性密闭容器；聚焦后使用现有宿主方向键横向查看">
    <svg className="senior-physics-svg isochoric-first-law-svg" viewBox="0 0 960 430" role="img" aria-label={accessible}>
      <title>{accessible}</title>
      <text x="24" y="28" className="senior-physics-title">单原子理想气体：等容过程与热力学第一定律</text>
      <text x="24" y="50" className="senior-physics-small">刚性密闭容器 · 固定 V · n 不变 · 无其他功 · 不显示移动活塞</text>
      <rect x={box.left} y={box.top} width={box.right - box.left} height={box.bottom - box.top} fill="rgba(65,164,194,.22)" stroke="#91a6b7" strokeWidth="5" rx="3" />
      <line x1={box.left + 12} y1={box.top + 12} x2={box.left + 12} y2={box.bottom - 12} stroke="#d2e5ee" strokeWidth="3" />
      <line x1={box.right - 12} y1={box.top + 12} x2={box.right - 12} y2={box.bottom - 12} stroke="#d2e5ee" strokeWidth="3" />
      <circle cx="145" cy="145" r="7" fill="#f0c66f" /><circle cx="225" cy="185" r="6" fill="#f0c66f" /><circle cx="310" cy="140" r="8" fill="#f0c66f" /><circle cx="270" cy="220" r="5" fill="#f0c66f" />
      <text x="230" y="278" textAnchor="middle" className="senior-physics-small">V={fmt(volume, 3)} L（固定）</text>
      <text x="230" y="298" textAnchor="middle" className="senior-physics-small">T={fmt(s.current.temperatureK, 1)} K · p={fmt(s.current.pressurePa / 1000, 2)} kPa</text>
      <text x="230" y="320" textAnchor="middle" className="senior-physics-caption">容器边界不移动；粒子仅作概念示意</text>
      <line x1={plot.left} y1={plot.bottom} x2={plot.right} y2={plot.bottom} stroke="#91a6b7" strokeWidth="2" /><line x1={plot.left} y1={plot.bottom} x2={plot.left} y2={plot.top} stroke="#91a6b7" strokeWidth="2" />
      <text x={plot.left - 12} y={plot.bottom + 18} textAnchor="end" className="senior-physics-small">0</text><text x={plot.left - 12} y={plot.top + 5} textAnchor="end" className="senior-physics-small">{fmt(pressureMax, 0)}</text>
      <text x={plot.left - 32} y={plot.top - 12} className="senior-physics-small">p（kPa，绝对）</text><text x={plot.right} y={plot.bottom + 30} textAnchor="end" className="senior-physics-small">V（L）</text>
      <line data-testid="pv-volume-tick" x1={xVolume} y1={plot.bottom - 4} x2={xVolume} y2={plot.bottom + 5} stroke="#d2e5ee" strokeWidth="2" />
      <text x={xVolume} y={plot.bottom + 19} textAnchor="middle" className="senior-physics-small">{fmt(volume, 1)}</text><text x={plot.right} y={plot.bottom + 19} textAnchor="end" className="senior-physics-small">{fmt(volumeAxisMax, 1)}</text>
      <line data-testid="pv-isochoric-line" x1={xVolume} y1={yInitial} x2={xVolume} y2={yFinal} stroke="#77d6c2" strokeWidth="4" />
      <circle data-testid="initial-state" cx={xVolume} cy={yInitial} r="6" fill="#77d6c2" /><circle data-testid="final-state" cx={xVolume} cy={yFinal} r="6" fill="#f29c88" /><circle data-testid="current-state" cx={xVolume} cy={yCurrent} r="6" fill="#f0c66f" />
      <line x1={xVolume - 10} y1={yCurrent} x2={xVolume + 10} y2={yCurrent} stroke="#fff" strokeWidth="2" />
      <text x={xVolume + 16} y={yInitial - 8} className="senior-physics-small">初态 p₁={fmt(s.initial.pressurePa / 1000, 2)} kPa</text><text x={xVolume + 16} y={yFinal + 18} className="senior-physics-small">终态 p₂={fmt(s.final.pressurePa / 1000, 2)} kPa</text>
      <text x={plot.left + 30} y={plot.top + 28} className="senior-physics-small">V=常量，p/T=常量：ΔV=0，W_by=∫p dV=0</text>
      <text x={plot.left + 20} y={plot.bottom - 26} className="senior-physics-small">{zero ? '零变化：不显示运动方向标记' : `${direction}：只改变 p 与 T，不改变 V`}</text>
      <text x="24" y="410" className="senior-physics-caption">进度 {fmt(s.progress * 100, 0)}% · 状态插值，不表示真实时间；Q&gt;0 吸热</text>
    </svg>
    <div className="senior-physics-readouts" data-testid="isochoric-first-law-readouts"><div><span>当前 T / V / p</span><strong>{fmt(s.current.temperatureK, 1)} K · {fmt(volume, 3)} L · {fmt(s.current.pressurePa / 1000, 2)} kPa</strong></div><div><span>ΔU=3nRΔT/2</span><strong>{fmt(s.deltaU_J)} J</strong></div><div><span>W_by=0（等容）</span><strong>0.00 J</strong></div><div><span>Q=ΔU（第一定律）</span><strong>{fmt(s.heat_J)} J</strong></div></div>
    <p className="senior-physics-note">仅限封闭、n 不变的单原子理想气体、刚性容器、无其他功；一般第一定律不要求准静态，但这里的等容 W_by=0 依赖边界不位移且无其他功。温度用 K、体积用 L 显示并换算为 m³、压强为绝对压强；进度是理想化状态插值而非真实时间。</p>
  </div>;
}
