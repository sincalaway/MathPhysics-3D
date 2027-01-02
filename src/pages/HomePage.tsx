import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, BarChart3, Box, Calculator, Circle, CircleDot, FunctionSquare, Gauge, LineChart, Scale, Search, Sparkles, Square, Thermometer, Triangle, Waypoints, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { topicIndex } from '../data/topic-index';
import { primaryMathGrades } from '../data/primary-math/curriculum';
import { juniorMathGrades } from '../data/junior-math/curriculum';
import { seniorMathDirectory } from '../data/senior-math/curriculum';
import { searchTopics } from '../lib/search';
import { DeferredFormulaPreview } from '../components/DeferredFormulaPreview';
import { PieChart } from 'lucide-react';
import { useLearningStore } from '../stores/learningStore';
import type { AnimationType } from '../types/topic';
import type { TopicIndexEntry } from '../data/topic-index';

type Filter = 'all' | 'math' | 'physics' | 'favorites' | 'completed';
const icons: Record<AnimationType, typeof Box> = {
  'cuboid-3d': Box,
  'right-cylinder-volume-3d': Circle,
  'right-cylinder-surface-area-3d': Circle,
  'right-cone-volume-3d': Circle,
  'right-cone-surface-area-3d': Circle,
  'sphere-volume-3d': Circle,
  'sphere-surface-area-3d': Circle,
  'regular-triangular-prism-3d': Circle,
  'regular-tetrahedron-3d': Triangle,
  'square-pyramid-volume-surface-area-3d': Triangle,
  'senior-square-pyramid-circumsphere-2d': Circle,
  'senior-square-pyramid-insphere-2d': Circle,
  'square-pyramid-parallel-section-3d': Triangle,
  'senior-square-pyramid-slicing-integral-2d': Triangle,
  'average-2d': Square,
  'simple-bar-chart-2d': Square,
  'double-bar-chart-2d': Square,
  'scaled-pictograph-2d': Square,
  'simple-likelihood-2d': Circle,
  'probability-from-relative-frequency-2d': CircleDot,
  'simple-line-chart-2d': LineChart,
  'primary-dot-plot-2d': CircleDot,
  'primary-histogram-2d': BarChart3,
  'primary-stem-and-leaf-2d': BarChart3,
  'primary-box-plot-2d': BarChart3,
  'primary-median-2d': BarChart3,
  'primary-mode-2d': BarChart3,
  'primary-frequency-table-2d': BarChart3,
  'primary-range-2d': BarChart3,
  'primary-interquartile-range-2d': BarChart3,
  'primary-mean-absolute-deviation-2d': BarChart3,
  'senior-sample-variance-standard-deviation-2d': BarChart3,
  'primary-angle-classification-2d': Waypoints,
  'primary-angle-complementary-supplementary-2d': Waypoints,
  'senior-sample-mean-standard-error-2d': BarChart3,
  'senior-riemann-sums-linear-area-2d': FunctionSquare,
  'primary-variance-standard-deviation-2d': BarChart3,
  'primary-pie-chart-2d': PieChart,
  'function-2d': FunctionSquare,
  'quadratic-function-2d': FunctionSquare,
  'exponential-function-2d': FunctionSquare,
  'physics-motion': Waypoints,
  'fraction-model-2d': Circle,
  'fraction-comparison-different-denominators-2d': Calculator,
  'fraction-addition-same-denominator-2d': Calculator,
  'fraction-addition-different-denominators-2d': Calculator,
  'fraction-subtraction-same-denominator-2d': Calculator,
  'fraction-subtraction-different-denominators-2d': Calculator,
  'equivalent-fractions-2d': Calculator,
  'fraction-simplification-2d': Calculator,
  'fraction-multiplication-area-2d': Calculator,
  'integer-times-proper-fraction-2d': Calculator,
  'proper-fraction-divided-by-integer-2d': Calculator,
  'improper-fraction-mixed-number-2d': Calculator,
  'primary-number-composition-2d': Calculator,
  'decimal-number-line-2d': Waypoints,
  'junior-number-line-addition': Waypoints,
  'junior-number-line-subtraction': Waypoints,
  'junior-linear-inequality': Waypoints,
  'junior-linear-system-elimination': Calculator,
  'junior-inverse-proportional-function': FunctionSquare,
  'junior-similar-triangle-proportions': Triangle,
  'junior-acute-angle-trigonometry': Triangle,
  'junior-inscribed-central-angle': Circle,
  'junior-perpendicular-chord-bisector': Circle,
  'junior-circle-tangent-radius-perpendicular': Circle,
  'junior-circle-tangent-segments-equal': Circle,
  'junior-congruent-triangle-correspondence': Triangle,
  'junior-parallelogram-opposite-sides': Square,
  'junior-vertical-angles-equal': Waypoints,
  'junior-alternate-interior-angles-equal': Waypoints,
  'junior-corresponding-angles-equal': Waypoints,
  'junior-same-side-interior-angles-supplementary': Waypoints,
  'junior-triangle-interior-angle-sum': Triangle,
  'junior-rational-multiplication-sign': Calculator,
  'junior-combine-like-terms': Calculator,
  'junior-common-factor': Calculator,
  'junior-monomial-multiply-polynomial': Calculator,
  'junior-binomial-multiply-binomial': Calculator,
  'junior-difference-of-squares': Calculator,
  'junior-binomial-square': Calculator,
  'junior-rational-division': Calculator,
  'junior-real-number-line': Waypoints,
  'decimal-place-value-2d': Waypoints,
  'decimal-addition-2d': FunctionSquare,
  'decimal-addition-thousandths-2d': Calculator,
  'decimal-subtraction-2d': FunctionSquare,
  'decimal-subtraction-thousandths-2d': Calculator,
  'decimal-integer-multiplication-2d': Calculator,
  'decimal-integer-multiplication-thousandths-2d': Calculator,
  'decimal-decimal-multiplication-2d': Square,
  'decimal-integer-division-2d': Calculator,
  'ratio-meaning-2d': Circle,
  'map-scale-2d': Scale,
  'primary-length-unit-conversion-2d': Scale,
  'ratio-allocation-2d': Scale,
  'three-part-ratio-allocation-2d': Scale,
  'percent-meaning-2d': Circle,
  'percent-of-quantity-2d': Circle,
  'percent-rate-2d': Circle,
  'percent-change-2d': Circle,
  'whole-from-percent-2d': Circle,
  'successive-percent-change-2d': Circle,
  'rectangle-measure-2d': Square,
  'triangle-area-2d': Triangle,
  'parallelogram-area-2d': Square,
  'trapezoid-area-2d': Triangle,
  'primary-angle-measurement-protractor-2d': Scale,
  'circle-area-rearrangement-2d': Circle,
  'circle-circumference-unroll-2d': CircleDot,
  'linear-equation-2d': FunctionSquare,
  'pythagorean-proof-2d': Triangle,
  'unit-circle-2d': Circle,
  'arithmetic-sequence-2d': FunctionSquare,
  'geometric-sequence-2d': FunctionSquare,
  'plane-vector-dot-product-2d': Waypoints,
  'complex-plane-2d': Waypoints,
  'ellipse-standard-form-2d': Circle,
  'ellipse-eccentricity-2d': CircleDot,
  'ellipse-focus-directrix-2d': CircleDot,
  'hyperbola-standard-form-2d': Waypoints,
  'hyperbola-eccentricity-2d': Waypoints,
  'hyperbola-focus-directrix-2d': Waypoints,
  'parabola-standard-form-2d': Waypoints,
  'parabola-latus-rectum-2d': Waypoints,
  'parabola-tangent-2d': Waypoints,
  'parabola-normal-2d': Waypoints,
  'parabola-normals-from-point-2d': Waypoints,
  'parabola-tangents-from-point-2d': Waypoints,
  'quadratic-secant-tangent-2d': FunctionSquare,
  'classical-probability-die-2d': CircleDot,
  'complementary-events-die-2d': CircleDot,
  'die-union-probability-2d': CircleDot,
  'senior-conditional-probability-urn-2d': CircleDot,
  'independent-events-coin-tosses-2d': CircleDot,
  'two-fair-coin-heads-binomial-2d': CircleDot,
  'two-fair-coin-heads-variance-2d': CircleDot,
  'three-fair-coin-heads-binomial-2d': CircleDot,
  'three-fair-coin-heads-expected-value-2d': CircleDot,
  'three-fair-coin-heads-variance-2d': CircleDot,
  'three-fair-coin-heads-cumulative-2d': LineChart,
  'geometric-first-head-2d': CircleDot,
  'negative-binomial-second-head-2d': CircleDot,
  'senior-hypergeometric-urn-red-count-2d': CircleDot,
  'senior-hypergeometric-urn-red-count-expected-value-2d': CircleDot,
  'senior-hypergeometric-urn-red-count-variance-2d': CircleDot,
  'fair-die-expected-value-2d': CircleDot,
  'fair-die-variance-standard-deviation-2d': CircleDot,
  'fair-two-dice-sum-distribution-2d': CircleDot,
  'fair-two-dice-sum-cumulative-2d': LineChart,
  'fair-two-dice-sum-expected-value-2d': CircleDot,
  'fair-two-dice-sum-variance-2d': CircleDot,
  'density-measure-2d': Box,
  'reflection-2d': Waypoints,
  'plane-mirror-image-2d': Waypoints,
  'converging-lens-real-image-2d': Waypoints,
  'converging-lens-virtual-image-2d': Waypoints,
  'diverging-lens-image-2d': Waypoints,
  'refraction-2d': Waypoints,
  'ohms-law-2d': Zap,
  'series-parallel-circuit-2d': Zap,
  'mixed-series-parallel-circuit-2d': Zap,
  'archimedes-buoyancy-2d': Box,
  'object-buoyancy-condition-2d': Scale,
  'floating-equilibrium-2d': Scale,
  'communicating-vessels-2d': Gauge,
  'electric-power-energy-2d': Gauge,
  'joule-heating-2d': Gauge,
  'specific-heat-2d': Gauge,
  'thermal-equilibrium-mixing-2d': Thermometer,
  'latent-heat-of-fusion-2d': Thermometer,
  'linear-thermal-expansion-2d': Thermometer,
  'hookes-law-2d': Waypoints,
  'spring-elastic-potential-energy-2d': Waypoints,
  'echo-distance-2d': Waypoints,
  'sound-wave-relation-2d': Waypoints,
  'senior-doppler-effect-2d': Waypoints,
  'senior-compton-scattering-2d': Waypoints,
  'single-slit-diffraction-2d': Waypoints,
  'fresnel-single-slit-diffraction-2d': Waypoints,
  'senior-brewster-angle-2d': Waypoints,
  'senior-malus-law-2d': Waypoints,
  'young-double-slit-2d': Waypoints,
  'sound-intensity-level-2d': Waypoints,
  'liquid-pressure-2d': Gauge,
  'atmospheric-pressure-2d': Gauge,
  'solid-pressure-2d': Gauge,
  'lever-balance-2d': Scale,
  'mechanical-work-2d': Scale,
  'work-energy-theorem-2d': Scale,
  'linear-force-work-2d': Scale,
  'piecewise-force-work-2d': Scale,
  'rough-incline-work-2d': Scale,
  'photoelectric-effect-2d': Zap,
  'universal-gravitation-2d': Scale,
  'mechanical-power-2d': Gauge,
  'mechanical-efficiency-2d': Gauge,
  'movable-pulley-2d': Waypoints,
  'fixed-pulley-2d': Waypoints,
  'pulley-system-2d': Waypoints,
  'kinetic-friction-2d': Waypoints,
  'static-friction-2d': Waypoints,
  'projectile-motion-2d': Waypoints,
  'newtons-second-law-2d': Zap,
  'junior-newtons-second-law-2d': Zap,
  'mechanical-energy-2d': Circle,
  'momentum-conservation-2d': Waypoints,
  'elastic-collision-1d': Waypoints,
  'impulse-momentum-1d': Waypoints,
  'uniform-circular-motion-2d': Circle,
  'uniform-electric-field-2d': Zap,
  'uniform-electric-potential-2d': Zap,
  'uniform-magnetic-field-particle-2d': Zap,
  'senior-uniform-field-induction-2d': Zap,
  'senior-motional-emf-2d': Zap,
  'senior-ac-generator-2d': Zap,
  'senior-ideal-transformer-2d': Zap,
  'senior-ideal-rl-energizing-2d': Zap,
  'senior-ideal-rl-discharging-2d': Zap,
  'senior-ideal-lc-oscillation-2d': Zap,
  'senior-underdamped-series-rlc-oscillation-2d': Zap,
  'senior-parallel-plate-capacitor-energy-2d': Zap,
  'senior-parallel-plate-field-energy-density-2d': Zap,
  'senior-coulombs-law-2d': Zap,
  'senior-point-charge-electric-field-2d': Zap,
  'senior-point-charge-electric-potential-energy-2d': Zap,
  'senior-point-charge-potential-difference-2d': Zap,
  'senior-two-point-charge-electric-potential-superposition-2d': Zap,
  'senior-two-point-charge-electric-field-superposition-2d': Zap,
  'senior-rc-charging-2d': Zap,
  'senior-rc-discharging-2d': Zap,
  'simple-harmonic-motion-2d': Waypoints,
  'damped-harmonic-motion-2d': Waypoints,
  'simple-harmonic-energy-2d': Waypoints,
  'simple-pendulum-2d': Waypoints,
  'finite-pendulum-2d': Waypoints,
  'standing-wave-string-2d': Waypoints,
  'magnetic-wire-force-2d': Zap,
  'newtons-first-law-2d': Waypoints,
  'newtons-third-law-2d': Waypoints,
  'junior-gravity-weight-2d': Scale,
  'free-fall-2d': Waypoints,
  'vertical-upward-throw-2d': ArrowUp,
  'vertical-upward-descent-2d': ArrowDown,
  'proportion-2d': Calculator,
  'senior-series-rlc-resonance-2d': LineChart,
  'senior-critical-overdamped-series-rlc-response-2d': Zap,
  'senior-diffraction-grating-2d': LineChart,
  'senior-vacuum-plane-wave-2d': Zap,
  'senior-transverse-string-traveling-wave-2d': Waypoints,
  'senior-ideal-gas-state-equation-2d': Thermometer,
  'senior-ideal-gas-pressure-rms-speed-2d': Thermometer,
  'senior-maxwell-boltzmann-speed-distribution-2d': LineChart,
  'senior-ideal-gas-isothermal-first-law-2d': Thermometer,
  'senior-ideal-gas-adiabatic-first-law-2d': Thermometer,
  'senior-ideal-gas-isobaric-first-law-2d': Thermometer,
  'senior-ideal-gas-isochoric-first-law-2d': Thermometer,
};
const animationLabels: Record<AnimationType, string> = {
  'cuboid-3d': '3D 体积模型',
  'right-cylinder-volume-3d': '直圆柱底面积与体积',
  'right-cylinder-surface-area-3d': '直圆柱侧面积与表面积',
  'right-cone-volume-3d': '直圆锥体积与三分之一关系',
  'right-cone-surface-area-3d': '直圆锥侧面积与表面积',
  'sphere-volume-3d': '实心球体积与半径三次方关系',
  'sphere-surface-area-3d': '球面表面积与半径平方关系',
  'regular-triangular-prism-3d': '正三棱柱体积、侧面积与表面积',
  'regular-tetrahedron-3d': '正四面体棱长、高、表面积与体积',
  'square-pyramid-volume-surface-area-3d': '正四棱锥体积、侧面积与总表面积',
  'senior-square-pyramid-circumsphere-2d': '正四棱锥外接球',
  'senior-square-pyramid-insphere-2d': '正四棱锥内切球',
  'square-pyramid-parallel-section-3d': '正四棱锥平行底面的正方形截面',
  'senior-square-pyramid-slicing-integral-2d': '正四棱锥截面积积分推导体积',
  'average-2d': '算术平均数均分示意图',
  'simple-bar-chart-2d': '分类数据条形统计图',
  'double-bar-chart-2d': '比较两班固定分类数据的双条形统计图',
  'scaled-pictograph-2d': '读图例并比较分类数量的象形统计图',
  'simple-likelihood-2d': '固定四格转盘上的可能、必然与不可能',
  'probability-from-relative-frequency-2d': '有限记录相对频率与概率估计',
  'simple-line-chart-2d': '按时间观察数据变化的折线图',
  'primary-dot-plot-2d': '在数轴上读取重复数值的点图',
  'primary-histogram-2d': '按等宽区间读取数值频数的直方图',
  'primary-stem-and-leaf-2d': '按位分组并读取固定整数记录的茎叶图',
  'primary-box-plot-2d': '由五数概括画出箱与须的箱线图',
  'primary-median-2d': '排序后读取中位数',
  'primary-mode-2d': '统计频数并识别固定整数记录的众数',
  'primary-frequency-table-2d': '按整数值升序统计频数并核对记录总数',
  'primary-range-2d': '找出固定整数记录的最大值与最小值并计算极差',
  'primary-interquartile-range-2d': '按两半中位数约定计算 Q₃−Q₁ 的中间一半跨度',
  'primary-mean-absolute-deviation-2d': '先求算术平均数，再平均每条固定记录到它的绝对距离',
  'senior-sample-variance-standard-deviation-2d': '固定整数样本的样本方差与样本标准差',
  'senior-sample-mean-standard-error-2d': '固定整数样本的样本均值标准误估计',
  'senior-riemann-sums-linear-area-2d': '用左右矩形和逼近 y=x 的曲边面积',
  'primary-variance-standard-deviation-2d': '平均平方偏差得到方差，再开平方得到标准差',
  'primary-pie-chart-2d': '表示固定分类数据整体份额的扇形统计图',
  'function-2d': '2D 函数图像',
  'quadratic-function-2d': '二次函数图像与参数',
  'exponential-function-2d': '指数函数增长与衰减图像',
  'physics-motion': '运动过程模拟',
  'fraction-model-2d': '分数条形模型',
  'fraction-comparison-different-denominators-2d': '异分母分数先通分再比较',
  'fraction-addition-same-denominator-2d': '同一整体的同分母分数相加',
  'fraction-addition-different-denominators-2d': '异分母分数先通分再相加',
  'fraction-subtraction-same-denominator-2d': '同一整体的同分母分数相减',
  'fraction-subtraction-different-denominators-2d': '异分母分数先通分再相减',
  'equivalent-fractions-2d': '同一整体的等值分数等分示意',
  'fraction-simplification-2d': '分子和分母同除最大公因数的约分示意',
  'fraction-multiplication-area-2d': '两个分数相乘的矩形面积模型',
  'integer-times-proper-fraction-2d': '整数乘正真分数的重复等组模型',
  'proper-fraction-divided-by-integer-2d': '正真分数平均分给正整数份的等分模型',
  'improper-fraction-mixed-number-2d': '假分数与带分数的分组互化模型',
  'primary-number-composition-2d': '20 以内数的十和个位组成',
  'decimal-number-line-2d': '小数数轴定位',
  'junior-number-line-addition': '数轴上的有理数加法',
  'junior-number-line-subtraction': '数轴上的有理数减法',
  'junior-rational-multiplication-sign': '有理数乘法的符号法则',
  'junior-combine-like-terms': '合并同类项：分类后合并系数',
  'junior-common-factor': '提取公因式：最大公约数与最低指数',
  'junior-monomial-multiply-polynomial': '单项式乘多项式：逐项分配与汇总',
  'junior-binomial-multiply-binomial': '两个二项式相乘：四次分配与合并同类项',
  'junior-difference-of-squares': '平方差公式：共轭二项式中间项相消',
  'junior-binomial-square': '完全平方公式：交叉项同号合并',
  'junior-rational-division': '有理数除法：除以数等于乘倒数',
  'junior-real-number-line': '实数的分类与数轴表示',
  'decimal-place-value-2d': '小数位值与百分之一',
  'decimal-addition-2d': '小数加法数位对齐与进位',
  'decimal-addition-thousandths-2d': '固定三位小数的千分位连续进位加法',
  'decimal-subtraction-2d': '小数减法数位对齐与退位',
  'decimal-subtraction-thousandths-2d': '固定三位小数的千分位连续退位减法',
  'decimal-integer-multiplication-2d': '小数转化为整数乘法模型',
  'decimal-integer-multiplication-thousandths-2d': '固定三位小数的小数乘整数逐列进位',
  'decimal-decimal-multiplication-2d': '小数乘法 10×10 面积格',
  'decimal-integer-division-2d': '小数除以整数的百分位竖式',
  'ratio-meaning-2d': '比的意义与比值',
  'proportion-2d': '比例的基本性质与解比例',
  'map-scale-2d': '比例尺距离与单位换算示意图',
  'primary-length-unit-conversion-2d': '长度单位等值换算示意图',
  'ratio-allocation-2d': '总量按份数比分配',
  'three-part-ratio-allocation-2d': '总量按三部分份数比分配',
  'percent-meaning-2d': '百分数的意义与百分格模型',
  'percent-of-quantity-2d': '整体的百分之几',
  'percent-rate-2d': '比较量与基准量百分率',
  'percent-change-2d': '百分比增加与减少',
  'whole-from-percent-2d': '已知百分率反求基准量',
  'successive-percent-change-2d': '连续两次百分比变化',
  'rectangle-measure-2d': '面积格点演示',
  'triangle-area-2d': '三角形拼接推导',
  'parallelogram-area-2d': '剪拼面积转化',
  'trapezoid-area-2d': '梯形面积对角线分解',
  'primary-angle-measurement-protractor-2d': '量角器刻度与射线演示',
  'primary-angle-classification-2d': '比较 90°基准并识别角的类别',
  'primary-angle-complementary-supplementary-2d': '分别绘制两角并比较 90°与 180°的和',
  'circle-area-rearrangement-2d': '圆面积扇形重排',
  'circle-circumference-unroll-2d': '圆周长展开与直径比较',
  'linear-equation-2d': '等式变形步骤',
  'junior-linear-inequality': '一元一次不等式与数轴解集',
  'junior-linear-system-elimination': '二元一次方程组相加消元与检验',
  'junior-inverse-proportional-function': '反比例函数图像、象限与渐近线',
  'junior-similar-triangle-proportions': '相似三角形对应边成比例并求未知边',
  'junior-acute-angle-trigonometry': '直角三角形中 sin、cos、tan 的边比',
  'junior-inscribed-central-angle': '同圆中圆周角等于圆心角的一半',
  'junior-perpendicular-chord-bisector': '过圆心且垂直弦的直径平分弦',
  'junior-circle-tangent-radius-perpendicular': '切线在切点处垂直于半径',
  'junior-circle-tangent-segments-equal': '同一圆外一点引出的两条切线段相等',
  'junior-congruent-triangle-correspondence': '按全等书写顺序识别对应顶点、边和角',
  'junior-parallelogram-opposite-sides': '平行四边形对边相等的 ASA 证明',
  'junior-vertical-angles-equal': '两条相交直线的对顶角与平角证明',
  'junior-alternate-interior-angles-equal': '平行线被截线所截时内错角相等',
  'junior-corresponding-angles-equal': '平行线被截线所截时同位角相等',
  'junior-same-side-interior-angles-supplementary': '平行线被截线所截时同旁内角互补',
  'junior-triangle-interior-angle-sum': '三角形三个内角和为 180° 的平行线辅助证明',
  'pythagorean-proof-2d': '勾股面积证明',
  'unit-circle-2d': '单位圆与正弦曲线',
  'arithmetic-sequence-2d': '数列项与配对求和',
  'geometric-sequence-2d': '等比数列项与变化类型',
  'plane-vector-dot-product-2d': '平面向量坐标与数量积',
  'complex-plane-2d': '复平面、共轭与模长',
  'ellipse-standard-form-2d': '椭圆标准方程与焦点性质',
  'ellipse-eccentricity-2d': '椭圆离心率与扁圆程度',
  'ellipse-focus-directrix-2d': '椭圆焦点—准线距离比与离心率',
  'hyperbola-standard-form-2d': '双曲线标准方程、焦点与渐近线',
  'hyperbola-eccentricity-2d': '双曲线离心率与半轴比变化',
  'hyperbola-focus-directrix-2d': '双曲线焦点—准线距离比与离心率',
  'parabola-standard-form-2d': '抛物线标准方程、焦点与准线',
  'parabola-latus-rectum-2d': '标准抛物线通径端点与长度',
  'parabola-tangent-2d': '标准抛物线切线方程与切点参数',
  'parabola-normal-2d': '标准抛物线法线方程与切点参数',
  'parabola-normals-from-point-2d': '给定平面点作抛物线的法线',
  'parabola-tangents-from-point-2d': '给定点作标准抛物线切线',
  'quadratic-secant-tangent-2d': '二次函数割线趋近切线与导数',
  'classical-probability-die-2d': '公平六面骰与等可能事件的古典概率',
  'complementary-events-die-2d': '公平骰事件与补事件的概率关系',
  'die-union-probability-2d': '公平骰两事件并集与概率加法',
  'senior-conditional-probability-urn-2d': '无放回抽球的条件概率',
  'independent-events-coin-tosses-2d': '两次公平投掷中的独立事件',
  'two-fair-coin-heads-binomial-2d': '两次公平抛硬币正面次数的二项分布',
  'two-fair-coin-heads-variance-2d': '两次公平抛硬币正面次数的方差与标准差',
  'three-fair-coin-heads-binomial-2d': '三次公平抛硬币正面次数的二项分布',
  'three-fair-coin-heads-expected-value-2d': '三次独立公平抛硬币正面次数的理论期望值',
  'three-fair-coin-heads-variance-2d': '三次独立公平抛硬币正面次数的理论方差与标准差',
  'three-fair-coin-heads-cumulative-2d': '三次独立公平抛硬币正面次数的累积分布阶梯图',
  'geometric-first-head-2d': '公平硬币首次正面等待时间的几何分布',
  'negative-binomial-second-head-2d': '公平硬币第二次正面等待时间的负二项分布',
  'senior-hypergeometric-urn-red-count-2d': '无放回抽球中红球数的超几何分布',
  'senior-hypergeometric-urn-red-count-expected-value-2d': '无放回抽球红球数的理论期望值',
  'senior-hypergeometric-urn-red-count-variance-2d': '无放回抽球红球数的方差与标准差',
  'fair-die-expected-value-2d': '公平六面骰的离散期望值与概率加权平均',
  'fair-die-variance-standard-deviation-2d': '公平六面骰的理论方差与标准差',
  'fair-two-dice-sum-distribution-2d': '两枚公平骰点数和的离散概率分布',
  'fair-two-dice-sum-cumulative-2d': '两枚公平骰点数和的累积分布阶梯图',
  'fair-two-dice-sum-expected-value-2d': '两枚公平骰点数和的理论期望值与加权贡献',
  'fair-two-dice-sum-variance-2d': '两枚公平骰点数和的理论方差与标准差',
  'density-measure-2d': '天平与排水法测密度',
  'reflection-2d': '平面镜光路与法线',
  'plane-mirror-image-2d': '平面镜成像光路与物像对称',
  'converging-lens-real-image-2d': '凸透镜焦外成实像的三条主光线',
  'converging-lens-virtual-image-2d': '凸透镜焦内成虚像与反向延长线',
  'diverging-lens-image-2d': '凹透镜发散光路与正立缩小虚像',
  'refraction-2d': '折射光路、法线与斯涅尔定律',
  'ohms-law-2d': '简单电路与电流计算',
  'series-parallel-circuit-2d': '串联与并联电路关系',
  'mixed-series-parallel-circuit-2d': '串联与并联组合的混联电路',
  'archimedes-buoyancy-2d': '排开液体重量与浮力',
  'object-buoyancy-condition-2d': '完全浸没物体的浮沉初始判据',
  'floating-equilibrium-2d': '漂浮与悬浮的静态平衡条件',
  'communicating-vessels-2d': '连通器液面平衡与静液压强',
  'electric-power-energy-2d': '电功率、电能与恒定欧姆负载',
  'joule-heating-2d': '焦耳定律与电流的热效应',
  'specific-heat-2d': '比热容与温度变化',
  'thermal-equilibrium-mixing-2d': '同种液体混合后的热平衡',
  'latent-heat-of-fusion-2d': '冰在熔点熔化时的潜热',
  'linear-thermal-expansion-2d': '固体长度随温度变化的线膨胀示意',
  'hookes-law-2d': '弹簧位移、恢复力方向与力—位移直线图',
  'spring-elastic-potential-energy-2d': '压缩/伸长势能对称与弹性势能—形变量抛物线',
  'echo-distance-2d': '回声脉冲往返路径与测距公式',
  'sound-wave-relation-2d': '纵波压缩区间距与波速、频率、波长关系',
  'senior-doppler-effect-2d': '前方波长、相对遇波速度与接收频率',
  'senior-compton-scattering-2d': '康普顿散射中的光子波长位移与电子反冲',
  'single-slit-diffraction-2d': '单缝夫琅禾费衍射强度与暗纹',
  'fresnel-single-slit-diffraction-2d': '单缝菲涅耳近场与过渡衍射',
  'senior-brewster-angle-2d': '布儒斯特角、斯涅尔折射几何与近似偏振条件',
  'senior-malus-law-2d': '理想线偏振通过检偏器的马吕斯定律',
  'young-double-slit-2d': '精确路差、远场近似与亮暗条纹',
  'sound-intensity-level-2d': '声强随距离平方反比变化与分贝级',
  'liquid-pressure-2d': '液柱压强与深度关系',
  'atmospheric-pressure-2d': '托里拆利水银气压计与大气压',
  'solid-pressure-2d': '固体接触面平均压强',
  'lever-balance-2d': '杠杆力臂与力矩平衡',
  'mechanical-work-2d': '同向恒力与直线位移做功',
  'work-energy-theorem-2d': '功—能定理与动能变化',
  'linear-force-work-2d': '线性变力做功与 F–s 面积',
  'piecewise-force-work-2d': '分段变力有符号功与首次停止',
  'rough-incline-work-2d': '粗糙斜面上的重力、摩擦力与功',
  'photoelectric-effect-2d': '单色光照射单一金属的光电效应',
  'universal-gravitation-2d': '两个点质量的万有引力与平方反比',
  'mechanical-power-2d': '恒力做功的区间平均功率',
  'mechanical-efficiency-2d': '斜面提升中的机械效率',
  'movable-pulley-2d': '动滑轮省力与绳端距离',
  'fixed-pulley-2d': '定滑轮改变施力方向',
  'pulley-system-2d': '滑轮组承重绳段与机械优势',
  'kinetic-friction-2d': '水平面滑动方向与动摩擦力',
  'static-friction-2d': '静止平衡、静摩擦响应与最大值',
  'projectile-motion-2d': '平抛运动分解与轨迹',
  'newtons-second-law-2d': '一维合力与加速度',
  'junior-newtons-second-law-2d': '初中一维合力与加速度',
  'mechanical-energy-2d': '重力势能与动能转化',
  'momentum-conservation-2d': '碰撞过程与动量/动能对照',
  'elastic-collision-1d': '弹性碰撞前后速度与守恒量对照',
  'impulse-momentum-1d': '平均合力矩形图与动量变化',
  'uniform-circular-motion-2d': '切向速度与向心加速度',
  'uniform-electric-field-2d': '匀强电场与粒子轨迹',
  'uniform-electric-potential-2d': '平行板间电势与能量',
  'uniform-magnetic-field-particle-2d': '带电粒子磁场圆周运动',
  'senior-uniform-field-induction-2d': '固定线圈的电磁感应与楞次定律',
  'senior-motional-emf-2d': '滑动导体棒的动生电动势与楞次定律',
  'senior-ac-generator-2d': '旋转线圈交流发电机与正弦电动势',
  'senior-ideal-transformer-2d': '理想变压器匝数比、电压电流与功率',
  'senior-ideal-rl-energizing-2d': '理想RL电路通电暂态与电感储能',
  'senior-ideal-rl-discharging-2d': '理想RL电路断电暂态与电阻耗散',
  'senior-ideal-lc-oscillation-2d': '理想LC电路电荷、电流与能量振荡',
  'senior-underdamped-series-rlc-oscillation-2d': '欠阻尼串联RLC自由振荡与焦耳耗散',
  'senior-series-rlc-resonance-2d': '受迫 RLC 正弦稳态与共振',
  'senior-critical-overdamped-series-rlc-response-2d': '临界与过阻尼串联 RLC 自由响应',
  'senior-diffraction-grating-2d': '衍射光栅主极大、N 缝干涉与观察角扫描',
  'senior-vacuum-plane-wave-2d': '真空正弦平面电磁波传播与 E×B 方向',
  'senior-transverse-string-traveling-wave-2d': '均匀弦横向正弦行波与质点振动',
  'senior-ideal-gas-state-equation-2d': '理想气体活塞两态比较与状态方程',
  'senior-ideal-gas-pressure-rms-speed-2d': '理想气体分子碰壁、压强与方均根速率',
  'senior-maxwell-boltzmann-speed-distribution-2d': 'Maxwell–Boltzmann 分子速率分布',
  'senior-ideal-gas-isobaric-first-law-2d': '单原子理想气体准静态等压过程与第一定律',
  'senior-ideal-gas-isochoric-first-law-2d': '单原子理想气体等容过程与第一定律',
  'senior-ideal-gas-isothermal-first-law-2d': '单原子理想气体准静态等温过程与第一定律',
  'senior-ideal-gas-adiabatic-first-law-2d': '单原子理想气体准静态可逆绝热过程与第一定律',
  'senior-parallel-plate-capacitor-energy-2d': '平行板电容器的电容与储能',
  'senior-parallel-plate-field-energy-density-2d': '理想平行板间电场能量密度',
  'senior-coulombs-law-2d': '库仑定律：两个点电荷间的静电力',
  'senior-point-charge-electric-field-2d': '单个点电荷的电场：场强与方向',
  'senior-point-charge-electric-potential-energy-2d': '点电荷的电势与电势能',
  'senior-point-charge-potential-difference-2d': '单个点电荷产生的两点间电势差',
  'senior-two-point-charge-electric-potential-superposition-2d': '同一直线上两个点电荷的标量电势叠加',
  'senior-two-point-charge-electric-field-superposition-2d': '同一直线上两个点电荷的电场叠加',
  'senior-rc-charging-2d': '理想 RC 电路电容充电',
  'senior-rc-discharging-2d': '理想 RC 电路电容放电',
  'simple-harmonic-motion-2d': '一维理想水平弹簧—质点简谐运动',
  'damped-harmonic-motion-2d': '一维水平弹簧—质点线性阻尼运动',
  'simple-harmonic-energy-2d': '简谐运动中的动能、弹性势能与机械能转化',
  'simple-pendulum-2d': '理想小角度单摆',
  'finite-pendulum-2d': '有限振幅单摆周期与小角度比较',
  'standing-wave-string-2d': '两端固定均匀弦的驻波正常模',
  'magnetic-wire-force-2d': '匀强磁场中直导线安培力',
  'newtons-first-law-2d': '牛顿第一定律的合外力与速度状态',
  'newtons-third-law-2d': '两物体相互作用力与单体受力图',
  'junior-gravity-weight-2d': '地球与月球表面的重量对比',
  'free-fall-2d': '竖直自由落体的距离与速度',
  'vertical-upward-throw-2d': '竖直上抛上升到最高点',
  'vertical-upward-descent-2d': '竖直上抛从最高点下降至抛出高度',
};

