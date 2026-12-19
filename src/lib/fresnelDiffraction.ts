export type FresnelSlitInput = {
  wavelengthM: number;
  slitWidthM: number;
  screenDistanceM: number;
};

export type FresnelSlitState = {
  amplitudeReal: number;
  amplitudeImag: number;
  referenceReal: number;
  referenceImag: number;
  intensity: number;
  fresnelNumber: number;
};

const DEFAULT_SEGMENTS = 1024;

function requireFinitePositive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be a finite positive number`);
}

function validateInput({ wavelengthM, slitWidthM, screenDistanceM }: FresnelSlitInput) {
  requireFinitePositive(wavelengthM, 'wavelengthM');
  requireFinitePositive(slitWidthM, 'slitWidthM');
  requireFinitePositive(screenDistanceM, 'screenDistanceM');
}

function integrateAmplitude(xM: number, input: FresnelSlitInput, segments: number): [number, number] {
  if (!Number.isFinite(xM)) throw new RangeError('xM must be finite');
  validateInput(input);
  if (!Number.isInteger(segments) || segments < 2 || segments % 2 !== 0) throw new RangeError('segments must be an even integer >= 2');
  const { wavelengthM: lambda, slitWidthM: a, screenDistanceM: distance } = input;
  const step = a / segments;
  let real = 0;
  let imag = 0;
  for (let i = 0; i <= segments; i += 1) {
    const xi = -a / 2 + i * step;
    const phase = Math.PI * (xM - xi) ** 2 / (lambda * distance);
    const weight = i === 0 || i === segments ? 1 : i % 2 === 0 ? 2 : 4;
    real += weight * Math.cos(phase);
    imag += weight * Math.sin(phase);
  }
  return [real * step / 3, imag * step / 3];
}

/**
 * Fresnel near/transition field for an infinitely long slit. The displayed
 * intensity is explicitly normalized to the on-axis value at the same λ,a,D:
 * I_norm(x)=|U(x,D)|²/|U(0,D)|². It is not clipped to [0,1].
 */
export function fresnelSlitState(xM: number, input: FresnelSlitInput, segments = DEFAULT_SEGMENTS): FresnelSlitState {
  const [real, imag] = integrateAmplitude(xM, input, segments);
  const [referenceReal, referenceImag] = integrateAmplitude(0, input, segments);
  const referenceMagnitudeSquared = referenceReal ** 2 + referenceImag ** 2;
  if (!(referenceMagnitudeSquared > 0) || !Number.isFinite(referenceMagnitudeSquared)) throw new RangeError('on-axis reference amplitude is invalid');
  return {
    amplitudeReal: real,
    amplitudeImag: imag,
    referenceReal,
    referenceImag,
    intensity: Math.max(0, (real ** 2 + imag ** 2) / referenceMagnitudeSquared),
    fresnelNumber: input.slitWidthM ** 2 / (input.wavelengthM * input.screenDistanceM),
  };
}

export function fresnelNumber(input: FresnelSlitInput) {
  validateInput(input);
  return input.slitWidthM ** 2 / (input.wavelengthM * input.screenDistanceM);
}

export function referenceNormalizedFresnelIntensity(xM: number, input: FresnelSlitInput, segments = DEFAULT_SEGMENTS) {
  return fresnelSlitState(xM, input, segments).intensity;
}

export { integrateAmplitude };
