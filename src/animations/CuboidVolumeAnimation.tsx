import { Canvas, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import { BoxGeometry, EdgesGeometry } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { cuboidVolume } from '../lib/physics';
import type { AnimationProps } from './types';

function CameraControls() {
  const { camera, gl, invalidate } = useThree();

  useEffect(() => {
    const instance = new OrbitControls(camera, gl.domElement);
    const handleChange = () => invalidate();
    instance.enablePan = false;
    instance.minDistance = 5;
    instance.maxDistance = 17;
    instance.addEventListener('change', handleChange);
    return () => {
      instance.removeEventListener('change', handleChange);
      instance.dispose();
    };
  }, [camera, gl, invalidate]);

  return null;
}

function Cuboid({ params, progress }: { params: Record<string, number>; progress: number }) {
  const length = params.length ?? 4;
  const width = params.width ?? 3;
  const height = params.height ?? 2;
  const currentHeight = height * progress;
  const edges = useMemo(() => new EdgesGeometry(new BoxGeometry(length, height, width), 15), [length, height, width]);
  useEffect(() => () => edges.dispose(), [edges]);

  return (
    <group>
      <mesh>
        <boxGeometry args={[length, height, width]} />
        <meshStandardMaterial color="#50d9bd" transparent opacity={0.34} roughness={0.36} metalness={0.08} />
      </mesh>
      <mesh position={[0, -height / 2 + currentHeight / 2, 0]}>
        <boxGeometry args={[length, Math.max(currentHeight, 0.005), width]} />
        <meshStandardMaterial color="#e9c46a" transparent opacity={0.48} roughness={0.42} />
      </mesh>
      <lineSegments geometry={edges}><lineBasicMaterial color="#b5fff0" /></lineSegments>
    </group>
  );
}

export default function CuboidVolumeAnimation({ params, progress, quality }: AnimationProps) {
  const length = params.length ?? 4;
  const width = params.width ?? 3;
  const height = params.height ?? 2;
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const currentHeight = height * normalizedProgress;
  const currentVolume = cuboidVolume(length, width, currentHeight);
  const targetVolume = cuboidVolume(length, width, height);
  const baseArea = cuboidVolume(length, width, 1);
  const isCube = length === width && width === height;
  const solidName = isCube ? '正方体' : '长方体';
  const dpr: [number, number] = quality === 'low' ? [1, 1] : quality === 'medium' ? [1, 1.4] : [1, 2];

  return (
    <div className="cuboid-stage" role="group" aria-label={`可交互的${solidName}三维模型`}>
      <Canvas
        dpr={dpr}
        frameloop={quality === 'low' ? 'demand' : 'always'}
        camera={{ position: [8, 7, 9], fov: 38 }}
        fallback={<div className="webgl-fallback">当前环境无法启动 WebGL，请调整画质或使用支持 WebGL 的浏览器。</div>}
      >
        <color attach="background" args={['#111d2c']} />
        <ambientLight intensity={1.25} />
        <directionalLight position={[5, 8, 4]} intensity={2.1} />
        <directionalLight position={[-4, 1, -5]} intensity={0.7} color="#818dff" />
        <Cuboid params={params} progress={normalizedProgress} />
        <gridHelper args={[14, 14, '#42536b', '#2c3b50']} position={[0, -height / 2 - 0.04, 0]} />
        <CameraControls />
      </Canvas>
      <span className="scene-label scene-label-overlay">底面：长 × 宽</span>
      <div className="scene-readout" aria-live="polite" data-testid="cuboid-volume-readout">
        <span data-testid="cuboid-solid-name">{solidName} · 底面积 {baseArea.toLocaleString('zh-CN', { maximumFractionDigits: 2 })} cm²</span>
        <span>已累积高度 · {currentHeight.toFixed(1)} / {height.toFixed(1)} cm</span>
        <strong>V(t) = {currentVolume.toLocaleString('zh-CN', { maximumFractionDigits: 2 })} cm³</strong>
        <small>目标体积 V=l×w×h = {targetVolume.toLocaleString('zh-CN', { maximumFractionDigits: 2 })} cm³</small>
        {isCube && <small data-testid="cube-volume-special-case">正方体特例：a={length.toFixed(1)} cm，V=a³={targetVolume.toLocaleString('zh-CN', { maximumFractionDigits: 2 })} cm³</small>}
      </div>
      <p className="scene-hint">拖动旋转 · 滚轮缩放</p>
    </div>
  );
}
