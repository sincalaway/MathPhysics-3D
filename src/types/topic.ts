import { z } from 'zod';

export const AnimationTypeSchema = z.enum([
  'cuboid-3d',
  'right-cylinder-volume-3d',
  'right-cylinder-surface-area-3d',
  'right-cone-volume-3d',
  'right-cone-surface-area-3d',
  'sphere-volume-3d',
  'sphere-surface-area-3d',
  'regular-triangular-prism-3d',
  'regular-tetrahedron-3d',
  'square-pyramid-volume-surface-area-3d',
  'square-pyramid-parallel-section-3d',
  'senior-square-pyramid-circumsphere-2d',
  'senior-square-pyramid-insphere-2d',
  'function-2d',
  'quadratic-function-2d',
  'exponential-function-2d',
  'physics-motion',
  'fraction-model-2d',
  'decimal-number-line-2d',
  'junior-number-line-addition',
  'junior-number-line-subtraction',
  'junior-linear-inequality',
  'junior-linear-system-elimination',
  'junior-inverse-proportional-function',
  'junior-similar-triangle-proportions',
  'junior-acute-angle-trigonometry',
  'junior-congruent-triangle-correspondence',
  'junior-rational-multiplication-sign',
  'junior-combine-like-terms',
  'junior-common-factor',
  'junior-monomial-multiply-polynomial',
  'junior-binomial-multiply-binomial',
  'junior-difference-of-squares',
  'junior-binomial-square',
  'junior-rational-division',
  'junior-real-number-line',
  'decimal-place-value-2d',
  'decimal-addition-2d',
  'decimal-subtraction-2d',
  'decimal-integer-multiplication-2d',
  'decimal-decimal-multiplication-2d',
  'decimal-integer-division-2d',
  'ratio-meaning-2d',
  'proportion-2d',
  'map-scale-2d',
  'ratio-allocation-2d',
  'percent-meaning-2d',
  'percent-of-quantity-2d',
  'percent-rate-2d',
  'percent-change-2d',
  'successive-percent-change-2d',
  'whole-from-percent-2d',
  'average-2d',
  'simple-bar-chart-2d',
  'simple-line-chart-2d',
  'rectangle-measure-2d',
  'triangle-area-2d',
  'parallelogram-area-2d',
  'circle-area-rearrangement-2d',
  'circle-circumference-unroll-2d',
  'linear-equation-2d',
  'pythagorean-proof-2d',
  'unit-circle-2d',
  'arithmetic-sequence-2d',
  'geometric-sequence-2d',
  'plane-vector-dot-product-2d',
  'complex-plane-2d',
  'ellipse-standard-form-2d',
  'ellipse-eccentricity-2d',
  'ellipse-focus-directrix-2d',
  'hyperbola-standard-form-2d',
  'hyperbola-eccentricity-2d',
  'hyperbola-focus-directrix-2d',
  'parabola-standard-form-2d',
  'parabola-latus-rectum-2d',
  'parabola-tangent-2d',
  'parabola-normal-2d',
  'parabola-normals-from-point-2d',
  'parabola-tangents-from-point-2d',
  'quadratic-secant-tangent-2d',
  'classical-probability-die-2d',
  'complementary-events-die-2d',
  'die-union-probability-2d',
  'senior-conditional-probability-urn-2d',
  'independent-events-coin-tosses-2d',
  'two-fair-coin-heads-binomial-2d',
  'two-fair-coin-heads-variance-2d',
  'three-fair-coin-heads-binomial-2d',
  'three-fair-coin-heads-expected-value-2d',
  'three-fair-coin-heads-variance-2d',
  'three-fair-coin-heads-cumulative-2d',
  'geometric-first-head-2d',
  'negative-binomial-second-head-2d',
  'senior-hypergeometric-urn-red-count-2d',
  'senior-hypergeometric-urn-red-count-expected-value-2d',
  'senior-hypergeometric-urn-red-count-variance-2d',
  'fair-die-expected-value-2d',
  'fair-die-variance-standard-deviation-2d',
  'fair-two-dice-sum-distribution-2d',
  'fair-two-dice-sum-cumulative-2d',
  'fair-two-dice-sum-expected-value-2d',
  'fair-two-dice-sum-variance-2d',
  'density-measure-2d',
  'reflection-2d',
  'plane-mirror-image-2d',
  'converging-lens-real-image-2d',
  'converging-lens-virtual-image-2d',
  'diverging-lens-image-2d',
  'ohms-law-2d',
  'series-parallel-circuit-2d',
  'mixed-series-parallel-circuit-2d',
  'archimedes-buoyancy-2d',
  'object-buoyancy-condition-2d',
  'floating-equilibrium-2d',
  'communicating-vessels-2d',
  'electric-power-energy-2d',
  'joule-heating-2d',
  'specific-heat-2d',
  'thermal-equilibrium-mixing-2d',
  'latent-heat-of-fusion-2d',
  'linear-thermal-expansion-2d',
  'hookes-law-2d',
  'spring-elastic-potential-energy-2d',
  'echo-distance-2d',
  'sound-wave-relation-2d',
  'sound-intensity-level-2d',
  'atmospheric-pressure-2d',
  'refraction-2d',
  'liquid-pressure-2d',
  'solid-pressure-2d',
  'lever-balance-2d',
  'mechanical-work-2d',
  'work-energy-theorem-2d',
  'linear-force-work-2d',
  'piecewise-force-work-2d',
  'rough-incline-work-2d',
  'photoelectric-effect-2d',
  'senior-compton-scattering-2d',
  'young-double-slit-2d',
  'single-slit-diffraction-2d',
  'fresnel-single-slit-diffraction-2d',
  'senior-brewster-angle-2d',
  'senior-malus-law-2d',
  'senior-diffraction-grating-2d',
  'senior-vacuum-plane-wave-2d',
  'senior-transverse-string-traveling-wave-2d',
  'senior-ideal-gas-state-equation-2d',
  'senior-ideal-gas-pressure-rms-speed-2d',
  'senior-maxwell-boltzmann-speed-distribution-2d',
  'senior-ideal-gas-isobaric-first-law-2d',
  'senior-ideal-gas-isochoric-first-law-2d',
  'senior-ideal-gas-isothermal-first-law-2d',
  'senior-ideal-gas-adiabatic-first-law-2d',
  'universal-gravitation-2d',
  'senior-doppler-effect-2d',
  'mechanical-power-2d',
  'mechanical-efficiency-2d',
  'projectile-motion-2d',
  'newtons-second-law-2d',
  'mechanical-energy-2d',
  'momentum-conservation-2d',
  'elastic-collision-1d',
  'impulse-momentum-1d',
  'uniform-circular-motion-2d',
  'uniform-electric-field-2d',
  'uniform-electric-potential-2d',
  'uniform-magnetic-field-particle-2d',
  'senior-uniform-field-induction-2d',
  'senior-motional-emf-2d',
  'senior-ac-generator-2d',
  'senior-ideal-transformer-2d',
  'senior-ideal-rl-energizing-2d',
  'senior-ideal-rl-discharging-2d',
  'senior-ideal-lc-oscillation-2d',
  'senior-underdamped-series-rlc-oscillation-2d',
  'senior-series-rlc-resonance-2d',
  'senior-critical-overdamped-series-rlc-response-2d',
  'senior-parallel-plate-capacitor-energy-2d',
  'senior-rc-charging-2d',
  'senior-rc-discharging-2d',
  'simple-harmonic-motion-2d',
  'damped-harmonic-motion-2d',
  'simple-harmonic-energy-2d',
  'simple-pendulum-2d',
  'finite-pendulum-2d',
  'standing-wave-string-2d',
  'magnetic-wire-force-2d',
  'movable-pulley-2d',
  'fixed-pulley-2d',
  'pulley-system-2d',
  'kinetic-friction-2d',
  'static-friction-2d',
  'newtons-first-law-2d',
  'junior-newtons-second-law-2d',
  'newtons-third-law-2d',
  'junior-gravity-weight-2d',
  'free-fall-2d',
  'vertical-upward-throw-2d',
  'vertical-upward-descent-2d',
]);
export type AnimationType = z.infer<typeof AnimationTypeSchema>;

