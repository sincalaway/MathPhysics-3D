export type SphereVolume = {
  radius: number;
  diameter: number;
  volume: number;
  progress: number;
  currentRadius: number;
  currentVolume: number;
  volumeRatio: number;
};

/**
 * Solid sphere volume and a concentric similar sphere at progress p.
 * Progress scales the radius, so the volume ratio is p^3.
 */
export function sphereVolume(radius: number, progress = 1): SphereVolume {
  if (!Number.isFinite(radius) || radius <= 0) {
    throw new RangeError('球体半径必须为正有限数');
  }
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const volume = (4 * Math.PI * radius ** 3) / 3;
  const volumeRatio = p ** 3;
  return {
    radius,
    diameter: 2 * radius,
    volume,
    progress: p,
    currentRadius: radius * p,
    currentVolume: volume * volumeRatio,
    volumeRatio,
  };
}

export function sphereVolumeFromDiameter(diameter: number): number {
  if (!Number.isFinite(diameter) || diameter <= 0) {
    throw new RangeError('球体直径必须为正有限数');
  }
  return (Math.PI * diameter ** 3) / 6;
}
