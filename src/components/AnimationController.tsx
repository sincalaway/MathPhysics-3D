import { Suspense, useEffect, useMemo, useState } from 'react';
import { Gauge, Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { animationRegistry } from '../animations/registry';
import type { Quality } from '../animations/types';
import type { Topic } from '../types/topic';

const qualityLabels: Record<Quality, string> = { low: '低', medium: '中', high: '高' };

function numberText(value: number, step = 1): string {
  const precision = step < 1 ? Math.min(6, (String(step).split('.')[1] ?? '').length) : 0;
  const formatted = value.toFixed(precision);
  return precision === 0 ? formatted : formatted.replace(/\.?0+$/, '');
}

function handleAnimationViewportKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  const stage = event.target;
  if (!(stage instanceof HTMLElement) || !stage.matches('.senior-animation-stage, .senior-physics-stage')) return;

  const maxScrollLeft = stage.scrollWidth - stage.clientWidth;
  if (maxScrollLeft <= 0) return;
  const direction = event.key === 'ArrowRight' ? 1 : -1;
  const nextScrollLeft = Math.max(0, Math.min(maxScrollLeft, stage.scrollLeft + direction * 80));
  if (nextScrollLeft === stage.scrollLeft) return;

  event.preventDefault();
  stage.scrollLeft = nextScrollLeft;
}