function TopicCard({ topic, index, isFavorite, isCompleted }: { topic: TopicIndexEntry; index: number; isFavorite: boolean; isCompleted: boolean }) {
  const Icon = icons[topic.animationType];
  return (
    <Link to={`/topic/${topic.id}`} className="topic-card" style={{ animationDelay: `${index * 70}ms` }}>
      <div className="topic-card-top">
        <span className={`topic-icon topic-icon--${topic.subject}`}><Icon size={19} strokeWidth={1.8} /></span>
        <span className="topic-subject">{topic.stage === 'primary' ? `小学数学 · ${topic.grade}` : topic.stage === 'junior' ? `${topic.subject === 'physics' ? '初中物理' : '初中数学'} · ${topic.grade.replace('（常见编排参考）', '')}` : topic.stage === 'senior' ? `${topic.subject === 'physics' ? '高中物理 · 阶段六' : '高中数学 · 阶段四'}` : topic.subject === 'math' ? '数学 · 工程演示' : '物理 · 工程演示'}</span>
        <ArrowRight className="card-arrow" size={17} />
      </div>
      <h3>{topic.title}</h3>
      <p>{topic.summary}</p>
      <DeferredFormulaPreview formula={topic.formulaLatex} />
      <div className="topic-card-bottom">
        <span>{animationLabels[topic.animationType]}</span>
        <span className="topic-card-statuses">{isFavorite && <span className="topic-state-badge">已收藏</span>}{isCompleted && <span className="topic-state-badge topic-state-badge--complete">已学完</span>}<span className="draft-badge">草稿待核验</span></span>
      </div>
    </Link>
  );
}

