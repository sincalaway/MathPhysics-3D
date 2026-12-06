import { piecewiseForceWorkState } from '../lib/physics.piecewise-force';
import type { AnimationProps } from './types';

const plot = { left: 68, right: 438, top: 66, bottom: 270 };
const forceLabels = ['F₀', 'F₁', 'F₂', 'F₃'];

function fmt(value: number): string {
  return (Math.abs(value) < 0.0005 ? 0 : value).toFixed(2);
}

function pathNumber(value: number): string {
  return Number(value.toFixed(2)).toString();
}

function areaPolygons(nodes: readonly number[], totalDistanceM: number, actualPositionM: number, yForForce: (force: number) => number) {
  const segmentLengthM = totalDistanceM / 3;
  const xForPosition = (position: number) => plot.left + (position / totalDistanceM) * (plot.right - plot.left);
  const polygons: { key: string; sign: 'positive' | 'negative'; path: string }[] = [];
  const addPolygon = (fromM: number, toM: number, fromForce: number, toForce: number, sign: 'positive' | 'negative') => {
    if (toM <= fromM) return;
    const baseline = yForForce(0);
    const d = `M ${pathNumber(xForPosition(fromM))} ${pathNumber(baseline)} L ${pathNumber(xForPosition(fromM))} ${pathNumber(yForForce(fromForce))} L ${pathNumber(xForPosition(toM))} ${pathNumber(yForForce(toForce))} L ${pathNumber(xForPosition(toM))} ${pathNumber(baseline)} Z`;
    polygons.push({ key: `${polygons.length}-${sign}`, sign, path: d });
  };

  for (let index = 0; index < 3; index += 1) {
    const fromM = index * segmentLengthM;
    const toM = Math.min((index + 1) * segmentLengthM, actualPositionM);
    if (toM <= fromM) break;
    const slope = (nodes[index + 1] - nodes[index]) / segmentLengthM;
    const fromForce = nodes[index];
    const toForce = fromForce + slope * (toM - fromM);
    if (fromForce * toForce < 0) {
      const zeroM = fromM + (toM - fromM) * (-fromForce) / (toForce - fromForce);
      addPolygon(fromM, zeroM, fromForce, 0, fromForce > 0 ? 'positive' : 'negative');
      addPolygon(zeroM, toM, 0, toForce, toForce > 0 ? 'positive' : 'negative');
    } else if (fromForce !== 0 || toForce !== 0) {
      const sign = fromForce + toForce >= 0 ? 'positive' : 'negative';
      addPolygon(fromM, toM, fromForce, toForce, sign);
    }
    if (toM < (index + 1) * segmentLengthM) break;
  }
  return polygons;
}

