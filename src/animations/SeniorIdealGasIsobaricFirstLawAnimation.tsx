import { idealGasIsobaricProcess } from '../lib/seniorIdealGasIsobaricFirstLaw';
import type { AnimationProps } from './types';

const clamp = (v: number | undefined, fallback: number, min: number, max: number) =>
  Number.isFinite(v) ? Math.max(min, Math.min(max, v as number)) : fallback;
const fmt = (v: number, d = 2) => (Math.abs(v) < 0.5 * 10 ** -d ? (0).toFixed(d) : v.toFixed(d));

export default function SeniorIdealGasIsobaricFirstLawAnimation({ params, progress }: AnimationProps) {
  const n = clamp(params.amountMol, 0.5, 0.1, 1);
  const pressure = clamp(params.pressureKPa, 100, 50, 200);
  const t1 = clamp(params.initialTemperatureK, 300, 200, 600);
  const t2 = clamp(params.finalTemperatureK, 450, 200, 600);
  const s = idealGasIsobaricProcess(n, pressure, t1, t2, clamp(progress, 0, 0, 1));
  const deltaSign = Math.sign(s.deltaVolumeM3);
  const direction = deltaSign > 0 ? '向右（膨胀）' : deltaSign < 0 ? '向左（压缩）' : '无位移（零变化）';
  const directionKey = deltaSign > 0 ? 'expansion' : deltaSign < 0 ? 'compression' : 'zero';
  const zero = deltaSign === 0;

  // The cylinder has a fixed capacity for visual context; gas width is proportional to absolute V,
  // not normalized so that the two endpoint states fill the whole drawing.
  const cylinder = { left: 54, right: 370, top: 92, bottom: 230 };
  const capacityL = Math.max(s.initial.volumeL, s.final.volumeL) * 1.25;
  const pistonX = (volumeL: number) => cylinder.left + (volumeL / capacityL) * (cylinder.right - cylinder.left);
  const currentPistonX = pistonX(s.current.volumeL);
  const gasWidth = currentPistonX - cylinder.left;

  const plot = { left: 500, right: 900, top: 100, baseline: 350 };
  const volumeMin = Math.min(s.initial.volumeL, s.final.volumeL) * 0.8;
  const volumeMax = Math.max(s.initial.volumeL, s.final.volumeL) * 1.2;
  const volumeX = (volumeL: number) => plot.left + ((volumeL - volumeMin) / (volumeMax - volumeMin)) * (plot.right - plot.left);
  const pressureY = (pKPa: number) => plot.baseline - (pKPa / (pressure * 1.25)) * (plot.baseline - plot.top);
  const xInitial = volumeX(s.initial.volumeL);
  const xFinal = volumeX(s.final.volumeL);
  const xCurrent = volumeX(s.current.volumeL);
  const yPressure = pressureY(pressure);
  const areaX = Math.min(xInitial, xFinal);
  const areaWidth = Math.abs(xFinal - xInitial);
  const areaHeight = plot.baseline - yPressure;
  const arrowId = `isobaric-arrow-${directionKey}`;
  const accessible = `单原子理想气体准静态等压过程，示意图不按真实几何比例。当前温度 ${fmt(s.current.temperatureK, 1)} K，体积 ${fmt(s.current.volumeL, 3)} L，绝对压强 ${fmt(pressure, 2)} kPa。初态到终态${direction}；进度 ${fmt(s.progress * 100, 0)}%。${zero ? '零变化时不显示方向箭头和功面积。' : `p–V 图阴影面积为功的绝对值 ${fmt(Math.abs(s.workBy_J))} J，方向决定 W_by ${s.workBy_J > 0 ? '为正' : '为负'}。`} ΔU=${fmt(s.deltaU_J)} J，系统对外功 W_by=${fmt(s.workBy_J)} J，热量 Q=${fmt(s.heat_J)} J。Q>0 表示吸热，W_by>0 表示系统对外做功。`;

  return (
    <div
      className="senior-physics-stage isobaric-first-law-stage"
      data-testid="isobaric-first-law-stage"
      data-progress={s.progress.toFixed(3)}
      data-current-temperature-k={s.current.temperatureK.toFixed(3)}
      data-current-volume-l={s.current.volumeL.toFixed(6)}
      data-delta-u-j={s.deltaU_J.toFixed(6)}
      data-work-by-j={s.workBy_J.toFixed(6)}
      data-heat-j={s.heat_J.toFixed(6)}
      data-direction={directionKey}
      data-cylinder-capacity-l={capacityL.toFixed(6)}
      data-piston-x={currentPistonX.toFixed(3)}
      data-gas-width={gasWidth.toFixed(3)}
      data-zero-state={String(zero)}
      data-work-area-absolute-j={Math.abs(s.workBy_J).toFixed(6)}
      data-work-area-width={zero ? '0' : areaWidth.toFixed(3)}
      data-work-area-height={zero ? '0' : areaHeight.toFixed(3)}
      tabIndex={0}
      role="region"
      aria-label="等压过程交互舞台；示意图不按真实几何比例；聚焦后使用左右方向键横向滚动"
    >
      <svg className="senior-physics-svg isobaric-first-law-svg" viewBox="0 0 960 430" role="img" aria-label={accessible}>
        <title>{accessible}</title>
        <defs>
          <marker id={arrowId} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#f0c66f" /></marker>
          <pattern id="work-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#f0c66f" strokeWidth="3" opacity=".55" /></pattern>
        </defs>
        <text x="24" y="28" className="senior-physics-title">单原子理想气体：准静态等压过程</text>
        <text x="24" y="50" className="senior-physics-small">封闭横向气缸 · 竖直密封活塞 · n 不变 · p内=p外 · 示意图不按真实几何比例</text>

        <line x1={cylinder.left} y1={cylinder.top} x2={cylinder.right} y2={cylinder.top} stroke="#91a6b7" strokeWidth="4" />
        <line x1={cylinder.left} y1={cylinder.bottom} x2={cylinder.right} y2={cylinder.bottom} stroke="#91a6b7" strokeWidth="4" />
        <line x1={cylinder.left} y1={cylinder.top} x2={cylinder.left} y2={cylinder.bottom} stroke="#91a6b7" strokeWidth="4" />
        <rect data-testid="gas-fill" x={cylinder.left + 4} y={cylinder.top + 4} width={Math.max(0, gasWidth - 8)} height={cylinder.bottom - cylinder.top - 8} fill="rgba(65,164,194,.28)" data-gas-width={gasWidth.toFixed(3)} />
        <line data-testid="vertical-sealing-piston" x1={currentPistonX} y1={cylinder.top - 8} x2={currentPistonX} y2={cylinder.bottom + 8} stroke="#edc879" strokeWidth="10" />
        <line x1={currentPistonX} y1={cylinder.top - 8} x2={currentPistonX} y2="55" stroke="#edc879" strokeWidth="3" />
        <text x="210" y="260" textAnchor="middle" className="senior-physics-small">当前竖直活塞位置 · V={fmt(s.current.volumeL, 3)} L</text>
        <text x="210" y="280" textAnchor="middle" className="senior-physics-small">方向：{direction} · T={fmt(s.current.temperatureK, 1)} K</text>
        <text x="210" y="300" textAnchor="middle" className="senior-physics-caption">封闭气体填充宽度随绝对体积变化</text>

        <line x1={plot.left} y1={plot.baseline} x2={plot.right} y2={plot.baseline} stroke="#91a6b7" strokeWidth="2" />
        <line x1={plot.left} y1={plot.baseline} x2={plot.left} y2={plot.top} stroke="#91a6b7" strokeWidth="2" />
        <text x={plot.left - 12} y={plot.baseline + 18} textAnchor="end" className="senior-physics-small">0</text>
        <text x={plot.left - 12} y={plot.top + 5} textAnchor="end" className="senior-physics-small">{fmt(pressure * 1.25, 0)}</text>
        <text x={plot.left - 12} y={plot.baseline - (plot.baseline - plot.top) / 2 + 5} textAnchor="end" className="senior-physics-small">{fmt(pressure * 0.625, 0)}</text>
        <text x={plot.left - 34} y={plot.top - 12} className="senior-physics-small">p（kPa，绝对）</text>
        <text x={plot.right} y={plot.baseline + 30} textAnchor="end" className="senior-physics-small">V（L）</text>
        <line x1={plot.left} y1={yPressure} x2={plot.right} y2={yPressure} stroke="#77d6c2" strokeDasharray="5 4" />
        {!zero && <rect data-testid="work-area" x={areaX} y={yPressure} width={areaWidth} height={areaHeight} fill="url(#work-hatch)" stroke="#f0c66f" strokeWidth="1.5" aria-label={`功的绝对值面积 ${fmt(Math.abs(s.workBy_J))} J`} />}
        {!zero && <line data-testid="pv-direction-arrow" x1={xInitial} y1={yPressure - 13} x2={xFinal} y2={yPressure - 13} stroke="#f0c66f" strokeWidth="3" markerEnd={`url(#${arrowId})`} />}
        <circle data-testid="initial-state" cx={xInitial} cy={yPressure} r="6" fill="#77d6c2" />
        <circle data-testid="final-state" cx={xFinal} cy={yPressure} r="6" fill="#f29c88" />
        <line x1={xCurrent} y1={yPressure - 8} x2={xCurrent} y2={yPressure + 8} stroke="#fff" strokeWidth="3" />
        <text x={(xInitial + xFinal) / 2} y={yPressure + 48} textAnchor="middle" className="senior-physics-small">{zero ? '零变化：隐藏箭头与阴影' : `阴影面积 = |W_by| = ${fmt(Math.abs(s.workBy_J))} J；${s.workBy_J > 0 ? '膨胀，W_by 为正' : '压缩，W_by 为负'}`}</text>
        <text x="700" y="68" textAnchor="middle" className="senior-physics-small">初态 V₁={fmt(s.initial.volumeL, 3)} L</text>
        <text x="700" y="85" textAnchor="middle" className="senior-physics-small">终态 V₂={fmt(s.final.volumeL, 3)} L</text>
        <text x={plot.left + 130} y={plot.top + 24} className="senior-physics-small">p=常量：W_by=pΔV</text>
        <text x="24" y="410" className="senior-physics-caption">进度 {fmt(s.progress * 100, 0)}% · 方向由初态→终态；面积只表示绝对值，正负由方向决定</text>
      </svg>
      <div className="senior-physics-readouts" data-testid="isobaric-first-law-readouts">
        <div><span>当前 T / V / p</span><strong>{fmt(s.current.temperatureK, 1)} K · {fmt(s.current.volumeL, 3)} L · {fmt(pressure, 2)} kPa</strong></div>
        <div><span>ΔU=3nRΔT/2</span><strong>{fmt(s.deltaU_J)} J</strong></div>
        <div><span>W_by=pΔV（系统对外）</span><strong>{fmt(s.workBy_J)} J</strong></div>
        <div><span>Q=ΔU+W_by=5nRΔT/2</span><strong>{fmt(s.heat_J)} J</strong></div>
      </div>
      <p className="senior-physics-note">模型只限封闭、物质的量 n 不变的单原子理想气体；无摩擦活塞在近机械平衡下取 p内=p外，故这里的 pΔV 与有方向的 p–V 路径适用于该理想准静态过程。阴影面积是功的绝对值，膨胀方向取 W_by&gt;0，压缩方向取 W_by&lt;0；零变化隐藏箭头与阴影。温度用 K、体积 L 先换算为 m³、压强为绝对压强。</p>
    </div>
  );
}
