## 当前初中数学专题：平行四边形的对边相等：对角线与 ASA 全等证明
`src/lib/juniorParallelogramOppositeSides.ts` 构造非退化平行四边形的顶点并计算两组对边长度；输入要求宽度、高度为正有限数，水平切变为有限数。`src/animations/JuniorParallelogramOppositeSidesAnimation.tsx` 由 `junior-parallelogram-opposite-sides` 经 `React.lazy` 独立加载，按三步展示两组平行边、BD 辅助线/内错角/公共边及 ASA 对应边结论；具名 SVG 与可聚焦窄屏舞台支持方向键内部滚动。`src/data/junior-math/junior-parallelogram-opposite-sides.topic.ts` 记录定义、推导、练习、来源和 `draft`/`lastReviewed=null`，并通过初中数学专题集合进入总目录。模型、动画、内容覆盖与 Chromium E2E 独立测试；范围只包括对边相等的 ASA 证明。

## 当前初中数学专题：锐角三角函数——直角三角形中的边比
`src/lib/juniorAcuteAngleTrigonometry.ts` 独立计算所选锐角与斜边给定时的对边、邻边及 `sin`、`cos`、`tan`，拒绝非锐角、非正长度和非有限结果。`src/animations/JuniorAcuteAngleTrigonometryAnimation.tsx` 由 `junior-acute-angle-trigonometry` 在注册表中 `React.lazy` 加载，按三步显示三边相对所选角的命名、三个边比与固定角缩放时比例不变；首页入口、讲解进度、方向键滚动和窄屏舞台同步接入。`src/data/junior-math/topics.ts` 记录公式、条件、推导、练习、OpenStax 来源及 `draft`/`lastReviewed=null`；模型、动画、内容和 E2E 分别验证。范围仅限直角三角形内 `0°<θ<90°` 的三个边比，不含单位圆、反三角函数、一般三角形或解三角形。

## 近期初中数学专题：数字系数一元一次不等式与数轴解集
`src/lib/juniorLinearInequality.ts` 独立计算 `ax+b⋈c`（`a≠0`），拒绝零系数、非安全整数与无效关系符；按 `a` 的符号决定是否反转 `<、≤、>、≥`，将 `(c−b)/a` 约分为分子/正分母，并返回解集方向及开/闭端点。`src/animations/JuniorLinearInequalityAnimation.tsx` 由 `junior-linear-inequality` 在注册表中 `React.lazy` 加载，按四步显示推导和最终数轴射线；控制器提供相应讲解进度/可访问名称，窄屏舞台使用内部横向滚动。`src/data/junior-math/topics.ts` 保留公式边界、来源、练习与 `draft`/`lastReviewed=null`；生成索引、首页目录及独立模型/动画/E2E 测试同步更新。范围不含不等式组、绝对值、含参或应用题解析。

## 已发布初中数学专题：提取公因式
`src/lib/juniorCommonFactor.ts` 是独立纯模型，校验两个 1–12 正整数系数，使用欧几里得算法求 `gcd(a,b)`，并返回 `gx`、逐项因子拆分商、括号表达式和乘回表达式。专题明确 x¹ 与 x² 的最低指数为 1、变量部分为 x¹=x，故公因式是 `g×x¹=gx`；动画与内容把“除以”限定为多项式层面的因子拆分，避免把 x=0 时无定义的数值除法当作普遍等式，并用拆因子和分配律说明对所有实数 x 的恒等关系。`JuniorCommonFactorAnimation` 经 `junior-common-factor` 在 `src/animations/registry.ts` 中独立 `React.lazy` 加载，按进度展示识别、提出和展开验证；`src/data/junior-math/topics.ts` 记录边界、推导、OpenStax §7.1 提公因式来源与 `draft`/`lastReviewed=null`。模型、组件、结构化内容和专项 Chromium 测试分别维护；不涉及分组法或无关方程专题。

## 当前初中数学专题：完全平方公式（平方二项式）
`src/lib/juniorBinomialSquare.ts` 是独立参数化模型，支持 `(x+a)²=x²+2ax+a²` 与 `(x−a)²=x²−2ax+a²`；交互参数 `a=1–6` 仅为演示范围，恒等式对所有实数 `x,a` 成立。`JuniorBinomialSquareAnimation` 经 `junior-binomial-square` 在 `src/animations/registry.ts` 中独立懒加载，以五阶段 SVG 展示平方二项式、两次相同分配、同号交叉项合并与最终三项式。`src/data/junior-math/topics.ts` 保存公式、边界、OpenStax §6.4 来源、练习及 `draft`/`lastReviewed=null`；模型、动画、结构化内容与 `e2e/junior-binomial-square.pw.ts` 分别验证。

## 已发布初中数学专题：平方差公式（共轭二项式）
`src/lib/juniorDifferenceOfSquares.ts` 是独立纯模型，校验正整数示例参数 `a=1–6` 并按分配律求 `(x+a)(x−a)=x²−ax+ax−a²=x²−a²`；`JuniorDifferenceOfSquaresAnimation` 通过 `junior-difference-of-squares` 在 `src/animations/registry.ts` 中独立懒加载，五阶段呈现四项分配及相反中项抵消。`src/data/junior-math/topics.ts` 保存恒等式、适用条件、推导、示例、练习、OpenStax 来源与 `draft`/`lastReviewed=null`；首页入口、生成索引和 `e2e/junior-difference-of-squares.pw.ts` 分别接入与测试。参数范围只是交互演示范围，恒等式对所有实数 `x` 成立。

# 工程架构说明

## 历史工程批次：小数乘整数十分位（已正式部署）
`precisionMode=1` 仅在计算边界将百分位置零；`visibleWhen` 隐藏滑块而不覆写参数，切回百分位模式恢复原值。SVG 动态显示当前一位数与补零值，复用整数百分之一模型。提交 `12dc396a85a1912ffdac3cf9671f1dfe2625066b` 已推送；严格类型检查、Vitest 900 项、根路径构建及生产预览 Chromium 178/178 通过，包含 SVG 文本边界与响应式检查。Cloudflare Pages Production 部署 `30342b6e-777b-432e-b185-007a398a9e43`；正式域名与部署别名线上专项各 2/2 通过。`draft`、`lastReviewed=null`。

