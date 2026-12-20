export type GratingOrderRegime = 'propagating' | 'grazing' | 'non-propagating';

export type GratingOrderState = {
  order: number;
  sineTheta: number;
  thetaRad: number | null;
  angleDeg: number | null;
  regime: GratingOrderRegime;
};

function requireFinitePositive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a finite positive number`);
  }
}

function requireInteger(value: number, name: string) {
  if (!Number.isSafeInteger(value)) throw new RangeError(`${name} must be a safe integer`);
}

/** Grating spacing d (m) from g evenly spaced lines per millimeter. */
export function gratingSpacingM(linesPerMm: number) {
  requireFinitePositive(linesPerMm, 'linesPerMm');
  return 1e-3 / linesPerMm;
}

/** Principal maximum for normal incidence: d sin(theta_m) = m lambda. */
export function gratingOrder(order: number, linesPerMm: number, wavelengthNm: number): GratingOrderState {
  requireInteger(order, 'order');
  const spacingM = gratingSpacingM(linesPerMm);
  requireFinitePositive(wavelengthNm, 'wavelengthNm');
  const sineTheta = order * wavelengthNm * 1e-9 / spacingM;
  const magnitude = Math.abs(sineTheta);

  if (magnitude > 1) {
    if (magnitude <= 1 + 1e-12) {
      const sign = Math.sign(sineTheta);
      return { order, sineTheta, thetaRad: sign * Math.PI / 2, angleDeg: sign * 90, regime: 'grazing' };
    }
    return { order, sineTheta, thetaRad: null, angleDeg: null, regime: 'non-propagating' };
  }
  if (magnitude === 1) {
    const sign = Math.sign(sineTheta);
    return { order, sineTheta, thetaRad: sign * Math.PI / 2, angleDeg: sign * 90, regime: 'grazing' };
  }
  const thetaRad = Math.asin(sineTheta);
  return { order, sineTheta, thetaRad, angleDeg: thetaRad * 180 / Math.PI, regime: 'propagating' };
}

function spacingToWavelengthRatio(linesPerMm: number, wavelengthNm: number) {
  const spacingM = gratingSpacingM(linesPerMm);
  requireFinitePositive(wavelengthNm, 'wavelengthNm');
  return spacingM / (wavelengthNm * 1e-9);
}

function isIntegerWithinPrecision(value: number) {
  const nearest = Math.round(value);
  return Math.abs(value - nearest) <= 1e-12 * Math.max(1, Math.abs(value));
}

/** Largest positive order strictly inside ±90°, so it intersects a finite plane screen. */
export function maximumFiniteScreenOrder(linesPerMm: number, wavelengthNm: number) {
  const ratio = spacingToWavelengthRatio(linesPerMm, wavelengthNm);
  if (isIntegerWithinPrecision(ratio)) return Math.max(0, Math.round(ratio) - 1);
  return Math.max(0, Math.floor(ratio));
}

/** Largest positive order allowed by |sin(theta)| <= 1; this includes a grazing order. */
export function maximumGeometricOrder(linesPerMm: number, wavelengthNm: number) {
  const ratio = spacingToWavelengthRatio(linesPerMm, wavelengthNm);
  if (isIntegerWithinPrecision(ratio)) return Math.max(0, Math.round(ratio));
  return Math.max(0, Math.floor(ratio));
}

/** Normalized N-slit interference factor for equal, coherent, equally spaced ideal slits. */
export function normalizedGratingIntensity(thetaRad: number, linesPerMm: number, wavelengthNm: number, slitCount: number) {
  if (!Number.isFinite(thetaRad)) throw new RangeError('thetaRad must be finite');
  const spacingM = gratingSpacingM(linesPerMm);
  requireFinitePositive(wavelengthNm, 'wavelengthNm');
  requireInteger(slitCount, 'slitCount');
  if (slitCount < 1) throw new RangeError('slitCount must be at least 1');

  const alpha = Math.PI * spacingM * Math.sin(thetaRad) / (wavelengthNm * 1e-9);
  const nearestPrincipalMaximum = Math.round(alpha / Math.PI) * Math.PI;
  if (Math.abs(alpha - nearestPrincipalMaximum) <= 1e-12 * Math.max(1, Math.abs(alpha))) return 1;
  const ratio = Math.sin(slitCount * alpha) / (slitCount * Math.sin(alpha));
  return Math.max(0, Math.min(1, ratio * ratio));
}

/** Local angular dispersion d(theta)/d(lambda), in rad/m; undefined at/over grazing. */
export function localAngularDispersionRadPerM(order: number, linesPerMm: number, wavelengthNm: number) {
  const state = gratingOrder(order, linesPerMm, wavelengthNm);
  if (state.regime !== 'propagating' || state.thetaRad === null) return null;
  const cosine = Math.cos(state.thetaRad);
  if (cosine <= 1e-12) return null;
  return order / (gratingSpacingM(linesPerMm) * cosine);
}

/** Exact angular separation for the same order at two wavelengths, not a local approximation. */
export function angularSeparationDeg(order: number, linesPerMm: number, wavelengthA_nm: number, wavelengthB_nm: number) {
  const stateA = gratingOrder(order, linesPerMm, wavelengthA_nm);
  const stateB = gratingOrder(order, linesPerMm, wavelengthB_nm);
  if (stateA.regime === 'non-propagating' || stateB.regime === 'non-propagating'
    || stateA.angleDeg === null || stateB.angleDeg === null) return null;
  return Math.abs(stateB.angleDeg - stateA.angleDeg);
}