export default function PiecewiseForceWorkAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const initialSpeed = params.initialSpeed ?? 3;
  const totalDistanceM = params.totalDistanceM ?? 6;
  const forces = [params.force0N ?? 4, params.force1N ?? -2, params.force2N ?? -8, params.force3N ?? -8] as const;
  const state = piecewiseForceWorkState(massKg, initialSpeed, forces, totalDistanceM, progress);
  const forceMin = Math.min(0, ...forces);
  const forceMax = Math.max(0, ...forces);
  const forceSpan = forceMax - forceMin || 2;
  const yForForce = (force: number) => plot.bottom - ((force - forceMin) / forceSpan) * (plot.bottom - plot.top);
  const baselineY = yForForce(0);
  const xForPosition = (position: number) => plot.left + (position / totalDistanceM) * (plot.right - plot.left);
  const nodePositions = forces.map((_, index) => index * totalDistanceM / 3);
  const curvePath = forces.map((force, index) => `${index === 0 ? 'M' : 'L'} ${pathNumber(xForPosition(nodePositions[index]))} ${pathNumber(yForForce(force))}`).join(' ');
  const polygons = areaPolygons(forces, totalDistanceM, state.displacement, yForForce);
  const requestedX = xForPosition(state.requestedDisplacement);
  const actualX = xForPosition(state.displacement);
  const actualY = yForForce(state.forceAtDisplacementN);
  const stopDescription = state.stoppingDisplacement === null
    ? '全程未发生停止'
    : `首个停止位置 ${fmt(state.stoppingDisplacement)} 米${state.stopped ? '，已停止' : '，尚未到达'}`;
  const accessible = `一维三段分段线性变力 F–s 图像。四个共享节点力 ${forces.map((force, index) => `${forceLabels[index]} ${fmt(force)} 牛顿`).join('，')}；总位移 ${fmt(totalDistanceM)} 米；请求位置 ${fmt(state.requestedDisplacement)} 米，实际可达位置 ${fmt(state.displacement)} 米；已扫有符号净功 ${fmt(state.work)} 焦耳，动能 ${fmt(state.kineticEnergy)} 焦耳，速率 ${fmt(state.speed)} 米每秒；${stopDescription}。图像轴下方代表负功。`;
  const forceTickValues = [...new Set([forceMax, 0, forceMin])];

  return <div className="senior-physics-stage piecewise-force-stage" role="region" tabIndex={0} aria-label="分段变力做功示意图，可横向滚动查看；聚焦后使用左右方向键" data-testid="piecewise-force-stage" data-progress={progress.toFixed(2)} data-requested-displacement-m={state.requestedDisplacement.toFixed(3)} data-displacement-m={state.displacement.toFixed(3)} data-work-j={state.work.toFixed(3)} data-kinetic-energy-j={state.kineticEnergy.toFixed(3)} data-speed-ms={state.speed.toFixed(3)} data-stopped={String(state.stopped)} data-stop-m={state.stoppingDisplacement?.toFixed(3) ?? 'none'}>
    <svg className="senior-physics-svg" viewBox="0 0 650 370" role="img" aria-label={accessible}>
      <text x="26" y="28" className="senior-physics-title">一维分段变力 · F–s 有符号面积</text>
      <line x1={plot.left} y1={baselineY} x2={plot.right + 8} y2={baselineY} className="senior-physics-axis" />
      <line x1={plot.left} y1={plot.bottom} x2={plot.right + 8} y2={plot.bottom} className="senior-physics-axis" />
      <line x1={plot.left} y1={plot.bottom} x2={plot.left} y2={plot.top - 8} className="senior-physics-axis" />
      {forceTickValues.map((force) => <g key={`tick-${force}`}><line x1={plot.left - 4} y1={yForForce(force)} x2={plot.right} y2={yForForce(force)} className={force === 0 ? 'piecewise-force-zero-line' : 'piecewise-force-grid'} /><text x={plot.left - 8} y={yForForce(force) + 4} textAnchor="end" className="senior-physics-small">{force.toFixed(1)}</text></g>)}
      {polygons.map((polygon) => <path key={polygon.key} d={polygon.path} className={`piecewise-force-area piecewise-force-area-${polygon.sign}`} data-testid={`piecewise-force-area-${polygon.sign}`} />)}
      <path d={curvePath} className="piecewise-force-curve" data-testid="piecewise-force-curve" />
      {forces.map((force, index) => <circle key={`node-${index}`} cx={xForPosition(nodePositions[index])} cy={yForForce(force)} r="4.5" className="piecewise-force-node" data-testid={`piecewise-force-node-${index}`} />)}
      <line x1={requestedX} y1={plot.top} x2={requestedX} y2={plot.bottom} className="piecewise-force-requested-line" data-testid="piecewise-force-requested-line" />
      {state.stoppingDisplacement !== null && <line x1={xForPosition(state.stoppingDisplacement)} y1={plot.top} x2={xForPosition(state.stoppingDisplacement)} y2={plot.bottom} className="piecewise-force-stop-line" data-testid="piecewise-force-stop-line" />}
      <line x1={actualX} y1={baselineY} x2={actualX} y2={actualY} className="piecewise-force-scan" />
      <circle cx={actualX} cy={actualY} r="5.5" className="piecewise-force-current-point" data-testid="piecewise-force-current-point" />
      <text x={plot.left - 12} y={plot.top - 15} textAnchor="end" className="senior-physics-small">F（N）</text>
      <text x={plot.right + 9} y={plot.bottom + 23} className="senior-physics-small">s（m）</text>
      <text x={plot.left} y={plot.bottom + 23} textAnchor="middle" className="senior-physics-small">0</text>
      <text x={plot.right} y={plot.bottom + 23} textAnchor="middle" className="senior-physics-small">{fmt(totalDistanceM)}</text>
      <text x="470" y="82" className="senior-physics-small">有符号净功 W</text>
      <text x="470" y="105" className="piecewise-force-work-readout">{fmt(state.work)} J</text>
      <text x="470" y="145" className="senior-physics-small">动能 K</text>
      <text x="470" y="168" className="piecewise-force-energy-readout">{fmt(state.kineticEnergy)} J</text>
      <text x="470" y="208" className="senior-physics-small">实际位移</text>
      <text x="470" y="231" className="piecewise-force-position-readout">{fmt(state.displacement)} m</text>
      <text x="470" y="271" className="senior-physics-small">{state.stopped ? '停止边界' : '速率'}</text>
      <text x="470" y="294" className="piecewise-force-speed-readout">{state.stopped ? `s=${fmt(state.displacement)} m` : `${fmt(state.speed)} m/s`}</text>
      <text x="26" y="329" className="senior-physics-caption">绿色/蓝色为正功；紫色为负功。虚线为请求位置，橙线为首次 K=0 停止点。</text>
      <text x="26" y="348" className="senior-physics-caption">进度表示请求位移比例，不是时间；停止后不继续累计不可达区域的功。</text>
    </svg>
    <div className="senior-physics-readouts piecewise-force-readouts" aria-live="off" data-testid="piecewise-force-readouts">
      <div><span>请求位移 s</span><strong>{fmt(state.requestedDisplacement)} m</strong></div>
      <div><span>实际位移</span><strong>{fmt(state.displacement)} m</strong></div>
      <div><span>累计有符号功 W</span><strong>{fmt(state.work)} J</strong></div>
      <div><span>当前动能 K</span><strong>{fmt(state.kineticEnergy)} J</strong></div>
      <div><span>速率 v</span><strong>{fmt(state.speed)} m/s</strong></div>
      <div><span>状态</span><strong>{state.stopped ? `已停止于 ${fmt(state.displacement)} m` : stopDescription}</strong></div>
    </div>
    <p className="senior-physics-note">仅模拟质量恒定、沿 +x 单向的有限三段线性净力；F–s 图像轴上/下的面积分别计正/负功。若累计负功使 K 首次到零，实际位移在该处截断，不模拟反向运动；不扩展任意函数、多段数目、二维轨迹、碰撞或热效应。</p>
  </div>;
}