export function HomePage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const searchInput = useRef<HTMLInputElement>(null);
  const favoriteTopicIds = useLearningStore((state) => state.favoriteTopicIds);
  const completedTopicIds = useLearningStore((state) => state.completedTopicIds);
  const primaryTopics = useMemo(() => topicIndex.filter((topic) => topic.stage === 'primary'), []);
  const demoTopics = useMemo(() => topicIndex.filter((topic) => topic.stage === 'demo'), []);
  const juniorMathTopics = useMemo(() => topicIndex.filter((topic) => topic.stage === 'junior' && topic.subject === 'math'), []);
  const juniorPhysicsTopics = useMemo(() => topicIndex.filter((topic) => topic.stage === 'junior' && topic.subject === 'physics'), []);
  const seniorTopics = useMemo(() => topicIndex.filter((topic) => topic.stage === 'senior' && topic.subject === 'math'), []);
  const seniorPhysicsTopics = useMemo(() => topicIndex.filter((topic) => topic.stage === 'senior' && topic.subject === 'physics'), []);
  const results = useMemo(() => searchTopics(topicIndex, query).filter((topic) => {
    if (filter === 'favorites') return favoriteTopicIds.includes(topic.id);
    if (filter === 'completed') return completedTopicIds.includes(topic.id);
    return filter === 'all' || topic.subject === filter;
  }), [query, filter, favoriteTopicIds, completedTopicIds]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInput.current?.focus();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero-glow hero-glow--one" />
        <div className="hero-glow hero-glow--two" />
        <div className="hero-content page-width">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> EXPLORE · LEARN · VISUALIZE</span>
            <h1>让公式，<br /><span>动起来。</span></h1>
            <p>按学段、学科和章节浏览课程，搜索知识点并通过交互演示理解公式；支持收藏、学习进度和键盘操作。课程内容与专属动画持续分阶段完善，已有知识仍待学科审核。</p>
            <a href="#senior-physics-catalog" className="hero-cta">查看高中物理首批 <ArrowDown size={16} /></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit--outer"><span /></div>
            <div className="orbit orbit--inner"><span /></div>
            <div className="hero-cube"><div className="cube-face cube-face--front">∫</div><div className="cube-face cube-face--side">π</div><div className="cube-face cube-face--top">Δ</div></div>
            <div className="floating-formula floating-formula--one">y = kx + b</div>
            <div className="floating-formula floating-formula--two">S = b × h</div>
            <div className="hero-coordinate"><i /><i /><i /><span>x</span><b>y</b></div>
            <div className="hero-note"><Sparkles size={13} /> 交互式学习</div>
          </div>
        </div>
        <div className="hero-bottom page-width">
          <div className="hero-stat"><strong>{String(topicIndex.length).padStart(2, '0')}</strong><span>结构化知识点</span></div>
          <div className="hero-stat"><strong>{String(primaryTopics.length).padStart(2, '0')}</strong><span>小学数学首批</span></div>
          <div className="hero-stat"><strong>{String(juniorMathTopics.length).padStart(2, '0')}</strong><span>初中数学首批</span></div>
          <div className="hero-stat"><strong>{String(juniorPhysicsTopics.length).padStart(2, '0')}</strong><span>初中物理首批</span></div>
          <div className="hero-stat"><strong>{String(seniorTopics.length).padStart(2, '0')}</strong><span>高中数学首批</span></div>
          <div className="hero-stat"><strong>{String(seniorPhysicsTopics.length).padStart(2, '0')}</strong><span>高中物理首批</span></div>
          <div className="hero-scroll">向下探索 <span /></div>
        </div>
      </section>

      <section className="primary-catalog-section page-width" id="primary-catalog" aria-labelledby="primary-catalog-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> PRIMARY MATHEMATICS · GRADES 1–6</span>
            <h2 id="primary-catalog-heading">小学数学 · 一至六年级</h2>
            <p>按 2022 年课程标准的学段框架搭建目录，逐步补充知识点、公式、练习与专属动画。</p>
          </div>
          <span className="result-count">06 <small>年级</small></span>
        </div>
        <div className="grade-grid">
          {primaryMathGrades.map((grade) => (
            <article className="grade-card" key={grade.grade}>
              <div className="grade-card-heading"><strong>{grade.grade}</strong><span>{grade.learningBand}</span></div>
              <ul>{grade.focusAreas.map((area) => <li key={area}>{area}</li>)}</ul>
              <div className="grade-planned"><span>后续目录</span><p>{grade.plannedTopics.join(' · ')}</p></div>
            </article>
          ))}
        </div>
        <div className="primary-launches">
          <div><span className="eyebrow">CURRENT INTERACTIVE SET</span><h3>当前可交互知识点</h3></div>
          <div className="primary-launch-links">
            {primaryTopics.map((topic) => <Link key={topic.id} to={`/topic/${topic.id}`}><span>{topic.title}</span><small>{topic.grade.replace('（常见编排参考）', '')}</small><ArrowRight size={14} /></Link>)}
          </div>
        </div>
        <p className="curriculum-note"><strong>目录说明：</strong>年级分布仅为常见教学编排参考，不是课程标准对具体年级的统一规定；课标按学段组织要求，不同教材版本、地区与学校进度可能有差异，请以所用教材为准。当前有 {primaryTopics.length} 条小学数学交互草稿；主题按阶段逐项开发，其他内容仍待逐项核对。</p>
      </section>

      <section className="primary-catalog-section page-width junior-catalog-section" id="junior-catalog" aria-labelledby="junior-catalog-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> JUNIOR MATHEMATICS · GRADES 7–9</span>
            <h2 id="junior-catalog-heading">初中数学 · 七至九年级</h2>
            <p>依第四学段建立参考目录；当前已有 {juniorMathTopics.length} 个范围明确的专题，仍按知识点分批推进。</p>
          </div>
          <span className="result-count">03 <small>年级</small></span>
        </div>
        <div className="grade-grid">
          {juniorMathGrades.map((grade) => (
            <article className="grade-card" key={grade.grade}>
              <div className="grade-card-heading"><strong>{grade.grade}</strong><span>{grade.learningBand}</span></div>
              <ul>{grade.focusAreas.map((area) => <li key={area}>{area}</li>)}</ul>
              <div className="grade-planned"><span>后续目录</span><p>{grade.plannedTopics.join(' · ')}</p></div>
            </article>
          ))}
        </div>
        <div className="primary-launches">
          <div><span className="eyebrow">JUNIOR MATHEMATICS · CURRENT SET</span><h3>当前可交互知识点</h3></div>
          <div className="primary-launch-links">
            {juniorMathTopics.map((topic) => <Link key={topic.id} to={`/topic/${topic.id}`}><span>{topic.title}</span><small>{topic.chapter}</small><ArrowRight size={14} /></Link>)}
          </div>
        </div>
        <p className="curriculum-note"><strong>目录说明：</strong>七至九年级是常见教材编排参考，不代表课程标准统一规定具体年级、册次或顺序。当前 {juniorMathTopics.length} 条内容仍为草稿；教材版本映射、教师审核及其他初中数学主题将继续逐项补齐。</p>
      </section>

      <section className="primary-catalog-section page-width senior-catalog-section" id="senior-catalog" aria-labelledby="senior-catalog-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> SENIOR MATHEMATICS · STAGE 04</span>
            <h2 id="senior-catalog-heading">高中数学 · 分批建设</h2>
            <p>当前已交付 {seniorTopics.length} 个专属演示，其他主题继续按知识点逐项建设。</p>
          </div>
          <span className="result-count">{String(seniorTopics.length).padStart(2, '0')} <small>首批</small></span>
        </div>
        <div className="grade-grid senior-scope-grid">
          <article className="grade-card">
            <div className="grade-card-heading"><strong>本轮首批</strong><span>已有专属交互</span></div>
            <ul>{seniorMathDirectory.firstSet.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="grade-planned"><span>当前记录</span><p>{seniorTopics.length} 条高中数学草稿；均可进入详情页调节参数、观察图形并提交练习。</p></div>
          </article>
          <article className="grade-card">
            <div className="grade-card-heading"><strong>后续路线</strong><span>规划中，尚未覆盖</span></div>
            <ul>{seniorMathDirectory.laterAreas.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="grade-planned"><span>范围说明</span><p>这里只列宽泛方向，不表示已经建立完整高中数学目录。</p></div>
          </article>
        </div>
        <div className="primary-launches">
          <div><span className="eyebrow">FIRST SENIOR SET</span><h3>本轮可交互知识点</h3></div>
          <div className="primary-launch-links">
            {seniorTopics.map((topic) => <Link key={topic.id} to={`/topic/${topic.id}`}><span>{topic.title}</span><small>{topic.chapter}</small><ArrowRight size={14} /></Link>)}
          </div>
        </div>
        <p className="curriculum-note"><strong>课程说明：</strong>{seniorMathDirectory.note}高中数学内容按主题逐步扩充；具体教材版本与教学模块映射尚待核对，所有首批条目仍为草稿，未经过教师或学科专家审核。</p>
      </section>

      <section className="primary-catalog-section page-width junior-physics-catalog-section" id="junior-physics-catalog" aria-labelledby="junior-physics-catalog-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> JUNIOR PHYSICS · STAGE 05</span>
            <h2 id="junior-physics-catalog-heading">初中物理 · 已有{juniorPhysicsTopics.length}项</h2>
            <p>密度、光学、电路、浮力、压强、简单机械、热学、声学与力学各有边界清晰的代表模型；牛顿第一定律只展示惯性系中合外力为零时速度保持不变，课程映射与学科审核仍待逐项完成。</p>
          </div>
          <span className="result-count">{String(juniorPhysicsTopics.length).padStart(2, '0')} <small>首批</small></span>
        </div>
        <div className="grade-grid senior-scope-grid">
          <article className="grade-card">
              <div className="grade-card-heading"><strong>当前{juniorPhysicsTopics.length}项</strong><span>各有专属交互</span></div>
              <ul>{juniorPhysicsTopics.map((topic) => <li key={topic.id}>{topic.title}</li>)}</ul>
              <div className="grade-planned"><span>边界说明</span><p>密度用排水前后读数差；反射角相对法线；欧姆模型限条件不变的欧姆导体；电路包括两电阻纯串/并联及指定的 R₁+(R₂∥R₃) 三电阻混联拓扑，混联支路电流按节点关系分配；阿基米德主题只计算排液重量，浮沉主题限不可渗液实体完全浸没、从静止释放时的初始加速度，不推演运动和最终平衡；液体压强只演示静止、均匀液体中的液柱压强增量；大气压主题是管顶近似真空、液体静止且密度均匀的理想托里拆利气压计，液柱高度为两液面垂直差，不模拟天气、海拔或仪器误差；定滑轮只改变施力方向且限匀速/准静态提升，动滑轮与滑轮组只覆盖各自所列理想绳段拓扑；固体压强使用垂直接触力除以实际接触面积；热学、声学、机械主题各受其记录中的理想边界约束。</p></div>
          </article>
          <article className="grade-card">
            <div className="grade-card-heading"><strong>后续阶段五范围</strong><span>未计入已覆盖</span></div>
              <ul><li>固体/气体压强、力与运动和其他尚未覆盖的简单机械</li><li>其余热学与物态变化</li><li>电路拓展与电磁基础</li></ul>
            <div className="grade-planned"><span>范围说明</span><p>仅作路线提示；本轮不生成这些知识点或动画。</p></div>
          </article>
        </div>
        <div className="primary-launches">
          <div><span className="eyebrow">JUNIOR PHYSICS · CURRENT SET</span><h3>当前可交互知识点</h3></div>
          <div className="primary-launch-links">
            {juniorPhysicsTopics.map((topic) => <Link key={topic.id} to={`/topic/${topic.id}`}><span>{topic.title}</span><small>{topic.chapter}</small><ArrowRight size={14} /></Link>)}
          </div>
        </div>
        <p className="curriculum-note"><strong>课程说明：</strong>年级与章节仅作常见编排参考；当前{juniorPhysicsTopics.length}条记录均为草稿，测试通过不等于教材映射或教师/学科审核。混联、动滑轮和滑轮组只覆盖所列理想拓扑；热学、声学、机械主题均受各自的明示边界限制；大气压主题只演示托里拆利气压计理想液柱平衡，不模拟天气、海拔或真实仪器误差；更广泛的压强、电磁、力学等主题仍待后续逐项核验。</p>
      </section>

        <section className="primary-catalog-section page-width senior-physics-catalog-section" id="senior-physics-catalog" aria-labelledby="senior-physics-catalog-heading">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> SENIOR PHYSICS · STAGE 06</span>
              <h2 id="senior-physics-catalog-heading">高中物理 · 首批{seniorPhysicsTopics.length}项</h2>
              <p>本阶段分批实现力学、电场与磁场代表主题；每个主题都有独立数值模型和专属演示。</p>
          </div>
          <span className="result-count">{String(seniorPhysicsTopics.length).padStart(2, '0')} <small>首批</small></span>
        </div>
        <div className="grade-grid senior-scope-grid">
          <article className="grade-card">
            <div className="grade-card-heading"><strong>本轮首批</strong><span>{seniorPhysicsTopics.length} 种专属交互</span></div>
            <ul>{seniorPhysicsTopics.map((topic) => <li key={topic.id}>{topic.title}</li>)}</ul>
            <div className="grade-planned"><span>模型边界</span><p>明确坐标正方向、带符号量、运动方向、场区边界及理想化假设。</p></div>
          </article>
          <article className="grade-card">
            <div className="grade-card-heading"><strong>后续阶段六范围</strong><span>规划中，不计入覆盖</span></div>
            <ul><li>天体运动与万有引力、牛顿定律拓展</li><li>静电场拓展与电容器、磁场拓展与电磁感应</li><li>波动、热学与近代物理</li></ul>
            <div className="grade-planned"><span>范围说明</span><p>只列尚待逐项核验的方向；不计入当前已实现的 {seniorPhysicsTopics.length} 项内容。</p></div>
          </article>
        </div>
        <div className="primary-launches">
          <div><span className="eyebrow">FIRST SENIOR PHYSICS SET</span><h3>本轮可交互知识点</h3></div>
          <div className="primary-launch-links">
            {seniorPhysicsTopics.map((topic) => <Link key={topic.id} to={`/topic/${topic.id}`}><span>{topic.title}</span><small>{topic.chapter}</small><ArrowRight size={14} /></Link>)}
          </div>
        </div>
        <p className="curriculum-note"><strong>课程说明：</strong>高中物理课程模块与具体教材版本尚未逐条映射；{seniorPhysicsTopics.length} 条记录均为草稿，自动测试不等于教师或学科专家审核。冲量主题只画平均合外力矩形，不表示瞬时力必为恒定；弹性碰撞动画只对照理想碰前/碰后状态，不模拟接触过程；分段变力专题在首次 K=0 处截停，不模拟停后再启动或反向运动；万有引力专题只比较两个点质量的静态参数与比例，不模拟时间或轨道；当前已覆盖杨氏双缝、单缝衍射、偏振与衍射光栅，其他电磁学与波动内容、热学及近代物理留待后续阶段六逐步推进。</p>
      </section>

      <section className="library-section page-width" id="library">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> KNOWLEDGE LIBRARY</span>
            <h2>从一个概念开始</h2>
            <p>搜索知识点、年级、公式或变量；进入详情页，调整参数并观察结果。</p>
          </div>
          <span className="result-count" aria-live="polite" aria-atomic="true">{results.length.toString().padStart(2, '0')} <small>/ {topicIndex.length.toString().padStart(2, '0')}</small></span>
        </div>
        <div className="library-tools">
          <label className="search-box">
            <Search size={18} aria-hidden="true" />
            <input ref={searchInput} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索知识点、公式、年级或符号…" aria-label="搜索知识点、公式或符号" />
            <kbd>Ctrl / ⌘ K</kbd>
          </label>
          <div className="filter-tabs" role="group" aria-label="按学科或学习状态筛选">
            {([{ id: 'all', label: '全部' }, { id: 'math', label: '数学' }, { id: 'physics', label: '物理' }, { id: 'favorites', label: '收藏' }, { id: 'completed', label: '已学完' }] satisfies { id: Filter; label: string }[]).map(({ id, label }) => (
              <button key={id} type="button" className={filter === id ? 'filter-tab is-active' : 'filter-tab'} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="learning-progress">
          <div className="learning-progress-head"><strong>学习进度</strong><span>{completedTopicIds.length} / {topicIndex.length} 项已学完 · {favoriteTopicIds.length} 项收藏</span></div>
          <progress max={topicIndex.length} value={completedTopicIds.length} aria-label={`学习进度：${completedTopicIds.length} / ${topicIndex.length} 项已学完`} />
        </div>
        <div className="topic-grid">
          {results.map((topic, index) => <TopicCard key={topic.id} topic={topic} index={index} isFavorite={favoriteTopicIds.includes(topic.id)} isCompleted={completedTopicIds.includes(topic.id)} />)}
        </div>
        {results.length === 0 && <div className="empty-state"><Search size={22} /><strong>没有找到匹配的知识点</strong><span>试试年级、公式符号、中文名称或切换学科筛选。</span></div>}
        <div className="scope-note"><span className="scope-note-mark">i</span><p><strong>课程内容持续完善中</strong> 当前共 {topicIndex.length} 条结构化记录：{demoTopics.length} 条工程演示、{primaryTopics.length} 条小学数学、{juniorMathTopics.length} 条初中数学、{seniorTopics.length} 条高中数学、{juniorPhysicsTopics.length} 条初中物理和 {seniorPhysicsTopics.length} 条高中物理。高中物理包括运动、能量、动量、圆周运动、电场、磁场、简谐振动和驻波等代表主题；后续将继续拓展磁场与电磁感应。冲量主题只画平均合力矩形，弹性碰撞只对照理想碰前/碰后状态且不模拟接触过程。其他高中物理内容仍未完整实现，所有记录仍需教材版本映射与学科审核。</p></div>
      </section>
    </>
  );
}