export const PracticeExerciseSchema = z.object({
  id: z.string().min(1),
  prompt: z.string().min(1),
  answer: z.string().min(1),
  explanation: z.string().min(1),
});

export const ParameterSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  min: z.number(),
  max: z.number(),
  step: z.number().positive(),
  initial: z.number(),
  unit: z.string(),
  choices: z.array(z.object({ value: z.number(), label: z.string().min(1) })).min(2).optional(),
  visibleWhen: z.union([
    z.object({ parameterKey: z.string().min(1), value: z.number() }),
    z.array(z.object({ parameterKey: z.string().min(1), value: z.number() })).min(1),
  ]).optional(),
}).superRefine((parameter, context) => {
  if (parameter.max <= parameter.min) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: '参数最大值必须大于最小值', path: ['max'] });
  }
  if (parameter.initial < parameter.min || parameter.initial > parameter.max) {
    context.addIssue({ code: z.ZodIssueCode.custom, message: '参数初始值必须位于范围内', path: ['initial'] });
  }
  if (parameter.choices) {
    const values = parameter.choices.map((choice) => choice.value);
    if (new Set(values).size !== values.length) {
      context.addIssue({ code: z.ZodIssueCode.custom, message: '离散参数选项值不能重复', path: ['choices'] });
    }
    if (parameter.choices.some((choice) => !Number.isFinite(choice.value)
      || choice.value < parameter.min || choice.value > parameter.max
      || Math.abs((choice.value - parameter.min) / parameter.step - Math.round((choice.value - parameter.min) / parameter.step)) > 1e-9)) {
      context.addIssue({ code: z.ZodIssueCode.custom, message: '离散参数选项必须位于范围内并符合步长', path: ['choices'] });
    }
    if (!values.includes(parameter.initial)) {
      context.addIssue({ code: z.ZodIssueCode.custom, message: '离散参数初始值必须对应一个选项', path: ['initial'] });
    }
  }
});

