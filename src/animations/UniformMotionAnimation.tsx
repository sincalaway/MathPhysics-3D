import { uniformDistance } from '../lib/physics';
import type { AnimationProps } from './types';

export default function UniformMotionAnimation({ params, progress }: AnimationProps) {
  const speed = params.speed ?? 6;
  const duration = params.duration ?? 6;
  const elapsed = duration * progress;
  const distance = uniformDistance(speed, elapsed);
  const totalDistance = uniformDistance(speed, duration);
  const trackPercent = totalDistance === 0 ? 0 : Math.min(100, Math.max(0, distance / totalDistance * 100));

  return (
    <div className="motion-stage">
      <div className="motion-sky">
        <div className="motion-sun" aria-hidden="true" />
        <div className="motion-track">
          <div className="motion-track-line" />
          <div className="motion-car" style={{ left: `${trackPercent}%` }} aria-label="正在移动的物体">
            <span className="motion-car-window" />
            <span className="motion-wheel motion-wheel--left" />
            <span className="motion-wheel motion-wheel--right" />
          </div>
          <div className="motion-start">0 m</div>
          <div className="motion-end">{totalDistance.toFixed(1)} m</div>
        </div>
      </div>
      <div className="motion-readouts" aria-live="polite">
        <div><span>经过时间 t</span><strong>{elapsed.toFixed(1)} s</strong></div>
        <div><span>速度 v（恒定）</span><strong>{speed.toFixed(1)} m/s</strong></div>
        <div><span>路程 s = vt</span><strong>{distance.toFixed(1)} m</strong></div>
      </div>
      <p className="motion-caption">进度控制时间；物体移动距离按 s = vt 实时计算。</p>
    </div>
  );
}
