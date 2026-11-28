import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { AnimationType } from '../types/topic';
import type { AnimationProps } from './types';

export const animationRegistry: Record<AnimationType, LazyExoticComponent<ComponentType<AnimationProps>>> = {
  'cuboid-3d': lazy(() => import('./CuboidVolumeAnimation')),
  'function-2d': lazy(() => import('./LinearFunctionAnimation')),
  'quadratic-function-2d': lazy(() => import('./QuadraticFunctionAnimation')),
  'physics-motion': lazy(() => import('./UniformMotionAnimation')),
  'fraction-model-2d': lazy(() => import('./FractionComparisonAnimation').then((module) => ({ default: module.FractionComparisonAnimation }))),
  'decimal-number-line-2d': lazy(() => import('./DecimalNumberLineAnimation').then((module) => ({ default: module.DecimalNumberLineAnimation }))),
  'decimal-place-value-2d': lazy(() => import('./DecimalPlaceValueAnimation').then((module) => ({ default: module.DecimalPlaceValueAnimation }))),
  'decimal-addition-2d': lazy(() => import('./DecimalAdditionAnimation')),
  'decimal-subtraction-2d': lazy(() => import('./DecimalSubtractionAnimation')),
  'ratio-meaning-2d': lazy(() => import('./RatioMeaningAnimation')),
  'rectangle-measure-2d': lazy(() => import('./RectangleMeasureAnimation').then((module) => ({ default: module.RectangleMeasureAnimation }))),
  'triangle-area-2d': lazy(() => import('./TriangleAreaAnimation').then((module) => ({ default: module.TriangleAreaAnimation }))),
  'parallelogram-area-2d': lazy(() => import('./ParallelogramAreaAnimation').then((module) => ({ default: module.ParallelogramAreaAnimation }))),
  'circle-area-rearrangement-2d': lazy(() => import('./CircleAreaAnimation').then((module) => ({ default: module.CircleAreaAnimation }))),
  'circle-circumference-unroll-2d': lazy(() => import('./CircleCircumferenceAnimation').then((module) => ({ default: module.CircleCircumferenceAnimation }))),
  'linear-equation-2d': lazy(() => import('./LinearEquationAnimation')),
  'pythagorean-proof-2d': lazy(() => import('./PythagoreanProofAnimation')),
  'unit-circle-2d': lazy(() => import('./UnitCircleTrigAnimation')),
  'arithmetic-sequence-2d': lazy(() => import('./ArithmeticSequenceAnimation')),
  'density-measure-2d': lazy(() => import('./DensityMeasurementAnimation')),
  'reflection-2d': lazy(() => import('./PlaneMirrorReflectionAnimation')),
  'ohms-law-2d': lazy(() => import('./OhmsLawAnimation')),
  'projectile-motion-2d': lazy(() => import('./HorizontalProjectileAnimation')),
  'newtons-second-law-2d': lazy(() => import('./NewtonsSecondLawAnimation')),
  'mechanical-energy-2d': lazy(() => import('./MechanicalEnergyAnimation')),
  'momentum-conservation-2d': lazy(() => import('./MomentumConservationAnimation')),
  'uniform-circular-motion-2d': lazy(() => import('./UniformCircularMotionAnimation')),
  'uniform-electric-field-2d': lazy(() => import('./UniformElectricFieldAnimation')),
};