export const TopicSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  subject: z.enum(['math', 'physics']),
  stage: z.enum(['primary', 'junior', 'senior', 'demo']),
  grade: z.string().min(1),
  chapter: z.string().min(1),
  formulaLatex: z.string().min(1),
  summary: z.string().min(1),
  variables: z.array(z.object({ symbol: z.string().min(1), name: z.string().min(1), unit: z.string() })).min(1),
  conditions: z.array(z.string().min(1)).min(1),
  derivation: z.array(z.string().min(1)).min(1),
  parameters: z.array(ParameterSchema),
  animationType: AnimationTypeSchema,
  difficulty: z.enum(['基础', '进阶', '拓展']),
  examples: z.array(z.object({ prompt: z.string().min(1), answer: z.string().min(1), explanation: z.string().min(1) })),
  exercises: z.array(PracticeExerciseSchema),
  relatedTopics: z.array(z.string()),
  curriculumTags: z.array(z.string()),
  textbookVersions: z.array(z.string()),
  sources: z.array(z.object({ label: z.string().min(1), url: z.string().url().optional(), note: z.string().optional() })),
  reviewStatus: z.enum(['draft', 'checked', 'verified']),
  lastReviewed: z.string().nullable(),
}).superRefine((topic, context) => {
  const parametersByKey = new Map(topic.parameters.map((parameter) => [parameter.key, parameter]));
  topic.parameters.forEach((parameter, index) => {
    const conditions = parameter.visibleWhen ? (Array.isArray(parameter.visibleWhen) ? parameter.visibleWhen : [parameter.visibleWhen]) : [];
    conditions.forEach((condition, conditionIndex) => {
      if (condition.parameterKey === parameter.key) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: '参数不能依赖自身控制显隐', path: ['parameters', index, 'visibleWhen', conditionIndex] });
        return;
      }
      const controller = parametersByKey.get(condition.parameterKey);
      if (!controller) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: '显隐条件引用的参数不存在', path: ['parameters', index, 'visibleWhen', conditionIndex, 'parameterKey'] });
        return;
      }
      if (!controller.choices?.some((choice) => choice.value === condition.value)) {
        context.addIssue({ code: z.ZodIssueCode.custom, message: '显隐条件必须匹配控制参数的离散选项', path: ['parameters', index, 'visibleWhen', conditionIndex, 'value'] });
      }
    });
  });
});

export type Topic = z.infer<typeof TopicSchema>;
export type TopicParameter = Topic['parameters'][number];