## 最近完成批次：小数加法双十分位模式
`precisionMode=3` 将 A、B 百分位归零，显示各自补位；`visibleWhen` 同时隐藏两个滑块但保留值，复用整数百分之一加法。主题仍为 `draft`、`lastReviewed=null`。
代码提交 `001fbcc137ed009046a38c423e917ceebe85b1a3` 已推送公开 `main`；以该代码构建的根路径产物经 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `dd7b057c-0836-494d-b25d-0f87fe279df9`。Dashboard 显示 `main`，未记录源提交；构建来源由本地确定。[正式加法主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://dd7b057c.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。严格 TypeScript、Vitest 140 文件/896 项、根路径构建和完整 Production 预览 Chromium E2E 178/178 通过。正式域名与别名的加减法专项各 4/4 通过：四种精度、双补零、滑块隐藏与恢复、算例、第六题、刷新、320/390/1265 px 与无页面错误。既有 Zod 注释及大分块警告保留；自动化不等于真机、触控、读屏、课程或学科审核。

## 最近完成批次：小数减法双十分位模式
`precisionMode=3` 将 A、B 百分位均归一化为 0，并通过 `visibleWhen` 隐藏两滑块但保留状态；整数百分之一减法及 A≥B 防护不变。`draft`、`lastReviewed=null`。
代码提交 `d0e5ed0` 已推送公开 `main`；从该代码构建的根路径文件通过 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `d65d1a46-1085-4860-b384-ebf540cd7547`。Dashboard 标识 `main`，未记录源提交；代码来源由本地构建确定。正式[主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)和[部署别名](https://d65d1a46.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)线上 Chromium 专项各 2/2 通过：四种精度、双补零、隐藏滑块与值恢复、`5.1−2.8=2.30`、A<B 防护、第六题、Hash 刷新、320/390/1265 px 布局及无页面错误。自动化不代表真机触控、读屏或课程/学科审核。

## 最近完成批次：小数减法 B 十分位混合模式
`DecimalSubtractionAnimation` 在 `precisionMode=2` 按 `B` 的十分位作为输入、将其百分位归零并在竖式中标示“补 0”；控制面板隐藏 B 的百分位滑块，切换模式后恢复原值。整数百分之一的减法模型与 `A≥B` 防护不变；示例和新增练习为 `5.13−2.8=2.33`，显示 `2.8=2.80` 及从个位向十分位借位。主题仍为 `draft`、`lastReviewed=null`。

代码提交 `3177ee7ce8ccc0e960af641e2011f93719ef09ef` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `95ddf4f0-c7d8-4c62-ab62-9d7c9be70cce`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)、[部署别名](https://95ddf4f0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)）。严格类型检查、Vitest 140 文件/893 项、根路径 Production 构建、Production 预览 Chromium E2E 178/178 通过；正式域名与部署别名线上专项各 2/2 通过。既有 Zod 注释及大分块构建警告仍在；桌面自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：小数加法 B 十分位混合模式
`DecimalAdditionAnimation` 在模式 2 将 B 百分位归零并补位，继续复用按整数百分之一计算的 `decimalAddition` 模型；`visibleWhen` 隐藏 B 百分位控件且在切回时保留原值。示例及练习为 `6.68+5.5=12.18`；一般公式不变，主题仍为 `draft`、`lastReviewed=null`。

代码提交 `d5046b1b4884770e7d3cce29e8949c079d0ff313` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `aa28e0a1-2110-44d7-a8b8-d5cb4b026eee`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://aa28e0a1.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)）。严格类型检查、Vitest 140 文件/890 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 通过；正式域名与部署别名线上专项各 2/2，通过三种模式、补零、隐藏滑块与值恢复、进位、练习、Hash 刷新和 320/390/1265 px 布局检查。既有大分块警告仍在；桌面自动化不等同真机、触控、读屏或学科审核。

## 上一批：小数乘小数双十分位模式
`src/lib/decimalDecimalMultiplication.ts` 增加模式 3；两个十分位输入分别乘 10 归一化为百分位整数后复用原有乘积模型。一般公式仍为 `x=A/100`、`y=B/100`、`P=AB/10000`，模式特定的归一化不改变公式定义。`AnimationController` 的 `visibleWhen` 条件数组继续按任一匹配显示；双十分位时同时隐藏两侧百分位滑块，模式切换保留它们的值。动画显示 `0.6=0.60`、`0.3=0.30`，并将 A、B 的补零说明分成两条 SVG `tspan`，避免窄视口中的长文本裁切；可访问图像标签同时包含原输入、归一化值与乘积。

代码提交 `4c2dd346666f38d5b8fbabbb041e060c5aa5564c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f9965cec-897f-4381-988c-589a3c7586aa`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://f9965cec.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。严格 TypeScript 检查、Vitest 889 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 均通过；本地目标 E2E 3/3、正式域名和部署别名线上目标 E2E 各 3/3 通过，涵盖四种模式、滑块值恢复、补零、零/满格、六道练习、320/390/1265 px 与 Hash 刷新。SVG 补零行通过浏览器 `getBBox()` 验证位于画布边界内。记录仍为草稿；自动化不等同真机、触控、读屏或学科审核。
- 主题继续为 `draft`、`lastReviewed=null`；此批没有增加知识点或更改通用动画控制器。


## 上一批：小数乘小数 B 十分位模式
模式 2 将 B 的十分位整数乘 10 后参与整数百分位面积计算；动画同时显示 `0.3` 与补零 `0.30`。A 百分位在模式 0/2 可见，B 百分位在模式 0/1 可见，切换隐藏的值不丢失；公式保持一般关系 `x=A/100`、`y=B/100`。

代码提交 `087631cacdf1a5bcd8c7c22fed4f24d26cc4738d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `fc8defb7-c574-4138-a8c5-4d9b99b6b9ac`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://fc8defb7.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。严格类型检查、Vitest 140 个文件/887 项、开发和 Production 预览 Chromium E2E 各 176/176、正式域名和别名线上专项各 2/2 通过；当时共六道示例、五道练习。主题继续为草稿。


## 更早批次：混合精度小数乘小数
`src/lib/decimalDecimalMultiplication.ts` 保留双百分位并新增 `precisionMode`：十分位 A 在计算边界归一化为 `10T` 个百分之一；输入防御性取整/夹紧只属实现行为，不是一般乘法的限制。`DecimalDecimalMultiplicationAnimation` 以原始 `0.6`、补齐后的 `0.60` 和 `2160` 个万分之一说明 `0.6×0.36=0.2160`，继续通过线与矩形绘制 100×100 概念格，不生成 10,000 个节点。`visibleWhen` 切换 A 的滑块且保留各模式原值；B 保持百分位。主题和测试维持草稿状态。

代码提交 `a6d7596d29cdb631742496001dec16705f50c259` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e9ea638a-4e5f-441a-91bd-4b919a1f6640`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://e9ea638a.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。 严格类型检查通过；Vitest 140 个文件/884 项；开发服务器及根路径生产预览 Chromium E2E 各 176/176；`VITE_BASE_PATH=/ npm run build` 通过，保留既有依赖注释和大分块警告。正式域名和别名各 2/2 项线上 Chromium 专项通过，覆盖首页计数 81/28、草稿、公式、两种模式、补零与切回恢复、零/满格边界、四道练习、320/390/1265 px 布局和 Hash 深链刷新。桌面自动化及模拟视口不等于真机、触控、读屏、课程映射或学科审核。


## 技术分层

- **应用层**：React + TypeScript + Vite；严格模式检查。`src/App.tsx` 使用 `HashRouter` 与参数化详情路由，知识详情页通过 `React.lazy` 和 `Suspense` 在进入时加载。
- **页面和组件**：`src/pages/` 管理首页、学段目录与详情页；`src/components/` 管理共享导航、公式、统一动画控制器和可提交练习卡。`FormulaView` 动态导入 KaTeX JavaScript；首页列表的 `DeferredFormulaPreview` 用 `IntersectionObserver` 在距可视区 160 px 内延迟挂载公式，浏览器不支持时直接显示。
- **知识数据**：阶段一保留的工程示例位于 `src/data/topics.ts`；既有 `uniform-motion` 已迁入 `src/data/primary-math/`，作为小学数学草稿保留原 ID；小学数学内容及参考目录位于 `src/data/primary-math/`，现有 28 条小学数学草稿，包括小数数轴、小数位值、小数加减法、圆面积、圆周长、比与百分数相关主题。比主题数据接入 `ratio-meaning-2d` 懒加载 SVG 动画，并配套 `src/lib/ratio.ts` 计算模型；平均数记录为 `primary-average-meaning`，使用非空同单位数据的总和除以数据个数；简单条形统计图记录为 `primary-simple-bar-chart`，由 `src/lib/barChart.ts` 计算分类计数、零频数及并列最大值；历史百分率记录为 `primary-percent-rate`；历史百分比增减记录为 `primary-percent-change`；上一批基准量反求记录为 `primary-whole-from-percent`；上一批连续变化记录为 `primary-successive-percent-change`；历史 `cuboid-volume` 沿用阶段一 `CuboidVolumeAnimation`，读数显示底面积、累积高度、目标体积和正方体特例。初中数学内容及参考目录位于 `src/data/junior-math/`；初中物理内容及参考目录位于 `src/data/junior-physics/`，当前共 44 条初中物理草稿（总结构化记录 85 条；小学数学 28、初中数学 4、高中数学 2、初中物理 44、高中物理 7，工程演示 0）。上一批胡克定律为 `junior-hookes-law`，以 `src/lib/hookesLaw.ts` 校验 `Fₛ=−kx` 输入边界；上一批动摩擦力为 `junior-kinetic-friction`，以 `src/lib/kineticFriction.ts` 校验有限正质量、有限非负 `μₖ`、左右滑动方向和计算溢出；`KineticFrictionAnimation` 经动画注册表以 `kinetic-friction-2d` 独立懒加载 SVG。一次函数条目保留原 ID 和图像组件；二次函数条目使用独立的 `QuadraticFunctionAnimation` 懒加载 SVG 组件与 `src/lib/quadratic.ts` 纯计算模型，`a=0` 分流为一次/常值函数。
- **滑轮组主题实现**：`src/data/junior-physics/pulley-system.topic.ts` 定义 `junior-pulley-system`，限定 `N=2–6` 的承重绳段选择并保持 `draft`/`lastReviewed=null`；`src/lib/pulleySystem.ts` 纯模型校验有限正重力与高度、合法整数绳段数及输出溢出，并计算 `NT=G`、`F=T=G/N`、`s_rope=Nh` 和理想功；`PulleySystemAnimation` 以 `pulley-system-2d` 独立懒加载 SVG，按奇偶绳段数呈现不同锚点/自由端方向。
- **上一批动摩擦力主题实现**：`src/data/junior-physics/kinetic-friction.topic.ts` 定义 `junior-kinetic-friction` 并保持 `draft`/`lastReviewed=null`；`src/lib/kineticFriction.ts` 使用固定 `g=9.8 m/s²`，仅在水平、无竖直加速度且竖直方向只有重力与支持力的条件下计算 `N=mg`，再按接触面相关经验近似计算 `fₖ≈μₖN`，同时返回与相对滑动相反的方向并检查有限输入/结果；`KineticFrictionAnimation` 经 `kinetic-friction-2d` 独立懒加载 SVG，配有方向选择和零摩擦状态。主题、模型、动画与 `e2e/junior-kinetic-friction.pw.ts` 均有测试。
- **历史静摩擦主题实现**：`src/data/junior-physics/static-friction.topic.ts` 定义 `junior-static-friction`，保持 `draft`/`lastReviewed=null`；`src/lib/staticFriction.ts` 校验有限正质量、有限非负摩擦因数和水平外力、合法方向及中间结果溢出，在不超过上限时返回平衡或临界实际摩擦力，超限时以 `null` 表示本模型不再提供实际静摩擦值；`StaticFrictionAnimation` 经 `static-friction-2d` 独立懒加载 SVG，支持方向、临界和超限读数，并对超限读数隐藏不适用的牛顿单位。主题、模型、动画和 E2E 均有测试。
- **上一批自由落体主题实现**：`src/data/junior-physics/free-fall.topic.ts` 定义 `junior-free-fall`，保持 `draft`/`lastReviewed=null`，记录七至九年级常见编排参考、`运动和力 · 重力作用下的运动`、`h=½gt²` 与 `v=gt`、`t=0–4 s` 演示参数和课程/教材来源；`src/lib/freeFall.ts` 的 `freeFallFromRest` 校验有限非负时间、有限正重力加速度及有限距离/速度结果，默认 `g=9.8 m/s²`；`FreeFallAnimation` 经 `free-fall-2d` 独立懒加载，按进度映射当前计算时刻，显示物体、速度/重力方向与 `h/v` 读数，并明确图形不按真实比例、进度不是实验计时且不模拟碰撞/反弹/空气阻力。
- **当前竖直上抛主题实现**：`src/data/junior-physics/vertical-upward-throw.topic.ts` 定义 `junior-vertical-upward-throw`，保持 `draft`/`lastReviewed=null`；`src/lib/verticalUpwardThrow.ts` 纯模型采用向上为正，校验有限正初速度、时间与重力加速度及计算结果，并限定动画读数于到达最高点前；`VerticalUpwardThrowAnimation` 经 `vertical-upward-throw-2d` 独立懒加载 SVG，显示上升阶段的 `v₀、g、t、h、v、a、h_max`，强调最高点 `v=0` 而 `a=−g` 仍向下，并标明不表示地面、不模拟下降或碰撞。
- **数据验证**：`src/types/topic.ts` 通过 Zod 校验知识点、参数范围、来源、审核状态和基础练习字段；参数 `visibleWhen` 可将滑块等控件绑定到离散选择值，避免不适用模式显示无效控制。来源与教材适用范围独立记录；没有完成来源与学科审核的记录保持 `draft`。
- **搜索与计算**：搜索位于 `src/lib/search.ts`，支持标题、章节、年级、公式、变量和课程标签；通用纯计算函数位于 `src/lib/physics.ts`，小数加法、小数减法、比值、百分率、条形图和二次函数分别由 `src/lib/decimalAddition.ts`、`src/lib/decimalSubtraction.ts`、`src/lib/ratio.ts`、`src/lib/percentRate.ts` 和 `src/lib/quadratic.ts` 实现，均可独立测试。小数加法仅接受两个 1.00–9.99 的加数，按整数百分之一计算以避免十进制浮点误差；保留双百分位模式，并允许 A 或 B 任一侧到十分位的混合模式（以百分位数值补零），结果固定输出两位小数、范围为 2.00–19.98；小数减法以整数百分之一计算，限定两个 1.00–9.99 的输入且被减数不小于减数，保留双百分位并支持 A 到十分位/B 到百分位及 A 到百分位/B 到十分位两种混合模式；相应缺位百分位按 0 计算且隐藏对应滑块，切换后恢复原值；返回总体 0.00–8.99（两种混合模式最大值分别为 8.90 和 8.99），并拒绝负差；比模型接受红球 `0–12`、蓝球 `1–12` 的同单位整数计数，保留顺序、约为最简整数比并计算商，对终止小数精确格式化、非终止小数标记近似。百分率模型计算 `A/N×100%`，校验非负有限比较量与正有限基准量；历史百分比增减模型计算 `|N−O|` 与 `|N−O|/O×100%`，校验 O>0、N≥0；基准量反求模型计算 `N=A/(p/100)=100A/p`，校验 A>0、p>0、N>0，非整除结果标“≈”；连续变化模型计算 `M=O(1+r1/100)`、`N=M(1+r2/100)`及百分数数值 `((N−O)/O)×100 = r1+r2+r1*r2/100`，实际总体变化率为 `(r1+r2+r1*r2/100)%`，校验 O>0、r1>-100、r2≥-100。初中物理浮力模型 `archimedesBuoyancyState` 计算 `F浮=G排=m排g=ρ液gV排`，校验浸入比例、液体密度、排开体积和 SI 换算边界，固定 `g=9.8 m/s²`；液体压强模型 `liquidPressureState` 返回静止均匀液柱造成的压强增量 `Δp=ρgh`，在正密度、非负深度、正有限重力下检查溢出，并不把液面外压 `p₀` 混入表压；机械功率批次使用独立 `mechanicalPower` 计算模型，按 `W=Fs` 与 `P_avg=W/Δt=Fs/Δt` 校验 `Δt>0` 和同向边界；动滑轮批次使用 `movablePulleyState` 校验正有限重力、提升高度及中间结果溢出，并按理想模型返回张力、拉力、绳端距离、输入/有用功与 100% 效率；定滑轮纯模型 `src/lib/fixedPulley.ts` 校验正有限质量、重力加速度和提升高度，并计算 `F=T=G=mg`、`s_rope=h` 与理想输入/有用功；固体压强由 `solidPressureState` 将 cm² 换算为 m² 后计算平均压强 `p=F⊥/S`，拒绝负/非有限法向力、非正/非有限面积及溢出值；新浮沉主题由 `objectBuoyancyState` 按 SI 单位比较完全浸没时的浮力与物重，拒绝非正/非有限输入及非有限力结果，并只返回净力和释放瞬间初始趋势，不模拟后续运动。连通器使用 `communicatingVesselsState`：按 `Δp=ρgh` 计算同一水平基准面的表压增量，校验正密度、非负深度、正重力和有限结果；等高结论额外要求同种静止液体与各自由面相同外压。漂浮与悬浮平衡使用 `floatingEquilibriumState`：较轻物体按密度比计算浸没体积分数，等密度时返回中性浮力；物体更密时仅给出完全浸没的受力比较，不伪造自由漂浮平衡或模拟沉底。平面镜成像使用 `src/lib/planeMirrorImage.ts`，以镜面对称模型计算像距、像高并校验有限正值和光线几何边界；理想薄凸透镜焦距外成实像使用 `src/lib/thinConvergingLens.ts`，由薄透镜方程和带符号放大率计算像距、像高，并校验 `f>0`、`dₒ>f` 与有限结果；理想薄凹透镜虚像使用 `src/lib/thinDivergingLensImage.ts`，校验 `f<0、dₒ>0、hₒ>0`，计算 `dᵢ=fdₒ/(dₒ−f)`、`m=|f|/(dₒ+|f|)` 和 `hᵢ=mhₒ`，显式处理有限结果与虚像几何边界；比热容模型 `src/lib/specificHeat.ts` 校验质量、比热容为正且有限、温差非负，并拒绝非有限/溢出结果，只表示吸热升温简化关系；潜热模型 `src/lib/latentHeatOfFusion.ts` 按 `Q=m_melt L_f` 计算熔化吸热量，校验非负有限初始质量、`0≤熔化分数≤1` 与中间/结果溢出，并仅描述初始 0°C 纯冰在熔点熔化。
- **动画**：`src/animations/registry.ts` 将各知识专属动画映射到 `React.lazy` 模块；小数位值百分格以整数百分格计数，十分位和百分位各为 0–9，目标范围 0.00–0.99，整个百格表示 1。小数加法动画以竖式按列显示十位、个位、十分位、百分位，严格对齐小数点并逐步演示进位；保留双百分位输入，也支持 A 或 B 任一侧到十分位的混合模式，此时将对应百分位补 0 并从控制面板隐藏该百分位滑块，切回保留原值；默认 6.68+5.57=12.25，混合例 6.6+5.57=12.17 与 6.68+5.5=12.18，不作为通用小数计算器。小数减法动画以三列竖式逐步显示百分位与十分位借位，必要时从个位借出；支持双百分位、A 到十分位/B 到百分位及 A 到百分位/B 到十分位；混合时分别将 A 或 B 的百分位补 0 并隐藏相应滑块，切回保留原值；示例包括 `5.1−2.87=2.23` 和 `5.13−2.8=2.33`；限定 A≥B 的 1.00–9.99 输入并对负差参数提示调整。比值动画独立加载，按进度依次显示同单位球数、红:蓝有序比、两项同除的约分过程和前项除以后项的比值；百分率动画独立加载，以基准量对应的 100% 刻度比较 A 与 N，并依次显示基准、比较量、约分比值与百分数换算，演示范围为 0–400%；基准量反求动画使用同一数量刻度的 kg 条形图，依次显示 A、p 与 N；简单统计图动画以独立 SVG 和 0 起点统一刻度比较四类整数频数，保留零频数类别；连续变化动画依次显示 O、M、N，并以 M 作为第二次变化基准；液体压强 SVG 以进度呈现液面下深度，实时显示 `Δp=ρgh` 并对比同一水平面的等压关系；长方体体积 3D 动画按进度计算 `l×w×h(t)`，尺寸相等时注明 `a³` 特例。组件接收统一参数、进度和画质属性，不用通用装饰效果替代。宽幅图形外层可聚焦，并通过左右方向键横向查看。新 `CommunicatingVesselsAnimation` 独立懒加载，图示底部连通的不同管形、等高自由面和同一水平面压强推导；`FloatingEquilibriumAnimation` 为上一批历史动画，图示部分浸没漂浮和完全浸没中性悬浮，并以可见说明限制物体更密时的力比较边界。`PlaneMirrorImageAnimation` 通过 `plane-mirror-image-2d` 懒加载，绘制镜前真实反射光线及镜后虚线反向延长线，参数联动像距、像高；`ConvergingLensRealImageAnimation` 通过 `converging-lens-real-image-2d` 懒加载，绘制近轴平行光、光心光线和焦点光线，并在透镜另一侧共同交于倒立实像；比热容主题 `SpecificHeatAnimation` 由 `specific-heat-2d` 独立懒加载，展示 `Q=mcΔT` 与 J/kJ 读数，动画步骤不代表真实加热时间。`FixedPulleyAnimation` 通过 `fixed-pulley-2d` 独立懒加载，专门展示定滑轮改向、力与绳端距离关系；读数由纯模型实时计算。
- **上一批折射主题**：`src/lib/refraction.ts` 独立处理斯涅尔定律、临界角和全反射边界；`RefractionAnimation` 由动画注册表懒加载，以二维 SVG 呈现法线、入射与折射射线，边界与几何由独立单元测试覆盖。
- **上一批平面镜成像主题**：`src/data/junior-physics/plane-mirror-image.topic.ts` 定义 `junior-plane-mirror-image`；`src/lib/planeMirrorImage.ts` 是纯计算模型；`PlaneMirrorImageAnimation` 由 `plane-mirror-image-2d` 按需加载；模型、组件及 `e2e/junior-plane-mirror-image.pw.ts` 分别覆盖数值、光线路径和页面交互。
- **上一批凸透镜焦距外实像主题**：`src/data/junior-physics/converging-lens-real-image.topic.ts` 定义 `junior-converging-lens-real-image`；`src/lib/thinConvergingLens.ts` 为纯计算模型；`ConvergingLensRealImageAnimation` 按需加载；单测与 E2E 覆盖。
- **上一批凸透镜焦距内虚像主题**：`src/data/junior-physics/converging-lens-virtual-image.topic.ts` 定义 `junior-converging-lens-virtual-image`；`src/lib/thinConvergingLensVirtualImage.ts` 为独立边界检查计算模型；`ConvergingLensVirtualImageAnimation` 通过 `converging-lens-virtual-image-2d` 懒加载；单测与 `e2e/junior-converging-lens-virtual-image.pw.ts` 覆盖计算、射线几何和练习流程。
- **上一批凹透镜虚像主题**：`src/data/junior-physics/diverging-lens-virtual-image.topic.ts` 定义 `junior-diverging-lens-virtual-image`；`src/lib/thinDivergingLensImage.ts` 为独立边界检查计算模型；`DivergingLensImageAnimation` 通过 `diverging-lens-virtual-image-2d` 懒加载；模型/动画单测与 `e2e/junior-diverging-lens-virtual-image.pw.ts` 覆盖公式、射线几何和交互。

- **上一批焦耳热主题**：`src/data/junior-physics/joule-heating.topic.ts` 定义 `junior-joule-heating` 草稿；纯模型 `src/lib/jouleHeating.ts` 按 `P=I²R` 和恒定区间 `Q=PΔt` 计算功率、热量 J 与 Wh，输入和结果校验有限性，时间控件由 min 转 s；时变一般式 `Q=∫I(t)²R(t)dt` 只作为适用边界说明。`JouleHeatingAnimation` 经 `joule-heating-2d` 独立懒加载；SVG、模型、主题与 `e2e/junior-joule-heating.pw.ts` 分别覆盖读数、动画步骤和交互。
- **上一批比热容主题**：`src/data/junior-physics/specific-heat-temperature-change.topic.ts` 定义 `junior-specific-heat-temperature-change` 草稿，数据经 `TopicSchema` 校验并加入全局目录；`src/lib/specificHeat.ts` 为独立纯计算模型，输入限定正有限质量/比热容、非负有限温差并检查结果溢出；`SpecificHeatAnimation` 通过 `specific-heat-2d` 按需加载 SVG。来源记录水和铜的近似比热容；相变、潜热、散热、做功、混合/量热及温度分布不在范围。模型、主题数据、动画读数和 `e2e/junior-specific-heat-temperature-change.pw.ts` 有独立测试；记录保持 `draft`、`lastReviewed=null`。
- **上一批热平衡混合主题**：`src/data/junior-physics/thermal-equilibrium-mixing.topic.ts` 定义 `junior-thermal-equilibrium-mixing` 草稿；`src/lib/thermalEquilibriumMixing.ts` 为独立纯模型，验证输入有限性、正质量、水温范围及冷热条件，计算共同温度和热量收支并拒绝溢出；`ThermalEquilibriumMixingAnimation` 通过 `thermal-equilibrium-mixing-2d` 按需加载 SVG。模型限同种液态水、理想绝热混合与相同比热容近似恒定；来源为 OpenStax University Physics Volume 2 §1.4 和 Chemistry 2e §5.2；计算、主题、动画及 E2E 均有测试，记录保持草稿。
- **当前线膨胀主题**：`src/data/junior-physics/linear-thermal-expansion.topic.ts` 定义 `junior-linear-thermal-expansion` 草稿；`src/lib/linearThermalExpansion.ts` 实现 `ΔL=αL₀ΔT` 的小温差线性近似，并检查正有限初始长度/系数、有限温差、结果溢出及末长边界；`LinearThermalExpansionAnimation` 经 `linear-thermal-expansion-2d` 独立懒加载，明确视觉夸大与进度非真实时间。主题系数为铁/铜/铝代表值，OpenStax §1.3 与 HyperPhysics 表用于公式和差异核对；模型、动画、数据及 `e2e/junior-linear-thermal-expansion.pw.ts` 有专门测试，课程映射待核，记录保持 `draft`、`lastReviewed=null`。
- **本地状态**：`src/stores/uiStore.ts` 以 Zustand `persist` 保存主题偏好；`src/stores/learningStore.ts` 以独立的版本号 `1` 本地保存收藏 ID 与已学完 ID。二者不上传服务端，知识内容本身不随学习状态修改。
- **样式**：`src/styles.css` 使用 CSS 变量实现亮/暗主题和响应式排版；小学和初中目录、动画与练习界面沿用同一主题系统。

## 路由与部署路径

采用 Hash 路由，标准详情链接为 `/#/topic/<id>`。线上对照发现旧的普通 `/topic/<id>` 路径会回到首页；`src/App.tsx` 现于挂载 `HashRouter` 前将此类路径规范为对应 Hash 详情路由。`vite.config.ts` 默认生产资源基路径仍为 `/MathPhysics-3D/`，适用于 GitHub Pages；当前 Cloudflare Pages 根域部署须用 `VITE_BASE_PATH=/` 构建。现有站点为 `https://mathphysics-3d.pages.dev`，本地构建通过根路径生产预览测试；新构建发布状态由路线图记录。

## 数据与动画约定

每条知识记录包含唯一 ID、LaTeX、变量/单位、适用条件、推导、参数边界、示例、练习、相关知识、教材范围、来源及审核状态。动画从记录的注册类型按需加载；参数读数由组件中的公式模型计算。首页公式仅在接近视口后挂载 KaTeX 渲染器，缺少 `IntersectionObserver` 时采用直接渲染回退。小学目录依据课程标准学段建立参考导航；初中目录按七至九年级常见教材编排建立参考入口，并标注为第四学段。两者的具体年级和顺序都不能据此声称全国教材统一。

## 检查策略

Vitest 覆盖数据 Schema、年级目录、关联链接、搜索、关键计算、动画读数、练习答题和应用路由；包含学习状态、小数位值百分格、小数加法进位、小数减法两级连续借位及小数乘整数带整数部分的百分之一重组；小数减法模型边界与结果格式的测试已通过，Production 部署 ID `204cbcff-6a3d-4c42-8399-13a9d1681ec0`、比值精确小数格式化/穷举边界和分步显隐、凹透镜负焦距虚像模型与边界、百分数模型 0–100 全范围及百分格进度、百分率非有限/负值/零基准拒绝；新基准量反求模型的边界由历史批次测试覆盖；连续变化模型覆盖两次变化、-100% 边界、总变化率和练习；分数约分与近似格式化、长方体/正方体体积公式与单位/练习数据，以及公式预览延迟挂载回归测试。历史平均数批次结果：严格类型检查通过；Vitest 40 个文件、241 项通过；Playwright 开发服务器和根路径生产预览各 38 项通过；入口 JS 514.94 kB（gzip 157.58 kB），平均数懒加载块 3.59 kB（gzip 1.65 kB），3D 块 891.51 kB（gzip 239.44 kB）；Cloudflare 部署 `d5914c07-df3f-4a8b-acc2-b3226e0b8bc7` 成功，正式站 3 项 Chromium Playwright 验收通过：390/320px 桌面 CSS 视口模拟覆盖首页交互、无横向溢出、三道练习、Hash 刷新、草稿提示、四柱进度、`20÷4=5`、`24÷4=6` 与播放/暂停/重置；不等同真机/触屏/读屏验收。

液体压强主题页面测试位于 `e2e/junior-liquid-pressure.pw.ts`，凹透镜虚像主题测试位于 `e2e/junior-diverging-lens-virtual-image.pw.ts`；其余 Playwright 浏览器用例位于 `e2e/phase-seven.pw.ts`、`e2e/next-content.pw.ts`、`e2e/primary-percent-of-quantity.pw.ts`、`e2e/primary-percent-rate.pw.ts`、`e2e/primary-percent-change.pw.ts`、`e2e/primary-whole-from-percent.pw.ts`、`e2e/primary-cuboid-volume.pw.ts`、`e2e/primary-bar-chart.pw.ts` 和 `e2e/decimal-integer-multiplication.pw.ts`。基准量用例覆盖默认读数、参数端点、进度、近似、三道练习和深链刷新；连续变化用例覆盖 `O→M→N`、两次基准、端点、总体变化率、三道练习和深链刷新；凹透镜用例覆盖入口、默认/联动读数、窄屏与练习；小数乘整数 E2E 覆盖 `0.00–9.99` 输入、`89.91` 最大端点、整单位摘要、零乘数、练习及 320 px 深链刷新；小数减法的 E2E 验收结果待补录；目标覆盖混合补零、默认与连续借位读数、参数边界、负差提示、练习、320/390/1265 px 公式适配及 Hash 深链刷新。默认配置以 Vite 开发服务器运行；生产预览先用 `VITE_BASE_PATH=/ npm run build` 构建，并以 `VITE_BASE_PATH=/ npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` 启动；两个步骤都必须使用根路径配置，避免 Vite 默认的 GitHub Pages 子路径重定向。结果不等同真机、触控或读屏验收。


小数乘整数模型 `src/lib/decimalIntegerMultiplication.ts` 将 `0.00–9.99` 因数换算为整数个百分之一；纯模型以整数乘法得到最多 8991 个百分之一，并拆为整单位和余数。`DecimalIntegerMultiplicationAnimation` 按进度展示重复组、百分之一数和结果；整单位示意最多画 8 个方块，额外数量用完整计数摘要表示，避免生成超出 SVG 视口的图形。新参数 `wholePart` 与十分位/百分位、整数乘数使用相同的 0–9 归一化规则。主题维持 `draft`、`lastReviewed=null`。

历史浏览器检查确认 Hash 深链可用，修复普通 `/topic/<id>` 路径的归一化；同时保留此前修复的 Skip link 与 HashRouter 冲突处理（现为原地聚焦主要内容）和宽图区域方向键横向滚动。上述 Playwright 结果只说明桌面 Chromium 中设置 CSS 视口时这些浏览器用例通过，不是实际手机、触屏手势、屏幕阅读器或真实 GPU/低性能设备验收；也不能代替教材核验、公式学科审核或教师审核。

历史百分数意义批次：类型检查通过；Vitest 28 个文件、163 项通过；Playwright 开发服务器和根路径生产预览各 19 项通过；根路径生产构建入口 486.16 KB（gzip 150.37 KB），百分数动画分块 3.37 KB（gzip 1.55 KB）。长方体 3D 模块保持按需加载；构建提示 Zod 依赖源码注释问题和较大的 3D 分块。自动化结果不等同教师或学科审核；该历史批次记录继续为 `draft`；构建已直接上传至 Cloudflare Pages 正式站点，线上桌面 Chromium 百分数用例通过。

上一批 `percent-meaning-2d` 为独立懒加载 SVG，`src/lib/percent.ts` 使用整数百分份数生成分数与固定两位小数。参数和 100 格示意范围为整数 0–100；一般百分数不限于此。动画目标与当前已填格数分开，统一播放进度驱动实际填充；待教师或学科专家审核。

历史百分率批次：`src/lib/percentRate.ts` 与 `PercentRateAnimation` 各自分离，计算模块处理 `A/N×100%`、正基准边界、约分和舍入近似标记；专属 SVG 由注册表按需加载。本地验证为类型检查通过、Vitest 32 个文件/187 项通过、开发服务器和根路径生产预览 Playwright 各 23 项通过；根路径生产入口为 493.98 kB（gzip 152.31 kB），动画分块 5.72 kB（gzip 2.39 kB）。知识记录仍为 `draft`，自动化测试不是学科审核。
## 历史批次数据约定：百分比增加与减少

历史快照：`primary-percent-change` 由独立计算模型与懒加载 SVG 表达已知原量/新量：O=20–100、N=0–200（步长 10），四阶段为原量、新量、变化量、变化率，默认 60→90 增加 50%。数据条件要求同类同单位 O>0、N≥0；历史测试、部署与线上核验不属于当前批次。

历史 `primary-whole-from-percent` 由独立计算模型与懒加载 SVG 表达 `N=100A/p`：A=10–100、p=10–200（步长 10），默认 30kg÷50%=60kg；要求 A>0、p>0，记录保持 `draft`、`lastReviewed=null`。该历史批次测试与线上核验结果见[路线图](ROADMAP.md#历史批次已知百分率与比较量求基准量)。


## 上一批 `primary-successive-percent-change`

上一批新增独立计算模型与懒加载 SVG：输入 O=20–100、r1=-90–100、r2=-100–100（步长均为 10），按 `O→M→N` 展示两次变化；默认 `100→120→96`，总体变化率 -4%，第二次以 M 为基准。模型边界为 `O>0、r1>-100、r2≥-100`，仅支持两次变化，不含连续更多次、倒求或真实利税。该记录保持 `draft`、`lastReviewed=null`；上一批验证已完成：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 32 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 507.04 kB（gzip 155.23 kB）、新动画块 6.16 kB（gzip 2.25 kB），存在 Zod 注释和超过 500 kB 代码块警告；Cloudflare Production 发布 ID 为 `53453f50-345c-4d87-97aa-111de476702d`，正式站 3 项 Playwright Chromium 验收通过，覆盖首页 34/17、草稿、公式、默认值与端点、三道练习、Hash 深链刷新和 320/390 px 桌面模拟。不表示真机触屏、读屏或学科审核。

## 历史批次 `cuboid-volume`

`cuboid-volume` 保留原 ID，从阶段一工程示例迁入 `src/data/primary-math/topics.ts`，仍用 `cuboid-3d` 注册表按需加载。计算继续使用 `cuboidVolume`；动画展示 `V=lwh=Bh`、`B=l×w`，正方体通过相等尺寸条件提示 `V=a³`。新增三道练习和对应数值测试；公开方法来源只用于公式方法核对，不确定中国教材年级。主题保持 `draft`。


## 历史批次：匀速直线运动内容边界

`uniform-motion` 现归入小学数学目录而非阶段一工程演示统计。数据关系为 `s=vt`，反求速度限定 `t>0`，反求时间限定 `v>0`；同方向、恒速、直线运动且使用相容单位（示例 m/s、s、m）。速度为零时路程为 0；`0/0` 不用于唯一反求时间，也不用于零时间反求速率。平均速率可表达总路程/总时间，但演示不覆盖变速或转弯。该条目含三道分别求路程、速度、时间的练习，保持 `draft`、`lastReviewed=null`。


## 上一批：两电阻串并联电路

初中物理数据位于 `src/data/junior-physics/topics.ts`，新增 `junior-series-parallel-circuit`，经 `TopicSchema` 校验，并通过 `series-parallel-circuit-2d` 注册为独立懒加载 SVG。`src/lib/physics.ts` 中的 `seriesParallelCircuitState(mode, voltage, resistance1, resistance2)` 是上一批纯计算模型，负责校验有限输入并返回等效电阻、源电流、支路电流与电压；`src/lib/seriesParallelCircuit.test.ts` 覆盖串并联数值关系、零源电压、非法输入及溢出拒绝。

参数 Schema 增加可选 `choices` 离散选项，保持数值参数、范围与步长的既有校验；`AnimationController` 对此类参数渲染带 `role=group`、`aria-pressed` 的按钮组，其他参数仍使用滑块。串并联动画调用同一模型并更新 SVG 读数。新增 Playwright 用例位于 `e2e/junior-series-parallel-circuit.pw.ts`，检查首页入口、模式切换、参数联动、练习、Hash 深链与窄屏桌面视口。


## 上一批：浮力与阿基米德原理

初中物理新增 `junior-archimedes-buoyancy`，由 `TopicSchema` 校验并通过动画注册表按需加载专属 SVG。`src/lib/physics.ts` 中的 `archimedesBuoyancyState` 为纯计算模型，负责按浸入比例、液体密度、排开体积与固定 `g=9.8 m/s²` 计算 `F浮=G排=m排g=ρ液gV排`；体积控件的 L 输入先换算为 m³，显示使用 SI 单位。模型与动画边界只覆盖排开液体体积和浮力，不模拟自由落体、不判断浮沉平衡、不扩展液体压强整章。

动画注册表新增浮力专属懒加载注册项；三道练习已设计，本地自动化通过，随后随前序批次部署至正式站并完成 55 项线上浏览器验收。记录继续保持 `draft`、`lastReviewed=null`，本地和线上测试都不等于学科审核。

## 上一批：液体内部压强与深度关系

新增 `junior-liquid-pressure`，由 `TopicSchema` 校验，并通过 `liquid-pressure-2d` 注册独立懒加载 SVG。`src/lib/physics.ts` 中的 `liquidPressureState` 以静止均匀液体和恒定近地重力计算液柱压强增量 `Δp=ρgh`；总压强表达式另写为 `p=p₀+ρgh`，不将液面处外部压强混入模型返回值。动画展示自由液面、竖直深度、液柱和同水平面的等压示意；主题含推导、示例和三道练习，保持 `draft`、`lastReviewed=null`。


## 历史批次：恒力与直线位移同向时的区间平均机械功率

初中物理数据新增 `junior-mechanical-power`，由 `TopicSchema` 校验并通过独立懒加载注册项加载专属 SVG。`src/lib/mechanicalPower.ts` 计算 `W=Fs` 与 `P_avg=W/Δt=Fs/Δt`，约束单个恒力、非零同向的 `F` 与 `s`、以及 `Δt>0`；`F=0` 或 `s=0` 返回零功和零功率，并将方向视为未定义。参数范围为 `F=0–50 N`、`s=0–10 m`、`Δt=1–10 s`，默认值产生 `100 J` 和 `10 W`；进度是讲解步骤而非物理时间。该力的平均功率不自动等于净功率或动能变化率。本地类型检查、314 项单测、根路径构建及开发版/生产预览各 67 项浏览器测试通过；正式部署和线上验收尚未完成。

## 上一批动滑轮主题路径

`src/data/junior-physics/movable-pulley.topic.ts` 保存 `junior-movable-pulley` 结构化草稿，校验后加入 `juniorPhysicsTopics` 并汇入全局知识库；`movable-pulley-2d` 由 `src/animations/registry.ts` 懒加载 `MovablePulleyAnimation`。SVG 的状态与纯函数 `src/lib/movablePulley.ts` 共用输入，计算理想两段支撑绳关系、位移交换和功账目。内容、计算和组件各自有测试；主题维持 `draft` 与 `lastReviewed=null`，自动化检查不代表学科审核。
本批本地验证通过：严格类型检查；Vitest 60 个文件、330 项；Chromium 开发版及根路径生产预览各 73 项；`VITE_BASE_PATH=/ npm run build`。构建产物为入口 JS 575.32 kB（gzip 175.43 kB）及动滑轮懒加载块 7.97 kB（gzip 2.98 kB）；仍提示 Zod 依赖注释及 891.51 kB 的 3D 分块警告。Cloudflare Pages Production 部署 ID `6f46fc41-ae4d-4fb6-b867-67a3b650e1c0`，正式域名 73 项 Chromium 测试通过。

## 上一批：固体压强与受力面积

`src/data/junior-physics/solid-pressure.topic.ts` 定义 `junior-solid-pressure` 结构化草稿，加入初中物理目录并汇入全局记录；`solid-pressure-2d` 经动画注册表独立懒加载 `SolidPressureAnimation`。纯函数 `src/lib/solidPressure.ts` 统一校验法向力、实际接触面积、cm²→m² 换算及压强结果有限性，返回 Pa 读数；组件另计算相同法向力、面积加倍后的对照值。主题数据、纯模型、动画组件和浏览器验收分别有测试；SVG 替代文本与可见说明明确平均压强、局部压强未模拟，以及只有水平静止且无其他竖直外力/加速度时支持力才等于重力。新主题保持 `draft`、`lastReviewed=null`。

上一批本地验收：`npm run typecheck` 通过；Vitest 62 个文件、337 项通过；Chromium 开发服务器和根路径生产预览各 76 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 580.10 kB（gzip 176.66 kB），固体压强懒加载块 6.10 kB（gzip 2.35 kB）；构建仍提示 Zod 依赖注释及 3D 分块 891.51 kB 的体积警告。已部署至 Cloudflare Pages Production（`262fadb1`），正式站 Chromium 线上验收 76 项通过；自动化不等同真机触控、读屏或学科审核。

## 上一批：物体的浮沉条件

`src/data/junior-physics/object-buoyancy-condition.topic.ts` 定义 `junior-object-buoyancy-condition` 草稿，加入初中物理目录并汇入全局知识库。`object-buoyancy-condition-2d` 经动画注册表独立懒加载 `ObjectBuoyancyConditionAnimation`；纯函数 `src/lib/objectBuoyancy.ts` 将全浸没体积按 SI 单位计算 `F浮`、`G`、向上为正的合力及趋势。主题数据、计算模型、组件读数和浏览器入口均有测试。此模型限静止释放瞬间，不推进运动状态；主题保持 `draft`、`lastReviewed=null`。


## 上一批：连通器主题路径

`src/data/junior-physics/communicating-vessels.topic.ts` 定义 `junior-communicating-vessels` 草稿，并通过 `communicating-vessels-2d` 注册独立懒加载 `CommunicatingVesselsAnimation`。`src/lib/communicatingVessels.ts` 是纯计算模型，按 `Δp=ρgh` 返回密度、深度、重力和表压增量；动画与数据共同限定底部连通、同种静止均匀液体和相同自由面外压，并明确不模拟流动、毛细效应、不同液体或不同外压。默认 `ρ=1000 kg/m³、h=2 m、g=9.8 m/s²`，表压 `19,600 Pa`；自动化、部署与线上验收状态尚未填写。
## 上一批：直流电路中的电功率与电能
`src/data/junior-physics/electric-power-energy.topic.ts` 定义 `junior-electric-power-energy` 草稿，并通过 `electric-power-energy-2d` 注册独立懒加载 `ElectricPowerEnergyAnimation`。`src/lib/electricPowerEnergy.ts` 是纯计算模型，按 `I=U/R`、`P=UI` 和恒功率 `E=PΔt` 返回电流、功率与电能；`P=I²R=U²/R` 明确限于欧姆电阻，时间由分钟换算为秒。默认 `U=6 V、R=20 Ω、Δt=1 min`，返回 `0.30 A、1.80 W、108 J=0.0300 Wh`。本地验证为类型检查通过、Vitest 70 个文件 393 项通过、Chromium 开发版与根路径生产预览各 88 项通过，根路径构建入口 604.53 kB（gzip 182.72 kB），电功率动画块 5.66 kB（gzip 2.25 kB）；已部署 Cloudflare Pages Production，正式域名 3 项定向 Chromium 验收通过。

## 上一批：光的折射（历史快照）

`junior-refraction` 位于初中物理草稿数据中；折射批次完成时总结构化记录为 52 条（小学数学 23、初中数学 4、高中数学 2、初中物理 17、高中物理 6，工程演示 0）。记录保持 `draft`、`lastReviewed=null`。主题使用独立按需加载的二维 SVG 动画和纯计算模型：在单平面介质界面上按 `n1 sinθ1=n2 sinθ2` 计算折射角，角度统一从法线量起；折射率为 `1–1.7`、步长 `0.001`，入射角交互为 `0–89°`。以上计数是折射批次完成时的历史快照，不是当前总量。

模型显式处理临界比值 1 的边界和浮点小容差：当 `n1>n2` 时 `sinθc=n2/n1`，临界时折射角 `θ2=90°`；超过临界角不绘制反射光。它仅表达二维折射方向和讲解步骤，不模拟透镜、色散或反射强度。该批历史验收包括严格类型检查、Vitest 72 个文件/403 项、完整开发版与根路径生产预览各 91 项 Chromium 测试，以及正式站主题定向 3 项测试；部署 ID 为 `033178a0-ab9c-425c-911f-18402719eb28`。这些验证不代表当前批次结果。

## 上一批：平面镜成像的物像关系

`junior-plane-mirror-image` 位于初中物理草稿数据中，使用纯计算模型 `src/lib/planeMirrorImage.ts` 返回与物距、物高相同的像距和像高，并拒绝非有限或非正输入。`PlaneMirrorImageAnimation` 通过 `plane-mirror-image-2d` 懒加载；SVG 将镜前真实反射光线与镜后虚线反向延长线分开绘制，控件变化会更新物像几何。主题数据、模型、动画组件和浏览器流程分别由单元测试与 Playwright 覆盖；记录仍为 `draft`、`lastReviewed=null`，等待学科审核。

- **上一批混联电路主题**：`src/data/junior-physics/mixed-series-parallel-circuit.topic.ts` 定义 `junior-mixed-series-parallel-circuit`；纯计算模型位于 `src/lib/mixedSeriesParallelCircuit.ts`，专门校验理想稳态直流 `R₁+(R₂∥R₃)` 输入、等效电阻与输出溢出；`MixedSeriesParallelCircuitAnimation` 经 `mixed-series-parallel-circuit-2d` 懒加载，渲染并联支路、极性、常规电流方向与六项读数。模型、主题、动画组件和 `e2e/junior-mixed-series-parallel-circuit.pw.ts` 分别覆盖数值、边界、拓扑、参数联动、练习和窄屏。

## 上一批：比热容与温度变化

`junior-specific-heat-temperature-change` 使用纯计算模型和独立懒加载 SVG；本批严格 TypeScript 检查、Vitest 88 个文件/525 项、Chromium 开发版及根路径生产预览各 113 项通过。根路径构建入口 JS 649.48 kB（gzip 195.64 kB），动画块 5.80 kB（gzip 2.20 kB），Three.js 3D 分块警告仍在。Cloudflare Pages Production deployment `7d848235-3a8f-41c8-9fcf-1e33c2aa473e`，正式域名与部署别名各 3 项线上 E2E 通过；部署 Source `6434614` 对应公开仓库 `main` 提交 `64346145fe2752230b3891a96fa33c2bd8427756`。主题保持 `draft`；自动化不等于教材映射、学科审核或真实设备验收。


## 上一批：潜热模型与交互动画

数据主题位于 `src/data/junior-physics/latent-heat-of-fusion.topic.ts`，数值模型位于 `src/lib/latentHeatOfFusion.ts`，专属 SVG 动画由 `latent-heat-of-fusion-2d` 注册并按需加载。模型输出熔化质量、剩余冰质量、吸收潜热及完全熔化热量；动画进度仅映射熔化分数。主题、纯模型、SVG 端点状态和端到端页面均有单独测试；源文献与教学模型范围不混同，记录仍为 `draft`、`lastReviewed=null`。

- 上一批部署记录：Cloudflare Pages Production ID `6b4bd867-be00-4705-9f8d-6bffb01cf0ef`，正式域名与部署别名各 3 项定向 Chromium E2E 通过，双方首页与入口 JS 均为 HTTP 200。实现提交 `ed29e2d78af8788a51ce2ac461aa4099e8ca004b` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；部署验收不替代学科审核。

## 历史批次：弹簧的弹性势能与形变量

`src/data/junior-physics/spring-elastic-potential-energy.topic.ts` 定义 `junior-spring-elastic-potential-energy` 草稿；纯模型 `src/lib/springElasticPotentialEnergy.ts` 的 `springElasticPotentialEnergyState` 处理理想单簧、小形变线性弹性范围，按 `Uₛ=½kx²` 返回弹性势能，并按 `ΔUₛ=½k(x_f²−x_i²)=−Wₛ` 说明势能变化与弹簧力功的关系。只有在准静态、无耗散且动能变化可忽略时，外力功才等于势能增量；模型不外推非线性、永久形变、振动或其他能量变化。默认 `k=40 N/m`、`x=±0.050 m` 时均为 `0.050 J`。`SpringElasticPotentialEnergyAnimation` 通过 `spring-elastic-potential-energy-2d` 在 registry 中懒加载；主题保持 `draft`、`lastReviewed=null`。


## 历史批次：大气压与托里拆利水银气压计
`src/data/junior-physics/atmospheric-pressure.topic.ts` 定义保持 `draft` 的 `junior-atmospheric-pressure`；纯模型 `src/lib/atmosphericPressure.ts` 以管顶压强近似为零的理想边界，分别计算水银柱和等效水柱高度。`AtmosphericPressureAnimation` 由 `atmospheric-pressure-2d` 注册并懒加载；首页动画类型/标签映射、参数切换和讲解进度均接通。模型、动画组件、主题 Schema、目录计数和 `e2e/junior-atmospheric-pressure.pw.ts` 各有自动化覆盖。计数为 33 条初中物理、68 条结构化记录；自动化只证明工程和数值一致，不构成课程映射或学科审核。

## 已完成批次：小数除以整数扩展

小学数学草稿 `primary-decimal-integer-division` 保留百分位输入 `H=0–999` 与正整数除数 `n=1–9`，并新增 `precisionMode`：十分位输入 `T=0–99` 在模型边界内归一化为 `H=10T`。纯计算模型 `src/lib/decimalIntegerDivision.ts` 继续返回整百分之一商、余数、千分位观察值和四舍五入结果；整除结果为精确值，非整除结果补零后按百分位半入并由界面标记 `≈`。十分位模式由组件显示原始值和补零值、隐藏 H 滑块，切回百分位模式恢复既有 H 值。`DecimalIntegerDivisionAnimation` 由 `decimal-integer-division-2d` 注册项懒加载，按步骤呈现对齐、整百分之一除法、余数补零和舍入；示例含 `6.4÷2=3.20` 与 `6.4÷3≈2.13`，练习为 4 道。主题/模型/动画单测及 `e2e/primary-decimal-integer-division.pw.ts` 覆盖本批交互；自动化不等于课程映射或学科审核。主题保持 `draft`、`lastReviewed=null`，负数、负除数、分数除数与更高被除数精度不在范围。

本批本地验收已通过：`npm run typecheck`、Vitest 140 个文件/882 项、`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建，以及开发和根路径预览 Chromium E2E 各 176/176。构建仍有既有的大型分块警告。公开 `main` 提交 `d4d2cc90248072a696f015a6463b5f027d18f5d3` 已部署至 Cloudflare Pages Production，部署 ID `913a4a28-9099-4160-a4f9-f97ee0bd90f0`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division) 与[部署别名](https://913a4a28.mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division)均通过线上交互、刷新和响应式核验。主题保持草稿，课程映射与学科审核待核。

## 当前小数运算发布边界

`primary-decimal-addition` 已发布到 Cloudflare Pages Production：公开 `main` 提交 `db5295b00ed41fd16607730fa42a9bd95cf135ef`，部署 ID `6e610b79-f7a0-40a7-ac40-d8fbede77084`；主题页为 [正式站](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition) 和 [部署别名](https://6e610b79.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。加法完整套件为 876 项，开发/预览 Chromium E2E 为 175/175；新的选择器布局另在开发、预览及 Production 的 320/390/1265 px 视口测试。`primary-decimal-subtraction` 支持双百分位和 A 到十分位/B 到百分位混合模式，A 补零、隐藏 A 百分位滑块、保持 A≥B；默认 `5.1−2.87=2.23`。本地验收通过：typecheck、Vitest 140 个文件/879 项、根路径构建及开发/预览 Chromium E2E 各 176/176。公开 `main` 提交 `9191e09a495085423c27c7cbdbe119075e2389e6` 已部署 Cloudflare Pages Production，部署 ID `204cbcff-6a3d-4c42-8399-13a9d1681ec0`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction) 与[部署别名](https://204cbcff.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction) 均通过混合模式、补零、双借位、A<B 守卫、模式切换、练习、刷新及 320/390/1265 px 布局检查。减法仍保持草稿、`lastReviewed=null`，课程映射与学科审核待核。已完成的减法发布记录：代码提交 `9191e09a495085423c27c7cbdbe119075e2389e6`，Cloudflare Pages Production ID `204cbcff-6a3d-4c42-8399-13a9d1681ec0`，正式主题页与部署别名均已记录；docs-only 提交 `e30dce2` 已推送 `main`。除法扩展已发布至 Cloudflare Pages Production：代码提交 `d4d2cc90248072a696f015a6463b5f027d18f5d3`，部署 ID `913a4a28-9099-4160-a4f9-f97ee0bd90f0`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division) 与[部署别名](https://913a4a28.mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division)已通过专项线上核验。主题保持草稿，课程映射与学科审核待核。

## 初中数学专题 Production 归档：数字系数一元一次不等式

源码提交 `c3ffb62e2937f4ccb144bd2581a499fe873c804a` 已推送至公开 `main`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `b9668860-619f-4a88-b7ca-1d5ce62dca54`，来源 `c3ffb62`。正式域名和部署别名专题 Chromium 各 **3/3**；全部 **274** 个 `dist` 文件共 **548/548** 次请求均 HTTP 200，并与本地文件大小及 SHA-256 逐项一致。ZIP 与资源哈希见 `ROADMAP.md`。

## 已发布初中数学专题：单项式乘多项式（两项正系数）
`src/lib/juniorMonomialMultiplyPolynomial.ts` 是独立纯模型，校验 `k,a,b` 为 1–6 正整数并返回两次分配结果及展开式；`JuniorMonomialMultiplyPolynomialAnimation` 经 `junior-monomial-multiply-polynomial` 在动画注册表中独立懒加载，按进度展示分配、逐项相乘和汇总。`src/data/junior-math/topics.ts` 记录 `kx(a+bx)=kax+kbx²`、OpenStax §6.3 来源与 `draft`/`lastReviewed=null`。内容边界仅覆盖两项正系数示例，不实现负系数、多个括号、公式法、分组、方程或一般多项式乘法解析器。

公开 `main` 源码提交 `baf9a5cd8ba265431905768d41aacf20c6d5cc17` 已部署至 Cloudflare Pages `mathphysics-3d` Production/main，部署 ID `2ee2bbb5-192d-4a97-81e3-61a9b509bea4`。正式主题页与[部署别名](https://2ee2bbb5.mathphysics-3d.pages.dev/#/topic/junior-monomial-multiply-polynomial)均通过专题 Chromium 4/4；全量 Vitest 367 文件、2193 项通过；双域 dist 资源 540/540 均与本地大小及 SHA-256 一致。

## 已发布初中数学专题：两个二项式相乘（正系数）
`src/lib/juniorBinomialMultiplyBinomial.ts` 是独立纯模型，验证四个正整数系数均在 1–6 范围内，计算四次乘积、中间同类项和最终三项式。`JuniorBinomialMultiplyBinomialAnimation` 通过 `junior-binomial-multiply-binomial` 在注册表按需懒加载，分五步展示过程；主题数据、首页入口、生成索引和 Playwright 专项分别验证目录、公式与交互。范围不实现负系数、更多项、特殊公式或方程。


源码提交 `86e7e7d6974d2fc3ace5d7c9034a2939144b3ddf` 已推送公开 `main`，并部署到 Cloudflare Pages `mathphysics-3d` Production/main，部署 ID `001fd7f1-2420-4671-b922-a3e097193b49`。全量 Vitest 2200/2200、全站 Chromium 838/838；双域专题 Chromium 各 4/4，dist 资源 542/542 与本地文件大小及 SHA-256 一致。根路径构建 271 个文件、5,211,870 B；已生成并逐文件核验 ZIP 归档，SHA-256 为 `bb7cadd1213d09a39fd1435e24432e70e213fc726a9208106432d67672a70078`。

## 已发布初中数学专题：平方差公式（共轭二项式）
源码提交 `a27305a0ad50007111b52364211787b22ac0d309` 已推送公开 `main`，Cloudflare Pages `mathphysics-3d` Production/main 部署 `5b0f0ffd-c0d6-4e12-8606-90839f57f886`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares)、[部署别名](https://5b0f0ffd.mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares)）。全量 Vitest 371 个文件/2206 项、全站根路径 Production 预览 Chromium 842/842、正式域与部署别名专题 Chromium 各 4/4、主题索引 192 项及严格 TypeScript 检查均通过。双域全部 272 个 dist 文件共 544/544 次请求均为 HTTP 200，响应字节数和 SHA-256 与本地构建一致；主题仍为 `draft`，教材映射与人工审核待核。