export function AnimationController({ topic }: { topic: Topic }) {
  const initialParams = useMemo(() => Object.fromEntries(topic.parameters.map((parameter) => [parameter.key, parameter.initial])), [topic]);
  const [params, setParams] = useState<Record<string, number>>(initialParams);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState<Quality>('medium');
  const Animation = animationRegistry[topic.animationType];

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 1) {
          setPlaying(false);
          return 1;
        }
        return Math.min(1, current + 0.008 * speed);
      });
    }, 50);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  const togglePlayback = () => {
    if (!playing && progress >= 1) setProgress(0);
    setPlaying((value) => !value);
  };

  const reset = () => {
    setPlaying(false);
    setProgress(0);
    setParams(initialParams);
    setSpeed(1);
  };

  return (
    <section className="experiment-card" aria-labelledby="experiment-heading">
      <div className="experiment-heading">
        <div>
          <span className="eyebrow"><span className="live-dot" /> INTERACTIVE MODEL</span>
          <h2 id="experiment-heading">动态演示</h2>
        </div>
        <div className="quality-control" role="group" aria-label="画质">
          <Gauge size={15} aria-hidden="true" />
          {(['low', 'medium', 'high'] as Quality[]).map((level) => (
            <button key={level} type="button" className={quality === level ? 'quality-button is-active' : 'quality-button'} aria-pressed={quality === level} onClick={() => setQuality(level)}>
              {qualityLabels[level]}
            </button>
          ))}
        </div>
      </div>

      <div className="animation-viewport" onKeyDown={handleAnimationViewportKeyDown}>
        <Suspense fallback={<div className="loading-state">正在加载此演示…</div>}>
          <Animation params={params} progress={progress} quality={quality} />
        </Suspense>
      </div>

      <div className="playback-controls">
        <div className="playback-buttons">
          <button className="play-button" type="button" onClick={togglePlayback} aria-label={playing ? '暂停动画' : '播放动画'}>
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <button className="icon-button" type="button" onClick={reset} aria-label="重置动画和参数"><RotateCcw size={17} /></button>
          <span className="playback-label">{playing ? '演示进行中' : '准备就绪'}</span>
        </div>
        <label className="speed-control">
          <span>{topic.animationType === 'hookes-law-2d' ? '播放速度' : topic.animationType === 'mechanical-power-2d' || topic.animationType === 'mechanical-efficiency-2d' || topic.animationType === 'object-buoyancy-condition-2d' || topic.animationType === 'electric-power-energy-2d' || topic.animationType === 'sound-wave-relation-2d' || topic.animationType === 'sound-intensity-level-2d' || topic.animationType === 'atmospheric-pressure-2d' || topic.animationType === 'fixed-pulley-2d' ? '讲解速度' : topic.animationType === 'mechanical-work-2d' ? '播放速度' : '速度'}</span>
          <select aria-label={topic.animationType === 'hookes-law-2d' ? '播放速度' : topic.animationType === 'mechanical-power-2d' || topic.animationType === 'mechanical-efficiency-2d' || topic.animationType === 'object-buoyancy-condition-2d' || topic.animationType === 'electric-power-energy-2d' || topic.animationType === 'sound-wave-relation-2d' || topic.animationType === 'sound-intensity-level-2d' || topic.animationType === 'atmospheric-pressure-2d' || topic.animationType === 'fixed-pulley-2d' ? '讲解速度' : '播放速度'} value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={1.5}>1.5×</option>
            <option value={2}>2×</option>
          </select>
        </label>
      </div>

      <label className="timeline-control">
          <span>{topic.animationType === 'mechanical-work-2d' || topic.animationType === 'hookes-law-2d' ? '位移进度' : topic.animationType === 'mechanical-power-2d' || topic.animationType === 'mechanical-efficiency-2d' || topic.animationType === 'object-buoyancy-condition-2d' || topic.animationType === 'electric-power-energy-2d' || topic.animationType === 'refraction-2d' || topic.animationType === 'sound-wave-relation-2d' || topic.animationType === 'sound-intensity-level-2d' || topic.animationType === 'atmospheric-pressure-2d' || topic.animationType === 'fixed-pulley-2d' ? '讲解进度' : '时间进度'}</span>
        <input aria-label="动画进度" type="range" min="0" max="1" step="0.01" value={progress} onChange={(event) => { setProgress(Number(event.target.value)); setPlaying(false); }} style={{ '--range-progress': `${progress * 100}%` } as React.CSSProperties} />
        <output>{Math.round(progress * 100)}%</output>
      </label>

      <div className="parameter-panel">
        <div className="parameter-heading"><SlidersHorizontal size={16} /><span>调整参数</span><small>画面与计算同步变化</small></div>
        <div className="parameter-grid">
          {topic.parameters.map((parameter) => (
            <div className="parameter-control" key={parameter.key}>
              <span className="parameter-label" id={`parameter-label-${parameter.key}`}>{parameter.label}</span>
              <span className="parameter-value">{parameter.choices?.find((choice) => choice.value === (params[parameter.key] ?? parameter.initial))?.label ?? numberText(params[parameter.key] ?? parameter.initial, parameter.step)} {parameter.unit && <small>{parameter.unit}</small>}</span>
              {parameter.choices ? (
                <div className="parameter-choice-group" role="group" aria-labelledby={`parameter-label-${parameter.key}`}>
                  {parameter.choices.map((choice) => (
                    <button
                      key={choice.value}
                      type="button"
                      className={`parameter-choice-button${(params[parameter.key] ?? parameter.initial) === choice.value ? ' is-active' : ''}`}
                      aria-pressed={(params[parameter.key] ?? parameter.initial) === choice.value}
                      onClick={() => setParams((current) => ({ ...current, [parameter.key]: choice.value }))}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <input
                    id={`parameter-${parameter.key}`}
                    aria-label={parameter.label}
                    type="range"
                    min={parameter.min}
                    max={parameter.max}
                    step={parameter.step}
                    value={params[parameter.key] ?? parameter.initial}
                    onChange={(event) => setParams((current) => ({ ...current, [parameter.key]: Number(event.target.value) }))}
                    style={{ '--range-progress': `${(((params[parameter.key] ?? parameter.initial) - parameter.min) / (parameter.max - parameter.min)) * 100}%` } as React.CSSProperties}
                  />
                  <span className="range-endpoints"><small>{numberText(parameter.min)}</small><small>{numberText(parameter.max)} {parameter.unit}</small></span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
