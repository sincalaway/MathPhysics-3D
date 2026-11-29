import { uniformDistance, uniformSpeed, uniformTime } from '../lib/uniformMotion';
import type { AnimationProps } from './types';

function numberText(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, '');
}

export default function UniformMotionAnimation({ params, progress }: AnimationProps) {
  const speed = Math.max(0, params.speed ?? 6);
  const duration = Math.max(1, params.duration ?? 6);
  const elapsed = duration * Math.min(1, Math.max(0, progress));
  const distance = uniformDistance(speed, elapsed);
  const totalDistance = uniformDistance(speed, duration);
  const trackPercent = totalDistance === 0 ? 0 : Math.min(100, Math.max(0, distance / totalDistance * 100));
  const inferredSpeed = uniformSpeed(distance, elapsed);
  const inferredTime = uniformTime(distance, speed);
  const ticks = Array.from({ length: Math.floor(duration) + 1 }, (_, index) => index);
  const accessibleDescription = `匀速直线运动轨迹：恒定速率 ${numberText(speed)} 米每秒，总时间 ${numberText(duration)} 秒；当前经过 ${numberText(elapsed)} 秒，路程 ${numberText(distance)} 米，公式 s 等于 v 乘 t。`;

  return (
    <div className="motion-stage">
      <div className="motion-sky" role="img" aria-label={accessibleDescription}>
        <div className="motion-sun" aria-hidden="true" />
        <div className="motion-track" aria-hidden="true">
          <div className="motion-track-line" />
          {ticks.map((tick) => (
            <span className="motion-tick" key={tick} style={{ left: `${(tick / duration) * 100}%` }}>
              <i />
              <b>{tick}s</b>
            </span>
          ))}
          <div className="motion-car" style={{ left: `${trackPercent}%` }}>
            <span className="motion-car-window" />
            <span className="motion-wheel motion-wheel--left" />
            <span className="motion-wheel motion-wheel--right" />
          </div>
          <div className="motion-start">0 m</div>
          <div className="motion-end">{numberText(totalDistance)} m</div>
        </div>
      </div>
      <div className="motion-readouts" aria-live="polite">
        <div><span>经过时间 t</span><strong>{numberText(elapsed)} s</strong></div>
        <div><span>速率 v（恒定）</span><strong>{numberText(speed)} m/s</strong></div>
        <div><span>路程 s = vt</span><strong>{numberText(distance)} m</strong></div>
      </div>
      <div className="motion-inference" aria-label="反求关系">
        <span>已知 s、t 反求 v：{inferredSpeed === null ? 't=0，0/0 无法反求' : `${numberText(inferredSpeed)} m/s`}</span>
        <span>已知 s、v 反求 t：{inferredTime === null ? (speed === 0 && distance === 0 ? '0/0，时间不唯一' : 'v=0，无法反求') : `${numberText(inferredTime)} s`}</span>
      </div>
      <p className="motion-caption">进度代表时间；刻度按秒均分，物体始终沿直线同方向匀速移动。单位：(m/s)×s=m。</p>
    </div>
  );
}
