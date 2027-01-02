## 小学数学：梯形面积：两底之和乘高的一半（2026-12-31）
新增 `trapezoid-area-2d` 专属懒加载 SVG 三阶段讲解：先标出两条平行底边和两底间垂直高 h，再沿对角线显示两个高均为 h 的三角形及 `½ah、½bh` 面积，最后相加并提取公因数得到 `S=½(a+b)h`。默认 `a=4、b=8、h=3 cm` 得 `18 cm²`；把 a 调到 3 时显示两部分面积 `4.5`、`12 cm²` 与合计 `16.5 cm²`。明确斜边不是高，示例的 a<b 不限制公式；仅作梯形面积演示，不含周长或复合/不规则图形。主题保持 `draft`、`lastReviewed=null`。

动画组件 Vitest **4/4**；模型、动画、主题与覆盖定向 Vitest **67/67**；根路径 Production preview 专题 Chromium **3/3**，包含首页入口、三阶段进度、面积读数、320px 内部键盘横滚与半整数面积练习。完整全站 Playwright **930/937**，7 项范围外失败经隔离复测仍复现；具体故障分类见 `ROADMAP.md`。

**Production 与线上验收**：公开 `main` 源码提交 `3da169a3c14ba2194ec40a053228769db4adee0a` 已推送并核对。Cloudflare Pages `mathphysics-3d` Production/main 部署 `7122b7c9-61af-424c-a195-ba3734683a62`，来源 `3da169a`；[正式域](https://mathphysics-3d.pages.dev/#/topic/primary-trapezoid-area)与[部署别名](https://7122b7c9.mathphysics-3d.pages.dev/#/topic/primary-trapezoid-area)专题 Chromium 各 **3/3**。两域全部 **303** 个 `dist` 文件共 **606/606** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项匹配本地。专属动画 `TrapezoidAreaAnimation-Bnlg-phm.js` 为 **5,301 B**，SHA-256 `bcaf8d76802a23d08931d2eb11ec9c84b936f6ce7eabb288b718e6f3de86b795`；ZIP 与其他关键资源哈希见 `ROADMAP.md`。

## 小学数学：异分母分数大小比较：先通分再比较
新增 `fraction-comparison-different-denominators-2d` 专属懒加载 SVG 三阶段讲解：先列出两组分母倍数并确定最小公倍数，再显示两个分数的等值通分与乘数，最后只比较通分后的分子并显示 `<`、`=` 或 `>`。两条分数条表示同一个整体，默认由 `2/3` 与 `3/5` 得到 `10/15>9/15`。SVG 替代文本在第一步包含两组倍数和最小公倍数，在第二步包含最小公分母、两个乘数与等值分数；live region 同步播报当前步骤数值。舞台可聚焦，窄屏可用左右方向键横向查看；参数非法时不显示结果。范围不含零分数、其他比较方法或其他运算；主题保持 `draft`、`lastReviewed=null`。

本地验收：动画无障碍测试通过；模型、动画、课程登记与覆盖定向 Vitest **78/78**，当前工作树完整 Vitest **449 个测试文件、2,838/2,838**，根路径 Production 构建均通过。新专题 Chromium **4/4**，此前失败的两项在单独复测中 **2/2**；索引 **230** 项，严格 TypeScript 与 `git diff --check` 通过。

**Production 与线上验收**：Cloudflare Pages `mathphysics-3d` Production/main 部署 `ebf6fb7c-f810-49f0-a209-bdeaedd6af20`、来源 `adf6d0e`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-comparison-different-denominators)与[部署别名专题页](https://ebf6fb7c.mathphysics-3d.pages.dev/#/topic/primary-fraction-comparison-different-denominators)交互各 **7/7**。别名首次交互尝试后以新浏览器会话通过 7/7；未见 `console.error` 或 `pageerror`，重载时一条字体请求被浏览器以 `ERR_ABORTED` 取消。两域 **312** 个 `dist` 文件共 **624/624** 次 GET 的响应大小和 SHA-256 均与本地匹配；ZIP 及关键资源指纹见 `ROADMAP.md`。

## 小学数学：点图：在数轴上读取数值频数（2027-01-01）
新增 `primary-dot-plot-2d` 专属懒加载 SVG 四步讲解：先认清 0–4 等距整数刻度，再从固定的 12 条虚构记录逐条放点、将相同值垂直堆叠，最后数点读取频数。点位一一对应于 `[0,1,1,2,2,2,2,3,3,4,4,4]`；完整频数为 `[1,2,4,2,3]`，保留未出现数值刻度的模型能力。阶段进度控制点的呈现，末步显示汇总读数；窄屏舞台可聚焦并用左右方向键横向查看，320px 下页面本身无溢出。只覆盖数值读数与频数比较，不做其他统计量、概率、编辑或总体推断；点图与数值数据呈现参考 Common Core 6.SP.B.4 及 Illustrative Mathematics Puppy Weights，不映射中国教材年级。

模型、动画、课程登记与覆盖定向 Vitest **68/68**；完整 Vitest **459 个文件、2,939/2,939**；严格 TypeScript、**235** 条主题索引和根路径 Production 构建通过。本专题 Chromium **3/3**，包含首页入口、固定 12 点与频数、练习、播放/暂停/重置、320px 键盘滚动及深链刷新，并断言无页面错误和 `console.error`。全站 E2E **986/992**，6 项范围外窄屏失败详见 `ROADMAP.md`，不记为全站通过。

**Production 与线上验收**：公开 `main` 源码提交 `366dbe8555ca5946b952e363261fbf45736ff944`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `621beeea-e21a-401b-bd17-ba22e98de2f6`、来源 `366dbe8`。正式域与[部署别名专题页](https://621beeea.mathphysics-3d.pages.dev/#/topic/primary-dot-plot-fixed-integer-data) Chromium 各 **3/3**；两域共 **634/634** 次构建资源 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地。ZIP 与关键资源哈希见 `ROADMAP.md`。

## 小学数学：扇形统计图：固定分类数据的整体份额（2027-01-01）
新增 `primary-pie-chart-2d` 专属懒加载 SVG 四步讲解：以空白整圆表示 16 人完整整体，核对四类人数合计为 16，读取每类份额，最后按整圆 360° 逐个呈现扇形。固定虚构计数为读书/足球/画画/音乐 8/4/2/2，份额 `1/2、1/4、1/8、1/8`，圆心角 `180°、90°、45°、45°`；相等大小的画画与音乐扇形保留各自类别标签。动画图例、替代文本、读数区与屏幕阅读器播报分别明确类别、人数、份额和圆心角；320px 舞台可聚焦并用左右方向键横向查看，页面本身无溢出。只描述固定分类数据的整体份额，不做百分率、随机概率、代表性推断、趋势、因果解释或数据编辑；主题保持 `draft`、`lastReviewed=null`。

本地验收：定向 Vitest **77/77**，完整 Vitest **461 个测试文件、2,947/2,947**；专题根路径 Production-preview Chromium **3/3**，覆盖首页入口和计数、四个扇形读数、动画控制、320px 内部键盘横滚、三道练习和深链刷新，无 `console.error` 或 `pageerror`。全站根路径 Production-preview Playwright **988/995**；7 项范围外失败为课程导航窄屏 4 项、混联电路公式 1 项、阶段七首页 320px 与 768px 各 1 项，单 worker 隔离复测中 **7/7 仍失败**。Cloudflare Pages 部署 `3c00eb54-4777-411f-8180-54e2f1cc0aa4` 为 Production/main，来源 `11389bf`；正式域与别名专题 Chromium 各 **3/3**，两域 **318** 个资源逐项 HTTP 200、长度和 SHA-256 与本地构建一致。专属动画块 `PrimaryPieChartAnimation-Cd2liIB2.js` **5,001 B**，SHA-256 `a4f434afa061d68f11c2e0f76f758c28136d48098d25e2ed5ec67dd630738121`。ZIP `dist-primary-pie-chart-fixed-categories.zip` **2,321,573 B**，SHA-256 `95663890a89f09ea2458b70172a335cae06c7773ebb375c0b8d13834752c1cb2`，318/318 文件内容完全匹配。

## 小学数学：直方图：按等宽区间读取整数数据频数（2027-01-01）
新增 `primary-histogram-2d` 专属懒加载 SVG 四步讲解：先建立四个等宽相邻区间，再逐条分入固定记录，随后按频数画柱，最后读取并核对总数。固定频数为 `[4,5,6,5]`；图像替代文本和读数区注明左闭右开边界、横轴区间、纵轴频数、20 条合计。舞台可聚焦，320px 窄屏在舞台内部横向滚动并支持左右方向键；页面本身保持无横向溢出。只覆盖固定数据分箱与频数读图，不延伸到相对频率、概率密度、概率推断、不等宽分箱或开放编辑。

验收：模型、动画、课程清单与覆盖定向 Vitest **82/82**；完整 Vitest **463 个文件、2,958/2,958**，严格 TypeScript、主题索引、根路径 Production 构建均通过。专题根路径 Production-preview Chromium **3/3**；全站 E2E **992/998**，6 项失败是范围外课程导航窄屏 4 项、混联电路公式页 1 项、阶段七首页 320px 溢出 1 项。Cloudflare Pages 部署 `cfec9735-eb7e-48e1-92f8-bbe2ea827f0d` 为 Production/main，源码 `078f8ae`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-histogram-equal-width-fixed-integer-data)与[部署别名专题页](https://cfec9735.mathphysics-3d.pages.dev/#/topic/primary-histogram-equal-width-fixed-integer-data)交互各 **3/3**。两域各 **319/319** 个资源、共 **638/638** 次 GET 均 HTTP 200 且长度和 SHA-256 与 `dist` 一致。动画块 `PrimaryHistogramAnimation-BZGOY012.js` **4,910 B**、SHA-256 `2c25576cf96431ce4eae5a622c379d26d1ec2eef281efa04d359eff6d440aac7`；ZIP `/workspace/mathphysics-fraction-next/dist-primary-histogram-equal-width-fixed-integer-data.zip` **2,344,304 B**、SHA-256 `21143a24228048ae540ffc6d6b0a5eab8f4f4d43428729b1bcf22113475ae404`，319/319 文件与 `dist` 精确匹配。

## 小学数学：双条形统计图：比较两组固定分类数据（2027-01-01）
新增 `double-bar-chart-2d` 专属懒加载 SVG 四步讲解：标出共同分类、建立共用零基线和刻度、逐类画出甲/乙班并列柱、最后按图例比较同类数量。固定假设数据为苹果 (9,4)、香蕉 (4,7)、橙子 (5,5)、梨 (2,4)，纵轴 0–10 人、每格 2 人；显示乙班香蕉 7 人、苹果甲班多 5 人、橙子两班同为 5 人。图表替代文本和读数区列全四类、系列与单位；320px 下内部横滚容器为可聚焦 `role="region"`，可访问名称提示左右方向键，左右各滚动 48px，页面本身不溢出。数据不是实际调查，不开放编辑或作代表性推断；主题保持 `draft`、`lastReviewed=null`。


最终专题 Playwright **3/3**；覆盖首页入口及计数、图表/公式/登记教材元数据与动画控制、320px 内部溢出和方向键横移/练习/深链刷新。根页无 console/page error；根路径构建、HTTP 入口资源和 `dist` 字节一致性记录见 `ROADMAP.md`。此前全量 Vitest **451 个文件、2,845/2,845** 在最终 UI 修复前通过，本批未重跑。Cloudflare Pages Production/main 部署 `9d7f43f5-4e78-4774-8d70-b4c6388fb314`，来源 `a6facf2`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-double-bar-chart)与[部署别名专题页](https://9d7f43f5.mathphysics-3d.pages.dev/#/topic/primary-double-bar-chart)交互各 **3/3**。两域均无 `console.error`、`pageerror` 或 HTTP 错误；两域各 **313/313** 个 `dist` 文件共 **626/626** 次 GET 与本地逐字节、SHA-256 一致，ZIP 指纹见 `ROADMAP.md`。

## 小学数学：千分位小数加法中的数位对齐与连续进位（2026-12-31）
新增 `decimal-addition-thousandths-2d` 独立懒加载 SVG：先对齐小数点并说明整数千分之一份数，再依次从千分位、百分位、十分位、个位向左计算，显示各列结果和进位箭头；个位满十时可见进到十位。默认 `5.997+2.006=8.003`，参数可更新为 `1.999+8.001=10.000`；和固定保留三位小数。只接受两个 1.000–9.999 固定三位小数示例范围，不涉及负数输入、混合精度、更高精度或其他运算；页面保留独立三题练习和专题深链，320px 窄屏无页面横向溢出。专题保持 `draft`、`lastReviewed=null`。

验收：逐列进位动画单测 **3/3**，模型与动画定向 Vitest **18/18**，全站 Chromium **923/923**。Production 构建的动画块 `DecimalAdditionThousandthsAnimation-5EwGORML.js` 为 **11,178 B**，SHA-256 `046bba210f8df5dbc2ce142ef93832caff83b8e0f00d7b326a7d1d14908f333a`。

线上验收：Cloudflare Pages Production/main 部署 `fbaa43fd-b32e-4e8d-a02d-053cfc7fbb5f`，来源 `105584b`；[正式域名](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition-thousandths)与[部署别名](https://fbaa43fd.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition-thousandths)交互各 **2/2**。专属动画块及其余构建资源均在两域 HTTP 200 并与本地大小、SHA-256 一致；详细清单摘要见 `ROADMAP.md`。

## 小学数学：重复试验的相对频率与概率估计（2026-12-31）

新增 `probability-from-relative-frequency` 独立懒加载 SVG：以有限记录中事件出现次数 `m` 和总试验次数 `n` 展示 `m/n`，并联动原始分数、约分分数、小数与百分数；默认 `13/20=0.65=65%`。使用固定记录示意和手动输入，不做随机模拟。明确这只是有限记录上的概率估计，不是已知真实概率的精确值，也不保证未来频率稳定或收敛；仅处理 `n>0、0≤m≤n`，不延伸到理论等可能概率、条件/复合概率或分布。参考 [OpenStax《Principles of Data Science》§3.4](https://openstax.org/books/principles-data-science/pages/3-4-probability-theory)。

本地验收：模型、主题、动画与覆盖相关定向 Vitest **69/69**；完整 Vitest **430 文件、2,576/2,576**；严格 TypeScript、主题索引 **220** 项、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过；新专题根路径 Production 预览 Chromium **3/3**。全站 Production 预览 E2E 首轮 **926/934**：7 项既有窄屏溢出失败；另有 1 项消元法专题标题超时在与本专题合并定向复测 **6/6** 中未复现。全站 E2E 不记为通过。动画 chunk `ProbabilityFromRelativeFrequencyAnimation-CaACK3wm.js` 为 **5,290 B**，SHA-256 `7ba253c9d7d2cbf8a34c087d3b48709a25ea642ea81d3aaeb11df673e8e796c9`。

**Production 与线上验收**：公开 `main` 源码提交 `901d8651b7ee404a0a527ac354e82bb510bf0f44` 已推送并核对。Cloudflare Pages `mathphysics-3d` Production/main 部署 `cd903693-fca8-45f4-9d2c-e4255fd6c5c5`，来源 `901d865`；正式域与[部署别名专题页](https://cd903693.mathphysics-3d.pages.dev/#/topic/probability-from-relative-frequency)的 Chromium 各 **3/3**。两域全部 **302** 个 `dist` 文件共 **604/604** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地；ZIP 与关键资源哈希见 `ROADMAP.md`。

## 高中物理：同一直线上两个点电荷的标量电势叠加（2026-12-31）
新增 `senior-two-point-charge-electric-potential-superposition-2d` 专属懒加载 SVG 三阶段讲解：先定位 q₁、q₂ 与两者之间的 P 及 r₁/r₂，再分别显示 `V₁=kₑq₁/r₁` 和 `V₂=kₑq₂/r₂`，最后展示 `V=V₁+V₂=kₑ(q₁/r₁+q₂/r₂)`。控件为 `q₁、q₂=−5…+5 μC`（步长 1 μC）、`r₁、r₂=10…60 cm`（步长 10 cm），默认 `+2 μC、−1 μC、20 cm、40 cm`。电势是带符号标量，动画不画方向箭头；零总电势显示为标量抵消，不推定电场为零。SVG 动态具名替代文本包含当前电荷、距离、电势读数和无穷远零点约定；舞台可聚焦并支持窄屏内部横向滚动和方向键。范围只含真空中两个固定点电荷及二者之间的观察点，不含电场矢量、试探电荷、电势能、介质或连续电荷；主题保持 `draft`、`lastReviewed=null`。

本地专题 Chromium **4/4**；全量 Vitest **408 文件、2,462/2,462**；全站 Playwright 首轮 **867/905**，38 个失败项单 worker 复测 **38/38**。Cloudflare Pages Production/main 部署 `9ac03269-d16f-48a4-b6e9-1ea35bbd7c1b`、来源 `405f06a`；正式域和[部署别名](https://9ac03269.mathphysics-3d.pages.dev/#/topic/senior-two-point-charge-electric-potential-superposition)专题 Chromium 各 **4/4**，包括带符号读数、抵消、阶段和 320px 键盘滚动。两域全部 292 个构建文件共 **584/584** 次 GET 的状态、大小与 SHA-256 一致。专属动画 chunk **6,521 B**，SHA-256 `52d65d04af9f3f5d615eeb81e29b759453f3968dcad3eb8a990fe846e5f99482`；源码与 ZIP 记录见 `ROADMAP.md`。

## 小学数学：千分位小数减法中的数位对齐与连续退位（2026-12-31）
新增 `decimal-subtraction-thousandths-2d` 独立懒加载 SVG 动画，按小数数位对齐并逐列显示跨零连续退位；默认逐步得到 `5.003−2.678=2.325`。输入 A、B 均为 `1.000–9.999` 的固定三位小数示例且需 `A≥B`；若 `A<B`，动画仅呈现范围提示，不生成负差。进度滑块可逐步定位解释阶段，动态图像说明当前运算；页面还支持修改两数并即时联动更新结果。320px 视口无页面横向溢出，专题保持 `draft`、`lastReviewed=null`。

本地专题 Chromium **2/2**；专题定向 Vitest **62/62**。完整 Vitest 首轮 **417 文件、2,525/2,527**，两项超时用例所在文件单 worker 复测 **14/14**；全站 Playwright 首轮 **920/921**，唯一既有课程目录键盘用例单 worker 复测 **1/1**，所有用例均至少通过一次。专属动画 chunk **12,367 B**，SHA-256 `4da2de630e0d9e01931d3f897b7886df45d47e253b8f2800f897ae817f840c3c`。

**Production 与线上验收**：源码提交 `ce425e5a637adbf59608ebeabd399615bd6b95b5`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `06df78e0-aeeb-46aa-af9b-2789b54f582b`，来源 `ce425e5`。正式域和[部署别名](https://06df78e0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction-thousandths)专题 Chromium 各 **2/2**；两域全部 **297** 个 `dist` 文件共 **594/594** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项匹配本地。完整提交、ZIP 与资源哈希见 `ROADMAP.md`。

## 高中数学：正四棱锥体积——截面积积分（2026-12-31）
新增 `senior-square-pyramid-slicing-integral-2d` 专属懒加载 SVG 三阶段讲解：先从底面向顶点标出高度 `z` 与边长为 `s=a(1−z/h)` 的正方形截面，再显示 `A(z)=a²(1−z/h)²` 并累计从底面到当前高度的截面积，最后呈现 `V=∫₀ʰA(z)dz=a²h/3` 及上下端点结果。`a、h` 控件范围均为 1–10 cm，默认 `6 cm、4 cm`；截面面积、累计体积、总量及动态 SVG 可访问描述随参数/进度更新。舞台可聚焦、320px 窄屏内部横向滚动并支持左右方向键，页面本身不溢出；播放、暂停与重置控件可用。范围只含正四棱锥的水平平行底面截面，不演示一般或斜棱锥、棱台、表面积或其他旋转体；主题保持 `draft`、`lastReviewed=null`。

本地专题 Chromium **4/4**；完整 Vitest **417 文件、2,514/2,514**；严格 TypeScript、**214** 条主题索引检查与根路径 Production 构建通过。全站根路径 Production 预览 Playwright 首轮 **918/919**；唯一失败的既有课程目录键盘收起用例单 worker 隔离复跑 **1/1**，累计 **919 项均至少通过一次**。专属动画 chunk **6,422 B**，SHA-256 `252caf049d25556f35bf0b2653e4e7410363f2ac2b0804fb83bf8eeb15955237`。

**Production 与线上验收**：Cloudflare Pages `mathphysics-3d` Production/main 部署 `8ddc0a7c-3287-4c70-ad40-4c8f28a3f70a`，来源 `bb40974`。正式域与[部署别名](https://8ddc0a7c.mathphysics-3d.pages.dev/#/topic/senior-square-pyramid-volume-slicing-integral)专题 Chromium 各 **4/4**；两域全部 **296** 个 `dist` 文件共 **592/592** 次 GET 均 HTTP 200，长度和 SHA-256 逐项匹配本地。完整提交、ZIP 与资源哈希见 `ROADMAP.md`。

## 小学数学：长度单位换算（2026-12-31）
新增 `primary-length-unit-conversion-2d` 独立懒加载四步 SVG，展示同一长度在毫米、厘米、米、千米之间的等值读数及 `10 mm=1 cm`、`100 cm=1 m`、`1000 m=1 km` 的进率。输入值为 1–1000 整数，可选四种输入单位；模型用整数微米与定点格式精确换算，默认 `123 mm=12.3 cm=0.123 m=0.000123 km`。讲解进度只控制步骤，不表示时间；SVG 的可访问名称包含当前输入、四种等值结果及进率。范围不包含地图、面积、体积、速度或复合单位；主题保持 `draft`、`lastReviewed=null`。

本地定向 Vitest **34/34**；完整 Vitest **414 文件、2,503/2,503**；开发预览专题 Chromium **3/3**。根路径 Production 预览全站 Playwright 首轮 **821/914**；原失败集 **48** 个规格文件、**149** 项以 **2 workers** 复测，修正前 **56/149**、首次定位器修正后 **146/149**、同步修正三处共享 helper 参数后最终 **149/149**。93 项初始失败均为 E2E 对过时可访问名称的定位；仅改测试定位器，应用代码未改。根路径 Production 构建共 **295** 文件、**5,482,371 B**，专属动画块为 **3,793 B**，SHA-256 `f5b9b450df256d9e97c78600af664d465e4666f9b70c983d4a19a88ddced8158`。

**Production 与线上验收**：Cloudflare Pages `mathphysics-3d` 部署 `7454aae2-415d-43aa-98c0-e989051ad3fc` 确认为 Production/main、来源提交 `03b4a1a`。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-length-unit-conversion)和[部署别名专题页](https://7454aae2.mathphysics-3d.pages.dev/#/topic/primary-length-unit-conversion)的 Chromium 各 **3/3**；正式域与部署别名的全部 **295** 个构建文件共 **590/590** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项匹配本地。完整资源哈希与 ZIP 归档记录见 `ROADMAP.md`。

## 小学数学：三部分按比例分配（2026-12-31）
新增 `three-part-ratio-allocation-2d` 独立懒加载 SVG，分五步显示总量与 `p:q:r`、求总份数、求每份、分别求 A/B/C、核对总量和原比。三个颜色区分的份数块按各自参数绘制；默认 `120` 按 `2:3:5` 分成 `24、36、60`。第三项份数有独立控件。若不能整分（如 `121÷10=12 余 1`），动画说明当前组合不产生整数份额，不舍入或分配余数；零总量则说明三份为零但 `0:0:0` 未定义。动画只处理三部分正整数份数比和可整分的非负整数总量，范围仅是示例；不扩展为余数分摊、小数份额或其他比例应用。

本地验收：专题 Chromium **2/2**；相关 5 文件定向 Vitest **58/58**；完整 Vitest **412 文件、2,497/2,497**。根路径 Production 预览全站 Playwright 首轮 **902/911**，9 个失败文件单 worker 复测 **28/28**，911 项均至少通过一次。严格 TypeScript、**212** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。最终根路径 `dist` 共 **294** 个文件、**5,470,842 B**；专属动画 chunk `ThreePartRatioAllocationAnimation-KveEabAD.js` 为 **6,293 B**，SHA-256 `4e0869527875810c3b6a58d39ba624d0beab0a8f6a92fde401f3a287c101f380`。

**Production 与线上验收**：Cloudflare Pages Production/main 最终部署 `96f4c73f-bbee-472a-bf31-389046eaab63`、来源 `e408f59`；正式域与[部署别名](https://96f4c73f.mathphysics-3d.pages.dev/#/topic/primary-three-part-ratio-allocation)专题 Chromium 各 **2/2**。两域全部 294 个构建文件共 **588/588** 次 GET 的状态、大小和 SHA-256 与本地一致。首次部署因基址错误无法启动，已以根路径重建重新发布；源码与 ZIP 记录见 `ROADMAP.md`。

## 平行四边形的对边相等：对角线与 ASA 全等证明（2026-12-28）
新增 `junior-parallelogram-opposite-sides` 专属懒加载 SVG。三阶段依次显示定义中的两组平行边、辅助对角线 BD 和两组内错角/公共边、ASA 全等及对应边相等。参数只改变非退化示意平行四边形；公式和两组边长由纯模型同步计算。SVG 具有动态具名替代文本，舞台可聚焦，窄屏在舞台内部横向滚动并支持左右方向键；进度只切换讲解步骤，不表示时间。仅涵盖 `AB=CD、AD=BC` 的上述证明，不演示其他平行四边形性质。自动化验收不等同人工读屏或学科审核。

## 圆的切线性质：切线垂直于切点半径（2026-12-21）
新增 `junior-circle-tangent-radius-perpendicular` 专属懒加载 SVG，三步依次选取圆上切点 T、过 T 作切线 ℓ 并连半径 OT、显示直角标记和 `OT⊥ℓ`（90°）。半径 `r` 与切点角 `θ` 控件同步更新圆、切点、切线、读数及向量点积 `OT·uℓ=0`；范围仅为 `r=3–6 cm`、`θ=30°–150°` 的有限示例。进度只选择讲解步骤，不表示时间。SVG 图像名称包含当前 r、θ、垂直关系及点积；舞台可聚焦，窄屏内部横向滚动并支持方向键，页面本身不应出现横向溢出。动画仅陈述切线在切点处垂直于半径，不引入逆命题、两切线段关系或其他圆性质；主题保持 `draft`、`lastReviewed=null`。

## 圆外一点引两条切线：切线段相等（2026-12-26）
新增 `junior-circle-tangent-segments-equal` 专属懒加载 SVG 三阶段动画：第 1 步显示同一圆与圆外点 P 及 `OP>r`；第 2 步画出两条切线 PA、PB、半径 OA/OB，并在 A、B 标出直角；第 3 步着色两个直角三角形、用相同刻痕标记两条切线，并展示 `△OAP≅△OBP（HL/RHS）` 与 `PA=PB`。`r`、`δ=OP−r` 控件同步更新 `OP=r+δ`、切点、切线长度、标签和可访问名称；默认 3–4–5 例，两段均长 4 cm。进度仅切换证明步骤；SVG 具名替代文本包含外点条件、当前长度、HL/RHS 和结论。舞台可聚焦，窄屏内部横向滚动且支持方向键，页面本身保持无横向溢出。只讨论同圆同外点的两条切线段，不展示逆命题、割线、圆幂或两圆情形；主题保持 `draft`、`lastReviewed=null`。

本地验收：动画/模型单测 **12/12**，专题 Chromium **3/3**（默认 3–4–5 例、参数联动、三阶段进度、320px 舞台方向键滚动与深链刷新）；全量 Vitest **393 文件、2355/2355**。全站 Chromium 并行运行 **872/876**，4 个其他专题的失败用例单 worker 复测 **4/4**。

**Production 与线上验收**：专题随公式显示修复构建 `694ee77` 发布至 Cloudflare Pages Production/main 部署 `be982f02-9c1b-4450-8716-a4a0ddf9af07`。正式域及[部署别名](https://be982f02.mathphysics-3d.pages.dev/#/topic/junior-circle-tangent-segments-equal)专题 Chromium 各 **3/3**，覆盖默认定理、参数与练习、窄屏键盘滚动和深链刷新；两域全部 **566/566** 域-资源请求的字节数和 SHA-256 均与本地一致。公式显示修复未修改动画模型；归档信息见 `ROADMAP.md`。

## 高中物理：理想平行板间电场能量密度（2026-12-31）
新增 `senior-parallel-plate-field-energy-density-2d` 专属懒加载静态 SVG：真空理想平行板内以均匀箭头表示场方向，以板间阴影体积提示 `Ad`，并随 `A、d、V` 控件联动显示 `E=V/d`、`u_E=½ε₀E²`、`Ad` 与 `U=u_EAd`。默认 `A=0.1 m²、d=1 mm、V=10 V`；零电压时保留几何示意、场与能量读数为零。范围限于忽略边缘效应的真空匀强场，不表示介质、边缘场、击穿、漏电或电路暂态；专题保持 `draft`、`lastReviewed=null`，自动化结果不替代人工学科审核。

本地验收：完整 Vitest **398 文件、2,383/2,383**；全站根路径 Production 预览 Playwright **885/885**；静态 SVG 无需播放/进度控件，默认值、参数联动和 320px 舞台键盘横向滚动均纳入专题 Chromium 四项检查。专属动画 chunk **5,884 B**，SHA-256 `abfa84aca877c06028a90a47695ba3e10d1ad12024708478dcc76a0b3a06ea68`。

**Production 与线上验收**：部署 `75a6b20f-0a3d-4f02-b880-929c5a246655` 为 Cloudflare Pages Production/main、来源 `b9f3d49`；正式域与[部署别名](https://75a6b20f.mathphysics-3d.pages.dev/#/topic/senior-parallel-plate-field-energy-density)的专题 Chromium 各 **4/4**。两域全部 **286** 个 `dist` 文件共 **572/572** 次请求均 HTTP 200，响应大小和 SHA-256 与本地一致；页面错误、失败请求均为 **0**。源码提交、ZIP 与关键资源哈希见 `ROADMAP.md`。

## 高中物理：库仑定律与两个点电荷（2026-12-31）
新增 `senior-coulombs-law-2d` 专属懒加载 SVG：在同一直线上显示两个静止点电荷，`q₁、q₂、r` 控件驱动电荷符号、中心距、力的大小及两端受力箭头。异号时箭头相向表示吸引，同号时背向表示排斥；任一电荷为零时读数为零且隐藏受力箭头。读数由 SI 换算后的 `F=kₑ|q₁q₂|/r²` 计算。进度只切换讲解步骤，不表示时间；示意图不按真实比例。专题 Chromium **4/4**，涵盖默认例、符号与反平方关系、零电荷和 320px 舞台键盘滚动。

模型与动画定向 Vitest **13/13**；完整 Vitest **400 文件、2,397/2,397**，根路径 Production 预览全站 Chromium **889/889**。正式域与部署别名的专题 Chromium 各 **4/4**；两域全部 **287** 个 `dist` 文件共 **574/574** 次 GET 均 HTTP 200，字节数与 SHA-256 逐项匹配；pageerror、失败请求和非 2xx 响应为 **0**。专属动画 chunk **6,370 B**，SHA-256 `f5ed2598f803b430856d1affffb6b700ee33d8f28e449097ba6b575ed9db967e`；完整归档及部署证据见 `ROADMAP.md`。

## 高中物理：单个静止点电荷的电场（2026-12-31）
新增 `senior-point-charge-electric-field-2d` 专属懒加载 SVG 三阶段讲解：先标出源电荷和 `r>0` 场点，再显示按正试探电荷定义的径向方向，最后呈现 `E=kₑ|Q|/r²` 与距离加倍后变为四分之一。`Q、r` 控件同步更新场强和方向；正源电荷箭头向外、负源电荷箭头向内，`Q=0` 时场强为零且不绘制带方向矢量。径向线仅是三维球对称场的二维截面示意；箭头长度不表示场强大小，进度只切换讲解步骤、不表示时间。舞台可聚焦、窄屏内部横向滚动并支持方向键；专题 Chromium 覆盖默认值、符号/距离关系、零源电荷和 320px。范围不含多源叠加；自动化不替代人工读屏或学科审核。

本地验收：动画组件 Vitest **4/4**，点电荷专题 Chromium **4/4**；全量 Vitest **402 文件、2,414/2,414**，根路径 Production 预览全站 Chromium **893/893**。动画 chunk **6,802 B**；完整资源哈希与双域核验结果见 `ROADMAP.md`。

## 高中物理：同一直线上两个点电荷的电场叠加（2026-12-31）
新增 `senior-two-point-charge-electric-field-superposition-2d` 专属懒加载 SVG 三阶段动画：先定位 q₁、q₂ 与两者之间的 P、r₁/r₂；再展示两个带符号 x 分量矢量；最后显示代数叠加公式与合场方向。电荷控件为 `−5…+5 μC`（步长 1 μC），距离为 `10…60 cm`（步长 10 cm）；零分量不画箭头，零合场不画合矢量且方向无定义。矢量长度只是相对示意，不代表绝对场强；进度只切换讲解步骤。SVG 动态具名替代文本包含位置、当前读数、方向与箭头说明，舞台可聚焦并支持窄屏内部横向滚动及方向键；专题 Chromium **4/4** 覆盖默认值、等量同号抵消、等量异号同向叠加、三阶段和 320px 页面无横向溢出。范围仅限真空中同一直线两静止电荷之间的场点，自动化不替代人工读屏或学科审核。

## 高中物理：点电荷的电势与电势能（2026-12-31）
新增 `senior-point-charge-electric-potential-energy-2d` 专属懒加载 SVG 三阶段讲解：定位单个源电荷、试探电荷与 `r>0`，显示以无穷远为零点的 `V(r)=kₑQ/r`，再联结 `U=qV=kₑQq/r`。`Q、q、r` 控件同步更新电势和电势能；源电荷符号决定 V，Qq 的符号决定 U，q=0 时保留 V 而 U=0。图示明确 V、U 均为标量，电荷间距仅为示意；讲解进度只切换步骤、不表示时间或运动。舞台可聚焦并在窄屏内部横向滚动，键盘方向键可查看；范围限真空、单个静止点电荷和无穷远零点，不含多源叠加或动力学。

本地验收：模型、主题与动画相关定向 Vitest **63/63**（5 个文件）；完整 Vitest **406 文件、2,446/2,446**；专题 Chromium **4/4**。根路径 Production 预览全站 Playwright 首轮 **900/901**；唯一失败的既有课程目录键盘用例独立复测 **1/1**，累计 **901 项均至少通过一次**。严格 TypeScript、**209** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。专属动画 chunk `SeniorPointChargePotentialEnergyAnimation-CIYfINQ0.js` 为 **5,911 B**，SHA-256 `534e0289d2d7f7fbea76c434e9c9c8f9f003dea92aeb3bf47e3a8a9c83d64160`；完整 `dist` 资源与双域核验见 `ROADMAP.md`。

**Production 与归档**：Cloudflare Pages `mathphysics-3d` Production/main 部署 `17643a39-f3b9-4baf-b408-d58515c12925`，来源 `bb63c70`。正式域与[部署别名](https://17643a39.mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-potential-energy)上的专题 Chromium 各 **4/4**；两域全部 **291** 个 `dist` 文件共 **582/582** 次 HTTP 200，字节数和 SHA-256 全部逐项匹配，页面错误与失败请求为 **0**。ZIP `/workspace/mathphysics-3d-senior-point-charge-electric-potential-energy-root-2026-12-31.zip` 含 **291** 个文件、未压缩 **5,428,820 B**，压缩后 **2,214,037 B**，SHA-256 `5c90a6f9885d533a76ce6d72bf0b0dba43972a306dd61abfd6c27748af041b0b`；发布及完整资源哈希记录见 `ROADMAP.md`。

## 同圆中圆周角与圆心角的关系（2026-12-21）
新增 `junior-inscribed-central-angle` 专属懒加载 SVG：展示同圆 O、关于过 O 水平中心线对称的 A/B，以及位于 AB 优弧内部的 C；圆心角 θ 与所截小弧 AB 的关系驱动 `∠ACB=θ/2`。三阶段依次说明圆心角与小弧、圆周角截弧、两角关系；进度只切换讲解步骤，不表示时间。窄屏舞台允许内部横向滚动并由方向键查看，页面本身保持无横向溢出；主题保持 `draft`、`lastReviewed=null`，自动化不等同人工学科审核。

## 垂径定理：圆心垂线平分弦（2026-12-21）
新增 `junior-perpendicular-chord-bisector` 专属懒加载 SVG：同一圆中展示圆心 O、半径 r、弦 AB 和过圆心且垂直弦于 M 的直径 OM；标出直角、OA=OB、弦心距 d、两段半弦 h，并同步显示 `AM=MB` 与 `AB=2h`。三步讲解依次说明垂直条件、两个直角三角形的公共边与等半径、RHS 全等及勾股关系 `h²+d²=r²`。半径 r 与弦心距比例 ρ=d/r 的控件联动更新图形和数值；示例确保 0<d<r。SVG 有完整当前几何关系的可访问名称；舞台最小宽度 820px，窄屏内部横向滚动、可聚焦并用方向键查看，页面本身不横向溢出。进度只选择讲解步骤，不表示真实时间；专题保持 `draft`、`lastReviewed=null`。

## 锐角三角函数：直角三角形中的边比（2026-12-21）
新增 `junior-acute-angle-trigonometry` 专属懒加载 SVG：随锐角 θ 和斜边长度联动直角三角形，按所选锐角标记对边、邻边，并显示当前的 `sin θ`、`cos θ`、`tan θ` 边长比及 `tan θ=sin θ/cos θ`。三步进度依次说明斜边/相对角命名、三种边比和固定角度缩放时比例不变；进度只切换讲解步骤，不表示时间。SVG 具名替代文本包含当前角度、三边长度和比值，窄屏舞台内部横向滚动并可用方向键查看，页面本身不应出现横向溢出；主题保持 `draft`、`lastReviewed=null`。

## 数字系数一元一次不等式与数轴解集（2026-12-21）
新增专属懒加载 SVG，分四步显示原式、两边同减常数项、同除非零系数、在数轴上表示最终解集。负系数步骤清楚标出关系符反向；最终步骤以空心/实心端点区分严格/非严格关系，并用左/右射线表达解集。分数端点在公式和数轴标签中保持约分形式，数轴刻度随边界自适应且数量受控。SVG 可访问名称包含当前步骤、原式、当前推导、方向和端点语义；进度只切换讲解步骤、不表示时间。窄屏舞台可横向滚动并由方向键查看，首页页面本身不横向溢出。

本地动画组件测试 **4/4**，专题 Chromium **3/3**，完整 Vitest **2234/2234**、根路径 Production 预览全站 Chromium **849/849**。专属动画 chunk `JuniorLinearInequalityAnimation-ArImNfKx.js` 为 **5,566 B**。窄屏为桌面 Chromium 320px 视口模拟，不等同真实设备触控或人工读屏审核；主题仍为 `draft`、`lastReviewed=null`。线上结果详见下文。

**Production 与线上验收**：部署 `b9668860-619f-4a88-b7ca-1d5ce62dca54` 为 Cloudflare Pages Production/main、来源 `c3ffb62`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://b9668860.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **274** 个构建文件共 **548/548** 次请求均 HTTP 200 且与本地 `dist` 的大小和 SHA-256 一致。动画块 SHA-256 `57a06503b5f51f45009f8721b65b4fe3de52972e5a97bfac8c452df6aa97fff`；完整资源哈希及 ZIP 归档见 `ROADMAP.md`。

## 全等三角形的对应元素识别（2026-12-21）
新增 `junior-congruent-triangle-correspondence` 专属懒加载 SVG，按四步依次高亮书写顺序中的对应顶点、对应边、对应角，并以重叠轮廓示意刚体移动后重合、对应边长与角度相等。固定示例 `△ABC≅△DEF`；底部读数始终保留三组对应关系。进度只切换讲解步骤，不表示真实时间；具名图像替代文本包含当前步骤及完整映射。窄屏舞台可横向滚动并由方向键查看，页面本身不应横向溢出；主题保持 `draft`、`lastReviewed=null`。本动画以已知全等为前提，不演示全等判定或证明。

本地动画/模型专项 Vitest **28/28**、完整 Vitest **385 个文件、2,292/2,292**；完整根路径 Production 预览 Chromium **864/864**。生产构建中的专属动画 chunk 为 **6,818 B**（gzip **2.62 KB**），SHA-256 `373b634885d2c87e5fe3b30bf4a5a772a5b0c842b88a7d5a377df684e7ac7eec`。浏览器的窄屏结果为 Chromium 视口模拟，不等同真实设备触控或人工读屏审核；主题保持草稿待人工学科审核。

**Production 与线上验收：**部署 `311e9b17-2c73-49ae-8999-721d6ff11ba9` 为 Production/main，来源 `615e08a`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://311e9b17.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **279** 个构建文件共 **558/558** 次请求 HTTP 200，响应大小和 SHA-256 与本地一致。ZIP 及关键资源哈希见 `ROADMAP.md`。

## 提取公因式（两个正系数单项式）（2026-12-20）
新增 `junior-common-factor` 专属懒加载 SVG：左侧分别识别整数系数最大公约数与 `x¹、x²` 的最低指数（最低指数为 1，变量部分为 `x¹=x`），中部用多项式因子拆分而非未说明的数值除法展示括号内因式，右侧逆用分配律乘回原式。公因式是 `g×x¹=gx`，不是把 g 与数字指数相乘；因子拆分与分配律对所有实数 x（包括 x=0）成立。参数改变会同步更新输入、最大公约数、公因式、括号形式和乘回结果；进度只切换识别、提出、验证三步，不表示真实时间或完成率。具名图像替代文本包含默认等式、公因式、因子拆分和乘回核验；状态不使用逐帧 `aria-live`。

本地组件与模型定向测试 **17/17**、完整 Vitest **365 文件、2187/2187**；专题 Chromium **3/3**，覆盖默认示例、参数联动、三阶段进度、练习、深链刷新和 320px 桌面视口模拟；根路径 Production 预览全站 Chromium **830/830**，严格类型、189 条索引检查和构建通过。320px 为桌面 Chromium 模拟视口，不代表真机触控或人工读屏验收；主题保持 `draft`、`lastReviewed=null`。

**Production 与线上验收**：公开 `main` 源码提交 `652cb1739dc3f2e5ca0d3d5f2977fddc26f12966`；Cloudflare Pages Production/main 部署 `0691b5a1-8379-41d3-8486-e0ed7bfae7f4`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://0691b5a1.mathphysics-3d.pages.dev 专题 Chromium 各 **3/3**；两域全部 **269** 个文件共 **538/538** 次浏览器请求 HTTP 200，字节数及 SHA-256 与本地一致。专属动画块 `JuniorCommonFactorAnimation-D1H13gls.js` **5,948 B**，SHA-256 `f4e4e9493defcaa619088bbb16bd0d8dca98e3998984dcd5e5a1190d957ce0da`；完整归档见 `ROADMAP.md`。

## 实数的分类与数轴表示（2026-12-20）
新增 `junior-real-number-classification` 专属懒加载 SVG，分步说明有理数与无理数互不重叠且组成实数、包含关系 `ℕ⊂ℤ⊂ℚ⊂ℝ`、实数与数轴点一一对应，并将当前根号示例标在数轴上。完全平方根 `√4=2` 归入有理数，非完全平方根 `√2`、`√7` 归入无理数；黄色定位点按有限小数近似绘制，提示不把它当作精确刻度。进度仅切换讲解步骤，不表示时间或位置精度；SVG 提供完整集合关系、示例分类和近似边界的可访问名称。

本地组件测试 **4/4**，专题 Chromium **3/3** 覆盖首页入口与来源、根号类别切换、320px 桌面视口模拟、练习提交和深链刷新；结构化内容与索引定向检查通过。窄屏模拟不代表真机触控或人工读屏验收，主题保持 `draft`、`lastReviewed=null`。

完整 Vitest **363 文件、2180/2180**，根路径 Production 预览全站 Chromium **827/827**。专属动画块 `JuniorRealNumberLineAnimation-DDMF4f8C.js` **6,098 B**，SHA-256 `cfdfcd5b7aa3e286d8c35b2969f7961e39af8cb2121c716cbc64400d234bcb11`。

**Production 与线上验收**：公开 `main` 源码提交 `8e0bfdc5393de9040d0904c5f36655644ebe63f0`；Cloudflare Pages Production/main 部署 `c0521891-b7ed-4765-9858-fc221d154d37`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://c0521891.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **268** 个构建文件共 **536/536** 次浏览器请求均 HTTP 200、字节数和 SHA-256 与本地一致。完整归档见 `ROADMAP.md`。

## 有理数乘法的符号法则（2026-12-20）
新增 `junior-rational-multiplication-sign` 专属懒加载 SVG：横纵坐标分别呈现有向因数 a、b，方向表达因数正负，点 `(a,b)` 所在象限/方向组合表达乘积符号；矩形边长为 `|a|` 与 `|b|`，普通面积始终非负。若有零因数则乘积为零且不画非零矩形。进度只逐步展开面积，不表示时间或计算完成度。具名图像替代文本说明因数、符号规则、绝对值乘积、当前展开面积与进度；状态文字不进行逐帧 `aria-live` 播报。

本地验收：完整 Vitest **357 文件、2144/2144**；专题 Chromium **3/3** 覆盖同号正积、异号负积、半整数、零因数、面积展开、320px 桌面视口模拟、练习提交和深链刷新；全站 Production 预览 Chromium **818/818**。窄屏模拟不代表真机触控或人工读屏审核。动画块 **5,767 B**；主题保持 `draft`、`lastReviewed=null`。

**Production 与线上验收**：源码提交 `ed9df0175bd76c0007ee7ff2e930b6faa57aa144` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `e7e0c877-d74a-47ba-a9d7-a5baea22e7b0` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://e7e0c877.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **265** 个构建文件共 **530/530** 次请求 HTTP 200 且 SHA-256 与本地 `dist` 逐字节一致。自动化不等同真机触控、人工读屏或学科审核；ZIP 及关键资源哈希见 `ROADMAP.md`。

## 有理数除法（2026-12-20）
新增 `junior-rational-division` 专属懒加载 SVG，分三步说明先确认除数非零、把除法改写为乘以除数倒数、再判断符号并得出商。被除数、除数和分步进度同步更新；除数为零时明确显示倒数与商均未定义，不继续伪算。图像替代文本包含等式、倒数、符号规则、结果和进度语义；进度只切换讲解阶段，不表示真实时间或运算完成率。控件范围 −5 至 5、步长 0.5，为有限演示样例。

本地验收：完整 Vitest **361 文件、2169/2169**；专题 Chromium **3/3**（入口与默认示例、调整参数/零除数处理、320px 桌面 Chromium 视口模拟/练习/深链刷新）；根路径 Production 预览全站 Chromium **824/824**。专属块 `JuniorRationalDivisionAnimation-SZsqU8lh.js` **6,239 B**，SHA-256 `3dba08ad7a18f135f6b0903caad5f59f89e2f9372e3d1f21634bcf820a8f9901`。窄屏自动化不替代真机触控、人工读屏或学科审核；主题保持 `draft`、`lastReviewed=null`。

**Production 与线上验收**：公开 `main` 源码提交 `0c830ae1cad4b76936333ca7f18c42a7248cfc68`；Cloudflare Pages Production/main 部署 `34629ae9-fda3-410d-bae2-8dc1e1aaaa8e`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://34629ae9.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **267** 个构建文件共 **534/534** 次请求均 HTTP 200，字节数与 SHA-256 和本地 `dist` 一致。完整归档见 `ROADMAP.md`。

## 合并同类项（2026-12-20）
新增 `junior-combine-like-terms` 专属懒加载 SVG，将输入按 `x²`、`x`、常数三种字母部分分组；每组单独显示两项、系数加法和合并项，系数和为零时明确标出抵消。参数改变会同步更新原式、三组读数和整理后的表达式。进度依次说明识别、相加系数、整理结果，只控制步骤显示，不表示真实时间或计算完成率。SVG 的具名图像替代文本包含原式、每组系数算式、最终结果与进度语义；状态文本不使用逐帧 `aria-live` 播报。不同指数和变量保留在独立组，交互范围仅是有限例题。

本地专题 Chromium **3/3**，全站 Chromium **821/821**，完整 Vitest **359 文件、2154/2154**；320px 检查为桌面视口模拟。根路径动画块 `JuniorCombineLikeTermsAnimation-BM2xxCTb.js` **5,771 B**，SHA-256 `9474e712af1b74ddf38b4fb0a4bf2abdf52b21b75aa7e1be0cc465678e8fdeb9`。

**Production 与线上验收**：Cloudflare Pages Production/main 部署 `97cdb009-696a-4ba7-ac95-98767e872555`；正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://97cdb009.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部构建文件共 **532/532** 次请求 HTTP 200 且字节数及 SHA-256 一致。主题保持 `draft`、`lastReviewed=null`；真机触控、人工读屏和学科审核待完成。

## 数轴上的有理数减法（2026-12-20）
新增 `junior-number-line-subtraction` 专属懒加载 SVG：紫色第一段从 0 指向 a，绿色第二段从 a 指向 a−b，移动方向由相反数 −b 决定；绿色当前点沿第二段移动，金色最终点固定在差的位置。减去正数向左，减去负数向右，b=0 时不画零长度第二段；刻度按有限参数范围自适应。舞台读屏名称说明两步、相反数、当前点、最终差、方向及进度只控制第二段而不是真实时间；不以逐帧 `aria-live` 播报。

本地验收：SVG 组件 **6/6**；专题 Chromium **3/3**，覆盖减正/减负、零减数、进度、−10/10 边界、320px 视口和练习提交；根路径 Production 预览全站 Chromium **815/815**（4 workers、零重试）。320px 检查为桌面 Chromium 视口模拟，不代表真机触控或人工读屏验收。主题保持 `draft`、`lastReviewed=null`；自动化检查不等同人工学科审核。

**Production 与线上验收**：Cloudflare Pages Production/main 部署 `45e71c49-bb18-44bd-b525-02085f37f906`；正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://45e71c49.mathphysics-3d.pages.dev 上的数轴减法 Chromium 各 **3/3**。两域全部 **264** 个构建文件共 **528/528** 次浏览器请求均 HTTP 200、SHA-256 与本地 `dist` 逐字节一致；自动化通过不等同真机触控、读屏或人工学科审核。资源哈希见 `ROADMAP.md`。

## 数轴上的有理数加法（2026-12-20）
新增 `junior-number-line-addition` 专属懒加载 SVG：紫色第一段从 0 指向 a，绿色第二段从 a 指向 a+b；绿色当前点沿第二段移动，金色最终点固定在和的位置。正 b 箭头朝右、负 b 朝左、b=0 不画零长度箭头；数轴刻度按显示范围自适应，避免极端值下标签拥挤。舞台读屏名称说明两步、当前位置、最终结果、位移方向及进度只控制第二段而不是真实时间；不以逐帧 `aria-live` 播报。专题 Chromium 覆盖正负/零加数、进度、边界、窄屏和练习。主题保持 `draft`、`lastReviewed=null`，浏览器自动化不等同人工学科或读屏审核。
本地验收：完整 Vitest **353 文件、2113/2113**；数轴模型测试 **9/9**、动画组件测试 **9/9**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **812/812**（4 workers、零重试）；严格 TypeScript、索引检查及根路径 Production 构建通过。专属动画块 **5,953 B**（gzip **2,480 B**）。主题保持 `draft`、`lastReviewed=null`；这些自动化测试不构成学科或人工读屏审核。
**Production 与线上验收**：源码提交 `632bc64f4f2ea5b79ceedfb6142decb9dec2c38c` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `b635a2e0-b305-49a3-bfdd-0b040021fa69` 完成。正式域名与部署别名专题 Chromium 各 **3/3**，两站共 **524/524** 项资源 HTTP 200 且与本地 `dist` 逐字节一致。ZIP 与资源哈希见 `ROADMAP.md`。

## 单原子理想气体等温过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-isothermal-first-law` 专属懒加载 SVG：恒温热源、封闭气缸与可移动活塞随体积路径联动，旁侧 p–V 图绘制 `p=nRT/V` 的双曲线并以阴影表示系统对外做功；读数和阴影面积显示累计而非仅按进度线性插值的对数功。参数驱动初末状态压力、体积、路径位置、热量与内能变化，膨胀/压缩方向和功热符号一致，零体积变化时功为零。动画限定单原子理想气体、封闭 n 不变、恒温准静态过程与仅边界功；准静态不自动等价可逆，进度不是实际时间。定向组件测试验证默认状态、中间体积的对数功、膨胀/压缩、端点与无高频 `aria-live` 更新；专题 Chromium E2E 覆盖页面交互与窄屏桌面视口模拟。主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。
本地验收：完整 Vitest **349 文件、2083/2083**；关联定向回归 **61/61**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **806/806**（4 workers）；严格 TypeScript、索引检查 **181 项**、根路径 Production 构建通过。动画块 **10,834 B**（gzip **3,852 B**）。
**Production 与线上验收**：公开 `main` 源码提交 `352f1b7`；Cloudflare Pages Production/main 部署 `3f6c4231-9082-455b-a472-bab9b94424f5` 完成。正式域名和部署别名的专题 Chromium 各 **3/3**；两域名首页、入口、主题数据、专属动画及公式资源共 **20/20** 次 GET 均 HTTP 200 且与本地构建逐字节一致，资源哈希见 `ROADMAP.md`。

## 单原子理想气体准静态可逆绝热过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-adiabatic-first-law` 专属懒加载 SVG：左侧为带隔热边界的封闭气缸，活塞按状态体积移动并显示当前温度、绝对压强及膨胀/压缩方向；右侧绘制 `pV^γ=常量` 曲线，当前路径渐进显示，阴影表示从初态至当前态的累计功绝对值，箭头方向与 `W_by` 符号约定一致。面板显示累计系统对外功、内能变化和 `Q=0`，等体积时隐藏路径面积和运动方向标记。图形明确不是按比例的真实装置，进度不是物理时间；绝热不自动等于可逆，自由膨胀不符合本专题路径关系。舞台具名且可聚焦，左右方向键横向滚动；测试覆盖默认膨胀、路径中间状态、压缩、零体积变化、端点以及低宽度视口下的方向键和练习提交。专题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。
本地验收：完整 Vitest **351 文件、2094/2094**；动画组件测试 **4/4**，专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **809/809**（4 workers）；严格 TypeScript、结构化索引 **182 项（高中物理 53 项）**、索引检查及根路径 Production 构建通过。动画块 **10,642 B**（gzip **3,741 B**）。
**Production 与线上验收**：公开 `main` 源码提交 `97da1e068c0167ca48ae1b3f4550cf57983d2a0b`；Cloudflare Pages Production/main 部署 `8bf3fe4a-9775-4e4b-bee7-0d4cf45ec0fd` 完成。正式域名与部署别名的专题 Chromium 各 **3/3**；两个域名的全部构建文件共 **522/522** 次 GET 均 HTTP 200 且与本地 `dist` 逐字节一致，资源哈希见 `ROADMAP.md`。

## 单原子理想气体等容过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-isochoric-first-law` 专属懒加载 SVG。参数 n、固定体积 V、初温和终温驱动刚性密闭容器中的压力变化；容器边界固定，不显示移动活塞。p–V 图用固定 V 的竖线路径、初末压力标记和 `W_by=∫p dV=0` 说明；升温/降温只改变压力与能量符号，零温差不显示运动方向标记。模型明确 Q>0 吸热、进度仅为理想化状态插值而非真实时间，一般第一定律不要求准静态，而等容零功还需刚性边界与无其他功。定向组件测试覆盖默认 10 L、滑块读数、竖线路径端点、降温方向、零温差及避免高频 `aria-live`；320px 键盘滚动、方向键单次响应、回滚和练习提交由 Chromium 专项验证。窄屏为桌面 Chromium 视口模拟，不代表真机或读屏验收。主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。
本地验收：完整 Vitest **347 文件、2071/2071**；定向模型/组件及数据测试 **30/30**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **803/803**（4 workers）；严格 TypeScript、索引检查 **180 项**、根路径 Production 构建通过。专属动画块 **7,649 B**（gzip **2,805 B**）。
**Production 与线上验收**：公开 `main` 源码提交 `871d197f2e8b40e671f3c2e54cc28e8581fcadae`；Cloudflare Pages Production/main 部署 `85a2307f-72e6-43c2-af0d-aec32bf8957a` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://85a2307f.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名首页、入口 JS、CSS、KaTeX、详情/主题数据块及专属动画共 **24/24** 次 GET 均 HTTP 200 且与 `dist` 逐字节一致。资源哈希见 `ROADMAP.md`。
## 单原子理想气体准静态等压过程与热力学第一定律（2026-12-20）

新增 `senior-ideal-gas-isobaric-first-law` 专属懒加载 SVG：参数 n、绝对压强 p、初温和终温真实驱动封闭横向气缸中的气体宽度与竖直密封活塞；宽度按绝对体积映射，升温活塞向右、降温向左。p–V 图包含 p=0 基线、水平等压路径、初末态标记、方向箭头及 `|W_by|` 阴影面积；符号由路径方向判定，零变化隐藏箭头与阴影。模型限封闭 n 不变、单原子理想气体、无摩擦活塞、无其他功、近机械平衡且 p外=p内；进度只表示讲解状态，不表示真实时间。覆盖升温膨胀、降温压缩和零变化，明确 Q>0 吸热、W_by>0 系统对外做功，并说明教材的外界对气体做功符号可能相反。键盘方向键通过宿主单一处理器横向滚动；320px E2E 还验证可访问区域和练习提交。窄屏为桌面 Chromium 视口模拟，真实设备/读屏人工验收待完成。主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **345 文件、2061/2061**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **800/800**（4 workers）；严格 TypeScript、结构化索引 **179/179**、索引检查及根路径 Production 构建通过。动画块 **9,436 B**（gzip **3,580 B**）。

**Production 与线上验收**：公开 `main` 源码提交 `c1428ab4344fd82c05add1218ff81793e46b0083`；Cloudflare Pages Production/main 部署 `8b3e252b-281d-4ae1-a27a-59637071fff1` 状态 `success`。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://8b3e252b.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名 **22/22** 项关键资源 HTTP 200 且与本地构建逐字节一致。资源哈希见 `ROADMAP.md`。

## Maxwell–Boltzmann 分子速率分布（2026-12-20）

新增 `senior-maxwell-boltzmann-speed-distribution` 专属懒加载 SVG 曲线及最概然、平均、方均根速率标记；温度与摩尔质量共同影响分布和数值。进度用于在显示的有限速率窗口扫描分布并观察概率密度，不代表真实时间或单个粒子的运动；完整曲线积分范围为 0 到无穷大，有限绘图窗口未重新归一化。单位为 s/m 的密度不是概率，区间下的面积才是概率。纵轴标示 0、绘图上限的一半及上限，扫描读数标记随曲线点定位，避免与下方三个特征速率图例叠字。专题仍为 `draft`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **343 文件、2050/2050**；专题 Chromium **2/2**，320px 视口真实执行右/左方向键并断言舞台横向滚动；根路径 Production 预览全站 Chromium **797/797**；严格 TypeScript、索引 **178/178**、索引检查与根路径构建通过。动画块 **7,199 B**（gzip **3,020 B**）。窄屏是桌面 Chromium 视口模拟。

**Production 与线上验收**：公开 `main` 源码提交 `7190aa5e8d36f995edd780c93b71ef44a9b8a285`；Cloudflare Pages Production/main 部署 `cae85946-93d8-431f-b1c8-d913cafb6cf3` 状态 `success`。正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://cae85946.mathphysics-3d.pages.dev 的专题 Chromium 各 **2/2**；两域名 **22/22** 项关键资源包括动画块均 HTTP 200 且与本地构建逐字节一致。资源哈希见 `ROADMAP.md`。

## 均匀弦上的横向正弦行波（2026-12-20）

新增 `senior-transverse-string-traveling-wave` 专属懒加载 SVG 动画。三波长弦形随一个周期的进度变化，方向控件可切换 `+x/−x`；黄色标记始终指向同一固定空间坐标 `x=λ`，展示弦质点横向位移和速度箭头。读数分别呈现有符号波形相速、质点位移/横向速度/加速度及弦张力，清楚区别波形沿 x 传播与弦质点沿 y 振动。舞台无障碍名称包括方向、进度、模型时间与瞬时物理量；键盘可聚焦，窄屏可横向查看；320px 测试为桌面 Chromium 视口模拟，不代表真机触控或读屏验收。动画明确标示图形纵向放大、`x=λ` 不是固定端且进度不是实际时间尺度。

本地验收：完整 Vitest **337 文件、2004/2004**，专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **789/789**；严格 TypeScript、索引 **175/175**、根路径构建通过。动画块 **7,406 B**（gzip **3,135 B**）。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

**Production 与线上验收**：Cloudflare Pages Production/main 部署 `c3e7fa40-9c6d-4cef-94ae-603ff807e771`；正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://c3e7fa40.mathphysics-3d.pages.dev 的行波 Chromium 各 **3/3**。入口、样式、专题动画及首页共 **8/8** 次 GET 均 HTTP 200，且与本地构建逐字节一致；源码提交和资源哈希见 `ROADMAP.md`。

## 理想气体压强的微观解释与方均根速率（2026-12-20）

新增 `senior-ideal-gas-pressure-rms-speed` 专属懒加载 SVG 动画。舞台以容器、少量静态方向示意粒子和一颗往返反射的高亮粒子说明动量变化；进度仅移动示意粒子，不作为物理时间或碰撞频率。侧栏呈现 `Δpₓ=2mvₓ`、各向同性平方平均、`pV=(1/3)Nm⟨v²⟩` 与 `v_rms=√(3RT/M)`；金色箭头是方均根速率的统一比例标尺，不是高亮分子的瞬时速率。温度、摩尔质量、体积滑块联动显示 `v_rms`、密度、微观/宏观压强和单分子平均平动动能。

动画清楚标明有限粒子和箭头不代表真实 Maxwell 速率分布，碰撞示意不用于直接测量精确压强；公式采用统计平均和三维各向同性条件。舞台有可访问名称且可键盘聚焦，窄屏可在舞台内横向查看；窄屏测试为桌面 Chromium 视口模拟，不代表真实触控或读屏验收。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **341 文件、2026/2026**，专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **795/795**；严格 TypeScript、结构化索引 **177/177**、索引检查及根路径构建通过。动画块 **7,921 B**（gzip **3,308 B**）。

**Production 与线上验收**：公开 `main` 源码提交 `a0ddce3020b75e287e247c7f2f2c38fc512a85ab`；Cloudflare Pages Production/main 部署 `fdb92058-00fc-4aa2-bfe1-cdf93a2691b7` 状态 `success`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://fdb92058.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名共 **22/22** 项关键资源包括专属动画均 HTTP 200 且与本地构建逐字节一致。上传包及资源哈希详见 `ROADMAP.md`。

## 理想气体状态方程与状态变化（2026-12-20）

新增 `senior-ideal-gas-state-equation` 专属懒加载双态活塞动画，显示参考态与目标态的压强、体积、温度及 `pV/T=nR`，并可分别调整目标温度和体积。进度明确表示状态参数插值，只用于比较两端状态，不模拟真实热力学过程或物理时间；舞台说明使用绝对压强和 K，输入体积按 L 转为 m³。专属动画块 **5,962 B**。可访问区域与有名称的滑块由专题 E2E 覆盖，320px 窄屏无页面横向溢出并可完成练习；此窄屏检查是桌面 Chromium 视口模拟，不代表真机触控或读屏人工验收。专题仍为 `draft`、`lastReviewed=null`。

完整 Vitest **339 文件、2015/2015**，专题 Chromium **3/3**，全站根路径 Production 预览 Chromium **792/792**，严格 TypeScript、索引 **176/176**、根路径构建通过。

**Production 与线上验收**：Cloudflare Pages Production/main 部署 `117b6464-6716-4848-92f4-41fc305dc3b3`；正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://117b6464.mathphysics-3d.pages.dev 上的专题 Chromium 各 **3/3**。两域名首页、入口、主题数据、详情页、样式及专属动画共 **14/14** 项 HTTP 200 且与本地构建逐字节一致。源码提交和完整资源哈希见 `ROADMAP.md`。

## 真空正弦平面电磁波传播（2026-12-20）

新增 `senior-vacuum-plane-wave` 专属懒加载 SVG 动画，显示传播方向、沿 y 的电场与沿 z 的磁场分量曲线、波长和当前瞬时/平均能流方向；频率、电场幅值、方向及一个周期相位进度均与读数联动。方向反转时固定坐标场分量反相，动画标签和课堂说明分别交代数学精确节点与相位容差内的近似节点；容差内按零显示瞬时能流但不钳位非零场值。进度滑块无障碍值描述说明 `t=p/f` 以及播放速度不是物理传播速度或波的产生过程。区域可聚焦、窄屏横向查看；窄屏回归是桌面 Chromium 视口模拟，真实设备和读屏验收待完成。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **335 文件、1994/1994**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **786/786**；严格 TypeScript、索引 **174/174**、索引检查和根路径 Production 构建通过。动画块约 **5.9 kB**（gzip **2.8 kB**）。

**Production 与线上验收**：部署 `44ad1a00-8cab-4278-ac54-d2c72728ee82` 已完成；正式域名与本次部署别名的专题 Chromium 各 **3/3**。首页、入口 JS、CSS 和动画 JS 在两域名共 **8/8** 次 GET 均 HTTP 200 并与本地构建逐字节一致；源码提交和哈希见 `ROADMAP.md`。

## 衍射光栅：主极大、级次与角分散（2026-12-20）

新增 `senior-diffraction-grating` 专属懒加载 SVG 动画，光栅线密度、波长、级次和受照狭缝数联动主极大角度、传播/掠射状态与归一化干涉曲线；N 增加使峰变窄而不移动主极大。观察角扫描进度表示空间角度而非时间，SVG 图示及滑块提供相应无障碍名称。模型限定法向入射理想透射光栅，不含单缝包络；图示不按实际尺度。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **333 文件、1986/1986**；专题 Chromium **6/6**；根路径 Production 预览全站 Chromium **783/783**；严格 TypeScript、结构化索引 **173/173**、索引检查与根路径生产构建通过。窄屏为桌面 Chromium 视口模拟，真实设备与读屏验收待完成。

**Production 与线上验收**：Cloudflare Pages Production/main 部署 `f23b264a-5226-4e63-b44e-b13be82a3905`，正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://f23b264a.mathphysics-3d.pages.dev 的专题 Chromium 各 **6/6**；两域名首页、入口、样式与动画块共八次 GET 均 HTTP 200 并与本地构建逐字节一致。源码与资源哈希详见 `ROADMAP.md`。

## 布儒斯特角与反射偏振（2026-12-20）

新增 `senior-brewster-angle` 专属懒加载 SVG 四步交互动画，展示平面界面、入射/反射/折射光线、界面法线、介质折射率及角度读数。折射率与入射角滑块联动 `θB=arctan(n₂/n₁)`、`θᵣ=θᵢ` 和 Snell 折射角；舞台显示实际角差，只按入射角滑块半步 `±0.0005°` 标示“分辨率内接近”，不把近似匹配说成精确条件或物理容差。仅对非偏振入射且精确 Brewster 条件说明反射光完全线偏振及折射光通常部分偏振；明确模型不计算 Fresnel 系数、反射率或偏振度，也不宣称近似条件已精确满足。全反射边界有保护。舞台图形有无障碍名称、窄屏键盘横向滚动；窄屏 Chromium 是桌面视口模拟。专题保持 `draft`，人工学科审核与教材映射待完成。

本地验收：布儒斯特 Chromium 专项 **6/6**，根路径 Production 预览全站 Chromium **777/777**；完整 Vitest **331 文件、1972/1972**，严格 TypeScript、索引 **172/172**、索引检查及根路径 Production 构建通过。全站为桌面 Chromium 自动化，窄屏检查使用桌面视口模拟；真实设备、读屏及人工学科审核待完成。

Production 归档：源码提交 `db2d45161f38e08e75427730d0db3c3ba110c635` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production/main 部署 `cc85db05-ec91-408f-8644-0067113772f7`。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [cc85db05.mathphysics-3d.pages.dev](https://cc85db05.mathphysics-3d.pages.dev)。共 251 个文件（上传 181、复用 70）；251 文件 ZIP 与 `dist` 逐字节一致，SHA-256 `1a54b59668cc480c4723970cac0a648be5ca69d2959bed899283b9d530a39968`。两域名布儒斯特专项 Chromium 各 **6/6**；首页、入口 JS、CSS、动画 JS 共 **8/8** HTTP 200 且与本地逐字节一致。资源 SHA-256：`index.html` `d7a9cb425152ebc7aa14d354b514bdac7921c2d9eb7e6a287f3591e89298918c`；`index-BWiOK0_G.js` `9f08cfc7964b9b41d35c700a79a33f732b23f950c6ff2702a22d3297249a759c`；`index-BAYlv0XA.css` `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`；`BrewsterAngleAnimation-BHEo7UNK.js` `a6baefde2c3752922d9f00c675f2649c6e4cf75a112cf3a5cd9ef538589d5fbc`。详见路线图。

## 单缝夫琅禾费衍射：强度、暗纹与中央亮纹（2026-12-20）

新增专题 `senior-single-slit-diffraction` 与专属懒加载 SVG `single-slit-diffraction-2d`。波长、缝宽和屏距联动单缝图示、601 点屏上强度采样、屏位、角度、`β`、强度及第一暗纹和中央宽度；进度扫描屏位而非时间。模型限定理想单缝夫琅禾费远场，图示不按实际尺度。修复了非有限输入、不可达暗纹及 ±90° 有限屏边界、缝隙图示与窄屏方向键滚动；靠近暗纹的分类使用近似阈值。

本地验证：单缝组件 **11/11**，完整 Vitest **325 文件、1938/1938**；本专题 Chromium **7/7**，根路径 Production 预览全站 Chromium **758/758**；严格 TypeScript、索引 **169/169** 和生产构建通过。窄屏为桌面视口模拟，真实设备和读屏验收待完成；专题仍为 `draft`，人工学科审核和教材映射待完成。

**Production 与线上验收**：Cloudflare Pages Production 部署 `67e1b6b5-dd3d-4194-a499-8bb5af129a06` 状态 `success`，上传 **248** 个文件。正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://67e1b6b5.mathphysics-3d.pages.dev 的专题 Chromium 各 **7/7**（单 worker、无重试、退出码 0）；两域名首页、入口、样式和动画块均 HTTP 200 且与本地构建逐字节一致，部署与资源哈希详见 `ROADMAP.md`。

## 单缝菲涅耳近场/过渡衍射（2026-12-20）

新增专题 `senior-fresnel-single-slit-diffraction` 专属懒加载 SVG 动画 `fresnel-single-slit-diffraction-2d`，通过缝宽、波长、屏距和屏上位置展示傍轴 Fresnel 积分得到的复振幅、相对强度、相位与菲涅耳数。数值积分使用 1024 段复合 Simpson，屏上强度曲线由 401 点采样；横向屏位扫描代表空间位置，不是时间。几何修复使缝隙中心、中心光线和屏中心共轴；图例准确说明采样条带的长度与明暗按采样最大值缩放，条带高度取 `0.46` 以避免相邻重叠。图形仍是示意，不表达绝对照度或真实器件尺度。

完整 Vitest **327 文件、1953/1953**，专题 Chromium **7/7**、根路径生产预览全站 Chromium **765/765**，严格 TypeScript 和索引 **170/170** 通过。Cloudflare Pages Production 部署 `7476c6e8-62f8-4f57-ae6b-b82b84518b17` 成功；正式域名 https://mathphysics-3d.pages.dev 与部署地址 https://7476c6e8.mathphysics-3d.pages.dev 上的专题 Chromium 各 **7/7**，两域名的首页、入口、样式及动画均 HTTP 200、与本地构建逐字节一致。专题仍为 `draft`，人工学科审核和教材映射待完成，窄屏测试是桌面浏览器视口模拟。

## 理想线偏振通过检偏器的马吕斯定律（2026-12-20）

新增 `senior-malus-law` 专属懒加载 SVG 动画，入射偏振方向、检偏器透振轴、投影电场和透射光随夹角 `θ` 联动，并显示 `E/E₀=cosθ` 与 `I/I₀=cos²θ`。讲解按“入射方向—电场投影—强度平方”三步切换，进度不是传播时间；`θ=90°` 时电场投影和透射强度精确为零，隐藏出射光线，不显示浮点残差。`I₀` 和夹角参数由舞台控件同步更新；舞台可聚焦，窄屏横向查看与方向键由宿主事件委托处理。图示表达理想偏振片，不模拟真实器件的漏光、吸收、反射或波长效应。

完整 Vitest **329 文件、1962/1962**，严格 TypeScript、索引 **171/171** 和根路径 Production 构建通过；Malus 专项 Chromium **6/6**、全站根路径 Production 预览 Chromium **771/771**（分别 1 与 4 workers、无重试、退出码 0）。窄屏为桌面浏览器视口模拟，真实设备触控和读屏仍待人工验收；线上发布证据见 `ROADMAP.md`。

**Production 与线上验收**：Cloudflare Pages Production 部署 `b56dd690-ae3d-41ba-bfc5-adf78c35881c` 已完成；正式域名与部署别名 Malus 专项 Chromium 各 **6/6**，首页、入口 JS、CSS 和动画块均 HTTP 200、与本地构建逐字节一致。资源 SHA-256 与公开源码提交见 `ROADMAP.md`。

## 杨氏双缝干涉：路差、亮暗纹与小角条纹（2026-12-20）

新增 `senior-young-double-slit-interference` 与专属懒加载 SVG `young-double-slit-2d`，展示双缝到屏上选定点的两条光路；位置扫描、波长、缝距和屏距联动有限源点路差、远场近似、相位差与归一化强度。进度扫描屏上位置而不是传播时间。模型限单色、相干、等振幅和零初相位差，不模拟有限缝宽包络、非相干光或近场衍射；图示不按实际尺度绘制。

新增 `senior-young-double-slit-interference` 与专属懒加载 SVG `young-double-slit-2d`，展示双缝到屏上选定点的两条光路；位置扫描、波长、缝距和屏距联动有限源点路差、远场近似、相位差与归一化强度。进度扫描屏上位置而不是传播时间。模型限单色、相干、等振幅和零初相位差，不模拟有限缝宽包络、非相干光或近场衍射；图示不按实际尺度绘制。

屏幕明暗条纹由同一模型计算的 **401 点**采样，显示近似条纹间距；独立审查后修复窄屏方向键处理、非有限参数回退和视觉/读屏有符号相位不一致，并移除高频自动播报。完整 Vitest **1927/1927**，双缝 Chromium **5/5**、生产预览全站 **751/751**（无重试、退出码 0）；严格类型、索引检查及根路径构建通过。动画块 **6.00 kB**（gzip **2.44 kB**）；窄屏为桌面 Chromium 模拟，人工读屏和真机触控验收待完成。

**Production 与线上验收**：Cloudflare Pages Production 部署 `1d0b143e-a7b3-43bc-8091-be169bf69198` 状态 `success`，上传 **247** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://1d0b143e.mathphysics-3d.pages.dev 的专题 Chromium 各 **5/5**（单 worker、无重试、退出码 0），两域名首页、入口、样式和动画块均 HTTP 200 且与本地构建逐字节一致。部署及资源哈希详见 `ROADMAP.md`。

## 康普顿散射：光子波长位移与电子反冲（2026-12-20）

新增 `senior-compton-scattering` 专属懒加载 SVG 动画，呈现入射/散射光子、初始静止电子、反冲电子及其动量分量。入射波长和散射角滑块驱动波长位移、散射波长、光子能量、电子动能和反冲动量方向同步更新；箭头使用共同动量比例尺。四步进度依次揭示碰撞、散射角与位移、能量转移及动量矢量关系，明确不代表真实碰撞时间。`θ=0°` 不显示反冲，`θ=180°` 展示最大位移和 +x 反冲。范围限制为初始静止、可近似自由或弱束缚电子；动画文字说明紧束缚、多体及原子整体反冲不在模型内。SVG 区域可聚焦并通过方向键横向查看；窄屏使用水平滚动，图形非真实尺度，读屏人工验收待完成。

完整 Vitest **323 文件、1915/1915**，严格 TypeScript、索引检查和根路径 Production 构建通过。修正后的康普顿 Chromium 专项 **5/5**、根路径 Production 预览全站 **746/746**（4 workers、无重试、退出码 0）。新动画块 **8.38 kB**（gzip **2.97 kB**）；构建保留既有 Zod 注释提示和 **891.51 kB** 3D 分块警告。窄屏是桌面视口模拟，真实设备触控及读屏验收待完成。

**Production 与线上验收**：Cloudflare Pages Production 部署 `6885f6ef-763d-4e08-b928-0eea42a7ccbb` 状态 `success`，上传 **246** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://6885f6ef.mathphysics-3d.pages.dev 的专题 Chromium 各 **5/5**（单 worker、无重试、退出码 0），两域名首页、入口、样式和动画块均 HTTP 200 且与本地构建逐字节一致。部署及资源哈希详见 `ROADMAP.md`。

## 静止介质中的一维声波多普勒效应（2026-12-20）

新增 `senior-doppler-effect` 的专属懒加载 SVG 动画，展示沿 +x 传播的波峰、带符号速度箭头、声源和观察者；前方波长与相对遇波速率分别响应源速和观察者速度。读数显示 `λ₊=(v−vₛ)/fₛ`、`fₒ=fₛ(v−vₒ)/(v−vₛ)` 与频移，讲解进度切换示意步骤，不代表真实时间或位移。范围仅为静止均匀介质的一维亚声速模型，不模拟冲击波。默认 `v=343 m/s、fₛ=440 Hz、vₛ=+30 m/s、vₒ=−10 m/s` 时接收频率约 496.230 Hz。窄屏图形可聚焦并用方向键横向查看，较长 SVG 讲解文字需横向滚动；自动化视口模拟不等同真实手机或读屏验收。

本地验证：模型、组件和专题定向测试 **47/47**，完整 Vitest **321 文件、1905/1905**；专题 Chromium **4/4**、根路径 Production 预览全站 Chromium **741/741**；严格 TypeScript、索引 **166/166**、根路径构建通过。动画块 **7.04 kB**（gzip **2.48 kB**），保留既有 Zod 注释及 3D 大分块警告。独立复核未发现核心公式、方向或边界错误；主题 `draft`，人工学科审核和教材映射待完成。

**Production 与线上验收**：Cloudflare Pages Production 部署 `816b7c43-237d-4d64-a475-ac88accd524a` 成功，上传 **245** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://816b7c43.mathphysics-3d.pages.dev 的专题 Chromium 各 **4/4**，两域名首页、入口、样式和动画块均 HTTP 200 且与本地构建逐字节一致。部署及资源哈希详见 `ROADMAP.md`。

## 本地验证完成、Production 暂缓至代码批次完成后：欠阻尼串联 RLC 电路的自由振荡（2026-12-19）

新增专题 `senior-underdamped-series-rlc-oscillation` 与专属懒加载 SVG 动画。仅表示无外源理想串联 RLC 欠阻尼自然响应，初态 `q(0)=Q₀>0、i(0)=dq/dt=0`；显示 `q=Q₀e^(−γt)[cos(ωdt)+(γ/ωd)sin(ωdt)]`、`i=−Q₀/(LCωd)e^(−γt)sin(ωdt)`、`γ=R/(2L)`、`ωd=√(1/(LC)−γ²)`，及能量耗散 `d(U_C+U_L)/dt=−Ri²`。电容/电感储能分别画曲线，累计热量 `E_R=U₀−U_C−U_L` 单独标记为累计耗散而非瞬时功率。默认 `L=10 mH、C=100 μF、R=2 Ω、Q₀=5 mC`，`ωd≈994.987 rad/s、Td≈0.00631484 s、U₀=0.125 J`；进度映射0–5个阻尼周期，有限五周期终点仍显示非零储能。滑块全域严格欠阻尼，最坏 `ζ=0.25`。

可访问 SVG 名称汇报模型时间、相位、状态量与能量；参数进度滑块提供可读时间和周期的 `aria-valuetext`，高频变化读数没有 `aria-live` 播报。窄屏舞台可聚焦并用左右键横向查看，页面本身无横向溢出。组件断言覆盖初态、1/4周期负电流、能量平衡、有限时间尾项和进度移动。

**本地验证**：运行时主题 **162**、高中物理 **33**，结构化索引 **162/162**；严格 TypeScript、索引检查与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；完整 Vitest **313 文件、1817/1817 通过**，RLC 专项 Chromium **5/5**，根路径 Production 预览完整 Chromium **720/720**。专属动画块 **11.24 kB**（gzip **3.28 kB**）。构建保留既有 Zod 注释提示及 **891.51 kB** 长方体 3D 分块警告。窄屏为桌面视口模拟，不等同真机/真实读屏；主题仍为 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。所有代码批次完成前不执行 Turnstile、Cloudflare Pages Production 发布或线上核验。

## 理想 RC 电容放电（2026-12-20）

新增专题 `senior-rc-discharging` 与专属懒加载 SVG `senior-rc-discharging-2d`。动画绘制无电源的单电阻、单电容闭合回路，标出电容初始极性和沿实际放电方向为正的电流箭头；同步显示 `q/Q₀=V_C/V₀=I_d/I₀=e^(−t/τ)` 衰减曲线，以及 `U_C/U₀=e^(−2t/τ)` 和累计耗散 `E_R/U₀=1−e^(−2t/τ)`。数值读数覆盖 `τ=RC`、电荷、电压、电流、储能、累计耗散与电阻功率；能量和功率平衡误差通过舞台数据属性供回归校验。进度 `0–100%` 映射 `0–5τ`，终点显示非零尾项，不把 5τ 当成完全放电。窄屏舞台可聚焦并横向滚动；图形声明为拓扑/归一化示意，不按器件尺寸或电流比例绘制。模型不含电源、开关瞬态、漏电、寄生元件、温升或复杂网络。

组件测试、RC 放电专题 Chromium **5/5**、全站根路径 Production 预览 Chromium **737/737** 通过（3 workers、无重试）；完整 Vitest **319 文件、1886/1886 通过**，严格 TypeScript、索引检查和根路径 Production 构建通过。新动画块 **9.34 kB**（gzip **3.24 kB**），结构化索引 **165/165**。构建保留既有 Zod 注释位置提示及 **891.51 kB** 3D 大分块警告。窄屏回归是桌面 Chromium 视口模拟，人工读屏和真机触控验收尚未完成。

**Production 与线上验收**：Cloudflare Pages Production 部署 `fc4a2e34-c412-44cb-a5be-7e9449ba8f20` 成功，上传 **244** 个文件。正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://fc4a2e34.mathphysics-3d.pages.dev 的动画专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）；两域名首页、入口、样式及动画块与本地构建逐字节一致，部署与资源哈希详见 `ROADMAP.md`。

## 本地验证完成、Production 暂缓至代码批次完成后：理想 LC 电路的电磁振荡（2026-12-19）

新增高中物理专题 `senior-ideal-lc-oscillation` 及懒加载 SVG 动画。动画以闭合理想串联 LC 回路显示电容、电感间的能量交换；电流按流入所选正极板为正，提供 `0、T/4、T/2、3T/4、T` 读数与相位、极板符号、方向和储能。模型为 `ω₀=1/√(LC)`、`T=2π/ω₀`、`q=q₀cos(ω₀t)`、`i=−ω₀q₀sin(ω₀t)`、`U_C+U_L=U₀`，进度映射 `t=pT`。默认 `L=2 H、C=0.005 F、q₀=0.02 C`，`T≈0.628319 s`、峰值电流 `0.2 A`、总能量 `0.04 J`。排除电阻、阻尼、外源及寄生损耗。

独立审查发现读数容器的 `aria-live="polite"` 会在播放时随50ms控制更新造成高频播报；现移除此实时播报属性，并增加组件断言。进度滑块仍提供当前物理时间和相位的 `aria-valuetext`，键盘与窄屏舞台查看有单独覆盖。

**本地验证**：运行时专题 **161** 项、高中物理 **32** 项，结构化索引 **161/161**；严格 TypeScript、索引检查及 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **311 文件、1796/1796 通过**，根路径 Production 预览完整 Chromium **715/715 通过**；LC 专项 Chromium **4/4**，组件与内容索引定向测试 **9/9**。动画块 **9.73 kB**（gzip **3.04 kB**）。首次完整 Vitest 为1795/1796，缺少LC覆盖文档索引行；补齐后全量复测通过。窄屏是桌面Chromium视口模拟，不等同真机或真实读屏验收；专题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

## 本地验证完成、Production 待部署：理想 RC 电路的电容充电（2026-12-13）

新增高中物理专题 `senior-rc-charging` 与动画 `senior-rc-charging-2d`。严格限于理想单电源、固定正电阻 R、固定正电容 C，从 `Vc(0)=q(0)=0` 开始的串联充电：`τ=RC`、`q=Cε(1−e^(−t/τ))`、`Vc=ε(1−e^(−t/τ))`、`I=(ε/R)e^(−t/τ)`、`Vr=εe^(−t/τ)`，满足 `Vc+Vr=ε`。进度 `p∈[0,1]` 映射 `t=5τp`，显示物理时间及 τ；5τ 仅达约 99.326%，不标为完全充满，初始电流为 `ε/R`。参数范围 R=100…10000 Ω、C=0.1…10 mF、电源 ε=1…24 V；默认 R=1000 Ω、C=1 mF、ε=10 V，τ=1 s。1τ 时 Vc≈6.321 V、I≈3.679 mA、Vr≈3.679 V；5τ 时 Vc≈9.933 V。模型排除放电、交流、非理想器件、内阻、漏电、寄生参数及其他网络拓扑。SVG 已修正为电源正端→电阻→电容→负端的单一串联路径，无旁路短接，充电填充限制在电容极板内。依据 [OpenStax University Physics Volume 2 §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 与 [UC Davis Physics 9C §3.5 RC Circuits](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化测试与独立代码审查不等同人工学科审核，中国教材章节映射尚待人工确认，320px 窄屏为桌面 Chromium 视口模拟。独立审查曾发现图示导线短接电容，已修复并添加拓扑和填充边界断言；无需将错误图示视为通过。

**本地验证**：运行时专题 **154** 项、高中物理 **25** 项，结构化索引 **154/154**。最终完整 Vitest **294 文件、1684 通过、0 失败**，退出码 0；严格 TypeScript 检查和 `VITE_BASE_PATH=/` 生产构建均退出码 0（仍有大于 500 kB 分块警告）。最终生产预览 RC 专题 Chromium **3 通过、0 失败、0 超时**（1 worker、无重试），全站 Chromium **659 通过、0 失败、0 超时**（4 workers、无重试），均由 Python 直接捕获退出码 0；本地预览首页 HTTP 200、curl 退出码 0，且与 `dist/index.html` 逐字节一致。首次完整 Vitest 因遗漏 RC 索引行及旧的 153/24 数量断言失败：294 文件中 292 通过、1680 通过、2 失败，退出码 1；更新索引和相关旧计数测试后重跑全过。

**Production 状态**：源码与本地验证归档提交 `ea92dfdefb9acb5ad17faeae6f39825af466b0a4` 已推送指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并经 fetch 验证一致。根路径上传包包含 227 个文件，ZIP SHA-256 为 `78c0dad84df486df3a75cd642c71e08ad967a15040d329b00544d2484b684ac9`，已与 `dist` 逐文件比对一致。访问 Cloudflare 项目概览时出现 Page not found，刷新后页面持续 Loading；尝试新开页面时浏览器返回 `ACTION_IN_DOUBT`，未获新部署状态。RC 版 Production 部署尚未确认完成；正式域名与本批部署别名的 Chromium、HTTP、SHA-256 和本地逐字节检查均待实测，不能把本地预览结果当作线上通过。


**2026-12-13 续查**：远端 `main` 与本地 `fe968ee1e70e57f3237d3d258c73638e557960cb` 一致；基于该提交重新执行 `VITE_BASE_PATH=/ npm run build` 成功，既有 RC 上传包与新构建的 227 个文件逐文件字节一致。新构建 SHA-256：`index.html` 为 `89795d1b747ef7df58e236ec50f14a5e1c3419b2f5a18ce41adfcdf1f020bcda`；`assets/index-DDWIPR3R.js` 为 `b7029ff38d3b2a23665f4f1c3a8578f832ea63361bc869e87217161f9428f1ab`；`assets/SeniorRcChargingAnimation-Bt1LxNn6.js` 为 `15d5dbaaeba018be8130cc61d292fa07d7d8073c6195340538c62f6c2df4215e`。已登录项目页重开仍停留 Loading；Wrangler 的过期认证令牌因认证服务不可达无法刷新，当前环境访问 Cloudflare API 和正式站连接超时。独立网页提取读取正式站首页显示旧版 153 个专题、高中物理 24 个；其不替代部署记录或浏览器专题核验。RC Production 仍未确认，部署 ID、正式域名和本批部署别名的线上 Chromium、HTTP 与资源字节核验仍待完成。
**2026-12-13 11:30 续查**：公开仓库仍为 `sincalaway/MathPhysics-3D`，默认分支 `main`，实查远端当时指向 `f8bf694e16a558f25406e3f2ef31851215f91d05`；对应 RC 本地构建的首页、入口 JS 和 RC 动画 JS SHA-256 与上一轮记录一致。当前环境直接请求正式站、Cloudflare API 与控制台均在 TLS 握手超时（curl 退出码 28）；项目页刷新仍未加载出部署列表。另一路独立网页提取显示正式首页仍为 153 个结构化专题、高中物理 24 个，不能当作本批部署记录或线上浏览器测试。尚未确认 RC Production 部署，正式域名与本批部署别名的 Chromium 专项及资源 HTTP/SHA-256/逐字节核验仍待完成。

布儒斯特角与反射偏振动画已完成实现并进入本批发布验收；动画范围、测试和 Production 证据见本文件前部的专题归档。
## 已发布 Production 草稿批次：理想平行板电容器的电容与储能（2026-12-06）

新增高中物理专题 `senior-parallel-plate-capacitor-energy` 与静态二维 SVG `senior-parallel-plate-capacitor-energy-2d`。仅研究真空或空气近似、忽略边缘场的理想平行板：`C=ε₀A/d`、`Q=CV`、`U=½CV²`、`E=V/d`，`ε₀=8.8541878128×10⁻¹² F/m`。参数窗口 A=0.02…0.2 m²、d=0.5…5 mm、V=0…100 V；默认 A=0.1 m²、d=1 mm、V=10 V，得 C≈885.419 pF、|Q|≈8.854 nC、U≈44.271 nJ、E=10000 V/m。V=0 时仍保留几何电容，电荷、能量与场强均为零，极板为同一中性色并隐藏正负号和电场箭头；非零电场方向为正板指向负板。模型不含充放电过程、RC 回路、串并联、介质插入力学、边缘场、击穿与漏电。参考 [OpenStax College Physics 2e §19.5](https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics)、[University Physics 2 §8.3](https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor)。

专题继续保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化测试与独立代码复核不等同人工学科审核。中国教材映射、真实手机触控和真实读屏验收均未完成；390px 为桌面视口模拟。静态专题不显示播放、进度和画质控件，保留参数调节和重置。独立审查后修复方向键双重滚动、图像无障碍名称缺失场向或零场提示、零电压极板颜色误示带电，增加组件和 Chromium 断言。

**本地验证**：运行时主题 **153**、高中物理 **24**，结构化索引 **153/153**；完整 Vitest **292 文件、1673 通过、0 失败**，退出码 0；严格 TypeScript 及 `VITE_BASE_PATH=/` 生产构建退出码 0（构建有大于 500 kB 的分块警告）。生产预览专题 Chromium **4 通过、0 失败、0 超时**，全站 Chromium **656 通过、0 失败、0 超时**（4 workers、无重试），退出码 0。首次严格 TypeScript 因测试文件数组展开类型报错退出码 2，构建未执行，修复后重跑通过；此前旧 4173 预览地址未响应，Playwright 随后自行启动生产预览并完成测试，不把旧服务不可用算作通过。

**Production 与线上核验**：源码及本地归档提交 `06da8b9738e8ea1a3a50f2d31c2fd3a00cd69413` 已推送指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare `mathphysics-3d` 正式环境部署 `21fe364d-1b6b-496f-9928-2417f5a11b85` 状态 `success`，上传 226 个文件；ZIP SHA-256 `fc6bc52d6c850bea7c3e628293c1e1fe4f3f9e176068b5c187297396bb8bd834`，逐文件与本地 `dist` 一致。直接上传的部署元数据不独立证明源码提交；以下资源逐字节比对用于关联本地构建。

正式域名 https://mathphysics-3d.pages.dev 和本次实际部署别名 https://21fe364d.mathphysics-3d.pages.dev 各自执行专题 Chromium：**4 通过、0 失败、0 超时，退出码 0**；均为 1 worker、无重试。以下 6 次 GET 各自 HTTP 200、curl 退出码 0，SHA-256 和本地 `dist` 逐字节均匹配：

| 域名 | 资源 | HTTP | curl 退出码 | SHA-256 | 本地字节匹配 |
| --- | --- | --- | --- | --- | --- |
| 正式域名 | `index.html` | 200 | 0 | `39864a5a539f9c6bb8ee08920baecc996dbe5a9a87b6dad9bb28585a811eb002` | 是 |
| 正式域名 | `assets/index-C8gH0ijw.js` | 200 | 0 | `13985c42e3565cacde0635abcacfbae435005c03a3e117b1833527303d90e4cb` | 是 |
| 正式域名 | `assets/SeniorParallelPlateCapacitorAnimation-D_4QXNci.js` | 200 | 0 | `c59db4da1d48804702dbd053226bc00a8b0201fdb6e248d25e1897cf074f3173` | 是 |
| 本次别名 | `index.html` | 200 | 0 | `39864a5a539f9c6bb8ee08920baecc996dbe5a9a87b6dad9bb28585a811eb002` | 是 |
| 本次别名 | `assets/index-C8gH0ijw.js` | 200 | 0 | `13985c42e3565cacde0635abcacfbae435005c03a3e117b1833527303d90e4cb` | 是 |
| 本次别名 | `assets/SeniorParallelPlateCapacitorAnimation-D_4QXNci.js` | 200 | 0 | `c59db4da1d48804702dbd053226bc00a8b0201fdb6e248d25e1897cf074f3173` | 是 |

布儒斯特角与反射偏振动画已完成实现并进入本批发布验收；动画范围、测试和 Production 证据见本文件前部的专题归档。

## 已发布 Production 草稿批次：固定线圈在匀强磁场中的电磁感应（2026-12-06）

新增高中物理专题 `senior-uniform-field-induction` 和二维动画 `senior-uniform-field-induction-2d`。仅考虑固定的 N 匝、面积 A 的闭合电阻 R 线圈，垂直有符号匀强磁场在线性窗口 `0≤t≤Δt` 内从 B₀ 到 B₁：`B(t)=B₀+(B₁−B₀)t/Δt`、单匝 `Φ=BA`、`ε=−NA(B₁−B₀)/Δt`、`I=ε/R`。正法向出屏，正环向从屏幕正面观察逆时针；楞次定律反抗磁通变化而非磁场本身。B=0 无点叉方向符号，B₁=B₀ 时无感应方向；跨零时仍以变化率确定方向。排除运动线圈、动生电动势、自感/互感、交流、发电机、变压器、热效应和非匀强场。

演示范围 N=1…50、A=0.01…0.10 m²、B₀/B₁=−1…1 T、Δt=0.1…2 s、R=1…20 Ω。默认 N=20、A=0.02 m²、B₀=0.1 T、B₁=0.5 T、Δt=0.5 s、R=5 Ω，得 dB/dt=0.8 T/s、ε=−0.32 V、I=−0.064 A。进度 p 映射模型时间 `t=pΔt`，播放并非实时；图示不按比例。参考 [OpenStax College Physics 2e §23.1](https://openstax.org/books/college-physics-2e/pages/23-1-induced-emf-and-magnetic-flux)、[§23.2](https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law) 和 [University Physics Volume 2 §13.2](https://openstax.org/books/university-physics-volume-2/pages/13-2-lenzs-law)。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真实手机触控及读屏验收均未完成，390px 为桌面视口模拟。

**本地验证**：运行时主题 152 项，高中物理 23 项，结构化索引 152/152。严格 TypeScript 与 `VITE_BASE_PATH=/` 构建已成功（有大分块警告）；完整 Vitest **290 文件、1664 通过、0 失败**，Python 直接捕获测试进程退出码 0。生产预览专题 Chromium 日志显示 **4 通过、0 失败、0 超时**，覆盖零变化与跨零、参数联动、播放重置、390px 键盘横向滚动以及真实 SVG 路径方向检查。预览 HTML 为 HTTP 200，且与 `dist/index.html` 逐字节相同。修正遗留断言后，最终完整 Chromium **652 通过、0 失败、0 超时**（3 workers、无重试），Python 直接捕获 Playwright 进程退出码 0。

**失败及中止历史**：初轮完整测试 9 项失败、初轮构建缺首页类型，均修复；初轮专题 Chromium 4 项失败后修复。一次完整 Chromium 为 566 通过、86 失败，全部是首页旧总数 151 的断言；已同步 152，并同步高中物理相关 22→23 及中文标题。另一次完整回归主动中止以重新可靠捕获退出码，日志 202 通过、3 中断、447 未运行，不记为通过。两次 pnpm 调用被 esbuild ignored-builds 策略阻断，未执行测试；另一轮 Vitest 输出 1664 通过但外层包装因空退出码而退出 2，不将该包装记为成功。一次可靠 Chromium 启动因 CI 模式拒绝复用 4173 端口而退出码 1，未运行测试；关闭 CI 标志后全站回归 **651 通过、1 失败**、退出码 1，唯一失败为单摆详情页遗漏的旧目录总数 151 断言，修正为 152 后已重新全量运行，最终结果见上。

**Production 与线上核验**：源码和本地归档提交 `c95ad62c18a4c635f0fc4a5c3ac118b324fc9f0c` 已推送并 fetch 核验公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / `main` 部署 ID `85c62359-d1ee-47c1-8c04-e2e38ef58604`，详情状态 `success`、**225 Files uploaded**。上传 ZIP 中 225 个文件与本地 `dist` 逐一一致，ZIP SHA-256 `8a6b55b20222c0abf1a4e1800859264c580747d7d07651100faedfc6afd93564`；直接上传部署元数据不证明源码提交，故分开核验构建提交与线上资源字节。
正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 专题 Chromium **4 通过、0 失败、0 超时**；实际部署别名 [85c62359.mathphysics-3d.pages.dev](https://85c62359.mathphysics-3d.pages.dev) **4 通过、0 失败、0 超时**；均为单 worker、无重试、Playwright 退出码 0。
以下资源在两个域名共六次 GET 均为 **HTTP 200、curl 退出码 0、SHA-256 一致且与本地 `dist` 逐字节一致**：
| 文件 | SHA-256（两域名及本地一致） |
| --- | --- |
| `index.html` | `33c6111cd6258fa3fe2ba3c8c3828fb6a7a2e8ae0f9cf4d62c29de243e39efb4` |
| `assets/index-DMomhvmZ.js` | `bc6f42b3b7ce468386c75c551215611d5255d06c8887fea4b2eab0d22a988176` |
| `assets/SeniorUniformFieldInductionAnimation-DCKPo6KL.js` | `7567943836d2f6ac758669fda4efcebe718a8784ec7b08c642dce207c68d953b` |

## 已发布 Production 草稿批次：带电粒子垂直匀强磁场的二维运动（2026-12-06）
新增高中物理专题 `senior-uniform-magnetic-field-charged-particle` 和动画 `uniform-magnetic-field-particle-2d`。模型只限非相对论点粒子在垂直速度的匀强磁场中仅受磁力：`F⃗=qv⃗×B⃗`、`|F|=|q|vB`、`r=mv/(|q|B)`、`T=2πm/(|q|B)`，`B=|Bz|>0`；磁力垂直速度，不做功，速率及动能恒定。电荷或 `Bz` 变号使转向反转；不模拟电场、重力、场边缘、辐射、螺旋运动或回旋加速器。图形箭头和轨道只示意、相位 `p` 映射到 `t=pT`，进度本身不是时间。
演示固定 `|q|=1 C`、`B=1 T`，切换电荷符号和磁场出/入屏方向；`m=0.5…5 kg`、`v=1…10 m/s`，默认 `m=1 kg`、`v=4 m/s`，则 `r=4 m`、`T=2π s`、`|F|=4 N`、`K=8 J`。参考 [OpenStax University Physics 2 §11.3](https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field) 与 [College Physics 2e §22.4](https://openstax.org/books/college-physics-2e/pages/22-4-magnetic-field-strength-force-on-a-moving-charge-in-a-magnetic-field)。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真实手机触控和真实读屏验收尚未完成。
**最终本地验证**：运行时主题 **151**（高中物理 **22**），结构化索引 **151/151**，每个运行时 ID 恰有一行。完整 Vitest **288 文件、1657/1657 通过**；严格 TypeScript 与 `VITE_BASE_PATH=/` 根路径生产构建退出码 0（保留大分块警告）。生产预览 Chromium 专项 **4 通过、0 失败、0 超时**，全站 **648 通过、0 失败、0 超时**（3 workers、无重试），退出码均为 0；预览 HTML 与最终 `dist` 一致。核验包括质量/速率与读数联动、反转电荷与磁场、SVG 点叉符号、进度、练习、重置、390px 视口模拟与键盘横向查看；图示在窄屏需要横向滚动，不等于真实手机测试。独立审查后修正出/入屏图形、固定参数说明、无障碍当前时间和公式矢量符号，并增加图形方向与参数回归。早期完整 Vitest 曾因新专题索引缺失出现 1 项失败，新增索引后最终轮次通过。
**Production 发布与线上实测**：源码和本地验证归档提交 `136d96eff0f82f2f44ea5135f89dcc4a4e131782` 已推送并 fetch 核验公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages `mathphysics-3d` Production / `main` 部署 ID `2d502dd9-d079-43eb-b2f7-b481b1c99d20`，详情为 `success`、**224 Files uploaded**。上传 ZIP 的 224 个文件与本地 `dist` 逐一一致，ZIP SHA-256 为 `89b30f9d6bf8c2b6b1575e4615c770deb477e27f9cb00ff01fbd65306d08eb5b`；直接上传的部署元数据不证明源码提交，构建提交及线上资源字节分别核验。
正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 磁场专题 Chromium **4 通过、0 失败、0 超时**；实际部署别名 [2d502dd9.mathphysics-3d.pages.dev](https://2d502dd9.mathphysics-3d.pages.dev) **4 通过、0 失败、0 超时**；两次最终验证均单 worker、无重试、Playwright 退出码 0。初次测试包装脚本错误导致其 shell 退出码 2，无法据此确认测试进程退出码，因此以可独立记录进程退出码的最终重跑为准。
以下三个资源在两个域名共六次 GET 均为 **HTTP 200、curl 退出码 0、SHA-256 一致并与本地 `dist` 逐字节一致**：
| 文件 | SHA-256（两域名和本地一致） |
| --- | --- |
| `index.html` | `aaf12fb0600e64687a5bde268b1a4fbb4fe03f521b9d601455781bf1a9a99815` |
| `assets/index-B35Oh4p4.js` | `b2ff7f2ab9aca8a8aa45701ba82b6b143e0dfc8e5050bae3ee06bcbd9ea00d81` |
| `assets/UniformMagneticFieldParticleAnimation-Dc4ajvSF.js` | `65687ec941d1c0706ee0ebf8026d00d9291f2ec73e7f8b1c81ae9ae65ac1db94` |
## 已发布 Production 批次：补齐七个历史主题结构化索引（2026-12-06）

本批仅补充已存在的七个高中数学概率专题的索引，依据运行时 ID、标题、学段和审核字段逐条核对，不新增或修改公式、题目、模型、动画、教材映射或审核结论。此前历史记录中的 143/150 是当时统计快照，不应回写为历史已完成。七项均保持 `reviewStatus: 'draft'`、`lastReviewed: null`。

已增加覆盖索引回归，检查所有运行时主题各有且仅有一条四列记录，以及七项的标题、学段和草稿状态与运行时一致。实载统计 **150/150**，缺失或重复运行时 ID **0**；新增专项 Vitest **2/2 通过**，完整 Vitest **287 文件、1651/1651 通过**，退出码均为 0；严格 TypeScript 退出码 0，根路径生产构建成功并保留大分块警告。生产预览全站 Chromium **644 通过、0 失败、0 超时**（3 workers、无重试，4.4 分钟，退出码 0）。本批仅修改文档与测试；本地新构建 223 个文件与上一 Production 上传 ZIP 逐个内容完全一致。最后只收紧测试解析表达式而未更改运行时，随后专项、完整 Vitest 与 TypeScript 均重新通过。

**Production 发布与线上实测**：本批索引及测试提交 `54013d4d35d64534205de87374d9a0aea8ab9b46` 已推送并 fetch 核验公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 的 Production / `main` 部署 ID `63cde1e6-3d33-45a8-9697-d7726e345a28`，详情状态 `success`、**223 Files uploaded**。本批只改文档和测试，本地构建的 223 个文件与上传 ZIP 逐个内容一致；直接上传元数据本身不证明源码提交，构建提交与在线字节须分开记录。
正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 七个专题 Chromium 专项 **34 通过、0 失败、0 超时**，退出码 0；实际部署别名 [63cde1e6.mathphysics-3d.pages.dev](https://63cde1e6.mathphysics-3d.pages.dev) **34 通过、0 失败、0 超时**，退出码 0；均单 worker、无重试。下列 9 个资源在两个域名共 18 次 GET **均为 HTTP 200、curl 退出码 0、SHA-256 相同且与本地 `dist` 逐字节一致**：
| 文件 | SHA-256（两域名和本地一致） |
| --- | --- |
| `index.html` | `89da4ecdcc3b931c26f5be6c03de2ee2a41ad05a25c698f8cbde7d22d2d0cbe2` |
| `assets/index-DYPj6MvD.js` | `201965aa1ae185cbdc1de4bdcb0b5e3ca0ff2c744b6b46241da9975fe30981c7` |
| `assets/TwoFairCoinHeadsDistributionAnimation-DhC63oXV.js` | `25399e3abba628a105fac29e97dba7af37ee3303168249104d2ee574137ab007` |
| `assets/FairDieExpectedValueAnimation-B-NcaoRt.js` | `c2cf13ddbf7c77a75b8297ade947556a2c46d5b022a33353a895b754e595e775` |
| `assets/FairDieVarianceStandardDeviationAnimation-BbavC1jZ.js` | `4d3bbed1348347844c42f0c6d8959a3937f8ee4dc28afd77ad14b16cf5388a10` |
| `assets/FairTwoDiceSumDistributionAnimation-OOoLXs1i.js` | `81cea9b7ed928d547ef53f262bae6ee3836dd0b9dde571d984dbd483b9d083da` |
| `assets/FairTwoDiceSumCumulativeAnimation-DwTR661Q.js` | `013a7fea0f5d9faf9942389b060cf3c83d875440ad4db6d4784ed5acaee46c93` |
| `assets/FairTwoDiceSumExpectedValueAnimation-Bu9KgJsk.js` | `f5751e8ed90ed9f70796431f94af27146b08b2cbccb2a4eca9701acf10de76a7` |
| `assets/FairTwoDiceSumVarianceAnimation-B6PD1bye.js` | `8a6a5048a556146b89ff73474d4d0746617d44ea5dd3db726b42bd1fe8e44845` |

## 已发布 Production 草稿批次：两个点质量的万有引力（2026-12-06）

新增高中物理 `senior-universal-gravitation-two-point-masses` 与二维 SVG `universal-gravitation-2d`。仅研究有限正点质量的牛顿静态引力：`F=Gm₁m₂/r²`、`G=6.67430×10⁻¹¹ N·m²/kg²`；两力等大反向、沿连线相互吸引。质量乘积增加使力同比增加，距离变为 c 倍时力变为 `1/c²`；默认 `m₁=5 kg、m₂=10 kg、r=2 m` 得 `F=8.342875×10⁻¹⁰ N`。演示范围为两个质量各 1…100 kg、距离 0.1…20 m；不模拟时间、轨道、碰撞、扩展体内部或相对论。参考 [OpenStax College Physics 2e §6.5](https://openstax.org/books/college-physics-2e/pages/6-5-newtons-universal-law-of-gravitation) 和 [University Physics 1 §13.1](https://openstax.org/books/university-physics-volume-1/pages/13-1-newtons-law-of-universal-gravitation)。

独立审查发现并修复了力箭头方向错误、静态示意中的质点移动、进度误称时间及无效参数防护缺失；现固定两质点，箭头相向，讲解进度只改变示意箭头显现长度、不代表力大小比例或时间。组件及浏览器测试检查真实 SVG 方向和质点固定；共享控制器仅对该专题设置“讲解进度”无障碍名称，保留其他专题既有名称。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真实手机触控和真实读屏验收均未完成。

最终源码完整 Vitest **286 文件、1649/1649 通过**，严格 TypeScript 与 `VITE_BASE_PATH=/` 根路径生产构建均退出码 0；构建保留既有大分块警告。最终生产预览全站 Chromium **644 通过、0 失败、0 超时**（3 workers、0 retries，4.2 分钟，退出码 0），新专题六项均通过。早先全站轮次因共享无障碍标签改变旧专题控件名称而失败，旧轮次外层中断后残留进程继续运行并跨构建变更，后已单独终止；旧日志为 259 通过、20 失败、3 中断、362 未运行，不作为当前验收结果。

**Production 发布与线上实测**：源码提交 `7302c5f9bdb1b5cff988a965df829161262d5c3f` 已推送并 fetch 核验公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 项目 Production / `main` 部署成功，部署 ID `be099d41-90b0-49ac-9aa6-7cb0ad17f928`，部署详情 `success`、**223 Files uploaded**。直接上传元数据不证明源码提交，构建源码提交与线上资源字节分别核验。

正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-universal-gravitation-two-point-masses) 线上 Chromium 专项 **6 通过、0 失败、0 超时**，退出码 0；实际部署别名 [be099d41.mathphysics-3d.pages.dev](https://be099d41.mathphysics-3d.pages.dev/#/topic/senior-universal-gravitation-two-point-masses) **6 通过、0 失败、0 超时**，退出码 0；均单 worker、无重试。两域名各 GET 下列三个资源，**六次均 HTTP 200、curl 退出码 0，SHA-256 与本地 `dist` 相同且逐字节一致**：

| 资源 | SHA-256（本地与两域名一致） |
| --- | --- |
| `index.html` | `89da4ecdcc3b931c26f5be6c03de2ee2a41ad05a25c698f8cbde7d22d2d0cbe2` |
| `assets/index-DYPj6MvD.js` | `201965aa1ae185cbdc1de4bdcb0b5e3ca0ff2c744b6b46241da9975fe30981c7` |
| `assets/UniversalGravitationAnimation-BSJtawfj.js` | `bdd86ca1f5a2eee553fc781404f36e43c35ccd787c476cf15ad1b8bb4ad7c02a` |

## 已发布 Production 草稿批次：粗糙斜面做功（2026-12-06）

新增动画 `rough-incline-work-2d`，为二维 SVG 示意：显示固定斜面、角度、物体、完整重力及沿斜面分量、支持力、动摩擦力方向，区分请求位移与实际位移，并显示重力正功、摩擦负功、净功/动能、速率与首停状态。进度是请求位移比例而非时间；净力导致首停时绘制首停位置，实际位置、速度和功不再向不可达区域累计。`μ_k=0` 时隐藏摩擦箭头和标签；`θ=0` 时不绘制沿面重力分量。动画支持参数滑块、进度、播放/暂停、重置、练习及窄屏横向滚动；舞台可聚焦并以左右方向键滚动。

生产预览专题 E2E **5/5** 覆盖默认读数与首停、参数边界和重置、窄屏滚动/键盘/播放/练习、角度与力方向、SVG 文本不越界；定向验证 **28/28**。真实手机触控、真实读屏和人工无障碍评估尚未完成，390px 仍只是桌面 Chromium 视口模拟。首次全站 Chromium E2E 634/638 通过、4 项失败（均为首页高中物理标题仍断言“十九项”）；已将断言更新为实际“二十项”：四个相关文件回归 15/15 通过；完整回归重测 **638/638 通过、0 失败**，退出码 0。

当前运行时主题 **149**、高中物理 **20**；结构化索引为 **142/149**，仍缺 7 个历史 ID。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，自动化覆盖不替代人工学科审核、中国教材映射或真实设备验收。


**Production 发布与线上实测**：Cloudflare Pages 项目 `mathphysics-3d`，Production / `main` 状态 `success`，部署 ID `99021462-6bb7-4110-8081-d503a7ca8101`，共 **222** 个文件；正式域名 https://mathphysics-3d.pages.dev ，本次实际部署别名 https://99021462.mathphysics-3d.pages.dev 。上传产物来自本地构建源码提交 `7bbcab8159e32664b62f24bc1b7ac4b9e640837b`；直接上传的面板来源字段不等同于源码哈希证明。

两域名分别独立运行专题 Chromium：正式域名 **5 通过、0 失败、0 超时**，退出码 0；部署别名 **5 通过、0 失败、0 超时**，退出码 0。下列每一行在**两个域名均为 HTTP 200、curl 退出码 0、SHA-256 相同且与本地 `dist` 字节匹配**：

| 文件 | SHA-256 |
| --- | --- |
| `index.html` | `6e3dd236d2873062e4c5371575239a511e9641bdd913f7d74657408069dd16e3` |
| `assets/index-CrQTdASq.js` | `c449e134112dfa7b92daaefddf022a6d896668b844faca793f05795f4181988d` |
| `assets/RoughInclineWorkAnimation-Ceo4YRh2.js` | `0c9f5ff08c9fe999ca79cdd5aaddb0963c1af5fce9f10a4dfa706d392aa32ce5` |

## 已发布 Production 草稿批次：一维分段变力做功（2026-12-06）

新增高中物理专题 `senior-piecewise-force-work` 与动画 `piecewise-force-work-2d`。模型限于恒质量、一维沿 +x 初速度为正、三段等长位移及四个相邻共享、允许带符号的净力节点，每段线性插值。`W(s)=∫₀ˢF(u)du`，完整一段 `Wⱼ=(Fⱼ+Fⱼ₊₁)Δs/2`；`K=mvᵢ²/2+W`。实际位移截停于第一个 `K=0`，之后不累计不可达区域，亦不模拟反向或停后再启动；进度是请求位移比例而不是时间。默认 `m=2 kg、vᵢ=3 m/s、L=6 m、F=[4,−2,−8,−8] N`，请求 3 m 时 `W=−1.5 J、K=7.5 J`；请求全程时首停 `4.125 m`，`W=−9 J、K=0`。参考 [OpenStax College Physics 2e §7.2](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem) 与 [University Physics Volume 1 §7.3](https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem)。

保持 `reviewStatus: 'draft'`、`lastReviewed: null`。独立代码与物理复核不等于人工学科审核；中国教材映射、真机触控及真实读屏验收均未完成。当前严格 TypeScript 与根路径构建成功，完整 Vitest **282 文件、1612/1612 通过**；本地开发服务器专项 Chromium **5/5 通过**。完整生产预览 Chromium 回归 **633/633 通过、0 失败、0 超时**（4 workers、无重试），预览 HTML HTTP 200 且与最终构建逐字节一致。早期完整 Vitest 1611 通过、1 失败，因旧主题总数断言未同步，修正后通过；一次完整 E2E 为防止构建产物混用而中断，另一次发现 147→148 的旧断言后中断（24 通过、4 失败、4 中断、601 未运行），这些轮次均不记为通过。开发服务器曾出现 KaTeX 字体 allow-list 警告；构建保留 Zod 注释和分块大小警告。

源码提交 `bd0873e47235946ab5b3f5046131d32a7a3059fa` 已推送并 fetch 核验公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，提交树 `46518a69c76f0b6f6f15b33db31fdf754c0d7dbe`。Cloudflare Pages 项目 `mathphysics-3d` 为 **Production / main**，部署详情 `success`、**221 Files uploaded**，部署 ID `1a01473a-8de0-4165-bbb6-c887a5b4c099`。直接上传元数据不证明源码提交，源码推送和线上资源字节分别核验。
正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-piecewise-force-work) 线上 Chromium 专项 **5 通过、0 失败、0 超时**；实际部署别名 [1a01473a.mathphysics-3d.pages.dev](https://1a01473a.mathphysics-3d.pages.dev/#/topic/senior-piecewise-force-work) **5 通过、0 失败、0 超时**；均单 worker、无重试、命令退出码 0。两个域名各 GET 下列三项资源：**六次 HTTP 200、curl 退出码 0**，分别与本地构建逐字节一致；SHA-256 如下：
| 资源 | SHA-256（本地与两域名一致） |
| --- | --- |
| `/index.html` | `a14a88467bc83d8c133093a7eeab7310526d71468e1b5c7aa8b42cb912035aed` |
| `/assets/index-BNsRk40m.js` | `c23b61edb1d601105457fd7b8de45815e5b28ae47013d10233256153c6b18244` |
| `/assets/PiecewiseForceWorkAnimation-KVthy97b.js` | `e599fd69081af0f8dead95a4063d81503483fc5a66b3f774c3f388a4d9d418cc` |
结构化索引新增后 **141/148**；仍缺 7 个历史主题 ID。

SVG 显示三段力—位移折线、已扫描的正负面积、扫描线、请求/实际位移、功、动能和停止状态。窄屏为桌面 Chromium 视口模拟；真实触控和读屏尚待验收。

## 已发布 Production 草稿批次：一维非负线性变力做功（2026-12-06）

新增高中物理专题 `senior-linear-force-work` 与独立动画 `linear-force-work-2d`。模型仅限恒质量、一维沿 +x 单向运动、`L>0`、`F₀,F₁≥0`、`vᵢ>0`；进度表示位移比例，不是时间。`F(s)=F₀+(F₁−F₀)s/L`，`W(s)=F₀s+(F₁−F₀)s²/(2L)`，`K(s)=Kᵢ+W(s)`、`Kᵢ=mvᵢ²/2`、`v(s)=√(2K(s)/m)`。单段图像下的功是梯形面积；不覆盖负功、反向运动、多段变力或一般函数。`vᵢ` 必须严格为正：若从静止且 `F₀=0`、力随位移线性增加，质点不能自行离开原点。全零力时 `W=0`、动能和速度保持初值。默认 `m=2 kg、vᵢ=1 m/s、F₀=2 N、F₁=6 N、L=4 m`，全程 `W=16 J、K=17 J、v≈4.12 m/s`，中点 `W=6 J`。来源：[OpenStax University Physics Volume 1 §7.1](https://openstax.org/books/university-physics-volume-1/pages/7-1-work)、[§7.3](https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem) 与 [College Physics 2e §7.2](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem)。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`。人工学科审核、中国教材映射、真机触控和真实读屏验收尚未完成；桌面 Chromium 窄屏视口与代码复核不等同这些验收。独立只读静态复核未发现可复现的 P0/P1/P2，但不代表人工学科审核。

最终严格 TypeScript 与 `VITE_BASE_PATH=/` 根路径构建成功；Vitest **281 个文件、1602/1602 通过、0 失败**；本地 Chromium 专项 **5/5 通过**，完整回归 **628/628 通过**，无失败、无超时、无重试。历史失败如实记录：初轮全量 Vitest **1598 通过、1 失败**，旧主题总数断言未更新，修正后通过；本地专项第一次误用了旧 4173 服务，清理后重新运行并通过；开发者专题专项测试期间出现 Vite KaTeX 字体 allow-list 警告。根路径构建中保留已知分块大小警告。

源码提交 `142ae3f7262a474b1713f387c34bffa324aaa708` 已推送并 fetch 核验与公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 相同；构建工作树完整 Git tree `bf1887f03a980d21a4bda7ccd3e5fc7d11d39a81` 与测试工作树树对象一致。Cloudflare Pages 项目 `mathphysics-3d` 新部署为 **Production / main**，部署详情 `success`、**220 Files uploaded**，部署 ID `f4989df8-7ec6-4c5e-b644-b713a713ef07`。正式域名为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，本次实际部署别名为 [f4989df8.mathphysics-3d.pages.dev](https://f4989df8.mathphysics-3d.pages.dev)。直接上传元数据不证明源码提交；本地提交/树对象与线上资源字节核验分别作为证据。

正式域名和实际部署别名的线上 Chromium 专项均为 **5/5 通过、0 失败、0 超时**（单 worker、无重试、命令退出码 0）。两个地址分别 GET `/index.html`、`/assets/index-DQcUu5kM.js` 和 `/assets/LinearForceWorkAnimation-BkyhR5ae.js`，六次响应全为 **HTTP 200**，各自与本地构建文件逐字节一致：

| 资源 | SHA-256（本地及线上相同） |
| --- | --- |
| `/index.html` | `fa62177d0aedb730ff00979a6189e6c4459d22442f9b1610e0af71e2a45df616` |
| `/assets/index-DQcUu5kM.js` | `d3a543a449d46c55ee075f8e5a424c0939ae45288694b21315653dc2d8b54992` |
| `/assets/LinearForceWorkAnimation-BkyhR5ae.js` | `3487a95e7782b0b7ff3d4d4be4ecfa5e1171759005930e59a681af8a66b3648a` |

动画覆盖与限制：独立 SVG 显示非负线性 `F–s` 图像、梯形有功区域、当前位移与功—能读数；位移进度代表沿正方向的位置比例。交互/回归覆盖默认值、中点几何、`F₀/F₁` 边界、全零力、递减力、参数端点、390px 桌面视口下横向滚动和方向键、播放/暂停、重置及练习。线上正式域名与部署别名分别专项 5/5；资源加载与逐字节比较见上表。390px 是浏览器视口模拟，尚未进行真实手机触控、读屏验收或人工无障碍评估；动画不表达时间、不含负功/反向运动、多段力或一般函数。

## 已发布 Production 草稿批次：功—能定理——净功改变动能（2026-12-06）

新增高中物理专题 `senior-work-energy-theorem` 与独立二维 SVG 动画 `work-energy-theorem-2d`。仅研究一维、恒质量、恒合力以及沿 +x 的非负位移：`K=mv²/2`、`W_net=F_net s=K−K_i`。负合力时实际位移截断在停止点 `s_stop=K_i/|F_net|`，不继续虚构负功或反向运动；初速为零且合力为负时，实际位移和功均为零。进度扫描的是请求位移而不是真实时间。默认 `m=2 kg、v_i=2 m/s、F_net=6 N、s=4 m`，得 `K_i=4 J、W_net=24 J、K=28 J、v≈5.29 m/s`。参考 [OpenStax College Physics 2e §7.2](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem)。

独立审查发现并修复停止点后虚计负功、负力箭头方向、负功柱样式/越界、轨道与图表碰撞、零位移标签叠字、进度误称时间、横向方向键重复响应和请求/实际位移 ARIA 值含混；最后复核未发现剩余 P1/P2。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真机触控和真实读屏验收均未完成。390px 为桌面 Chromium 视口模拟而非真机触控。

最终严格 TypeScript 与根路径 `VITE_BASE_PATH=/` Production 构建通过；Vitest **279 文件、1596/1596 通过、0 失败**；本地 Chromium 专项 **5/5**、完整回归 **623/623**，0 失败、0 超时、无重试（完整回归 3 workers）。历史失败如实保留：初轮目录总数断言失败后修复；完整浏览器回归曾 **615 通过、7 失败**，因共享 ARIA 名称影响旧专题，修复后全量通过。较早版本测试日志显示 Vitest **1595/1595**、Chromium **621/621**，但外层状态包装误退出 2，不称整个包装命令成功。构建有大于 500 kB 的分块警告。

源码构建提交 `b5014f2408772994816d551b612231abc381347a` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。测试构建工作树与该提交的运行时源码、测试及构建配置一致；两者归档历史不同。Cloudflare Pages `mathphysics-3d` 部署列表显示 **Production / main**，部署详情状态 **success**，**219 Files uploaded**，部署 ID `067b1408-438c-4ae0-bbde-5b02b48033f0`。直接上传元数据不证明构建源码提交；提交与生产文件哈希分别记录。

[正式域名](https://mathphysics-3d.pages.dev/#/topic/senior-work-energy-theorem)线上 Chromium 专项 **5 通过、0 失败、0 超时**；[实际部署别名](https://067b1408.mathphysics-3d.pages.dev/#/topic/senior-work-energy-theorem)线上专项 **5 通过、0 失败、0 超时**；均单 worker、无重试，最终直接复测命令退出码 0。先前线上两组测试日志也各显示 5/5，但外层状态包装取值错误并退出 2，不将该包装命令记为成功。

两域名各对以下三项资源 GET，共六次，**全部 HTTP 200，SHA-256 如下且与本地构建对应文件逐字节一致**：

| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `5636fa728be5f15b31ef3350d05dd1b51b072f0fc7eac21d79e1095cac1d9ec1` |
| `/assets/index-JKd70k52.js` | `988fdee4fd800a8852ac32a916ca28d026e9318a1b139991408ecb171eb96542` |
| `/assets/WorkEnergyTheoremAnimation-XSAvYbCm.js` | `20825754c5f2954ff3b758d66eaf2437ca04c59f3254e6dafde21501a9529704` |

本批结构化内容索引 **139/146**（高中物理 17 项），仍缺 7 个历史 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`；未将缺项误记为已覆盖。

动画覆盖：独立 SVG 显示轨道、合力方向、初始动能、净功及当前动能柱，负功柱与读数可辨；零力不绘制方向箭头。无障碍滑块名为“位移进度”，动态值分别说明请求位移、实际位移和停止状态；横向窗口由共享控制器处理方向键。自动化检查不代替真实读屏和触控验收。

## 已发布 Production 草稿批次：匀强磁场中直导线所受安培力（2026-12-06）

新增专题 `senior-magnetic-wire-force` 与二维动画 `magnetic-wire-force-2d`。模型限定恒定均匀磁场、恒定电流和磁场内的直导线段，只讲解导线段所受安培力，不模拟动力学、线圈或电磁感应。大小与矢量关系为 `|F|=IℓB sinθ`、`F⃗=Iℓ⃗×B⃗`；其中 `ℓ⃗` 沿约定电流方向，力垂直于导线和磁场。动画中的 `α` 是平面内磁场相对 `+x` 的几何角：正向时 `θ=α`，反向时 `θ=180°−α`。当 `I=0` 或 `B=0` 时方向与夹角未定义；导线平行或反平行于磁场时力为零，不绘制方向箭头。进度是三阶段静态讲解，不表示时间或运动。参考 [OpenStax College Physics 2e §22.7](https://openstax.org/books/college-physics-2e/pages/22-7-magnetic-force-on-a-current-carrying-conductor) 与 [OpenStax Physics §20.1](https://openstax.org/books/physics/pages/20-1-magnetic-fields-field-lines-and-force)。

参数、默认值、边界和显示语义均按源码核查；专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`。人工学科审核、中国教材映射、真机触控和真实读屏验收尚未完成。模型不外推至动力学、线圈或感应现象。

验收归档：源码提交 `410c6069b99a4beb444fe958a88c73aad4548c6f` 已推送至指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。构建源提交为 `5fc1ac4`；其后至 `410c606` 仅修改 `App.test.tsx` 与 E2E 测试，运行时代码未变化。最终严格 TypeScript、根路径 `VITE_BASE_PATH=/` Production 构建通过；Vitest **277 个文件、1585/1585 通过、0 失败**；本地专项 Chromium **4/4 通过、0 失败、0 超时**（单 worker、无重试）；完整 Chromium **618/618 通过、0 失败、0 超时**（3 workers、无重试）。

失败轮次如实保留：Vitest 曾为 **1584/1585**，1 项因旧首页文案失败；完整 Chromium 首轮 **111 通过、507 失败**，先因旧总数 **144** 断言，随后因生产目录并发重建产生加载错误和大量超时；第二轮 **609 通过、9 失败**，其中 4 项为旧目录断言、5 项因临时 Python 服务器不支持 SPA 深链；第三轮 **617 通过、1 失败**，为旧总数断言，修正后第四轮达到 **618/618**。首次专题 Playwright 因定位器歧义失败，已修复；`pnpm` 的 esbuild ignored-build 策略曾失败，后改用本地二进制。

Cloudflare Pages 部署详情已核实为 **Production**、`status success`、**219 Files uploaded**；部署列表列为 **Production / main**，部署 ID `6b734217-aa7f-49d8-ab05-d554bdf200ff`。生产别名 [6b734217.mathphysics-3d.pages.dev](https://6b734217.mathphysics-3d.pages.dev)，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。上传元数据不证明源码提交，故与源码构建提交分开记录；部署详情中的上传数量与状态仅记录部署证据，不替代源码提交证据。

两个域名线上 Chromium 专项均 **4/4 通过、0 失败、0 超时**（单 worker、无重试）。两域名各自对以下资源执行 GET，均为 HTTP 200，且响应与本地 `dist` 对应文件逐字节相同：

| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `0fe5316900ac9cf0e564402ad38bfcee75fbb1dc24d52abd0744d2b3f1b96bae` |
| `/assets/index-BVK1jt2A.js` | `81096cb750c4a7626648bc63969ed0b2689f7413f3627f070661f7acc94b9589` |
| `/assets/MagneticWireForceAnimation-D_xicLFr.js` | `8bb2bffeed0353c4dddce20dd8360037fa0e3058eb137ecff66cf150f3fe89f5` |

结构化索引当前有 **137 个唯一 ID**；插入本专题后为 **138/145**，仍保留 **7 个历史 ID 缺失**。核心资源测试见 `/tmp/magnetic-online-assets.log`；线上日志见 `/tmp/magnetic-online-official.log` 与 `/tmp/magnetic-online-alias.log`。

动画覆盖：二维 SVG 以三阶段静态讲解展示直导线段、均匀磁场方向、恒定电流方向、安培力方向与 `|F|=IℓB sinθ` 读数；`α` 用于磁场相对 `+x` 的平面内几何角，反向电流切换 `180°−α`。覆盖恒定均匀磁场、恒定电流、直导线段、正向/反向电流、平行/反平行零力、`I=0`/`B=0` 未定义方向、三阶段进度、暂停/重置、练习、TeX、SVG 可访问说明及窄屏桌面视口。进度是讲解阶段而非时间；桌面 Chromium 自动化不等同真机触控或真实读屏，也不代表动力学、线圈或感应覆盖。

## 已发布 Production 草稿批次：平行板间匀强电场电势（2026-12-06）
新增 `senior-uniform-electric-potential` 与动画 `uniform-electric-potential-2d`。模型限定理想平行板内匀强电场，位置进度只扫描板间位置、不模拟粒子动力学；取 A（下极板、y=0）为参考电势 `V_A=0`，`V(y)=−Eᵧy`、`ΔV_AB=−Eᵧd`、`ΔU=qV`、`W=−ΔU`、`Fᵧ=qEᵧ`。正负 `Eᵧ` 均正确反映上下极板电势标签；忽略边缘效应、重力、磁场、运动和碰板。来源：[OpenStax College Physics 2e §19.2](https://openstax.org/books/college-physics-2e/pages/19-2-electric-potential-in-a-uniform-electric-field) 与 [§19.1](https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference)。

演示范围 `d=0.020…0.200 m`、`Eᵧ=−2000…2000 N/C`、`q=−5…5 μC`；默认 `d=0.080 m、Eᵧ=500 N/C、q=2 μC`。在 `s=0.5` 时 `y=0.040 m`、`V=−20 V`、`ΔU=−40 μJ`、`W=+40 μJ`、`Fᵧ=+1 mN`。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真机触控和真实读屏验收未完成。

验收归档：严格 TypeScript、根路径 `VITE_BASE_PATH=/` 生产构建通过；Vitest **275 个文件、1571/1571 通过、0 失败**；本地专项 Chromium **4/4 通过**（1 worker、0 重试），完整 Chromium **614/614 通过**（3 workers、0 重试），无失败/超时。较早一次完整 E2E 因后续文案修改主动中止，不计为通过。已修复正负场上下极板电势标签、TeX、首页数量文案和旧 E2E 断言。构建预览 HTML HTTP 200 且与最终 `dist` 匹配。

源码提交 `9810c21521d5d7960e2586ddf2eb5dd190a8a174` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Production 部署 `c16796fd-ffcb-473a-a35f-86a51f8fb4ea`，详情 `success`、**218 文件**；直接上传元数据不证明源码提交。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名 [c16796fd.mathphysics-3d.pages.dev](https://c16796fd.mathphysics-3d.pages.dev) 各自专项 Chromium **4/4 通过**，0 失败、0 超时、1 worker、无重试。

两个域名下以下资源均 HTTP 200，且每份响应与本地 `dist` 逐字节相同：
| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `c5abc75c32bb397772eb1971aa5ff62eb590f2e52a09885392d653bc6eb98bf5` |
| `/assets/index-CneonKbV.js` | `c284da62d9a050fb76ce1f28f1e6e29a40e3a735aed875d05d98a62026897c51` |
| `/assets/UniformElectricPotentialAnimation-CbZRMiOE.js` | `3232818a1f93617f8ff65472e3f1358b4d7c818d9f47c9f55eba07b2157f0d6c` |

动画覆盖：二维 SVG 显示理想平行板、匀强场箭头、上下极板电势标签、位置扫描线和电势/电势能/功/电场力读数；进度是位置比例 `s`，不是时间或动力学轨迹。覆盖默认与正负场、参数边界、进度、播放/暂停/重置、练习、TeX、SVG 可访问说明及窄屏桌面视口；桌面 Chromium 自动化不等同真机触控或真实读屏。

## 已发布 Production 草稿批次：两端固定均匀弦的驻波正常模（2026-12-06）
新增 `senior-standing-wave-string` 与专属动画 `standing-wave-string-2d`，只讨论两端固定、均匀柔软弦、恒定正张力 T 与正线密度 μ、线性小斜率、无耗散无外驱动、单一正常模；n=1…6 仅是演示范围，不是物理模态上限。`v=√(T/μ)`、`λₙ=2L/n`、`fₙ=nv/(2L)`、`ωₙ=2πfₙ`、`y=2A sin(nπx/L)cos(ωₙt)`。A 是各相向行波振幅，腹点最大位移 2A；节点 x=jL/n（j=0…n），腹点位于相邻节点中点；相邻腹反相，半周期弦形反相。参考 [OpenStax §16.3](https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string) 的小斜率、恒张力和波速关系及 [§16.6](https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance) 的固定端节点和正常模；结合边界条件与波动方程推导表达式。排除受迫共振响应曲线、空气柱、非均匀弦和多模叠加。
参数 L=0.5…2 m、T=1…100 N、μ=0.005…0.05 kg/m、A=0…0.001 m、n=1…6；默认 1 m、40 N、0.01 kg/m、0.0005 m、n=2。参数范围内最大斜率 2Anπ/L 小于 0.08。进度对应一个模态周期，播放非实时；图形纵横不等比例（纵向每米 45000 图形单位），腹标记表示平衡线上的位置而非该时刻位移。A=0 时静止，节点、腹点位置只表示所选模式的数学位置。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控和真实读屏验收未完成，320/390px 是桌面视口模拟。
独立审查确认主要公式及模式关系，并发现首页标题错误：实际高中物理 14 项却显示十五项；审查者的初版完整 Vitest 为 **1562/1563 通过、1 失败**，不记为通过。后续修正将错误断言改成十五虽使测试通过但未修正事实；现已把标题与断言均改为十四。另经预审发现原振幅上限在短弦高模时斜率过大；已收紧范围并补全相位、节点、腹点及 UI 测试。修正纵向绘图比例表述及零振幅说明、避免不断更新读数触发屏幕阅读器频繁播报、修正共享滑块小数端点显示。开发中 pnpm 因 esbuild 构建脚本未获允许运行提前退出，已改用本地二进制；审查工作树的目标浏览器专项曾出现 Vite 对链接字体的 allow-list 警告，不代表真机验收。
当前运行时主题 **143**，高中物理 **14**；结构化索引计入本专题后 **136/143**，仍缺 7 个历史主题 ID。当前版本严格 TypeScript 通过；最终全量 Vitest **275 文件、1565/1565 通过、0 失败**。`VITE_BASE_PATH=/` 生产构建通过，保留 Zod 注释和大于 500 kB 分块警告；本地预览 HTTP 200 且 HTML 与构建逐字节一致。最终本地专项 Chromium **2/2 通过、0 失败、0 超时**（单 worker、无重试）；完整 Chromium **610/610 通过、0 失败、0 超时**（3 workers、无重试）。构建源码提交 `4c7872d6cdf76d9f691737aac0c6a0df4bce6203` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端 HEAD。Cloudflare Pages Production 部署 ID `c4f2c42b-cadc-41c4-9ce0-01c1ef6da5ee`，详情状态 **success**、**217 文件**；直接上传的部署元数据不证明源码提交，构建提交为本地单独记录。
线上专项 Chromium（单 worker、无重试）：[正式域名](https://mathphysics-3d.pages.dev) **2/2 通过、0 失败、0 超时**；[部署别名](https://c4f2c42b.mathphysics-3d.pages.dev) **2/2 通过、0 失败、0 超时**。两个域名以下三项各自 GET **HTTP 200**，六份响应均与本地 `dist` 对应文件逐字节一致：
| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `baf0d07c2bd17a5d553edc6e89154781752b74fff47df687de6d4e7ebd244268` |
| `/assets/index-BlqGEo6p.js` | `3086a6f27a74c70b87d24c83aab357c9e34cafd3a0e515623bfcb66cad1aac2b` |
| `/assets/StandingWaveStringAnimation-D07oqt7K.js` | `5a19e47f246fc8988f0a4db88a1521521c57591cfe877a7bc63574c18a2464f8` |
## 已发布 Production 草稿批次：一维水平弹簧—质点线性阻尼运动（2026-12-06）

新增 `senior-damped-harmonic-motion` 和独立动画 `damped-harmonic-motion-2d`，只讨论水平一维线性弹簧—质点，正质量 m、正劲度 k、非负线性阻尼系数 c、初始 x=A≥0 和 v=0，无外部驱动或共振。`m x¨+c x˙+kx=0`、`ω₀=√(k/m)`、`γ=c/(2m)`、`c₍crit₎=2√(mk)`；c=0 为无阻尼，0<c<c₍crit₎ 为欠阻尼，c=c₍crit₎ 为临界阻尼，c>c₍crit₎ 为过阻尼。在此初始条件下临界与过阻尼不往返地趋近平衡。解析响应以浮点计算，欠阻尼/过阻尼在近临界处使用稳定形式；极端参数若计算得到非有限数值则报错，并不声称所有极端有限输入都精确。参考 [OpenStax College Physics 2e §16.7](https://openstax.org/books/college-physics-2e/pages/16-7-damped-harmonic-motion) 核对阻尼分类与振幅衰减的定性描述；该网页未明确推导本专题线性阻尼解析方程，公式及分段解由数学计算推导。

演示范围 A=0…0.1 m、m=0.5…2 kg、k=10…80 N/m、c=0…26 N·s/m；默认 0.05 m、1 kg、40 N/m、0 N·s/m。进度 0…100% 对应固定 0…2.5 s 观察窗口，100% 暂停不意味着运动终止，播放非实时；A=0 时位移和速度始终为零。临界快捷按钮随 m、k 计算浮点临界值，标签中的数值为显示舍入值；图中速度和阻尼力箭头仅示方向，不用来跨参数比较力的大小。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控与读屏验收未完成；320/390px 测试是桌面视口模拟。

独立审查发现推导中将 `−c x˙` 误写成 `−cx`、阻尼率单位不清、近临界分类容差量纲不匹配及覆盖不足；已修正并补充临界边界、零振幅、微小值、解析连续性与能量回归。第二次复核发现固定阻尼分类选项随 m、k 变化误导、临界按钮可能超过滑块上限，以及力箭头头部颜色不匹配；已改为连续滑块、动态临界按钮并扩大范围、调整箭头和文案，另补充极强阻尼长时间稳定性以及实际播放/重播测试。独立审查工作区依赖缺失，审查者的编译与定向测试未进入有效运行，不记为通过；开发中一次指定不存在的 Playwright project 未进入测试，pnpm wrapper 因 esbuild 脚本检查未能构建，均改用现有依赖工具重跑。

当前运行时主题 **142**，高中物理 **13**；结构化索引计入本专题后 **135/142**，仍缺 7 个历史主题 ID。最终严格 TypeScript 通过，全量 Vitest **273 文件、1556/1556 通过、0 失败**；`VITE_BASE_PATH=/` 构建通过，保留 Zod 注释和大于 500 kB 分块警告，本地预览 HTTP 200 且 HTML 与构建逐字节一致。本地新增专项 Chromium **3/3 通过、0 失败、0 超时**（单 worker、无重试）；完整 Chromium 首轮 **607/608 通过、1 失败**，旧单摆测试的目录总数断言仍为 141，已同步为 142；该轮不计通过。修正后完整 Chromium **608/608 通过、0 失败、0 超时**（3 workers、无重试）；构建源码提交 `cd065b6cda01e9d4be82dc174872a57a54e427d7` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端 HEAD。Cloudflare Pages Production 部署 ID `371e111d-2708-490b-85ad-d1dbc23624d3`，详情状态 **success**、**216 文件**；直接上传的部署元数据不证明源码提交，构建提交为本地单独记录。
线上专项 Chromium（单 worker、无重试）：[正式域名](https://mathphysics-3d.pages.dev) **3/3 通过、0 失败、0 超时**；[部署别名](https://371e111d.mathphysics-3d.pages.dev) **3/3 通过、0 失败、0 超时**。两个域名以下三项各自 GET **HTTP 200**，六份响应均与本地 `dist` 对应文件逐字节一致：
| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `c9d05b6fc092ca734d75bc7639a3dd2682760b07961ed074d58102438cc84276` |
| `/assets/index-BEMxU_oE.js` | `d3d211e5156a3bdaf1d369a59fb9cbca364a987b62dda8f6650abb8686a5d5ee` |
| `/assets/DampedHarmonicMotionAnimation-DZ5EkzhO.js` | `221d8d868dd4bc5e92b8f335e551d3b5333f0fc8e651a4de38d08ed74cbaca8b` |

## 已发布 Production 草稿批次：水平弹簧简谐运动的能量转换（2026-12-06）

新增 `senior-simple-harmonic-energy` 和专属 `simple-harmonic-energy-2d`；仅限一维固定水平轻弹簧、正质量质点、无摩擦无阻尼无外驱动力、正劲度系数，从最大正位移由静止释放。`x=A cos(ωt)`、`v=−Aω sin(ωt)`、`ω=√(k/m)`，`U=kx²/2`、`K=mv²/2`、`E=U+K=kA²/2`。振幅为零时静止、能量为零，T 仅为模型特征周期。参考 [OpenStax University Physics Volume 1 §15.2](https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion)，教材图示还给出关键相位的速度方向与能量变化。

动画为二维示意，读取公式结果，非零能量条按当前总机械能归一化；显示一个周期，进度 100% 处暂停不代表运动结束。滑块 A=0…0.1 m、m=0.2…2 kg、k=10…80 N/m 仅是演示范围。独立代码审查确认公式自洽，指出主页旧范围文案、能量守恒浏览器断言不足及读屏信息不足；已修正。另修正零振幅能量条及状态、关键相位附近误报、来源 URL 和固定绝对阈值；补充组件与浏览器回归。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射和人工学科审核未完成，320/390px 为桌面视口模拟，不等于真机触控或读屏验收。

当前运行时主题 **141**，高中物理 **12**；结构化索引计入本专题后 **134/141**，仍缺 7 个历史主题 ID。修正后首轮全量 Vitest **1539/1540 通过，1 失败**：来源地址修正后旧测试断言未同步，现已修正，该轮不记为通过；修正后严格 TypeScript 通过，全量 Vitest **271 文件、1540/1540 通过、0 失败**；`VITE_BASE_PATH=/` 生产构建通过，保留 Zod 注释与大于 500 kB 分块警告；本地预览 HTTP 200，HTML 与构建逐字节一致。新增专项 Chromium **4/4 通过、0 失败、0 超时**（单 worker、无重试），完整 Chromium **605/605 通过、0 失败、0 超时**（3 workers、无重试）。构建源码提交 `60f4612fe7f3d6adddbe44fcf48a054bce5ca643` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端 HEAD。Cloudflare Pages Production 部署 ID `885f1821-f19f-45ef-8724-d2716bae8207`，详情状态 **success**、**215 文件**；直接上传的部署元数据不证明源码提交，构建提交为本地单独记录。

线上专项 Chromium（单 worker、无重试）：[正式域名](https://mathphysics-3d.pages.dev) **4/4 通过、0 失败、0 超时**；[部署别名](https://885f1821.mathphysics-3d.pages.dev) **4/4 通过、0 失败、0 超时**。两个域名以下三项各自 GET **HTTP 200**，六份响应均与本地 `dist` 对应文件逐字节一致：

| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `dea40e56362756d824c35eb4cd188283a9d0814b0b5a5034b050de7a578c13a3` |
| `/assets/index-vqSgNCgE.js` | `18b9f4bcdf8a37ea50a9f639af6ddeda97aa9df512ba51b78aeb20d5a8f9c11d` |
| `/assets/SimpleHarmonicEnergyAnimation-ZwTRdzZt.js` | `c106e7b6b92d41f31c81e748506fc8ea1c5b035a57d36fd7600421d8e901577b` |


## 已发布 Production 草稿批次：有限振幅单摆周期与小角度比较（2026-12-06）

新增 `senior-finite-amplitude-pendulum` 和专属 `finite-pendulum-2d`；单独讨论质点、轻且不可伸长线、固定支点、二维、无阻尼无驱动和恒定 g 的理想单摆，从最大正角静止释放，振幅限 0…60°。非线性方程 `θ¨+(g/L)sinθ=0`；准确周期 `T=4√(L/g)K(sin(θ₀/2))`，小角极限 `T₀=2π√(L/g)`；K 为第一类完全椭圆积分，以 AGM 计算。非零振幅准确周期大于 T₀；零振幅静止，无实际往返，T₀ 仅为周期极限。排除分离轨道、旋转、驱动、阻尼和三维运动。来源：[OpenStax University Physics Volume 1 §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums)、[NIST DLMF §19.2](https://dlmf.nist.gov/19.2)；后者只核对椭圆积分定义，周期式结合能量积分推导。

参数范围 L=0.5…2 m、g=1…20 m/s²、振幅 0…60°；默认 L=1 m、g=9.8 m/s²、振幅 30°，仅为演示范围。L=1 m、g=9.8 m/s²、60° 时 T≈2.154 s，T₀≈2.007 s，周期增幅约 7.32%。周期数值由准确公式以浮点近似计算；轨迹每次求状态时采用均匀步长 RK4 数值积分，步长可随进度改变，画面有数值误差；100% 端点利用周期性回到初态，播放是演示而非实时秒数。0%、25%、50%、75%、100% 可查看相位；达到终点暂停不表示物理运动结束。

独立审查指出原示例的 2.155 s、7.36% 和 1.0736 与模型不符，现修正为 2.154 s、7.32% 和 1.0732；亦修正步长表述，并补充关键相位方向、能量一致性与多个非关键相位对独立 200,000 步 RK4 参考值的误差回归。同步 67 处旧主题总数断言。开发者在另一预览服务 4173 上的专项初次审查运行误用了旧站点，未将该运行视为通过。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控及读屏验收尚未完成。

运行时主题总数 **140**，高中物理 **11**；结构化索引计入本专题后 **133/140**，仍缺 7 个历史主题 ID。严格 TypeScript 通过；最终全量 Vitest **270 文件、1533/1533 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建通过，保留 Zod 注释和大于 500 kB 分块警告；本地预览 HTTP 200，HTML 与 `dist` 逐字节一致。最终专项 Chromium **4/4 通过、0 失败、0 超时**（单 worker、无重试），完整 Chromium **601/601 通过、0 失败、0 超时**（3 workers、无重试）。320/390px 是桌面视口模拟，不代表真机触控或读屏验收。构建源码提交 `f18bd96d457c77b314dee0f159df2d26526f17ae` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核验远端 HEAD。Cloudflare Pages Production 部署 ID `74923dfb-06c2-4133-95d9-2773d12542f9`，详情状态 **success**，**214 文件**；直接上传的部署元数据不证明源码提交，构建提交为本地单独记录。

线上专项 Chromium（单 worker、无重试）：[正式域名](https://mathphysics-3d.pages.dev) **4/4 通过、0 失败、0 超时**；[部署别名](https://74923dfb.mathphysics-3d.pages.dev) **4/4 通过、0 失败、0 超时**。两域名以下各三项均各自 GET **HTTP 200**，SHA-256 如下，六份响应均与本地 `dist` 对应文件逐字节一致：

| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `b41198b3556b6b1d89356858e92a585e1b223cd503722835c5f089d3615dfad3` |
| `/assets/index-Dx20bTHt.js` | `939d67fbef19086ab456050a92a531f0a732adbaad7e97a8a5887be34d52e13d` |
| `/assets/FinitePendulumAnimation-BpfpKjtL.js` | `4b9c0a2548bab501486b52f91603f3639e304ca062467d6649e50b231ec916a8` |

## 已发布 Production 草稿批次：理想小角度单摆（2026-12-06）

新增 `senior-simple-pendulum` 和 `simple-pendulum-2d`，只演示轻且不可伸长的线、质点摆球、固定支点、二维平面、无阻尼和恒定重力加速度的理想单摆，从最大正角由静止释放。最大角 0…15°，以弧度代入三角函数；使用小角近似 `sinθ≈θ`，`θ¨+(g/L)θ=0`、`θ=θ₀cos(ωt)`、`ω=√(g/L)`、`T=2π√(L/g)`。非零振幅的近似周期不含质量或振幅；零振幅时静止，T 仅为模型特征周期。排除大角度精确周期修正、驱动、阻尼、圆锥摆、能量损耗与三维运动。

默认 L=1 m、g=9.8 m/s²、θ₀=10°，T≈2.007 s；演示参数范围 L=0.5…2 m、g=1…20 m/s²、θ₀=0…15°，只是演示范围。摆球位置按近似角度通过几何关系 `x=L sinθ`、`y=L cosθ` 显示，几何映射不等于精确动力学解。进度是一个周期的比例、t 是模型时间，播放不是实时秒数；界面到 100% 暂停不意味着物理运动结束。参考 [OpenStax University Physics Volume 1 §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums) 与 [College Physics 2e §16.4](https://openstax.org/books/college-physics-2e/pages/16-4-the-simple-pendulum)。保持 `reviewStatus: 'draft'`、`lastReviewed: null`，中国教材映射、人工学科审核、真机触控和读屏验收均未完成。

独立审查后修正播放暂停语义、变量和单位、演示练习范围、近似动力学与几何映射区别、非有限参数安全降级、零振幅与接近关键相位表述；纯模型不再以固定绝对阈值抹除极小有效数值。增加关键相位、周期缩放、角加速度、几何长度、模型时间、零振幅、非法数值、播放重启及窄屏键盘横移回归。开发中尝试 `pnpm build` 因 esbuild 构建脚本检查被拒绝而未成功；改用现有依赖执行构建，通过的最终结果如下：严格 TypeScript 通过，全量 Vitest **268 文件、1523/1523 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建成功，保留 Zod 注释及大于 500 kB 分块警告；本地预览 HTTP 200 且 HTML 与 `dist` 逐字节一致。专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试），完整 Chromium **597/597 通过、0 失败、0 超时**（3 worker、无重试）。320/390px 是桌面视口模拟，不等于真机触控或读屏验收。

本批运行时主题总数 **139**，高中物理 **10**；结构化索引计入本专题后 **132/139**，仍缺 7 个历史主题 ID。构建源码提交 `7e37f89f4af4542bc905f736b0455d6212fdc36c` 已推送到公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核验远端 HEAD。Cloudflare Pages Production 部署 ID `7be3798b-162c-4e27-b70e-d5df857e6e1e`，详情状态 **success**，**213 文件**；直接上传的部署元数据不证明源码提交，上述构建提交为本地单独记录。

线上专项 Chromium（单 worker、无重试）：[正式域名](https://mathphysics-3d.pages.dev) **5/5 通过、0 失败、0 超时**；[部署别名](https://7be3798b.mathphysics-3d.pages.dev) **5/5 通过、0 失败、0 超时**。两域名下列三项均各自 GET **HTTP 200**，SHA-256 如下，且六份响应均与对应本地 `dist` 文件逐字节一致：

| 文件 | SHA-256 |
| --- | --- |
| `/index.html` | `de3de4bef1b6503179cd1d4f0fbdc53776430740e8f7be966d723aaf1c6ef908` |
| `/assets/index-Bk1I3cuK.js` | `30ca4f9aeaaf48708504057ca04043ab53f8e16a50f3feed472086038ce981af` |
| `/assets/SimplePendulumAnimation-BL6h-lDa.js` | `2347a9ecc206907f10a89065f586b8ed6f0e20129253fe7d66fe8df6f7d77e68` |

## 已发布 Production 草稿批次：一维理想水平弹簧—质点简谐运动（2026-12-06）

新增 `senior-simple-harmonic-motion` 和 `simple-harmonic-motion-2d`，只讨论一维水平无摩擦、无外部驱动力的理想弹簧—质点模型；竖直重力与支持力平衡，正方向向右，取初始相位 φ=0、从最大正位移由静止释放。`x=A cos(ωt)`、`v=−Aω sin(ωt)`、`a=−ω²x`、`ω=√(k/m)`、`T=2π/ω`；加速度与位移反相、速度与位移相差四分之一周期。默认 A=0.05 m、m=1 kg、k=40 N/m，ω≈6.325 rad/s、T≈0.993 s。滑块展示范围 A=0.01…0.10 m、m=0.2…2 kg、k=10…80 N/m 仅为演示范围。只模拟一个周期窗口，不讨论阻尼、驱动、共振、单摆、波、碰撞、势能或三维；浮点计算对不可表示的非有限中间结果抛错，不保证所有极端参数都能计算。

二维示意图中青色速度、黄色加速度箭头随相位同步；零量不画箭头。进度是 t/T，读数 t 是模型时间，播放并非真实秒数，100% 不表示运动结束；关键相位附近标注“接近”，不将邻近状态说成精确到达。参考 [OpenStax Physics §5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion) 和 [University Physics Volume 1 §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion)。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控和读屏验收未完成。

独立审查指出相位误称“同相位”、窄屏图形不可聚焦、进度标签与计算可能不一致、旧计数及回归不足；已修正并增加关键相位方向、近似标签、参数、模型时间、非有限输入和键盘滚动测试。原模型绝对零阈值会抹掉极小但有效的数值，已改为相对容差并增加回归；受力说明与来源书名也已纠正。首次全量 Vitest **1508/1509 通过、1 失败**，失败为旧主题总数 137 断言，修正后高中物理数量断言亦同步为 9；首轮不记为通过。最终严格 TypeScript 通过，全量 Vitest **266 文件、1513/1513 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建通过，保留 Zod 注释与 >500 kB 分块警告。本地预览 HTTP 200，首页与 `dist/index.html` 逐字节一致，SHA-256 `7d0b8b1157721567904acc533574367f4dcd640ccf3ddb885702e2fe1082afb9`；专项 Chromium **3/3 通过、0 失败**（单 worker、无重试），完整 Chromium **592/592 通过、0 失败**（3 worker、无重试）。320/390px 是桌面视口模拟，不等同真机触控或读屏验收。

本批运行时主题总数 **138**，高中物理 **9**；结构化索引计入本专题后 **131/138**，仍缺 7 个历史主题 ID。源码构建提交 `ed25b05d9c2253b80dd98adb824888584ea327ea` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 212/212 文件，部署 `bdca3abe-4d72-47e6-b1fe-969fe3f5a247`，详情状态 `success`；直接上传元数据不证明构建提交，故单独记录。

正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://bdca3abe.mathphysics-3d.pages.dev 各执行专项 Chromium **3/3 通过、0 失败、0 超时**（单 worker、无重试）。两个域名各自 HTML、入口 JS `/assets/index-Cvz9B3W-.js`、动画 JS `/assets/SimpleHarmonicMotionAnimation-Dvda4UuN.js` 共六次 GET 均 HTTP 200 且各与本地构建逐字节一致：HTML SHA-256 `7d0b8b1157721567904acc533574367f4dcd640ccf3ddb885702e2fe1082afb9`，入口 JS SHA-256 `49ce669c9b736c84bd6921328f83506dd2a7cebae8e3fd75e96870297e451ab9`，动画 JS SHA-256 `c7a0675c281b70cb667ffe3462f94863542922cdd249971ab5508190fbff23ae`。

## 已发布 Production 草稿批次：等比数列通项与增长/衰减（2026-12-06）
新增 `senior-geometric-sequence` 和 `geometric-sequence-2d`，只演示正首项、正公比的等比数列：正整数项号 `n` 的通项 `aₙ=a₁rⁿ⁻¹`；`r>1` 时增长、`0<r<1` 时衰减、`r=1` 时恒定。默认 `a₁=3、r=2、n=6`，则 `a₆=96`；交互窗口限定 `a₁=1…8、r=0.5…3、n=1…8`，并非数列的一般定义域，也不表示数列在窗口末项结束。不覆盖负公比（可产生符号交替）、零公比、负首项、级数、无穷和、概率几何分布、复数或连续自变量。参考 [OpenStax · Geometric Sequences](https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences)，geometric sequence 在这里译为等比数列。
动画使用二维离散柱状图，随首项、公比、窗口项数及进度改变读数和高亮；公式推导每步乘以公比，进度表示讲解而非连续项号。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控和读屏验收未完成。
审查与测试：独立审查指出中文术语、正参数范围和边界/进度测试覆盖；已修正并增加回归，另修正动画窗口说明随实际项数改变。首次全量 Vitest **1502/1505 通过、3 失败**，原因为旧主题数量断言未同步，现已修正；首次不计通过。修正后严格 TypeScript 通过；全量 Vitest **264 文件、1505/1505 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建通过，保留 Zod 注释位置及大于 500 kB 分块警告。本地预览 HTTP 200，首页与 `dist/index.html` 逐字节一致，SHA-256 `512d35c0601ee47df5246d2df283e278994aeab4068aee94e75b5f0f99973ca4`；专项 Chromium **5/5 通过、0 失败**（单 worker、无重试）。完整 Chromium 首轮 **565/589 通过、24 失败**，均为高中数学数量旧断言 52 未更新为 53，24 处已同步；首轮不计通过。重跑时旧预览服务中途停止，结果 **286/589 通过、303 失败**（302 项连接被拒绝、1 项 locator.evaluate 测试超时），该轮不计通过；已重启预览并再次完整重跑。320/390px 为桌面视口模拟，不代表真机触控或读屏验收。重新启动预览后完整 Chromium 回归 **589/589 通过、0 失败**（3 worker、无重试）。源码构建提交 `71c1ad9ba0bbf2d2f2782f72ece259ca3e73d831` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 211/211 文件，部署 `ab45a31e-b47f-47a1-b83e-9be8590b7454`，详情状态 `success`；直接上传元数据不证明构建提交，故单独记录。
正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://ab45a31e.mathphysics-3d.pages.dev 各执行专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试）；两个域名各自 HTML、入口 JS `/assets/index-C-gIwoyD.js`、动画 JS `/assets/GeometricSequenceAnimation-CO-t_2D5.js` 共六次 GET 均为 HTTP 200，且分别与本地构建逐字节一致：HTML SHA-256 `512d35c0601ee47df5246d2df283e278994aeab4068aee94e75b5f0f99973ca4`，入口 JS SHA-256 `5b9ed17a3ca4ad6a166e5bfb8414993c6f5254611220f3f7378016745f59ce01`，动画 JS SHA-256 `8e6dd234382109c801f160366936267e766f5ab7677be071c448d50666c24da2`。
本批运行时主题总数 **137**，高中数学 **53**；结构化索引计入本专题后 **130/137**，仍缺 7 个历史主题 ID。
## 已发布 Production 草稿批次：正四棱锥平行底面截面的边长与面积（2026-12-06）

新增 `senior-square-pyramid-parallel-section` 与 `square-pyramid-parallel-section-3d`。只讨论底面为正方形、顶点在底面中心正上方的正四棱锥：`a>0、h>0、0≤z≤h`，高度 `z` 从底面垂直向上量；由相似比得截面边长 `s=a(1−z/h)` 和面积 `A=a²(1−z/h)²`。`z=0` 为底面，`0≤z<h` 为正方形截面，`z=h` 退化为顶点；不讨论斜截面、棱台、积分或体积。默认 `a=6 cm、h=4 cm`，在 `z=1 cm` 时 `s=4.5 cm、A=20.25 cm²`。演示滑块各为 `1…10 cm`，不是公式定义域。

动画以二维斜投影展示锥体和随 `z/h` 同比缩小的截面；进度表示位置与讲解，不表示真实切割或运动。数值函数对正负无穷高度分别钳制到对应端点、NaN 回到底面，超出可表示面积时抛错。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，未完成中国教材映射、人工学科审核、真机触控或读屏验收。参考 [MathWorld · Pyramid](https://mathworld.wolfram.com/Pyramid.html)、[MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html) 和 [OpenStax · Determining Volumes by Slicing](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing) 的相似截面和定义；本专题不展开积分。

审查与测试：开发方定向测试 41/41 通过；独立审查发现进度标签语义与无穷高度钳制缺陷，均已修复并增加回归。全量 Vitest 首轮 **1495/1497 通过、2 失败**，原因是应用流程两处数量断言仍为 135，现已改为 136；首轮不计通过。修正后严格 TypeScript 通过；全量 Vitest **262 文件、1499/1499 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建成功，保留 Zod 注释和大于 500 kB 分块警告。4195 本地预览首页 HTTP 200 且与 `dist/index.html` 逐字节一致，SHA-256 `2a3f5207d4404d7b87a4e3c6cdcb02fe44a8873d98de4d64b4bc69ccfa7dc2b1`。本地专项 Chromium **5/5 通过、0 失败**（单 worker、无重试）；完整 Chromium **584/584 通过、0 失败**（3 worker、无重试）。320px/390px 是桌面视口模拟，不代表真机触控或读屏验收。源码构建提交 `6fb7ef10981e62cb4644a15aeec822c9ddddaefb` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 210/210 文件，部署 `ef9d383d-e6bc-4b50-8120-a5e1a04c9b28`，详情状态 `success`；直接上传的部署元数据不证明构建提交，构建提交另行记录。
正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://ef9d383d.mathphysics-3d.pages.dev 各执行专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试）；两域名各自 HTML、入口 JS `/assets/index-kKKvgyAH.js` 和专题动画 JS `/assets/SquarePyramidParallelSectionAnimation-BOQJcAMz.js` 共六次 GET 均 HTTP 200，分别与本地构建逐字节一致：HTML SHA-256 `2a3f5207d4404d7b87a4e3c6cdcb02fe44a8873d98de4d64b4bc69ccfa7dc2b1`，入口 JS SHA-256 `bfc1c9f48991082c9a81939af23acecdad72c2732891269f494d0056383fa4ca`，动画 JS SHA-256 `cf40d207aa9b07932917a7eaf2e769f1ab90561e6a1accfc835fe95ca80eb150`。

本批运行时主题总数 **136**，高中数学 **52**；结构化索引计入本专题后 **129/136**，仍缺 7 个历史主题 ID。既有浏览器和聚合数量断言已更新。

## 已发布 Production 草稿批次：正四棱锥的内切球（2026-12-06）
新增 `senior-square-pyramid-insphere` 与 `senior-square-pyramid-insphere-2d`，仅讨论正方形底边 `a>0`、顶点在底面中心正上方且高 `h>0` 的正四棱锥。侧面斜高 `ℓ=√(h²+(a/2)²)`，球心在对称轴、距底面高度为半径 `r=ah/(a+2ℓ)`，与底面及四侧面相切。默认 `a=6 cm、h=4 cm` 时 `ℓ=5 cm、r=1.5 cm`。演示参数 `a=2…10 cm、h=1…10 cm` 仅是控件范围。由球心到侧面距离 `a(h−r)/(2ℓ)=r` 推导公式。
二维真实比例轴截面通过顶点及一对底边中点，底边截距 `±a/2`；与外接球的对角线截面 `±a/√2` 不同。内切圆与底边和两腰相切且不经过顶点；进度 15%、30%、45%、60%、80% 逐步显隐截距、截面、斜高、内切圆和切点法线，表示讲解而非真实运动或体积变化。数值模型以比例计算并限制不可表示结果，不声称所有极端有限正输入均可准确返回。
参考 [MathWorld · Slant Height](https://mathworld.wolfram.com/SlantHeight.html)、[Wolfram · Insphere](https://reference.wolfram.com/language/ref/Insphere.html) 的定义；上述内切半径公式为等距推导，不声称来源直接给出。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控及读屏验收均未完成。
测试和审查：pnpm 的 esbuild ignored-builds 策略阻止直接运行，使用本地依赖执行；开发中独立定向审查发现默认半径分支错误，3 项测试失败，随后已修正并重跑；检查发现零长度半径线、讲解进度标签以及极大尺度中间溢出，也已修复并增加几何与边界回归。最终严格 TypeScript 检查通过；全量 Vitest **259 文件、1489/1489 通过、0 失败**；`VITE_BASE_PATH=/` 根路径 Production 构建通过，保留 Zod 注释及超过 500 kB 分块警告。4195 本地预览首页 HTTP 200，SHA-256 `b45c53f4541c971ff7ddab6b5c9133c42f011c3626bf17f81f2ab7b2d8b83b85`，与构建首页逐字节一致。本地专项 Chromium 首轮 **4/5 通过、1 失败**，原因是测试将 a=2、h=4 的半径误期望为 0.83，正确约为 0.78，已修正断言；同期完整测试因该已知错误被主动中断（退出码 130），不计通过。修正后专项 Chromium **5/5 通过、0 失败**（单 worker、无重试），完整 Chromium **579/579 通过、0 失败**（3 worker、无重试）。320px/390px 为桌面视口模拟，不代表真机触控或读屏验收。源码构建提交 `71a9f1a0fb3efe4f93c4f5249f79a951335943bc` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 209/209 文件，部署 `f7a96ad0-2401-4a58-96c4-0a56a7e2a92c`，详情状态 `success`；直接上传的部署元数据不证明构建提交，构建提交另行记录。

正式域名 https://mathphysics-3d.pages.dev 与实际部署别名 https://f7a96ad0.mathphysics-3d.pages.dev 各执行专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试）；两个域名各自的 HTML、入口 JS `/assets/index-auRe3lpE.js` 和专题动画 JS `/assets/SeniorSquarePyramidInsphereAnimation-BO8SqItK.js` 共六次 GET 均为 HTTP 200，分别与本地构建逐字节一致：HTML SHA-256 `b45c53f4541c971ff7ddab6b5c9133c42f011c3626bf17f81f2ab7b2d8b83b85`，入口 JS SHA-256 `b0f9957359c65fe215679f81f5ef23eb3a3d971867373d3ee46979e03606338d`，动画 JS SHA-256 `6aff34954a3cdf5e33ac12d2b977145e743de8ca10f37d36f335fc7c9f6c76de`。
本批运行时主题总数 **135**，高中数学 **51**；结构化索引计入本专题后 **128/135**，仍缺 7 个历史主题 ID。旧浏览器首页总数断言已同步。
## 已发布 Production 草稿批次：正四棱锥的外接球（2026-12-06）

新增 `senior-square-pyramid-circumsphere` 和 `senior-square-pyramid-circumsphere-2d`，仅讨论正四棱锥：正方形底边 `a>0`，锥顶在底面中心正上方，高 `h>0`；外接球过锥顶与底面四角，不涉及内切球。取底面中心为零高度，由顶点和底面角到球心等距得到球心高度 `z=(h²−a²/2)/(2h)`、半径 `R=(a²+2h²)/(4h)`。默认 `a=6 cm、h=4 cm` 得 `z=−0.25 cm`（底面下方）、`R=4.25 cm`；`h=a/√2` 时球心在底面，低于或高于该临界值可分别在下方或上方。演示滑块 `a=2…10 cm、h=1…10 cm` 不是公式定义域。

动画是真实比例的二维对角轴截面，平面通过锥顶和底面对角线，截距为 `±a/√2`，不把边中点或斜高误用为该截面。进度按 20%、40%、60%、80% 逐步显示对角线、锥体截面、外接圆、等距半径，不表示物理运动或体积变化；画面不是透视图。数值计算采用缩放方式避免可表示结果在中间平方溢出；球心临界分类使用与尺寸相称的浮点容差。

参考 [MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html)、[Mathwords · Square Pyramid](https://www.mathwords.com/s/square_pyramid.htm) 的正四棱锥定义，外接球公式由等距代数推导，并不声称来源直接给出。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控与读屏验收未完成。

测试和审查记录：初次 `pnpm` 命令被 esbuild ignored-builds 策略阻止，专题初测修复临界浮点分类、ARIA 文案和聚合旧断言；随后自行复核修复临界位置展示、进度仅改读数而未分阶段的问题及 KaTeX 多余反斜杠；独立审查发现极大有限输入的中间运算溢出，也已修复并添加回归。一次测试因 Vitest 不支持 `basic` reporter 而未启动，不计通过。最终严格 TypeScript 检查通过；全量 Vitest **256 文件、1482/1482 通过、0 失败**；`VITE_BASE_PATH=/` 根路径 Production 构建通过，保留 Zod 注释和超过 500 kB 分块警告。4195 本地预览首页 HTTP 200，SHA-256 `f4eefd7370845a26b6ce75372edbff45b174b32f5019d3225a5f54d91dad37e7`，与 `dist/index.html` 逐字节一致。本地专项 Chromium 首轮 **4/5 通过、1 失败**，失败因 Playwright 将零高度水平 SVG 线按包围盒判为不可见，虽其 `visibility` 已为 `visible`；已改用属性断言。最终本地专项 Chromium **5/5 通过、0 失败**，单 worker、无重试；完整 Production 预览 Chromium **574/574 通过、0 失败**，3 worker、无重试。320px/390px 为桌面视口模拟，不等同真机触控或读屏验收。源码推送、Production 部署及线上核验结果见下。

本批运行时主题总数 **134**，高中数学 **50**；结构化索引计入本专题后 **127/134**，仍缺 7 个历史主题 ID。首页总数和高中数学数量的旧浏览器断言已分别同步 79 和 22 处。

源码构建提交 `80bd322645b04c77fcaae0920771f8c737140d9c` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **208/208** 个文件至 **Production**；部署详情为 `success`，部署 ID `4566f0fa-a6c6-4a96-83a8-d841feb10934`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。
[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败、0 超时**；[实际部署别名](https://4566f0fa.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败、0 超时**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件相同且逐字节一致：
| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `f4eefd7370845a26b6ce75372edbff45b174b32f5019d3225a5f54d91dad37e7` |
| `assets/index-CgYbh5q-.js` | `34e6590326580d0b761525d6f91573537242844069968a04752caa7980dc86bf` |
| `assets/SeniorSquarePyramidCircumsphereAnimation-Ccn3yToE.js` | `e127be2a356cfb8105d69e6d10e2a8ba22977e3a000bf9a345bc89ec7cce085e` |

## 已发布 Production 草稿动画覆盖：正四棱锥的体积、侧面积与总表面积（2026-12-06）

对应专题 ID：`senior-square-pyramid-volume-surface-area`；新增懒加载 `SquarePyramidVolumeSurfaceAreaAnimation`，动画注册项为 `square-pyramid-volume-surface-area-3d`。二维 SVG 斜投影显示正方形底面、顶点、垂直高 `h`、侧面斜高 `ℓ`、侧面积和总表面积；默认 `a=6 cm、h=4 cm` 显示 `ℓ=5 cm`、`V=48 cm³`、`S侧=60 cm²`、`S全=96 cm²`。隐藏棱使用虚线，斜高与实线/虚线含义已修正。

进度 `p∈[0,1]` 表示从顶点沿四条侧棱截取的相似小棱锥线性比例，当前体积为 `p³V`；`p=0` 不渲染子形体，`p=1` 与完整棱锥重合。图形为二维投影示意，不用于真实三维测量、折叠或物理运动；投影位置、像素长度和颜色/透明度不用于真实测量。控件 `a=1…10 cm、h=1…10 cm` 仅为演示范围。

交互覆盖参数联动、进度 0/50/100%、播放/暂停/重置、练习、SVG 可访问说明、320/390px 桌面 CSS 窄屏视口和舞台键盘横移。独立审查发现并修复隐藏棱错误、斜高虚实线和数值范围问题，并完成单测回归。全量 Vitest **253 个文件、1470 项通过**；严格 TypeScript 通过。初次 `pnpm` 被 esbuild ignored-builds 策略阻止；初测单测 **43/46 通过、3 失败**，已修复。浏览器初版 **2/5 通过、3 失败**，原因是首页选择器不存在、面积误期望 `300` 而实际为 `323.61`、以及 `p³` 位置断言错误，均已修正；源码推送、Production 部署和线上核验结果见下。主题保持 `draft`、`lastReviewed=null`；自动化不等同真机触控、读屏或人工学科审核。

当前运行时主题总数 **133**，高中数学 **49**；结构化索引 **126/133**。源码推送、Production 部署和线上核验结果见下。


最终本地验证：修正后 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本地预览首页与 `dist/index.html` 的 SHA-256 一致且逐字节相同。专项 Chromium **5/5 通过、0 失败**，无重试；独立全量 Chromium **569/569 通过、0 失败**，3 worker、无重试。首次整合测试脚本在专项通过后退出码处理错误而终止，全量回归随后单独运行，未将该脚本错误记为通过。320/390px 是桌面视口模拟，不等于真机触控或读屏验收。构建保留 Zod 注释及大于 500 kB 分块警告。

正四棱锥源码构建提交 `69cabb12cc20793e00d8e7709d4a819f852d827f` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **207/207** 个文件至 **Production**；部署详情为 `success`，部署 ID `65e2472e-3c9f-4e40-980f-9148698a69b8`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://65e2472e.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `3b74443b16961fd12e3cf6c2b720b74cbff6c8dda4ea87fbb7a1c62dfd7f7f12` |
| `assets/index-BGBnikNH.js` | `c896c0f21a97b46b5f02b6d7e4ea7b2b9acc6dceb0fbe3d6d94f9995382b17f3` |
| `assets/SquarePyramidVolumeSurfaceAreaAnimation-BlkZiCgk.js` | `b4cde397d40db3a8e10c5dc081b7dfb8eaf0897905d38ab28751ffaa07b2cde0` |

## 已发布 Production 草稿动画覆盖：实心球体积与半径三次方关系

对应专题 ID：`senior-sphere-volume`；新增懒加载 `SphereVolumeAnimation`，使用二维 SVG 示意三维实心球。舞台显示球面边界、直径 `d=2r`、半径 `r`、总体积 `V=4πr³/3=πd³/6`，以及同心相似球；默认 `r=3 cm` 时示例显示 `36π cm³≈113.10 cm³`，舞台读数显示 `113.10 cm³`。进度 `p∈[0,1]` 改变同心相似球的半径 `rp`，当前体积为 `V·p³`，不表示高度线性填充、真实折叠/测量或物理运动，也不以颜色透明度冒充体积；`p=0` 时当前球不渲染，`p=1` 时与外轮廓重合。动画说明明确仅讨论实心球，不涉及半球、球冠、球壳、椭球或球面面积。

交互覆盖半径演示范围 `1…6 cm`、进度 0/50/100%、键盘操作、二维示意说明、读数与两道练习。专项 Chromium 初轮 **2/4**；失败是测试错误断言 `36π` 在读数显示区且零进度球仍可见，修正断言后复测 **4/4**。全量 Vitest **241 文件/1405 项通过**，严格 TypeScript 与 `VITE_BASE_PATH=/` Production 构建通过；保留 Zod 注释与 >500KB chunk 警告。本地根路径 Production 预览全量 Chromium **550/550 通过**；线上部署与资源校验结果见下。主题保持 `draft`、`lastReviewed=null`；自动化不等同真机触控、读屏或人工学科审核。


源码构建对应本地提交 `a06084da468ceb1966be9ec8fd9ce9235fc5617d`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **203** 个文件；部署 ID `a1cf525a-ee22-47dd-b01c-ec501b32d480`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a1cf525a.mathphysics-3d.pages.dev](https://a1cf525a.mathphysics-3d.pages.dev)；项目总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。
正式域名线上专题 Chromium **4/4 通过、0 失败**；部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `53bd74ab1c8ca5cf94783a6501dab182e0866d7eb2cb2cd5880f4164389fc744` |
| `assets/index-DJRD_swX.js` | `b15e85923e91ce4a4221f4605d4e3a66d813c34f8cf654a29c7824a7fd86a742` |
| `assets/SphereVolumeAnimation-TdGAjobB.js` | `c483f5ea41fb68d354195ea07490065bfe032a99578f957c8cc9de379b4f6a06` |

## 已发布 Production 草稿动画覆盖：直圆锥侧面积与表面积

对应专题 ID：`senior-right-cone-surface-area`。新增懒加载 `RightConeSurfaceAreaAnimation`，SVG 同时展示直圆锥轴截面、半径 `l` 的扇形展开和底圆；文字明确这是**静态等尺度示意**，不是物理折叠动画。进度 `p∈[0,1]` 只按比例推进扇形圆心角、外弧长 `2πr` 与当前侧面积 `pS侧`，不表示时间或真实运动。默认 `r=3、h=4` 显示 `l=5`、`S侧=15π`、`S底=9π`、`S全=24π`、角 `216°`；外弧、标签与可访问说明同步更新。

交互覆盖参数变化、进度 0/50/100%、播放/暂停/重置、练习、SVG accessible name/说明、窄屏舞台与键盘访问。专项 Chromium 初轮 **3/4**，唯一失败为 SVG 底圆与标签边界重叠 **0.08 单位**；标签 y 从 **425 调整为 432** 后复测 **4/4**。最终严格 TypeScript、`VITE_BASE_PATH=/` 根路径 Production 构建通过；全量 Vitest **238 文件/1399 项全通过**；全量本地根路径 Production 预览 **546/546**。保留 Zod 注释警告与 >500KB chunks 警告；主题保持 `draft`、`lastReviewed=null`，人工学科审核、中国教材年级映射、真机触控和读屏验收未完成。

源码构建对应本地提交 `cd70f0362e5f7826abf0c595da50da31e08c05b0`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **202** 个文件；部署 ID `a63814cd-73ec-42a3-bca2-7fa1fb210cbb`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a63814cd.mathphysics-3d.pages.dev](https://a63814cd.mathphysics-3d.pages.dev)；Cloudflare 总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。

正式域名线上专题 Chromium **4/4 通过、0 失败**，部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `5484c91cbeb8d20f87c143b721c4981667c0045b81999cb87abfa36bc71c0a12` |
| `assets/index-DIjJwTVK.js` | `b299520831ae9ee19e77703b265feb319e08f06ce81a459493a3564253ace3dd` |
| `assets/RightConeSurfaceAreaAnimation-CTG7Gizi.js` | `1eff389d14910d928a6a6d531bea3e3aa72383b5bc6baad8aa5da8e323781622` |
## 已发布 Production 草稿专题：直圆锥体积与相似比例
新增 `senior-right-cone-volume`，仅讨论半径 `r>0`、垂直高 `h>0` 的直圆锥；底面积 `B=πr²`，体积 `V=Bh/3=πr²h/3`，为同底同高直圆柱体积的三分之一。专属 SVG 展示从顶点起的相似小圆锥：进度 `p∈[0,1]` 对应高度 `hp`、半径 `rp`，当前体积 `V(p)=Vp³`，而非 `Vp`；半径 1–6 cm、高 2–10 cm 只为演示范围。不纳入斜圆锥、表面积或圆台。
参考 [OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 的圆锥与同底同高圆柱体积关系，p³ 为项目基于相似比推导；教育部通知仅作课程背景。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；教材映射、人工学科审核、真机触控和读屏验收均未完成。
首轮全量 Vitest **1373/1378 通过、5 失败**：两项首页旧总数、一项注册表总数及两项高中数学 ID/答案列表旧断言；已同步目录、来源和统计断言，浏览器中的总数和高中数学计数断言分别同步 79 和 22 处。最终严格 TypeScript 通过，全量 Vitest **235 文件、1383/1383、0 失败**；根路径构建通过，保留 Zod 注释位置提示及 >500 kB 分块警告；圆锥专题生产预览 Chromium **4/4、0 失败**。注册表 **127 个唯一 ID**、高中数学 43 条；结构化索引覆盖 **120/127**，保留 7 个历史缺项。完整根路径 Production 预览 Chromium **542/542、0 失败**；另在 390px 下单独验证动画区域可聚焦并用方向键横向滚动。Cloudflare Pages `mathphysics-3d` 直接上传 **201/201** 文件，部署详情为 **Production / success**，刷新后项目概览为 Production / main；部署 ID `0f5a1068-7b4c-4d61-828f-74b8359504d8`。本地构建源提交 `01ba855cedbf1046b910329e093f526dbedc7cb4`；直接上传部署元数据未标识此提交，故单独记录，不以元数据推断。正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://0f5a1068.mathphysics-3d.pages.dev 的线上 Chromium 专项分别为 **4/4 通过、0 失败**。两端以下资源的 GET 均为 HTTP **200**，各自 SHA-256 及逐字节比较均与本地 `dist` 匹配：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `4cf4368c0f87ca0f6457124747370fa8012ab270160f3fdfdf26f26822b48244` |
| `assets/index-DvFwARu8.js` | `45b81ef4997cf988ae2561938f09ea6b25152985ee257389e60084e59d195ec6` |
| `assets/RightConeVolumeAnimation-BLzZtwpS.js` | `fe320bddad9841ccecce4d8d4a91f5942cc1927c3a21816176fef84186547` |

## 已发布 Production 草稿专题：直圆柱侧面积与表面积
新增 `senior-right-cylinder-surface-area`，仅讨论底面为圆、轴线垂直底面的直圆柱，`r>0`、`h>0`。沿母线展开侧面为长方形，其宽 `2πr`、高 `h`，故侧面积 `S侧=2πrh`；总表面积包含两个圆底面：`S全=2πrh+2πr²`。仅讨论数学表面，不涉及材料厚度、内外壁、开放容器、斜柱或圆锥。专属 SVG 用同一比例显示侧面长方形与分离的两个圆底面；进度 `p∈[0,1]` 表示侧面展开宽度比例、已展开侧面积 `pS侧`，及两个底面的显示强度，透明度不代表已显示表面积；`r=1…5 cm`、`h=2…10 cm` 仅为演示范围，不限制数学定义域。
参考 [OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area) 和 [OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 的直圆柱侧面展开和表面积；教育部通知仅作课程背景。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；学科审核、中国教材及年级映射、真机触控与读屏验收均未完成。
本批首轮全量 Vitest **1348/1350 通过、2 失败**，均为首页搜索和学习进度的旧总数断言，修正后通过；核对并同步了浏览器中的 79 处总数及 22 处高中数学计数断言。期间发现原动画的底圆比例与进度读数可能误导，已统一几何比例、明确显示强度与面积的区别，增加四组参数极值和进度边界测试。另修复练习答案含 π 或单位时移动键盘不提供文本输入的问题；在此修改前主动中断一次旧构建的完整浏览器回归，实际 **50 通过、4 中断、484 未运行**，不计作通过。
最终严格 TypeScript 通过；全量 Vitest **232 文件、1368/1368、0 失败**；根路径 Production 构建通过，保留 Zod 注释位置提示及 >500 kB 分块警告；新专题 Chromium **4/4、0 失败**，完整根路径 Production 预览 Chromium **538/538、0 失败**。注册表 **126 个唯一 ID**，高中数学 **42 条**；结构化覆盖 **119/126**，保留 7 个历史缺项。Cloudflare Pages 项目 `mathphysics-3d` 直接上传至 Production，管理界面显示 `main`、状态 `success`、200 个文件；部署 ID `aa8724ab-f7d2-49dd-bd7f-043c4364979e`，正式域名 https://mathphysics-3d.pages.dev ，部署别名 https://aa8724ab.mathphysics-3d.pages.dev 。本地构建源提交为 `5c5614fd7e401b5e91e4e6cef2b0d46046bbc35c`，直接上传的部署元数据不用于推断源提交。正式域名专项 Chromium **4/4 通过、0 失败**；部署别名专项 Chromium **4/4 通过、0 失败**。两端各三项资源 GET 均 HTTP 200，SHA-256 及逐字节比较均与本地构建匹配：`index.html` `f89a0db25a2e6150e5d29e062964a721ecdaccdc4a8917abdcc207a101d2ca03`；`assets/index-CCk1ls0r.js` `9b2af80baea9578aad2277d7e72813351b4cc7220840ff288d5a4c06f623dcd2`；`assets/RightCylinderSurfaceAreaAnimation-BXdxMPOP.js` `5eb382fba2da6659dc99f27f4a28fe1a72eb47c182e8fe009bbc2698c68bb2aa`。
## 已发布 Production 草稿专题：直圆柱体积：底面积与高
新增 `senior-right-cylinder-volume`，仅讨论底面为圆、轴线垂直底面的直圆柱，半径 `r>0`、高 `h>0`；底面积 `B=πr²`，总体积 `V=Bh=πr²h`。不纳入斜柱、表面积或其他体积公式。专属 SVG 随半径和高调整形状，进度 `p∈[0,1]` 仅代表填充高度比例，当前填充体积 `V(p)=Bhp` 与总体积明确区分；滑块 `r=1…5 cm`、`h=2…10 cm` 只用于演示，不是数学定义域。
参考 [OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area) 的直圆柱底面积乘高，及 [OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing) 的截面叠加解释；圆面积代入、算例及填充模型由项目推导。教育部通知仅作课程背景。保留 `reviewStatus: 'draft'`、`lastReviewed: null`；学科审核、教材年级映射、真机触控与读屏验收均未完成。
初始专项 Vitest **9/9**、浏览器 **2/2** 通过；首轮全量 Vitest **1333/1339 通过、6 失败**：两项首页搜索/进度旧总数、两项主题 ID/总数、两项高中主题列表/答案断言；关联 ID 有一处无效。修复引用、教育部背景、目录、计数与答案断言，动画改为按半径和高共同缩放，统一进度符号 `V(p)`，并补充参数极值、几何与键盘测试。修复后严格 TypeScript 通过、全量 Vitest **229 文件、1341/1341、0 失败**；局部关联专项 **69/69**、本专题 Chromium **2/2** 通过。此前尝试 pnpm 命令被本机构建脚本安全策略阻止，后以本地依赖及 npm 运行，不将阻止当成测试通过。
注册表 **125 个唯一 ID**、高中数学 **41 条**；结构化内容覆盖 **118/125**，仍缺 7 个历史 ID。根路径 Production 构建通过；保留 Zod 注释位置提示与 >500 kB 分块警告。完整根路径 Production 预览 Chromium **534/534 通过、0 失败**。
源码构建提交 `66e5804229306c44e6265e7b8b99b7aa9a7a3ae6` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages `mathphysics-3d` 直接上传 **199/199** 文件，详情状态 **Production / success**，项目概览显示 Production / main，部署 ID `6c11ca36-1e36-4afd-80b7-849bf8a80a78`。直接上传部署元数据未标识源码提交，以上是单独记录的本地构建提交。
正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-right-cylinder-volume)；实际部署别名：[6c11ca36.mathphysics-3d.pages.dev](https://6c11ca36.mathphysics-3d.pages.dev/#/topic/senior-right-cylinder-volume)。正式域名线上 Chromium 专项 **2/2 通过、0 失败**；部署别名 **2/2 通过、0 失败**。两端下列三项资源 GET 均为 HTTP **200**，各自 SHA-256 与本地构建逐字节匹配：
| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `a48985565566f703a72af56c8532140c847cbbfa8c0216c68e3b20f927f79745` |
| `assets/index-qMmiIyOp.js` | `9d5198ee8a79688f00bcae12144a55f7a5aaafadee8d4cc9ce07e0f9fdbc8350` |
| `assets/RightCylinderVolumeAnimation-DUUtylj9.js` | `47d2b70591d9a9a15bbdf78dc33b29c98ad5c812feb5bde30e028a007be0717b` |


## 已发布 Production 草稿专题：给定点作标准抛物线切线的条数与参数
新增 `senior-parabola-tangents-from-point`，只讨论原点顶点、右开口 `y²=4px`、`p>0` 和给定点 `Q=(h,k)`。切点 `T=(pt²,2pt)` 的切线为 `x−ty+pt²=0`，过 Q 时 `pt²−kt+h=0`；判别式 `S=k²−4ph` 正、零、负分别对应两条、一条、零条不同实切线。`t=0` 是顶点竖直切线 `x=0`，不能称为水平。专属 SVG 根据进度显示切点及切线，滑块的 `p=1…5`、`h=−4…16`、`k=−12…12` 仅为演示范围，不限制数学定义域；临近判别边界的非零数值标为分类不确定和数值估计。数值求根采用避免两大相近数相减的形式并以根的乘积求另一根。
标准式参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)，参数切线交叉参考 [Simply.science](https://www.simply.science/popups/Parabola_new_theorems_proofs.html) 和 [MathWorld](https://mathworld.wolfram.com/Parabola.html)；过点二次方程与判别式结论由项目推导。教育部通知仅作课程背景；专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，学科审核、教材及年级映射、真机触控与读屏验收均未完成。
本批首轮全量 Vitest **1317/1327 通过、10 失败**：8 项因新动画遗漏首页图标注册，2 项因高中数学主题列表和答案断言未同步；修正后第二轮 **1327/1329 通过、2 失败**，均为搜索与学习进度总数旧断言，第二轮严格 TypeScript 另因未使用参数失败；全部修正后严格 TypeScript 通过、全量 Vitest **226 文件、1330/1330 通过、0 失败**。同步了 79 处总数和 22 处高中数学数量的旧 E2E 断言；另补充大系数小根求解及 SVG 切线经过 Q 和切点的几何回归。
注册表 **124 个唯一 ID**、高中数学 **40 条**；结构化内容覆盖 **117/124**，仍缺 7 个历史 ID。根路径 Production 构建已通过；专题 Chromium 首轮 **4/5 通过、1 失败**，原因是搜索后同一专题同时出现建议与卡片链接，测试选择器有歧义；限定专题卡片后重跑 **5/5 通过、0 失败**；完整根路径 Production 预览 Chromium **532/532 通过、0 失败**。构建保留既有 Zod 注释位置提示与超过 500 kB 的分块警告。

源码构建提交 `7e632890db99faa6384acb77b36e49d4f944a5c4` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 **198/198** 文件，部署详情显示 **Production / success**，项目概览为 Production / main，部署 ID `0861569f-3533-4f9c-ac28-dfb36ba61d27`；部署元数据未标识构建提交，上述为单独记录的本地构建提交。
正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-tangents-from-point)；实际部署别名：[0861569f.mathphysics-3d.pages.dev](https://0861569f.mathphysics-3d.pages.dev/#/topic/senior-parabola-tangents-from-point)。正式域名线上 Chromium 首轮 **3/5 通过、2 失败**，均因页面导航 `ERR_TIMED_OUT`；重跑 **5/5 通过、0 失败**。部署别名 **5/5 通过、0 失败**。两端以下资源 GET 均 HTTP **200**，各自 SHA-256 与本地构建字节一致：
| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `db4ddabc7f61376a43ad2d4b000608c8214d4e8dd8749c5e8aa816f8f0cb55d0` |
| `assets/index-Bx-vSBCG.js` | `4a214f7c09cb3220f612aceaa8153e7642ce80e73a21ad968137f91f5e2a9072` |
| `assets/ParabolaTangentsFromPointAnimation-EVyJyLzn.js` | `dc9f9f22611dae67dd8a001124ae387dd60e1fa7ee1c2a29168fd5d5344f8683` |
## 已发布 Production 草稿专题：给定平面点作抛物线的法线
新增 `senior-parabola-normals-from-point`，仅限原点顶点、右开口 `y²=4px`、`p>0`，给定实平面点 `Q=(h,k)`。切点参数 `t` 满足 `pt³+(2p−h)t−k=0`，对应法线为 `y+tx−pt(t²+2)=0`。归一化三次判别式 `Δ=[4(h−2p)³−27pk²]/p³`；正时有三条不同实法线，负时有一条，零时为三重根的一条或双根加单根的两条；代数重数总计 3 包含复根，并非一定有三条实法线。临近重根时因浮点误差只标数值估计和分类不确定，不把极小非零判别式显示为零。
标准抛物线参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)，交换坐标可从 [AMSI 参数法线](https://amsi.org.au/ESA_Senior_Years/SeniorTopic2/2a/2a_2content_12.html) 得到该法线；给定点三次式与判别式为项目推导。动画显示 Q、切点及随进度逐条出现的法线并动态调整视窗；`p=1…5`、`h=−4…16`、`k=−12…12` 的整数控件仅供演示，不限制公式数学范围。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；未完成学科审核、中国教材映射、真机触控或读屏验收。
最终代码严格 TypeScript 通过，全量 Vitest **223 文件、1312/1312** 通过（本专题模型 11、组件 6、专题数据 1 项）；根路径 Production 构建通过，保留既有 Zod 注释位置提示及 >500 kB 分块警告。本专题 Chromium **3/3** 通过；全量 Chromium 首次稳定构建后 **505/527 通过、22 失败**，均为旧高中数学计数断言仍为 38 而实际为 39；修正 22 处断言后完整根路径 Production 预览重跑 **527/527 通过、0 失败**。注册表 **123 个唯一 ID**、高中数学 **39 条**；结构化索引 **116/123**，仍缺 7 个历史 ID。
源码构建提交 `04d2f6fdf0d7e3d0c506dc4a7b7e7cbf254ca83c` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 选择 **Production**，直接上传 **197/197** 文件并显示 Success；项目概览为 Production / main，部署 ID `dfc8e787-178f-4d7a-b5f1-b4f876deb37f`。本地构建源码提交单独记录，不将其冒称直接上传的部署元数据。
正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-normals-from-point)；实际部署别名：[dfc8e787.mathphysics-3d.pages.dev](https://dfc8e787.mathphysics-3d.pages.dev/#/topic/senior-parabola-normals-from-point)。线上专题 Chromium：正式域名 **3/3 通过、0 失败**，部署别名 **3/3 通过、0 失败**。两端下列每项资源 GET 均为 HTTP **200**，SHA-256 均与本地构建匹配：
| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `45cd1172dae38cd7dfc6526ecca1149eec0b02a8a4ea4d04f47c1091573d2ded` |
| `assets/index-BGsYQLW0.js` | `f9114a4626522be2b2d656d947e5a2b55d1f2866f79c7aee4d6ddf1caa18b54c` |
| `assets/ParabolaNormalsFromPointAnimation-OkfDw0SQ.js` | `92ab003c888f88c75a3d6bb7803325e747acb228545f7f2b8ca3605b166fb5df` |

## 已发布 Production 草稿专题：标准抛物线法线方程与切点参数

新增 `senior-parabola-normal-equation`，范围仅限顶点在原点、`p>0` 的水平右开口 `y²=4px` 与竖直上开口 `x²=4py`。参数切点分别为 `T=(pt²,2pt)`、`T=(2pt,pt²)`，法线分别为 `y+tx−pt(t²+2)=0`、`x+ty−pt(t²+2)=0`；两式对任意 `t∈R` 成立。动画中 `p=1…5`、`t=−1.5…1.5` 只是演示范围，不限制公式定义域。不纳入平移、旋转、左/下开口或一般圆锥曲线。

标准抛物线与切线定义参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)；法线参数式为项目推导。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，教材版本、模块/年级映射与人工学科审核待核。

动画使用独立懒加载 SVG；方向切换水平右开口/竖直上开口，`p` 控件范围为 1–5，进度线性映射 `t=−1.5…1.5`，并在读数与条件中明确这只是展示区间。点 T、法线直线的一般式和系数式、坐标轴与抛物线同步更新；法线只绘出视窗内线段。视窗参数上限按抛物线坐标关系确定：水平使用 `maxY/(2p)`，竖直使用 `maxX/(2p)`，而不是误用平方根，以保证曲线延伸到绘图区边缘。模型测试覆盖修正后的两个方向算例；组件几何测试核对 `p=1` 时两种方向曲线均延伸至视窗边缘；专项 Chromium 检查两方向正负参数、顶点、重置与 390px 窄屏。

验证结果：模型、专题数据、动画组件专项共 3 个 Vitest 文件/22 项；全量 Vitest **220 文件、1294/1294**；严格 TypeScript 检查通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；本专题 Chromium **5/5**；完整根路径 Production 预览 E2E **524/524**。此前全量 Vitest 首轮有 5 项旧主题计数、课程目录与练习答案断言失败，更新目录及相关断言后复测通过。构建仍有 Zod 注释位置提示和超过 500 kB 分块警告。真机触控、读屏及人工学科审核未完成。

当前注册表为 **122 个唯一主题 ID**，高中数学 **38 条**；内容覆盖结构化索引加入本专题后为 **115/122**，仍有 7 个既有 ID 未列入。

Cloudflare Pages `mathphysics-3d` **Production / main** 直接上传成功，部署详情 `success`、上传 **196/196** 文件；部署 ID `0e840c5c-2486-4279-9c4e-29d4b7eadd39`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/)，部署别名 [0e840c5c.mathphysics-3d.pages.dev](https://0e840c5c.mathphysics-3d.pages.dev/)。本地构建源码提交 `e02e86707d0c3c1381c6571b74af51fde91dcb80`；直接上传的部署元数据未显示源码提交，不将其冒称为 Cloudflare Source commit。

正式域名和部署别名线上专题 Chromium E2E 分别为 **5/5 通过、0 失败**。两端下列每项资源 HTTP **200**，各自 SHA-256 与本地构建逐字节匹配：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `88186fc302c5f9a341562a02967e0cb4ed31c5d2a0f586758bf37daf10c41bfe` |
| `assets/index-D0VKs1mQ.js` | `faa4c52c60750abf815a9a4e7899bf625ef65c153f2a30ea2e6f1e42e32cead6` |
| `assets/ParabolaNormalAnimation-zJQBtYkl.js` | `60ba3f3366fa0b70f18271e4590b687707fb9dbe31a2dca8f1d20d84e0166a74` |

## 已发布 Production 草稿动画：标准抛物线切线参数 SVG

新增 `senior-parabola-tangent-equation`，范围仅限顶点在原点、坐标轴平行且 `p>0` 的标准抛物线：水平右开口 `y²=4px` 的切点为 `P=(pt²,2pt)`、切线为 `x−ty+pt²=0`；竖直上开口 `x²=4py` 的切点为 `P=(2pt,pt²)`、切线为 `y−tx+pt²=0`，其中 `t∈R`。代入分别得到 `(y−2pt)²=0` 和 `(x−2pt)²=0`；`t=0` 时分别为 `x=0` 和 `y=0`。不扩展平移、旋转、左/下开口、其他圆锥或一般焦点弦。

标准式与切线定义参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)；参数化、切线方程与二重根验证由项目推导。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，不声称完成学科人工审核或中国教材映射。

专属懒加载 SVG 支持方向及 `p=1…5` 交互；进度映射 `t=−1.5…1.5`，仅为演示范围，不限制公式的 `t∈R`。模型包含 20 项测试、组件 4 项测试；方向切换、切点/切线、顶点、控件、练习和窄屏键盘访问均有覆盖。严格 TypeScript、根路径 Production 构建、全量 Vitest **217 文件/1272 项（1272/1272）**、专题本地 Chromium **7/7**、最终构建完整 Production 预览 Chromium E2E **519/519** 均通过。既有 Zod 注释提示和 >500 kB 分块警告仍在；真机触控、读屏与人工学科审核未完成。

注册表 **121 个唯一主题 ID**、高中数学 **37 条**。内容覆盖索引核对为 **114/121**，尚缺 7 个历史 ID；此前若干历史条目仅有段落而未实际列入结构化表，本次一并补入并按实际表项统计。

源码构建提交 `1a8bff7f48601ab8e6b946a4ff0b8455e1786c68` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare 控制台选择 **Production**，直接上传根路径构建 195/195 文件；项目概览显示 **Production**、分支 `main`，部署 ID `29249fc2-d0a3-4ceb-8b02-a9703d1775d2`，详情状态 `success`。直接上传的部署元数据未显示源码提交，构建提交单独记录，不冒称部署元数据。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)；部署别名：[链接](https://29249fc2.mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)。线上 Chromium 专项：正式域名 **7/7、0 失败**，部署别名 **7/7、0 失败**。两端以下三项 GET 分别均为 **HTTP 200**，每项 SHA-256 均与本地构建匹配：`index.html` `86eb1e835ab2909fcdb341948ab2d2dd6abda7d9c56a8e1865ce5d4bc7f24b75`；`assets/index-CrurM-06.js` `95d7aeb2e0cb5d1a0d764e436ca9cb6b4418001fb3c9dd93292b8505663c23f5`；`assets/ParabolaTangentAnimation-B2feXm1L.js` `5f56c63fafad01b42f716a4fe4884b5c0fd82e86b3a9875d20d1eb5b177b5213`。

## 最新 Production 草稿动画：标准抛物线通径 SVG

对应专题 ID：`senior-parabola-latus-rectum`。新增懒加载 `ParabolaLatusRectumAnimation`，在独立 SVG 舞台对比原点顶点、`p>0` 的水平右开口 `y²=4px` 和竖直上开口 `x²=4py`。调整 `p` 与开口方向时同步显示标准式、焦点、完整通径辅助线、从焦点向两端展开的活动线段、端点坐标和 `L=4p` 数值读数；动画进度表示讲解展开比例，不代表物理时间。

交互/可访问性覆盖：方向切换、参数更新、进度端点与半程、播放/暂停/重置、SVG accessible name、练习，以及 320px 下页面无横向溢出、舞台可聚焦并以方向键横向查看。严格 TypeScript、全量 Vitest **215 个文件/1247 项（1247/1247）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 Chromium E2E **512/512** 和根路径 Production 构建均通过。既有 Zod 注释提示与 >500 kB 分块警告仍在。主题保持 `draft`、`lastReviewed=null`；人工学科审核、中国教材映射、真机触控与读屏验收尚未完成。

源码提交 `ef558f0dba9401b35a258ed4f148f4ee85cfd20b` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 已核对一致。Cloudflare 控制台选中 **Production** 直接上传根路径构建，194/194 文件上传成功；项目概览显示环境 **Production**、分支 `main`、部署 ID `b9ce8b0e-8197-42f8-9cea-33d2966552a3`。直接上传的部署元数据未显示源码提交，因此源码构建提交单独记录为 `ef558f0`，不将其冒充 Cloudflare 所列提交。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)；部署别名：[链接](https://b9ce8b0e.mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)。正式域名与部署别名线上 Chromium 专项分别 **6/6、0 失败**。两端 HTML、入口 JS、专题动画 JS 六次 GET 均 **HTTP 200**，SHA-256 与本地 Production 构建逐项匹配：`index.html` `3cf5feec6182f16ea0e5ef839b52e139c2d0206a214a09839fbe6511ef6543f3`；`assets/index-BteJIf36.js` `d363b7a52cc935d25d313de946544918356ab967d6d8bf91a6c10f9b16abe6f4`；`assets/ParabolaLatusRectumAnimation-obpPgYs1.js` `2722dde8accf899e59d058644f42ebb7287d8ecb9ef505a67b5acf3b1d3cb40b`。

## 最新 Production 草稿动画：椭圆焦点—准线距离比 SVG

对应专题 ID：`senior-ellipse-focus-directrix-eccentricity`。新增懒加载 `EllipseFocusDirectrixAnimation`，仅展示原点中心、坐标轴平行的非圆标准椭圆。可切换水平/竖直长轴及正/负焦点侧，调节 `a`、`e∈(0,1)` 与曲线点进度；专属 SVG 绘出标准椭圆、同侧配对焦点和准线、垂足，并实时呈现 `PF`、`PD`、`PF/PD=e` 和准线 `x=±a/e` 或 `y=±a/e`。参数和进度是确定性几何讲解，不模拟物理运动。

交互与无障碍覆盖：参数联动、水平/竖直与焦点侧切换、进度键盘、播放/暂停/重置、SVG accessible name/说明、练习，以及 320px 窄屏下无页面横向溢出、舞台可聚焦并支持方向键横移。严格 TypeScript、全量 Vitest **213 个文件/1235 项（1235/1235）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **506/506**、根路径 Production 构建均通过。本批主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；不宣称完成人工学科审核或中国教材映射。 自动化不等同于真机触控、读屏或人工学科审核。

源码提交 `ff5c103e4a278e056b46517800847faaecc39f36` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 部署为 **Production**、分支 `main`、Source `ff5c103`，部署 ID `2655719f-dd33-426d-ab2b-c67ec60f1d9f`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)；部署别名：[2655719f.mathphysics-3d.pages.dev](https://2655719f.mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)。正式域名与别名线上 Chromium 专项各 **6/6、0 失败**。两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：HTML `d62d3bcd925012f5a226d941fc17882bb3ae6968ebb6a93abdd88c4ae6cf2ea8`；入口 JS `ab688fad34cc3fc5c7938f0507a60f7727af57f3366dbd7857cba089209dffd1`；专题动画 JS `247e412688e97af70e2bb7774a7d3a5c8c304607939c05a06256c7384512ddc8`。
## 前一 Production 草稿动画：双曲线焦点—准线距离比 SVG

对应专题 ID：`senior-hyperbola-focus-directrix-eccentricity`。新增懒加载 `HyperbolaFocusDirectrixAnimation` 专属 SVG，仅展示原点中心、坐标轴平行的水平/竖直标准双曲线。可切换实轴方向和左右/上下分支，调整半实轴 `a`、离心率 `e>1` 与点 P 参数；根据分支配对绘制焦点、准线、垂足，实时读取 `PF`、`PD`、`PF/PD=e`，并显示标准式及准线 `x=±a/e` 或 `y=±a/e`。动画参数 t 只表示曲线上的讲解点，不是时间或物理运动。

交互/可访问性验收包括方向与分支切换、参数更新、进度键盘、播放/暂停/重置、SVG accessible name/说明、练习及 320px 窄屏下页面无横向溢出、动画舞台可聚焦并支持方向键横移。严格 TypeScript、全量 Vitest 211 文件/1227 项（1227/1227）、本地专题 Chromium 6/6、完整根路径 Production 预览 Chromium 500/500、根路径 Production 构建通过。保留既有 Zod 注释提示和 >500 kB 分块警告。主题为 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真机触控及读屏验收尚未完成。

源码提交 `ffe61bda8f2f0ad6a2fd2101fe026f9464313bc9` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `ffe61bd`，部署 ID `3c1b4f39-baad-4bef-b784-6eb9a460adcd`。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)；部署别名：[链接](https://3c1b4f39.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)。正式域名与部署别名线上 Chromium 专项各 6/6、0 失败；两端 HTML、入口 JS、双曲线动画 JS 六次 GET 均 HTTP 200 且 SHA-256 匹配本地根路径 Production 构建：HTML `e0868a5e4eabd33b8a7e8ef0f762e5319209d619bb158442abb43c5a38f00d69`；入口 JS `9e5c91536993df9a25c2740a1867cdadbc5c3170ff6c78f166f8b4a0495eb15f`；动画 JS `42f33640417a30c32276388b7dd2a8d23f1a320244e23079ad138504ce90a482`。

## 最新已发布 Production 草稿动画：高中数学标准双曲线离心率 SVG

对应专题 ID：`senior-hyperbola-eccentricity`。新增懒加载 `HyperbolaEccentricityAnimation` 专属 SVG，仅展示原点中心、水平或竖直实轴的标准双曲线。舞台切换实轴方向、调节半实轴 `a` 和目标比 `b/a`，同步绘制两支曲线、焦点、渐近线、标准方程、`c²=a²+b²` 以及 `e=c/a=√(1+(b/a)²)>1` 和反算 `b/a=√(e²−1)`。比值只提供有限交互示例，数学定义域为所有正数且没有有限上界。动画为确定性几何演示，不采样或模拟物理运动。

交互与可访问性验收包括水平/竖直切换、参数变化、整体缩放不改变 `e`、Home/End 与方向键进度、播放/暂停/重置、练习、SVG 读数及 320px 窄屏页面无横向溢出和动画舞台键盘横移。严格 TypeScript、全量 Vitest 208 文件/1215 项（1215/1215）、本地专题 Chromium 6/6、完整根路径 Production 预览 E2E 494/494、根路径 Production 构建均通过。构建保留既有 Zod 注释提示与 >500 kB 分块警告。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控和读屏验收尚未完成。

源码提交 `9ecd87fe94632a2c9d15b7c91a2b78ee8035aab0` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `9ecd87f`、部署 ID `fa81c38e-39a9-481f-9f3b-fabf25c2a1b3`，上传 121、复用 70。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity) 与[部署别名](https://fa81c38e.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)线上 Chromium 专项各 6/6、0 失败。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建匹配：HTML `eca36f3a42690a21c4d10811f58ffe97d5267242295cd1ec4595d244c0755a2d`；主 JS `e63fc404d85156c8444975d943c726d5634844faa094640a57f1f97b34ce515c`；双曲线动画 JS `2d8a49c5ab5937f6dc1bc067a796d7708288fb50da072160b89365b24560c485`。

## 最新已发布 Production 草稿动画：高中数学三次独立公平抛硬币正面次数 CDF SVG

对应专题 ID：`senior-three-fair-coin-heads-cumulative`。新增懒加载 `ThreeFairCoinHeadsCumulativeAnimation` 专属 SVG，确定性展示 8 个有序硬币结果，按正面数 `X=0、1、2、3` 聚合，并列出各跳跃的累计样本数 `1、4、7、8` 与精确 CDF 值 `1/8、1/2、7/8、1`。舞台同时提供全部五个实数区间：`x<0`、`0≤x<1`、`1≤x<2`、`2≤x<3`、`x≥3`。动画不模拟真实投掷或显示实测频率；进度只代表讲解状态。

交互和可访问性覆盖进度 Home/End 与方向键、播放/暂停/重置、可访问 SVG 说明、严格小于与 `≤` 练习，以及 320px 下页面无横向溢出、动画舞台可聚焦并由方向键横向查看。目标 Vitest 5 个文件/65 项（65/65）；CDF 本地 Chromium 专项 5/5；完整根路径 Production 预览 Chromium E2E 488/488；严格 TypeScript 与根路径 Production 构建通过。全项目 Vitest 205 文件/1206 项（1206/1206）。保留既有 Zod 注释警告与 >500 kB 分块警告。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控和读屏验收尚未完成。

源码提交 `d4bc255c873655054223f3d66a3d49ac560ffc2d` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `d4bc255`、部署 ID `0cf00f32-56a8-4b2d-a7c5-0069c8f8eb1f`；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)，[部署别名主题页](https://0cf00f32.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)。正式域名和别名线上 Chromium CDF 专项各 5/5、0 失败；两端 HTML、主 JS、CDF 动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建相同：HTML `184ec2e6b146aa96d2f61cfd6b04028f9e38192d5cc26b3337ab3a0a272a1004`；主 JS `0049b9603593ea3c432cc3700463a571584ff3c213f7a19321e9040286541906`；动画 JS `06495dfdf96621d9bf9776f8f7e30e6cfb1de8e59d7495816790c092bbb170e3`。主题动画及发布流程的依据分别归档于 [公式复核](FORMULA-REVIEW.md) 与 [路线图](ROADMAP.md)。

## 最新已发布 Production 草稿动画：高中数学三次独立公平抛硬币方差与标准差 SVG

对应专题 ID：`senior-three-fair-coin-heads-variance`。新增懒加载 `ThreeFairCoinHeadsVarianceAnimation` 专属 SVG；背景展示 8 个等可能有序结果，按正面数 `X=0、1、2、3` 聚合为四组，显示概率 `1/8、3/8、3/8、1/8`、理论均值 `E(X)=3/2` 和平方离差贡献 `9/32、3/32、3/32、9/32`。贡献逐项累加到 `24/32=3/4=0.75`，末端显示 `σ=√3/2≈0.8660`，并以 `3×1/2×1/2=3/4` 交叉核验。动画是确定性理论计算，不模拟投掷或实测频率；进度代表讲解步骤，不代表物理时间。

交互和可访问性覆盖：进度 Home/End 与方向键、播放/暂停/重置、方差/标准差/贡献/概率和练习、SVG 文本说明，以及 320px 下页面无横向溢出并可聚焦舞台用方向键浏览。严格 TypeScript、目标 Vitest 62/62、全量 Vitest 203 文件/1196 项（1196/1196、0 失败）、专题 Production 预览 E2E 最终 5/5、完整预览 Chromium E2E 483/483；根路径 Production 构建通过。专题 E2E 首轮 4/5，唯一失败因条件断言定位到摘要而非条件卡片；修正定位后复测 5/5。保留既有 Zod 注释提示与 >500 kB 分块警告。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控和读屏验收尚未完成。

源码提交 `5c8d75701d5935f3d4e336c255d68b74c6049d91` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `5c8d757`、部署 ID `5990c19a-2588-4b06-9f5b-b4b78e40056d`。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)；部署别名：[链接](https://5990c19a.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)。两端线上 Chromium 专项均 5/5、0 失败；两端 HTML、入口 JS、方差动画 JS 六次 GET 均 HTTP 200，SHA-256 全部匹配本地根路径 Production 构建：HTML `be376dfb489800a56ed180e27dd8892bddb6b40894939e66e8e9f58f4c54c8cb`；主 JS `96a7b35d0305dd31fbd5670ab4aad2af09bc98d1563ec71b863d99c5bb2baaa0`；动画 JS `1dce50090cd4ff47d013df7bcb1111e01a816eaac886ff3dc39467d30a87a6ab`。

## 最新已发布 Production 草稿动画：三次独立公平抛硬币正面次数理论期望值 SVG

对应专题 ID：`senior-three-fair-coin-heads-expected-value`。新增懒加载 `ThreeFairCoinHeadsExpectedValueAnimation` 专属 SVG，背景列出 8 个保留顺序的等可能结果，并按正面数 `X=0、1、2、3` 聚合成四组，逐项展示概率 `1/8、3/8、3/8、1/8` 和贡献 `0、3/8、3/4、3/8`；最终读数为 `E(X)=12/8=3/2=1.5`，同时以 `μ=np=3/2` 核对。动画确定性地累计理论分布，不模拟实际投掷或显示实测频率。

交互覆盖进度端点 Home/End、播放/暂停/重置、期望值练习、SVG 可访问说明，以及 320px 下无页面级横向溢出和动画舞台聚焦/键盘横移。严格 TypeScript、核心 Vitest 59/59、全量 Vitest 201 文件/1188 项（1188/1188、0 失败）、本地专题 E2E 4/4、完整根路径 Production 预览 Chromium E2E 478/478（0 失败）及 Production 构建均通过；全量 E2E 首轮 406 通过、72 失败，均为旧首页计数断言，修正后 478/478 全通过。保留既有 Zod 注释和 >500kB 分块警告。主题保持 `draft`、`lastReviewed=null`；学科人工审核、教材映射、真机触控和读屏验收未完成。

源码提交 `c12fd1ad6c7fbffe41f0ddde2b0336d0e3fdefab` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `c12fd1a`，部署 ID `e8a2c335-ef6c-4629-a4bc-3dbfcd15dc81`。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)；部署别名：[链接](https://e8a2c335.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)。两端线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建匹配：HTML `366504877eb61138850eb7349ee214a77a195e0a06df65680a9781a5b4386992`；主 JS `99dc97db9fba7624d39dafe961ecc04cbeaa6b753dc27aeaabbfa7e902109c4d`；动画 JS `397c5fe9b63d4a2da241d6234ba5c8f3e037eea83e33fa9706653dfe85f887a3`。

## 最新 Production 草稿动画：高中数学两次独立公平抛硬币正面次数的方差与标准差 SVG

对应主题 ID：`senior-two-fair-coin-heads-variance`。新增懒加载 `TwoFairCoinHeadsVarianceAnimation` 专属 SVG，固定 `n=2、p=1/2`，以 `HH、HT、TH、TT` 四个有序等可能结果为背景，按正面数 `X=0、1、2` 展示 `1/4、1/2、1/4` 概率及平方离差加权贡献 `1/4、0、1/4`；逐项累加得到 `E(X)=1`、`Var(X)=1/2` 和 `σ=√2/2≈0.7071`。动画是确定性理论分布计算，不模拟投掷或表示实测频率；不推广其他 `n、p`。

交互覆盖进度滑块 Home/End 和方向键、播放/暂停/重置、方差练习、SVG 可访问说明（包括样本空间）、舞台键盘浏览及 320px 下无页面横向溢出。严格 TypeScript、核心专项 Vitest 51/51、专题 Chromium E2E 5/5、全量 Vitest 199 文件/1182 项（1182/1182、0 失败）、完整 Chromium E2E 474/474（0 失败）均通过；根路径 Production 构建成功。首轮专题检查发现 SVG 无障碍说明缺少样本空间信息，已修复并复测通过。首页旧目录断言曾使用 112/28，现已改为 113/29；最终完整 E2E 474/474、0 失败。主题仍为 `draft`、`lastReviewed=null`；中国教材映射、人工学科审核、真机触控及读屏未完成。构建保留既有 Zod 注释提示与 >500kB 分块警告。

源码提交 `865ef757ee5d38973f9ebb4978337b4bcdf2b8bc` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `865ef75`、部署 ID `e5d495c2-210d-4fe7-a82b-258c34eda9db`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance) 与[部署别名主题页](https://e5d495c2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、方差动画 JS 六次 GET 全部 HTTP 200，SHA-256 均匹配本地根路径 Production 构建：HTML `5817fdb174c92c111afbfaad67eb44ba4f9616a64797655230c2dc82c0d43b31`；主 JS `7332eddfbfd619ba19d77b54172ce63e9719d14e6cbd5130afc9584f94a9004e`；动画 JS `1271d39a8e3802d913bcd19b9ff9d8c3cf1ee46fcc448df12c163d96e4d4d010`。注册表 113 个唯一主题、高中数学 29 条；覆盖 106/113，仍有 7 个旧 ID 未列出。

## 前一批草稿动画：高中数学 3 红 2 蓝无放回抽 2 球的红球数方差 SVG

对应主题 ID：`senior-hypergeometric-urn-red-count-variance`。新增懒加载 `SeniorHypergeometricUrnRedCountVarianceAnimation`，以固定 3 红 2 蓝总体的 10 个等可能无序球对为背景，沿用红球数分布 `1/10、6/10、3/10` 和均值 `μ=6/5`，逐项展示 `x=0、1、2` 的平方离差加权贡献 `36/250、6/250、48/250`。播放进度累加到 `90/250=9/25=0.36`，最终开方显示 `σ=3/5=0.6`。动画是确定性分布计算，不模拟抽取或实测频率；严格限定固定袋球组成和抽样量。

交互和测试覆盖模型、动画组件和专题端到端路径共 5 个测试文件/60 项；包括三项精确贡献、总方差与标准差、公式与读数、进度端点、播放/暂停/重置、练习、键盘操作、320px 窄屏无页面横向溢出及动画舞台键盘浏览。严格 TypeScript 通过；全量 Vitest 197 文件/1174 项，完整 Production 预览 Chromium E2E 469/469，本地专题 4/4。浏览器全量测试首轮有 16 项旧首页计数断言失败，更新为当前计数后复测全绿。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控及读屏未完成。构建保留 Zod 注释提示与 >500kB 分块警告。

Cloudflare Pages `mathphysics-3d` Production 部署 ID `3fbea49c-5db7-49a9-a43b-56f24c96d27d`、分支 `main`、Source `9cf4a9b`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)与[部署别名主题页](https://3fbea49c.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)线上 Chromium 专项各 4/4、0 失败。两端 HTML、主 JS、方差动画 JS 的六次 GET 全部 HTTP 200，SHA-256 均匹配本地根路径 Production 构建：HTML `5d2a69acc00bc13374bcba73d93b8ec1aa11d0a63a7b6da3861dff947ff23fde`；主 JS `79deb3f0ed1a20d357e19209890dc312edb8c88912b6739e66a861a4cada725a`；动画 JS `8e41659994f2d54ac427a4d474f74f5d41348ca28384732a66fb72ab850c4e86`。源码提交 `9cf4a9b16b5f5e01789a5d8fcd5851fb022e5b11` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。注册表 112 个唯一主题、高中数学 28 条；覆盖表 105/112，7 个旧 ID 仍未列出。

## 前一批草稿动画：高中数学 3 红 2 蓝无放回抽 2 球红球数期望值 SVG

对应主题 ID：`senior-hypergeometric-urn-red-count-expected-value`。新增懒加载 `SeniorHypergeometricUrnRedCountExpectedValueAnimation`，固定 3 红 2 蓝总体，以 10 个等可能无序球对展示 `X=0、1、2` 三组及 `1/10、6/10、3/10` 概率；逐步累加加权贡献 `0、6/10、12/10`，终点读数为 `E(X)=6/5=1.2`，并与 `nK/N=2×3/5` 一致。动画是既定样本空间的确定性枚举，不模拟抽取或实测频率；明确 1.2 是期望而非一次抽球结果。

交互和测试覆盖模型 2 项、动画组件 5 项、专题 Chromium 4 项；含概率分组与归一化、加权累计、公式、进度端点、播放/暂停/重置、练习、可访问读数，以及 320px 窄屏键盘横向浏览。严格 TypeScript、Vitest 195 文件/1165 项、根路径 Production 构建、完整 Production 预览 Chromium E2E 465/465 通过。主题保持 `draft`、`lastReviewed=null`；中国教材映射、人工学科审核、真实触控与屏幕阅读器未完成。构建保留既有 Zod 注释位置和 >500kB 分块警告。

源码提交 `5eb7a2a79c09077a82a386b6005fbd8bcbd2f9e6` 已推送公开 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `5eb7a2a`，部署 ID `b34a0bc5-3a45-41d1-b84c-f599d2e0492e`；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)，[部署别名](https://b34a0bc5.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)两端线上专项各 4/4、0 失败。HTML、主 JS、期望值动画 JS 六次 GET 均 HTTP 200、SHA-256 与本地根路径 Production 构建匹配：HTML `e4a26067d2427efabdb251052ee931ec9125ce5e561037b7b1b28762826c927d`；主 JS `b5fc923ec0da846efefb3fcb46b97c948fbde00601e2cfaf99e8dfb0e2492aa9`；动画 JS `19f9a485d2e2b4fff0ca9241bf6c2fe654db7f3a310f4578eac7d009b07660f5`。

## 最新草稿动画：高中数学椭圆离心率专属 SVG

对应主题 ID：`senior-ellipse-eccentricity`。新增懒加载 `EllipseEccentricityAnimation`，以中心原点、水平长轴的标准椭圆为范围，从圆形起始状态逐步过渡到所选目标短长半轴比 `b/a`。动画同步呈现椭圆轮廓、半长轴 `a`、半短轴 `b`、焦点 `(±c,0)`、焦距 `c`、轴比和无量纲离心率 `e=c/a`；圆时明确显示重合焦点 `F₁=F₂=O`。变化仅是确定性几何演示，不采样或模拟物理运动；整体缩放不改变离心率。

交互覆盖目标轴比 `0.2、0.4、0.6、0.8、1（圆）`、半长轴选择、进度滑块、播放/暂停/重置、焦点与公式读数、练习，以及 320px 下页面无横向溢出和动画舞台键盘横移。单元测试覆盖模型边界、轴比公式、缩放不变性与 SVG 读数。本地椭圆专题 Chromium 4/4，完整 Production 预览 E2E 461/461 通过；正式域名与部署别名线上专题各 4/4、0 失败。主题保持 `draft`、`lastReviewed=null`；人工学科审核、教材映射、真机触控与读屏未完成。

源码提交 `0e47da622199bb6e2514e2fa43ecf8a7d6c14c07` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `0e47da6`，部署 ID `b7bfe462-5413-43de-8326-ffc9914079b9`，上传 114、复用 65。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity) 与[部署别名](https://b7bfe462.mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity) 两端专项均 4/4。两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建完全一致：HTML `5d30d1686a18712820027e09d265047f202bca0ed274aa98175668a9add1ab1f`；主 JS `7f3833467a103d894e7bc8370a866a7c76042c9248446dcfbc4228a5779e0b25`；动画 JS `b0ef5c620f4a581880e1a05e0bc5b2056998d2662e035521d6079cf651f9bf71`。严格 TypeScript 与 Vitest 193 文件/1,157 项通过；根路径构建保留既有 Zod 注释位置和 >500kB 分块警告。现有总数 110 个唯一主题、高中数学 26 条；覆盖表 103/110，仍缺 7 个既有 ID。

## 最新草稿动画：高中数学 3 红 2 蓝无放回抽 2 球超几何分布 SVG

对应主题 ID：`senior-hypergeometric-urn-red-count`。新增懒加载 `SeniorHypergeometricUrnRedCountAnimation` 专属 SVG，在固定 3 红 2 蓝总体中展示 10 个等可能无序球对；依红球数随机变量 `X` 将结果分成 `X=0、1、2` 三组，计数 `1、6、3`，概率 `1/10、6/10、3/10`。逐步浏览结果时同步高亮球对与所属分组、显示当前概率质量，并保留超几何组合计数公式和总概率为 1 的读数；这是对既有球对的确定性枚举，不模拟随机抽取或实测频率。

交互包括动画进度滑块 Home/End、播放/暂停/重置、聚焦后 320px 窄屏舞台方向键横向查看及 1 道练习。组件和端到端测试核对 10 个球对、3 个分组及各自计数/概率、公式、归一化、首尾状态、控件、练习和页面溢出。严格 TypeScript 通过；Vitest 191 个文件、1148/1148 项通过；本地专属 Production 预览专项 4/4，完整 Production 预览 E2E 457/457。正式域名 `https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count` 与[部署别名](https://f0a54434.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count)线上 Chromium 专项各 4/4、0 失败。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 与本地 Production 构建相同：HTML `c51a1450d30d3b33a288094c436d371d59a0a246935389bbd1ca06b2bd5c2452`；主 JS `249bb880bd318b969d40b680245e2664a88a5ee6dc57f9d211da930de4b90bb1`；动画 JS `3ed7f55d1f624a87b53dc5e7a29a97dd73f3bd4b6f3446bda1d851126ff78cc8`。主题仍为 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控与屏幕阅读器检查待完成。

Cloudflare Pages `mathphysics-3d` Production 部署 ID `f0a54434-12fb-458d-9470-12d5a8130716`，分支 `main`、源提交 `962a076`；源码提交 `962a0764fd0a14aeb3b3e709f508a5e8a900f5b1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。本次上传 112 项、复用 65 项。

## 前一已归档草稿动画：高中数学公平硬币第二次正面等待时间 SVG

对应主题 ID：`senior-negative-binomial-second-head`。新增懒加载 `NegativeBinomialSecondHeadAnimation` 专属 SVG。固定独立公平硬币 `r=2、p=1/2`；当前 `n` 显示所有“末次为 H、前 `n−1` 次恰有一个 H”的 `n−1` 条路径，并以每条路径概率 `2⁻ⁿ` 合成点概率 `P(N=n)=(n−1)/2ⁿ`。概率柱覆盖 `n=2…7`，同步呈现当前累计概率与尾概率；单独显示无限尾部桶 `N>7=1/16`，避免有限窗口被误读为完整有限分布。

公式定义、独立 Bernoulli 条件与试验编号 PMF 参考 [Penn State STAT 414 Lesson 11 §11.4](https://online.stat.psu.edu/stat414/Lesson11.html)；组合计数证明及“试验编号/成功前失败次数”两种参数约定参考 [Siegrist / LibreTexts §11.4](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)/11%3A_Bernoulli_Trials/11.04%3A_The_Negative_Binomial_Distribution)。来源仅用于定义和参数约定核对，不构成本主题的教材映射或人工审核。

舞台支持聚焦后的键盘横向浏览，随全局动画控件播放、暂停与重置；主题练习核对 `N>4=5/16`。组件及端到端检查包括公式和路径、概率值、窗口尾部、播放/暂停/重置、练习及 320px 窄屏。严格 TypeScript 通过；目标模型/动画/注册及路线 Vitest 38/38，全量 Vitest 189 个文件/1141 项，完整 Production 预览 Chromium E2E 453/453，主题专项 5/5。注册表 108 个唯一 ID、高中数学 24 条；覆盖表 101/108。主题仍为 `draft`、`lastReviewed=null`，人工审核、真实触控与屏幕阅读器检查未完成。

源码提交 `ba246c9c94db25702239d70e9c088684e8fb228a` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 已部署为 Production、分支 `main`、Source `ba246c9`，部署 ID `76c6d84e-2858-441e-bb8c-e3894df1d2a2`，本次直接上传 112 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)，部署别名主题页：[76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)。正式域名与部署别名线上 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、负二项动画 JS 共六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建匹配：`index.html` `91bd95e6b61793b6a923f716be99a9789c6a8804eb9608dc7fc93bb30593ca46`；`assets/index-DvPNBDWM.js` `110ac1413b268e34b855af44c9dbf1ee9e3ffa5a9e00b54ab1f1c8f22064c5eb`；`assets/NegativeBinomialSecondHeadAnimation-DEZfLofu.js` `aca5f1ec63e7858244d209e83056158f84e58fb63481b01cb4e74390208a6df7`。

## 前一已归档草稿动画：高中数学公平硬币首次正面等待时间 SVG

对应主题 ID：`senior-geometric-first-head`。新增懒加载 `GeometricFirstHeadAnimation` 专属 SVG，确定性展示 `k=1…6` 六个首次正面路径 `H、TH、TTH、TTTH、TTTTH、TTTTTH`；路径概率分别为 `1/2、1/4、1/8、1/16、1/32、1/64`，并显示当前点、概率质量、累计 `P(T≤k)` 和尾概率 `P(T>k)`。第六项后显示累计 `63/64`，剩余 `1/64` 另列尾部桶，避免把有限视窗伪装成有限分布或漏掉概率质量。

交互包括进度滑块 Home/End 与方向键、播放/暂停、重置、可聚焦 SVG 说明及 320px 窄屏动画舞台方向键横向查看；页面本身无横向溢出。组件测试覆盖路径、质量/累计/尾概率读数和无障碍标记。专题 Playwright 5 项覆盖首页 107/23 计数、来源与草稿状态、六条概率和 1/64 尾部、进度/播放/暂停/重置、前三次均反面的 1/8 练习答案及窄屏键盘浏览。严格 TypeScript 通过；全量 Vitest 187 文件、1134/1134；完整 Production 预览 Chromium E2E 448/448；正式域名和部署别名各 5/5。人工教材/学科审核、真实触控和屏幕阅读器检查仍待完成。

Production 发布与资源核验：Cloudflare Pages `mathphysics-3d` Production、`main`，源提交 `b1d110e`，部署 ID `3427c8d2-8f2b-4364-af5f-71fee646f9ab`。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head)，[部署别名主题页](https://3427c8d2.mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head)。两端 HTML、主 JS、几何动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建完全匹配：HTML `77e092a3b377522c9493134360738cf758a8804eb16c567bf66f56b35d08b71b`；主 JS `8b52bd8a1146b5f66ad5e63b87f1f9674e34b0dae28c33e45f5b0085bb068327`；动画 JS `48b46ac710c705d520af3d506d60b4b7e96ed93569bb2a79d3ee7875a948da3e`。主题仍为 `draft`、`lastReviewed=null`，来源不构成教材映射或人工学科审核。

## 前一已归档草稿动画：高中数学三次独立公平抛硬币正面次数的二项分布 SVG
对应专题 ID：`senior-three-fair-coin-heads-binomial`。
新增懒加载 `ThreeFairCoinHeadsDistributionAnimation` 专属 SVG：展示 8 项保留顺序的 `HHH、HHT、HTH、THH、HTT、THT、TTH、TTT` 组合，并按正面次数 `X=0、1、2、3` 分成 `1、3、3、1` 四组；四组概率柱精确表示 `1/8、3/8、3/8、1/8`，同步显示 `P(X=k)=C(3,k)(1/2)^3`。进度按组合/分组确定性高亮，不模拟实际抛掷或实测频率。

交互与可访问性覆盖四组概率柱、8 项组合、当前进度、键盘操作、播放/暂停和重置；动画舞台可聚焦，窄屏不制造页面级横向溢出。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真实触控和读屏仍待完成。

测试记录：专题 E2E 4/4、目标单测 34/34、严格 TypeScript（tsc）和根路径 Production 构建通过；最终 Vitest 185 个文件、1127/1127 通过；完整 Production 预览 Chromium E2E 443/443 通过（运行先于后加的标签布局断言），随后含真实文本框不重叠断言的专题复测 4/4 通过。项目注册表共 106 个唯一主题 ID、高中数学 22 条。此前二次硬币批的真实线上证据保留在相应历史归档。

Production 与线上验证：源码提交 `4bbc40ed082cb6e13f5daeb6a110f5878e8bf494` 已推送；Cloudflare Pages `mathphysics-3d` 为 Production、`main`，部署 ID `6017cb35-f15c-483e-9429-77054b86144e`、Source `4bbc40e`，上传 110、复用 64（[部署别名](https://6017cb35.mathphysics-3d.pages.dev)）。正式域名线上专项首轮 3/4（1 次 `page.goto` 30 秒超时），串行复测 4/4；别名 4/4。两端 HTML、主 JS、三次硬币动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地构建相同：HTML `f3003bff7af4cfbd64a422893c46a95ffcfa0d47b61e58d1d8b539648870cd71`；主 JS `9864b49846e8dfc3badb1d9f5b673c05d2ea324567053caf45b539c24cdd256a`；动画 JS `d1450549354e0fd5098f394488cbcd3a958a2be3a379f89aab74510b94bd0e6a`。

## 最新草稿动画：高中数学两次独立公平抛硬币正面次数的二项分布 SVG
新增懒加载 `TwoFairCoinHeadsDistributionAnimation` 专属 SVG：将保留顺序的 `HH、HT、TH、TT` 四个等可能结果按正面次数 `X=0、1、2` 分成 `1、2、1` 三组，并在相应分组概率柱内展示结果；概率柱精确表示 `1/4、1/2、1/4`，并同步显示 `P(X=k)=C(2,k)(1/2)^2`。进度按分组高亮，不模拟实际抛掷或实测频率；动画区域可聚焦并支持键盘横向查看，窄屏页面不做页面级横向溢出，控件提供播放、暂停和重置。

可访问性与交互覆盖包括分组当前状态、概率和公式的 SVG 说明、键盘进度端点、播放/暂停/重置以及 320px 窄屏舞台滚动。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真实触控和读屏仍待完成。

测试记录：严格 TypeScript 通过；Vitest 初轮 180 个文件通过、2 个文件失败；1115 项测试通过、3 项测试失败，原因是历史全局计数断言仍为 104/20；修正后最终 183 个文件、1122/1122 通过。开发模式专题 E2E 4/4 通过；Production 构建通过；完整 Production 预览 E2E 439/439 通过、0 失败（含本专题 4/4）；线上专项和资源哈希尚未验证。项目总计 105 条结构化记录、高中数学 21 条；源码主题 ID 与内容覆盖索引实际核对 105/105。
部署与线上证据：本地构建源提交 `57e6dff6efe02bdf1c2ba7107fda7afabdec305b` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 按 `main` 执行直接上传，前两次在项目 GET 阶段因网络失败、未创建新部署；第三次 CLI 报告上传 109 项、复用 64 项并返回[部署别名](https://c2f5cb51.mathphysics-3d.pages.dev)。完整部署 ID、管理界面的 Production 状态和提交元数据尚未独立核实：部署列表查询及浏览器刷新因网络失败。独立网页提取（正式站加缓存避让查询参数及部署别名）均显示 105 个知识点和硬币分布目录项；这只是首页内容证据，不等于专题交互测试通过，也不等于逐文件哈希核验。线上 Chromium 专项：正式域名 0 通过、4 失败，别名 0 通过、4 失败；均在 `page.goto` 30 秒加载超时，故功能状态未验证。对两端各 `index.html`、`assets/index-Bz1jDfZl.js`、`assets/TwoFairCoinHeadsDistributionAnimation-C-iC9cZJ.js` 共六次 curl 检查均连接超时，HTTP `000`（非服务器 HTTP 状态），curl 退出码 28，线上 SHA-256 未获得、无法比较；待网络恢复后重测。用于比较的本地 Production SHA-256：HTML `1836db1d0c92dc77cd4e3c14ecb2ac06558ea8b408e84a7df7cecd6241a22625`；主 JS `a5413ea758ff196887a9c08865916880d38ed3fb08ba515042c246c32e3c0e28`；硬币动画 JS `6dbe61f2ace9ee74bfe2c78c237d64b9e63580eb9cd83cad44a192200e41e54e`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的理论方差与标准差 SVG 动画
新增懒加载 `FairTwoDiceSumVarianceAnimation` 专属 SVG：沿用 6×6 矩阵呈现 36 个保留顺序的骰面组合，并按和 `s=2,…,12` 展示 11 项 `(s−7)²P(S=s)` 加权平方差贡献。动画贡献进度严格按 11 项推进，逐项累计分子 `0→210`，终点显示 `Var(S)=210/36=35/6` 与 `SD(S)=√(35/6)≈2.415`；不模拟投掷或实测频率。主题保持 `draft`、`lastReviewed=null`，教材/学科人工审核、真机触控和读屏未完成。

测试记录：严格 TypeScript 通过；Vitest 181 个文件、1115/1115 通过；根路径 Production 构建通过；本专题 E2E 5/5 通过。完整 E2E 首轮 376 通过、59 失败，原因是旧首页总数 103 断言；修正后 435/435 通过。早期本专题 E2E 首次 1 通过、4 失败，原因是动画尚未完成就断言；修正测试等待进度到 100 后 5/5 通过。检查覆盖索引已增加该 ID，并核对为 104/104，其中高中数学 20 条。

源码构建提交 `55103ce194787922276529676065fc9f34512700` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 `dist`，Production、`main`，部署 ID `608abd91-4374-42bd-a58a-9b373a783c01`；上传 108、复用 64。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance) 与[部署别名](https://608abd91.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance)线上专项各 5/5、0 失败。六次 GET（两端各 HTML、主 JS、动画 JS）均 HTTP 200，SHA-256 完全匹配本地：`index.html` `64aca0ff746202f2dc1a792b812640a083b5bafa2f190066e6f608b92045d397`；`assets/index-DrgpHwdq.js` `66c686f132840f06fe8dce73706786c411098a349f4c68881a07e490ff0317d4`；`assets/FairTwoDiceSumVarianceAnimation-mGp790Y6.js` `06bc7714b6bfc637d0a0eb0686b716d62b82ce50c307072bb096055869f4135d`。部署元数据 Source `55103ce`；该构建源提交独立由本地建立，不仅据元数据推断。

## 已完成 Production 发布与线上验证：两枚公平六面骰点数和期望值 SVG 动画
新增懒加载 `FairTwoDiceSumExpectedValueAnimation`：左侧以 6×6 矩阵呈现 36 个保留顺序的骰面组合；右侧 11 个柱依次显示 `sP(S=s)=sN_s/36` 的加权贡献，并显示每一步的累计值。动画进度逐项将分子从 0 累加到 252、分母保持 36，终点读数为 `252/36=7`。贡献完成/当前/待计算以不同视觉状态区分；舞台提供含 11 项概率和贡献的 SVG 可访问描述，可聚焦并用左右方向键横向查看，320px 下页面无横向溢出。
组件测试 5 项覆盖 36 个结果、11 项精确分数、逐项累计、终点和可访问描述；专题 Playwright 5/5 覆盖 103/19 首页数量、草稿提示、贡献矩阵、Home/End 及半程累计、320px 键盘横移、播放重置和练习。全量 Vitest 179 文件/1104 项、严格 TypeScript、根路径 Production 构建与完整 Production 预览 E2E 430/430 通过。主题保持 `draft`、`lastReviewed=null`；真机触控、读屏与人工学科审核未完成。Production 已发布：Cloudflare Pages 项目 `mathphysics-3d`，环境 Production、分支 `main`，部署 ID `43a97093-4f4a-44a7-a66e-9239402e1f19`，正式域名 https://mathphysics-3d.pages.dev ，部署别名 https://43a97093.mathphysics-3d.pages.dev 。本次为直接上传，构建源提交单独记录为 `65c7427eee6ddb488129efa7d00a4ec56c286e6a`，不以部署元数据推断源提交。正式域名和部署别名的两骰期望专项 Chromium E2E 各 5 通过、0 失败；两域名上的 HTML、主 JS 和专属动画 JS 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：`index.html` `85c0470aada2604b18c0726eb49648ffbe33a74f5dd6dd2aa9cae658bbd9b347`；`assets/index-DF-f-DiM.js` `270f97ec44d2ad731f2302e8cff150414bc47ac8679b85f6978e177ccbebf437`；`assets/FairTwoDiceSumExpectedValueAnimation-D2atGrVm.js` `744a186c718fcbf99b1246b1b3b9346a29a970f354362e2cb398af913127b30a`。

## 已发布并完成线上验证：两枚公平六面骰点数和 CDF SVG 动画
新增懒加载 `FairTwoDiceSumCumulativeAnimation` 专属 SVG：以 6×6 矩阵呈现 36 个有序骰面结果，旁侧绘出 `F_S(x)=P(S≤x)` 的右连续阶梯；阈值 2–12 共 11 个点标出累计计数和精确概率。进度控件确定性地浏览已枚举结果，播放、暂停和重置不涉及随机投掷。SVG 辅助描述、读数与当前阈值同步；320px 窄屏下页面不横向溢出，动画舞台可聚焦并由方向键横向查看。
模型和动画单测验证 36 个有序结果、阈值累计计数与概率、边界及 `NaN` 错误处理、阶梯可访问描述和交互状态。CDF 专项 Playwright 5 项覆盖首页 102/18 计数及草稿标记、36 项枚举与 11 个阈值、Home/End、320px 键盘滚动、播放暂停重置与练习；本地专项 5/5，完整根路径 Production 预览 425/425 通过。主题保持 `draft`、`lastReviewed=null`；课程/学科人工审核、真机触控及读屏未完成。来源：[OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)、[§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。
功能提交 `56a5204a7dc7b90ec718f00b5d1354b2d7c5befe` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `d0f3f3e2-9c60-4a46-8ebf-477ef889adb0`，分支 `main`、源提交 `56a5204`，上传 106、复用 64 个资源。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative) 与[部署别名](https://d0f3f3e2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative)线上专项各 5/5、0 失败；HTML、主 JS、CDF 动画 JS 两端六次 GET 全 HTTP 200，SHA-256 与本地构建匹配：HTML `e44b7eb26927b1a9bcd435d8dc79f16a3e1a59512716df7f04e038dafd4421bc`；主 JS `e4dfead1992bf1310b940adb57b43d70caa81b8d77261ef11018eed61c3d99e0`；动画 JS `bc6616057e96dc1f720794a63c4e7837de48af89077ee8029205136711af47bb`。

## 已发布并完成线上验证：两枚公平六面骰点数和分布 SVG 动画
新增懒加载 `FairTwoDiceSumDistributionAnimation` 专属 SVG：左侧 6×6 网格逐格表示保留顺序的 36 个等可能有序结果 `(D₁,D₂)`，用 2–12 的点数和联动高亮；右侧显示 11 根概率柱，精确概率由结果数除以 36，峰值 `P(S=7)=6/36=1/6`，两端 `P(S=2)=P(S=12)=1/36`。进度控件只按确定规则浏览和归类既有结果，不采样、不模拟掷骰、不显示实测频率。视觉和文字明确公平、独立前提。
模型与 SVG 单测覆盖 36 个互异有序结果、各和的计数与精确概率、归一化和对称性、进度边界及可访问描述。Playwright 专项 5 项覆盖首页计数与草稿状态、36 项枚举及 11 项分布、Home/End 累计端点、320px 窄屏无页面横溢出和键盘浏览、播放暂停重置及练习。主题仍为 `draft`、`lastReviewed=null`；学科/教材人工审核、真机触控和读屏尚未完成。全量 Vitest 175 文件/1085 项与完整根路径生产预览 E2E 420/420 通过；正式域名与部署别名线上专项均 5/5、0 失败。来源：[OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)、[OpenStax Introductory Statistics 2e §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。保留既有 Zod 注释位置和大分块警告。
功能提交 `31556f1d8cc5e1e69216aa3f0ce39fb1b1259936` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `5832e32a-bdc5-428b-a174-506fc29ddf3e`，分支 `main`、源提交 `31556f1`，上传 104、复用 64 个文件；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution) 与[部署别名](https://5832e32a.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution)专项各 5/5。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建一致：HTML `2a9e31f1b055acae2795dc617f56d43e2a5988e9bd77edfe21747f5dfa2ec7c5`；主 JS `157ea3483b50921defe5537bae4a6bbb9178be5c13a4d953474d29c86ef391f7`；动画 JS `a324ae634c040538a26c2e6ed532b055072599137e0fc1513daeafd4128aab48`。

## 已发布并完成线上验证：公平六面骰离散随机变量方差与标准差动画
新增懒加载 `FairDieVarianceStandardDeviationAnimation` 专属 SVG，按六个面显示 `P(X=x)=1/6`、偏差 `x−μ`、平方偏差及加权贡献 `(x−μ)²P(X=x)`；播放进度逐项累计至 `Var(X)=35/12≈2.9167`（点数²），末端显示 `σ=√(35/12)≈1.7078`（点数）。解释文字区分理论分布量与有限样本估计，且明确不模拟随机掷骰、不声称正态分布或 68% 规则。

动画组件单测核对六项贡献、完整量值与单位、进度变化和可访问描述；Playwright 专项 5 项覆盖首页计数与草稿主题、六项权重、Home/End 累计、320px 窄屏键盘横移、播放暂停重置及练习。主题 `draft`、`lastReviewed=null`；教材/学科人工审核、真机触控和读屏未完成。全量 Vitest 173 文件/1075 项、完整根路径预览 E2E 415/415 通过；正式域名与部署别名专项各 5/5。
提交 `15466f75819985091421e36079f85f849e316543` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `161bbb51-38f4-40ea-8085-8d867b768595`，分支 `main`、源提交 `15466f7`，上传 104、复用 63 个文件。正式页 [主题链接](https://mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)和[部署别名](https://161bbb51.mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 匹配本地 Production 构建：HTML `18da2ea2e659a0114036595ed8775821f090e1a390f8e73d7b2b5ffdc0aee57e`；主 JS `69e20f0c9e06dda7672a072b87fd703169921447fc8befe652df2196e00e0b1e`；动画 JS `c1b4ded8e0cff5c0646fef65867ebec7f8293c5eac2cfcffd49e0c67fae2af40`。

## 已发布并完成线上验证：高中数学公平六面骰离散随机变量期望值动画
新增懒加载 `FairDieExpectedValueAnimation` 专属 SVG：按 `1,2,3,4,5,6` 六种等可能结果逐项显示 `x`、`P(X=x)=1/6` 与贡献 `xP(X=x)`，再逐项累加到 `E(X)=21/6=3.5`。画面明确 `3.5` 仅为长期理论平均，单掷不会得到该数，有限次不保证平均值恰为 `3.5`；播放是确定性的理论累加，不是随机投掷模拟或频率实验。

主题为 `draft`、`lastReviewed=null`；教材/学科审核、真机触控和读屏未完成。当前全项目 99 条结构化记录，其中高中数学 15 条。严格 TypeScript、Vitest 172 文件/1072 项、完整生产预览 E2E 410/410 均通过；正式域名和部署别名线上专项各 5/5、0 失败。构建保留既有 Zod 注释及大分块警告。定义和解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；公平骰为项目自建示例，不据此声称中国教材映射。
提交 `66274a6f55b2dd736f62cc37da883cb805a0fa0b` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 `ba0f4e95-8243-4463-9674-83fe5e823dbf`（分支 `main`、源提交 `66274a6`；上传 0、复用 166 个文件）；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)与[部署别名](https://ba0f4e95.mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)专项各 5/5。首次尝试 `32fb2854-8744-42c2-a347-b91d14198fac` 为 Failure、错误为 Unknown internal error，别名 HTTP 404；确认未替换正式站后重试成功。两端 HTML、主 JS、动画 JS 六次 GET 全部 HTTP 200，SHA-256 与本地构建匹配：HTML `95592bee34a8b748051d3fd39e0bdddd66b5d61baa3e0391c3c1ba06678c1b0b`；主 JS `43d6239aba67283ec976e68d6c2122a60799a91cc77bb9cf444f58fd75cdc45d`；动画 JS `8f649614d6d76b0d0233e6ecd7434dab061a1f1c13d4dc6ec7e86a36b81e863b`。

## 已发布并完成线上验证：独立公平硬币投掷的四结果 SVG
新增懒加载 `IndependentEventsCoinTossesAnimation`：2×2 网格显示 HH、HT、TH、TT，标识 A、B 及交集，联动集合和精确概率读数；白色描边按播放进度浏览既有结果，不采样、不模拟频率。舞台区域可聚焦和水平滚动，SVG 有含公式与当前结果的可访问名称。专项覆盖首页数量与草稿、事件成员、概率和假设、进度端点、320px 键盘滚动、播放暂停重置及练习。数学依据：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)、[§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) 与 [§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability)。来源用于核对样本空间、独立判据与乘法规则，不证明中国教材年级映射；A/B 组合为项目自建例子。
主题仍为 `draft`、`lastReviewed=null`；教材映射、教师/学科人工审核、真机触控及读屏未完成。最终严格 TypeScript、Vitest 171 文件/1069 项、根路径 Production 构建、完整生产预览 Chromium E2E 405/405 均通过；基础线上专项两端各 6/6，键盘/窄屏新增专项 4/4，覆盖 320–414px 页面横溢出、舞台方向键滚动、进度滑块、播放/暂停/重置键盘操作。测试维护未改 SVG 或应用逻辑。保留既有构建警告。
功能提交 `df08684` 与窄屏键盘回归提交 `7b55bff` 已推送至指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。最新 Cloudflare Pages Production 部署 ID `3e109613-c443-4b3d-987e-9de4e5d91176`，分支 `main`、部署标记 `7b55bff`；仅测试/档案变更，应用 bundle 不变。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses) 与[最新部署别名](https://3e109613.mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses)线上专项各 10/10、0 失败。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地构建一致：HTML `521a98e8c07e7fadd2a01c5f4e64d6d5232266dd801d35d4fc2134182d3eeb15`；主 JS `7b689ffdf07dc87f9a3c4016ad23ff31d24685c6d9d10455c00e3a4e34ad999d`；动画 JS `9f9f39316092f0d37efa1e17a5dde07c567469476d855663f9ed6b78ea14ccf5`。

## 已发布并核验：高中数学无放回抽球条件概率动画
新增懒加载 `SeniorConditionalProbabilityUrnAnimation` SVG：逐项绘出 20 个“第一球、第二球”有序抽取结果，默认以首红为条件时保留并高亮 12 个条件结果，再强调其中 6 个首红次蓝成功结果；切换首蓝时更新为 8 个条件结果与 2 个成功结果。进度控制只移动当前结果边框，不改变条件概率读数；球身份和抽取顺序均可见。用数据标记暴露总体/条件/成功结果，舞台有可聚焦区域与可见键盘焦点，并在窄屏让图形区域水平滚动、页面本身不横向溢出。
专项 `e2e/senior-conditional-probability-urn.pw.ts` 共 5 项：首页总量与草稿状态；20/12/6 结果计数和概率读数；首蓝 8/2 与键盘按钮切换；320px 窄屏、区域焦点及左右键滚动；Home/End 首尾结果高亮且概率保持不变。严格 TypeScript、Vitest 169 文件/1064 项、根路径 Production 构建、新主题专项 5/5、完整生产预览 Chromium E2E 395/395 通过。提交 `cf86b05` 已推送；Cloudflare Pages Production 部署 ID `2313cb7b-1ddd-4d65-b678-1813a2155ad5`，源提交 `cf86b05`。正式域名与[部署别名](https://2313cb7b.mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)各 5/5 线上 Chromium 专项通过、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 与本地构建一致（HTML `d192677d363819ebf17a25a5cf33a7dc940db9a7601d21a651278842cefb0f56`；主 JS `82e22f397be5d2d23c67642caf53ba559af0d1d948f5ef6d0fd9aa21f700c02c`；条件概率动画 JS `63304bd5c3ffaad005af1fcae0ecdb74367a1374a2964983c03d6af407adea0f`）。主题保持 `draft`、`lastReviewed=null`；教材映射、学科审核、真机触控与读屏尚未核验。

## 已发布并完成线上验证：公平六面骰两事件并集动画
新增懒加载 `FairDieUnionAnimation` 专属 SVG，限定一枚公平六面骰的一次投掷，提供互斥非互补、互补、`A∩B={4,6}`、空 A 四组 A/B 预设。动画逐项显示 Ω={1,…,6}、A、B、交集与并集，并同步展示 `P(A∪B)=P(A)+P(B)−P(A∩B)`；只有六个结果公平等可能时才按个数除以 6，画面呈现理论枚举而非频率实验。参考：[OpenStax Introductory Statistics 2e §3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 与 [§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)，不用于中国教材映射。
主题仍为 `draft`、`lastReviewed=null`；中国教材映射、学科人工审核、真机触屏和读屏未完成。当前共 96 条结构化记录，其中高中数学 12 条。严格 TypeScript 检查、Vitest 168 文件/1060 项、根路径 Production 构建、新专题开发预览 Chromium E2E 6/6、完整生产预览 E2E 386/386 均通过；构建仍有 Zod 注释和大分块警告。
功能提交 `2f47402fa7f39e25e29f8b692dd4db84d3b46021` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages **Production** 部署 ID `f5460449-cf01-4b0d-9994-508719df39b1`，分支 `main`、源提交 `2f47402`，共 163 项资源：上传 99 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)；[部署别名主题页](https://f5460449.mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)。正式域名和别名的线上 Chromium 专项各 6/6 通过、0 失败；两端 HTML、主 JS、并事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `fdcd16e6d72e1ba7fba28fb0a50b92ee4e64c97f45367ff1b4c54348c8f90e8e`；主 JS `ebcc95f67cbcd454264ca9b847e5d48e323ff96f42d7c5b04a6829037f301318`；动画 JS `f29bdfe6e0a50de116de63ad8517231d6d864ac4a7e5e1e6f0981ae9b82c0613`。
## 最新动画回归批次：高中数学互补事件主题键盘与窄屏回归（已提交、已推送、已部署并完成 Production 线上验证）
仅新增 `e2e/senior-complementary-events-die-keyboard.pw.ts`，共 4 项：320px 页面无横向溢出、动画区键盘双向滚动与 Tab 顺序；用 Home/ArrowRight/End 验证阈值 1/2/6、补事件概率及六结果互斥覆盖；360px 进度键盘与图形当前结果；Enter/Space 播放暂停、速度修改及键盘重置。未修改应用实现、数学内容、公式、课程映射或审核字段；主题仍为 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控与读屏仍待核。
此前专题生产预览专项 4/4 通过；本批严格 TypeScript、Vitest 166 文件/1043 项通过，根路径构建通过。一次全量生产预览 Chromium 运行报告 377 项通过、3 个旧固体压强测试失败，原因不明/可能为运行时与构建并行干扰；构建结束后不与构建并行的完整生产预览复测为 380/380 通过、0 失败，均为真实记录。项目当前 95 条结构化记录，其中高中数学 11 条；仍保留构建警告。功能测试提交 `b74b4982d4d049d93d581cfb159d38ca6e2015f3` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production（`main`）部署 ID `e7e41d80-1951-4a6e-a87b-4ef6316da012`，源提交 `b74b498`，162 个资源上传 0 个、复用 162 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://e7e41d80.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址线上 Chromium 键盘/窄屏专项各 4/4 通过、0 失败；两端 HTML、主 JS、补事件动画 JS 六次 GET 均 HTTP 200，原始 SHA-256 与本地一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。
## 最新批次：公平六面骰互补事件动画（已发布并完成 Production 线上验证）
新增懒加载 `ClassicalProbabilityComplementAnimation` 专属 SVG，展示一次公平六面骰投掷的 Ω={1…6}、阈值 k∈{1,…,6}、事件 A={x≥k} 与补事件 Aᶜ={x<k}；A 与 Aᶜ 不交且并集为 Ω，默认 k=5，k=1 显示空补事件。读数同步显示 P(A)=(7−k)/6、P(Aᶜ)=(k−1)/6=1−P(A) 及事件集合；明确等可能计数仅适用于公平骰，补事件恒等式适用于一般概率模型。范围不扩展偏骰、条件概率、多次投掷、独立性或复合试验。来源：[OpenStax College Algebra 2e §9.7](https://openstax.org/books/college-algebra-2e/pages/9-7-probability)（文字支撑补事件与总概率，标准式据文字推导）及 [OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)（公平骰与等可能计数），不用于中国教材年级映射。主题仍为 `draft`、`lastReviewed=null`；教材映射、教师/学科人工审核、真机触控与读屏检查待完成。

最终修正文案后严格 TypeScript 通过；Vitest 166 文件、1043/1043 项通过；根路径构建、完整生产预览 Chromium E2E 376/376、新专题 6/6 均通过。前轮 6 项旧测试失败系错误数值替换（小数乘法、压强、电能、声强、液体压强练习），校对公式后恢复正确测试值，未改旧实现。构建保留 Zod 注释位置警告及 >500kB 分块警告。功能提交 `27d31f70686a9a116232a3815dd5cdb1e5a06db2` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 正式 Production（`main`）部署 ID `77cfa8af-e9e5-4da6-a7c0-a14aabf0883a`，源提交 `27d31f7`，162 个资源中上传 99 个、复用 63 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://77cfa8af.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址 Chromium 专项各 6/6、0 失败；两端 HTML、主 JS、补事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均与最终本地构建一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。下一批为补事件主题的键盘、窄屏专项增强。

## 已发布并完成 Production 线上验证：公平六面骰古典概率动画
新增懒加载 `ClassicalProbabilityDieAnimation` 专属 SVG，展示六个骰面及等可能样本空间；阈值 k=1…6 改变事件 A={x:x≥k}，绿色标示全部有利结果，金色边框随逐结果进度移动。读数同步列出样本空间、事件集合、有利结果数/总数和既约概率；动画区域可聚焦并水平查看，SVG 提供事件、概率与当前进度的可访问名称。界面明确：只有结果等可能时才可用有利结果数除以总数，图示是理论枚举而非实测频率。数学来源：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)。主题仍为 `draft`、`lastReviewed=null`；教材映射、教师/学科审核、真机触控与读屏检查待完成。

严格 TypeScript、Vitest 165 文件/1033 项、根路径构建、本地动画专题 6/6、完整生产预览 E2E 370/370 均通过；动画注册和内容索引核对 94/94。功能提交 `c4995c58391d2e97b81a1d2b98033bd982ef36d5` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并部署至 Cloudflare Pages Production（分支 `main`）。部署 ID `aab8d913-9cf2-4410-ae00-545aca111d7e`，源提交 `c4995c5`，部署别名 `https://aab8d913.mathphysics-3d.pages.dev`；本次部署资源 97 个，其中复用 63 个、实际传输 34 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die](https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)；[部署别名主题页](https://aab8d913.mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)。正式域名和部署别名的线上 Chromium 概率专项各 6/6 通过、0 失败。两端 HTML、主 JS、概率动画 JS 的六次 GET 全部 HTTP 200，SHA-256 均与本地 Production 构建一致：HTML `5dc275393e00f85dfb0816cad2160203726385a7d8d73a66914bc385f7722861`；主 JS `6f7d2ae6d62477ce3f0871aa6e65dc0629f0caac8672917267c77cced1a6a14d`；概率动画 JS `507883d4cc44b2a99a78c1bfb5a15aa2275b3a91168f4d72b51a6b6e454adc31`。

## 已发布并完成 Production 线上验证：二次函数导数专题键盘回归
仅新增 `e2e/senior-quadratic-secant-tangent-derivative-keyboard.pw.ts` 三项测试：核对真实 Tab 次序、步长从负侧跨过 0 至正侧时的差商、割线与 Q 点及 SVG 可访问说明联动；检查 360px 窄屏横向查看、播放暂停、速度、进度与重置。未改应用实现、数学内容、公式、课程映射或审核字段；主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控及读屏仍待完成。

严格 TypeScript 检查通过；Vitest 163 文件、1022/1022 项通过；根路径 Production 构建通过；本地键盘专项 3/3、完整根路径生产预览 Chromium E2E 364/364 通过。构建保留既有 Zod 注释及大分块警告。已推送至 `main`，并部署至 Cloudflare Pages Production（`main`）：部署 ID `6e5582df-e744-4f6d-98b8-7e6e9219d74d`，别名 `https://6e5582df.mathphysics-3d.pages.dev`，源提交 `5686f67`；本次上传 0 个文件、复用 159 个。正式域名 `https://mathphysics-3d.pages.dev` 与部署别名各运行键盘专项 3/3 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次浏览器 GET 均 HTTP 200，且与本地 Production 构建 SHA-256 一致：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；导数动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：二次函数割线趋近切线动画
`senior-quadratic-secant-tangent-derivative` 使用懒加载的 `QuadraticSecantTangentAnimation` 二维 SVG：切点 a 滑块 −4…4、步长 h 滑块 −2…2，显示抛物线、点、割线、切线及相应读数；播放展示 h 趋近 0。h=0 显示极限目标，不计算或声称存在差商。有限滑块和图窗仅用于演示。数学来源：[OpenStax Calculus Volume 1 §2.1](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) 与 [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)；主题仍为 `draft`、`lastReviewed=null`，教材与年级映射、教师/学科审核、真机及读屏检查待完成。

本地验证：严格 TypeScript 检查通过；Vitest 163 个文件、1022/1022 项通过；根路径 Production 构建通过；导数专题专项 5/5、完整根路径生产预览 Chromium E2E 361/361 通过。构建保留既有 Zod 注释及大分块警告。功能提交 `9a66c8feeb62c326e426228285817f9fd4c17ed1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5d54b7f5-981d-4adc-a70a-906c75453d8b`，分支 `main`，源提交 `9a66c8f`；上传 96 个文件、复用 63 个。 [正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)和[部署别名主题页](https://5d54b7f5.mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)的线上 Chromium 专项各 5 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次 GET 均为 HTTP 200，且 SHA-256 与本地构建匹配：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：高中数学抛物线标准方程与焦点专属动画
新增 `senior-parabola-standard-form` 的专属二维 SVG 动画，源码主题位于 `src/data/senior-math/parabola.topic.ts`：以 `p>0` 演示顶点在原点的水平向右 `y²=4px`（焦点 `(p,0)`、准线 `x=-p`）和竖直向上 `x²=4py`（焦点 `(0,p)`、准线 `y=-p`），联动显示参数点、焦点、准线及到焦点/准线等距关系。有限参数、图窗和两种正向开口仅为示教范围，不代表一般定义；不覆盖平移、旋转、其他开口方向或一般二次曲线。数学来源为 [OpenStax College Algebra 2e §8.3 The Parabola](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)。主题仍为 `draft`、`lastReviewed=null`，教材映射及教师、学科人工审核待完成，自动测试不能替代真机触控及读屏检查。

当前全项目 92 条结构化记录，其中高中数学 8 条；源码主题 ID 与动画覆盖归档已核对 92/92。模型组件专题 17/17。严格 TypeScript 检查、Vitest 161 个文件/1012 项、根路径 Production 构建、抛物线本地专项 6/6 及完整根路径生产预览 E2E 356/356 均通过。Cloudflare Pages Production 部署 ID `2c25f822-1339-4e77-b489-4c942e222149`，分支 `main`、源提交 `206ccb7`；正式域名和[部署别名](https://2c25f822.mathphysics-3d.pages.dev/#/topic/senior-parabola-standard-form)线上专项各 6/6、0 失败。两端 HTML、主 JS、抛物线动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地构建一致：HTML `ce7ccd498f5ce1b68753ef145c6b3e7fcba67bef865dc73607d24d2ecf9fc73f`；主 JS `2d5c7919a5b438ba4399bd63cf87035c126aecc62aec6df6919589c754bc06d1`；动画 JS `988979b6e48b0f51e472aeaabfbcd6ae2cb3854c8b7b6c30c8b1c7b236de47d3`。自动化不替代真机触控、屏幕阅读器或教师/学科人工审核。下一有界专题为二次函数 y=x² 的割线、切线与导数。

## 已发布：高中数学双曲线标准方程与焦点专属动画
新增 `senior-hyperbola-standard-form` 的专属二维 SVG 动画，源码主题位于 `src/data/senior-math/hyperbola.topic.ts`：独立调节半实轴 a 与半共轭轴 b，切换水平/竖直实轴及左/下、右/上分支，联动显示标准方程、焦点、渐近线、c 与 `|PF₁−PF₂|=2a`。动画仅绘制有限参数曲线片段；a、b 的 1–5 整数控件是演示范围，不代表一般双曲线定义。数学来源为 [OpenStax Precalculus 2e §10.2 The Hyperbola](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)。主题仍为 `draft`、`lastReviewed=null`，教材映射及教师、学科人工审核待核，自动测试不代替人工学科审核。

当前全项目 91 条结构化记录，其中高中数学 7 条；源码主题 ID 与动画覆盖归档已核对 91/91。Vitest 159 个文件/1000 项全部通过，根路径 Production 构建通过；完整根路径生产预览 E2E 350/350、双曲线本地专项 6/6 通过。下一小批次为“抛物线标准方程与焦点”。

Cloudflare Pages **Production** 部署 `af784a89-51ca-4de4-aa92-25511fda83bb`，分支 `main`，本地构建源提交 `410e99c942b04cf09f3d2db56fd3a0c0b0c7a30a`，推送至公开仓库 `sincalaway/MathPhysics-3D`。正式域名 [主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)与[部署别名主题页](https://af784a89.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)各 6/6 项线上 Chromium 专项通过（0 失败）。两端 HTML、主 JS、双曲线动画 JS 共六次 GET 均 HTTP 200，且 SHA-256 与本地根路径构建一致：HTML `30c5d18ac6371ae51bc43cb38383a1fabf6167bea03099a2afe202cb522bbbcf`；主 JS `f41e8054fdb967ba0df925d3845b01fa95812d8e2e73dee27f06056c9894fd41`；动画 JS `24744723fee823b639c97e115f9298a3bf7c50d09abb03f59c66b4ead83ea44e`。上述自动化不替代真机触控、屏幕阅读器或教师/学科人工审核。

# 动画覆盖清单
## 已发布：高中数学椭圆标准方程与焦点专属动画
新增懒加载 `EllipseStandardFormAnimation` SVG：短半轴滑块 b=1…5、水平/竖直长轴切换、参数点播放与重置，联动标准方程、顶点、焦点、c 和 PF₁+PF₂≈2a 读数；b=a 时不重复绘制重合焦点。修正竖直椭圆短轴端点标签位置；读数随播放变化不再作为高频 `aria-live` 内容播报。测试覆盖默认值、方向切换、圆边界、b=1 两向焦点、焦点距离和、标签坐标、320px 窄屏和键盘控制。

严格 TypeScript 通过；Vitest 157 文件/990 项通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；完整生产预览 Chromium E2E 344/344 通过，椭圆本地专项 6/6。功能提交 `d4bc557e189b2b48fcec4657c35ad07c60c54b8a` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a89f6991-926f-41d4-bb9d-70c7ce719d5f`，源提交 `d4bc557`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-standard-form)、[部署别名主题页](https://a89f6991.mathphysics-3d.pages.dev/#/topic/senior-ellipse-standard-form)）。两端 HTML、主 JS、椭圆动画 JS 共六次 GET 均 HTTP 200，SHA-256 与本地根路径构建一致：HTML `325af97b3e486ff6d2650b6f9dff3288bf05db3aff97f51dca6591fc41286329`；主 JS `bdcaa8c4dd64e70e39a3da8765e8d668854d377055cec94caedac849d86f78c6`；动画 JS `ab1cd12929539b53ba7a4903f286f82e164f1ef474579520995a1799224d7aa3`。正式域名和部署别名线上专项各 6/6；课程映射、人工学科审核、真机及读屏检查待完成。

## 已发布：高中数学复数的代数形式与复平面专属动画
新增懒加载 `ComplexPlaneAnimation` SVG：复数 `z=a+bi` 以点 `(a,b)` 呈现在实轴/虚轴坐标系上，控制实部与虚部系数，联动显示共轭点 `(a,−b)`、模长、分类说明和示例。默认 `3+4i` 显示共轭 `3−4i`、模长 5；虚部明确显示为系数 b。零复数、纯实、纯虚和一般复数分别呈现；整数滑块 −5 至 5 只是交互演示范围，非整数模长读数标“≈”。

严格 TypeScript 通过，Vitest 155 个文件/978 项通过，`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过，完整根路径生产预览 Chromium E2E 338/338 通过；复数专项本地 4/4，正式域名和部署别名线上各 4/4。功能提交 `80731a973e735ac7224b92bdabf79bfab787103f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3e4351f7-e0be-4693-8e90-adef189ef9b5`、源提交 `80731a9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-complex-plane)，[部署别名主题页](https://3e4351f7.mathphysics-3d.pages.dev/#/topic/senior-complex-plane)）。两端 HTML、主 JS、动画 JS 共六个 GET 均 HTTP 200，SHA-256 匹配本地构建（HTML `ce775a95bbb6cf2602caccd67360e682049a3eef7f6003863ab640d33674361f`；主 JS `bae962abdd1528dcf1b3c21ed37a1feb501e4841e8d171800f3f4e6384aa58eb`；动画 JS `0d942cf08cde945f210de2c8984d82c82454142d0f60136b1f459030b9264696`）。该主题仍为 `draft`，课程映射、教师/学科审核、真机及读屏检查待完成。

## 已发布：高中数学平面向量数量积专属动画
新增 `PlaneVectorDotProductAnimation` 二维 SVG 图：四个分量滑块、坐标轴与两条向量箭头，以及实时分量、点积、模长、夹角和关系判断。默认 u=(3,2)、v=(−2,3)，点积为 0、夹角 90°。每个非零向量各自绘制方向箭头；只有两个向量均非零才判定垂直。零向量不画箭头，角度显示未定义且不判为垂直。对非整数长度/角度用“≈”，特殊角用等号；动画区域可聚焦并用方向键横向查看。
本地验证：严格 TypeScript 通过；Vitest 153 文件/965 项通过；`VITE_BASE_PATH=/ npm run build` 通过；完整根路径 Production 预览 E2E 334/334 通过，其中 `senior-plane-vector-dot-product` 专项 4/4（正交默认值、正负点积与方向、零向量、非整数近似读数、控件和窄屏键盘）。

功能提交 `10c3b94383a23ce9353acad005dbf30afe35d351` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages 部署 ID `5bbee5b9-9fc6-40df-9045-2b9ff2aa1b89`，环境 Production、分支 `main`、源提交 `10c3b94`，154 个文件中上传 91 个、复用 63 个。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-plane-vector-dot-product)和[部署别名主题页](https://5bbee5b9.mathphysics-3d.pages.dev/#/topic/senior-plane-vector-dot-product)的向量专项 Chromium 各 4 通过、0 失败。两地址的 HTML、主 JS、向量动画 JS 共六次 GET 均为 HTTP 200，SHA-256 分别与该提交的本地根路径构建一致（HTML `813e3c5507c46100d0f62fbd4571d283ff18fecf8f622dfd11d0d2c4e2c3c8f7`；主 JS `390d44f1024cb2ec1d3ebf82ad181a3fef342e19236c5e066f0366e633ea69b1`；动画 JS `2fbc6ae0df2b9d3799bf18ed51ddf4091301f0d1f48f9a9737728f252d34a62b`）。既有 Zod 注释和大分块构建警告保留；自动测试不代替教师/学科审核、真机或屏幕阅读器检查。


## 已发布：高中数学指数函数增长与衰减
扩展原有 `senior-exponential-function-growth` 主题（保留旧链接）：交互式 SVG 演示底数 0.25、0.5、0.75、2、3、4 的增长或衰减曲线与动态点，离散按钮不允许选择 1；a>1 严格递增，0<a<1 严格递减，所有曲线满足 y(0)=1、y>0。x∈[−2,2]、y∈[0,20] 仅为图窗；四舍五入的读数以 ≈ 和可访问名称“约”标识。来源继续参考 [OpenStax 指数函数图像](https://openstax.org/books/college-algebra-2e/pages/6-2-graphs-of-exponential-functions)，不用于中国年级映射。
严格 TypeScript 通过，Vitest 151 文件/956 项通过，根路径 Production 构建通过，完整生产预览 Chromium E2E 330/330 通过；指数专项 5 项覆盖增长及衰减坐标、六个底数、近似标记、键盘选择、播放暂停、速度与重置及 320px 窄屏。功能提交 `9552595417310ea810ab23197194b42e19a1af21` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 直传 Production，界面标记环境 Production、分支 `main`，部署 ID `afd06d7d-3d98-462f-ac78-67d756412816`；本地构建来源 `e98e99adb7440261eefab25a926c20251ed05398`，此次直传界面未提供源提交。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-exponential-function-growth)和[部署别名主题页](https://afd06d7d.mathphysics-3d.pages.dev/#/topic/senior-exponential-function-growth)经独立 GitHub Actions 网络复验，两个地址的 HTML、主 JS 和指数动画 JS 共六次 GET 均为 HTTP 200，Chromium 线上专项各 5 通过、0 失败；两地址的上述文件原始 SHA-256 均与本地 Production 构建一致（HTML `3480658103b173ab9ec6860530470b4ed7a6cb936a9a1233869eab3caa9a0d13`；主 JS `a751963668142368b5ea60a37152cc8142f5c34e63cb02a0de0a805cbc8a8ff9`；动画 JS `e1997ecb78c379f72433bbb97c9f7f8b0fdfbcc34063b78a396579e17e6dd65e`），[验证运行记录](https://github.com/sincalaway/MathPhysics-3D/actions/runs/47475466586)。此前本地网络验证分别为 4/5 和 1/5，其余项由于 `page.goto` 超时而未通过；多次 TLS 重试仍超时，不代表站点在其他网络不可用。主题仍为 `draft`、`lastReviewed=null`，教材映射和教师/学科专家审核待完成；自动测试不等同于学科审核、真机或屏幕阅读器检查。既有 Zod 注释和大分块警告保留。

## 历史批次：高中数学指数函数增长图像
新增高中数学主题 `senior-exponential-function-growth`：以专属 SVG 曲线和动态点展示 y=aˣ，滑块提供底数 2、3、4，播放进度覆盖 x∈[−2,2]，图中纵轴 0–20；动画只演示增长，不覆盖 0<a<1 的衰减。一般指数函数条件为 a>0 且 a≠1，图窗和离散底数不是一般定义的限制。包含示例、练习、教育部课程标准通知与 [OpenStax 指数函数图像](https://openstax.org/books/college-algebra-2e/pages/6-2-graphs-of-exponential-functions)参考，后者不用于中国教材年级映射。
新增键盘及窄屏专项 5 项，核对图形坐标、边界、底数、读数和播放暂停重置；调整既有测试中的首页总数为 87。严格 TypeScript 通过，Vitest 151 文件/956 项通过，根路径 Production 构建通过，完整生产预览 Chromium E2E 330/330 通过。功能提交 `acb6361faab457942e4b35e09fb57f68bb7f833f` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 直传 Production，环境 Production、分支 `main`，部署 ID `373503ba-ca83-4853-8684-04e61b1a00f5`；本地构建来源 `34bde1075beb8e71455fe52149f630b50f63be6b`，此次直传界面未提供源提交。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-exponential-function-growth)及[部署别名主题页](https://373503ba.mathphysics-3d.pages.dev/#/topic/senior-exponential-function-growth)均 HTTP 200，线上专项各 5/5 通过。两端 HTML、主 JS、指数动画 JS 的 SHA-256 均与本地构建一致（HTML `8406249048207bd0e722c49cdfe09bb139657c352574f134f6f0b862ec7340dc`；主 JS `c95036ea874e9c926f674aba9739acc1c09e33b227400c993bcd177779ff116f`；动画 JS `57514348aa488faacf411fe5f58289c53a8e22fea33f01c360a09b38d43d8df0`）。全项目现有 87 条记录，其中高中数学 3 条；此主题仍为 `draft`、`lastReviewed=null`，教材映射和教师/学科专家审核待完成。自动测试不等同学科审核、真机或屏幕阅读器检查；构建保留既有 Zod 注释及大分块警告。
## 已发布：高中数学等差数列键盘回归
新增 `e2e/senior-arithmetic-sequence-keyboard.pw.ts` 三项键盘回归：检查 320/390px 无页面级横向溢出、图形区域方向键滚动及真实 Tab 顺序；检查首项、公差、项数和进度的键盘边界，核对五项数列中间柱、首末配对及前五项和；覆盖键盘播放、暂停、调速和重置。未修改应用实现、数学内容、公式或课程审核字段，主题仍为 `draft`、`lastReviewed=null`，课程映射和学科审核待核；自动测试不等于学科审核。
严格 TypeScript 检查通过；Vitest 151 文件/954 项通过；根路径 Production 构建通过；完整生产预览 Chromium E2E 325/325 通过（包括专项 3/3）。测试提交 `25d8cd446a1330b35a5f83e3c753fced92afd359` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 直传 Production，环境 Production、分支 `main`，部署 ID `87669049-6bb5-478c-add5-72745b541e58`；本地构建来源 `6c54b227950145f313df58aa4c6dd6ccab3e6009`，此次直传界面未提供源提交。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-arithmetic-sequence)及[部署别名主题页](https://87669049.mathphysics-3d.pages.dev/#/topic/senior-arithmetic-sequence)均 HTTP 200，线上专项各 3/3 通过。两个地址的 HTML、主 JS 和等差数列动画 JS 的 SHA-256 分别与本地构建一致（HTML `6f5ad81199109c3fb5a506895f8b2e3ed820d30c9c51f90fba0c234ce12eb3f1`；主 JS `4afdc5523182bda1a95e5d752d20b26dbc3ee49738dac508278493f5724779c9`；动画 JS `c5d2339427dd8bbe52f0b2b915263f907129848bdc1541c532d6acbcf5ff9257`）。既有 Zod 注释和大分块警告保留，自动测试不代替真机或屏幕阅读器检查。

## 已发布：高中数学单位圆键盘回归

新增 `e2e/senior-unit-circle-trigonometry-keyboard.pw.ts` 三项浏览器回归：在 320px 窄屏检查无页面横向溢出、具名图形区域的 Tab 焦点和左右键横移，以及播放、重置、速度、进度与目标角度控件的 Tab 顺序；通过键盘核对 0°、90°、180°、360° 的正余弦读数、SVG 可访问名称和正弦曲线动态点坐标；另覆盖 Enter/Space 播放暂停、调速、进度和重置。未修改应用实现、数学内容、公式、课程映射或审核字段；该主题仍为 `draft`、`lastReviewed=null`，需教师或学科专家审核。

严格 TypeScript 检查通过，Vitest 151 文件/954 项通过；根路径 Production 构建通过，增强曲线坐标断言前的完整生产预览 Chromium E2E 322/322 通过，增强后的单位圆生产预览专项 3/3 通过。测试提交 `d80c6e47b0ce947488752ce0403c7f10633354ec` 与补充断言提交 `84b689d4dad27408231ef2457dbee807abde8aa3` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 直传 Production，仪表板标记环境 Production、分支 `main`，部署 ID `5134463c-5981-4fee-846c-a9886af40a96`；本地构建来源为提交 `4d74cc6508c65dd480bb1b6b54a1b407a3d95902`，Cloudflare 此次直传界面未提供源提交。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-unit-circle-trigonometry)及[部署别名主题页](https://5134463c.mathphysics-3d.pages.dev/#/topic/senior-unit-circle-trigonometry)均可访问，各通过线上专项 3/3。正式域名及别名的 HTML、主 JS、单位圆动画 JS 的 SHA-256 分别与本地构建一致（HTML `6f5ad81199109c3fb5a506895f8b2e3ed820d30c9c51f90fba0c234ce12eb3f1`；主 JS `4afdc5523182bda1a95e5d752d20b26dbc3ee49738dac508278493f5724779c9`；动画 JS `4c72963d7ba31b190f7e960efa94d930dda697942144fcb7e3498da9de31d73b`）。构建仍有既有 Zod 注释和大分块警告；自动测试不替代真机、屏幕阅读器或人工学科审核。下一项继续高中数学等差数列键盘回归。

## 最新已发布批次：初中物理竖直上抛下降阶段键盘回归

仅新增 `e2e/junior-vertical-upward-descent-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；用键盘推进至下降中点和返回抛出高度端点，检查下降时间与总时间、位移、有符号负速度、向下速度箭头及 SVG 可访问描述，并以 Home/End 覆盖初速度和重力加速度边界；另一流程覆盖 Enter/Space 播放暂停、键盘调速和恢复默认参数。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 319/319 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b8a815b02fa8256d1acab3e3a887a90492358a49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3f9f0db1-de3e-4ab4-86cb-0bb9b2913a61`，环境 Production、分支 `main`、源提交 `b8a815b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)、[部署别名主题页](https://3f9f0db1.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理竖直上抛键盘回归

仅新增 `e2e/junior-vertical-upward-throw-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；以键盘操作两参数并覆盖低/高边界，检查最高点时间、高度、零速度、仍向下的加速度、速度箭头消失、重力箭头方向及 SVG 可访问描述；另一流程覆盖 Enter/Space 播放暂停、键盘调速、最高点讲解进度及参数重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 317/317 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `dfca5c89e5ab6b57fe5b822e4f8e41cb7e305c82` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9de3e532-0bd1-4c7c-b855-5b1f6025cf43`，环境 Production、分支 `main`、源提交 `dfca5c8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)、[部署别名主题页](https://9de3e532.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理竖直自由落体键盘回归

仅新增 `e2e/junior-free-fall-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、讲解速度、进度、目标下落时间滑块的 Tab 顺序；用方向键及 Home/End 操作时间和进度，验证从 2.1 s 到 4 s、讲解 4/4、当前下落距离 78.4 m、速度 39.2 m/s、SVG 可访问描述与向下箭头/位置同步，并覆盖 0 s 时零距离、零速度及速度箭头不存在；另一流程覆盖 Enter/Space 播放暂停、键盘调速和回到 2 s 默认值。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 315/315 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8ecba69210faf16143bda14195f144547a7d0d49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d5c4a22c-230a-4c6a-8224-23ac3b376634`，环境 Production、分支 `main`、源提交 `8ecba69`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-free-fall)、[部署别名主题页](https://d5c4a22c.mathphysics-3d.pages.dev/#/topic/junior-free-fall)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理重力与质量键盘回归

仅新增 `e2e/junior-gravity-weight-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和现有播放、重置、速度、进度、质量滑块的 Tab 顺序；以方向键和 Home/End 操作质量滑块，检查同一物体在地球与月球上的质量保持一致、两处重力读数随质量同步变化、SVG 可访问描述和重力条形比例，覆盖 1 kg 与 10 kg 端点；另一流程覆盖 Enter/Space 播放暂停、键盘调速、4/4 讲解进度和默认值重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 313/313 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `71c137e25e15e275c529c5078caacc6e702fa99c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e6e58572-a9d8-44d6-9b41-66f004a2d9a4`，环境 Production、分支 `main`、源提交 `71c137e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)、[部署别名主题页](https://e6e58572.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理牛顿第三定律键盘回归

仅新增 `e2e/junior-newtons-third-law-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出、受力图可用方向键横移以及播放、重置、讲解速度、进度和力值滑块的 Tab 顺序；键盘将相互作用力从默认 20 N 调至 21 N、50 N 和 0 N，检查两力分别作用于 A、B、等大反向的读数与箭头、零力时箭头消失及 SVG 可访问名称；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和默认值重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 311/311 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8db6161a1670f5a60b009c5225ad88bf09212a13` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `75ff6286-fad1-4172-919b-832d97178781`，环境 Production、分支 `main`、源提交 `8db6161`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)、[部署别名主题页](https://75ff6286.mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理静摩擦力键盘回归

仅新增 `e2e/junior-static-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无横向溢出及质量、静摩擦因数、水平外力和方向控件的 Tab 顺序；用键盘调至最大参数，检查支持力 49 N、静摩擦上限 58.8 N、外力超限时不显示响应箭头、回到 58.8 N 的临界状态及 58.7 N 的静止平衡，验证力方向和 SVG 可访问名称同步；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和参数重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 309/309 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `03d383d81a83f0cdf5085a385138809ba8e0857d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b4f82ffd-9b97-42e3-a1b8-0904c22cc9bd`，环境 Production、分支 `main`、源提交 `03d383d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)、[部署别名主题页](https://b4f82ffd.mathphysics-3d.pages.dev/#/topic/junior-static-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理动摩擦力键盘回归

仅新增 `e2e/junior-kinetic-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验页面无横向溢出及质量、动摩擦因数和滑动方向控件的 Tab 顺序；键盘调参并反转方向，检查支持力、摩擦力大小/方向、力箭头和 SVG 可访问名称同步，覆盖零摩擦无箭头边界；另一流程覆盖讲解进度端点、Enter/Space 播放暂停、速度控制和参数重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 307/307 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `02d1c1e0ead738fa58bf3845533f78c315d954c8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ccc87266-2580-4777-a96e-09fe0af4fdf1`，环境 Production、分支 `main`、源提交 `02d1c1e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)、[部署别名主题页](https://ccc87266.mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 更早批次：初中物理滑轮组键盘回归

仅新增 `e2e/junior-pulley-system-keyboard.pw.ts` 两项有界键盘回归：核对 320px 窄屏示意区的键盘横移和控件 Tab 顺序；键盘选择奇数/偶数承重绳段、重力与高度边界，验证拉力、拉绳方向和距离、机械优势、功、效率及 SVG 可访问名称；另一流程覆盖进度端点、播放暂停与默认值重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 305/305 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `543ffde5ad97cde5069717aa1ef86eacfefd95c1` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b35886c6-898b-4739-aa6f-92d462cc3506`，环境 Production、分支 `main`、源提交 `543ffde`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-pulley-system)、[部署别名主题页](https://b35886c6.mathphysics-3d.pages.dev/#/topic/junior-pulley-system)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 更早批次：初中物理定滑轮键盘回归

仅新增 `e2e/junior-fixed-pulley-keyboard.pw.ts` 两项有界键盘回归：核对窄屏示意区和控件的实际 Tab 顺序、方向键横向查看，以及进度、质量和高度端点对定滑轮用力、绳长、功读数与 SVG 可访问名称的联动；另一流程覆盖播放、暂停、讲解速度和重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 303/303 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `7830ccc6a5a7d1bca26e3bee7b192f70a473b10b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `71ac276b-18b1-469e-9e8e-3ff64e047072`，环境 Production、分支 `main`、源提交 `7830ccc`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)、[部署别名主题页](https://71ac276b.mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 更早批次：初中物理大气压与托里拆利键盘回归

仅新增 `e2e/junior-atmospheric-pressure-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、大气压强滑块和水银/等效水柱选项；键盘将压强调到 110 kPa 并切换液体，验证水银柱与等效水柱高度、读数和 SVG 可访问名称同步；另一流程以 Home/End 控制压强和讲解步骤，使用 Enter/Space 切换液体、播放暂停和恢复默认值。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 301/301 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8e88cb648c580b67ea04bc855ae9b01996006e32` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `688f2d05-f6d0-4aff-b82a-c3f279f58699`，环境 Production、分支 `main`、源提交 `8e88cb6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)、[部署别名主题页](https://688f2d05.mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理声音强度与分贝键盘回归

仅新增 `e2e/junior-sound-intensity-level-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、参考声强级和观察距离；键盘调整参考级与距离端点，验证声强、分贝、波前半径及 SVG 可访问名称同步；在默认参考级下将距离加倍，核对声强变为四分之一及声强级读数，并检查讲解端点、Enter/Space 播放暂停和重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 299/299 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `12fab4f7810d3dbc7bb8ee78bbd424dc0c5f3e43` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c5bbfb-198c-41e4-b433-78fbc86cfd6e`，环境 Production、分支 `main`、源提交 `12fab4f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)、[部署别名主题页](https://76c5bbfb.mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理声波关系键盘回归

仅新增 `e2e/junior-sound-wave-relation-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、讲解速度、进度、介质选择和声源频率的实际 Tab 顺序；键盘切换空气/淡水并调整频率端点，验证波速、频率、波长及 SVG 可访问名称同步；检查讲解步骤端点、Enter/Space 播放暂停和重置恢复默认介质及参数。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 297/297 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `2c9db7e8b5ba126f6d139d8552c541a5d49d399e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a0bee728-bf50-4abf-b38e-c835da20eb96`，环境 Production、分支 `main`、源提交 `2c9db7e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)、[部署别名主题页](https://a0bee728.mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理回声距离键盘回归

仅新增 `e2e/junior-echo-distance-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、声音速度和回声往返时间的实际 Tab 顺序；用方向键调整参数并验证单程距离、往返总路程及 SVG 可访问名称同步；检查声脉冲去程/回程的进度位置、Home/End、Enter/Space 播放暂停和重置恢复默认参数。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 295/295 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `97876d0406c86830c6f5f29234c80bdd24be0c5b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f5b3c4c0-cac7-4d7c-8d6e-5ba546c4257d`，环境 Production、分支 `main`、源提交 `97876d0`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)、[部署别名主题页](https://f5b3c4c0.mathphysics-3d.pages.dev/#/topic/junior-echo-distance)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理弹簧弹性势能键盘回归

仅新增 `e2e/junior-spring-elastic-potential-energy-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、劲度系数和形变量的实际 Tab 顺序；方向键调参后验证弹性势能、准静态外力功、弹簧力做功及 SVG 可访问名称；覆盖进度端点、Enter/Space 播放暂停和默认参数重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 293/293 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `66b1b250d5e259705a4e36979c535e2ee05c5bb5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3ff831c6-56e7-470d-867f-2dae8546a18e`，环境 Production、分支 `main`、源提交 `66b1b25`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)、[部署别名主题页](https://3ff831c6.mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理胡克定律键盘回归

仅新增 `e2e/junior-hookes-law-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、劲度系数和目标位移；用方向键调参并验证弹簧恢复力读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置默认参数。 未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 291/291 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `a0e7e70816504f2321ef6c00b50343ba0de6f577` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `348c48cf-0413-4b69-baff-200a7a4f92a4`，环境 Production、分支 `main`、源提交 `a0e7e70`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-hookes-law)、[部署别名主题页](https://348c48cf.mathphysics-3d.pages.dev/#/topic/junior-hookes-law)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理固体线膨胀键盘回归

仅新增 `e2e/junior-linear-thermal-expansion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、材料选择、初始长度和温度变化；用方向键调参后验证线膨胀量、末长读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置恢复。 未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 289/289 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `fa1623106cd06624b662a9733c9de05cd515722f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c9977923-dcfb-4eaa-8a18-bb36f6318aa8`，环境 Production、分支 `main`、源提交 `fa16231`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)、[部署别名主题页](https://c9977923.mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理熔化潜热键盘回归

仅新增 `e2e/junior-latent-heat-of-fusion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度和初始冰质量；方向键调节速度、进度和质量后验证潜热读数、推导步骤及 SVG 可访问名称；覆盖 Home/End 进度端点、Enter/Space 播放暂停和重置恢复。 未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 287/287 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `39da61b077965a0a375968c90a98558c2cdd9891` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `8014e96e-25ed-4ce5-9dd9-f48a12c78b81`，环境 Production、分支 `main`、源提交 `39da61b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)、[部署别名主题页](https://8014e96e.mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理热平衡与混合键盘回归

仅新增 `e2e/junior-thermal-equilibrium-mixing-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度及四个热平衡参数控件；方向键调节质量和温度后验证共同温度、热量读数及 SVG 可访问名称；覆盖进度端点、推导步骤与公式、Enter/Space 播放暂停和重置恢复。 未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 285/285 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b989bd18d99a927becaa8b3d0c3bad6afaf09352` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c26f51f1-d000-4ba0-b507-df2c2218e2d3`，环境 Production、分支 `main`、源提交 `b989bd1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)、[部署别名主题页](https://c26f51f1.mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理比热容与温度变化键盘回归

仅新增 `e2e/junior-specific-heat-temperature-change-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、材料按钮、质量与升温参数的 Tab 顺序；键盘切换材料及调参后验证传入能量读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 283/283 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `9faf19b22148acaa40f6abc00741d38e6aeecf10` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `156d0702-3084-4dee-b839-490540ece075`，分支 `main`、源提交 `9faf19b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)、[部署别名主题页](https://156d0702.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理焦耳热键盘回归

仅新增 `e2e/junior-joule-heating-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电流、电阻与持续时间的 Tab 顺序；方向键调参后验证电阻耗散功率、热量与 Wh 读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 281/281 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `910b5fd777a77bc5ccd5c76d86f3e4d68d546e49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `2e6e7bbf-01f3-422a-bce3-43a8189004fa`，分支 `main`、源提交 `910b5fd`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-joule-heating)、[部署别名主题页](https://2e6e7bbf.mathphysics-3d.pages.dev/#/topic/junior-joule-heating)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理混联电路键盘回归

仅新增 `e2e/junior-mixed-series-parallel-circuit-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电压与三只电阻的 Tab 顺序；方向键调参后验证并联等效电阻、总电阻、电流读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 279/279 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `ffcfd2fae09c30de014306ab7b408cffa751be85` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ea04fcc0-b633-43cd-8b79-213040a32c83`，分支 `main`、源提交 `ffcfd2f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)、[部署别名主题页](https://ea04fcc0.mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理凹透镜成虚像键盘回归

仅新增 `e2e/junior-diverging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、有符号焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证有符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 277/277 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `13238a58b87ce839725be08bd6d61d0dce1f71de` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `32281258-3b31-447f-9b19-97f062db1b3d`，分支 `main`、源提交 `13238a5`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)、[部署别名主题页](https://32281258.mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理凸透镜成虚像键盘回归

仅新增 `e2e/junior-converging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证带符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 275/275 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `0dd8ab9993a5c57b21c1538e6cec554ed9d3e95c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8ccb4dd-8bcf-45ef-95f4-784e5b5d811c`，分支 `main`、源提交 `0dd8ab9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)、[部署别名主题页](https://e8ccb4dd.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理凸透镜成实像键盘回归

仅新增 `e2e/junior-converging-lens-real-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证像距、带符号像高和放大率读数、成像分类及图示可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 273/273 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b69671b647ca40bce16c0ffde06f66acdb86efc5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `dae05ef0-0a63-438c-8c3f-6638c2d7fe5c`，分支 `main`、源提交 `b69671b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)、[部署别名主题页](https://dae05ef0.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理平面镜成像键盘回归

仅新增 `e2e/junior-plane-mirror-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、物距和物高的 Tab 顺序及焦点可见性；用方向键调整物像距离/高度并核对读数及 SVG 可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置后恢复默认参数。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 271/271 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f31d7600430271cb2e1a0e6fccfbe1c2755825e1` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `87899ae8-4174-48a0-896d-ea1cfe0648ce`，环境 Production、分支 `main`、源提交 `f31d760`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)、[部署别名主题页](https://87899ae8.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理折射主题键盘回归

仅新增 `e2e/junior-refraction-keyboard.pw.ts` 两项有界键盘回归：覆盖折射率与入射角控件的 Tab 顺序、方向键调参及折射读数/SVG 可访问名称联动；检查全反射、法线入射、讲解进度端点、播放暂停和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 269/269 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `38854abb0068bcf9405ae364bebf05b589a1bb87` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a61e5a7f-7ebd-4dd0-acbd-e6932245c6ee`，环境 Production、分支 `main`、源提交 `38854ab`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-refraction)、[部署别名主题页](https://a61e5a7f.mathphysics-3d.pages.dev/#/topic/junior-refraction)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 更早批次：初中物理直流电路中的电功率与电能键盘回归

仅新增 `e2e/junior-electric-power-energy-keyboard.pw.ts` 两项有界键盘回归：按 Tab 顺序以方向键调整电压、电阻与时间，核对电流、功率、电能、J/Wh/kWh 换算及 SVG 可访问读数；另覆盖讲解进度端点、速度、播放/暂停和参数重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 267/267 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `3b54f3cdc33355c2d5f1ed5be24831d7d914e051` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `257d63ac-8062-45ff-b00a-705adfe13ef0`，环境 Production、分支 `main`、源提交 `3b54f3c`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-electric-power-energy)、[部署别名主题页](https://257d63ac.mathphysics-3d.pages.dev/#/topic/junior-electric-power-energy)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理连通器中的液面平衡键盘回归

仅新增 `e2e/junior-communicating-vessels-keyboard.pw.ts` 两项键盘回归：核验 320 CSS px 窄屏图示区 Tab 聚焦、左右键横移、共享控件及密度/深度滑块顺序和可见焦点；方向键调参后检查表压增量与 SVG 可访问名称；覆盖键盘播放/暂停、速度、进度端点、推导步骤和重置。动画、公式、模型与课程内容未改；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 265/265 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f47359d7feb63585dda9164eef31e93db7d4cacd` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ab51d1a1-424d-47af-9e9e-fe386f4cd0eb`，环境 Production、分支 `main`、源提交 `f47359d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)、[部署别名](https://ab51d1a1.mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理物体漂浮与悬浮平衡条件键盘回归

仅新增 `e2e/junior-floating-equilibrium-keyboard.pw.ts` 两项键盘回归：核验 320 CSS px 窄屏图形区 Tab 聚焦、左右键横移、共享控件及液体密度/物体密度/体积参数的 Tab 顺序和焦点可见性；键盘调参后检查浸没比例、排液量、浮力与物重读数，并覆盖等密度悬浮、无自由漂浮平衡边界、播放/暂停、速度、进度和重置。动画、公式、模型与课程内容未改；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 263/263 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `60b081634fec418b8a2657c8a995263e67e9f6f8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c2d2eb97-937a-41c2-be36-f09c289de3f7`，环境 Production、分支 `main`、源提交 `60b0816`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)、[部署别名](https://c2d2eb97.mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理物体浮沉条件键盘回归

仅新增 `e2e/junior-object-buoyancy-condition-keyboard.pw.ts` 两项键盘回归：核验 320 CSS px 窄屏示意区 Tab 聚焦、左右键横移、共享控件及三个密度/体积参数的 Tab 顺序和焦点可见性；键盘调参后检查浮力、物重与合力读数，并覆盖等密度中性边界、讲解播放/暂停、速度、进度和重置。动画、公式、模型与课程内容未改；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 261/261 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `05585aeb8c900774b26b16052cee5eed6b6ff3e8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ddf18fc9-306d-49a2-b2a2-c7cafa9a5ae7`，环境 Production、分支 `main`、源提交 `05585ae`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)、[部署别名主题页](https://ddf18fc9.mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)），复用 152 个既有文件、本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理固体压强键盘回归

仅新增 `e2e/junior-solid-pressure-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 窄屏示意区 Tab 聚焦、左右键横移、实际控件顺序和可见焦点；用方向键调整垂直压力与接触面积并核对平均压强及面积加倍读数；检查播放/暂停、速度、进度和重置。动画、公式、模型与课程内容未改；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 259/259 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `963299ac33246827c6f985bf0ad17151b75247e6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e325c3e5-4059-4ce4-9239-1083340e3bb3`，环境 Production、分支 `main`、源提交 `963299a`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)、[部署别名主题页](https://e325c3e5.mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)），复用 152 个既有文件、本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理动滑轮键盘回归

仅新增 `e2e/junior-movable-pulley-keyboard.pw.ts` 两项回归：验证 320 CSS px 窄屏下示意区的 Tab 聚焦与左右键横移、可见焦点及共享控件顺序；方向键调整重力和高度后核对拉力、拉绳距离、功与效率；Enter/Space 播放暂停、速度选择、进度 End 和重置也可用。动画、公式、模型与课程内容未改，主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 257/257 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。提交 `92f288913cd76628cf0e6950564f7a877670aad2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9f14172f-59a5-403f-8cb9-5a6ae5379b64`，环境 Production、分支 `main`、源提交 `92f2889`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)、[部署别名主题页](https://9f14172f.mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理机械效率键盘回归

仅新增 `e2e/junior-mechanical-efficiency-keyboard.pw.ts` 两项回归：验证窄屏可访问示意图及 Tab 顺序/焦点轮廓、四个参数滑块方向键调节和实时能量/效率读数、进度 End、播放/暂停和重置。动画、公式、模型与课程内容未改。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 255/255 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `94ae032a12c860dec3951a3b53809be2352e3a2d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `72bfd909-b450-41fd-975b-162babf6732b`，环境 Production、分支 `main`、源提交 `94ae032`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)、[部署别名主题页](https://72bfd909.mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理牛顿第二定律键盘回归

仅新增 `e2e/junior-newtons-second-law-keyboard.pw.ts` 两项回归：覆盖 320 CSS px 窄屏示意区键盘横移、图形滚动容器和控件的实际 Tab 顺序及可见焦点，质量与左右外力滑块方向键调节和读数联动，以及讲解进度 End、播放/暂停和重置。动画、公式、物理模型与课程内容未改。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 253/253 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `3b402f17dabcf89cb8e2b1857fef062566f22781` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c859a4-800d-4471-a8aa-2435278c8795`，源提交 `3b402f1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)、[部署别名主题页](https://76c859a4.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)），复用 152 个既有文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理牛顿第一定律键盘回归

仅新增 `e2e/junior-newtons-first-law-keyboard.pw.ts` 两项回归：覆盖 320 CSS px 下可聚焦示意图的左右键横移，图形和共享播放/重置/讲解速度/进度、左右力与初速度滑块 Tab 顺序，键盘调节和合力/运动状态读数联动，及播放暂停重置。动画、模型、公式和课程内容未改。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 251/251 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。提交 `b18e28340090dcd40cfede1954cfea57518a4ff4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7613a3e3-d941-471a-9c69-1cf4fed39a7e`，源提交 `b18e283`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)、[部署别名](https://7613a3e3.mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)），复用 152 个既有文件。既有构建警告保留；自动化不等同真机、读屏或人工学科审核。

## 上一已发布批次：初中物理机械功率键盘回归

仅新增 `e2e/junior-mechanical-power-keyboard.pw.ts` 两项回归：覆盖播放、重置、讲解速度、讲解进度及力、位移、时间间隔控件的 Tab 顺序和键盘操作、功与区间平均功率联动、按钮 Enter/Space、默认参数和读数恢复及 320 CSS px 无页面横向溢出；静态 SVG 不增加 Tab 停靠点。动画、模型、公式和课程内容未改。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 249/249 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `06e4fb953491ca85fe01dc196b7af9e5b7d3431d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f41bd4df-1f4c-4991-a1a2-ed423c0cbe97`，源提交 `06e4fb9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)、[部署别名](https://f41bd4df.mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)），复用 152 个既有文件。既有 Zod 注释提示与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一已发布批次：初中物理机械功键盘回归
仅新增 `e2e/junior-mechanical-work-keyboard.pw.ts` 两项回归：覆盖共享播放/重置/速度/进度控件与恒力、位移滑块的 Tab 顺序、焦点可见性和键盘读数联动；验证播放/暂停/重置 Enter/Space，以及 320 CSS px 无页面横向溢出、静态 SVG 不增加 Tab 停靠点。动画、模型、公式和课程内容未改。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 247/247 通过；机械功专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。提交 `da2e54d6c324eaaa5fa09374e4544095e1a9b293` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b3a2f566-1bd1-45ba-a013-210b4a39f194`，源提交 `da2e54d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)、[部署别名](https://b3a2f566.mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)），复用 152 个既有文件。保留 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一已发布批次：初中物理杠杆平衡键盘回归
仅新增 `e2e/junior-lever-balance-keyboard.pw.ts` 两项回归：覆盖可聚焦杠杆图的可见焦点、320 CSS px 窄屏图形横移、共享播放/重置/速度/进度控件与四个力/力臂滑块的 Tab 顺序和键盘读数联动，以及按钮 Enter/Space 操作和参数重置。动画、模型、公式和课程内容未改；主题仍为初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 245/245 通过；杠杆专项本地、正式域名及部署别名各 2/2，两处线上 HTTP 200。提交 `eac429e9add98da9bf9f7820caece16787b221b4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `fcf53771-3db4-45c4-9fc8-f66c768caf46`，源提交 `eac429e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-lever-balance)、[部署别名](https://fcf53771.mathphysics-3d.pages.dev/#/topic/junior-lever-balance)），复用 152 个既有文件。构建保留 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布批次：初中物理液体压强键盘回归
仅新增 `e2e/junior-liquid-pressure-keyboard.pw.ts` 三项键盘回归：验证共享播放/重置/速度/进度、液体密度和目标深度的 Tab 顺序、焦点、键盘调节和压强读数同步，以及播放/暂停/重置 Enter/Space、320 CSS px 窄屏图形与页面布局。未修改液体压强公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 243/243 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `6d57abf609b63ddd5e35e36092f838353ff7d50c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6f52c6fb-4d2a-4496-aad5-39b9d54914dd`，源提交 `6d57abf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)、[部署别名](https://6f52c6fb.mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布批次：初中物理阿基米德原理键盘回归
仅新增 `e2e/junior-archimedes-buoyancy-keyboard.pw.ts` 三项键盘回归：覆盖共享播放/重置/速度/进度、液体密度和完全浸没体积的 Tab 顺序及键盘调节、浮力读数和 SVG 名称联动，播放/暂停/重置 Enter/Space，以及 320 CSS px 无页面横向溢出且 SVG 不增加 Tab 停靠点。未修改浮力公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 240/240 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `5fbaabf495a93aae8d402c6518b9f85fae4bb3ff` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `677143fc-021a-402d-857b-4f116fdca67e`，源提交 `5fbaabf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)、[部署别名](https://677143fc.mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布批次：初中物理串并联电路键盘回归
仅新增 `e2e/junior-series-parallel-circuit-keyboard.pw.ts` 三项键盘回归：覆盖播放、重置、速度、进度、串并联切换、电压和两个电阻的 Tab 顺序、按键操作与读数同步；Enter/Space 播放暂停与重置；320 CSS px 无页面横向溢出、SVG 不增加 Tab 停靠点。未改公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 237/237 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `2fb0423f7f3c70529aa84182db2fd4f23b84c813` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `058e7b80-ba19-42eb-b0cc-0848b067cfef`，源提交 `2fb0423`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)、[部署别名](https://058e7b80.mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)），沿用 152 个既有文件。既有 Zod 注释及大分块警告保留；自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 最新已发布批次：初中物理欧姆定律主题键盘回归
仅新增 `e2e/junior-ohms-law-keyboard.pw.ts` 三项键盘回归：验证播放/重置/速度/进度、电压与电阻控件的 Tab 顺序、键盘调整、电流读数及 SVG 可访问名称联动；覆盖播放/暂停/重置 Enter/Space 和 320 CSS px 下无页面横向溢出、SVG 不增加 Tab 停靠点。未修改欧姆定律 `I=U/R`、动画/物理模型、课程内容/分类或审核字段；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 234/234 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `c6b53a61d4adf624680484dfaeeab4c576c4a470` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6da5fef8-eef1-4c9a-80f4-2f42e078ef22`，源提交 `c6b53a6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-ohms-law)、[部署别名](https://6da5fef8.mathphysics-3d.pages.dev/#/topic/junior-ohms-law)），沿用 152 个既有文件。部署时存在未跟踪的下一批测试和临时线上配置，构建在该测试创建之前完成，应用产物未改。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布批次：初中物理平面镜反射主题键盘回归
仅新增 `e2e/junior-plane-mirror-reflection-keyboard.pw.ts` 三项 E2E，覆盖共享控件和入射角的 Tab 顺序、焦点、方向键与反射角同步，进度 End、播放/暂停/重置 Enter/Space，以及 320 CSS px 窄屏页面和 SVG 不增加 Tab 停靠点。动画、模型和读数逻辑未改。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 231/231 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `bad3ce44dc6240a15a621782d2d120391158662d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `bedef53f-80c3-40c9-bf3e-2e291cbd653a`，源提交 `bad3ce4`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)、[部署别名](https://bedef53f.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)），沿用 152 个既有文件。自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 最新已发布批次：初中物理密度主题键盘焦点回归
仅新增 `e2e/junior-density-keyboard.pw.ts` 三项 Playwright E2E，覆盖共享播放/重置/速度/进度及质量、体积滑块的 Tab 顺序与键盘操作，进度 End、参数方向键、播放/暂停/重置 Enter/Space，以及 320 CSS px 无页面横向溢出和末端控件可达。密度 SVG 随容器缩放，不为静态图形增加 Tab 停靠点；动画代码、读数与物理模型未改。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 228/228 通过；密度专项本地、正式域名与部署别名各 3/3。提交 `930c85c6efc7230744dae9c061a369a4141e1ab2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8309503-3881-4e31-b322-b9972a3325cf`（源提交 `930c85c`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-density)、[部署别名](https://e8309503.mathphysics-3d.pages.dev/#/topic/junior-density)），两处 HTTP 200。此批仅改测试与文档，部署沿用已上传的 152 个文件、无新文件；保留既有 Zod 注释提示及超过 500 kB 的分块警告。自动化不等同真实设备、辅助技术/屏幕阅读器或人工学科审核。

## 上一批次：高中物理平抛主题键盘焦点回归
仅新增 `e2e/senior-horizontal-projectile-keyboard.pw.ts` 三项键盘 E2E，覆盖图形区与共享控件 Tab 顺序/焦点可见性、水平初速度和初始高度滑块方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 下图形区左右键横移。平抛动画、读数和模型均未改；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 225/225 通过；专项本地及正式域名/部署别名各 3/3。提交 `8cc8c19af7a86010113f93d1d267df3da550a4d6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4e43623f-6b07-4943-9f1b-84664565a325`（源提交 `8cc8c19`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)、[部署别名](https://4e43623f.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)）。两处线上 HTTP 200。构建保留既有 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布批次：高中物理匀强电场带电粒子主题键盘焦点回归
仅新增 `e2e/senior-uniform-electric-field-keyboard.pw.ts` 三项键盘 E2E，核验图形区与共享控件 Tab 顺序/焦点可见性、质量/带符号电荷/电场强度/水平初速度滑块方向键、进度 End、播放/重置 Enter/Space，以及窄屏图形区左右键横移。动画实现、公式、物理模型、课程内容/分类及审核状态均未修改；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 222/222 通过；本地和正式域名/部署别名电场专项各 3/3。提交 `8107c5f175114b9a16c2ba8ca6df7da24bf7008d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4ae91372-e63d-443a-8bae-a8540d283a7c`（源提交 `8107c5f`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)、[部署别名](https://4ae91372.mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)）。两处线上 HTTP 200。构建保留既有 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布批次：高中物理——完全非弹性碰撞的动能损失关系
`MomentumConservationAnimation` 的读数同时呈现碰前与碰后系统总平动动能及 `ΔK=Kᵢ−K_f`；新增独立关系卡实时显示 `ΔK=½μ(u₁−u₂)²`、约化质量、相对速度差和当前计算值。默认算例显示 `37.50 J→22.50 J`、减少 `15.00 J`。同速边界 `u₁=u₂` 时将损失读为 `0.00 J`，动画全程保持两车分离、同向同速，并明确“无相对运动；不表示真实碰撞”；不会进入粘连画面。屏幕阅读器图形标签包含总动量、共同速度与动能损失。进度仅对照给定碰前和模型假设粘连后的状态，不代表真实轨迹、碰撞时间或形变、热声分配。

严格 TypeScript、Vitest 151 个文件/953 项、根路径 Production 构建和完整生产预览 Chromium E2E 200/200 通过；动能关系卡和侧栏公式在 320/390/1280 CSS px 实测无溢出。代码提交 `17b6fd52221d7ddba3cd9afffab91c1c7cec4616` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ffbdd2be-914d-46a6-b73c-85bceb1c66d9`，源提交一致（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)、[部署别名主题页](https://ffbdd2be.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)）。正式域名与别名线上碰撞专项各 3/3 通过，覆盖 15 J 默认损失、同速 `0.00 J` 分离状态及 320/390/1280 CSS px 边界。自动化不等同真实设备、屏幕阅读器或学科审核。

## 已发布批次：冲量主题键盘操作与焦点可见性回归
`ImpulseMomentumAnimation` 的模型、读数、动画步骤与共享控件实现均未改动；Playwright 在动画区聚焦后验证播放、重置、速度、进度、质量、初速度、平均合外力和作用时间控件的 Tab 顺序；方向键修改滑块值，Enter/Space 激活播放与重置；390 CSS px 下示意图可聚焦并以左右键横移。键盘焦点样式沿用此前共享滑块样式。

严格 TypeScript 与根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 207/207 通过。提交 `16f0d10` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e68e98bb-a4f1-408d-bd90-4685f0b0bec8`（源提交 `16f0d10`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)、[部署别名](https://e68e98bb.mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)）。正式域名与部署别名线上专项各 3/3 通过，均 HTTP 200、示意图加载且无浏览器运行时错误。主题保持高中物理 `draft`、`lastReviewed=null`；自动化不等同真实键盘设备、读屏或学科审核。

## 已发布批次：一维理想弹性碰撞主题键盘操作与焦点可见性回归
`ElasticCollisionAnimation`、物理模型、读数与讲解步骤均未改动。Playwright 检查图形区之后共享播放、重置、速度、进度和四个碰撞参数滑块的 Tab 顺序与焦点可见性；验证参数滑块方向键、进度 End、播放/重置的 Enter/Space，以及 390 CSS px 下碰撞示意图聚焦后左右方向键横移。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 210/210 通过。提交 `49899a2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `0e400435-0e43-4592-90b4-b2c4afff346d`，源提交 `49899a2`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名](https://0e400435.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。正式域名与别名键盘专项各 3/3 通过、HTTP 200。主题保持高中物理 `draft`、`lastReviewed=null`；自动化不等同真实设备键盘、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布批次：高中物理机械能守恒主题键盘操作与焦点可见性回归
`MechanicalEnergyAnimation`、动画模型和读数均未改动。Playwright 检查具名可聚焦能量示意图之后的播放、重置、速度、进度、质量与初始高度控件 Tab 顺序和焦点可见性，滑块方向键/进度 End、播放/重置 Enter/Space，以及 390 CSS px 下示意图聚焦后左右键横移。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 213/213 通过；单页键盘专项本地 3/3。测试提交 `c432080` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `125106af-a6e3-4ae7-be33-e5d28ed422ae`，源提交 `c432080`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)、[部署别名](https://125106af.mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)）。正式域名与别名键盘专项各 3/3、HTTP 200。主题保持高中物理 `draft`、`lastReviewed=null`；自动化不等同真实设备、屏幕阅读器、课程映射或人工学科审核。

## 已发布批次：高中物理牛顿第二定律主题键盘操作与焦点可见性回归
`NewtonsSecondLawAnimation` 与其模型、读数和公式均未改动。三项 Playwright 回归核验具名运动图及其后播放、重置、速度、进度、质量、合力、终点时间控件的 Tab 顺序；以方向键调整质量、合力、终点时间和进度；以 Enter/Space 操作播放与重置；并在 390 CSS px 下聚焦示意图后用左右键横向查看。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 216/216 通过；Newton 键盘专项本地及正式域名/部署别名各 3/3。测试提交 `222cd72` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `5bc4b977-af6b-4d0a-a4e7-51a2abd50794`，源提交 `222cd72`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)、[部署别名](https://5bc4b977.mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)）。两处线上地址均 HTTP 200。主题保持高中物理 `draft`、`lastReviewed=null`；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布批次：高中物理匀速圆周运动主题键盘操作与焦点可见性回归
`UniformCircularMotionAnimation` 的动画实现、读数与共享控制器均未改动。三项 Playwright 回归核验具名可聚焦图形区、播放/重置/速度/进度及质量/轨道半径/恒定速率控件的 Tab 顺序和焦点可见性；检查三个参数方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 下图形聚焦后左右键横移。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 219/219 通过；圆周运动专项本地、正式域名和部署别名各 3/3。提交 `5806a57795e04e92c2f0230a34324a55b5fd0f24` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7aec2c9e-3224-442e-887d-4a78db492fdc`，源提交 `5806a57`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)、[部署别名](https://7aec2c9e.mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)）。正式域名与别名 HTTP 200。主题保持高中物理 `draft`、`lastReviewed=null`；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上一批：碰撞主题键盘操作与焦点可见性
既有 `MomentumConservationAnimation` 不改模型或动画数值；为范围滑块焦点补上可见轮廓。Playwright 在动画区之后逐项验证播放、重置、速度、进度、两物体质量与速度滑块的 Tab 顺序，质量/速度/进度键盘操作，按钮 Enter/Space 激活，以及窄屏图形聚焦后左右方向键横移。主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建与完整生产预览 Chromium E2E 204/204 通过。提交 `bb30e5b04e96e5171d2cd85bc3cc63820b23c812` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d708c842-6a84-4f87-8d46-aa70c99f6b65`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)、[部署别名](https://d708c842.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)）。正式域名与别名线上专项各 1/1 通过，覆盖八控件 Tab 顺序、焦点轮廓、滑块键、按钮键及横向滚动。自动化不等同真实键盘设备、辅助技术/屏幕阅读器或人工学科审核。

## 上一批：碰撞主题的可访问性合同回归
既有 `MomentumConservationAnimation` 的碰撞公式卡以具名 `group` 提供上下文；动量/动能读数使用 `aria-live="polite"`，参数变化时保持读数可感知；同速边界 SVG 的屏幕阅读器说明已有单测与端到端合同覆盖。物理模型、动画状态与课程记录未改，主题仍为高中物理 `draft`、`lastReviewed=null`。严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 201/201 通过；提交 `bc13be6c266e26e9f66e50625a1bddfd340299c4` 已推送公开 `main`；Cloudflare Pages Production 部署 `447eb4cd-6dd8-4aac-ac88-81d2d61f9f8e`。自动化不等同真实屏幕阅读器或人工学科审核。

## 上一批：高中物理——完全非弹性碰撞中的动量变化与冲量
既有动画读数显示两物体带符号 `Δp₁`、`Δp₂` 及系统变化 `Δp₁+Δp₂`。系统净外冲量可忽略时两者动量变化之和近似为零；每个物体净冲量等于该物体动量变化，若解释为碰撞相互作用冲量，还要求该物体其他外力冲量可忽略。


## 显示回归修复：弹性碰撞主公式
动画行为、进度步骤与物理读数未改变。修复仅将侧栏公式收敛为 `Δp₁+Δp₂=0`、`ΔEₖ=0` 两行，并在 320、390、1280 CSS px 下测量实际 KaTeX 内容边界，避免 `.formula` 隐藏溢出造成裁切；完整版动量变化关系仍可从条件、推导与动画读数获取。严格 TypeScript、Vitest 151/948、根路径构建及生产预览 Chromium E2E 199/199 通过；修复提交 `43cca49` 的 Cloudflare Pages Production 部署 ID 为 `b311e906-8bd9-4706-8406-a9c4288d2684`，正式域名与别名线上专项各 7/7 通过。响应式模拟不等同真机或读屏验收。

## 上一批：高中物理——一维冲量与动量变化
`ImpulseMomentumAnimation` 通过 `impulse-momentum-1d` 独立懒加载；以同一物体的初/末带符号动量向量和平均合力—时间矩形，分三步讲解 `p_i=mv_i`、`J=F_avgΔt=Δp` 与 `p_f=p_i+J=mv_f`。矩形只表示正时长区间平均合外力的带符号面积，不表示瞬时合力必恒定；负合力画在时间轴下方。零时长显示 `J=0`、动量不变且标注平均合外力不定义；零合力显示零冲量，不把物体误称为静止。进度只切换讲解步骤，不表示物理时间，不模拟碰撞接触或一般时变力曲线。

本地验证通过：严格 TypeScript、Vitest 150 个文件/946 项、根路径 Production 构建和完整 Production 预览 Chromium E2E 198/198；代码提交 `e8ba78a` 已推送公开 `main`，Cloudflare Pages Production 部署 `d8101387-0591-4c3e-955f-ed93eabe58b8`；正式域名和部署别名线上专项各 3/3 通过。自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：高中物理——一维理想弹性碰撞
`ElasticCollisionAnimation` 通过 `elastic-collision-1d` 独立懒加载；以两栏并列给定的碰前状态与理想碰后状态，配合三步说明显示一维动量、总平动动能守恒及相对速度反向，并读取带符号速度。进度只选取讲解步骤，不表示时间；图示不核验两车位置是否接触/追及，也不模拟接触、碰撞时长、形变、旋转、摩擦、声热或能量转化过程。主题为高中物理草稿，课程映射与学科审核待核。

本地验证通过：严格 TypeScript、Vitest 148 个文件/938 项、根路径 Production 构建和完整 Production 预览 Chromium E2E 195/195；新动画独立分块为 7.47 kB（gzip 2.80 kB）。提交 `fc87979` 已推送公开 `main`，并部署 Cloudflare Pages Production（ID `de28cba7-e37a-4252-adcb-6a415232858a`，源提交 `fc87979`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名](https://de28cba7.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。正式域名与部署别名线上专项各 2/2 通过：首页 85/7 统计、草稿、碰后速度 `−2.2/+3.8 m/s`、前后总动量 `7 kg·m/s`、总平动动能 `26.5 J`、相对速度 `+6→−6 m/s`，无页面错误。既有 Zod 注释及超过 500 kB 的既有分块警告保留；自动化不等同真机、触控、读屏、教材映射或学科审核。

## 历史批次：竖直上抛——最高点后的下降（已正式部署）
`VerticalUpwardDescentAnimation` 经 `vertical-upward-descent-2d` 独立懒加载；以最高点为 `τ=0`，向上为正，显示下降物体、向下速度与向下加速度，并联动显示 `τ、h、v、a、hmax`。进度映射至 `0≤τ≤v₀/g` 的计算时刻，不是真实计时；忽略空气阻力，不表示地面，不模拟碰撞或反弹。

提交 `0284949` 和端点 E2E `5bfb0b0` 已推送；严格 TypeScript、Vitest 147 个文件/927 项、根路径构建和 Production 预览 E2E 187/187 通过。Cloudflare Pages Production 部署 ID `ce553227-8884-4802-b9e7-135dd7becb9b`，源提交 `0284949`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)与[部署别名](https://ce553227.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)线上核对公式与终点 `h=0 m、v=−20 m/s、t≈4.08 s`。主题仍为草稿；自动化不替代课程/学科审核。

## 历史批次：竖直上抛——上升至最高点（已正式部署）
`VerticalUpwardThrowAnimation` 经 `vertical-upward-throw-2d` 独立懒加载；向上为正，展示上升中的物体、速度向上箭头与始终向下的重力加速度箭头，并联动显示 `t、h、v、a、h_max`。进度映射至 `0≤t≤v₀/g` 的计算时刻，不是真实计时；到最高点速度箭头消失而加速度仍向下。默认 `v₀=20 m/s、g=9.8 m/s²`，读数约 `t_apex=2.04 s、h_max=20.41 m`。图形不按比例，不表示地面或下降过程，记录仍为草稿，课程映射和学科审核待核。

严格 TypeScript 检查、Vitest 145 个文件/917 项、根路径 Production 构建、根路径生产预览 Chromium E2E 184/184 与正式域名/部署别名线上专项均通过。实现提交 `21297a97e197444f74a59a21b3bc402e5c6ab404` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `57846b7b-fc6f-4270-b14c-f164073b3af8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)，[部署别名](https://57846b7b.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)）。自动化不等同真机、触控、读屏、教材映射或学科审核。

## 历史批次：小数乘整数十分位（已正式部署）
`DecimalIntegerMultiplicationAnimation` 根据当前参数显示一位输入及补零值；切换时隐藏百分位控件并保留原值。示例 `1.3×4=5.20`；最大十分位例 `9.9×9=89.10`。提交 `12dc396a85a1912ffdac3cf9671f1dfe2625066b` 已推送，严格类型检查、Vitest 900 项、根路径构建及生产预览 Chromium 178/178 通过，含 SVG 文本边界检查。Cloudflare Pages Production 部署 `30342b6e-777b-432e-b185-007a398a9e43`；正式域名与部署别名线上专项各 2/2 通过。主题仍为草稿，自动化不代表真实设备或学科审核。

## 最新验收：小数加法双十分位模式
`DecimalAdditionAnimation` 模式 3 对 A、B 的百分位分别补 0，隐藏对应滑块而不丢失其值；按整数百分之一计算并展示 `6.6+5.5=12.10`。
代码提交 `001fbcc137ed009046a38c423e917ceebe85b1a3` 已推送公开 `main`；以该代码构建的根路径产物经 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `dd7b057c-0836-494d-b25d-0f87fe279df9`。Dashboard 显示 `main`，未记录源提交；构建来源由本地确定。[正式加法主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://dd7b057c.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。严格 TypeScript、Vitest 140 文件/896 项、根路径构建和完整 Production 预览 Chromium E2E 178/178 通过。正式域名与别名的加减法专项各 4/4 通过：四种精度、双补零、滑块隐藏与恢复、算例、第六题、刷新、320/390/1265 px 与无页面错误。既有 Zod 注释及大分块警告保留；自动化不等于真机、触控、读屏、课程或学科审核。

## 最新验收：小数减法双十分位模式
`DecimalSubtractionAnimation` 在模式 3 将 A、B 百分位归零并分别标示补 0，隐藏两个滑块且切回恢复；`5.1−2.8=2.30`，继续保护 A≥B。主题仍为草稿。
代码提交 `d0e5ed0` 已推送公开 `main`；从该代码构建的根路径文件通过 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `d65d1a46-1085-4860-b384-ebf540cd7547`。Dashboard 标识 `main`，未记录源提交；代码来源由本地构建确定。正式[主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)和[部署别名](https://d65d1a46.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)线上 Chromium 专项各 2/2 通过：四种精度、双补零、隐藏滑块与值恢复、`5.1−2.8=2.30`、A<B 防护、第六题、Hash 刷新、320/390/1265 px 布局及无页面错误。自动化不代表真机触控、读屏或课程/学科审核。

## 最新验收：小数减法 B 十分位混合模式
既有 `primary-decimal-subtraction` 草稿现支持双百分位与两种单边十分位混合模式。新增 A 百分位/B 十分位模式把 `2.8` 按百分位补成 `2.80`，隐藏 B 百分位滑块并在切回时恢复其值；示例和新增第五道练习 `5.13−2.8=2.33` 展示十分位向个位借位。负差仍被阻止，主题仍待课程/学科审核。

代码提交 `3177ee7ce8ccc0e960af641e2011f93719ef09ef` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `95ddf4f0-c7d8-4c62-ab62-9d7c9be70cce`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)、[部署别名](https://95ddf4f0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)）。严格 TypeScript 检查、Vitest 140 文件/893 项、根路径 Production 构建、Production 预览 Chromium E2E 178/178 通过；正式域名与部署别名线上专项各 2/2 通过，覆盖借位、补零、滑块切换恢复、边界保护、练习及响应式选项。自动化不等同真机、触控、读屏或学科审核。

## 上一批验收：小数加法 B 十分位混合模式
小数加法新增 A 百分位/B 十分位模式，B 的百分位显示补零并隐藏对应滑块；切回双百分位时保留原值。示例及第五题练习 `6.68+5.5=12.18` 展示向个位、十位的进位。保留先前两种模式，内容继续为草稿。

代码提交 `d5046b1b4884770e7d3cce29e8949c079d0ff313` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `aa28e0a1-2110-44d7-a8b8-d5cb4b026eee`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://aa28e0a1.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)）。严格类型检查、Vitest 140 文件/890 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 通过；正式域名与部署别名线上专项各 2/2，通过三种模式、补零、隐藏滑块与值恢复、进位、练习、Hash 刷新和 320/390/1265 px 布局检查。既有大分块警告仍在；桌面自动化不等同真机、触控、读屏或学科审核。

## 上一批验收：双十分位精度
小数乘小数动画现支持双百分位、A 十分位/B 百分位、A 百分位/B 十分位及双十分位四种模式。双十分位示例 `0.6×0.3=1800/10000=0.1800` 显示两个输入各自补成百分位；双百分位滑块在该模式隐藏，切回时原值保留。补零说明拆成两行，Playwright 用 SVG `getBBox()` 确认未超出 560×365 画布。七道示例、六道练习；主题仍为草稿。

严格 TypeScript 检查、Vitest 889 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 均通过；本地目标 E2E 3/3，正式域名及部署别名线上目标 E2E 各 3/3。覆盖四种模式、滑块原值恢复、补零、零/满格、六道练习、320/390/1265 px 视口与 Hash 刷新。自动化不等同真机、触控、读屏、课程映射或学科审核。
- 代码提交 `4c2dd346666f38d5b8fbabbb041e060c5aa5564c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f9965cec-897f-4381-988c-589a3c7586aa`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://f9965cec.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。


## 上一批验收：B 十分位混合精度
新增 A 百分位/B 十分位模式，保留双百分位与 A 十分位模式；显示 `0.3=0.30` 和 `0.24×0.3=0.0720`，通过整数百分位面积格计算；隐藏 B 百分位滑块并在切回时恢复其值。六道示例、五道练习；草稿待学科审核。

代码提交 `087631cacdf1a5bcd8c7c22fed4f24d26cc4738d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `fc8defb7-c574-4138-a8c5-4d9b99b6b9ac`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://fc8defb7.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。严格类型检查、Vitest 140 个文件/887 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 176/176、正式站与别名线上专项各 2/2 均通过。


## 更早验收：混合精度小数乘小数
双百分位模式保留，新增 A 十分位/B 百分位模式；A 补零为百分位并显示 `0.6=0.60`，面积格显示 `2160` 个万分之一，结果 `0.2160`。切换控件隐藏不适用的 A 滑块，切回恢复原值。主题五道示例、四道练习，范围只限该动画，仍为草稿。

代码提交 `a6d7596d29cdb631742496001dec16705f50c259` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e9ea638a-4e5f-441a-91bd-4b919a1f6640`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://e9ea638a.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。 严格类型检查通过；Vitest 140 个文件/884 项；开发服务器及根路径生产预览 Chromium E2E 各 176/176；`VITE_BASE_PATH=/ npm run build` 通过，保留既有依赖注释和大分块警告。正式域名和别名各 2/2 项线上 Chromium 专项通过，覆盖首页计数 81/28、草稿、公式、两种模式、补零与切回恢复、零/满格边界、四道练习、320/390/1265 px 布局和 Hash 深链刷新。桌面自动化及模拟视口不等于真机、触控、读屏、课程映射或学科审核。


## 阶段一工程演示

当前没有单独计入阶段一的工程演示；既有匀速直线运动示例已迁入下方小学数学条目并保留原 ID。

一次函数图像最初作为阶段一工程演示实现；现作为阶段三初中数学知识点保留原 ID，并继续使用同一专属 SVG 图像组件，不计作第二个独立函数动画。

## 阶段二：小学数学首批动画

| 知识点 | 专属演示 | 进度与参数的含义 | 读数和教学边界 |
|---|---|---|---|
| 20 以内数的组成：十和个位 | `PrimaryNumberCompositionAnimation` 独立懒加载 SVG：整体数 → 每 10 个一组成的十格条 → 剩下的个位块 → 位值算式 | 整数 `n=0–20`；进度分三步展示整体、十和个位、`n=10t+u`；`t=floor(n/10)`、`u=n−10t` | 端点 `0=10×0+0`、`20=10×2+0`；每根十格条由 10 个一组成；3 道练习；不覆盖其他拆分方法或加减算法；草稿待审核 |
| 路程、速度与时间：匀速直线运动 | 既有 2D 示意模型迁入小学数学目录 | 同方向匀速直线；时间进度转为经过时间，位置依据 `s=vt` 计算；示例单位为 m/s、s、m 且要求一致 | 公式含 `s=vt`、`v=s/t`（`t>0`）、`t=s/v`（`v>0`）；速度为零时路程为 0，`0/0` 边界不能唯一反求；动画限恒速、不含变速/转弯；三道分别求路程、速度、时间的练习；草稿待审核 |
| 平均数的意义 | 独立懒加载 SVG：4 个同单位数据逐渐重新分配为相等份额 | 四个整数数据 0–20；默认 `2、4、6、8`；进度从原始数据推进到均分结果 | 显示总和、数据个数和 `平均数=总和/数据个数`；练习答案 `5、6、7.5`；非空同单位数据；上一批自动化验证通过并已部署；正式站 3 项 Chromium Playwright 验收通过（390/320px 桌面视口模拟），不等同真机/触屏/读屏验收 |
| 简单条形统计图：分类数据的数量比较 | 独立懒加载 SVG：四个水果类别用等宽、分开的条形表示 | 四类数量各为 0–20 个的整数；从 0 起的统一纵轴每格 4 个；进度依次展示类别、刻度、按数量画柱和比较结果 | 默认 `6、4、8、2`；柱高与数量成正比；保留零数量类别标签和位置；显示最大值/并列结果及每类读数；3 道练习；数据仅为示例，仍待学科审核 |
| 简单折线统计图：按时间观察变化 | 独立懒加载 SVG：按日期标出单变量读数并依序连接相邻点 | 周一至周五，0–30°C 整数气温、纵轴每格 5°C；进度依次展示时间轴、刻度、数据点、连接线与变化读数 | 默认 `12、16、14、22、20`；显示每日读数、最高点、相邻线段和首末差；数据为虚构示例；连线不代表中间时点实测或预测；3 道练习；草稿待审核 |
| 长方体与正方体的体积 | 复用阶段一 Three.js / React Three Fiber 长方体 3D 场景 | 长、宽、高 1–6 cm，步长 0.5 cm；进度从底部沿高累积，尺寸变化后即时重算 | 显示底面积 `l×w`、部分高度与 `V(t)`、目标 `V=lwh`；三边相等时标出正方体特例 `V=a³`；单位使用 cm²/cm³；草稿待审核 |
| 分数的意义与同分母比较 | 同一整体的 8 等分条形图，分别着色已取份数 | 分子参数改变着色份数；播放进度高亮正在观察的等分格 | 明示“同一个整体、每份等大”；固定分母 8 仅为展示便利，不代表分数限制；自动比较结果 |
| 小数在数轴上的位置 | SVG 0–2 数轴，整数刻度与十分位小刻度；当前点从 0 向目标小数移动 | 目标值滑块 0.1–1.9、步长 0.1；进度按十分位刻度推进，实时显示目标值、当前读数和“整数部分 + 十分位” | 一小格表示 `0.1=1/10`；只示范 0–2 内的一位小数，不覆盖百分位或小数四则运算，滑块范围不是小数定义限制 |
| 小数的位值与百分之一 | SVG 百分格将整体分成 100 格，每列 10 格 | 十分位与百分位数字各可在 0–9 调节；进度依次填色百分格并分别显示当前与目标 | 整列表示 `1/10`，一小格表示 `1/100`；模型选值范围 `0.00–0.99`，整个百格为 `1.00`；保留两位小数显示，非小数定义限制 |
| 小数加法中的数位对齐与进位 | 独立懒加载 SVG 竖式，按位对齐、补零及逐列进位 | 双百分位、两种单边十分位、双十分位四种模式；隐藏相应滑块，切回保留值 | 默认 `6.68+5.57=12.25`；双十分位 `6.6+5.5=12.10`；两个输入 1.00–9.99，总体和 2.00–19.98，固定两位；不涵盖负数或减法 |
| 小数减法中的数位对齐与退位 | 独立懒加载 SVG 竖式，按位对齐、补零及逐列借位 | 双百分位、两种单边十分位、双十分位四种模式；隐藏相应滑块，切回保留值 | `5.1−2.8=2.30`；输入 1.00–9.99 且 A≥B，总体差 0.00–8.99；A<B 明确提示，不输出负差 |
| 小数除以整数：按百分之一份数做竖式 | `DecimalIntegerDivisionAnimation` 独立懒加载 SVG：按进度展示小数点对齐、整数个百分之一的除法、余数补零和百分位结果；`precisionMode` 切换百分位/十分位输入 | 百分位模式 `H=0–999`，十分位模式 `T=0–99` 并归一化 `H=10T`；除数 `n=1–9`；十分位模式显示原始 `6.4` 与补零 `6.40`，隐藏 H 滑块，切回恢复 H 值 | `6.48÷3=2.16`、`6.4÷2=3.20` 为精确商；`6.4÷3` 补零后按百分位四舍五入为 `≈2.13`。4 道练习（含 6.4÷2），保留 3 道既有练习；近似结果带 `≈`；不涵盖负数、负除数、分数除数或超过两位小数精度；本地 typecheck、Vitest 140 个文件/882 项、开发/预览 Chromium E2E 各 176/176 及根路径构建均通过；Cloudflare Pages Production ID `913a4a28-9099-4160-a4f9-f97ee0bd90f0`，正式主题页与部署别名线上专项均通过；课程映射与学科审核待核 |
| 小数乘整数：把小数转化为整数计算 | 独立懒加载 SVG 重复分组与百分格；按进度从 `n` 组小数推进到整数个百分之一，再重组为十分之一、整单位与余数 | 整数部分、十分位、百分位数字均为 0–9，整数乘数 `n=0–9`；默认 `0.24×3=0.72`，含 `1.38×4=5.52`；最大例 `9.99×9=89.91` | `H=100m+10a+b` 个百分之一，计算 `nH` 后按百分之一复原；每 100 个重组为 1 个整体；单位图最多画 8 个方块，超过部分及总数以精确文本摘要显示，百分格显示余数；乘积保留两位小数，演示端点不是公式限制；3 道练习；草稿待学科审核 |
| 小数乘小数：百分位因数与面积格 | `DecimalDecimalMultiplicationAnimation` 独立懒加载 SVG，100×100 概念格与交叠矩形，不逐格创建 10,000 个节点 | 双百分位；A 十分位/B 百分位；A 百分位/B 十分位；双十分位。隐藏不适用的滑块，切回恢复各自原值 | `P=AB/10,000`；十分位份数乘 10 转为百分位；`0.6×0.36=0.2160`、`0.24×0.3=0.0720`、`0.6×0.3=0.1800`；七道示例、六道练习；零与满格、四位积及输入范围为图示选择；代码 `4c2dd34`、Production `f9965cec-897f-4381-988c-589a3c7586aa`，验收见本文件开头；保持草稿 |
| 比的意义与比值 | 独立懒加载 SVG：同单位红球/蓝球计数，按“数一数—按红:蓝写比—两项同除约分—计算比值”逐步呈现 | 红球 `a=0–12`、蓝球 `b=1–12`；播放进度依次揭示球数、原始比、最简整数比与比值；滑块实时更新 | 默认 `6:4→3:2`、`6÷4=3/2=1.5`；`a=0` 可演示、后项不可为 0；非终止小数明确使用 `≈`。附三道可提交练习；不覆盖一般比、比例方程或异单位比率，仍待学科审核 |
| 百分数的意义 | 独立懒加载 SVG 百分格，将一个整体平均分成 100 格；逐格展示部分占整体的比例 | 目标百分数为 0–100 整数，默认 34%；进度控制当前填色格数；同步显示当前与目标、百分数/分数/小数 | `34%=34/100=0.34`，含 0% 与 100% 两端；`9%=0.09`、`90%=0.90`；格图范围不限制百分数定义。3 道练习；草稿待审核 |
| 求一个数量的百分之几 | 独立 SVG 将整体均分为 10 组，按进度逐步选择部分 | 整体量 10–100、步长 10；百分数 p 为 0–100%、步长 10；默认整体 60、p=30%，进度从未选择到选择部分 | 部分量=整体量×p/100；默认 `60×30%=18`。范围仅为举例，不限制百分数或公式；`80×25%=20` 是动画范围外的计算例；练习 `60×30%=18`、`80×25%=20`、`70×0%=0`。不覆盖比例方程、倒求整体及百分率等更广内容；草稿待审核 |
| 一个数是另一个数的百分之几 | 独立懒加载 SVG 百分率刻度：基准量条代表 100%，比较量条按进度延伸至目标比例 | 基准量 N=50–100、比较量 A=0–200，步长均为 10；播放进度依次显示基准、定位比较量、比值和百分数换算 | `p%=A/N×100%`，同单位、`A≥0`、`N>0`；当前刻度显示 0–400%，默认 `40/60=2/3≈66.67%`，`80/50=160%` 展示超过 100%；3 道练习，草稿待审核 |
| 百分比增加与减少 | 独立懒加载 SVG：原量与新量对照，按阶段揭示变化量和变化率 | O=20–100、N=0–200，步长均为 10；四阶段依次显示原量、新量、`|N−O|`、`|N−O|/O×100%`；默认 O=60、N=90 | 同类同单位，O>0、N≥0；增加/减少方向单独标注；端点 20→200 为 900% 增加、100→0 为 100% 减少、60→60 为 0% 不变；草稿待审核 |
| 已知百分率与比较量求基准量（历史批次） | 独立懒加载 SVG：同一数量刻度的两条比例条形图，逐步显示比较量 A、百分率 p 与基准量 N | A=10–100、p=10–200，步长均为 10；默认 A=30kg、p=50%；按同一数量刻度显示 30kg÷50%=60kg；端点 100kg÷10%=1000kg、10kg÷200%=5kg；结果需要舍入时标约等号；练习 30÷50%=60、80÷160%=50、25÷100%=25；仅纳入 A>0、p>0；草稿待审核 |
| 连续两次百分比变化 | 独立懒加载 SVG：原量、第一次结果 M、第二次结果 N 按进度依次展示，并分别标注两次变化率与总体变化率 | O=20–100、r1=-90–100、r2=-100–100，步长均为 10；默认 `100→120→96`；`M=O(1+r1/100)`、`N=M(1+r2/100)`；百分数数值满足 `((N−O)/O)×100 = r1+r2+r1*r2/100`，实际总体变化率为 `(r1+r2+r1*r2/100)%`，第二次以 M 为基准 | 同单位且 `O>0、r1>-100、r2≥-100`；默认总体变化率 -4%，三道练习答案 96、96、121；仅两次变化，不含连续更多次、倒求或真实利税；草稿待审核 |
| 长方形的周长与面积 | 边长为整数厘米的单位方格矩形 | 长、宽滑块改变格点阵列；播放进度逐格显示面积计数 | 每格代表 1 cm²；同步计算 `S=ab` 和 `P=2(a+b)`，分别显示 cm² 和 cm |
| 三角形面积推导 | 两个全等三角形中一块平移，拼成平行四边形 | 底边、高参数改变图形和面积；统一进度控制拼合过程 | 显示所选底边及对应垂直高；由 `bh` 为拼合面积推出单块 `bh/2`；注明钝角高可能落在延长线上 |
| 平行四边形面积转化 | 沿对应高剪下侧边三角形并平移，拼成长方形 | 底边、高参数同步更新；播放进度移动剪下部分 | 说明平移不改变面积；展示等底等高转化，明确斜边不可替代垂直高 |
| 圆面积公式动态推导 | 原圆等分扇形图与交错排列的波浪边界近似长方形 | 半径 `r`（2–6 cm）与偶数扇形数 `n`（8–64）实时调节；进度依次显示等分、交错排列、观察极限趋势（分割数需手动调节） | 底边弦长估值 `bₙ=nr sin(π/n)` 趋近半圆弧长 `πr`，有限分割的顶点间高度 `hₙ=r cos(π/n)` 趋近 `r`；有限分割边界仍有波纹，极限下 `S=πr²` |
| 圆周长与直径的关系 | 理想圆边界按进度描亮并展开为线段，与直径刻度比较（约 3.14 个直径）；同时标出圆心、半径和直径 | 直径 `d`（4–12 cm）与模拟读数偏差 `ε`（−0.2 至 +0.2 cm）实时调节；统一进度依次标出直径、展开周长、比较直径 | 理想圆线段使用精确关系 `C=πd=2πr`；实验读数 `Ĉ=C+ε` 及 `Ĉ/d` 只是模拟近似，真实实验需用细绳和测量工具，画面不是实测数据或真实尺度；明确 `π` 精确而 3.14/3.1416 是近似值 |

## 阶段三：初中数学首批动画

| 知识点 | 专属演示 | 进度与参数的含义 | 读数和教学边界 |
|---|---|---|---|
| 一次函数图像 | SVG 2D 坐标图（复用既有组件） | `k、b` 改变直线斜率和纵截距；进度点沿 `y=kx+b` 移动 | 当 `k=0` 时明确标注退化为常值函数；课程内容采用 `k≠0` 的一次函数约定；超出图窗时保留裁切提示 |
| 二次函数图像与参数 | 独立懒加载 SVG 坐标图 | `a、b、c` 实时重绘曲线；进度依次提示方程/开口、顶点/对称轴、对称关系和零点判断 | `a≠0` 时显示顶点、对称轴、`Δ=b²−4ac` 与 0/1/2 个实数零点；`a=0` 明确退化为一次或常值函数，二次特征标为不适用；图窗仅显示有限范围 |
| 一元一次方程的等式变形 | 两侧托盘保持平衡的天平示意，逐步显示代数式 | 时间进度依次展示原方程、两边同减常数、两边同除系数、代回检验；参数改变系数及常数 | 仅演示 `a>0` 整数、`b、c≥0` 的简化形式；明确除数非零和两边做相同运算的条件；实时显示解及检验式 |
| 勾股定理的面积拼图证明 | 四个全等直角三角形置于边长 `a+b` 的正方形，中央形成边长 `c` 的正方形 | 直角边参数重排四块三角形；进度依次显示拼放、中央面积、面积分解式和 `a²+b²=c²` | 明确只对直角三角形成立，`c` 为斜边；同步计算 `a²`、`b²`、`c²`，单位使用 cm² |

四种初中数学条目中新增的方程、勾股和二次函数动画按需加载，各自依据对应知识模型计算，并与共享播放、暂停、重置、速度、进度和参数控件连接；一次函数保留原组件实现。它们不是通用装饰动画。

## 阶段四：高中数学首批动画

| 知识点 | 专属演示 | 进度与参数的含义 | 读数和教学边界 |
|---|---|---|---|
| 单位圆上的三角函数 | SVG 单位圆、半径、角度弧、坐标投影，以及同步正弦曲线 | 目标角度参数范围 0°–360°；统一进度将当前角度从 0° 推进至目标角，圆上点、投影与曲线描迹同步 | 角度输入为度数，模型内部换算为弧度；横坐标计算 cos θ，纵坐标计算 sin θ；只表示单位圆和一周曲线，不覆盖其他三角函数内容 |
| 等差数列通项与前 n 项和 | 参数生成等差数列柱图；按首末对称项着色，并显示当前项与求和关系 | 首项、公差和项数参数改变所有项；进度在数列各项间定位；公式读数实时重算 | 本图仅取正整数首项/公差和 4–10 项；通项和配对求和按数列定义计算，奇数项中间项自配；当前统计范围不是公式定义限制 |

两种高中数学动画采用独立懒加载 SVG 组件，不新增运行时依赖。动画模型和数据公式分开维护；通用播放时间轴提供逐点/逐项定位，参数滑块实时重算读数。窄屏下演示画布可横向查看；真实手机设备上的触控可用性仍待专项验收。

## 阶段五：初中物理首批动画

| 知识点 | 专属演示 | 进度与参数的含义 | 读数、方向和模型边界 |
|---|---|---|---|
| 竖直自由落体：下落距离与速度 | `FreeFallAnimation` 经 `free-fall-2d` 独立懒加载 SVG：下落物体、速度箭头、重力箭头及当前读数 | 目标时间 `t=0–4 s`（步长 0.1 s），默认 `2 s`；进度将目标时间映射为当前计算用时刻，非实验计时 | `h=½gt²`、`v=gt`；从静止释放、竖直向下为正、取 `g=9.8 m/s²`，默认目标读数 `h=19.6 m、v=19.6 m/s`。图形高度不按真实比例，箭头只示方向；不模拟空气阻力、地面、碰撞、反弹或真实时间误差；三道练习；主题保持草稿，课程映射与学科审核待核 |
| 竖直上抛：速度变化与最大高度 | `VerticalUpwardThrowAnimation` 经 `vertical-upward-throw-2d` 独立懒加载 SVG：抛出位置、上升物体、向上速度箭头及向下加速度箭头；读数包含当前上升时间/位移/速度、加速度与最高点高度 | `v₀=4–30 m/s`（步长 2）、`g=9.0–10.6 m/s²`（步长 0.2）；进度只映射到 `0–t_apex`，不是物理时间测量 | 默认 `v₀=20 m/s、g=9.8 m/s²` 得最高点 `t≈2.04 s、h≈20.41 m`；到顶时 `v=0` 且 `a=−g`，速度箭头隐藏、重力加速度箭头仍向下。图形不按比例，不表示地面，不模拟下降/碰撞；三道练习；草稿，教材映射与学科审核待核 |
| 竖直上抛：最高点后的下降 | `VerticalUpwardDescentAnimation` 经 `vertical-upward-descent-2d` 独立懒加载 SVG：最高点、下降物体、向下速度与加速度箭头，联动显示 `τ、h、v、a、hmax` | `v₀=4–30 m/s`（步长 2）、`g=9.0–10.6 m/s²`（步长 0.2）；以最高点为 `τ=0`，进度只映射到 `0–v₀/g`，不是物理时间测量 | `h=hmax−½gτ²`、`v=−gτ`、`a=−g`；默认沿用 `v₀=20 m/s、g=9.8 m/s²`，终点回到抛出高度；不表示地面，不模拟碰撞/反弹；草稿，课程/学科审核待完成 |

| 密度与排水法测体积 | SVG 天平、量筒液面与物体浸入过程 | 质量 m（100–1000 g）和物体体积 V（100–500 cm³）独立调节；播放进度按“称质量—浸入读数—计算密度”步骤推进 | 量筒初读 V₀=100 cm³，浸入后 V₁=V₀+V，物体体积用 V₁−V₀；按 ρ=m/V 计算 g/cm³，并乘 1000 显示 kg/m³。排水法仅适用于不溶、不吸水且可完全浸没固体；无刻度误差/气泡模拟，画面为示意 |
| 平面镜的光反射定律（既有主题） | SVG 平面镜、法线、入射与反射光线和两侧角弧 | 入射角参数 0°–75°；播放前半描画入射光线，后半描画反射光线 | 两角均从入射点处的法线量起；模型令 θᵣ=θᵢ，镜面水平、法线竖直。只演示理想平面镜的二维镜面反射，不模拟粗糙面的漫反射、光强或折射 |
| 平面镜成像的物像关系（上一批） | `PlaneMirrorImageAnimation` 独立懒加载 SVG：镜面、镜前物体、镜后虚像、两条真实反射光线及其虚线反向延长线 | 物距 `0.5–3 m`、物高 `0.5–2 m`；参数改变时由纯模型同步更新像距、像高与光线路径；播放进度只推进构图讲解 | 默认 `dₒ=dᵢ=1.5 m、hₒ=hᵢ=1.0 m`；像正立、等大、虚像；真实反射光线不穿镜且不在镜后相交；不模拟曲面镜、透镜、视野、强度、镜面误差或三维观察者，不声称“左右颠倒”；三道练习答案 `2、1.2、0.75` |
| 理想凸透镜成像：物体位于焦距外（上一批） | `ConvergingLensRealImageAnimation` 独立懒加载 SVG：光轴、凸透镜、焦点、直立物体、倒立实像及平行光、光心光、焦点光三条近轴主光线 | `f=0.5–1.0 m`、`dₒ=1.5–4.0 m`、`hₒ=0.5–2.0 m`；参数变化实时重算 `dᵢ`、`hᵢ`、`m` 和主光线共点；播放进度推进三步作图讲解 | 默认 `f=1 m、dₒ=2 m、hₒ=1 m`，`dᵢ=2 m、hᵢ=−1 m、m=−1`；根据 `dₒ` 与 `2f` 标注放大/等大/缩小；所有组合满足 `dₒ>f`；二维近轴示意，不含焦内虚像、焦平面、厚透镜、像差、光强或真实清晰度；三道练习答案 `15、−1、−4` |
| 理想凸透镜成像：物体位于焦距内（上一批） | `converging-lens-virtual-image-2d` 按需加载 `ConvergingLensVirtualImageAnimation`；SVG 区分透镜后的真实发散光线与物体同侧的虚线反向延长线 | `f=0.5–1.0 m`、`dₒ=0.1–0.3 m`、`hₒ=0.5–2.0 m`；参数改变时实时更新像距、放大率与像高；播放进度推进作图讲解 | 默认 `f=1 m、dₒ=0.20 m、hₒ=1 m` 得 `dᵢ=−0.25 m、m=1.25、hᵢ=1.25 m`；实际折射光线发散，反向延长线在物体同侧相交；像正立、放大、不能投屏；严格焦距内，不包含 `dₒ=f` 无穷远像；三道练习答案 `−10、1.5、4`；草稿待审核 |
| 理想凹透镜成像：正立、缩小的虚像（上一批） | `diverging-lens-virtual-image-2d` 按需加载 `DivergingLensImageAnimation`；SVG 将透镜后的实际发散折射光与物侧虚线反向延长线分开 | `f=−1.0…−0.5 m`、`dₒ=0.8…4.0 m`、`hₒ=0.5…2.0 m`；参数实时更新 `dᵢ、m、hᵢ`；播放进度只推进作图讲解 | 默认 `f=−1 m、dₒ=2 m、hₒ=1 m` 得 `dᵢ≈−0.67 m、m≈0.33、hᵢ≈0.33 m`；像位于物侧焦点与透镜之间，正立、缩小、不能投屏；虚线反向延长线相交而实际光线发散；有限正物距无焦平面奇点；练习答案 `−5、0.5、1.5`；草稿待审核 |
| 欧姆定律与简单电路 | SVG 单电源、单欧姆电阻闭合电路，带方向箭头和相对量程电流条 | U（1–6 V）和 R（10–60 Ω）改变后实时计算 I=U/R；播放进度只移动方向示意虚线 | 电源外的常规电流从正极经电阻到负极；最高电流 0.60 A，与读数条量程一致。虚线速度不表示真实电荷漂移速度；假设欧姆导体工作条件/温度不变，忽略导线电阻和电源内阻 |
| 串联与并联电路中的电流、电压关系（上一批） | 独立懒加载 SVG：以可访问的连接方式按钮在两电阻纯串联/纯并联拓扑间切换，显示常规电流方向和每个元件读数 | 连接方式为离散选择；电压 1–12 V、电阻各 10–60 Ω（步长 5 Ω），实时更新等效电阻、总电流和支路电压/电流 | 默认 6 V、20 Ω、30 Ω；串联显示 50 Ω、0.12 A、2.4 V/3.6 V；并联显示 12 Ω、0.50 A、每支路 6 V 与 0.30 A/0.20 A。忽略导线电阻、电源内阻；只含两只欧姆电阻，不含混联；三道练习；历史批次草稿 |
| 串联与并联组合的混联电路（上一批） | `MixedSeriesParallelCircuitAnimation` 独立懒加载 SVG：电源、串联电阻 `R₁`、共享同一对节点的 `R₂∥R₃`、极性、电流箭头和六项实时读数 | `U=0–24 V`（步长 1）、`R₁=10–50 Ω`（步长 10）、`R₂/R₃=10–60 Ω`（步长 10）；参数改变后重算并联等效、总等效、主干和支路电流、电压 | 默认 `12 V、20 Ω、30 Ω、60 Ω` 得 `R₂₃=20 Ω、R_eq=40 Ω、I=I₁=0.30 A、U₁=U₂₃=6 V、I₂=0.20 A、I₃=0.10 A`；箭头表示外电路常规电流，电子漂移相反；动画进度只提示化简，不表示通电时间；不推广到任意网状电路或瞬态；三道练习；草稿待审核 |
| 直流电路中的电功率与电能 | `ElectricPowerEnergyAnimation` 独立懒加载 SVG：理想直流单回路、固定欧姆电阻、能量读数 | `U=1–12 V`、`R=10–60 Ω`（步长 5 Ω）、`Δt=1–10 min`；参数改变后重算电流、功率、电能；时间换算为秒；进度只推进讲解步骤 | 默认 `6 V、20 Ω、1 min` 显示 `0.30 A、1.80 W、108 J、0.0300 Wh`；`P=I²R=U²/R` 限欧姆电阻，`E=PΔt` 限恒功率；动画不是电荷漂移速度或温升模拟；三道练习；草稿待审核 |
| 焦耳定律与电流的热效应（上一批） | `JouleHeatingAnimation` 经 `joule-heating-2d` 独立懒加载 SVG：理想稳态直流、恒定欧姆电阻、功率与累计热量读数；橙色只作能量转化示意 | `I=0–2 A`、`R=10–60 Ω`、持续时间 `0–10 min`（内部换算为秒）；讲解进度只切换公式步骤，不表示物理通电时间 | 默认 `0.50 A、20 Ω、60 s` 显示 `5.00 W、300 J、0.0833 Wh`；`Q=I²RΔt` 限恒定电流/电阻区间；时变积分不模拟；不显示温升、热容量、散热或一般负载；3 道练习；草稿待审 |
| 比热容与温度变化（上一批） | `SpecificHeatAnimation` 独立懒加载 SVG：物体示意、温度计、`Q=mcΔT` 与能量读数 | 质量、比热容及非负温差参数实时重算；进度只切换讲解步骤，不代表真实加热时间 | 默认水样例 `0.50 kg、4184 J/(kg·°C)、50°C→104,600 J=104.6 kJ`；固定物态、`c` 近似恒定、吸热升温且无其他能量交换；不含相变、散热、做功、混合/量热、温度分布或温变物性；三道练习；草稿待审核 |
| 同种液体混合后的热平衡温度 | `ThermalEquilibriumMixingAnimation` 通过 `thermal-equilibrium-mixing-2d` 独立懒加载 SVG：热水、冷水、绝热混合流程、共同温度与两侧热量收支 | 热水/冷水质量及初温变化后，纯模型实时重算质量加权平衡温度、放热和吸热；播放进度切换比较初温、热量守恒与公式化简步骤，不表示真实混合时间 | 默认 `0.20 kg、80°C` 与 `0.40 kg、20°C` 得 `T_f=40°C`、两侧各 `33,472 J`；限同种液态水、相同且近似恒定比热容、理想绝热；忽略杯壁、环境散热、蒸发与相变；质量/温度控件范围只作示例；三道练习；草稿待审核 |
| 冰在熔点熔化时的潜热（上一批） | `LatentHeatOfFusionAnimation` 通过 `latent-heat-of-fusion-2d` 独立懒加载 SVG：冰块逐渐减少、液态水逐渐增加，并同步呈现熔化分数、质量与潜热读数 | 初始冰质量默认 0.50 kg；进度 0–1 表示已熔化质量占比，不代表经过时间；参数改变后实时重算已熔质量、剩余冰质量与吸热量 | `Q=m_melt L_f`、`L_f=334,000 J/kg`；默认全熔 167,000 J、半熔 83,500 J；标准大气压下初始 0°C 纯冰，冰水共存/刚好全熔仍为 0°C；不模拟低温升温、全熔后升温、混合、热损耗或真实熔化速率；草稿待审核 |
| 固体的线膨胀与温度变化（上一批） | `LinearThermalExpansionAnimation` 经 `linear-thermal-expansion-2d` 独立懒加载 SVG：示意杆、温度变化箭头、初始/末长与 `ΔL` 读数 | 材料、初始长度 `1–5 m`、温差 `−50–50°C` 实时联动；正温差伸长、负温差收缩、零温差长度不变；进度仅切换讲解步骤，不表示真实伸缩时间 | `ΔL=αL₀ΔT`、`L=L₀+ΔL`；默认 2.000 m 铝杆升温 40°C，`ΔL=2.000 mm`、末长 2.002000 m；铁/铜/铝取 12/17/25 ×10⁻⁶/°C 代表值。图形长度变化视觉夸大并注明不按比例；只限小温差、自由、均匀且近似各向同性固体，不含约束热应力、温度不均、相变或体积膨胀；三道练习；草稿待审核 |
| 弹簧弹力与伸长量：胡克定律（上一批） | `HookesLawAnimation` 经 `hookes-law-2d` 独立懒加载 SVG：水平弹簧、位移标记、方向相反的恢复力箭头及力—位移关系图 | 弹簧劲度系数 `k` 和带符号位移 `x` 实时联动；向右为正，`x>0` 表示伸长、`x<0` 表示压缩；进度仅逐步显示目标形变，不代表时间或振荡 | `Fₛ=−kx`；默认 `k=40 N/m、x=+0.050 m`，`Fₛ=−2.0 N`。仅限单根理想弹簧一维静态、小形变线性弹性区；不模拟振荡、速度、阻尼、势能或非线性响应；三道练习；草稿待审核 |
| 弹簧的弹性势能与形变量（上一批） | `SpringElasticPotentialEnergyAnimation` 经 `spring-elastic-potential-energy-2d` 独立懒加载 SVG：联动弹簧形变、`Uₛ=½kx²` 抛物线、弹簧功与势能读数 | 劲度系数 `k=10–100 N/m`（步长 10）和带符号形变量 `x` 实时联动；伸长为正、压缩为负；进度是“形变—势能曲线—功与势能关系”的讲解步骤，不代表时间 | 以未形变位置为势能零点，`Uₛ=½kx²`；默认 `k=40 N/m、x=±0.050 m` 均为 `0.050 J`，并区分 `Wₛ=−ΔUₛ` 与外力功。仅在准静态、无耗散且动能变化可忽略时，从未形变位置到目标形变的外力功等于势能增加；仅限单根理想弹簧的小形变线性弹性区，不外推非线性响应、振荡、阻尼或永久形变；三道练习；来源 [OpenStax College Physics 2e §7.4](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy) 与 [OpenStax University Physics Volume 1 §8.1](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system)；草稿待审核 |
| 回声测距：声音往返时间与距离（上一批） | `EchoDistanceAnimation` 经 `echo-distance-2d` 独立懒加载 SVG：声音脉冲由声源前往固定反射面并返回，显示往返路径、时间与距离读数 | 声速 `331–343 m/s`、回声往返时间 `0.10–0.60 s` 实时联动；播放进度展示去程与回程讲解阶段，不是按真实声速运行的物理时间 | `vtₑ=2d`、`d=vtₑ/2`、`tₑ=2d/v`；默认 `v=343 m/s、tₑ=0.40 s`，单程 `68.6 m`、总路程 `137.2 m`；343 m/s 仅为空气约 20°C 的近似示例。假设声源静止、反射面固定、同一介质声速已知且恒定，忽略反射/接收延迟；不模拟空气流动、噪声、多重回声或移动反射面；三道练习；来源 OpenStax Physics §14.1、College Physics 2e §17.2、University Physics Volume 1 §17.2；草稿待审核 |
| 声音的波速、频率与波长（上一批） | `SoundWaveRelationAnimation` 经 `sound-wave-relation-2d` 独立懒加载 SVG；沿传播轴排列的质点疏密表示纵波，相邻压缩区标出波长，不画成横向振幅曲线 | 介质按钮在空气/淡水的代表速度间切换，声源频率 `200–1000 Hz`（步长 100）可调；进度依次提示声源频率、介质波速、压缩区波长和 `v=fλ`，不表示传播时间 | 默认空气约 20°C `v=343 m/s、f=500 Hz、λ=0.686 m`；淡水约 20°C `v=1480 m/s`、同频 `λ=2.960 m`。由 `v=λ/T`、`f=1/T` 得 `v=fλ`；固定介质时 v 近似不变，增大 f 会缩短 λ；不模拟频散、声强、衰减、反射或完整介质边界过程；三道练习；纯模型 `src/lib/soundWaveRelation.ts`；草稿待审核 |
| 声音强度与分贝：距离平方反比（上一批） | `SoundIntensityLevelAnimation` 经 `sound-intensity-level-2d` 独立懒加载 SVG：理想点声源的球面波前截面、参考/观察半径、声强和声强级读数 | 参考声强级 `40–80 dB`、观察距离 `0.5–8 m`；进度逐步突出球面面积、强度定义、分贝定义和距离加倍结论，不表示传播时间 | 自由场、恒定声功率、各向同性点源：`I=P/(4πr²)`、`β=10log₁₀(I/I₀)`；默认 `1 m/60 dB→1.00×10⁻⁶ W/m²`，`2 m→2.50×10⁻⁷ W/m²/53.98 dB`；圆环为三维球面截面示意，不按强度比例填充；声强级不等同声压级或主观响度；不模拟反射、吸收、背景声、多声源或听觉加权；纯模型 `src/lib/soundIntensityLevel.ts`；声强动画块 5.26 kB（gzip 2.25 kB）；三道练习；Production `5b641eb7-54f6-4330-a516-f4f9a5b0bf85` 的部署别名与正式域名 Chromium 专项各 3/3；草稿待审核 |
| 浮力与阿基米德原理 | 专属懒加载 SVG：物体浸入液体并按比例展示排开液体体积与浮力读数 | 浸入比例改变排开体积 `V排`；体积控件以 L 输入并换算 m³；固定 `g=9.8 m/s²`，随进度更新读数 | `F浮=G排=m排g=ρ液gV排`，使用 SI 单位；仅展示排液体积与浮力，不模拟自由落体、不判断浮沉平衡、不扩展液体压强整章；三道练习已设计；已部署至正式站且线上 55 项浏览器验收通过，主题保持草稿 |
| 液体内部压强与深度关系 | 独立懒加载 SVG：显示液柱、自由液面、目标深度及压强方向/同深度示意，读数随参数更新 | 密度 `500–1500 kg/m³`、深度 `0–10 m`（步长 0.5 m），默认 `1000 kg/m³、5 m`；进度将探测点从液面推进至目标深度 | 读数为液柱压强增量 `Δp=ρgh`（表压），并与总压强 `p=p₀+ρgh` 区分；同种静止液体同一水平深度压强相同；固定 `g=9.8 m/s²`；只适用于静止、密度均匀液体，示意条不按绝对压强比例绘制；三道练习；主题保持草稿 |
| 杠杆平衡条件与力臂 | 独立懒加载 SVG：水平杠杆、固定支点、左右竖直向下力及两条垂直力臂；实时显示两侧力矩、净力矩、支点支持力和状态 | 两侧力各 0–50 N（步长 5 N），力臂各 0.5–2.5 m（步长 0.5 m）；播放进度推进标注、计算与力矩比较步骤，参数改变后即时重算 | 取逆时针为正，`τ净=F₁l₁−F₂l₂`；平衡时 `F₁l₁=F₂l₂`；默认两侧均为 30 N·m，净力矩 0，支持力 50 N。仅限水平、无质量刚性杠杆与两侧竖直向下力；非平衡只显示转动趋势，不模拟真实角位移或角加速度；草稿待审核 |
| 斜面提升中的机械效率 | 独立懒加载 SVG：固定直斜面、上升负载、几何高度/长度标注，以及推力、重力和等效阻力方向；旁列输入/有用/等效损耗功与效率 | `G=10–50 N`、`h=1–4 m`、`s=5–10 m`、`R=0–20 N`；默认 `30 N、2 m、5 m、5 N`；播放进度只推进四步公式讲解，不表示物理时间或真实轨迹 | `F=Gh/s+R`、`W_in=Fs`、`W_useful=Gh`、`W_loss=Rs`、`η≈70.59%`；`R=0` 显示理想无损 100%；箭头只示方向，图形不按力值/尺寸缩放，损耗不拆分成热；三道练习；记录仍为草稿 |
| 动滑轮的省力与距离关系 | 独立懒加载 SVG：固定绳端、单个随负载升降的动滑轮、两段支撑绳及只改向的定滑轮；右侧对照力—距离与功 | `G=20–100 N`（步长 10）、`h=0.2–1.0 m`（步长 0.2）；参数实时重算，进度表示目标提升比例和讲解步骤，不表示时间 | 默认 `G=40 N、h=0.6 m`，`F=20 N、s_rope=1.2 m、W_in=W_useful=24 J、η=100%`；箭头只示方向、图形非比例尺；假设轻绳、无质量无摩擦滑轮、匀速提升；现实损耗不在模型内；键盘可聚焦横向查看；三道练习；仍为草稿 |
| 理想定滑轮改变施力方向 | `FixedPulleyAnimation` 独立懒加载 SVG：固定轴、承重端、拉绳端、方向箭头与联动功/力/距离读数 | 质量 `m`、重力加速度 `g` 与目标高度 `h` 改变后实时重算；进度只表示提升比例与步骤，不代表时间 | 理想固定滑轮 `F=T=G=mg`、`s_rope=h`、`W_in=W_useful=mgh`、机械优势 1；默认 `5 kg、9.8 m/s²、0.50 m→49 N、0.50 m、24.5 J`；只改方向不省力；轻绳、无质量无摩擦滑轮、无打滑及匀速/准静态假设；三道练习；来源 OpenStax §9.3、Oregon State §5.4、UCSB；草稿待审核 |
| 理想滑轮组：承重绳段数、机械优势与距离关系 | `PulleySystemAnimation` 独立懒加载 SVG：按 `N=2–6` 展示不同理想穿绳示意，逐段编号承重绳，联动运动块、绳端方向、力/距离/功 | `G=40–160 N`（步长 20）、`h=0.2–1.0 m`（步长 0.1）、`N∈{2,3,4,5,6}`；默认 `G=120 N、h=0.50 m、N=4`；进度表示提升比例和讲解步骤，不代表真实时间 | `NT=G`、`F=T=G/N`、`MA=N`、`s_rope=Nh`、`W_in=W_useful=60 J`、`η=100%`（默认值）；奇数 N 锚于运动块、自由端向上拉，偶数 N 锚于固定支架、自由端向下拉；先数承重绳段、不按轮子数；无质量无摩擦理想假设，图形/箭头不按比例；三道练习；仍为草稿 |
| 固体压强与受力面积 | 独立懒加载 SVG：展示水平刚性支承、法向压力、实际接触面积、面积换算和同力下面积加倍后的压强对照 | `F⊥=20–100 N`、`S=10–100 cm²`（步长 10）；参数改变后即时换算为 m² 并重算 Pa；进度只控制三步讲解，不是物理时间 | 默认 `60 N、20 cm²→0.0020 m²→30,000 Pa`；面积加倍至 `40 cm²` 时为 `15,000 Pa`。图形不按实际尺寸绘制；箭头只示方向，不表示局部压强；替代文本和可见说明均限定仅无其他竖直外力/加速度时支持力等于重力；键盘可横向查看；三道练习；仍为草稿 |
| 水平面上滑动物体的动摩擦力（上一批） | `KineticFrictionAnimation` 经 `kinetic-friction-2d` 独立懒加载 SVG：并列呈现已发生的相对滑动、相反方向的动摩擦力、竖直重力/支持力条件与实时大小读数 | `m=0.5–5 kg`（步长 0.5）、`μₖ=0–1.2`（步长 0.05）、相对滑动方向向左/向右；默认 `m=2 kg、μₖ=0.30`；进度只切换五步讲解，不表示真实时间或运动过程 | 仅当物体已相对静止水平面滑动、竖直方向无加速度且只有重力与支持力时用 `N=mg`；按接触面相关经验近似 `fₖ≈μₖN`；默认 `N=19.6 N、fₖ≈5.88 N`，方向与相对滑动相反；`μₖ` 不要求小于 1，箭头只示方向、不按力值缩放；不模拟静摩擦、起滑、减速、斜面或速度依赖；三道练习；草稿待审核 |
| 水平面上静止物体的静摩擦力（上一批） | `StaticFrictionAnimation` 经 `static-friction-2d` 独立懒加载 SVG：显示水平外力、反向静摩擦响应、竖直重力/支持力、可提供上限及实时读数 | `m=0.5–5 kg`（步长 0.5）、`μₛ=0–1.2`（步长 0.05）、`F∥=0–60 N`、水平外力向左/向右；默认 `m=2 kg、μₛ=0.50、F∥=4 N`；进度只推进概念步骤，不表示真实时间 | 单一水平外力且物体仍静止时 `fₛ=F∥`、方向相反；仅当竖直无加速度且只有重力/支持力时用 `N=mg`；默认 `N=19.6 N、fₛ,max=9.8 N、实际 fₛ=4 N`；覆盖零力、临界及超限，超限时不显示虚构实际值、不模拟起滑后过程；三道练习；主题保持草稿 |
| 牛顿第三定律：相互作用中的一对力（上一批） | `NewtonsThirdLawAnimation` 经 `newtons-third-law-2d` 独立懒加载 SVG：两物体相互作用的等大反向力箭头、各自单体受力图与合并系统示意 | 相互作用力大小 `F=0–50 N`、步长 `1 N`、默认 `20 N`；滑块改变共同大小，播放进度只推进四步概念讲解，不表示力随时间变化或物体运动 | 明示 `F⃗_A→B=−F⃗_B→A`、箭头作用对象不同；单体受力图只画作用于该物体的力，A+B 合系统外力图不画这对内力；说明作用力与反作用力不是同一物体上的平衡力，也不能据此认定加速度相同；零力端点不绘制零长度箭头；不模拟碰撞、形变、冲量、加速度或运动；三道练习；主题保持草稿 |
| 牛顿第一定律：合外力为零与惯性（上一批） | `NewtonsFirstLawAnimation` 经 `newtons-first-law-2d` 独立懒加载 SVG：单一物体、左右水平外力箭头、速度方向提示与力/速度读数 | 左右力 `0–50 N`、步长 `1 N`；初速度 `−5–5 m/s`、步长 `0.5 m/s`；默认左右各 `20 N`、`v₀=+2 m/s`；播放进度只推进讲解步骤，不表示真实运动或时间 | 仅当合外力为零时显示速度保持不变；惯性不是力。向右为正，`F_net=F_R−F_L`。若合力非零，只显示零合力条件不成立，不计算加速度、后续速度或位移；受力箭头只示水平方向，未展开垂直方向外力；三道练习；主题保持草稿 |
| 牛顿第二定律：合力、质量与加速度（上一批） | `JuniorNewtonsSecondLawAnimation` 经 `junior-newtons-second-law-2d` 独立懒加载 SVG：单一物体、左右水平外力箭头、加速度方向与实时读数 | 质量 `1–10 kg`（步长 0.5）、左右水平外力 `0–50 N`（步长 1 N）；默认 `m=2 kg、F_R=20 N、F_L=10 N`；参数驱动读数，进度只推进讲解步骤，不代表真实时间 | 向右为正，`F_net=F_R−F_L`、`a=F_net/m`；默认 `F_net=+10 N、a=+5 m/s²`；合力反向时加速度带负号，零合力时 `a=0` 但不表示静止；力箭头只示方向、箭头长度不表示力值；不计算速度、位移、时间过程或其他方向运动；三道练习；主题保持草稿 |
| 重力与质量：地球和月球上的重量对比（上一批） | `GravityWeightAnimation` 经 `junior-gravity-weight-2d` 独立懒加载 SVG：并列展示地球/月球、相同质量标记、各自重力箭头和读数 | 质量 `1–10 kg`（步长 1 kg），默认 5 kg；参数同步更新两处重力大小；进度从保持质量相同推进到比较重力大小，不代表运动或时间 | `F_g=mg`；代表值 `g_E=9.80 m/s²`、`g_M=1.62 m/s²`；默认同一 5 kg 物体分别为 49.0 N、8.10 N。重力方向指向天体中心，箭头仅作示意；不模拟秤的表观读数、其他力或运动；三道练习；主题保持草稿 |
| 连通器中的液面平衡 | `CommunicatingVesselsAnimation` 独立懒加载 SVG：窄管、宽管和斜壁管底部连通，展示等高自由面与同一水平面 A/B/C | 液体密度 `ρ=500–1500 kg/m³`、深度 `h=0.5–4 m`，默认 `1000 kg/m³、2 m`；进度只推进四步推导，不表示流动时间 | 显示 `pA=pB=pC`、`p=p₀+ρgh`、`Δp=ρgh` 与 `hA=hB=hC`；默认表压 `19,600 Pa`；仅限同种静止均匀液体、相同外压；不模拟流动、毛细效应或不同液体/外压；三道练习答案 `1.5、23520、不能`；草稿待审核 |
| 物体的浮沉条件 | 独立懒加载 SVG：完全浸没物体、浮力与物重共用线性比例条、净力及初始趋势读数 | 液体/物体密度各 `500–1500 kg/m³`（步长 100），体积 `0.5–5 L`（步长 0.5）；进度切换四步讲解，不表示时间，物体位置固定 | 默认 `1000/800 kg/m³、2 L` 得 `F浮=19.60 N、G=15.68 N、F合=+3.92 N`；等密度显示零合力/零初始加速度，更高物体密度显示下沉初始趋势。只判断完全浸没、静止释放瞬间；不绘制后续运动、阻力、水面或最终平衡；有具名可聚焦受力图区域，方向键横向查看；三道练习；草稿 |


本批小学数学主题 `primary-decimal-times-decimal` 使用整数百分位模型 `x=A/100`、`y=B/100` 和独立懒加载 SVG；100×100 概念面积网格表达 `0.24×0.36=864/10,000=0.0864`，实际以网格线和交叠矩形绘制，不创建 10,000 个格子节点。严格类型检查、Vitest 138 个文件/862 项、根路径 Production 构建及完整生产预览 Chromium E2E 173/173 均已通过；动画懒加载块 5.35 kB（gzip 1.94 kB）。已推送公开 `main` 提交 `f7d5670` 并部署 Cloudflare Pages Production（ID `e9b16ffd-efbf-497e-9bba-6459377ee6b6`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名主题页](https://e9b16ffd.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。正式域名和部署别名均通过线上 Chromium 验收：首页 80/27 统计、深链、草稿与公式、默认及零/满格边界、三道练习、320/390/1265 px 无横向溢出、Hash 刷新恢复默认值，页面异常数为 0。主题保持草稿，年级/教材映射和学科审核未完成。

上一批牛顿第三定律已随公开 `main` 提交 `27ceed6` 部署到 Cloudflare Pages Production（部署 ID `127a2305-f4d3-45ac-b03d-ce415bb34e15`）。正式域名和部署别名各通过 3/3 线上 Chromium 专项测试，覆盖当时的 73/38 首页统计、草稿状态、默认与端点受力矢量、三道练习、320 px 窄屏和 Hash 深链刷新。

上一批牛顿第一定律曾部署 Production：公开 `main` 提交 `7157a68`，部署 ID `6f2f1d01-3ce4-4988-85fd-51ccafa79fde`（[部署别名](https://6f2f1d01.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)）。根路径生产预览 E2E 159/159 通过；正式域名与部署别名各 3/3 项线上 Chromium 验收通过，覆盖 74/39 首页统计、草稿、默认力值与非零合力边界、三道练习、320 px 窄屏及 Hash 深链刷新恢复。主题仍为 `draft`、`lastReviewed=null`；课程映射和学科审核待完成。


## 阶段六：高中物理首批代表动画

| 知识点 | 专属演示 | 进度与参数的含义 | 读数、方向和模型边界 |
|---|---|---|---|
| 平抛运动（水平抛出） | SVG 抛体轨迹、共同时间进度、水平/竖直速度方向提示 | 进度映射到实际时间 `0≤t≤T`；水平初速度与初始高度滑块改变轨迹、飞行时间和射程 | `x=v₀t`、`y=h₀−gt²/2`、`vᵧ=−gt`；以地面投影为原点、+x 向右、+y 向上，忽略空气阻力且取恒定近地面 `g=9.8 m/s²`。只显示落地前，不模拟碰撞/反弹；速度箭头仅示方向且图形非统一比例尺 |
| 牛顿第二定律（一维恒力） | SVG 一维小车、合力与加速度方向箭头、带符号位移位置 | 进度表示从静止开始的时间；质量与可正可负的合力控制加速度和运动读数 | `a=Fₙₑₜ/m`、`v=at`、`Δx=at²/2`；+x 向右，负值代表向左。限惯性系、恒质量、恒合力与初速度为零，方向箭头不按量值缩放 |
| 机械能守恒：重力势能与动能转化 | SVG 下落物体、地面参考面、势能/动能/总能量读数 | 进度 `p∈[0,1]` 直接表示相对下落高度；质量与初始高度改变能量数值 | 从静止下落，`h=h₀(1−p)`，地面为势能零点；显示 `Eₚ=mgh`、`Eₖ=mg(h₀−h)`、`Eₚ+Eₖ=mgh₀` 与向下速度。忽略空气阻力、摩擦及转动能；不模拟落地碰撞，非保守力情形不适用此机械能守恒表达 |
| 动量守恒：一维完全非弹性碰撞 | SVG 两车沿一维轨道接近、碰撞粘连为合并小车；碰前/碰后总动量和动能并列读数 | 质量、两车带符号碰前速度改变共同末速度、动量及动能；进度表示接近—粘连—碰后，不代表真实碰撞时长 | `m₁u₁+m₂u₂=(m₁+m₂)v_f`；取 +x 向右，速度保留符号；要求碰撞期间系统净外力冲量可忽略，碰后两物体粘连。动量守恒而动能一般不守恒；示意参数范围保证两车接近，车体位置和动画时标并非测量尺度 |
| 一维理想弹性碰撞 | SVG 碰前/碰后两栏状态、两物体速度箭头、动量/动能及相对速度读数 | 质量与带符号碰前速度确定理想末速度；进度只选择三步讲解顺序，不表示时间或真实碰撞时长 | 同时满足 `m₁u₁+m₂u₂=m₁v₁′+m₂v₂′` 与 `½m₁u₁²+½m₂u₂²=½m₁v₁′²+½m₂v₂′²`，推出 `v₁′−v₂′=−(u₁−u₂)`；图示不检查位置接触/追及，不模拟碰撞过程、形变、旋转或能量耗散；3 道练习 |
| 匀速圆周运动与向心加速度 | SVG 圆形轨道、沿轨迹移动的质点、切向速度箭头和指向圆心的向心加速度箭头 | 质量、半径、速率改变 `a_c`、`F_c`、角速度与周期；进度映射为一周相位/时间；零速时质点静止 | `a_c=v²/r=ω²r`、`F_c=ma_c`、`ω=v/r`、`T=2πr/v (v>0)`；逆时针为正，速度沿切线，向心加速度和合径向力指向圆心。`F_c` 是合径向力，不是额外一种力；零速时周期未定义，半径和箭头长度均非实际比例 |
| 匀强电场中的带电粒子运动 | SVG 平行板、电场线、带符号抛物线轨迹、粒子及方向箭头，联动时间和五项 SI 读数 | 进度映射到入场后时间；质量（mg）、带符号电荷（nC）、电场强度（N/C）和水平初速度（m/s）调节运动 | `Fₑ=qE`、`aᵧ=qE/m`、`x=v₀t`、`y=qEt²/(2m)`、`vᵧ=qEt/m`；+y 沿电场，正电荷沿场方向、负电荷反向。忽略重力、磁场、阻力与板端边缘效应；场区长 0.40 m、板间距 0.080 m；只算到首次碰板或右端出场，角点同刻到达归为碰板，不模拟反弹/场外运动；箭头不按量值缩放 |

七种阶段六动画均为独立懒加载 SVG 组件，公式数据与计算模型分开，复用公共播放、暂停、重置、速度、进度和参数控制。数值模型拒绝越界输入；组件测试覆盖关键读数、带符号方向及对应终止边界。自动测试不能替代真实设备视觉、触控验收或教师审核。

## 生命周期、性能和验证边界

- 阶段二至阶段六新增动画多数为轻量 SVG，不新增运行时依赖；长方体与正方体体积继续复用现有 Three.js 场景，不新增 3D 场景依赖；动画组件按需加载。圆面积动画单独懒加载，分割数改变波纹密度与弦长估值；圆周长动画独立懒加载，区分精确理想几何读数与带 ε 的模拟测量。阶段七把详情页、KaTeX JavaScript 和首页长列表中的公式预览分开加载；公式预览通过 `IntersectionObserver` 接近视口时才渲染，并为不支持该 API 的浏览器提供直接渲染回退。
- 阶段七已有版本化本地收藏/已学完状态、详情页切换按钮、首页状态筛选与进度显示；宽幅 SVG 图形区支持键盘方向键横向查看。小数位值百分格、小数加减法、比主题、百分数意义、求一个数量的百分之几、百分率、百分比增减和基准量反求、连续两次百分比变化、液体压强、杠杆平衡及长方体体积 3D 演示均为独立按需加载模块；内容保持 `draft`。
- 比主题历史自动化验证：`npm run typecheck` 通过；Vitest 为 26 个测试文件、139 项全部通过。Playwright Chromium 开发服务器和根路径生产预览分别测试 18 项，均全部通过，包含比主题的详情、动画读数、参数变化和练习。上一批测试数字属于历史快照。首页页面级溢出在 320、360、375、390、430、768、1024 CSS px 视口中检查；这些测试不能替代真机验收、课程映射和教师审核。
- 上一批基准量反求批次的测试与 Cloudflare 部署记录保留为历史；上一批验证已完成：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 32 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 507.04 kB（gzip 155.23 kB）、新动画块 6.16 kB（gzip 2.25 kB），存在 Zod 注释和超过 500 kB 代码块警告；Cloudflare Production 发布 ID 为 `53453f50-345c-4d87-97aa-111de476702d`，正式站 3 项 Playwright Chromium 验收通过，覆盖首页 34/17、草稿、公式、默认值与端点、三道练习、Hash 深链刷新和 320/390 px 桌面模拟。不表示真机触屏、读屏或学科审核。自动化结果不等同学科、教材、真机或读屏审核。
- 历史百分率批次结果；当前百分比增减批次结果见下方。`PercentRateAnimation` 作为独立懒加载模块，约 5.72 kB（gzip 2.39 kB）；自动验收检查了 0%、100%、400% 端点、约分显示、进度步骤、练习及 390 px 视口详情页。
- 以上视口结果来自桌面 Chromium 的 CSS 视口模拟，不是实际手机或触屏验收；上一批也未测试屏幕阅读器、真实 GPU 帧率。横向滚动的触摸体验、不同屏幕下的图表可读性仍需逐设备检查。低画质模式、页面不可见时自动降帧、全屏和动画资源泄漏专项验证也尚未完成。

## 尚未实现

小学阶段仍待开发千分位及更高精度的加减法情形、其他运算与位值、更广的一般比和百分数应用（含比例方程等），以及除已实现的简单条形统计图和简单折线统计图外的其他统计图。当前小数加减法均支持双百分位、两种单边十分位与双十分位四种模式；减法仅接受 1.00–9.99 的正数输入，A<B 时按 B−A 逐列退位并显示负号，不扩展负数输入或更高精度。动画只是范围明确的位值示例，公式不受滑块范围限制；所有相关条目仍待审核。初中数学待继续覆盖整式、方程组与不等式、反比例函数、全等与相似、圆及锐角三角函数、统计与概率；高中数学及物理其他模块亦待逐项开发和审核。
## 历史批次：百分比增加与减少

历史快照：独立懒加载 SVG 分四阶段展示原量、新量、`|N−O|` 和 `|N−O|/O×100%`；O=20–100、N=0–200；默认 60→90 增加 50%，含 900%、100%、0% 边界。该历史验证与部署记录不属于当前批次。

## 历史批次：已知百分率与比较量求基准量

独立懒加载 SVG 使用 kg 和同一数量刻度条形图，逐步显示 A、p 与 N；A=10–100、p=10–200（步长 10），默认 30kg÷50%=60kg，端点 100kg÷10%=1000kg、10kg÷200%=5kg，结果需要舍入时标约等号；练习 30÷50%=60、80÷160%=50、25÷100%=25。仅处理 A>0、p>0，`p>100%` 合法；该历史批次测试与线上核验结果见[路线图](ROADMAP.md#历史批次已知百分率与比较量求基准量)。


## 上一批：连续两次百分比变化

独立懒加载 SVG 按进度展示 `O→M→N`，并显示两次变化率和总体变化率；公式使用百分数数值 `((N−O)/O)×100 = r1+r2+r1*r2/100`，实际总体变化率加 `%`；O=20–100、r1=-90–100、r2=-100–100，步长均为 10，默认 `100→120→96`、总体 -4%。第二次变化基准为 M；练习答案为 96、96、121。仅处理两次变化，不含连续更多次、倒求或真实利税。上一批验证已完成：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 32 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 507.04 kB（gzip 155.23 kB）、新动画块 6.16 kB（gzip 2.25 kB），存在 Zod 注释和超过 500 kB 代码块警告；Cloudflare Production 发布 ID 为 `53453f50-345c-4d87-97aa-111de476702d`，正式站 3 项 Playwright Chromium 验收通过，覆盖首页 34/17、草稿、公式、默认值与端点、三道练习、Hash 深链刷新和 320/390 px 桌面模拟。不表示真机触屏、读屏或学科审核。

## 历史批次：长方体与正方体的体积

长方体条目从阶段一工程演示迁入小学数学，复用既有 3D 场景和按需加载路径。长、宽、高清晰标为底面两边及垂直高；动画进度显示逐渐累积的高度和 `V(t)=l×w×h(t)`，旁列底面积 `B=l×w` 与目标体积。尺寸相等时显示正方体名称和 `V=a³` 特例读数。控件范围 1–6 cm、步长 0.5 cm；范围不限制公式。3 道练习、尺寸联动、正方体特例和 320 px 窄屏由 Playwright 覆盖；真实性能、真机触控、读屏和学科审核仍需独立检查。


## 历史批次：小学平均数

`primary-average-meaning` 使用独立懒加载 SVG：4 个同单位整数数据，范围 `0–20`，默认 `2、4、6、8`。播放过程逐渐将总量平均分成 4 份，同步显示总和、数据个数和平均数；练习答案 `5、6、7.5`。本批自动化验证通过并已部署；正式站 3 项 Chromium Playwright 验收通过，覆盖 390/320px 桌面视口模拟下的首页交互、四柱进度、`20÷4=5`、`24÷4=6`、播放/暂停/重置、三道练习和 Hash 刷新；不等同真机/触屏/读屏验收，学科审核仍待完成。来源方法核对使用 [OpenStax §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability) 与 [TI Mean as Fair Share](https://education.ti.com/en/building-concepts/activities/statistics/sequence1/mean-as-fair-share)。

## 历史批次：路程、速度与时间：匀速直线运动

既有匀速直线运动 2D 示意已迁入小学数学并保留 `uniform-motion` ID。演示只覆盖同方向恒速直线运动，使用 `s=vt`；反求速度要求 `t>0`，反求时间要求 `v>0`。速度为零时路程为 0；零时间的 `0/0` 不能反求速率，`s=0、v=0` 时 `0/0` 不能唯一反求时间。若速度是总路程/总时间的平均速率，关系可用于总路程，但动画不扩展至变速或转弯。示例采用 m/s、s、m 同单位，含三道分别求路程、速度、时间的练习。方法参考 [OpenStax §2.2 Speed and Velocity](https://openstax.org/books/physics/pages/2-2-speed-and-velocity)，不作中国教材映射；条目保持 `draft`、`lastReviewed=null`，学科审核、真实移动端和读屏验收待完成。


## 上一批：串联与并联电路

`SeriesParallelCircuitAnimation` 是独立懒加载 SVG，由 `series-parallel-circuit-2d` 注册；控制器通过可访问按钮组选择 `串联` 或 `并联`，滑块选择电压及两只电阻。连接状态和参数由纯计算模型重算，SVG 的辅助名称与可见读数同步；动画进度只影响电流方向虚线，不改变电学值。上一批桌面 Chromium 用例覆盖两种拓扑的关系、参数更新、首页入口、320 px CSS 视口、练习和 Hash 深链刷新；该桌面模拟不代表真机触控、读屏或学科审核。


## 上一批：杠杆平衡条件与力臂

`LeverBalanceAnimation` 通过 `lever-balance-2d` 懒加载注册。SVG 的辅助名称、力臂虚线、力矩读数和转动趋势状态由同一数值模型驱动；进度只推进教学标注，不模拟非平衡时的真实转动动力学。键盘方向键可在宽图区域内横向查看；开发与根路径生产预览的 Chromium 自动化各 61 项已通过，已部署至 Cloudflare Pages Production（`08f5e775`，提交 `f6a8df1` 已推送 `main`）；真实触屏和读屏专项检查仍待完成。


## 历史批次：恒力与直线位移同向时的机械功

`MechanicalWorkAnimation` 通过 `mechanical-work-2d` 懒加载注册。专属 SVG 只表示单个恒力沿直线位移方向做功：`F=0–50 N`（步长 5）、目标位移 `0–10 m`（步长 1），默认 `20 N`、`5 m`，总功 `100 J`。进度表示位移百分比而非时间或动力学；目标位移为零时起终点重合；图示按总位移归一化而非统一比例尺。读数遵循 `W=Fs`，零力或零位移均为 `0 J`；三道练习答案为 `48、0、500`。动画不扩展非同向力、变力、功率或净功；该历史批次的自动化与部署结果仅保留为历史快照，不属于当前批次验收。真机触屏与读屏验收尚未完成。


## 历史批次：恒力与直线位移同向时的区间平均机械功率

`MechanicalPowerAnimation` 通过独立懒加载注册项展示单个恒力的区间平均机械功率；计算模型使用 `W=Fs`、`P_avg=W/Δt=Fs/Δt`。参数为 `F=0–50 N`、`s=0–10 m`、`Δt=1–10 s`，默认 `20 N、5 m、10 s` 显示 `100 J、10 W`；`F=0` 或 `s=0` 时功及功率为 0，方向未定义。进度表示讲解步骤，不表示物理时间；非零力和位移同向。三道练习答案为 `6、40、250 W`。历史批次本地类型检查、314 项单测、根路径构建及开发版/生产预览各 67 项浏览器测试通过；正式部署和线上验收尚未完成。


## 上一批：斜面提升中的机械效率

`MechanicalEfficiencyAnimation` 由 `mechanical-efficiency-2d` 独立懒加载。滑块联动固定斜面示意及计算读数；`G=10–50 N`、`h=1–4 m`、`s=5–10 m`、`R=0–20 N`，默认 `F=17 N`、输入功 `85 J`、有用输出功 `60 J`、等效损耗功 `25 J`、效率 `70.59%`。阻力为零显示理想无损 100%。讲解进度仅控制公式步骤，非运动时间；SVG 力箭头仅示方向。5 项读数、来源于同一纯计算模型，含无障碍整体描述；公式、参数变化、理想边界、重置、三道练习和 320 px 页面宽度由新建单测与 Playwright 用例验收；桌面 CSS 视口模拟不等于真实触控或读屏测试。

## 上一批：动滑轮的省力与距离关系

`MovablePulleyAnimation` 通过 `movable-pulley-2d` 独立懒加载。SVG 绘制固定绳端、两段近似平行的支撑绳、与负载相连的动滑轮和仅改变拉绳方向的定滑轮；右侧实时呈现 `2T=G`、`F=T=G/2`、`s_rope=2h` 及理想功相等关系。计算由独立 `src/lib/movablePulley.ts` 驱动，进度更新负载与绳端位移，并显示四步讲解；它不表示物理时间，力箭头只示方向。具名、可聚焦的宽图区域支持键盘横向查看；读数和 SVG 替代描述同步说明理想模型边界。真实摩擦、滑轮质量、加速度、真机触控与读屏验收仍不包括在本批桌面自动化范围内。
上一批本地验收：严格类型检查通过；Vitest 60 个文件、330 项通过；Chromium 开发服务器及根路径生产预览各 73 项通过；根路径构建 `VITE_BASE_PATH=/ npm run build` 成功。入口 JS 575.32 kB（gzip 175.43 kB），动滑轮懒加载块 7.97 kB（gzip 2.98 kB）；构建仍有 Zod 依赖注释提示及 3D 分块 891.51 kB 的体积警告。Cloudflare Pages Production 部署 ID `6f46fc41-ae4d-4fb6-b867-67a3b650e1c0`，正式域名 73 项 Chromium 测试通过；不等同真机触控、读屏或学科审核。

## 上一批：固体压强与受力面积

`SolidPressureAnimation` 通过 `solid-pressure-2d` 独立懒加载；纯函数 `src/lib/solidPressure.ts` 将 cm² 转成 m² 后计算 `p=F⊥/S`。默认垂直压力 60 N、实际面积 20 cm²，显示 0.0020 m² 与 30,000 Pa；保持受力不变时展示面积加倍、压强减半。控制参数只覆盖面积和法向受力。动画的讲解进度不表示时间，压力箭头只示方向，接触图形不是实际比例尺，SVG 替代文本与可见说明均明确支持力等于重力的水平静止受力条件，并声明局部压强分布未模拟。键盘方向键可横向查看宽图；组件测试与 Playwright 用例覆盖默认/边界读数、换算、面积加倍、练习、草稿、窄屏和 Hash 深链。

上一批本地验收：`npm run typecheck` 通过；Vitest 62 个文件、337 项通过；Chromium 开发服务器和根路径生产预览各 76 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 580.10 kB（gzip 176.66 kB），固体压强懒加载块 6.10 kB（gzip 2.35 kB）；构建仍提示 Zod 依赖注释及 3D 分块 891.51 kB 的体积警告。已部署至 Cloudflare Pages Production（`262fadb1`），正式站 Chromium 线上验收 76 项通过；自动化不等同真机触控、读屏或学科审核。

## 上一批：物体的浮沉条件

`ObjectBuoyancyConditionAnimation` 经 `object-buoyancy-condition-2d` 独立懒加载；数值由纯函数 `src/lib/objectBuoyancy.ts` 计算。液体/物体密度各为 `500–1500 kg/m³`（步长 100），完全浸没体积为 `0.5–5 L`（步长 0.5），体积换算为 m³，固定 `g=9.8 m/s²`。默认读数 `19.60 N、15.68 N、+3.92 N`。浮力与物重在同一线性比例尺上显示；物体图形位置固定，避免误示为模拟运动。四步进度只切换讲解说明；等密度显示零合力和零初始加速度。可聚焦的具名宽图区域支持左右方向键查看；替代文本和可见说明同步说明模型边界。组件单测、主题/计算单测及 Playwright 覆盖默认和联动读数、状态趋势、讲解进度、三道练习、320px CSS 视口、键盘横向滚动及 Hash 深链刷新；桌面模拟不等同真机触控、读屏或学科审核。


## 上一批：物体漂浮与悬浮的平衡条件

`FloatingEquilibriumAnimation` 经 `floating-equilibrium-2d` 独立懒加载；纯函数 `src/lib/floatingEquilibrium.ts` 按静态受力条件计算浸没比例、排开体积及浮力/物重。默认 `ρ液/ρ物=1000/600 kg/m³、V物=2 L`，显示部分浸没 60%、`V排=1.20 L`、`F浮=G=11.76 N`。等密度显示完全浸没中性浮力；物体更密则仅显示完全浸没受力不平衡，不模拟运动、沉底或稳定性。四步进度只切换讲解，不表示物理时间；具名宽图区域可聚焦并以方向键横向查看，替代文本与可见说明包含边界。


## 上一批：连通器中的液面平衡

`CommunicatingVesselsAnimation` 经 `communicating-vessels-2d` 独立懒加载；纯函数 `src/lib/communicatingVessels.ts` 计算 `Δp=ρgh`，固定重力默认值 `9.8 m/s²` 并校验有限输入。动画绘制底部连通的窄管、宽管和斜壁管，进度依次选择同一水平面、比较同深度压强、代入 `p=p₀+ρgh`、推出等高条件；进度不表示液体流动时间。默认 `ρ=1000 kg/m³、h=2 m` 显示 `19,600 Pa` 表压。边界限定同种静止均匀液体与相同自由面外压，不模拟流动、毛细效应、不同液体或不同外压；记录保持 `draft`、`lastReviewed=null`。

## 上一批：直流电路中的电功率与电能

`ElectricPowerEnergyAnimation` 通过 `electric-power-energy-2d` 注册项独立懒加载；数值由纯函数 `src/lib/electricPowerEnergy.ts` 计算。SVG 展示理想直流单回路、恒定欧姆电阻、功率与累计电能读数；共享进度只推进“欧姆定律求 I—求 P—恒功率累计 E”三步，不代表真实电路经过时间。`U、R、Δt` 参数实时更新 `I、P、E`；持续时间以分钟输入，模型先换为秒。默认 `6 V、20 Ω、1 min` 得 `0.30 A、1.80 W、108 J=0.0300 Wh`。动画与替代文本限定于单个稳态、固定阻值的欧姆电阻，明确 `P=I²R=U²/R` 不适用于任意器件、`E=PΔt` 要求恒功率；不模拟开关瞬态、导线/电源内阻、温升、电荷漂移或其他负载能量转化。三道练习、默认/参数联动、分钟转秒、端点、320px 视口、键盘横向查看和 Hash 深链由单元与 Playwright 覆盖；自动化不等于真实设备或读屏验收。

## 上一批：光的折射

| 知识点 | 专属演示 | 进度与参数的含义 | 读数、方向和模型边界 |
|---|---|---|---|
| 光的折射 | 二维单平面界面、法线、入射光线与折射光线的 SVG 示意 | `n1、n2=1–1.7`、步长 `0.001`；入射角交互 `0–89°`；进度只推进讲解步骤，不表示真实时间 | 角度从法线量起，`n1 sinθ1=n2 sinθ2`；默认 `1、1.333、45°→约32.04°`；高折射率侧更靠近法线、低折射率侧更远离；高折射率射向低折射率时 `sinθc=n2/n1`；临界状态折射角 θ2=90°（θc 本身通常不是 90°；玻璃 1.5 到空气 1.0 时约 41.81°），严格超过 θc 才全反射且不画反射光；浮点比较采用小容差；不模拟透镜、色散、反射强度；三道练习答案 `22.03、48.59、0` |

上一批通过完整开发版与根路径生产预览各 91 项 Chromium 测试，并通过正式站折射主题定向 3 项测试；Cloudflare Pages Production deployment ID `033178a0-ab9c-425c-911f-18402719eb28`。自动化不等于真机触控、读屏或学科审核。

## 上一批：平面镜成像的物像关系

| 知识点 | 专属演示 | 进度与参数的含义 | 读数、方向和模型边界 |
|---|---|---|---|
| 平面镜成像的物像关系 | `plane-mirror-image-2d` 按需加载 `PlaneMirrorImageAnimation`；SVG 分开绘制真实反射光线与镜后虚线反向延长线 | 物距 `0.5–3 m`、物高 `0.5–2 m`；模型同步更新像距和像高；播放进度只推进讲解，不表示物理时间 | `dᵢ=dₒ`、`hᵢ=hₒ`；默认像距 1.5 m、像高 1.0 m。像正立、等大且为虚像；两条真实反射光线留在镜前。练习答案 `2、1.2、0.75`；不模拟曲面镜、透镜、视野、强度、镜面误差或三维观察者；不作左右颠倒结论 |

计算模型 `src/lib/planeMirrorImage.ts` 为纯函数，组件与模型分别有单测，主题端到端测试覆盖首页、草稿标记、光线几何、参数联动、320 px 视口和三题。完整开发版与根路径生产预览各 94 项 Chromium 测试通过；正式站定向 3 项通过。Cloudflare Pages Production deployment ID `0fd9535a-427c-4898-915c-73a064729f44`。自动化不等同真机触控、读屏或学科审核。


## 上一批：凸透镜焦距内虚像动画

`ConvergingLensVirtualImageAnimation` 通过 `converging-lens-virtual-image-2d` 独立懒加载，并调用 `src/lib/thinConvergingLensVirtualImage.ts` 计算像距、带符号放大率和像高。SVG 中每条实际折射光线从透镜向右发散；相应虚线从透镜向物体侧反向延长，三条延长线共点于虚像。进度控制讲解步骤，不模拟真实时间；参数范围保证 `0<dₒ<f`，焦平面端点不可选。动画组件单测检查读数和几何，Playwright 覆盖首页、默认/联动值、窄屏及练习；开发版、根路径预览均 100 项全通过，正式域名和部署别名的主题定向检查也通过。所有内容仍为 `draft`，自动化不等于真实设备或学科审核。

## 上一批：理想凹透镜成虚像动画

`DivergingLensImageAnimation` 通过 `diverging-lens-virtual-image-2d` 独立懒加载，调用 `src/lib/thinDivergingLensImage.ts` 计算带符号像距、放大率和像高。SVG 将三条透镜后的实际发散折射光线与从透镜向物侧返回的虚线反向延长线分别绘制；延长线在焦点与透镜之间相交，真实光线不在像点会聚。进度只推进讲解步骤，不表示物理时间；参数始终满足 `f<0、dₒ>0、hₒ>0`，有限正物距下无焦平面奇点。组件单测覆盖读数和射线几何，Playwright 覆盖首页入口、草稿、默认及参数联动读数、320 px 窄屏和三道练习；全量开发版和根路径生产预览各 103 项通过。Cloudflare Pages Production 部署 ID `08c44af1-3827-4cc4-94ba-867258a975e0`，正式域名浏览器抽检通过。记录仍为 `draft`；自动化不等于真机触控、读屏或学科审核。

## 上一批：焦耳定律与电流的热效应

`JouleHeatingAnimation` 由 `joule-heating-2d` 独立懒加载，读取纯模型 `src/lib/jouleHeating.ts` 的功率、焦耳数与瓦时读数。SVG 以理想稳态直流和单个恒定欧姆电阻展示 `P=I²R`，并在恒定区间内累计 `Q=PΔt=I²RΔt`；控件持续时间用分钟输入并转换为秒，橙色区域只作能量转化提示，不模拟实际温升。动画进度只推进讲解，不表示时间；时变电流/电阻的一般积分、温升、热容量、散热、交流、暂态和一般电器均不在范围。三道练习、零电流/零时间、参数变化、端点、320 px 布局及 Hash 深链由组件/模型测试和 Playwright E2E 覆盖。Vitest 86 个文件、508 项通过；开发版和根路径生产预览各 110 项 Chromium E2E 通过。自动化不等同真实设备、触控、读屏或学科审核。

## 上一批：比热容与温度变化

`SpecificHeatAnimation` 经 `specific-heat-temperature-change-2d` 独立懒加载，读数由 `src/lib/specificHeat.ts` 纯模型计算。SVG 以水样例和简化温度计呈现 `Q=mcΔT`；参数更新质量、比热容与温差，进度只推进讲解步骤而不表示真实加热时间。默认 `0.50 kg、4184 J/(kg·°C)、50°C` 得 `104,600 J=104.6 kJ`；铜样例 `1.00 kg、385 J/(kg·°C)、50°C` 得 `19,250 J=19.25 kJ`。仅限单一均匀物质、固定物态、区间内比热容近似恒定、吸热升温和无其他能量交换；不模拟相变/潜热、散热、做功、混合/量热、温度分布或物性随温度变化。单位与关键读数、动画精度、参数联动、三道练习、320px CSS 视口及 Hash 深链由模型/组件测试和 E2E 覆盖。Vitest 88 个文件、525 项通过；开发版和根路径生产预览各 113 项 Chromium E2E 通过。桌面视口自动化不代表真机触控、读屏、教材映射或学科审核。Cloudflare Pages Production 部署 ID `7d848235-3a8f-41c8-9fcf-1e33c2aa473e`；正式域名与[部署别名](https://7d848235.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)各 3 项线上 Chromium E2E 通过，均返回 HTTP 200；部署 Source `6434614` 已推送至公开 `main`。


## 历史批次：同种液体混合后的热平衡温度

`ThermalEquilibriumMixingAnimation` 经 `thermal-equilibrium-mixing-2d` 独立懒加载，读数由 `src/lib/thermalEquilibriumMixing.ts` 纯模型计算。SVG 以两份水、热量传递箭头、理想绝热混合流程和共同温度呈现热平衡；参数更新两份水的质量与初温后，实时重算质量加权的 `T_f`、热水放热 `Q_h` 和冷水吸热 `Q_c`。分步讲解依次比较初温、表达 `Q_h=Q_c`，再约去相同的比热容得质量加权关系；进度不表示实际混合或传热时间。默认 `0.20 kg、80°C` 与 `0.40 kg、20°C` 得 `40°C`，两侧能量均为 `33,472 J`。模型只限同种液态水、相同比热容近似恒定和无外界热交换；不模拟杯壁热容量、散热、蒸发、相变或混合后温度分布。SVG 的替代文本说明共同温度、两侧热量相等及示意边界，读数区通过 `aria-live` 公布更新结果。

模型 21 项单测、主题契约测试、动画组件 3 项测试均通过；完整 Vitest 为 91 个文件、550 项通过。完整 Chromium Playwright 开发版和根路径生产预览各 116 项通过，新增用例覆盖首页 60/25 计数、草稿与深链、默认温度/热量、质量参数变化、KaTeX 渲染、三道练习，以及 320 px 桌面视口模拟无页面级横向溢出和刷新。根路径生产构建的动画懒加载块为 6.96 kB（gzip 2.48 kB）；Three.js 3D 大分块警告仍在。自动化不等同真实设备触控、读屏、教材映射或学科审核。


## 上一批：冰在熔点熔化时的潜热

主题专属 SVG 由 `latent-heat-of-fusion-2d` 注册并按需加载。图形把固态冰与液态水画在两个示意容器中，随进度连续降低冰的示意量、增加水的示意量，同时显示熔化分数、已熔化质量、剩余冰质量、吸收热量与全熔所需热量。图示体积不是按真实密度比例绘制；状态只表示标准大气压下初始 0°C 纯冰熔化过程，动画进度不代表时间。零进度与全熔端点分别用标签标出“尚无液态水”和“冰已融尽”。模型、端点图示、KaTeX 公式和主题路由均有针对性自动测试；记录仍为草稿。

Production 验收：Cloudflare Pages deployment `6b4bd867-be00-4705-9f8d-6bffb01cf0ef` 已上线。正式域名 `https://mathphysics-3d.pages.dev` 与部署别名 `https://6b4bd867.mathphysics-3d.pages.dev` 各 3 项主题 Chromium E2E 通过，覆盖首页入口/草稿、0/50/100% 熔化读数、练习、320px 桌面 CSS 视口模拟与 Hash 深链刷新；视口模拟不等于真实设备触控或读屏验收。

## 历史批次：弹簧的弹性势能与形变量

`SpringElasticPotentialEnergyAnimation` 经 `spring-elastic-potential-energy-2d` 独立懒加载 SVG；控制参数为 `k=10–100 N/m`（步长 10）和带符号形变量 `x`，伸长与压缩分别取正负值。交互联动弹簧形变、`Uₛ=½kx²` 的势能—形变量抛物线、弹簧功与势能读数；默认 `k=40 N/m、x=±0.050 m` 均显示 `Uₛ=0.050 J`，并显示从 `x=0` 出发的 `Wₛ=−ΔUₛ`。进度是形变、曲线和功—势能关系的讲解步骤，不表示时间。外力功等于势能增加的条件明确限定为从未形变位置到目标形变的准静态、无耗散过程且动能变化可忽略；不外推至非线性响应、振荡、阻尼或永久形变。三道练习、主题仍为 `draft`。来源：[OpenStax College Physics 2e §7.4](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy) 与 [OpenStax University Physics Volume 1 §8.1](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system)。

历史批次本地验收（弹簧弹性势能）：严格类型检查通过；Vitest 99 个文件、623 项通过；根路径生产预览 Playwright 128 项通过；动画懒加载块 6.72 kB（gzip 2.47 kB）。Cloudflare Pages Production `c8f60edb-2a25-4b95-8cc7-421131f1a5ce` 已部署在公开 `main`；正式域名和[部署别名](https://c8f60edb.mathphysics-3d.pages.dev)均通过线上主题专项检查。以上桌面浏览器自动化不等同真机触控、读屏或学科审核。


## 历史批次：大气压与托里拆利水银气压计

`AtmosphericPressureAnimation` 经 `atmospheric-pressure-2d` 独立懒加载，读数由 `src/lib/atmosphericPressure.ts` 纯函数计算。SVG 画出浸入槽内的封闭管、近似真空的管顶、槽面大气压力箭头和两液面之间的垂直高度差；公式区说明 `p_atm=p_top+ρgh≈ρgh`。默认标准大气压下显示 `759.47 mm Hg` 与 `10.33 m` 等效水柱；压强控件和“水银/水（等效比较）”按钮同步更新高度和当前液体读数。水银与水的剖面高度为概念示意、不按真实比例绘制。播放进度是讲解步骤，不是实际实验时间。图示和说明明确指出这是大气绝对压强的理想测量、不代表表压，也不模拟天气、海拔、管顶汞蒸气压、毛细效应、温度和读数误差。主题含三道练习，仍为 `draft`、`lastReviewed=null`。


## 已发布动画覆盖：正三棱柱的体积、侧面积与表面积（2026-12-06）
新增 `senior-regular-triangular-prism` 与动画注册项 `regular-triangular-prism-3d`。范围限定为两个全等正三角形底面、侧棱垂直底面的正三棱柱，`s>0、h>0`；`B=√3s²/4`、`V=Bh`、`S侧=3sh`、`S全=2B+3sh`。默认 `s=4 cm、h=6 cm` 时，`B=4√3 cm²`、`V=24√3 cm³`、`S侧=72 cm²`、`S全=(72+8√3) cm²`。

动画几何已统一前后底面与柱高向量；进度 `p` 表示从底面沿柱高方向截取的高度比例，截取子棱柱体积为 `pV`，不是时间。`p=0` 时不显示子棱柱；图形为二维 SVG 标注示意，不代表真实折叠、三维测量或物理运动，也不以透明度冒充体积/面积。

主题固定为 `reviewStatus: 'draft'`、`lastReviewed: null`。参考链接：[OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area)、[OpenStax Formula Review](https://openstax.org/books/contemporary-mathematics/pages/10-formula-review)；教育部课程背景：[教育部通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。这些链接仅作公式与课程背景参考，不声称教材映射或人工学科审核；真机触控与读屏验收仍待完成。

验证历史保留如下：全量 Vitest 初轮 **1408/1413**，另轮 **1410/1413**，随后 **1413/1413**；最终修正几何后 **244 文件、1416/1416**。严格 `typecheck` 与根路径 Production 构建通过；专项最初旧版 **2/2**，修正后独立端口现版 **4/4**。全量 Playwright 曾误连旧预览，结果 **0/552**，因测试环境错误不能称为通过；其后一次重跑卡住并中止，未得到完整结果；随后在独立 **4187** 端口全量运行时发现 22 条旧首页高中数学数量断言仍为 45（当前真实为 46），主动中止，实报 **168 通过、4 中断、382 未运行、0 失败**，不计作全量通过；该轮后已仅精确修正这 22 条断言，完整回归在独立端口重跑 **554/554 通过、0 失败**。额外桌面 Chromium 320px 视口检查：页面无横向溢出，动画区域可聚焦并用方向键横向滚动；这不是触控或读屏验收。

动画验收范围包括参数变化、进度边界、播放/暂停/重置、练习、SVG 可访问说明与窄屏键盘访问；自动化结果不等同真机触控、读屏或人工学科审核。

### 正三棱柱 Production 发布与线上核验
源码构建提交 `9e317fafe930eb993e3ce912f7af7f8bb1fd1eab` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 直接上传 Production（来源 `main`）部署 `7c9932a5-dd41-46f9-9e11-e56f1f3e30bc`，详情状态 `success`、204 个上传文件；[正式域名](https://mathphysics-3d.pages.dev)与[实际部署别名](https://7c9932a5.mathphysics-3d.pages.dev)均已核验。直接上传的部署元数据本身不能证明源码提交；上述构建提交为本地记录。
正式域名线上 Chromium 专项 **4 通过、0 失败**；部署别名线上 Chromium 专项 **4 通过、0 失败**，无重试；覆盖默认与边界参数、0/50/100% 截取、窄屏键盘、播放/暂停/重置和两道练习。
两域名下以下文件均为 **HTTP 200**，其 SHA-256 均与本地 `dist` 字节一致：
- `/index.html`: `f2b4030b3aae3b96dd0e93d947725cf01bce66e496d60997b6630da85884e133`；
- `/assets/index-CqfBvXiO.js`: `d5d777c14e23c9e615908247249517b834eeec05c0c401080dad30858894332a`；
- `/assets/RegularTriangularPrismAnimation-BO6gH6gU.js`: `93327d2fa3be7b18932d03e01c0b32957d2601cd235e20d54cf2549ea5ebcb31`。
线上桌面浏览器检查不等同真机触控、读屏或人工学科审核；主题继续保持 `draft`、`lastReviewed: null`。

## 已发布 Production 草稿批次：正四面体的表面积、高与体积（2026-12-06）
新增主题 `senior-regular-tetrahedron` 和动画注册项 `regular-tetrahedron-3d`，只讨论六条棱均等长、四面为全等正三角形且 `a>0` 的正四面体：单面 `S面=√3a²/4`，总表面积 `S=√3a²`，顶点到底面垂直高 `h=√6a/3`，体积 `V=S面h/3=√2a³/12`。例如 `a=4 cm` 时，单面 `4√3 cm²`，总面积 `16√3 cm²`，高 `4√6/3 cm`，体积 `16√2/3 cm³`。
动画为二维斜投影而非真实三维测量；进度 `p` 是从顶点向三个底面顶点截取的相似小正四面体的线性比例，体积是 `p³V` 而非 `pV`，p=0 不绘制子形体。独立审查发现并已修正初版推导中底面重心距离、底面积与总面积的混淆，以及错误的隐藏棱和描边遮盖问题；已增加相应回归测试。
引用：[MathWorld 正四面体](https://mathworld.wolfram.com/RegularTetrahedron.html)、[Curtin University 表面积与体积](https://uniskills.library.curtin.edu.au/numeracy/geometry-and-trigonometry/surface-area-volume-density/)；只作数学关系参考，不表示中国教材映射或人工学科审核。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；真机触控、读屏、人工学科审核尚未完成。
本地验证：修复前类型检查通过、Vitest **247 文件 1433/1433**、根路径构建通过；修复后严格类型检查通过、Vitest **247 文件 1438/1438**、根路径构建通过。修复后最初 4187 预览端口无法连接，浏览器测试尚未启动，不记作通过；使用新独立端口 4195，首页 HTML 与当前 `dist` 一致后，Chromium 专项 **5/5 通过、0 失败**，完整 E2E **559/559 通过、0 失败**。320/390px 仅为桌面 Chromium CSS 视口模拟，不等于真机触控或读屏验收。构建仍有依赖 Zod 注释提示与超过 500 kB 分块警告；个别代理尝试 pnpm 被 esbuild 构建脚本策略阻断，后用已安装的工具完成上述测试。
本批发布时运行时主题总数 131，高中数学 47。源码构建提交 `9af03ac4dd6b2a6de3d3dd489065faf95d117ee7` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages `mathphysics-3d` 直接上传 **205/205** 个文件至 **Production**，详情为 `success`，部署 ID `0079bb00-911b-4789-a762-e4a2aec169be`；项目列表标示 Production / main。直接上传的部署元数据不能证明源码提交，源码构建提交为单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://0079bb00.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），SHA-256 与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `f30fe0e98a37ad7a1982e7fdd6bcd9dda3e2e2ee19005ad69ad4bb95d3e27f1d` |
| `assets/index-DRfPCeBX.js` | `bd1aec1695b5ddc0daaea42a5969b71650cc4fe59526fb5baec5b303707c1435` |
| `assets/RegularTetrahedronAnimation-DC7dNEml.js` | `5e81411ffa014983dee938c416aaeb20dc695656751d580762d25d779f1e9c2c` |

## 已发布 Production 草稿批次：球的表面积与平方关系（2026-12-06）
新增 `senior-sphere-surface-area` 及独立动画 `sphere-surface-area-3d`，仅讨论普通球面 `r>0`：`d=2r`，`S=4πr²=πd²`，单位为平方长度；默认 `r=3 cm`、`d=6 cm` 得 `36π cm²≈113.10 cm²`。不讨论实心球体积、半球总面积、球壳、椭球或材料厚度；`r=1–6 cm` 为控件演示范围。球冠仅用于进度示意而不扩展一般球冠问题。
动画为二维投影、并非真实展开或测量：`p∈[0,1]` 是由南极向北极的球冠高度与直径之比；以 `h=2rp` 及球冠曲面面积 `2πrh` 得 `pS`，计入前后表面但不含截面。投影像素和颜色深浅不代表曲面面积；右侧圆仅示公式等价，并非球面展开图。初版在 100% 进度时只高亮半球却显示全部面积；独立审查发现并修正为覆盖整个投影，增加几何端点、半径比例及数值边界回归。进度端点 0 和 1 为覆盖的极限情形。
公式参考 [CK-12 球表面积](https://flexbooks.ck12.org/cbook/ck-12-middle-school-math-concepts-grade-8/section/8.14/primary/lesson/surface-area-of-spheres-msm8/)、[OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 与 [MathWorld 球冠](https://mathworld.wolfram.com/SphericalCap.html)；教育部通知仅为课程背景，不代表中国教材映射或人工学科审核。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，真机触控和读屏测试均未完成。
初次 pnpm 命令被 esbuild ignored-builds 策略阻断，未实际执行；初版单测曾因缺少 Vitest 导入、公式反斜杠及 3 处旧总数断言失败，修复后通过。浏览器代理尝试 `--project=chromium` 时因配置无该命名项目被拒绝，不计作通过。最终修正后严格 TypeScript 通过，Vitest **250 文件、1454/1454 通过、0 失败**；`VITE_BASE_PATH=/` Production 构建成功，保留 Zod 注释和大于 500 kB 分块提示；独立端口 4195 首页与 `dist` 一致，本地 Chromium 专项 **5/5**，完整回归 **564/564 通过、0 失败**。320/390 px 为桌面视口模拟，不等于真机触控或读屏验收。
本批运行时注册主题 132、高中数学 48；源码构建提交 `3fbf185914f24d752423bdb3ef0ebd74d31653ac` 已推送公开授权仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 **206/206** 文件至 **Production**，部署详情为 `success`、项目列表标示 Production / main，部署 ID `3b6c4920-2963-4c54-b95a-61af1a4324af`。直接上传的部署元数据不证明源码提交，构建提交为单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://3b6c4920.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），SHA-256 与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `beba32755e9a38913aae406b0962b02a628d4bb4fdc8f9afa877933e895ae92d` |
| `assets/index-DD7AoBqE.js` | `ba40b60d27285b9d73514ca17a3b81fb57f341d4846e7faab16729e78dc96f1c` |
| `assets/SphereSurfaceAreaAnimation-BwmUXwtB.js` | `fd3bf4c776ef9fbf8f5ee167c00988524962e351c88b76b8099836c62ba5c914` |

## 本地验证完成、Production 待部署：理想 RC 电路的电容充电（2026-12-13）


## 本地验证完成、Production 待部署：真空正弦平面电磁波传播（2026-12-20）
新增 `senior-vacuum-plane-wave` 与专属懒加载 SVG 动画 `senior-vacuum-plane-wave-2d`。模型限定均匀无限真空中的单色线偏振平面行波，坐标为 +x 向右、+y 向上、+z 出屏，采用 `E_y=E₀ sin(kx−sωt)`、`B_z=sE_y/c`（s=±1），明确 `c=fλ=ω/k`、`B₀=E₀/c`；方向反转同时翻转固定坐标中的 B_z，保证 E×B 指向传播方向。动画参数 f、E₀、传播方向均真实联动；进度 p 映射 `t=p/f` 的一个周期，不表示波产生或实时传播，SVG 纵向幅度为可读性缩放。排除天线/振荡电荷/边界激励、介质、吸收、反射、驻波、衍射和近场。来源：[OpenStax University Physics 2 §16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves)、[§16.3](https://openstax.org/books/university-physics-volume-2/pages/16-3-energy-carried-by-electromagnetic-waves) 与 [LibreTexts §12.2](https://phys.libretexts.org/Bookshelves/Waves_and_Acoustics/The_Physics_of_Waves_(Goergi)/12%3A_Polarization/12.02%3A_Electromagnetic_Waves)。

本地定向 Vitest **23/23**（模型、动画、主题）通过；严格 TypeScript、`npm run check:topic-index` **174/174** 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。新增 Playwright 专项覆盖目录计数、方向反转、频率/波长、进度映射、练习和 320px CSS 窄屏；尚未执行浏览器专项。保留已有 Zod 注释及大分块警告。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化不等同人工学科审核、教材版本映射、真机触控或真实读屏验收。

## 单项式乘多项式（两项正系数）（2026-12-20）
新增 `junior-monomial-multiply-polynomial` 专属懒加载 SVG：左侧固定显示将 `kx` 分配给括号内 `a` 与 `bx`，中部逐项计算 `kx·a=kax`、`kx·bx=kbx²` 并明确 `x·x=x²`，右侧汇总为 `kax+kbx²`。`k,a,b` 改变会同步更新等式、读数和可访问文本；进度只切换分配、相乘、汇总三步，不表示真实时间。舞台 `aria-label` 包含默认等式、两项结果、恒等式对所有实数（含 0）成立及范围说明；320px Chromium 检查页面与 SVG 文本边界无溢出，真实设备触控和人工读屏仍待完成。

线上验收：正式主题页与[Production 部署别名](https://2ee2bbb5.mathphysics-3d.pages.dev/#/topic/junior-monomial-multiply-polynomial) Chromium 专项各 4/4 通过，涵盖默认表达式、来源/草稿标记、控件驱动、三阶段、最大系数 SVG 文本边界、窄屏练习与刷新；全站 Production 预览 Chromium 834/834 通过。双域 270 个 dist 文件均以 HTTP 200 返回且字节长度与 SHA-256 一致（540/540）。

## 两个二项式相乘（正系数）（2026-12-20）
新增 `junior-binomial-multiply-binomial` 专属懒加载 SVG，将 `(ax+b)(cx+d)` 分成首×首、首×末、末×首、末×末四个可见乘积，再第五步合并 `adx+bcx=(ad+bc)x`。四个正整数参数 `a,b,c,d` 在 1–6 范围内联动输入、四项读数、合并表达式及最终展开式；默认结果 `2x²+11x+12`，最大参数时结果 `36x²+72x+36`。SVG 可访问名称说明分配路径、合并规则与有限参数范围；进度仅切换讲解阶段，不代表真实时间。

Production 验收：正式[主题页](https://mathphysics-3d.pages.dev/#/topic/junior-binomial-multiply-binomial)与[部署别名主题页](https://001fd7f1.mathphysics-3d.pages.dev/#/topic/junior-binomial-multiply-binomial)专项 Chromium 各 4/4 通过，验证默认/练习表达式、来源与草稿标记、参数联动、五阶段、最大系数 SVG 边界和窄屏布局；全站 Chromium 838/838 通过。两域 271 个 dist 文件共 542/542 次请求返回成功，字节长度及 SHA-256 匹配本地构建。

## 平方差公式（共轭二项式）（2026-12-20）
新增 `junior-difference-of-squares` 专属懒加载 SVG 动画 `JuniorDifferenceOfSquaresAnimation`。五阶段依次展示两个共轭括号的四项分配，并在第五阶段把 `−ax` 与 `+ax` 合并为 0，得到 `x²−a²`；参数 `a=1–6` 联动各项读数，进度只切换讲解阶段，不表示真实时间。专项检查覆盖默认公式与来源/草稿标记、参数变化、最大参数在 320px 视口下的图文边界、窄屏练习提交与刷新恢复默认值；正式域与[Production 部署别名](https://5b0f0ffd.mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares)线上 Chromium 各 4/4 通过。全站根路径 Production 预览 Chromium 842/842 通过；两域 272 个发布文件共 544/544 次 HTTP 200 响应的字节数和 SHA-256 均匹配本地构建。真实设备触控和人工读屏尚未验收。

## 完全平方公式（平方二项式）（2026-12-20）
新增 `junior-binomial-square` 专属懒加载 SVG 动画 `JuniorBinomialSquareAnimation`。五阶段分别展示平方二项式、逐项相乘、两项同号交叉项和最终展开式；加/减号切换与 `a=1–6` 参数同步更新公式、读数和可访问名称。动画进度只切换讲解阶段，不表示真实时间。专题 Chromium 覆盖入口、OpenStax 来源与草稿状态、正负号及参数联动、五阶段读数、320px 窄屏 SVG 文字边界、练习提交和刷新恢复；正式域与[最终 Production 部署别名](https://f2a9c65d.mathphysics-3d.pages.dev/#/topic/junior-binomial-square)线上各 4/4 通过。两域 273 个 dist 文件共 546/546 次响应均为 HTTP 200，字节数和 SHA-256 与本地根路径构建一致。真实设备触控和人工读屏尚未验收。
## 高中物理：单个点电荷产生的两点间电势差（2026-12-31）
新增 `senior-point-charge-potential-difference-2d` 专属懒加载 SVG 三阶段讲解：第 1 步定位固定源 Q 与观察点 A、B 及 `r_A/r_B>0`，第 2 步分别显示 `V_A=kₑQ/r_A`、`V_B=kₑQ/r_B`，第 3 步按明确次序显示 `ΔV_AB=V_B−V_A=kₑQ(1/r_B−1/r_A)`。默认 `Q=+2 μC、r_A=20 cm、r_B=40 cm`，显示 `V_A≈+89875.52 V、V_B≈+44937.76 V、ΔV_AB≈−44937.76 V`；Q、距离和正负号联动，Q=0 或等距离显示零差。A/B 只由距离指定，径向连线不表示运动或实际比例；动画不引入试探电荷、电势能、电场矢量、多源或介质。SVG 具名替代文本包含 A→B 次序、无穷远零点、当前电势和电势差；舞台可聚焦，通用 320px 舞台内部横向滚动并支持方向键，进度只切换步骤、不表示时间。

本地验收：模型/动画单测 **14/14**；完整 Vitest **410 文件、2,477/2,477**；专题 Chromium **4/4**；全站根路径 Production 预览 Playwright **909/909**；严格 TypeScript、**211** 条主题索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **293** 个文件、**5,456,351 B**。专属动画块 `SeniorPointChargePotentialDifferenceAnimation-D-TVXh42.js` 为 **6,047 B**，SHA-256 `050fbec412abec0c21fdb02cd13cd76743ae4e5b01c07063fc6de9ac599c2408`。

**Production 与线上验收**：源码提交 `fe4b91837ebbe384bc788ad84f2c37cd1f287507` 已推送公开 `main`；Cloudflare Pages `mathphysics-3d` 部署 `3f4c8c52-a0e5-4a28-a942-2b09d9026c7d` 为 Production/main。正式域与[部署别名](https://3f4c8c52.mathphysics-3d.pages.dev/#/topic/senior-point-charge-potential-difference)专题 Chromium 各 **4/4**；两域全部 **293** 个 `dist` 文件共 **586/586** 次 HTTP 200，响应字节数和 SHA-256 均与本地一致。ZIP `/workspace/mathphysics-3d-senior-point-charge-potential-difference-root-2026-12-31.zip` 含 **293** 个文件、未压缩 **5,456,351 B**、压缩后 **2,222,270 B**，SHA-256 `c698cbc2b05c366efc381ae44519f8d708c946a3d864481ee375c09d05cae5ee`；完整关键资源表见 `ROADMAP.md`。

## 小学数学：小数减法的负差（2026-12-31）
沿用既有 `primary-decimal-subtraction-2d` 动画，只在 A<B 时交换竖式上下顺序，分列展示 B−A 的绝对差并在最终读数前加负号；按当前精度模式显示缺位补零和对应借位，不增加负数输入或更高精度。负差例 `1.87−2.12=−0.25` 展示百分位与十分位连续借位，混合及双十分位模式也覆盖 A<B。

本地验收：负差定向 Vitest **27/27**，完整 Vitest **414 文件、2,503/2,503**；专题 Chromium **1/1**，全站根路径 Production 预览 Playwright **915/915**。严格 TypeScript、**213** 条主题索引检查与根路径 Production 构建通过；`dist` 共 **295** 个文件、**5,484,462 B**，动画块 `DecimalSubtractionAnimation-YnZfr2Jj.js` 为 **11,713 B**，SHA-256 `133d42c243c019683351575fe7c00978ba9faccc6577702c1088e9a9b98e0854`。

**Production 与线上验收**：源码提交 `2481695a1d9e5c2a13a719aed79b2b9befde8b69` 已推送公开 `main`；Cloudflare Pages `mathphysics-3d` 部署 `d6212856-b2af-448d-ba20-fe19cab790dd` 为 Production/main、来源 `2481695`。正式域与[部署别名](https://d6212856.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)均通过 320px Chromium 负差、四精度模式、连续借位及负差练习验收；两域全部 **295** 个 `dist` 文件共 **590/590** 次 HTTP 200，响应字节数和 SHA-256 与本地一致。ZIP `/workspace/mathphysics-3d-decimal-negative-difference-root-2026-12-31.zip` 含 **295** 个文件、未压缩 **5,484,462 B**、压缩后 **2,230,289 B**，SHA-256 `157a58abfeacea07ccb07ca011ac6853ac7e7cfa0f4bab40c74e323b646bbcdd`；完整关键资源表见 `ROADMAP.md`。
## 小学数学：同分母分数加法：合并相同大小的份数（2026-12-31）
新增 `fraction-addition-same-denominator-2d` 独立懒加载 SVG：默认以 `3/8+2/8=5/8` 说明两个同分母分数把分子相加、分母保持不变；`n=2..12`、`a,b=0..12`，仅接受 `a+b≤n`，并在 `a+b=n` 时保留 `n/n`。练习统一要求不约分的 `a/n` 格式作答；范围不含异分母、约分或大于一整体。理论概念参考 [OpenStax Prealgebra 2e §4.4](https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators)，不作中国教材年级映射。专题保持 `draft`、`lastReviewed=null`。



本地验收：动画组件 Vitest **5/5**，模型与主题集成定向 Vitest 合计 **5 文件、78/78**；根路径 Production preview 专题 Chromium **4/4**。全量 Vitest 首轮 **2,625/2,627**，两项范围外 UI 超时单 worker 隔离 **23/23**；全站 Production preview Playwright **934/941**，7 个范围外溢出失败复测仍复现，详见 `CONTENT-COVERAGE.md`。根路径构建与 222 条索引检查通过；真机触控、人工读屏与学科审核待完成。


**Production 与线上验收**：源码提交 `3d4720c225aa29581d68696295e4c92654f03878` 已推送公开 `main`；Cloudflare Pages `mathphysics-3d` 部署 `27548f1e-a84e-43bf-993b-60da9f096b1c` 为 Production/main，正式主题页与[部署别名](https://27548f1e.mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-same-denominator)各通过专题 Chromium **4/4**。两域全部 **304** 个构建文件共 **608/608** 次 HTTP 200，响应大小和 SHA-256 与本地完全一致；动画 chunk `assets/FractionAdditionSameDenominatorAnimation-C4SccgkB.js` 为 **4,521 B**，SHA-256 `383be50a4cb0db82898c20d92c3673d333273f23b521663b6157897bf51d4264`。ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-addition-same-denominator.zip` 含 **304** 个文件、未压缩 **5,614,427 B**、压缩后 **2,267,366 B**，SHA-256 `cfa64d18986ecbd732201ddcdb5dacc299f3cba269cd228689f691c3e9a646ad`；全站 E2E 的范围外失败及未通过状态见 `CONTENT-COVERAGE.md`。


## 小学数学：箱线图：由五数概括画出箱与须（2027-01-01）

新增 `primary-box-plot-2d` 专属懒加载 SVG 分步动画，固定记录 `[7,2,11,4,9,3,5]` 排序后为 `[2,3,4,5,7,9,11]`；按奇数记录排除总体中位数后分别取两半中位数，得到五数概括 `(2,3,5,9,11)`，箱体端点为 `Q₁=3、Q₃=9`，中位线为 `Q₂=5`，须端为 2 和 11。舞台 640px，在组件内部横向滚动并支持方向键；320px 页面不应横向溢出。只画数轴箱与须，不含异常值围栏、IQR 规则、组间比较、总体推断或开放数据输入；主题保持 `draft`、`lastReviewed=null`，不推断中国教材年级映射。

方法参考 [OpenStax §2.4](https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots)、[NIST Box Plot](https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm) 与 [LibreTexts Five Number Summary and Box Plots](https://stats.libretexts.org/Courses/Rio_Hondo_College/Math_130%3A_Statistics/02%3A_Descriptive_Statistics/2.1.1%3A_Five_Number_Summary_and_Box_Plots_Part_1) 仅作五数概括与箱线图方法参考，不代表中国教材映射。

本地验收：箱线图模型/动画及主题登记定向 Vitest **83/83**；完整 Vitest **465 个文件、2,969/2,969**；严格 TypeScript、**238** 项主题索引和根路径 Production 构建通过。箱线图专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **994/1,001**；7 项范围外失败为课程导航 320px 场景 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项，因此不记为全站通过。

**Production 与线上验收**：Cloudflare Pages `mathphysics-3d` Production/main 部署 `8522c512-f925-44a6-8705-2fe9168bdd5d`，来源提交 `5a444c0`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-box-plot-fixed-integer-data) Chromium **3/3**，[部署别名专题页](https://8522c512.mathphysics-3d.pages.dev/#/topic/primary-box-plot-fixed-integer-data) **2/3**。别名有一项直达专题页检查在 5 秒时仍停留于“正在加载知识详情…”，未找到草稿标记，未见 `console.error` 或 `pageerror`；其余两项通过。两域全部 **320** 个 `dist` 文件各 **320/320** 次 GET 均 HTTP 200，长度及 SHA-256 与本地逐项匹配，共 **640/640**。归档 ZIP 含 **320** 个文件，未压缩 **5,818,922 B**、压缩后 **2,330,402 B**，SHA-256 `cbb57230f1296e062ed75be9177ec66043b369e33ecf190bd56080493d592d5d`，与根路径 `dist` 文件集和内容完全一致；动画块及关键资源指纹见 `ROADMAP.md`。


## 小学数学：固定整数茎叶图（2027-01-01）

| 主题 ID | 动画类型 | 覆盖范围 |
| --- | --- | --- |
| `primary-stem-and-leaf-fixed-integer-data` | `primary-stem-and-leaf-2d` | 对固定 20 条虚构两位整数依次排序、按十位分组为茎、排列个位叶并读取记录；叶序升序且重复值保留，键 `2 | 3 = 23`。 |

**边界**：单列固定数据；不支持开放输入、并列茎叶图或异常值规则，不作总体推断。方法参考 [OpenStax Introductory Statistics 2e §2.1](https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs)。

**验收**：茎叶图专项 Vitest **75/75**；全量 Vitest **467 个文件、2,980/2,980**；严格 TypeScript、239 项主题索引及根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview E2E **998/1,004**，6 项均为范围外失败（课程导航 320px 场景 4 项；混联电路公式窄屏 1 项；阶段七首页 320px 1 项），故不记作全站通过。

**线上**：Cloudflare Pages Production/main 部署 `89a75263-8bec-4c5e-a045-221bb8933022`，别名 `https://89a75263.mathphysics-3d.pages.dev`；正式域与别名的茎叶图交互各 **3/3**。两域各 **321/321** 个资源 HTTP 200 且长度和 SHA-256 均匹配，共 **642/642**。归档 ZIP 与关键资源哈希记录在 `ROADMAP.md`。

## 小学数学：中位数：排序后寻找中央值（2027-01-01）

新增 `primary-median-2d` 专属懒加载 SVG 四步讲解：先读取原记录，再逐步展示升序排列，随后标出奇数记录的唯一中央值或偶数记录的两个中央值，最后给出中位数读数。奇数示例 `[12,5,8,7,5,9,14]` 排序为 `[5,5,7,8,9,12,14]`、`M=8`；偶数示例 `[10,2,7,4,12,6]` 排序为 `[2,4,6,7,10,12]`、`M=(6+7)/2=6.5`。重复记录均保留。范围不含众数、异常值、四分位数/箱线图、分组数据、总体推断或开放输入；仅以有限固定记录演示。方法参考 [OpenStax Introductory Statistics 2e §2.5](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data) 与 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability)，不映射中国教材年级。

**本地验收**：模型、动画、主题登记和覆盖定向 Vitest **76/76**；全量 Vitest **469 个测试文件、2,991/2,991**；严格 TypeScript、240 项主题索引、根路径 Production 构建及 `git diff --check` 通过。专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview Playwright **999/1,007**，8 项失败均在本专题之外：课程导航 5 项、混联电路公式窄屏 1 项、阶段七首页 320px/768px 各 1 项；因此全站 E2E 不记为通过。`dist` 共 **322** 个文件；专属动画块 **4,516 B**，SHA-256 `adad5696e9f7807eea7d709187f6cc865d8e56a74135adff0efff464476efee2`。主题状态保持 `draft`、`lastReviewed=null`。

**Production 与双域验收**：源码提交 `52db3692d5fb814a4ce8fd61767a8988bfc59e79` 已推送并 fetch 核对至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `f5950ca9-6d40-4e23-8fa5-cc370c605bd1`，别名 `https://f5950ca9.mathphysics-3d.pages.dev`；正式域与部署别名的中位数专题 Chromium 各 **3/3**，未见 console/pageerror。两域各 **322/322** 个资源均 HTTP 200，响应长度和 SHA-256 与本地逐文件匹配，共 **644/644**。
**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-median-fixed-integer-data.zip` 含 **322** 个文件、未压缩 **5,841,494 B**、ZIP **2,337,954 B**，SHA-256 `5ba79cef3c83c141940708eb4db07d9ef35f36ef5a8bdbc054bc277a474317c8`；关键资源哈希见 `ROADMAP.md`。


## 初中数学：平行线被截线所截——同旁内角互补（2027-01-02）

新增 `junior-same-side-interior-angles-supplementary` 专属懒加载 SVG 交互动画，只显示两条不同平行线与一条截线；高亮位于平行线之间、截线同一侧的 `∠APQ` 和 `∠BQP`，并联动 θ 与 `180°−θ`。默认 60°/120°，示例 64°/116°、练习 128°/52°；控件 θ=30°–150° 仅为演示范围。分步证明以平角和一对辅助对应角推出互补，不把对应角关系扩展为单独教学；不覆盖逆命题、其他截线角关系或综合角追踪。主题仍为 `draft`、`lastReviewed=null`。

动画、模型、主题与覆盖登记定向 Vitest **108/108**；完整 Vitest **498 个测试文件、3,149/3,149**；严格 TypeScript、256 项主题索引检查、根路径 Production 构建通过。专题 Production-preview Chromium **3/3**；全站 E2E **1,049/1,055**，6 项范围外窄屏失败见 `ROADMAP.md`，因此不记为全站通过。专属动画 chunk `JuniorSameSideInteriorAnglesSupplementaryAnimation-BLqHV7SP.js` 为 **6,359 B**，SHA-256 `9514dca51c7eec5d98b4c58eee8a77c89231534f4bcca86a27d48ad746c9df0c`。

**Production 与线上验收**：公开 `main` 源码提交 `fc0cbf7db722d9f236316da39e768cca3f022f86`；Cloudflare Pages Production/main 部署 `d28d88b0-e08b-40d4-aba5-070a6a77ed14`，别名 [d28d88b0.mathphysics-3d.pages.dev](https://d28d88b0.mathphysics-3d.pages.dev)。正式域与别名专题 Chromium 各 **3/3**；两域 **341** 个 `dist` 文件共 **682/682** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建。ZIP 与关键资源哈希见 `ROADMAP.md`。
