import { freeFallFromRest } from '../lib/freeFall';
import type { AnimationProps } from './types';

const steps = [
  '物体从静止开始，忽略空气阻力。',
  '重力加速度方向竖直向下，大小取 g=9.8 m/s²。',
  '下落距离按 h=½gt² 增长，速度按 v=gt 增大。',
  '讲解进度对应计算用时刻，不是实验计时。',
];

function boundedTime(value: number | undefined): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 4 ? value : 2;
}

function format(value: number): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  const rounded = Math.round((stable + Number.EPSILON) * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/\.?0+$/, '');
}

export default function FreeFallAnimation({ params, progress }: AnimationProps) {
  const targetTimeS = boundedTime(params.timeS);
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const target = freeFallFromRest(targetTimeS);
  const currentTimeS = targetTimeS * fraction;
  const current = freeFallFromRest(currentTimeS);
  const stepIndex = Math.min(steps.length - 1, Math.floor(fraction * steps.length));
  const visualFraction = target.distanceFallenM > 0 ? current.distanceFallenM / target.distanceFallenM : 0;
  const ballY = 76 + Math.max(0, Math.min(1, visualFraction)) * 126;
  const label = `自由落体演示。物体从静止开始，目标时间 ${format(targetTimeS)} 秒；讲解进度 ${Math.round(fraction * 100)}%，对应计算用时刻 ${format(currentTimeS)} 秒；当前下落距离 ${format(current.distanceFallenM)} 米，向下速度 ${format(current.speedMPerS)} 米每秒。取向下为正、g=9.8 米每二次方秒，忽略空气阻力；进度不是实验计时，图形高度不按真实比例。`;

  return (
    <>
      <div className="senior-physics-stage" role="region" aria-label="自由落体示意图">
        <svg className="senior-physics-svg" viewBox="0 0 720 348" role="img" aria-label={label} data-testid="free-fall-svg">
          <defs>
            <marker id="free-fall-arrow" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 0 L 5 10 z" fill="#edc879" />
            </marker>
          </defs>
          <text x="360" y="28" textAnchor="middle" className="senior-physics-title">从静止开始的竖直自由落体</text>
          <line x1="170" y1="76" x2="170" y2="230" stroke="rgba(190,213,239,.35)" strokeWidth="3" strokeDasharray="7 7" />
          <circle cx="170" cy={ballY} r="18" fill="#73c8ff" stroke="#d9f3ff" strokeWidth="2" data-testid="free-fall-object" />
          {current.speedMPerS > 0 && (
            <line data-testid="free-fall-velocity-arrow" x1="224" y1={ballY - 8} x2="224" y2={ballY + 30} stroke="#edc879" strokeWidth="3" markerEnd="url(#free-fall-arrow)" />
          )}
          <text x="240" y={ballY + 8} className="senior-physics-label">v = {format(current.speedMPerS)} m/s</text>
          <line data-testid="free-fall-gravity-arrow" x1="520" y1="60" x2="520" y2="104" stroke="#edc879" strokeWidth="3" markerEnd="url(#free-fall-arrow)" />
          <text x="536" y="84" className="senior-physics-small">g = 9.8 m/s²（向下）</text>
          <text x="360" y="286" textAnchor="middle" className="senior-physics-label">h = ½gt² = {format(current.distanceFallenM)} m（当前进度）</text>
          <text x="360" y="316" textAnchor="middle" className="senior-physics-caption">路径高度仅作示意；箭头只示方向；不表示地面、碰撞或真实时间比例</text>
        </svg>
        <div className="senior-physics-readouts physics-readouts" data-testid="free-fall-readout" aria-live="polite">
          <div><span>目标时间 t</span><strong>{format(targetTimeS)} s</strong></div>
          <div><span>当前下落距离 h</span><strong>{format(current.distanceFallenM)} m</strong></div>
          <div><span>当前速度 v</span><strong>{format(current.speedMPerS)} m/s</strong></div>
        </div>
        <p className="senior-physics-note" data-testid="free-fall-status" role="status">模型限定从静止释放、竖直向下且忽略空气阻力；进度映射到计算用时刻，仅用于讲解，不是实验计时；不模拟地面、碰撞或反弹。</p>
      </div>
      <p className="physics-caption" data-testid="free-fall-step" role="status">讲解步骤 {stepIndex + 1}/{steps.length}：{steps[stepIndex]}</p>
    </>
  );
}
