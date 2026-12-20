import { idealGasIsothermalProcess } from '../lib/seniorIdealGasIsothermalFirstLaw';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
const fmt = (value: number, digits = 2) => (Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value).toFixed(digits);

export default function SeniorIdealGasIsothermalFirstLawAnimation({ params, progress }: AnimationProps) {
  const amountMol = clamp(params.amountMol, 0.5, 0.1, 1);
  const temperatureK = clamp(params.temperatureK, 300, 200, 600);
  const initialVolumeL = clamp(params.initialVolumeL, 10, 6, 20);
  const finalVolumeL = clamp(params.finalVolumeL, 15, 6, 20);
  const state = idealGasIsothermalProcess(
    amountMol,
    temperatureK,
    initialVolumeL,
    finalVolumeL,
    clamp(progress, 0, 0, 1),
  );
  const volumeChange = state.final.volumeL - state.initial.volumeL;
  const direction = volumeChange > 0 ? '向右膨胀' : volumeChange < 0 ? '向左压缩' : '无体积变化';
  const directionKey = volumeChange > 0 ? 'expansion' : volumeChange < 0 ? 'compression' : 'zero';
  const zero = volumeChange === 0;
  const heatDirection = state.currentHeat_J > 0 ? 'into-gas' : state.currentHeat_J < 0 ? 'out-of-gas' : 'none';

  const cylinder = { left: 55, right: 410, top: 148, bottom: 285 };
  const capacityL = Math.max(state.initial.volumeL, state.final.volumeL) * 1.25;
  const pistonX = (volumeL: number) => cylinder.left + (volumeL / capacityL) * (cylinder.right - cylinder.left);
  const currentPistonX = pistonX(state.current.volumeL);
  const gasWidth = currentPistonX - cylinder.left;

  const plot = { left: 520, right: 914, top: 112, bottom: 354 };
  const volumeMin = Math.min(state.initial.volumeL, state.final.volumeL) * 0.8;
  const volumeMax = Math.max(state.initial.volumeL, state.final.volumeL) * 1.2;
  const maxPressurePa = Math.max(state.initial.pressurePa, state.final.pressurePa) * 1.25;
  const volumeX = (volumeL: number) => plot.left + ((volumeL - volumeMin) / (volumeMax - volumeMin)) * (plot.right - plot.left);
  const pressureY = (pressurePa: number) => plot.bottom - (pressurePa / maxPressurePa) * (plot.bottom - plot.top);
  const pointAt = (fraction: number) => {
    const volumeL = state.initial.volumeL + (state.final.volumeL - state.initial.volumeL) * fraction;
    const volumeM3 = volumeL / 1000;
    const pressurePa = state.initial.pressurePa * (state.initial.volumeM3 / volumeM3);
    return { volumeL, x: volumeX(volumeL), y: pressureY(pressurePa) };
  };
  const fullPoints = Array.from({ length: 49 }, (_, index) => pointAt(index / 48));
  const fullPath = fullPoints.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
  const currentCount = Math.max(2, Math.ceil(state.progress * 48) + 1);
  const currentPoints = Array.from({ length: currentCount }, (_, index) => pointAt(state.progress * index / (currentCount - 1)));
  const currentPath = currentPoints.map(({ x, y }, index) => `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
  const initialPoint = pointAt(0);
  const finalPoint = pointAt(1);
  const currentPoint = pointAt(state.progress);
  const workAreaPath = `${currentPath} L ${currentPoint.x.toFixed(2)} ${plot.bottom} L ${initialPoint.x.toFixed(2)} ${plot.bottom} Z`;
  const showCurrentWorkArea = !zero && state.currentWorkBy_J !== 0;
  const accessible = `单原子理想气体准静态等温过程，示意图不按真实几何比例。恒定温度 ${fmt(state.current.temperatureK, 1)} K，当前体积 ${fmt(state.current.volumeL, 3)} L，绝对压强 ${fmt(state.current.pressurePa / 1000, 3)} kPa。初态到终态${direction}；进度 ${fmt(state.progress * 100, 0)}%。当前累计系统对外功 ${fmt(state.currentWorkBy_J)} J，当前累计热量 ${fmt(state.currentHeat_J)} J，ΔU=0 J；总功 ${fmt(state.workBy_J)} J、总热量 ${fmt(state.heat_J)} J。Q>0 表示热量进入气体，W_by>0 表示系统对外做功。`;

  return (
    <div
      className="senior-physics-stage isothermal-first-law-stage"
      data-testid="isothermal-first-law-stage"
      data-progress={state.progress.toFixed(3)}
      data-current-temperature-k={state.current.temperatureK.toFixed(3)}
      data-current-volume-l={state.current.volumeL.toFixed(6)}
      data-current-pressure-pa={state.current.pressurePa.toFixed(6)}
      data-delta-u-j={state.deltaU_J.toFixed(6)}
      data-work-by-j={state.workBy_J.toFixed(6)}
      data-current-work-by-j={state.currentWorkBy_J.toFixed(6)}
      data-heat-j={state.heat_J.toFixed(6)}
      data-current-heat-j={state.currentHeat_J.toFixed(6)}
      data-direction={directionKey}
      data-heat-direction={heatDirection}
      data-piston-x={currentPistonX.toFixed(3)}
      data-gas-width={gasWidth.toFixed(3)}
      data-zero-state={String(zero)}
      data-work-area-absolute-j={Math.abs(state.currentWorkBy_J).toFixed(6)}
      data-work-area-width={showCurrentWorkArea ? Math.abs(currentPoint.x - initialPoint.x).toFixed(3) : '0'}
      data-work-area-height={showCurrentWorkArea ? (plot.bottom - Math.min(initialPoint.y, currentPoint.y)).toFixed(3) : '0'}
      tabIndex={0}
      role="region"
      aria-label="等温过程交互舞台；示意图不按真实几何比例；聚焦后使用左右方向键横向滚动"
    >
      <svg className="senior-physics-svg isothermal-first-law-svg" viewBox="0 0 960 450" role="img" aria-label={accessible}>
        <title>{accessible}</title>
        <defs>
          <marker id="isothermal-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#f0c66f" /></marker>
          <pattern id="isothermal-work-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#f0c66f" strokeWidth="3" opacity=".55" /></pattern>
        </defs>
        <text x="24" y="28" className="senior-physics-title">单原子理想气体：准静态等温过程</text>
        <text x="24" y="50" className="senior-physics-small">封闭系统 · n 不变 · T 恒定 · 仅计 p–V 边界功 · 示意图不按真实几何比例</text>

        <rect x="28" y="68" width="430" height="310" rx="18" fill="rgba(119,214,194,.07)" stroke="#77d6c2" strokeDasharray="6 5" />
        <text x="243" y="91" textAnchor="middle" className="senior-physics-small">理想恒温热源 T={fmt(state.current.temperatureK, 1)} K</text>
        {state.currentHeat_J !== 0 && <line data-testid="heat-transfer-arrow" x1="243" y1={heatDirection === 'into-gas' ? 100 : 139} x2="243" y2={heatDirection === 'into-gas' ? 137 : 102} stroke="#77d6c2" strokeWidth="3" markerEnd="url(#isothermal-arrow)" />}
        <text x="243" y="128" textAnchor="middle" className="senior-physics-caption">{heatDirection === 'into-gas' ? 'Q&gt;0：热量进入气体' : heatDirection === 'out-of-gas' ? 'Q&lt;0：热量离开气体' : '当前无热量交换'}</text>
        <line x1={cylinder.left} y1={cylinder.top} x2={cylinder.right} y2={cylinder.top} stroke="#91a6b7" strokeWidth="4" />
        <line x1={cylinder.left} y1={cylinder.bottom} x2={cylinder.right} y2={cylinder.bottom} stroke="#91a6b7" strokeWidth="4" />
        <line x1={cylinder.left} y1={cylinder.top} x2={cylinder.left} y2={cylinder.bottom} stroke="#91a6b7" strokeWidth="4" />
        <rect data-testid="gas-fill" x={cylinder.left + 4} y={cylinder.top + 4} width={Math.max(0, gasWidth - 8)} height={cylinder.bottom - cylinder.top - 8} fill="rgba(65,164,194,.28)" data-gas-width={gasWidth.toFixed(3)} />
        <line data-testid="vertical-sealing-piston" x1={currentPistonX} y1={cylinder.top - 8} x2={currentPistonX} y2={cylinder.bottom + 8} stroke="#edc879" strokeWidth="10" />
        <line x1={currentPistonX} y1={cylinder.top - 8} x2={currentPistonX} y2="112" stroke="#edc879" strokeWidth="3" />
        <text x="230" y="315" textAnchor="middle" className="senior-physics-small">V={fmt(state.current.volumeL, 3)} L · p={fmt(state.current.pressurePa / 1000, 3)} kPa</text>
        <text x="230" y="337" textAnchor="middle" className="senior-physics-small">初态到终态：{direction}</text>
        <text x="230" y="358" textAnchor="middle" className="senior-physics-caption">气体边界移动；热浴维持恒温（理想化）</text>

        <line x1={plot.left} y1={plot.bottom} x2={plot.right} y2={plot.bottom} stroke="#91a6b7" strokeWidth="2" />
        <line x1={plot.left} y1={plot.bottom} x2={plot.left} y2={plot.top} stroke="#91a6b7" strokeWidth="2" />
        <text x={plot.left - 12} y={plot.bottom + 18} textAnchor="end" className="senior-physics-small">0</text>
        <text x={plot.left - 12} y={plot.top + 5} textAnchor="end" className="senior-physics-small">{fmt(maxPressurePa / 1000, 0)}</text>
        <text x={plot.left - 34} y={plot.top - 12} className="senior-physics-small">p（kPa，绝对）</text>
        <text x={plot.right} y={plot.bottom + 28} textAnchor="end" className="senior-physics-small">V（L）</text>
        {showCurrentWorkArea && <path data-testid="work-area" d={workAreaPath} fill="url(#isothermal-work-hatch)" stroke="#f0c66f" strokeWidth="1.5" aria-label={`初态至当前态的累计功绝对值 ${fmt(Math.abs(state.currentWorkBy_J))} J`} />}
        {!zero && <path data-testid="isothermal-pv-curve" d={fullPath} fill="none" stroke="#77d6c2" strokeWidth="3" markerEnd="url(#isothermal-arrow)" />}
        <circle data-testid="initial-state" cx={initialPoint.x} cy={initialPoint.y} r="6" fill="#77d6c2" />
        <circle data-testid="final-state" cx={finalPoint.x} cy={finalPoint.y} r="6" fill="#f29c88" />
        <circle data-testid="current-state" cx={currentPoint.x} cy={currentPoint.y} r="7" fill="#fff" stroke="#183149" strokeWidth="2" />
        <text x={initialPoint.x} y={initialPoint.y - 14} textAnchor="middle" className="senior-physics-small">初态</text>
        <text x={finalPoint.x} y={finalPoint.y - 14} textAnchor="middle" className="senior-physics-small">终态</text>
        <text x="716" y="76" textAnchor="middle" className="senior-physics-small">T={fmt(state.current.temperatureK, 1)} K：pV=nRT=常量</text>
        <text x="716" y="96" textAnchor="middle" className="senior-physics-caption">阴影为初态至当前态的 |W_by|；正负由路径方向决定</text>
        <text x="24" y="425" className="senior-physics-caption">进度 {fmt(state.progress * 100, 0)}% · 当前累计 W_by={fmt(state.currentWorkBy_J)} J · Q={fmt(state.currentHeat_J)} J · ΔU=0</text>
      </svg>
      <div className="senior-physics-readouts" data-testid="isothermal-first-law-readouts">
        <div><span>当前 T / V / p</span><strong>{fmt(state.current.temperatureK, 1)} K · {fmt(state.current.volumeL, 3)} L · {fmt(state.current.pressurePa / 1000, 3)} kPa</strong></div>
        <div><span>累计 W_by（从初态至当前）</span><strong>{fmt(state.currentWorkBy_J)} J</strong></div>
        <div><span>ΔU（等温理想气体）</span><strong>{fmt(state.currentDeltaU_J)} J</strong></div>
        <div><span>累计 Q=当前 W_by</span><strong>{fmt(state.currentHeat_J)} J</strong></div>
      </div>
      <p className="senior-physics-note">准静态 p–V 边界功为 W_by=∫p dV=nRT ln(V₂/V₁)。单原子理想气体 U=3nRT/2，仅由温度决定；T 恒定时 ΔU=0，由 ΔU=Q−W_by 得 Q=W_by。膨胀 W_by&gt;0、Q&gt;0；压缩 W_by&lt;0、Q&lt;0。热浴、路径和面积均为理想化示意，不表示真实传热速率或微观运动。</p>
    </div>
  );
}
