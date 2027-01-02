## 小学数学：千分位小数加法中的数位对齐与连续进位（2026-12-31）
令 `N_A=1000A`、`N_B=1000B` 表示整数千分之一份数，其中 A、B 各限 `1.000–9.999` 的固定三位小数，则 `A+B=(N_A+N_B)/1000`，全程使用整数避免二进制浮点舍入。逐列从右向左计算：千分位和为 `s₃` 时写 `s₃ mod 10`，把 `⌊s₃/10⌋` 加到百分位；百分位、十分位依次同法，再把个位列结果中 `⌊s₀/10⌋` 进到十位。小数点按加数对齐，输出固定保留三位。默认 `5.997+2.006=8.003`：千分位 13 写 3 进 1，百分位和十分位各为 10 并继续进位，个位为 8。`1.999+8.001=10.000` 时进到十位；`9.999+9.999=19.998` 为最大和，最小和为 `2.000`。

小数点对齐、需要时以零占位、按整数算法逐列相加参照 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)。该来源用于核对算法步骤，不作为中国课程标准或具体年级/教材映射依据；千分位是有限方法扩展示例。本专题不含负数输入、混合精度、更高精度或其他运算，保持 `draft`、`lastReviewed=null`。

自动化校核覆盖默认 `5.997+2.006=8.003` 的逐列进位、`1.999+8.001=10.000` 的连续进至十位、不进位、最小/最大和与非法输入；模型和动画定向 Vitest **18/18**，完整 Vitest **2,546/2,546**。这验证实现与上述限定范围一致，不替代人工学科审核。

Production 来源提交为 `105584bdf94ae54be2a089c4922660cbb5c227ea`；Cloudflare Pages Production/main 部署 `fbaa43fd-b32e-4e8d-a02d-053cfc7fbb5f`。正式域与[部署别名专题页](https://fbaa43fd.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition-thousandths)的线上浏览器交互各 **2/2**，相关内容和资源的双域逐字节核验已通过；完整发布与 ZIP 记录见 `ROADMAP.md`。

## 小学数学：角的分类——锐角、直角、钝角与平角（2027-01-02）

分类按 `θ` 的度数判定：`0°<θ<90°` 为锐角，`θ=90°` 为直角，`90°<θ<180°` 为钝角，`θ=180°` 为平角。输入模型限定整度凸角 1°–180°；0°是零角，不属于上述四类，大于180°的反角不在本专题范围。边界 90° 与 180°分别单独归类，区间端点不重叠。角的术语和度数定义参照 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)；来源没有把0°或反角并入这四种分类。本专题仅做分类，不做量角器测量/作图、角关系或三角函数。课程年级映射和人工学科审核仍待完成，状态为 `draft`、`lastReviewed=null`。

本地专题模型、动画、主题和覆盖定向 Vitest **4 个文件、88/88**；完整 Vitest **492 个测试文件、3,095/3,095**。主题索引 **251** 项、严格 TypeScript、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。根路径 Production-preview 专题 Chromium **3/3**；全站 Production-preview E2E **1,033/1,040**，7 项范围外横溢失败为课程导航 320px 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项。开发服务器首轮因共享 KaTeX 字体路径返回 403，改用根路径 Production 预览后专题全过。源码提交 `36b8f78a279afd81cca824ee121e3bb6794f9d54` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `37a39428-8c16-463c-afec-e5c7eb36e0de`，正式域与部署别名专题 Chromium 各 **3/3**，两域 **336** 个 `dist` 资源共 **672/672** 次 GET 均 HTTP 200，响应长度和 SHA-256 逐项匹配。ZIP 及关键资源哈希见 `ROADMAP.md`。自动化校核不代替人工学科审核。

## 小学数学：余角与补角：角度和决定关系（2027-01-02）

对正整度角 `α、β`，`α+β=90°` 当且仅当两角互余；已知 `α` 时另一角为 `β=90°−α`，且两角均须为正（整数角各在 1°–89°）。`α+β=180°` 当且仅当两角互补；已知 `α` 时 `β=180°−α`，且两角均须为正（整数角各在 1°–179°），所以 `90°+90°=180°` 也构成互补。判定仅依赖度数和，不要求相邻或共顶点；交互示例角限为 1°–89°，并将余角对、补角对分别画在不同顶点。定义参照 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)。范围不含量角器、角分类、相邻角定理、垂直角、平行线或三角形角和；主题保持 `draft`、`lastReviewed=null`，中国教材映射及人工学科审查待完成。

模型、动画、主题与覆盖登记定向 Vitest **7 文件、107/107**；完整 Vitest **494 文件、3,106/3,106**。严格 TypeScript、**252** 项主题索引、`git diff --check` 与根路径 Production 构建通过；专题 Production-preview Chromium **3/3**。全站 Production-preview E2E **1,037/1,043**，6 项范围外失败为课程导航窄屏 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 1 项，因此不记全站通过。源码提交 `cb51da49847de87a146f258a30b711ac6535bb3a` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `12ae2ddd-7a96-42b2-a5d0-47f2385f01ca`，正式域与部署别名 Chromium 各 **3/3**；两域全部 **337** 个构建资源共 **674/674** 次 GET 的 HTTP 状态、响应长度与 SHA-256 均和本地一致。ZIP 与关键资源哈希见 `ROADMAP.md`；自动化校核不代替人工学科审核。

## 初中数学：平行四边形的对边相等：对角线与 ASA 全等证明（2026-12-28）
平行四边形 ABCD 按定义满足 `AB∥CD`、`AD∥BC`。作对角线 BD，由 `AB∥CD` 得内错角 `∠ABD=∠CDB`，由 `AD∥BC` 得 `∠ADB=∠CBD`；且 `BD=DB` 为公共边。两组角及其夹边相等，故 `△ABD≅△CDB（ASA）`；对应关系 `A↔C、B↔D、D↔B` 给出 `AB=CD`、`AD=CB`。

概念定义、正向对边性质和内错角—公共边—ASA 证明参照 [K12 LibreTexts · Parallelograms](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/05%3A_Quadrilaterals_and_Polygons/5.09%3A_Parallelograms)。交互尺寸只供构造非退化图形，不影响定理适用性。本批不涉及逆命题、其他平行四边形性质、面积或其他四边形；主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核或中国教材映射。

## 小学数学：千分位小数减法中的数位对齐与连续退位（2026-12-31）
输入 A、B 限为 `1.000–9.999` 的固定三位小数，且只计算 `A≥B`。把两数换成整数千分之一份数 `N_A=1000A`、`N_B=1000B`，再算 `A−B=(N_A−N_B)/1000`，以固定三位小数呈现；例如 `5.003−2.678` 化成 `5003−2678=2325` 个千分之一，结果为 `2.325`。动画按个位、十分位、百分位、千分位逐列演示；低位不足时从左侧有效位借 1，遇到中间的 0 则连续向更高一位借位。`A<B` 时只给出 `A≥B` 范围提示，不计算负数结果。内部整数算法避免浮点误差并保持结果精确到千分位。

方法参照 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations) 中对齐小数位和按位值计算的做法；本交互两数固定三位精度，使各位及补位明确。课程标准相关条目只作为一位小数运算的背景，不能据此认定千分位对应固定年级或教材。主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

本地专题 Vitest **62/62**、专题 Chromium **2/2**；完整 Vitest 两项超时用例按单 worker 复测 **14/14**，全站 Playwright 唯一既有课程目录键盘用例单 worker 复测 **1/1**，累计所有测试项均至少通过一次。公开 `main` 源码提交 `ce425e5a637adbf59608ebeabd399615bd6b95b5`；Cloudflare Pages Production/main 部署 `06df78e0-aeeb-46aa-af9b-2789b54f582b`。正式域与部署别名专题 Chromium 各 **2/2**；两域全部 **297** 个构建资源共 **594/594** 次 GET 的 HTTP 状态、大小和 SHA-256 均与本地 `dist` 一致。ZIP 与关键资源哈希见 `ROADMAP.md`。

## 高中数学：正四棱锥体积——截面积积分（2026-12-31）
对底边为 `a>0` 的正方形底面、垂直高 `h>0` 的正四棱锥，从底面向顶点量 `z∈[0,h]`。平行于底面的截面与底面相似，边长 `s(z)=a(1−z/h)`，故 `A(z)=s(z)²=a²(1−z/h)²`；薄片法给出 `V=∫₀ʰA(z)dz=a²[h·(1−z/h)³/−3]₀ʰ=a²h/3`。端点面积分别为 `A(0)=a²`、`A(h)=0`，积分单位由 cm²·cm 得 cm³。默认 `a=6 cm、h=4 cm`，得到 `V=48 cm³`。该几何与截面积积分方法参照 [OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)；来源例题从顶点量 `x`，与本专题底面坐标关系为 `x=h−z`。本专题不外推至一般/斜棱锥、棱台、斜截面、表面积或其他旋转体；状态仍为 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

## 小学数学：长度单位换算：mm、cm、m、km（2026-12-31）
长度是同一个量，改变单位只改变数值表示。相邻关系为 `10 mm=1 cm`、`100 cm=1 m`、`1000 m=1 km`；因此输入值乘以该单位对应的微米整数尺度，再除以目标单位的微米整数尺度，即可得到双向或跨级等值结果。例如 `123 mm=12.3 cm=0.123 m=0.000123 km`，`2 km=2000 m=200000 cm=2000000 mm`。示例输入限制为 1–1000 的整数，仅用于交互；本专题不扩展到面积、体积、速度、地图或混合单位。

单位关系依据 [NIST SI Units of Length](https://www.nist.gov/pml/owm/si-units-length) 与 [BIPM SI prefixes](https://www.bipm.org/en/measurement-units/si-prefixes)：milli 为 `10⁻³`、centi 为 `10⁻²`、kilo 为 `10³`。定点微米模型避免浮点误差；专题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核或中国教材映射。

## 高中物理：理想平行板间电场能量密度（2026-12-31）
对真空、忽略边缘效应的理想平行板，`C=ε₀A/d` 且 `E=V/d`。电场能量密度 `u_E=½ε₀E²`，板间体积为 `Ad`，所以 `U=u_EAd=½ε₀(V/d)²Ad=½(ε₀A/d)V²=½CV²`。单位分别为 `E: V/m`、`u_E: J/m³`、`Ad: m³`、`U: J`。默认 `A=0.1 m²、d=1 mm、V=10 V`，得到 `E=10,000 V/m`、`u_E≈4.4270939×10⁻⁴ J/m³`、`Ad=10⁻⁴ m³`、`U≈4.4270939×10⁻⁸ J`（`44.270939 nJ`）；另以 `½CV²` 交叉核对。`V=0` 时 `E、u_E、U` 均为零。来源：[OpenStax College Physics 2e §19.5](https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics)（平行板 `C` 与 `E` 关系），[OpenStax University Physics Volume 2 §8.3](https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor)（场能密度和电容器能量）。只适用于真空理想匀强场；不扩展到介质、边缘场、击穿、漏电或电路暂态。主题仍为 `draft`、`lastReviewed=null`，教材映射与人工审核待完成。

默认值以 `½CV²` 独立交叉核对通过；完整 Vitest **398 文件、2,383/2,383**，根路径 Production 预览全站 Playwright **885/885**。正式域与部署别名上的专题 Chromium 各 **4/4**，两域全部 **286** 个 `dist` 文件共 **572/572** 次请求均 HTTP 200，响应大小与 SHA-256 逐项匹配本地；页面错误与失败请求为 **0**。源码提交 `b9f3d498faaae0d86fc0b03eb66c27f8d6fa2fce` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `75a6b20f-0a3d-4f02-b880-929c5a246655`，资源哈希和 ZIP 归档见 `ROADMAP.md`。

## 高中物理：库仑定律与两个点电荷（2026-12-31）
限真空中同一直线上的两个静止点电荷，取 `r>0`。库仑力大小为 `F=kₑ|q₁q₂|/r²`，其中 `kₑ=1/(4πε₀)=8.9875517923×10⁹ N·m²/C²`；两电荷各受沿连线、等大反向的力。同号相斥，异号相吸。若任一电荷为零，`F=0`，不能再给出吸引或排斥方向。输入从 `μC` 乘 `10⁻⁶` 转为 C、从 cm 乘 `10⁻²` 转为 m，代入后量纲为 N。

独立核对默认值 `q₁=+2 μC、q₂=−3 μC、r=0.30 m`：`F=8.9875517923×10⁹×|(2×10⁻⁶)(−3×10⁻⁶)|/(0.30)²≈0.5991701195 N`，且异号表示相吸。规则参照 [OpenStax《College Physics 2e》§18.3](https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law) 与 [《University Physics Volume 2》§5.3](https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law)。内容仅覆盖静止点电荷的静电力，不含多电荷叠加、连续分布、介质或运动电荷；主题保持 `draft`、`lastReviewed=null`，自动化测试不替代人工学科审核。

本地模型/动画定向 Vitest **13/13**，完整 Vitest **400 文件、2,397/2,397**，专题 Chromium **4/4**，根路径 Production 预览全站 **889/889**；严格 TypeScript 和 **206** 条主题索引检查通过。公开 `main` 源码提交 `03a5ae09e1670a7ad9d4df7154fb9db9633805b8`；Cloudflare Pages Production/main 部署 `2ea504de-f321-48d1-9c51-b650364f3e54`。正式域与部署别名专题 Chromium 各 **4/4**；两域全部构建资源共 **574/574** 次 GET 均 HTTP 200 且字节数、SHA-256 与本地逐项一致，pageerror、失败请求及非 2xx 响应为 **0**。ZIP 与关键资源哈希见 `ROADMAP.md`。

## 高中物理：单个静止点电荷的电场（2026-12-31）
点电荷矢量场写为 `E⃗=kₑ(Q/r²)r̂`，其中 `r>0`、`r̂` 从源电荷指向场点；大小 `E=kₑ|Q|/r²`，单位为 `N/C`（等价 `V/m`）。方向按正试探电荷所受力定义：`Q>0` 向外，`Q<0` 向内；`Q=0` 时 `E=0`、方向无定义。默认 `Q=+2 μC、r=0.30 m`，代入 `kₑ=8.9875517923×10⁹ N·m²/C²` 得 `E≈199723.373162 N/C`。若 `Q=−3 μC、r=0.20 m`，则 `E≈674066.384422 N/C` 且指向源电荷；保持 Q 不变而令 r 加倍，`E` 变为原值的四分之一。模型不定义 `r=0` 处的点电荷场，也不做多个源电荷的矢量叠加。

正试探电荷、场强 `E=F/q` 和 N/C 单位参照 [OpenStax《College Physics 2e》§18.4](https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited)；点电荷矢量关系和径向方向参照 [OpenStax《University Physics Volume 2》§5.4](https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field)。只作为来源核对，不代表中国教材映射或人工审核已完成；主题保持 `draft`、`lastReviewed=null`。

变量表明确列出定义用的足够小正试探电荷 `q_test`，并注明它不是场的源。模型将输入换为 SI 后计算；若有限非零源电荷换算为零，或非零电荷所得场分量下溢为零，则显式拒绝该数值范围，避免把非零源误作 `Q=0`；实际 `Q=0` 仍返回零场和无定义方向。模型与动画定向 Vitest **16/16**，完整 Vitest **402 文件、2,414/2,414**。

## 初中数学：圆的切线性质——切线在切点处垂直于半径（2026-12-21）
只取正向切线性质：若直线 ℓ 在 T 点与圆 O 相切，则 `OT⊥ℓ`，夹角为 90°。为验证交互几何，取 `O=(0,0)`、`T=(r cosθ,r sinθ)`，并令单位切向量 `uℓ=(−sinθ,cosθ)`；则 `OT·uℓ=(r cosθ)(−sinθ)+(r sinθ)(cosθ)=0`，因此两方向垂直。默认 `r=5 cm、θ=60°`；有限演示范围为 `r∈[3,6] cm、θ∈[30°,150°]`，不限制一般性质。

切线与切点半径的关系参照 [K12 LibreTexts · Tangent Lines](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines) 和 [Texas Instruments Education · Geometry: Tangents to a Circle](https://education.ti.com/en/timathnspired/us/detail?id=781A8E99FD1843E19F448C7AF38667CA&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB)。来源只用于核对数学关系；不据此推定中国教材版本、年级或单元。本专题不涉及逆命题、两条切线段关系或其他圆性质，主题保持 `draft`、`lastReviewed=null`，自动化结果不替代人工学科审核。

本地验收：模型/动画/内容覆盖定向回归 **5 文件、59/59**；完整 Vitest **391 文件、2341/2341**；专题 Chromium **3/3**、全站根路径 Production 预览 Chromium **873/873**；严格 TypeScript、**202** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` **282** 个文件、**5,335,047 B**；专属动画块 **5,288 B**。自动化验收不替代人工学科审核。

**Production 与线上核验**：公开 `main` 源码提交 `752550eb5257a2ba99f09e3dc4bccffd961690c0`；Cloudflare Pages `mathphysics-3d` 部署 `2de22c8e-95b2-49ea-bd16-e62465f5dc9c` 为 Production/main、来源 `752550e`。正式域与部署别名专题 Chromium 各 **3/3**；两域全部 **282** 个 `dist` 文件共 **564/564** 次浏览器请求 HTTP 200，大小及 SHA-256 均与本地一致。ZIP 和关键资源哈希见 `ROADMAP.md`。

## 初中数学：圆外一点引两条切线段相等（2026-12-26）
令 O 为圆心，半径为 r，P 为圆外一点（`OP>r`）；两条切线分别切于 A、B。切线在切点处垂直半径，故 `∠OAP=∠OBP=90°`。在直角三角形 OAP、OBP 中，`OA=OB=r` 是一组对应直角边，OP 是公共斜边；HL/RHS 判定给出 `△OAP≅△OBP`，因此对应边 `PA=PB`。再由任一三角形的勾股关系，`PA²=OP²−r²`，且长度为正，所以 `PA=PB=√(OP²−r²)`。

交互把外点到圆周的中心线间隙定义为 `δ=OP−r>0`，故 `OP=r+δ`；默认 `r=3 cm、δ=2 cm、OP=5 cm`，于是 `PA=PB=√(25−9)=4 cm`。控件 `r=2–6 cm、δ=1–4 cm` 仅为有限示例，不限制定理的一般条件。概念与 HL/RHS 证明参考 [K12 LibreTexts · Tangent Lines](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines)、[Mathematics LibreTexts · Tangents to the Circle §7.3](https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.03%3A_Tangents_to_the_Circle) 与 [CK-12 FlexBooks · Tangent Lines](https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/9.2/primary/lesson/tangent-lines-bsc-geom/)。本条不延展至逆命题、割线、圆幂、两圆公切线或其他圆性质；保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

本地验收：模型/动画/数据定向回归 **56/56**（模型与动画单测 **12/12**）、完整 Vitest **393 文件、2355/2355**，专题 Chromium **3/3**。全站根路径预览 E2E **872/876**；4 个其他专题的失败用例在单 worker 下复测 **4/4**，与本条公式模型无关。

**Production 与显示修复**：切线段专题随 `694ee77` 发布至 Cloudflare Pages Production/main 部署 `be982f02-9c1b-4450-8716-a4a0ddf9af07`，两域专题 Chromium 各 **3/3**。同次修复将长公式改为局部横向滚动，详情公式可键盘聚焦，并修正混联电路、胡克定律、两骰点数分布与首次正面几何分布的 LaTeX 字符串转义；全量公式解析回归与 Vitest **2357/2357** 通过。两域公式显示 Chromium 各 **5/5 项检查**，全部 **566/566** 域-资源请求与本地大小和 SHA-256 一致；详见 `ROADMAP.md`。渲染回归不等同对所有公式完成人工学科审核。

## 同圆中圆周角与圆心角的关系（2026-12-21）
设 A、B 在同一圆 O 上，并关于经过 O 的水平中心线对称；圆心角 `∠AOB=θ` 对应小弧 AB。取 C 位于 AB 优弧内部，则小弧 AB 不含 C，圆周角 `∠ACB` 所截的正是该小弧。圆心角的度数等于所对小弧度数，而圆周角等于所截弧度数的一半，因此 `∠ACB=θ/2=½∠AOB`。控件展示 `40°≤θ≤160°`、C 的圆周位置 `140°–220°`（步长均为 1°），默认 `θ=80°、C=180°`；这些是有限演示值，不限制一般定理输入。

圆心角与圆周角关系参照 [K12 LibreTexts · Inscribed Angles in Circles](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.14%3A_Inscribed_Angles_in_Circles)，用于核对所对弧及角度关系，不用于推定中国教材年级、版本或单元。本专题不延展到 C 在小弧、直径/半圆特例、切线、圆内外角、内接四边形或一般证明；主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

## 初中数学：垂径定理——圆心垂线平分弦（2026-12-21）
在同一圆 O 中，直径 OM 垂直弦 AB 于 M。于是 `∠OMA=∠OMB=90°`，`OA=OB=r`（同圆半径），且 OM 是两三角形公共直角边；由直角三角形斜边及一条直角边对应相等（RHS）可得 `△OMA≅△OMB`，对应边 `AM=MB`。令 `h=AM=MB`、`d=OM`，直角三角形 OMA 满足 `h²+d²=r²`；由于长度非负，`h=√(r²−d²)`，因而 `AB=AM+MB=2h=2√(r²−d²)`。

交互参数 `r∈[3,6] cm`（步长 0.5，默认 5）与 `ρ=d/r∈[0.1,0.8]`（步长 0.1，默认 0.6）仅为有限示例；`d=ρr` 保证 `0<d<r`，默认值为 `d=3 cm、h=4 cm、AB=8 cm`。练习 `r=5 cm、d=4 cm` 得 `h=3 cm、AB=6 cm`。参数范围不限制定理的一般成立条件。本专题不扩展至弧平分、逆命题、切线、割线、相交弦或圆周角。

垂直于弦的直径平分该弦及斜边—直角边全等证明参照 [LibreTexts · Elementary College Geometry §7.02](https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.02%3A_Circles)；圆心到弦的垂线平分弦与直角三角形应用目标由 [Texas Instruments Education · Geometry: Chords of a Circle](https://education.ti.com/en/timathnspired/us/detail?id=4A7753BDF5514E25A169AFA465EC1FBE&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB) 交叉核对。来源只用于数学关系核对，不用于推定中国教材版本、年级或单元；主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

## 锐角三角函数：直角三角形中的边比（2026-12-21）
取直角三角形内一个锐角 `θ`，令 `a`、`b`、`c` 分别为相对该角的对边、邻边和斜边，则 `sin θ=a/c`、`cos θ=b/c`、`tan θ=a/b`。由 `(sin θ)/(cos θ)=(a/c)/(b/c)=a/b` 得 `tan θ=sin θ/cos θ`。边长单位在比值中相消；固定角度同比缩放三边时三个边比不变。数学角度定义域为 `0°<θ<90°`，控件仅展示 `15°–75°`、斜边 `2–8 cm` 的有限例子。

边比定义依据 [OpenStax Algebra and Trigonometry 2e §7.2](https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-right-triangle-trigonometry)，并由 [OpenStax Contemporary Mathematics §10.8](https://openstax.org/books/contemporary-mathematics/pages/10-8-right-triangle-trigonometry) 表 10.1 交叉核对。来源用于核对概念公式，不用于推定中国教材版本、年级或单元；本专题不扩展到单位圆、反三角函数、一般三角形或解三角形。主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

## 初中数学：全等三角形的对应元素识别（2026-12-21）
已知 `△ABC≅△DEF` 时，书写顺序给出顶点对应 `A↔D、B↔E、C↔F`。依端点替换得到对应边 `AB↔DE、BC↔EF、AC↔DF`；此处边名表示长度，故 `|AB|=|DE|`、`|BC|=|EF|`、`|AC|=|DF|`。对应角为 `∠A↔∠D、∠B↔∠E、∠C↔∠F`，其角度相等。全等图形可经平移、旋转或反射重合，刚体移动保持距离和角度。

对应顺序、对应部分相等及刚体重合含义参照 [CK-12 Triangle Congruence Study Guide](https://www.ck12.org/studyguides/geometry/triangle-congruence-study-guide.html) 与 [CK-12 Congruent Figures](https://flexbooks.ck12.org/cbook/ck-12-cbse-maths-class-7-as-per-nep-2020-ii/section/1.1/primary/lesson/congruent-figures-27447903/)。来源仅用于核对数学概念，不据此声称中国教材年级或单元已核实。本专题以给定全等为前提，不讨论 SSS/SAS/ASA/AAS 等判定、不作证明、不讲相似比例或应用题；主题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

## 数字系数一元一次不等式与数轴解集（2026-12-21）
对 `ax+b⋈c` 且 `a≠0`，两边同减 `b` 得 `ax⋈c−b`，关系符不变；再同除 `a`。若 `a>0` 关系符不变，若 `a<0` 关系符反向。边界 `(c−b)/a` 用有理数分子/正分母约分表示；最终 `<`/`≤` 表示端点左侧，`>`/`≥` 表示右侧，严格关系端点不包含、含等号关系端点包含。默认 `−2x+2<6` 化为 `x>−2`；练习 `3x−5≤7` 化为 `x≤4`。

控件只给出有限安全整数示例，`a∈{−3,−2,−1,1,2,3}`、`b,c∈[−6,6]`，不限制一般规则。模型拒绝 `a=0`、非安全整数与四种关系符之外的输入；只处理单个数字系数一元一次不等式，不含不等式组、绝对值、含参或应用题解析。操作规则与数轴端点/射线参考 [OpenStax Elementary Algebra 2e §2.7](https://openstax.org/books/elementary-algebra-2e/pages/2-7-solve-linear-inequalities)。教育部《义务教育数学课程标准（2022年版）》发布页仅支持课程范围的宽泛背景，不用于推定具体教材年级或单元。主题保持 `draft`、`lastReviewed=null`；自动化测试不是人工学科审核。

本专题模型/动画/数据定向回归 **4 文件、36/36**，完整 Vitest **2234/2234**，专题 Chromium **3/3**，根路径 Production 预览 Chromium **849/849**；严格 TypeScript 与 194 条索引检查通过。公开 `main` 源码提交 `c3ffb62e2937f4ccb144bd2581a499fe873c804a`；Cloudflare Pages Production/main 部署 `b9668860-619f-4a88-b7ca-1d5ce62dca54`。正式域名与部署别名的专题 Chromium 各 **3/3**；两域全部 **274** 个构建文件共 **548/548** 次浏览器请求均 HTTP 200，大小及 SHA-256 与本地 `dist` 逐项一致；ZIP 和关键资源哈希见 `ROADMAP.md`。

## 提取公因式（两个正系数单项式）（2026-12-20）
对两个正系数单项式 `ax+bx²`，整数系数的最大公约数为 `g=gcd(a,b)`；共同变量部分取各项变量指数的最低值，`x¹` 与 `x²` 的最低指数为 1，变量部分是 `x¹=x`。因此公因式是 `g×x¹=gx`，并有 `ax+bx²=gx((a/g)+(b/g)x)`。默认 `a=6,b=9`：`g=3`，用因子拆分 `6x=3x×2`、`9x²=3x×(3x)`，所以 `6x+9x²=3x(2+3x)`；再乘回得到 `6x+9x²`。这里的“逐项除以公因式”只可理解为多项式层面的因子拆分，不能把 x=0 时无定义的数值除法当作普遍等式；拆因子和分配律保证该恒等式对所有实数 x（包括 x=0）成立。

本专题只取 `a,b∈{1,…,12}` 的正整数控件示例，用于明确边界而非限制一般代数规则；不涵盖零或负系数、更多变量、公式法、分组法或解方程。提公因式的“找各项最大公因式—逐项改写—逆用分配律—乘回核验”依据 [OpenStax Elementary Algebra 2e §7.1](https://openstax.org/books/elementary-algebra-2e/pages/7-1-greatest-common-factor-and-factor-by-grouping) 的相关部分；本专题不引用该节的分组法作为内容。来源不用于推定中国教材年级/单元，主题保持 `draft`、`lastReviewed=null`。定向模型/动画/内容测试 **17/17**、专项 Chromium **3/3**、严格 TypeScript 和 189 项索引检查已通过；自动化测试不替代人工学科审核。

完整 Vitest **365 文件、2187/2187**、根路径 Production 预览全站 Chromium **830/830**。公开 `main` 源码提交 `652cb1739dc3f2e5ca0d3d5f2977fddc26f12966`；Cloudflare Pages Production/main 部署 `0691b5a1-8379-41d3-8486-e0ed7bfae7f4`。正式域和部署别名专题 Chromium 各 **3/3**，两域全部构建资源 **538/538** 次请求的状态、字节数与 SHA-256 均和本地一致；ZIP 和关键资源哈希见 `ROADMAP.md`。

## 实数的分类与数轴表示（2026-12-20）
实数分成互不相交的有理数与无理数：`ℝ=ℚ∪(ℝ∖ℚ)` 且 `ℚ∩(ℝ∖ℚ)=∅`。有理数可写成 `p/q`（`p,q∈ℤ,q≠0`）；有限小数和循环小数可化为分数，无理数不能写成两个整数之比。每个整数都可写为分母为 1 的有理数，因此 `ℕ⊂ℤ⊂ℚ⊂ℝ`；不论自然数是否约定包含 0，此包含关系均成立。数轴从左向右递增，每个点唯一对应一个实数，每个实数也对应唯一数轴点。

对正整数 `n`，若 `n` 是完全平方数，则 `√n` 为整数；若 `n` 不是完全平方数，则 `√n` 为无理数。示例 `√2≈1.414` 且 `1<√2<2`，`√4=2` 用于提醒根号记号本身不意味着无理数。计算器小数值仅用于有限精度定位，夹逼整数不表示已精确作图。控件范围仅为整数 `2–10`；该有限交互范围不限制所述数学结论。概念参照 [OpenStax Elementary Algebra 2e §1.8](https://openstax.org/books/elementary-algebra-2e/pages/1-8-the-real-numbers) 与 [LibreTexts · The Real Number Line and the Real Numbers](https://math.libretexts.org/Bookshelves/Algebra/Elementary_Algebra_(Ellis_and_Burzynski)/02%3A_Basic_Properties_of_Real_Numbers/2.03%3A_The_Real_Number_Line_and_the_Real_Numbers)。教育部页面确认《义务教育数学课程标准（2022年版）》发布及附件；华东师范大学出版社文件是课标解读，不能称作课标原文或据此推定具体教材年级/单元。专题保持 `draft`、`lastReviewed=null`，自动化验收不替代人工学科审核。

本地验收：完整 Vitest **363 文件、2180/2180**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **827/827**；严格 TypeScript、188 项索引检查和 Production 构建通过。公开 `main` 源码提交 `8e0bfdc5393de9040d0904c5f36655644ebe63f0`；Cloudflare Pages Production/main 部署 `c0521891-b7ed-4765-9858-fc221d154d37`。正式域与部署别名专题 Chromium 各 **3/3**，两域全量构建资源 **536/536** 次请求的状态、字节数和 SHA-256 均与本地一致；ZIP 与资源哈希见 `ROADMAP.md`。

## 有理数乘法的符号法则（2026-12-20）
将有理数写成符号与绝对值的乘积：`ab=(sgn(a)sgn(b))|a||b|`。两个非零因数同号时符号乘积为正，异号时为负；至少一个因数为零时 `ab=0`。默认 `a=−2,b=−3`，得 `|a||b|=6` 且 `ab=6`；练习 `a=−1.5,b=2`，得 `ab=−3`。图中普通矩形面积只表达 `|a||b|≥0`，不能解释成负面积；乘积正负由两个有向坐标方向的组合表示。

运算规则针对有理数；本专题控件只取 −4 至 4、步长 0.5 的有限示例，不声称覆盖任意精度或全部有理数输入。概念参考 [OpenStax Elementary Algebra 2e §1.4](https://openstax.org/books/elementary-algebra-2e/pages/1-4-multiply-and-divide-integers) 与 [CK-12 Multiplication of Rational Numbers](https://flexbooks.ck12.org/cbook/ck-12-basic-algebra-concepts/section/2.6/primary/lesson/multiplication-of-rational-numbers-bsc-alg/)。这些来源不用于推定中国教材年级或单元顺序。主题保持 `draft`、`lastReviewed=null`；自动化验收不替代人工学科审核。

本地验收：完整 Vitest **357 文件、2144/2144**；定向数据断言、严格 TypeScript、185 项索引检查、`git diff --check` 和 Production 构建通过；专题 Chromium **3/3**、全站根路径 Production 预览 **818/818**。Production 源码提交 `ed9df0175bd76c0007ee7ff2e930b6faa57aa144` 已推送公开 `main`，Cloudflare Pages 部署 `e7e0c877-d74a-47ba-a9d7-a5baea22e7b0` 已完成；正式域名与部署别名专题各 **3/3**，两域全部 **265** 个资源 **530/530** 次请求均 HTTP 200 且与本地逐字节一致。完整部署、ZIP 和资源哈希记录见 `ROADMAP.md`。

## 有理数除法（2026-12-20）
对有理数 `a` 和非零有理数 `b`，`a÷b=a×(1/b)`：除以非零数等价于乘以该数的倒数。非零被除数与除数同号时商为正，异号时商为负；`0÷b=0`（`b≠0`），而除数为 0 时商未定义。默认例 `−3÷1.5=−3×(2/3)=−2`；练习 `4÷(−2)=−2`。规则针对有理数，但交互输入仅为 −5 至 5、步长 0.5 的有限样例，不代表全部有理数或任意精度。

来源核对：[Mathematics LibreTexts 9.2.4](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Developmental_Math_(NROC)/09%3A_Real_Numbers/9.02%3A_Operations_with_Real_Numbers/9.2.04%3A_Multiplying_and_Dividing_Real_Numbers) 说明除以非零数转为乘以倒数，并列出同号/异号商的符号规则；[OpenStax Prealgebra 2e §1.5](https://openstax.org/books/prealgebra-2e/pages/1-5-divide-whole-numbers) 支持零作被除数时商为零及除数为零时未定义。两者用于核实运算规则，不推定中国教材年级或单元映射；主题保持 `draft`、`lastReviewed=null`，仍待人工学科审核。

本地验收：完整 Vitest **361 文件、2169/2169**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **824/824**；严格 TypeScript、187 项结构化索引检查和根路径 Production 构建通过。公开 `main` 源码提交 `0c830ae1cad4b76936333ca7f18c42a7248cfc68`；Cloudflare Pages Production/main 部署 `34629ae9-fda3-410d-bae2-8dc1e1aaaa8e`。正式域名与部署别名专项各 **3/3**，两域 **534/534** 个全量构建资源请求的状态、字节数和 SHA-256 均与本地一致；ZIP 与资源哈希详见 `ROADMAP.md`。

## 合并同类项（2026-12-20）
若两项的字母与对应指数完全相同，它们是同类项；相加时系数相加、字母部分保留：`ax²+3x²=(a+3)x²`、`bx+2x=(b+2)x`。常数项可视为字母部分为 1，故 `c+5=(c+5)·1`。默认 `a=−2,b=3,c=−1`，原式 `−2x²+3x²+3x+2x−1+5` 化简为 `x²+5x+4`。`x²` 与 `x`、`x` 与 `y` 的字母部分或指数不同，不能互相合并；系数和为零时该类项抵消。

交互系数仅为 −5 至 5、步长 0.5，固定项系数分别为 3、2、5；这是讲解示例范围，不限制代数规则。概念来源为 [OpenStax Elementary Algebra 2e §6.1](https://openstax.org/books/elementary-algebra-2e/pages/6-1-add-and-subtract-polynomials) 和 [Khan Academy · Variables and expressions FAQ](https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-expressions-and-variables/cc-6th-equivalent-expressions/a/variables-and-expressions-faq)。未据此推定中国教材年级或单元，专题保持 `draft`、`lastReviewed=null`，自动化测试不替代人工学科审核。

验收：完整 Vitest **359 文件、2154/2154**，全站 Chromium **821/821**，根路径 Production 构建及本地专题 Chromium **3/3**；严格 TypeScript、186 项索引检查通过。Cloudflare Pages Production/main 部署 `97cdb009-696a-4ba7-ac95-98767e872555`，正式域名及部署别名专题 Chromium 各 **3/3**；两域 **532/532** 次文件请求的状态、大小和 SHA-256 均与本地一致。源码和资源归档见 `ROADMAP.md`。

## 数轴上的有理数减法（2026-12-20）
数轴从左向右递增。第一段由 0 到被减数 a，第二段位移是减数的相反数 −b，因此 `a−b=a+(−b)`，终点为 `a−b`。b>0 时第二段向左移动 b，b<0 时向右移动 |b|，b=0 时位移为零。路径进度 p∈[0,1] 的当前点 `x(p)=a−bp`，只定位第二段，不代表时间。示例 `−2−3=−5`；练习 `−4−(−1.5)=−4+1.5=−2.5`。

数学规则覆盖有理数；交互参数仅限 −10 至 10、步长 0.5，故只展示整数和部分半整数，不宣称支持全部有理数。数轴减法与相反数关系见 [OpenStax Elementary Algebra 2e §1.3](https://openstax.org/books/elementary-algebra-2e/pages/1-3-add-and-subtract-integers)；有理数例题和数轴移动见 [CK-12 Subtraction of Rational Numbers](https://flexbooks.ck12.org/cbook/meghalaya:-ck-12-cbse-maths-class-8/section/1.2/related/lesson/subtraction-of-rational-numbers-bsc-alg/)。这两份教材是概念参考，不用于推定中国教材的固定年级或单元顺序。专题保持 `draft`、`lastReviewed=null`，自动化核验不替代人工学科审核。

本地验收：模型测试 **10/10**、主题和来源数据断言通过；完整 Vitest **355 文件、2130/2130**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **815/815**（4 workers、零重试）；严格 TypeScript 与 184 项索引检查通过。自动化结果不是人工学科审核。

**Production 线上验收**：公开 `main` 源码提交 `7f9a6032d4570feb2de23cc3e39bc65e8a1287ba`；Cloudflare Pages Production/main 部署 `45e71c49-bb18-44bd-b525-02085f37f906`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://45e71c49.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **264** 个构建文件共 **528/528** 次浏览器请求均 HTTP 200 且与本地 `dist` 逐字节一致。专题仍为 `draft`、`lastReviewed=null`；资源哈希与本地 ZIP 归档见 `ROADMAP.md`。

## 数轴上的有理数加法（2026-12-20）
令数轴从左向右递增。第一步由 0 移至有向位置 a；第二步把 b 解释为带符号位移，终点为 `a+b`：b>0 时向右移动 b，b<0 时向左移动 |b|，b=0 时位置不变。对路径进度 p∈[0,1]，当前点 `x(p)=a+bp`，完整结果 `a+b`；滑块仅控制第二段路径位置，不代表时间或“答案完成比例”。

演示输入 a、b 均在 [−10,10]，步长 0.5，因而覆盖整数和部分半整数示例，而非所有有理数。默认 `a=−2,b=3` 得 `x(1)=1`；练习 `a=−4,b=1.5` 得 `x(1)=−2.5`。模型拒绝非有限输入或溢出，并对普通十进制输入消除常见二进制浮点尾数。依据 [GoOpenNC 数轴整数加法](https://goopennc.oercommons.org/courseware/lesson/5087/overview)、[OpenStax 数轴与整数](https://openstax.org/books/prealgebra-2e/pages/3-1-introduction-to-integers)、[OpenStax 整数加法](https://openstax.org/books/prealgebra-2e/pages/3-2-add-integers) 与 [CK-12 有理数加法](https://flexbooks.ck12.org/cbook/ck-12-cbse-maths-class-8/section/1.2/related/lesson/addition-of-rational-numbers-alg-i/)。这些是概念参考，不代表中国教材年级映射已核实。主题保持 `draft`、`lastReviewed=null`，自动化测试不替代人工学科审核。
本地验收：完整 Vitest **353 文件、2113/2113**；数轴模型 **9/9**、动画组件 **9/9**、专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **812/812**（4 workers、零重试）；严格 TypeScript、183 项索引检查及根路径 Production 构建通过。
**Production 验收**：公开 `main` 源码提交 `632bc64f4f2ea5b79ceedfb6142decb9dec2c38c`；Cloudflare Pages Production/main 部署 `b635a2e0-b305-49a3-bfdd-0b040021fa69`。正式域名与部署别名的数轴专题 Chromium 各 **3/3**；两域名所有构建文件共 **524/524** 次 GET 均 HTTP 200 且逐字节匹配。262 文件 ZIP 的 SHA-256 和资源哈希见 `ROADMAP.md`。

## 单原子理想气体等温过程与热力学第一定律（2026-12-20）
限定封闭系统、物质的量 n 不变、单原子理想气体、恒温准静态路径且仅有边界功。`pV=nRT`，`W_by=∫[V₁,V₂]p dV=nRT ln(V₂/V₁)`；单原子理想气体内能只依赖温度，所以 `ΔU=0`，由 `ΔU=Q−W_by` 得 `Q=W_by`。采用系统对外做功为正：膨胀吸热且 `W_by,Q>0`，压缩放热且 `W_by,Q<0`。准静态让过程可用状态路径描述，但本身不充分证明可逆；本模型只覆盖边界功。

默认值独立核算：n=0.50 mol、T=300 K、V₁=0.010 m³、V₂=0.015 m³，R=8.314462618 J/(mol·K)，故 p₁≈124716.93927 Pa、p₂≈83144.62618 Pa、W_by=Q≈505.68367264 J、ΔU=0。V=12.5 L 时累计功为 `nRT ln(1.25)≈278.29780738 J`；该中间值按对数路径而非对动画进度线性插值。数值模型使用 `log1p` 稳定处理接近相等的体积端点，并验证极端有限数值不因中间乘积溢出而误拒。来源：[OpenStax §3.2](https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy)、[§3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics) 与 [§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes)。主题保持 `draft`、`lastReviewed=null`；教材映射与人工学科审核待完成。
本地验收：完整 Vitest **349 文件、2083/2083**；关联定向回归 **61/61**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **806/806**；严格 TypeScript、索引检查 **181 项**及根路径 Production 构建通过。
**Production 线上验收**：源码提交 `352f1b7` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `3f6c4231-9082-455b-a472-bab9b94424f5` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://3f6c4231.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名共 **20/20** 项首页/入口、主题数据、动画与公式资源 HTTP 200 且与本地 `dist` 逐字节一致。资源 SHA-256 和本地 ZIP 归档见 `ROADMAP.md`。

## 单原子理想气体准静态可逆绝热过程与热力学第一定律（2026-12-20）
封闭系统、物质的量不变且只做 p–V 边界功时，第一定律采用 `ΔU=Q−W_by`，其中系统对外做功为正。可逆绝热路径有 `δQ=0`；单原子理想气体 `Cᵥ=3R/2`、`γ=Cₚ/Cᵥ=5/3`。结合 `dU=nCᵥdT`、`pV=nRT` 与 `dU=−p dV`，积分得 `TV^(γ−1)=常量`、`pV^γ=常量`；于是 `ΔU=3nR(T₂−T₁)/2`、`Q=0`、`W_by=−ΔU`。膨胀时终温下降、`ΔU<0`、`W_by>0`；压缩时终温上升、`ΔU>0`、`W_by<0`。绝热仅表示无热交换，不自行保证可逆；自由膨胀也不遵从这条准静态 p–V 路径关系。

默认值独立核算：n=0.50 mol、T₁=600 K、V₁=0.010 m³、V₂=0.015 m³、R=8.314462618 J/(mol·K)。`T₂=T₁(V₁/V₂)^(2/3)=457.885697021333 K`；`p₁=nRT₁/V₁=249433.87854 Pa`，`p₂=nRT₂/V₂=126902.450373358195 Pa`；`ΔU≈−886.203044699441 J`、`W_by≈+886.203044699441 J`、`Q=0`。中间 `V=12.5 L` 时 `T≈517.064325607652 K`、累计 `W_by≈517.174173325347 J`。数值模型通过对数域比值求温度、对数域计算压力和能量，避免中间乘积溢出造成可表示结果被误拒；等体积端点精确保留初温，零温差输出正零功。来源：[OpenStax §3.6](https://openstax.org/books/university-physics-volume-2/pages/3-6-adiabatic-processes-for-an-ideal-gas)、[§3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics) 与 [§3.5](https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas)。主题保持 `draft`、`lastReviewed=null`；自动化核验不替代人工学科审核。

本地验收：完整 Vitest **351 文件、2094/2094**；绝热模型、动画组件和数据定向测试 **31/31**；绝热专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **809/809**（4 workers）；严格 TypeScript、索引 **182 项** 和根路径 Production 构建通过。
**Production 线上验收**：源码提交 `97da1e068c0167ca48ae1b3f4550cf57983d2a0b` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `8bf3fe4a-9775-4e4b-bee7-0d4cf45ec0fd` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://8bf3fe4a.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名全部构建文件共 **522/522** 次 GET 均 HTTP 200 且与本地 `dist` 逐字节一致。资源 SHA-256 和 ZIP 归档见 `ROADMAP.md`。

## 单原子理想气体等容过程与热力学第一定律（2026-12-20）
公式核对：`pV=nRT` 且刚性容器 `ΔV=0`，故 n、V 不变时 `p/T=nR/V` 恒定；在无其他功条件下 `W_by=∫p dV=0`。单原子理想气体 `ΔU=3nRΔT/2`，采用 `ΔU=Q−W_by` 得 `Q=ΔU=3nRΔT/2`。升温时 Q、ΔU 为正（吸热），降温时为负，零温差三者为零。第一定律一般不要求准静态；本专题的等容零功结论则明确依赖刚性边界和无其他功，不能推广至移动边界或存在其他功的过程。数值模型以稳健乘积/比值计算避免中间溢出误拒可表示结果，并在最终状态或能量不可表示时抛 `RangeError`。来源：[OpenStax §3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics)、[§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes) 与 [§3.5](https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas)。专题保持 `draft`、`lastReviewed=null`；教材映射与人工学科审核待完成。
默认值核算：n=0.50 mol、V=10.0 L、T₁=300 K、T₂=450 K，`p=nRT/V` 得 p₁≈124716.939 Pa、p₂≈187075.409 Pa；`ΔT=150 K` 时 `W_by=0 J`、`ΔU=Q=3nRΔT/2≈935.377 J`。测试还覆盖 `n=Number.MIN_VALUE、T=Number.MAX_VALUE` 等极端组合，验证有限且可表示的压力不会因中间乘积溢出而被误拒；不可表示状态和能量明确报范围错误。
本地验收：完整 Vitest **347 文件、2071/2071**；定向模型/组件与数据测试 **30/30**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **803/803**；严格 TypeScript、索引检查 **180 项** 与根路径 Production 构建通过。
**Production 线上验收**：源码提交 `871d197f2e8b40e671f3c2e54cc28e8581fcadae` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `85a2307f-72e6-43c2-af0d-aec32bf8957a` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://85a2307f.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名 **24/24** 项关键资源 HTTP 200 且与本地 `dist` 逐字节一致。资源 SHA-256 见 `ROADMAP.md`。
## 单原子理想气体准静态等压过程与热力学第一定律（2026-12-20）
公式核对：封闭单原子理想气体的内能变化为 `ΔU=3nRΔT/2`；无摩擦准静态近机械平衡且 `p外=p内` 时，`dW_by=p dV`，等压积分得 `W_by=pΔV=nRΔT`；采用 `ΔU=Q−W_by`，故 `Q=ΔU+W_by=5nRΔT/2`。正号明确采用系统对外做功约定。OpenStax §3.3 还指出第一定律本身不要求准静态；§3.4 指出准静态过程可绘制状态路径、准静态不必然可逆。本专题排除摩擦等耗散后才将 pΔV 与水平 p–V 路径用于理想过程。

默认值独立核算：n=0.50 mol、p=100 kPa、T₁=300 K、T₂=450 K；`V=nRT/p` 得 V₁=0.012471694 m³、V₂=0.018707541 m³，`ΔV=0.006235847 m³`，W_by=623.585 J、ΔU=935.377 J、Q=1558.962 J。降温时三者为负，零温变时三者为零。极端数值测试确认可表示状态仍保持有限正体积与第一定律一致；无法表示的状态和能量会显式抛出范围错误。来源：[§3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics)、[§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes)。主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **345 文件、2061/2061**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **800/800**；严格 TypeScript、结构化索引 **179/179**、索引检查和根路径 Production 构建通过。

**Production 与线上验收**：公开 `main` 源码提交 `c1428ab4344fd82c05add1218ff81793e46b0083`；Cloudflare Pages Production/main 部署 `8b3e252b-281d-4ae1-a27a-59637071fff1` 状态 `success`。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://8b3e252b.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名 **22/22** 项关键资源 HTTP 200 且与本地构建逐字节一致。资源哈希见 `ROADMAP.md`。

## Maxwell–Boltzmann 分子速率分布（2026-12-20）

在经典、非相对论、稀薄、热平衡理想气体条件下，由三维速度分布的球壳因子 `4πv²` 得到速率概率密度 `f(v)=4π(M/(2πRT))^(3/2)v²exp[−Mv²/(2RT)]`（`v≥0`）；`∫₀∞f(v)dv=1`。密度单位为 s/m，不是无量纲概率，速率落在区间的概率是相应曲线下面积。`T` 以 K、`M` 以 kg/mol 代入，界面值以 g/mol 输入后除以 1000；`R=8.31446261815324 J/(mol·K)`。

由最大值和分布的一、二阶矩分别得 `vₚ=√(2RT/M)`、`v̄=√(8RT/(πM))`、`vᵣₘₛ=√(3RT/M)`，因此严格 `vₚ<v̄<vᵣₘₛ`。独立数值核算 300 K、28.0 g/mol：`vₚ=422.098396233963 m/s`、`v̄=476.287036774831 m/s`、`vᵣₘₛ=516.962846010161 m/s`、`f(vₚ)=0.001966875502 s/m`、`f(500 m/s)=0.001844130806 s/m`。对有限极端输入用对数域计算指数项、归一化因子和特征速率，避免速度平方或温度/质量乘积中间溢出；高精度回归基准 `T=1e120 K、M=1e−200 kg/mol、v=1e160 m/s` 得 `f(v)=3.133805033839643×10⁻¹⁶² s/m`。来源：[OpenStax §2.4](https://openstax.org/books/university-physics-volume-2/pages/2-4-distribution-of-molecular-speeds)、[§2.2](https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed)。主题 `draft`、`lastReviewed=null`，人工学科审核和教材映射待完成。

本地验收：完整 Vitest **343 文件、2050/2050**；Maxwell 专题 Chromium **2/2**、根路径 Production 预览全站 Chromium **797/797**；严格 TypeScript、索引 **178/178**、索引检查与根路径 Production 构建通过。

**Production 与线上验收**：公开 `main` 源码提交 `7190aa5e8d36f995edd780c93b71ef44a9b8a285`；Cloudflare Pages Production/main 部署 `cae85946-93d8-431f-b1c8-d913cafb6cf3` 状态 `success`。正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://cae85946.mathphysics-3d.pages.dev 的专题 Chromium 各 **2/2**；两域名 **22/22** 项关键资源 HTTP 200 且与本地构建逐字节一致。资源哈希见 `ROADMAP.md`。

## 均匀弦上的横向正弦行波（2026-12-20）

新增高中物理主题 `senior-transverse-string-traveling-wave`。限定理想均匀绷紧弦上的横向小振幅、小斜率正弦波：`y=A sin(kx−sωt)`，`k=2π/λ`、`ω=2πf`、`s=±1`；相位恒定给出有符号波形相速 `v_ph=sω/k`，理想弦关系为 `|v_ph|=λf=√(T/μ)`。固定空间坐标处的质点横向速度为 `vᵧ|ₓ=∂y/∂t=−sAωcosθ`，加速度 `aᵧ=−ω²y`，弦斜率 `∂y/∂x=kAcosθ`；因此质点只沿 y 振动，不能把它的速度同波形传播速度混为一谈。

默认 `A=0.010 m、λ=1.00 m、f=2.00 Hz、μ=0.005 kg/m、s=+1`，故波速大小 `2.00 m/s`、张力 `T=μ(λf)²=0.020 N`。取观察位置 `x=λ`，在 `t=0` 有 `y=0`、`vᵧ=−0.010×4π≈−0.126 m/s`。参数窗口 `A≤0.010 m、λ≥0.80 m` 下最大斜率 `Ak≤0.07854`，与小斜率假设一致。模型不含阻尼、色散、端点反射、驱动源、波包或纵向运动；`x=λ` 是跟踪的固定空间坐标，不是固定端。进度 `p` 映射 `t=p/f` 的一个周期，只用于演示。关系与假设依据 [OpenStax University Physics Volume 1 §16.2 Mathematics of Waves](https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves) 及 [§16.3 Wave Speed on a Stretched String](https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string)。主题保持 `draft`、`lastReviewed=null`；自动化复核不替代教师/学科专家审核，教材模块映射待完成。

本地验收：完整 Vitest **337 文件、2004/2004**，行波专题 Chromium **3/3**，根路径 Production 预览全站 Chromium **789/789**，严格 TypeScript、索引 **175/175** 与根路径 Production 构建通过。

**Production 与线上验收**：公开 `main` 源码提交 `78ea6c21f970d40b62d6b47122a556894b7ab83e`；Cloudflare Pages Production/main 部署 `c3e7fa40-9c6d-4cef-94ae-603ff807e771`。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名 [c3e7fa40.mathphysics-3d.pages.dev](https://c3e7fa40.mathphysics-3d.pages.dev) 的专题 Chromium 各 **3/3**；入口、样式、专题动画及首页共 **8/8** 次 GET 返回 200，且与 `dist` 逐字节一致。完整资源哈希见 `ROADMAP.md`。

## 理想气体压强的微观解释与方均根速率（2026-12-20）

理想气体分子以随机、各向同性运动撞击刚性器壁；一次弹性碰撞的法向动量变化量大小为 `2m|vₓ|`。对大量分子取统计平均，并使用 `⟨vₓ²⟩=⟨v²⟩/3`，得到 `pV=(1/3)Nm⟨v²⟩`。定义 `v_rms=√⟨v²⟩`、`ρ=Nm/V`，则 `p=(1/3)ρv_rms²`。联立宏观状态式 `pV=Nk_BT=nRT`，有 `⟨K_trans⟩=(1/2)m⟨v²⟩=(3/2)k_BT`，并由 `m=M/N_A`、`R=N_Ak_B` 得 `v_rms=√(3k_BT/m)=√(3RT/M)`。

输入摩尔质量由 `28.0 g/mol` 换算为 `0.0280 kg/mol`，体积由 `10.0 L` 换算为 `0.0100 m³`。默认 `n=0.50 mol、T=300 K`：`v_rms=516.962846 m/s`，`ρ=nM/V=1.400 kg/m³`，`p_kinetic=(1/3)ρv_rms²=124716.939272 Pa`，`p_ideal=nRT/V=124716.939272 Pa`，二者在浮点误差内一致；`⟨K_trans⟩=6.2129205×10⁻²¹ J/分子`。这里 `v_rms` 不是平均速率或最概然速率；平均速度矢量可为零。平动动能不是任意分子气体的总内能。

动理论的随机各向同性、粒子尺度可忽略、分子间作用弱及弹性碰撞假设依据 [OpenStax University Physics Volume 2 §2.2](https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed)，并由 [OpenStax College Physics 2e §13.4](https://openstax.org/books/college-physics-2e/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature) 交叉核验。`k_B=1.380649×10⁻²³ J/K`、`N_A=6.02214076×10²³ mol⁻¹` 均为精确 SI 值，来源：[NIST Boltzmann constant](https://physics.nist.gov/cgi-bin/cuu/Value?k)、[NIST Avogadro constant](https://physics.nist.gov/cgi-bin/cuu/Value?na)；由此 `R=8.31446261815324 J/(mol·K)`。主题仍为 `draft`、`lastReviewed=null`，自动检查不替代人工学科审核，教材模块映射待完成。

本地验收：完整 Vitest **341 文件、2026/2026**，专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **795/795**；严格 TypeScript、主题索引 **177/177**、索引检查与根路径 Production 构建通过。

**Production 与线上验收**：公开 `main` 源码提交 `a0ddce3020b75e287e247c7f2f2c38fc512a85ab`；Cloudflare Pages Production/main 部署 `fdb92058-00fc-4aa2-bfe1-cdf93a2691b7` 状态 `success`。正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://fdb92058.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名共 **22/22** 项关键资源 HTTP 200 且与本地构建逐字节一致。上传包及资源哈希详见 `ROADMAP.md`。

## 理想气体状态方程与状态变化（2026-12-20）

封闭系统中 `n` 不变的理想气体满足 `pV=nRT=Nk_B T`，其中 `N` 是分子数、`k_B` 是玻尔兹曼常数、`n` 是物质的量、`R=N_Ak_B=8.314462618 J/(mol·K)`。两态关系 `p₁V₁/T₁=p₂V₂/T₂` 仅在两态物质的量相同时使用。`p` 必须为绝对压强，`T` 必须为热力学温度 K；体积代入 SI 形式时用 m³，界面以 L 接收后除以 1000。默认 `n=0.50 mol、T₁=300 K、V₁=0.010 m³` 得 `p₁≈124.716939 kPa`；目标 `T₂=450 K、V₂=0.015 m³` 同比例变化，故 `p₂=p₁`，且两态 `pV/T=nR≈4.157231309 J/K`。

理想气体近似不计分子自身体积及分子间作用，低密度、远离液化条件时较适用；动画进度只是端点间参数插值，不指定真实过程路径，不能据此推断等压、等容或等温过程。来源为 [OpenStax College Physics 2e §13.3](https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law) 和 [University Physics Volume 2 §2.1](https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas)。完整 Vitest **339 文件、2015/2015**、专题 Chromium **3/3**、全站根路径回归 **792/792**、严格 TypeScript、索引 **176/176** 及 Production 构建通过；主题仍为 `draft`、`lastReviewed=null`，人工学科审核和教材映射待完成。

## 真空正弦平面电磁波传播（2026-12-20）

采用右手坐标 `x×y=z`，真空中沿 `s x̂` 传播、`s∈{+1,−1}` 的单色线偏振理想平面行波为 `E=E₀ sin(kx−sωt) ŷ`、`B=(sE₀/c) sin(kx−sωt) ẑ`。由 `∇×E=−∂B/∂t` 和 `∇×B=μ₀ε₀∂E/∂t` 得 `ω=ck`，故 `λ=c/f`、`k=2π/λ`、`ω=2πf`，且幅值关系 `E₀/B₀=c`。注意 `B_z=sE_y/c` 有符号：沿 −x 时固定坐标分量反相，不可把带符号比值误写为恒正 `c`。坡印廷矢量 `S=(E×B)/μ₀=s ε₀ c E₀² sin²(kx−sωt) x̂`；非节点时沿传播方向，周期平均为 `<S>=s ε₀cE₀²/2 x̂`。数学精确节点 `sinφ=0` 时 `E=B=S=0`，瞬时能流无方向。

默认 `f=100 MHz、E₀=120 V/m`：`λ=2.99792458 m`、`T=10 ns`、`B₀=E₀/c≈0.400277 μT`（界面显示 `0.400 μT`）。相位容差 `1e−12 rad` 是数值重建节点的显示分类阈值：容差内按近似节点并把瞬时能流显示为零/无方向；未把非零 `E`、`B` 钳为零，故可能是微小但非零场，不能把近似分类说成数学精确节点。进度 `p` 映射 `t=p/f` 的一个周期，播放速度不代表波速。模型外包括介质、边界反射/驻波、波源与产生过程。理论关系参照 [OpenStax §16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves) 与 [§16.3](https://openstax.org/books/university-physics-volume-2/pages/16-3-energy-carried-by-electromagnetic-waves)。主题保持 `draft`、`lastReviewed=null`，教材映射及人工学科审核待完成。

完整 Vitest **335 文件、1994/1994**；模型、动画节点/方向与无障碍相关测试通过；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **786/786**；严格 TypeScript、索引 **174/174** 和根路径生产构建通过。

Production 与线上验收：Cloudflare Pages Production/main 部署 `44ad1a00-8cab-4278-ac54-d2c72728ee82`；正式域名和部署别名的专题 Chromium 各 **3/3**，首页、入口、样式及专题动画共 **8/8** 次 HTTP 200 且与本地构建逐字节一致。资源哈希和推送源码提交见 `ROADMAP.md`。

## 衍射光栅：主极大、级次与角分散（2026-12-20）

法向入射、理想等间距透射光栅：线密度 `g` 以条/mm 计，栅距 `d=10⁻³/g` m；主极大 `d sinθₘ=mλ`。`|m|λ=d` 的 ±90° 为掠射，不在有限平面屏上形成有限位置；`|m|λ>d` 不传播，有限屏最高正级次为 `ceil(d/λ)−1`。`N` 条等振幅狭缝的干涉因子为 `[sin(Nα)/(N sinα)]²`，`α=πd sinθ/λ`，在分母为零的主极大以极限取 1；模型不包含单缝包络。固定级次的局部角分散 `dθ/dλ=m/(d cosθ)` 不适用于掠射处，也不等同仪器分辨本领。来源：[OpenStax §4.4](https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings)、[UC Davis §3.3](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9B__Waves_Sound_Optics_Thermodynamics_and_Fluids/03%3A_Physical_Optics/3.03%3A_Diffraction_Gratings)、[RIT 光栅讲义](https://www.cis.rit.edu/class/simg401/DiffractionGratingEquation.pdf)。

默认 500 条/mm、550 nm、m=2：d=2 μm、θ≈33.367°、有限屏最高正级次 3；500 nm 时 m=4 为掠射、m=5 不传播。完整 Vitest **333 文件、1986/1986**、光栅专题 Chromium **6/6**、根路径 Production 预览全站 Chromium **783/783**，严格 TypeScript、索引 **173/173** 和根路径构建通过。专题保持 `draft`、`lastReviewed=null`，教材映射及人工学科审核待完成。

**Production 与线上验收**：Cloudflare Pages Production/main 部署 `f23b264a-5226-4e63-b44e-b13be82a3905`，正式域名和部署地址的光栅专项 Chromium 各 **6/6**；两域名首页、入口、样式和动画资源共八次 GET 均 HTTP 200 且与本地构建逐字节一致。源码提交、地址与哈希见 `ROADMAP.md`。

## 布儒斯特角与反射偏振（2026-12-20）

新增高中物理专题 `senior-brewster-angle`。限定平面界面、非偏振入射、`n₁=1.00`、`n₂=1.10–2.00`（步长 0.01，默认 1.52）及入射角 `0–80°`（步长 0.001°，默认 56.659°）。由 `tanθB=n₂/n₁` 得布儒斯特角；反射角 `θᵣ=θᵢ`，折射角由 Snell 定律 `n₁sinθᵢ=n₂sinθₜ` 求得。精确 Brewster 条件下 `θB+θₜ=90°`；非偏振入射时反射光完全线偏振，折射光通常部分偏振。依据 [OpenStax University Physics Volume 3 §1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization)。

默认冠玻璃 `n₂=1.52` 的理论 `θB=56.659292653523°`；滑块输入 `56.659°` 与理论值差 `−0.000292653523°`，实际 Snell 折射角 `33.340580678175°`。仅当角差落在输入步长半值 `±0.0005°` 内时标为“角度分辨率内接近”；这只是显示分辨率阈值，不是物理容差，界面同时显示实际角差，不将近似角度说成精确条件。模型理论算例 `n₂=1.333` 时 `θB≈53.123225760392°`，输入 `53.123°` 的 Snell 折射角约 `36.876647185640°`；该值不符合网页 `0.01` 步长，不能由滑块精确选取。网页可选 `n₂=1.33`，理论 `θB≈53.061237267710°`，输入 `53.061°` 时折射角约 `36.938628599125°`。模型不计算 Fresnel 振幅系数、反射率或偏振度，也不推断非 Brewster 条件下的偏振状态；全反射边界有保护。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

验收：完整 Vitest **331 文件、1972/1972**；布儒斯特 Chromium 专项 **6/6**；根路径 Production 预览全站 Chromium **777/777**；严格 TypeScript、索引 **172/172**、索引检查和根路径 Production 构建通过。

Production 归档：源码提交 `db2d45161f38e08e75427730d0db3c3ba110c635` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production/main 部署 `cc85db05-ec91-408f-8644-0067113772f7`。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [cc85db05.mathphysics-3d.pages.dev](https://cc85db05.mathphysics-3d.pages.dev)。静态文件 **251**（上传 **181**、复用 **70**）；归档 ZIP 共 251 个文件、与 `dist` 逐字节一致，SHA-256 `1a54b59668cc480c4723970cac0a648be5ca69d2959bed899283b9d530a39968`。两域名专题 Chromium 各 **6/6**；首页、入口 JS、CSS、动画 JS 共 **8/8** HTTP 200 并逐字节一致。资源 SHA-256：`index.html` `d7a9cb425152ebc7aa14d354b514bdac7921c2d9eb7e6a287f3591e89298918c`；`index-BWiOK0_G.js` `9f08cfc7964b9b41d35c700a79a33f732b23f950c6ff2702a22d3297249a759c`；`index-BAYlv0XA.css` `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`；`BrewsterAngleAnimation-BHEo7UNK.js` `a6baefde2c3752922d9f00c675f2649c6e4cf75a112cf3a5cd9ef538589d5fbc`。详见 `ROADMAP.md`。

## 单缝夫琅禾费衍射：强度、暗纹与中央亮纹（2026-12-20）

单色相干均匀光照射理想长直单缝、观察屏处于远场时，令 `β=πa sinθ/λ`，归一化强度 `I/I₀=(sinβ/β)²`，`β=0` 按连续极限取 1。暗纹满足 `a sinθ=mλ`（非零整数 `m`）；旁瓣极大并非半整数级次的精确位置。有限平面屏 `θ=atan(y/D)`，只有 `|mλ/a|<1` 的暗纹具有有限屏位置，等于 1 时对应 ±90°、屏位置趋于无穷；超出 1 不可达。小角下第一暗纹 `y₁≈λD/a`、中央宽度 `≈2λD/a`。默认 `λ=550 nm、a=20 μm、D=1 m`，小角中央宽度约 55 mm。参数窗口下 `a²/(λD)` 最坏约 0.0112；该远场关系不描述近场衍射。来源：[OpenStax §4.1](https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction)、[§4.2](https://openstax.org/books/university-physics-volume-3/pages/4-2-intensity-in-single-slit-diffraction)。专题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

完整 Vitest **325 文件、1938/1938**，单缝组件 **11/11**、本地专题 Chromium **7/7**、生产预览全站 Chromium **758/758**，严格 TypeScript、索引及根路径构建通过。Cloudflare Pages Production 部署 `67e1b6b5-dd3d-4194-a499-8bb5af129a06` 状态 `success`；正式域名和本次部署地址的专题 Chromium 各 **7/7**，首页、入口、样式及动画均 HTTP 200 且与本地构建逐字节一致。源码、地址和资源哈希见 `ROADMAP.md`。

## 单缝菲涅耳近场/过渡衍射（2026-12-20）

限定单色均匀平面波照射无限长狭缝，并采用傍轴标量传播。观察屏横坐标 `x`、缝内坐标 `ξ∈[-a/2,a/2]`、传播距离 `D` 下，忽略与横向位置无关的整体相位及振幅因子后，复振幅为 `U(x,D)∝∫[-a/2,a/2]exp[iπ(x−ξ)²/(λD)]dξ`。相对强度以轴上值归一化：`Iₙ(x)=|U(x,D)|²/|U(0,D)|²`；因此 `Iₙ(0)=1` 是定义基准，不意味着屏上中心必为全局强度最大。Fresnel 数 `NF=a²/(λD)` 采用全缝宽 `a`；`NF≪1` 时趋向远场单缝 sinc² 模型，但该近似不适用于任意近距离，亦不等同非傍轴精确解。默认 `λ=550 nm、a=0.20 mm、D=0.10 m`，`NF≈0.727273`。数值实现采用 1024 段复合 Simpson 积分；401 个屏幕采样点与独立 Gauss–Legendre 数值 oracle 对照。物理定义和 Fresnel 积分参照 [NIST DLMF §7.2(iii)](https://dlmf.nist.gov/7.2.iii) 与 [§7.21](https://dlmf.nist.gov/7.21)，过渡近远场范围参照 [多伦多讲义](https://www.physics.utoronto.ca/~phy485/LaserPhysics/dloads/ModOptNotes2010.pdf)、[Fresnel–Fraunhofer 过渡研究](https://arxiv.org/html/2110.06782v2) 及 [OpenStax 单缝夫琅禾费强度](https://openstax.org/books/university-physics-volume-3/pages/4-2-intensity-in-single-slit-diffraction)。专题保持 `draft`、`lastReviewed=null`，自动化计算不替代人工学科审核，教材映射待完成。

图示审查已确认缝隙中心、中心光线和屏幕轴线一致；条带长度/明暗图例与实际映射一致，采样条带间距不会重叠。完整 Vitest **327 文件、1953/1953**，严格 TypeScript、索引 **170/170**、根路径构建与专题 Chromium **7/7** 通过。Production 部署 `7476c6e8-62f8-4f57-ae6b-b82b84518b17`，正式域名及部署别名上的专题 Chromium 各 **7/7**；四项关键资源在两域名均 HTTP 200 并与本地构建逐字节一致。提交、完整资源哈希及先前失败的部署尝试详见 `ROADMAP.md`。

## 理想线偏振通过检偏器的马吕斯定律（2026-12-20）

入射光在到达理想线性检偏器前已经线偏振，偏振方向与透振轴夹角 `0°≤θ≤90°`。透射电场是沿透振轴的投影 `E=E₀cosθ`；同频平面光强与电场振幅平方成正比，因此 `I/I₀=(E/E₀)²=cos²θ`。理想边界为 `θ=0°` 全透、`45°` 透射率 50%、`90°` 完全消光。模型不涵盖未偏振光首次通过第一片偏振片后的平均减半，也不模拟真实偏振片的漏光、吸收、反射、散射、波长依赖或双折射。

依据 [OpenStax University Physics Volume 3 §1.7 Polarization](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization) 的马吕斯定律与偏振片描述，并参考 [HyperPhysics Crossed Polarizers](https://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/polcross.html) 对理想交叉偏振片完全消光和真实偏振片并非理想元件的说明。实现将角度限制在 0°–90°，以 `I₀=100、θ=45°` 为默认值；边界测试覆盖 89.9999°、90°精确归零和负强度输入夹断。完整 Vitest **329 文件、1962/1962**，严格 TypeScript、索引和根路径 Production 构建通过。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

来源链接修正后专题数据与索引定向测试 **27/27** 通过；Malus 专项 Chromium **6/6**、全站根路径 Production 预览 Chromium **771/771**（4 workers、无重试），退出码均为 0。部署与线上资源验收见 `ROADMAP.md`。

Cloudflare Pages Production 部署 `b56dd690-ae3d-41ba-bfc5-adf78c35881c` 完成；正式域名与部署别名上的 Malus 专项 Chromium 各 **6/6**，两域名首页、入口、样式及动画资源均 HTTP 200 并与本地构建逐字节一致。公开源码提交和各资源 SHA-256 见 `ROADMAP.md`。

## 杨氏双缝干涉：路差、亮暗纹与小角条纹（2026-12-20）

设双缝位于 `(0,±d/2)`、屏上点为 `(D,y)`，距离 `r₁=√(D²+(y−d/2)²)`、`r₂=√(D²+(y+d/2)²)`，有符号几何路差 `Δl=r₂−r₁`。远屏 `D≫d` 时 `Δl≈d sinθ`，其中 `θ=atan(y/D)`；进一步在小角下 `sinθ≈tanθ=y/D`。单色等振幅、相干且双缝初相位差为零时，`Δφ=2πΔl/λ`、`I/Imax=cos²(Δφ/2)`。相长条件 `Δl=mλ`，相消 `Δl=(m+½)λ`，小角亮纹位置 `y_m≈mλD/d`、间距 `β≈λD/d`。默认 `λ=550 nm、d=0.50 mm、D=1 m`，`β≈1.10 mm`；在这些假设下扫描 ±6.6 mm。公式和近似条件参照 [OpenStax §3.1](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference) 和 [§3.2](https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference)。模型不描述有限缝宽衍射包络及非相干照明；专题保持 `draft`，人工学科审核与教材映射待完成。

设双缝位于 `(0,±d/2)`、屏上点为 `(D,y)`，距离 `r₁=√(D²+(y−d/2)²)`、`r₂=√(D²+(y+d/2)²)`，有符号几何路差 `Δl=r₂−r₁`。远屏 `D≫d` 时 `Δl≈d sinθ`，其中 `θ=atan(y/D)`；进一步在小角下 `sinθ≈tanθ=y/D`。单色等振幅、相干且双缝初相位差为零时，`Δφ=2πΔl/λ`、`I/Imax=cos²(Δφ/2)`。相长条件 `Δl=mλ`，相消 `Δl=(m+½)λ`，小角亮纹位置 `y_m≈mλD/d`、间距 `β≈λD/d`。默认 `λ=550 nm、d=0.50 mm、D=1 m`，`β≈1.10 mm`；在这些假设下扫描 ±6.6 mm。公式和近似条件参照 [OpenStax §3.1](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference) 和 [§3.2](https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference)。模型不描述有限缝宽衍射包络及非相干照明；专题保持 `draft`，人工学科审核与教材映射待完成。

独立复核确认正负屏位的路差、相位符号和归一化强度一致；最大 `|y|/D=0.0132`。完整 Vitest **1927/1927**、双缝 Chromium **5/5**、生产预览全站 **751/751**，均退出码 0；严格类型、索引与构建通过。

**Production 与线上验收**：Cloudflare Pages Production 部署 `1d0b143e-a7b3-43bc-8091-be169bf69198` 状态 `success`；正式域名 https://mathphysics-3d.pages.dev 与部署地址 https://1d0b143e.mathphysics-3d.pages.dev 的双缝 Chromium 各 **5/5**（单 worker、无重试、退出码 0），首页、入口、样式与专题动画资源均 HTTP 200 且与本地构建逐字节一致。部署详情、源码提交和哈希见 `ROADMAP.md`。

## 康普顿散射：光子波长位移与电子反冲（2026-12-20）

模型假定入射光子与初始静止电子碰撞，忽略显著束缚效应、原子整体反冲和多体过程。取入射光子沿 +x，散射角为 `θ`：`Eγ=hc/λ`、`pγ=Eγ/c`，碰撞满足 `Eγ+mₑc²=Eγ′+Eₑ` 与 `p⃗γ=p⃗γ′+p⃗ₑ`；末态电子满足 `Eₑ²=(mₑc²)²+(pₑc)²`。用 `pₑ²=pγ²+pγ′²−2pγpγ′cosθ` 联立消去电子末态量，得 `Δλ=λ′−λ=λC(1−cosθ)`，`λC=h/(mₑc)`。再有 `Eγ′=hc/λ′`、`Kₑ=Eγ−Eγ′`，反冲矢量 `p⃗ₑ=p⃗γ−p⃗γ′`。电子康普顿波长采用 [NIST CODATA 2022](https://physics.nist.gov/cgi-bin/cuu/Value?ecomwl) 的 `2.42631023538(76) pm`；推导、假设及适用范围核对 [OpenStax University Physics Volume 3 §6.3](https://openstax.org/books/university-physics-volume-3/pages/6-3-the-compton-effect)。

独立数值复核 `λ=71 pm、θ=90°`：`Δλ≈2.42631023538 pm`、`λ′≈73.42631023538 pm`、光子能量约 `17.462563/16.885528 keV`、`Kₑ≈577.036 eV`、`pₑ≈24.291195 keV/c`、电子反冲方向 `φₑ≈−44.03754°`。`θ=0°` 时位移、能量转移和反冲动量均为零；`θ=180°` 时 `Δλ=2λC≈4.85262047076 pm` 且电子沿 +x 反冲。组件计算使用 `hc=1239.841984 keV·pm`，因此未截断读数与展示精度可能有末位舍入差。公式与守恒关系一致；`Kₑ` 为扣除电子静能后的动能增量，不是末态电子总能量。主题仍为 `draft`、`lastReviewed=null`，自动化复核不替代人工学科审核。

完整 Vitest **323 文件、1915/1915**，严格 TypeScript、索引检查和根路径 Production 构建均通过。修正后的康普顿 Chromium 专项 **5/5**、根路径 Production 预览全站 **746/746**（无重试、退出码 0）。主题保持 `draft`，自动化验证不替代人工学科审核。

**Production 与线上验收**：Cloudflare Pages Production 部署 `6885f6ef-763d-4e08-b928-0eea42a7ccbb` 状态 `success`；正式域名 https://mathphysics-3d.pages.dev 与部署地址 https://6885f6ef.mathphysics-3d.pages.dev 的康普顿 Chromium 各 **5/5**，首页、入口、样式与专题动画资源均 HTTP 200 且与本地构建逐字节一致。部署详情、源码提交和哈希见 `ROADMAP.md`。

## 静止介质中的一维声波多普勒效应（2026-12-20）

设静止均匀介质中波沿 +x 传播，观察者在声源 +x 一侧，声源与观察者的速度 `vₛ`、`vₒ` 均沿 +x 带符号；`v>0、fₛ>0、|vₛ|<v、|vₒ|<v`。相邻发射间隔 `T=1/fₛ` 内，前一波峰前进 `vT` 而声源前进 `vₛT`，故前方间距 `λ₊=(v−vₛ)/fₛ`；波峰相对观察者的遇波速度为 `v−vₒ`，因此 `fₒ=(v−vₒ)/λ₊=fₛ(v−vₒ)/(v−vₛ)`。声源向 +x、观察者向 −x 时均使频率升高，反向则降低。默认 `v=343 m/s、fₛ=440 Hz、vₛ=30 m/s、vₒ=−10 m/s` 得 `λ₊≈0.711364 m、fₒ≈496.230 Hz、Δf≈56.230 Hz`。普通公式不延伸到超声速声源、冲击波、运动介质或反射。

依据 [OpenStax University Physics Volume 1 §17.7](https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect)、[§17.8](https://openstax.org/books/university-physics-volume-1/pages/17-8-shock-waves) 与 [UC Davis LibreTexts §8.4](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_7C_-_General_Physics/8%3A_Waves/8.4%3A_Doppler_Effect)，按上述统一坐标和带符号速度改写。独立复核未发现公式、方向或亚声速边界错误；主题仍为 `draft`、`lastReviewed=null`，人工学科审核和中国教材映射待完成。完整 Vitest **321 文件、1905/1905**、多普勒 Chromium **4/4**、根路径 Production 预览全站 Chromium **741/741**；构建、严格 TypeScript 和索引检查通过。

**Production 与线上验收**：Cloudflare Pages Production 部署 `816b7c43-237d-4d64-a475-ac88accd524a` 成功；正式域名及本次部署地址的多普勒 Chromium 各 **4/4**，首页、入口、样式及动画资源均与本地构建逐字节一致。部署详情和哈希见 `ROADMAP.md`。

## 本地验证完成、Production 待部署：理想 RC 电路的电容充电（2026-12-13）

新增高中物理专题 `senior-rc-charging` 与动画 `senior-rc-charging-2d`。严格限于理想单电源、固定正电阻 R、固定正电容 C，从 `Vc(0)=q(0)=0` 开始的串联充电：`τ=RC`、`q=Cε(1−e^(−t/τ))`、`Vc=ε(1−e^(−t/τ))`、`I=(ε/R)e^(−t/τ)`、`Vr=εe^(−t/τ)`，满足 `Vc+Vr=ε`。进度 `p∈[0,1]` 映射 `t=5τp`，显示物理时间及 τ；5τ 仅达约 99.326%，不标为完全充满，初始电流为 `ε/R`。参数范围 R=100…10000 Ω、C=0.1…10 mF、电源 ε=1…24 V；默认 R=1000 Ω、C=1 mF、ε=10 V，τ=1 s。1τ 时 Vc≈6.321 V、I≈3.679 mA、Vr≈3.679 V；5τ 时 Vc≈9.933 V。模型排除放电、交流、非理想器件、内阻、漏电、寄生参数及其他网络拓扑。SVG 已修正为电源正端→电阻→电容→负端的单一串联路径，无旁路短接，充电填充限制在电容极板内。依据 [OpenStax University Physics Volume 2 §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 与 [UC Davis Physics 9C §3.5 RC Circuits](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化测试与独立代码审查不等同人工学科审核，中国教材章节映射尚待人工确认，320px 窄屏为桌面 Chromium 视口模拟。独立审查曾发现图示导线短接电容，已修复并添加拓扑和填充边界断言；无需将错误图示视为通过。

**本地验证**：运行时专题 **154** 项、高中物理 **25** 项，结构化索引 **154/154**。最终完整 Vitest **294 文件、1684 通过、0 失败**，退出码 0；严格 TypeScript 检查和 `VITE_BASE_PATH=/` 生产构建均退出码 0（仍有大于 500 kB 分块警告）。最终生产预览 RC 专题 Chromium **3 通过、0 失败、0 超时**（1 worker、无重试），全站 Chromium **659 通过、0 失败、0 超时**（4 workers、无重试），均由 Python 直接捕获退出码 0；本地预览首页 HTTP 200、curl 退出码 0，且与 `dist/index.html` 逐字节一致。首次完整 Vitest 因遗漏 RC 索引行及旧的 153/24 数量断言失败：294 文件中 292 通过、1680 通过、2 失败，退出码 1；更新索引和相关旧计数测试后重跑全过。

**Production 状态**：源码与本地验证归档提交 `ea92dfdefb9acb5ad17faeae6f39825af466b0a4` 已推送指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并经 fetch 验证一致。根路径上传包包含 227 个文件，ZIP SHA-256 为 `78c0dad84df486df3a75cd642c71e08ad967a15040d329b00544d2484b684ac9`，已与 `dist` 逐文件比对一致。访问 Cloudflare 项目概览时出现 Page not found，刷新后页面持续 Loading；尝试新开页面时浏览器返回 `ACTION_IN_DOUBT`，未获新部署状态。RC 版 Production 部署尚未确认完成；正式域名与本批部署别名的 Chromium、HTTP、SHA-256 和本地逐字节检查均待实测，不能把本地预览结果当作线上通过。


**2026-12-13 续查**：远端 `main` 与本地 `fe968ee1e70e57f3237d3d258c73638e557960cb` 一致；基于该提交重新执行 `VITE_BASE_PATH=/ npm run build` 成功，既有 RC 上传包与新构建的 227 个文件逐文件字节一致。新构建 SHA-256：`index.html` 为 `89795d1b747ef7df58e236ec50f14a5e1c3419b2f5a18ce41adfcdf1f020bcda`；`assets/index-DDWIPR3R.js` 为 `b7029ff38d3b2a23665f4f1c3a8578f832ea63361bc869e87217161f9428f1ab`；`assets/SeniorRcChargingAnimation-Bt1LxNn6.js` 为 `15d5dbaaeba018be8130cc61d292fa07d7d8073c6195340538c62f6c2df4215e`。已登录项目页重开仍停留 Loading；Wrangler 的过期认证令牌因认证服务不可达无法刷新，当前环境访问 Cloudflare API 和正式站连接超时。独立网页提取读取正式站首页显示旧版 153 个专题、高中物理 24 个；其不替代部署记录或浏览器专题核验。RC Production 仍未确认，部署 ID、正式域名和本批部署别名的线上 Chromium、HTTP 与资源字节核验仍待完成。
**2026-12-13 11:30 续查**：公开仓库仍为 `sincalaway/MathPhysics-3D`，默认分支 `main`，实查远端当时指向 `f8bf694e16a558f25406e3f2ef31851215f91d05`；对应 RC 本地构建的首页、入口 JS 和 RC 动画 JS SHA-256 与上一轮记录一致。当前环境直接请求正式站、Cloudflare API 与控制台均在 TLS 握手超时（curl 退出码 28）；项目页刷新仍未加载出部署列表。另一路独立网页提取显示正式首页仍为 153 个结构化专题、高中物理 24 个，不能当作本批部署记录或线上浏览器测试。尚未确认 RC Production 部署，正式域名与本批部署别名的 Chromium 专项及资源 HTTP/SHA-256/逐字节核验仍待完成。

布儒斯特角与反射偏振专题已完成实现并进入本批发布验收；物理范围、测试和 Production 证据见本文件前部的专题归档。

## 理想 RC 电容放电（2026-12-20）

电源断开后，固定理想 `R>0` 和 `C>0` 构成闭合回路，初始 `q(0)=Q₀=CV₀>0`。按充电参考方向写 KVL，`R dq/dt+q/C=0`，解得 `τ=RC`、`q=Q₀e^(−t/τ)`、`V_C=q/C=V₀e^(−t/τ)`。专题把沿实际放电方向定义为正，`I_d=−dq/dt=(V₀/R)e^(−t/τ)>0`，因此 `V_R=I_dR=V_C`；相对于按充电方向定义的电流，符号相反而物理量一致。

储能 `U_C=q²/(2C)=½CV_C²=U₀e^(−2t/τ)`；电阻功率 `P_R=I_d²R=V_CI_d≥0`，所以 `dU_C/dt=−P_R`。积分得累计焦耳耗散 `E_R=∫₀ᵗP_Rdt=U₀−U_C=U₀(1−e^(−2t/τ))`，并满足 `U_C+E_R=U₀`。默认 `R=1000 Ω、C=0.001 F、V₀=10 V`，`τ=1 s、Q₀=0.01 C、I₀=0.01 A、U₀=0.05 J`。1τ 时电荷/电压/电流比例为 `e⁻¹`，储能比例为 `e⁻²`；5τ 时电荷比例仍为 `e⁻⁵≈0.006738`，储能比例仍为 `e⁻¹⁰≈0.0000454`，不是完全放电。

教材核查：[OpenStax University Physics Volume 2 §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 给出放电回路 KVL、`τ=RC`、指数电荷解及按充电参考方向为负的电流；[UC Davis Physics LibreTexts §3.5](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits) 的放电小节推导 `−dQ/dt=Q/(RC)`、指数电流及储能变化率与电阻功率关系。正放电电流和能量守恒表达按所选方向改写/推得；自动化核查不替代教师学科审核，主题保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript、结构化索引 **165/165**、`VITE_BASE_PATH=/` 根路径 Production 构建通过；完整 Vitest **319 文件、1886/1886 通过**，RC 放电专题 Chromium **5/5**，全站根路径 Production 预览 Chromium **737/737**（3 workers、无重试）。新动画块 **9.34 kB**（gzip **3.24 kB**）；构建仍有既有 Zod 注释位置提示及 **891.51 kB** 3D 大分块警告。该专题的闭式表达与能量关系由来源方程及所声明方向推得，自动化通过不等于人工学科审核。

**Production 与线上验收**：Cloudflare Pages Production 部署 `fc4a2e34-c412-44cb-a5be-7e9449ba8f20` 成功；正式域名及本次部署地址的 RC 放电 Chromium 专项各 **5/5 通过**，首页、入口、样式与动画资源均与本地构建逐字节一致。部署详情及哈希见 `ROADMAP.md`。专题仍为 `draft`、`lastReviewed=null`，教材映射及人工学科审核待完成。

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

布儒斯特角与反射偏振专题已完成实现并进入本批发布验收；物理范围、测试和 Production 证据见本文件前部的专题归档。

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

源码公式复核：沿斜面向下取正，`F_g=mg sinθ`、`N=mg cosθ`、`f_k=μ_kN`；支持力与位移垂直，功为零；`W_g=F_gs`、`W_f=−f_ks`、`W_net=(F_g−f_k)s`，`K_i=mv_i²/2`、`K=K_i+W_net`、`v=√(2K/m)`。当 `F_g−f_k<0` 且 `K` 首次降至零时，停止位移为 `s_stop=K_i/|F_g−f_k|`（若落在请求总位移内），源码将实际位移截断到该点并把动能、速率归零；不继续累计不可达区域。`μ_k=0` 时摩擦力与摩擦功为零，`θ=0` 时重力沿面分量为零。输入要求质量、初速度、总位移为正，`0≤θ<90°`、`μ_k≥0`、进度在 `[0,1]` 且全部有限。

默认值复算：`m=2`、`v_i=3`、`θ=30°`、`μ_k=0.8` 时 `K_i=9 J`、`F_g=9.8 N`、`N≈16.97 N`、`f_k≈13.58 N`；请求 1 m 得 `W_g=9.80 J`、`W_f≈−13.58 J`、`W_net≈−3.78 J`、`K≈5.22 J`。源码来源为 OpenStax [§5.1 Friction](https://openstax.org/books/college-physics-2e/pages/5-1-friction) 与 [§7.2](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem)。自动化计算与测试不是人工学科审核；专题仍为 `draft`，`lastReviewed: null`，教材映射待进行。

验证记录：Vitest **284 文件 1634/1634**、定向验证 **28/28**、严格 TypeScript、根路径构建和生产预览专题 E2E **5/5**；首次全站 Chromium E2E 634/638 通过、4 项失败（均为首页高中物理标题仍断言“十九项”）；已将断言更新为实际“二十项”：四个相关文件回归 15/15 通过；完整回归重测 **638/638 通过、0 失败**，退出码 0。运行时主题 **149**、高中物理 **20**；结构化索引 **142/149**，仍缺 7 个历史 ID。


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

每段从起点前进 `d` 的功为 `Fⱼd+(Fⱼ₊₁−Fⱼ)d²/(2Δs)`，过零处的两侧面积按代数符号累计。逐段检查动能的下降部分及边界以寻找首个零点；恰好在力零点切触 `K=0` 时停止，不继续模拟。自动检查不是人工学科审核。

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

公式与边界复核：在 `0≤s≤L` 上，线性力与累计功为 `F(s)=F₀+(F₁−F₀)s/L`、`W(s)=∫₀ˢF(u)du=F₀s+(F₁−F₀)s²/(2L)`。所以 `W(L)=L(F₀+F₁)/2`，即 `F–s` 图像梯形面积；`W(L/2)=L(3F₀+F₁)/8`。由功—能定理，`K(s)=mvᵢ²/2+W(s)`，且 `v(s)=√(2K(s)/m)`。在限定 `F₀,F₁≥0` 且 `vᵢ>0` 内，K 始终为正。虽然该解析表达式允许计算 `vᵢ=0,F₀=0` 时的 `W(s)>0`（对 `s>0`），它不能证明质点从静止可自行启动；故专题输入条件严格要求 `vᵢ>0`。`F₀=F₁=0` 则处处无功，速度保持 `vᵢ`。来源支持做功与功—能原理；本专题的线性积分是上述模型下直接推导，尚非人工教材审定。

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

公式及边界核对：`K_i=mv_i²/2`，停止前 `K=K_i+F_net s`、`v=√(2K/m)`；恒负合力且请求位移超出 `K_i/|F_net|` 时，以实际停止位移计功。`F_net=0` 时动能不变。模型不声称覆盖反向运动或一般变力；自动化不是学科审核。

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

公式复核结论：源码核查确认 `|F|=IℓB sinθ` 与 `F⃗=Iℓ⃗×B⃗` 的大小、方向和单位语义一致；`α` 为平面内 `B` 相对 `+x` 的几何角，正向/反向电流分别使用 `θ=α` 与 `θ=180°−α`。`I=0` 或 `B=0` 时方向和夹角未定义；平行、反平行时力为零且不绘制方向。自动化验收不替代人工学科审核、中国教材映射、真机触控或真实读屏验收。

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

公式复核结论：在所声明的 A 点参考下，默认值复算为 `V=−500×0.040=−20 V`、`ΔU=(2 μC)(−20 V)=−40 μJ`、`W=+40 μJ`、`Fᵧ=(2 μC)(500 N/C)=+1 mN`；符号与单位一致。专题仍为草稿，自动化验收不替代人工学科审核、教材映射、真机触控或真实读屏验收。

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

## 已发布 Production 草稿公式复核：正四棱锥的体积、侧面积与总表面积（2026-12-06）

对应专题 ID：`senior-square-pyramid-volume-surface-area`。

定义域限定为正方形底面的正四棱锥，底面边长 `a>0`、底面垂直高 `h>0`；不扩展到斜四棱锥、一般四棱锥或棱台。底面中心到边中点的距离为 `a/2`，故侧面斜高为 `ℓ=√(h²+(a/2)²)`。四个全等三角形侧面的侧面积为 `S侧=4·(aℓ/2)=2aℓ`，底面积为 `a²`，总表面积为 `S全=a²+2aℓ`；体积为 `V=(1/3)a²h`。

默认复核 `a=6 cm、h=4 cm`：`ℓ=√(4²+3²)=5 cm`，`V=6²×4/3=48 cm³`，`S侧=2×6×5=60 cm²`，`S全=36+60=96 cm²`。控件 `a=1…10 cm、h=1…10 cm` 仅为演示范围。二维斜投影不是真实三维测量；进度 `p` 从顶点沿四条侧棱按线性比例截取相似小棱锥，因此当前体积为 `V(p)=p³V`，不是 `pV`。

来源核对：[MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html)、[Mathwords · Square Pyramid](https://www.mathwords.com/s/square_pyramid.htm)、[OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)。来源仅作公式与定义参考，不作为中国教材年级映射证据。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、教材映射、真机触控和读屏验收未完成。

独立审查记录：已修复隐藏棱错误、斜高实线/虚线问题和数值范围问题，并完成单测回归。全量 Vitest **253 个文件、1470 项通过**；严格 TypeScript 检查通过。初次 `pnpm` 被 esbuild ignored-builds 策略阻止；初测单测 **43/46 通过、3 失败**，修复后通过。浏览器初版 **2/5 通过、3 失败**，原因是首页选择器不存在、面积误期望 `300` 而实际为 `323.61`、以及 `p³` 位置断言错误，均已修正。源码推送、Production 部署和线上核验结果见下。当前运行时主题 **133**、高中数学 **49**；结构化索引 **126/133**。


最终本地验证：修正后 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本地预览首页与 `dist/index.html` 的 SHA-256 一致且逐字节相同。专项 Chromium **5/5 通过、0 失败**，无重试；独立全量 Chromium **569/569 通过、0 失败**，3 worker、无重试。首次整合测试脚本在专项通过后退出码处理错误而终止，全量回归随后单独运行，未将该脚本错误记为通过。320/390px 是桌面视口模拟，不等于真机触控或读屏验收。构建保留 Zod 注释及大于 500 kB 分块警告。

正四棱锥源码构建提交 `69cabb12cc20793e00d8e7709d4a819f852d827f` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **207/207** 个文件至 **Production**；部署详情为 `success`，部署 ID `65e2472e-3c9f-4e40-980f-9148698a69b8`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://65e2472e.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `3b74443b16961fd12e3cf6c2b720b74cbff6c8dda4ea87fbb7a1c62dfd7f7f12` |
| `assets/index-BGBnikNH.js` | `c896c0f21a97b46b5f02b6d7e4ea7b2b9acc6dceb0fbe3d6d94f9995382b17f3` |
| `assets/SquarePyramidVolumeSurfaceAreaAnimation-BlkZiCgk.js` | `b4cde397d40db3a8e10c5dc081b7dfb8eaf0897905d38ab28751ffaa07b2cde0` |

## 已发布 Production 草稿公式复核：实心球体积与半径三次方关系

对应专题 ID：`senior-sphere-volume`。

定义域限定为半径 `r>0` 的实心球。球面只是边界，体积包含内部，单位为立方长度，不与球面面积混同。公式严格限定为

`V=4πr³/3=πd³/6`，其中 `d=2r`；不扩展半球、球冠、球壳、椭球、密度、非欧空间或表面积。默认复核 `r=3 cm`：`V=4π×3³/3=36π cm³≈113.10 cm³`（约 `113.0973 cm³`）。同心相似球将所有长度按半径比 `p` 缩放，因此体积比是 `p³`，当前体积 `V(p)=V·p³`；这不是按高度线性填充。图形仅为二维 SVG 示意，不声称真实三维测量、折叠或切割。

来源核对：[NASA Glenn Research Center · Volume](https://www.grc.nasa.gov/www/k-12/airplane/volume.html) 与 [MathWorld · Sphere](https://mathworld.wolfram.com/Sphere.html)。教育部通知仅作高中课程背景，不作为中国教材、年级或模块映射证据。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材映射、真机触控和读屏验收未完成。

复核记录：全量 Vitest **241 文件/1405 项通过**；严格 TypeScript 检查通过；`VITE_BASE_PATH=/` Production 构建通过，保留 Zod 注释与 >500KB chunk 警告。专项 Chromium 初轮 **2/4**，失败源于测试错误断言 `36π` 在读数显示区与零进度球仍可见；修正断言后 **4/4**。本地根路径 Production 预览全量 Chromium **550/550 通过**；线上部署与资源校验结果见下。


源码构建对应本地提交 `a06084da468ceb1966be9ec8fd9ce9235fc5617d`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **203** 个文件；部署 ID `a1cf525a-ee22-47dd-b01c-ec501b32d480`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a1cf525a.mathphysics-3d.pages.dev](https://a1cf525a.mathphysics-3d.pages.dev)；项目总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。
正式域名线上专题 Chromium **4/4 通过、0 失败**；部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `53bd74ab1c8ca5cf94783a6501dab182e0866d7eb2cb2cd5880f4164389fc744` |
| `assets/index-DJRD_swX.js` | `b15e85923e91ce4a4221f4605d4e3a66d813c34f8cf654a29c7824a7fd86a742` |
| `assets/SphereVolumeAnimation-TdGAjobB.js` | `c483f5ea41fb68d354195ea07490065bfe032a99578f957c8cc9de379b4f6a06` |

## 已发布 Production 草稿公式复核：直圆锥侧面积与表面积

对应专题 ID：`senior-right-cone-surface-area`。

定义域限定为封闭直圆锥 `r>0、h>0`。轴截面为直角三角形，故母线 `l=√(r²+h²)`；侧面沿母线展开为半径 `l` 的扇形。由扇形外弧等于圆锥底圆周，`弧长=2πr`，圆心角 `θ=2πr/l` 弧度（角度制为 `360r/l` 度）。面积关系为 `S侧=πrl`、`S底=πr²`、`S全=S侧+S底=πrl+πr²`。

默认复核 `r=3 cm、h=4 cm`：`l=√(3²+4²)=5 cm`，所以 `S侧=15π cm²`、`S底=9π cm²`、`S全=24π cm²`，扇形圆心角 `2π×3/5=6π/5 rad=216°`。专题不扩展斜圆锥、圆台、材料厚度、内外壁或开放容器。参考 [OpenStax Calculus Volume 1 §6.4](https://openstax.org/books/calculus-volume-1/pages/6-4-arc-length-of-a-curve-and-surface-area) 与 [Mathwords Right Circular Cone](https://www.mathwords.com/r/right_circular_cone.htm)；教育部通知仅作课程背景，不作为中国教材年级映射证据。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材年级映射、真机触控和读屏验收未完成。

复核记录：严格 TypeScript、`VITE_BASE_PATH=/` Production 构建通过；全量 Vitest **238 文件/1399/1399**；专项 Chromium 初轮 **3/4**（SVG 底圆与标签边界重叠 0.08 单位），修正标签 y=425→432 后 **4/4**；全量根路径 Production 预览 **546/546**。registry **128 个唯一 ID、44 条高中数学**；结构化覆盖 **121/128**，仍缺 7 个历史 ID。保留 Zod 注释警告与 >500KB chunks 警告。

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

水平右开口式推导：对 `T=(pt²,2pt)`，当 `t≠0` 时由 `y²=4px` 隐式求导得切线斜率 `1/t`，法线斜率为 `−t`。过 T 的法线为 `y−2pt=−t(x−pt²)`，整理得 `y+tx−pt(t²+2)=0`。竖直上开口式对 `T=(2pt,pt²)` 有切线斜率 `t`，法线斜率 `−1/t`，过 T 得 `x−2pt=−t(y−pt²)`，即 `x+ty−pt(t²+2)=0`。斜率推导仅用于 `t≠0`；顶点 `t=0` 不除以零，代入一般式分别得到 `y=0`、`x=0`。等价地，水平/竖直切线方向向量分别为 `(t,1)`、`(1,t)`，法线方向可取 `(1,−t)`、`(−t,1)`，点积为零，并包含 `t=0`。

算例复核：`p=3,t=2` 时 `−pt(t²+2)=−36`；`p=5,t=−1` 时该常数为 `+15`。练习 `p=2,t=−2` 时 `−pt(t²+2)=−2·(−2)·6=+24`。模型直接用一般直线系数，不使用 `1/t`；并对非有限输入及乘积溢出抛出明确范围错误。

验证结果：模型、专题数据、动画组件专项共 3 个 Vitest 文件/22 项；全量 Vitest **220 文件、1294/1294**；严格 TypeScript 检查通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；本专题 Chromium **5/5**；完整根路径 Production 预览 E2E **524/524**。此前全量 Vitest 首轮有 5 项旧主题计数、课程目录与练习答案断言失败，更新目录及相关断言后复测通过。构建仍有 Zod 注释位置提示和超过 500 kB 分块警告。真机触控、读屏及人工学科审核未完成。

当前注册表为 **122 个唯一主题 ID**，高中数学 **38 条**；内容覆盖结构化索引加入本专题后为 **115/122**，仍有 7 个既有 ID 未列入。

Cloudflare Pages `mathphysics-3d` **Production / main** 直接上传成功，部署详情 `success`、上传 **196/196** 文件；部署 ID `0e840c5c-2486-4279-9c4e-29d4b7eadd39`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/)，部署别名 [0e840c5c.mathphysics-3d.pages.dev](https://0e840c5c.mathphysics-3d.pages.dev/)。本地构建源码提交 `e02e86707d0c3c1381c6571b74af51fde91dcb80`；直接上传的部署元数据未显示源码提交，不将其冒称为 Cloudflare Source commit。

正式域名和部署别名线上专题 Chromium E2E 分别为 **5/5 通过、0 失败**。两端下列每项资源 HTTP **200**，各自 SHA-256 与本地构建逐字节匹配：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `88186fc302c5f9a341562a02967e0cb4ed31c5d2a0f586758bf37daf10c41bfe` |
| `assets/index-D0VKs1mQ.js` | `faa4c52c60750abf815a9a4e7899bf625ef65c153f2a30ea2e6f1e42e32cead6` |
| `assets/ParabolaNormalAnimation-zJQBtYkl.js` | `60ba3f3366fa0b70f18271e4590b687707fb9dbe31a2dca8f1d20d84e0166a74` |

## 已发布 Production 草稿公式复核：标准抛物线切线方程与切点参数

新增 `senior-parabola-tangent-equation`，范围仅限顶点在原点、坐标轴平行且 `p>0` 的标准抛物线：水平右开口 `y²=4px` 的切点为 `P=(pt²,2pt)`、切线为 `x−ty+pt²=0`；竖直上开口 `x²=4py` 的切点为 `P=(2pt,pt²)`、切线为 `y−tx+pt²=0`，其中 `t∈R`。代入分别得到 `(y−2pt)²=0` 和 `(x−2pt)²=0`；`t=0` 时分别为 `x=0` 和 `y=0`。不扩展平移、旋转、左/下开口、其他圆锥或一般焦点弦。

标准式与切线定义参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)；参数化、切线方程与二重根验证由项目推导。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，不声称完成学科人工审核或中国教材映射。

专属懒加载 SVG 支持方向及 `p=1…5` 交互；进度映射 `t=−1.5…1.5`，仅为演示范围，不限制公式的 `t∈R`。模型包含 20 项测试、组件 4 项测试；方向切换、切点/切线、顶点、控件、练习和窄屏键盘访问均有覆盖。严格 TypeScript、根路径 Production 构建、全量 Vitest **217 文件/1272 项（1272/1272）**、专题本地 Chromium **7/7**、最终构建完整 Production 预览 Chromium E2E **519/519** 均通过。既有 Zod 注释提示和 >500 kB 分块警告仍在；真机触控、读屏与人工学科审核未完成。

注册表 **121 个唯一主题 ID**、高中数学 **37 条**。内容覆盖索引核对为 **114/121**，尚缺 7 个历史 ID；此前若干历史条目仅有段落而未实际列入结构化表，本次一并补入并按实际表项统计。

源码构建提交 `1a8bff7f48601ab8e6b946a4ff0b8455e1786c68` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare 控制台选择 **Production**，直接上传根路径构建 195/195 文件；项目概览显示 **Production**、分支 `main`，部署 ID `29249fc2-d0a3-4ceb-8b02-a9703d1775d2`，详情状态 `success`。直接上传的部署元数据未显示源码提交，构建提交单独记录，不冒称部署元数据。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)；部署别名：[链接](https://29249fc2.mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)。线上 Chromium 专项：正式域名 **7/7、0 失败**，部署别名 **7/7、0 失败**。两端以下三项 GET 分别均为 **HTTP 200**，每项 SHA-256 均与本地构建匹配：`index.html` `86eb1e835ab2909fcdb341948ab2d2dd6abda7d9c56a8e1865ce5d4bc7f24b75`；`assets/index-CrurM-06.js` `95d7aeb2e0cb5d1a0d764e436ca9cb6b4418001fb3c9dd93292b8505663c23f5`；`assets/ParabolaTangentAnimation-B2feXm1L.js` `5f56c63fafad01b42f716a4fe4884b5c0fd82e86b3a9875d20d1eb5b177b5213`。

## 最新 Production 草稿公式复核：原点顶点标准抛物线通径长度

对应专题 ID：`senior-parabola-latus-rectum`。

范围限定原点为顶点、坐标轴平行、正向开口且 `p>0`。对水平右开口 `y²=4px`，焦点为 `F=(p,0)`，准线 `x=−p`。通径经过焦点且平行准线，因此通径直线为 `x=p`。代入方程：

`y²=4p·p=4p²`，因 `p>0`，`y=±2p`，端点为 `(p,−2p)` 与 `(p,2p)`，所以 `L=|2p−(−2p)|=4p`。

对竖直上开口 `x²=4py`，焦点为 `F=(0,p)`，准线 `y=−p`，通径直线为 `y=p`。代入得 `x²=4p²`，端点 `(−2p,p)`、`(2p,p)`，故 `L=|2p−(−2p)|=4p`。两者只是在坐标交换下的同一推导；正参数条件使 `√(4p²)=2p`。滑块 `p=1…5` 是动画展示范围，不限制公式对任意正 `p` 的成立。

[OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola) 用于核对焦点、准线、标准位置和通径定义；端点坐标与 `4p` 长度为本专题按方程代入所得，不将其标为来源原文公式。本专题不扩展平移/旋转、左/下开口、其他圆锥曲线或一般焦点弦；保持 `reviewStatus: 'draft'`、`lastReviewed: null`，不声称人工学科审核或中国教材映射。

复核记录：严格 TypeScript、全量 Vitest **215 个文件/1247 项（1247/1247）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 Chromium E2E **512/512**、根路径 Production 构建均通过。注册表 **120 个唯一 ID**、覆盖归档 **113/120**；既有 Zod 注释提示与 >500 kB 分块警告仍在。

源码提交 `ef558f0dba9401b35a258ed4f148f4ee85cfd20b` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 已核对一致。Cloudflare 控制台选中 **Production** 直接上传根路径构建，194/194 文件上传成功；项目概览显示环境 **Production**、分支 `main`、部署 ID `b9ce8b0e-8197-42f8-9cea-33d2966552a3`。直接上传的部署元数据未显示源码提交，因此源码构建提交单独记录为 `ef558f0`，不将其冒充 Cloudflare 所列提交。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)；部署别名：[链接](https://b9ce8b0e.mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)。正式域名与部署别名线上 Chromium 专项分别 **6/6、0 失败**。两端 HTML、入口 JS、专题动画 JS 六次 GET 均 **HTTP 200**，SHA-256 与本地 Production 构建逐项匹配：`index.html` `3cf5feec6182f16ea0e5ef839b52e139c2d0206a214a09839fbe6511ef6543f3`；`assets/index-BteJIf36.js` `d363b7a52cc935d25d313de946544918356ab967d6d8bf91a6c10f9b16abe6f4`；`assets/ParabolaLatusRectumAnimation-obpPgYs1.js` `2722dde8accf899e59d058644f42ebb7287d8ecb9ef505a67b5acf3b1d3cb40b`。

## 最新 Production 草稿公式复核：椭圆焦点—准线距离比与离心率

对应专题 ID：`senior-ellipse-focus-directrix-eccentricity`。

仅讨论原点中心、坐标轴平行的非圆标准椭圆：`a>b>0`、`c²=a²−b²`、`e=c/a∈(0,1)`。水平长轴形式 `x²/a²+y²/b²=1` 的焦点为 `F=(±c,0)`，对应准线 `x=±a²/c=±a/e`；竖直形式交换坐标，焦点 `(0,±c)` 对应准线 `y=±a/e`。焦点必须与同侧准线成对，`D` 是点 `P` 到该准线的垂足。

取右焦点 `F=(c,0)`、右准线 `x=a/e`。由椭圆方程可得 `y²=(b²/a²)(a²−x²)`，于是

`PF²=(x−c)²+y²=(c²/a²)x²−2cx+a²=(ex−a)²`。

椭圆上 `−a≤x≤a` 且 `0<e<1`，所以 `a−ex>0`，从而 `PF=a−ex=e(a/e−x)=e·PD`，即 `PF/PD=e`。左焦点由关于 y 轴的对称得到；竖直情形交换 x、y。圆被明确排除，因为 `e=0` 时 `a/e` 不是有限准线；平移/旋转、极坐标、其他圆锥曲线和轨道力学均不在范围内。

定义和标准准线关系参考 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)；一般焦点—准线比定义与椭圆 `0≤e<1` 分类参考 [OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)。来源支持一般定义/标准关系；坐标证明与数值例题由项目推导。本批主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；不宣称完成人工学科审核或中国教材映射。

复核记录：验证：严格 TypeScript、全量 Vitest **213 个文件/1235 项（1235/1235）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **506/506**、根路径 Production 构建均通过；既有 Zod 注释提示和 >500 kB 分块警告仍在。项目注册表 **119 个唯一主题 ID**，高中数学 **35 条**；结构化内容覆盖 **112/119**，仍有 7 个既有 ID 未列入索引。

源码提交 `ff5c103e4a278e056b46517800847faaecc39f36` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 部署为 **Production**、分支 `main`、Source `ff5c103`，部署 ID `2655719f-dd33-426d-ab2b-c67ec60f1d9f`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)；部署别名：[2655719f.mathphysics-3d.pages.dev](https://2655719f.mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)。正式域名与别名线上 Chromium 专项各 **6/6、0 失败**。两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：HTML `d62d3bcd925012f5a226d941fc17882bb3ae6968ebb6a93abdd88c4ae6cf2ea8`；入口 JS `ab688fad34cc3fc5c7938f0507a60f7727af57f3366dbd7857cba089209dffd1`；专题动画 JS `247e412688e97af70e2bb7774a7d3a5c8c304607939c05a06256c7384512ddc8`。
## 前一 Production 草稿公式复核：双曲线焦点—准线距离比与离心率

对应专题 ID：`senior-hyperbola-focus-directrix-eccentricity`。

本专题仅讨论中心在原点、坐标轴平行的水平或竖直标准双曲线，`a>0、b>0`，焦距参数 `c=√(a²+b²)`，离心率 `e=c/a>1`。水平双曲线的准线为 `x=±a²/c=±a/e`；竖直双曲线把坐标互换，准线为 `y=±a²/c=±a/e`。每个分支必须配对本支同侧焦点和准线。

以水平右支为例，`P=(x,y)` 满足 `x²/a²−y²/b²=1`、`x≥a`，对应 `F=(c,0)` 与 `x=a/e`，故 `PD=x−a/e`。由 `y²=(b²/a²)(x²−a²)` 和 `c²=a²+b²`：

`PF²=(x−c)²+y²=(c²/a²)x²−2cx+a²=(ex−a)²`。

因为 `x≥a` 且 `e>1`，`PF=ex−a=e(x−a/e)=e·PD`，于是 `PF/PD=e`。左支由关于 y 轴的对称得到；竖直双曲线交换 x、y 即得同一关系。注意 `D` 是 P 到对应准线的垂足，不能任意替换成另一支焦点或准线。

概念与标准关系核对来源：[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)（焦点—准线距离比、`e=c/a`、双曲线准线位置）、[OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)（一般定义）与 [OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)（原点中心标准式与焦点关系）。坐标证明为项目推导；不声称中国教材映射或人工学科审核，`reviewStatus: 'draft'`、`lastReviewed: null`。不扩展极坐标、平移/旋转双曲线、一般二次曲线或轨道力学。

复核记录：严格 TypeScript、全量 Vitest 211 个文件/1227 项（1227/1227）、本地专题 E2E 6/6、完整根路径 Production 预览 Chromium E2E 500/500、根路径 Production 构建均通过。注册表 118 个唯一 ID、覆盖索引 111/118；保留既有 Zod 注释提示及 >500 kB 分块警告。

源码提交 `ffe61bda8f2f0ad6a2fd2101fe026f9464313bc9` 已推送授权公开 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `ffe61bd`、部署 ID `3c1b4f39-baad-4bef-b784-6eb9a460adcd`；正式域名与部署别名线上 Chromium 专项各 6/6、0 失败。两端 HTML、入口 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 匹配本地根路径 Production 构建：HTML `e0868a5e4eabd33b8a7e8ef0f762e5319209d619bb158442abb43c5a38f00d69`；入口 JS `9e5c91536993df9a25c2740a1867cdadbc5c3170ff6c78f166f8b4a0495eb15f`；专题动画 JS `42f33640417a30c32276388b7dd2a8d23f1a320244e23079ad138504ce90a482`。

## 最新已发布 Production 草稿公式复核：原点中心标准双曲线离心率与半轴比

对应专题 ID：`senior-hyperbola-eccentricity`。

只讨论中心在原点、实轴与共轭轴分别平行于坐标轴的两种标准双曲线：水平 `x²/a²−y²/b²=1` 或竖直 `y²/a²−x²/b²=1`，其中半实轴 `a>0`、半共轭轴 `b>0`。两种方向均有焦点到中心距离 `c` 满足 `c²=a²+b²`，离心率按定义为 `e=c/a`。令 `r=b/a>0`，则 `e²=c²/a²=1+r²`，取正平方根得

`e=√(1+(b/a)²)>1`，且 `b/a=√(e²−1)`。

反算式的输入域是 `e>1`；`b/a` 可任意增大，没有有限上界。`r→0+` 时 `e→1+`，但任何非退化 `b>0` 都使 `e>1`。同比例缩放 `a、b、c` 不改变 `e`；切换水平/竖直实轴只交换方程变量，不改变焦距关系。动画滑块所覆盖的有限示例值不限制公式域。

标准双曲线范围、焦点与 `c²=a²+b²` 参考 [OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)；离心率定义 `e=c/a` 和双曲线 `e>1` 参考 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)。两来源用于定义和标准关系核对；`e=√(1+(b/a)²)` 与反算式由项目联立推导，不称为来源逐字原式。主题保持 `draft`、`lastReviewed=null`；不声称中国教材映射或人工学科审核。本专题不涉及平移/旋转双曲线、准线、一般二次曲线配方或轨道力学。

复核记录：严格 TypeScript、全量 Vitest 208 个文件/1215 项（1215/1215）、本地专题 Chromium E2E 6/6、完整根路径 Production 预览 Chromium E2E 494/494 与根路径 Production 构建均通过。保留既有 Zod 注释提示与 >500 kB 分块警告；注册表 117 个唯一 ID，覆盖归档 110/117，仍有 7 个既有 ID 未列入。

源码提交 `9ecd87fe94632a2c9d15b7c91a2b78ee8035aab0` 已推送授权公开 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `9ecd87f`、部署 ID `fa81c38e-39a9-481f-9f3b-fabf25c2a1b3`；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)，部署别名 [链接](https://fa81c38e.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)。正式域名与别名线上 Chromium 专项各 6/6、0 失败。两端 HTML、入口 JS、双曲线动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建一致：HTML `eca36f3a42690a21c4d10811f58ffe97d5267242295cd1ec4595d244c0755a2d`；入口 JS `e63fc404d85156c8444975d943c726d5634844faa094640a57f1f97b34ce515c`；动画 JS `2d8a49c5ab5937f6dc1bc067a796d7708288fb50da072160b89365b24560c485`。

## 最新已发布 Production 草稿公式复核：三次独立公平抛硬币正面次数的累积分布函数

对应专题 ID：`senior-three-fair-coin-heads-cumulative`。

固定三次相互独立、正面概率均为 `1/2` 的抛掷。八个等可能有序结果按正面次数 `X` 分组：`X=0` 有 `TTT` 1 项，`X=1` 有 `HTT、THT、TTH` 3 项，`X=2` 有 `HHT、HTH、THH` 3 项，`X=3` 有 `HHH` 1 项。因此 `P(X=0,1,2,3)=1/8、3/8、3/8、1/8`，总和为 1。

累积分布函数定义为 `F_X(x)=P(X≤x)`。由于 `X` 仅取整数 `0、1、2、3`，任意实数阈值的分段结果是：

- `x<0`：没有可能值满足 `X≤x`，故 `F_X(x)=0`；
- `0≤x<1`：只有 `X=0`，故 `F_X(x)=1/8`；
- `1≤x<2`：包含 `X=0,1`，故 `F_X(x)=1/8+3/8=4/8=1/2`；
- `2≤x<3`：包含 `X=0,1,2`，故 `F_X(x)=1/8+3/8+3/8=7/8`；
- `x≥3`：包含全部支持集，故 `F_X(x)=1`。

整数端点的值分别为 `F_X(0)=1/8`、`F_X(1)=1/2`、`F_X(2)=7/8`、`F_X(3)=1`。每个跳跃右端点包含新增概率质量，所以 CDF 右连续、单调不减，始终位于 `[0,1]`，并在两端趋于 0 与 1。练习明确区分 `P(X≤a)` 与 `P(X<a)`。本专题限定固定 `n=3、p=1/2`，不做任意参数计算器。

CDF 定义及端点语义参考 [Penn State STAT 414 Lesson 7 §7.3](https://online.stat.psu.edu/stat414/Lesson07.html)；一般 CDF 定义交叉参考 [OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)；离散 PMF 条件参考 [OpenStax §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。来源只支持一般定义和 PMF 约束，固定硬币样本空间与所有分段数值均为项目从 PMF 独立推导；不声称来源原例、中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

复核记录：严格 TypeScript、目标 Vitest 5 文件/65 项（65/65）、全量 Vitest 205 文件/1206 项（1206/1206）、本地 CDF Chromium E2E 5/5、完整根路径 Production 预览 Chromium E2E 488/488 与根路径 Production 构建全部通过。项目注册表 116 个唯一 ID、高中数学 32 条；覆盖归档 109/116，7 个既有 ID 仍未列入。保留既有 Zod 注释警告与 >500 kB 分块警告。

源码提交 `d4bc255c873655054223f3d66a3d49ac560ffc2d` 已推送公开 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `d4bc255`、部署 ID `0cf00f32-56a8-4b2d-a7c5-0069c8f8eb1f`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative) 与[部署别名](https://0cf00f32.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、CDF 动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建一致：HTML `184ec2e6b146aa96d2f61cfd6b04028f9e38192d5cc26b3337ab3a0a272a1004`；主 JS `0049b9603593ea3c432cc3700463a571584ff3c213f7a19321e9040286541906`；动画 JS `06495dfdf96621d9bf9776f8f7e30e6cfb1de8e59d7495816790c092bbb170e3`。

## 最新已发布 Production 草稿公式复核：高中数学三次独立公平抛硬币正面次数的理论方差与标准差

对应专题 ID：`senior-three-fair-coin-heads-variance`。

模型固定为三次相互独立、每次正面概率 `p=1/2` 的公平抛掷。八个有序结果各有概率 `1/8`；按正面次数分组，`X=0、1、2、3` 的有序结果数为 `1、3、3、1`，故 `P(X=x)=1/8、3/8、3/8、1/8`，概率和为 1。沿用理论均值：

`E(X)=0×1/8+1×3/8+2×3/8+3×1/8=12/8=3/2`。

离散随机变量方差按平方离差乘对应概率求和：

`Var(X)=Σₓ(x−E(X))²P(X=x)`。

逐项贡献为：

- `x=0`：`(0−3/2)²×1/8=9/32`；
- `x=1`：`(1−3/2)²×3/8=3/32`；
- `x=2`：`(2−3/2)²×3/8=3/32`；
- `x=3`：`(3−3/2)²×1/8=9/32`。

因此 `Var(X)=9/32+3/32+3/32+9/32=24/32=3/4=0.75`（正面次数²）。标准差为方差的非负平方根：`σ=√(3/4)=√3/2≈0.8660`（正面次数）。固定二项模型也给出 `np(1−p)=3×1/2×1/2=3/4`，与逐项计算一致；本专题仍只分析固定 `n=3、p=1/2`。不使用样本方差的 `n−1` 分母。`E(X)=1.5` 与 `σ≈0.8660` 是理论量，不是单次正面数；单次 `X` 只能为整数 0、1、2、3。

离散方差/标准差定义参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；二项分布独立试验条件与 `σ²=np(1−p)` 参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。来源用于一般概念核对，固定概率和贡献由项目推导；不声称中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

复核记录：严格 TypeScript 通过；目标 Vitest 62/62；全量 Vitest 203 文件/1196 项（1196/1196、0 失败）；专题 Production 预览 Chromium E2E 最终 5/5，完整预览 E2E 483/483；根路径 Production 构建通过。专题 E2E 首轮 4/5，唯一失败为条件断言匹配了摘要而非条件卡片；修正 locator 后复测 5/5。注册表 115 个唯一主题 ID、高中数学 31 条；内容覆盖 108/115，仍有 7 个既有 ID 未列入。保留既有 Zod 注释提示与 >500 kB 分块警告。

源码提交 `5c8d75701d5935f3d4e336c255d68b74c6049d91` 已推送授权公开 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `5c8d757`、部署 ID `5990c19a-2588-4b06-9f5b-b4b78e40056d`；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)，部署别名 [链接](https://5990c19a.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)。两端线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建一致：HTML `be376dfb489800a56ed180e27dd8892bddb6b40894939e66e8e9f58f4c54c8cb`；入口 JS `96a7b35d0305dd31fbd5670ab4aad2af09bc98d1563ec71b863d99c5bb2baaa0`；动画 JS `1dce50090cd4ff47d013df7bcb1111e01a816eaac886ff3dc39467d30a87a6ab`。

## 最新已发布 Production 草稿公式复核：三次独立公平抛硬币正面次数的理论期望值

对应专题 ID：`senior-three-fair-coin-heads-expected-value`。

模型固定为三次相互独立且每次正面概率 `p=1/2` 的抛掷。沿用二项分布专题的随机变量 `X`：正面次数 `x=0、1、2、3` 的概率分别为 `1/8、3/8、3/8、1/8`，概率和为 1。按离散随机变量期望定义逐项加权：

`E(X)=Σₓ xP(X=x)=0×1/8+1×3/8+2×3/8+3×1/8=0+3/8+6/8+3/8=12/8=3/2=1.5`。

独立交叉核验：固定次数二项模型的均值 `μ=np`，这里 `n=3、p=1/2`，因此 `μ=3×1/2=3/2`，与概率表加权求和一致。`1.5` 是重复相同模型时的理论平均，不是单次可能的正面数（单次 `X` 只能取整数 `0、1、2、3`）；有限次数的实测平均不保证恰为期望值。本专题只覆盖固定 `n=3、p=1/2`，不推广任意参数，也不扩展方差或标准差。

离散期望定义与长期平均解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，固定独立二项模型和 `μ=np` 参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。来源用于一般公式核对；本专题固定概率表和加权计算为项目推导，不声称来源原例、中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

复核记录：严格 TypeScript、目标 Vitest 59/59、全量 Vitest 201 文件/1188 项（1188/1188、0 失败）、本专题 Chromium E2E 4/4、完整 Production 预览 E2E 478/478（0 失败）及根路径 Production 构建均通过。首轮完整 E2E 为 406 通过、72 失败，均由历史首页计数断言过期造成；更新后复测 478/478。注册表 114 个唯一 ID、高中数学 30 条；内容覆盖 107/114，仍有 7 个既有 ID 未列入。保留既有 Zod 注释提示及 >500kB 分块警告。

源码提交 `c12fd1ad6c7fbffe41f0ddde2b0336d0e3fdefab` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `c12fd1a`，部署 ID `e8a2c335-ef6c-4629-a4bc-3dbfcd15dc81`；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)，部署别名 [链接](https://e8a2c335.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)。两端线上 Chromium 专项各 4/4、0 失败。两端 HTML、主 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建匹配：HTML `366504877eb61138850eb7349ee214a77a195e0a06df65680a9781a5b4386992`；主 JS `99dc97db9fba7624d39dafe961ecc04cbeaa6b753dc27aeaabbfa7e902109c4d`；动画 JS `397c5fe9b63d4a2da241d6234ba5c8f3e037eea83e33fa9706653dfe85f887a3`。

## 最新草稿公式复核：高中数学两次独立公平抛硬币正面次数的方差与标准差

对应专题 ID：`senior-two-fair-coin-heads-variance`。

模型固定为两次相互独立的公平硬币抛掷，`n=2、p=1/2`。保留顺序的样本空间是 `Ω={HH,HT,TH,TT}`，每个有序结果概率为 `1/4`。令 `X` 为正面数，则 `X=0` 对应 `TT`，`X=1` 对应 `HT、TH`，`X=2` 对应 `HH`，故概率依次为 `1/4、1/2、1/4`，总和为 1。

`E(X)=0×1/4+1×1/2+2×1/4=1`。

按离散随机变量方差定义：

`Var(X)=Σₓ(x−E(X))²P(X=x)`。

逐项贡献为：

- `x=0`：`(0−1)²×1/4=1/4`；
- `x=1`：`(1−1)²×1/2=0`；
- `x=2`：`(2−1)²×1/4=1/4`。

因此 `Var(X)=1/4+0+1/4=1/2`（正面次数²），标准差 `σ=√Var(X)=√(1/2)=√2/2≈0.7071`（正面次数）。交叉核验 `E(X²)=0²×1/4+1²×1/2+2²×1/4=3/2`，所以 `E(X²)−[E(X)]²=3/2−1=1/2`。标准差是整体理论分布的离散程度，不是单次可能结果；单次正面数只能为 0、1 或 2。本专题不推广任意试验次数 `n` 或成功概率 `p`。

一般离散方差与标准差公式参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；独立 Bernoulli 试验及二项模型的 `μ=np、σ²=npq` 参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。来源用于一般概念核对；固定四结果与数值由项目逐项推导，不声称教材原例、中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

复核记录：严格 TypeScript、核心专项 Vitest 51/51、专题 Chromium 5/5、全量 Vitest 199 文件/1182 项（1182/1182、0 失败）、完整 Chromium E2E 474/474（0 失败）、根路径 Production 构建通过。旧首页目录断言曾使用 112/28，现已改为 113/29；构建保留既有 Zod 注释提示及 >500kB 分块警告。注册表 113 个唯一 ID、高中数学 29 条；覆盖表 106/113，仍有 7 个旧 ID 未列入。

源码提交 `865ef757ee5d38973f9ebb4978337b4bcdf2b8bc` 已推送公开 `main`，远端 HEAD 一致。Cloudflare Pages Production 部署 ID `e5d495c2-210d-4fe7-a82b-258c34eda9db`、分支 `main`、Source `865ef75`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance) 与[部署别名](https://e5d495c2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 匹配本地 Production 构建：HTML `5817fdb174c92c111afbfaad67eb44ba4f9616a64797655230c2dc82c0d43b31`；主 JS `7332eddfbfd619ba19d77b54172ce63e9719d14e6cbd5130afc9584f94a9004e`；动画 JS `1271d39a8e3802d913bcd19b9ff9d8c3cf1ee46fcc448df12c163d96e4d4d010`。

## 前一批草稿公式复核：3 红 2 蓝无放回抽 2 球的红球数方差与标准差

对应主题 ID：`senior-hypergeometric-urn-red-count-variance`。

模型固定为 3 个可区分红球、2 个可区分蓝球，均匀无放回抽取 2 球。沿用红球数 `X` 的精确分布：`P(X=0)=1/10`、`P(X=1)=6/10`、`P(X=2)=3/10`，且 `E(X)=6/5`。离散随机变量的方差为偏差平方的期望：

`Var(X)=Σₓ(x−E(X))²P(X=x)`。

逐项贡献为：

- `x=0`：`(0−6/5)²×1/10=36/250`；
- `x=1`：`(1−6/5)²×6/10=6/250`；
- `x=2`：`(2−6/5)²×3/10=48/250`。

故 `Var(X)=(36+6+48)/250=90/250=9/25=0.36`（红球数²），标准差 `σ=√Var(X)=3/5=0.6`（红球数）。交叉核验 `E(X²)=0²×1/10+1²×6/10+2²×3/10=9/5`，因此 `E(X²)−[E(X)]²=9/5−36/25=9/25`。方差是理论分布量，不是有限样本估计；单次 `X` 仍只能取 `0、1、2`。本主题严格限于此袋球组成和抽取量，不实现通用超几何参数计算器。

偏差平方加权定义与标准差开方关系参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；无放回抽样语义参考 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)。来源用于一般定义核对；本专题所有固定分布数值由项目逐项计算，不声称教材原例、中国教材映射或人工学科审核已完成。主题保持 `draft`、`lastReviewed=null`。

复核记录：严格 TypeScript、目标测试 5 文件/60 项、全量 Vitest 197 文件/1174 项、根路径 Production 构建、完整预览 E2E 469/469、本地专题 E2E 4/4 通过。注册表 112 个唯一 ID、高中数学 28 条，覆盖表 105/112，仍缺 7 个既有 ID。源码提交 `9cf4a9b16b5f5e01789a5d8fcd5851fb022e5b11` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3fbea49c-5db7-49a9-a43b-56f24c96d27d`，Source `9cf4a9b`。正式域名和部署别名线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，哈希与本地 Production 构建匹配：HTML `5d2a69acc00bc13374bcba73d93b8ec1aa11d0a63a7b6da3861dff947ff23fde`；主 JS `79deb3f0ed1a20d357e19209890dc312edb8c88912b6739e66a861a4cada725a`；动画 JS `8e41659994f2d54ac427a4d474f74f5d41348ca28384732a66fb72ab850c4e86`。构建保留既有 Zod 注释提示与 >500kB 分块警告。

## 前一批草稿公式复核：3 红 2 蓝无放回抽 2 球的红球数期望值

对应主题 ID：`senior-hypergeometric-urn-red-count-expected-value`。

限定袋中 3 个可区分红球和 2 个可区分蓝球，均匀无放回抽取 2 球。沿用该固定模型的红球数分布：`P(X=0)=1/10`、`P(X=1)=6/10`、`P(X=2)=3/10`，且三者之和为 1。离散期望按“取值乘以概率后求和”计算：

`E(X)=0×1/10+1×6/10+2×3/10=12/10=6/5=1.2`。

独立交叉核对：超几何模型均值为 `nK/N`，本例抽样量 `n=2`、红球数 `K=3`、总体数 `N=5`，故 `E(X)=2×3/5=6/5`。`1.2` 是重复相同抽样时的理论平均，不是单次抽取可能出现的红球数（单次只能取 `0、1、2`）；不将期望值四舍五入后当成结果。主题只覆盖这组固定参数，不实现通用计算器，也不扩展方差、标准差或其他总体组成。

离散期望的加权定义和长期平均解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；超几何无放回抽样语义及均值公式参考 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)。来源支持一般定义/公式；固定 3 红 2 蓝的概率和期望由项目按既有有限分布计算，不声称教材原例或中国教材映射。主题保持 `draft`、`lastReviewed=null`；人工学科审核尚未完成。

复核记录：严格 TypeScript、Vitest 195 文件/1165 项、根路径 Production 构建、完整生产预览 Chromium E2E 465/465 及专题本地专项 4/4 通过。源码提交 `5eb7a2a79c09077a82a386b6005fbd8bcbd2f9e6` 已推送公开 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `5eb7a2a`，部署 ID `b34a0bc5-3a45-41d1-b84c-f599d2e0492e`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value) 与[部署别名](https://b34a0bc5.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)线上专项各 4/4、0 失败。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，哈希匹配本地 Production 构建：HTML `e4a26067d2427efabdb251052ee931ec9125ce5e561037b7b1b28762826c927d`；主 JS `b5fc923ec0da846efefb3fcb46b97c948fbde00601e2cfaf99e8dfb0e2492aa9`；动画 JS `19f9a485d2e2b4fff0ca9241bf6c2fe654db7f3a310f4578eac7d009b07660f5`。构建保留既有 Zod 注释位置和 >500kB 分块警告。

## 最新草稿公式复核：高中数学椭圆离心率与扁圆程度

对应主题 ID：`senior-ellipse-eccentricity`。

范围限定于中心在原点、长轴水平的标准椭圆 `x²/a²+y²/b²=1`，其中 `a≥b>0`；焦点为 `(±c,0)`。半轴直角三角形给出 `c²=a²−b²`，焦点到中心的距离与半长轴之比定义为椭圆离心率 `e=c/a`。由于 `a>0` 且 `c≥0`，两边除以 `a²` 后取非负平方根：

`e=√(1−(b/a)²),   0<b/a≤1`。

故 `0≤e<1`。若 `b=a`，则 `c=0`、两个焦点重合，椭圆是圆且 `e=0`；当 `b/a` 减小时，`e` 增大并趋近 1，但只要 `b>0`，就不会等于 1。公式只依赖轴比 `b/a`，同时按同一正比例缩放 `a、b、c` 不会改变离心率。示例 `x²/25+y²/9=1`：`a=5、b=3、c=4`，所以 `e=4/5=0.8`。

标准形式与焦距关系参考 [OpenStax College Algebra 2e §8.1 The Ellipse](https://openstax.org/books/college-algebra-2e/pages/8-1-the-ellipse)；焦点距离定义、圆 `e=0` 与椭圆 `e<1` 参考 [OpenStax Calculus Volume 2 §7.5 Conic Sections](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)。`e=√(1−(b/a)²)` 是项目将来源核对的关系代入后推导的式子，不冒称为该来源原文。主题保持 `draft`、`lastReviewed=null`；教材版本/年级映射与人工学科审核尚未完成。本专题不涵盖双曲线/抛物线离心率、旋转/平移椭圆、准线、极坐标或轨道力学。

复核记录：严格 TypeScript 通过；Vitest 193 个文件、1,157/1,157 项通过；根路径 Production 构建、本地椭圆 Chromium 专项 4/4、完整 Production 预览 E2E 461/461 通过。注册表 110 个唯一 ID、高中数学 26 条；覆盖表 103/110，7 个既有 ID 仍未列入。构建保留既有 Zod 注释位置及 >500kB 分块警告。源码提交 `0e47da622199bb6e2514e2fa43ecf8a7d6c14c07` 已推送至公开 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `0e47da6`，部署 ID `b7bfe462-5413-43de-8326-ffc9914079b9`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity) 与[部署别名](https://b7bfe462.mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)。两端线上 Chromium 专项各 4/4、0 失败。HTML、主 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 全部匹配本地 Production 构建：HTML `5d30d1686a18712820027e09d265047f202bca0ed274aa98175668a9add1ab1f`；入口 JS `7f3833467a103d894e7bc8370a866a7c76042c9248446dcfbc4228a5779e0b25`；动画 JS `b0ef5c620f4a581880e1a05e0bc5b2056998d2662e035521d6079cf651f9bf71`。

## 最新草稿公式复核：3 红 2 蓝无放回抽 2 球的红球数超几何分布

对应主题 ID：`senior-hypergeometric-urn-red-count`。

模型限定袋中 3 个可区分红球、2 个可区分蓝球，并从全部 5 球中均匀无放回抽取 2 球。按无序球对计共有 `C(5,2)=10` 个等可能结果；若按依次抽取的有序结果理解，每个无序球对恰对应 2 种抽取顺序，故仍等可能。令 `X` 为抽到的红球数，则支持集为 `x=0,1,2`。固定样本空间中，含 `x` 个红球的球对数是先从 3 个红球中选 `x` 个，再从 2 个蓝球中选 `2−x` 个：

`P(X=x)=C(3,x)C(2,2−x)/C(5,2),  x=0,1,2`。

逐项核算：`P(X=0)=C(3,0)C(2,2)/10=1/10`；`P(X=1)=C(3,1)C(2,1)/10=6/10=3/5`；`P(X=2)=C(3,2)C(2,0)/10=3/10`。计数 `1+6+3=10`，概率和 `1/10+6/10+3/10=1`；若 `x` 不在支持集内，概率为 0。该公式只针对本批固定的总体构成与样本量，不实现任意参数分布计算器。

一般无放回超几何抽样概念参考 [OpenStax Introductory Statistics 2e §4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution) 与 [Penn State STAT 414 Lesson 7 §7.4](https://online.stat.psu.edu/stat414/Lesson07.html)。两网页的文本抽取未保留完整通用 PMF 符号公式，因此本条不把固定式子归为来源原文；以上式子独立由等可能组合计数得到。既有 `senior-conditional-probability-urn` 研究有序抽球事件的条件概率，本条研究无序样本中红球数 `X` 的离散分布，不声称中国教材映射。主题保持 `draft`、`lastReviewed=null`；人工学科审核待核。

复核记录：全项目 109 个唯一 ID、高中数学 25 条；覆盖表 102/109。严格 TypeScript、Vitest 191 文件/1148 项、根路径 Production 构建、专题本地 E2E 4/4、完整生产预览 E2E 457/457 通过；正式域名与部署别名线上专项各 4/4。Cloudflare Pages Production 部署 ID `f0a54434-12fb-458d-9470-12d5a8130716`、分支 `main`、Source `962a076`。两端 HTML、主 JS、动画 JS 的六次 GET 均 HTTP 200 且 SHA-256 与本地匹配：HTML `c51a1450d30d3b33a288094c436d371d59a0a246935389bbd1ca06b2bd5c2452`；主 JS `249bb880bd318b969d40b680245e2664a88a5ee6dc57f9d211da930de4b90bb1`；动画 JS `3ed7f55d1f624a87b53dc5e7a29a97dd73f3bd4b6f3446bda1d851126ff78cc8`。构建保留既有 Zod 注释位置和 >500kB 分块警告。

## 前一已归档草稿公式复核：高中数学公平硬币第二次出现正面的负二项等待分布

对应主题 ID：`senior-negative-binomial-second-head`。

模型固定每次抛掷相互独立且出现正面的概率为 `p=1/2`，停止成功数 `r=2`。令 `N` 表示第二次正面出现的试验编号，支持集为 `n=2,3,…`。事件 `N=n` 等价于第 `n` 次为正面且前 `n−1` 次恰有一次正面：此前正面可放在 `n−1` 个位置中的任一个，共 `C(n−1,1)=n−1` 条互斥路径；每条长度为 `n` 的公平硬币路径概率为 `(1/2)^n`。因此

`P(N=n)=C(n−1,1)(1/2)^2(1/2)^(n−2)=(n−1)/2^n,  n=2,3,…`。

对整数 `m≥0`，`N>m` 当且仅当前 `m` 次出现 0 个或 1 个正面，等可能路径数为 `C(m,0)+C(m,1)=1+m`，总路径数 `2^m`，故

`P(N>m)=[C(m,0)+C(m,1)]/2^m=(m+1)/2^m`，`P(N≤m)=1−(m+1)/2^m`。

边界 `m=0` 给出尾概率 1、累计概率 0。窗口 `n=2…7` 的点概率依次为 `1/4、1/4、3/16、1/8、5/64、3/64`，和为 `15/16`；`P(N>7)=8/128=1/16`，补回尾部后总概率为 1。变量 `N` 与“第二次成功前失败数”相差固定的 2，后者的支持集从 0 起；两种参数约定不可混写。

独立 Bernoulli 试验与以第 `r` 次成功所在编号定义的 PMF 参考 [Penn State STAT 414 Lesson 11 §11.4](https://online.stat.psu.edu/stat414/Lesson11.html)；组合计数证明及两种参数化的明确区分参考 [Siegrist / LibreTexts §11.4](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)/11%3A_Bernoulli_Trials/11.04%3A_The_Negative_Binomial_Distribution)。本项目固定 `r=2、p=1/2`，不声称中国教材映射；主题为 `draft`、`lastReviewed=null`，人工学科审核待核。

复核记录：注册表 108 个唯一主题、高中数学 24 条；内容覆盖表 101/108。严格 TypeScript、目标 Vitest 38/38、全量 Vitest 189 文件/1141 项、根路径 Production 构建与完整 Production 预览 E2E 453/453 均通过，专题专项 5/5。构建保留既有 Zod 注释位置及 >500kB 分块警告。源码提交 `ba246c9c94db25702239d70e9c088684e8fb228a` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 已部署为 Production、分支 `main`、Source `ba246c9`，部署 ID `76c6d84e-2858-441e-bb8c-e3894df1d2a2`，本次直接上传 112 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)，部署别名主题页：[76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)。正式域名与部署别名线上 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、负二项动画 JS 共六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建匹配：`index.html` `91bd95e6b61793b6a923f716be99a9789c6a8804eb9608dc7fc93bb30593ca46`；`assets/index-DvPNBDWM.js` `110ac1413b268e34b855af44c9dbf1ee9e3ffa5a9e00b54ab1f1c8f22064c5eb`；`assets/NegativeBinomialSecondHeadAnimation-DEZfLofu.js` `aca5f1ec63e7858244d209e83056158f84e58fb63481b01cb4e74390208a6df7`。

## 前一已归档草稿公式复核：高中数学公平硬币首次出现正面的几何分布

对应主题 ID：`senior-geometric-first-head`。

每次抛掷独立且正面概率 `p=1/2`。令 `T` 表示首次正面所在的抛掷编号，支持集是 `k=1,2,…`。事件 `T=k` 必须先出现 `k−1` 次反面，再出现一次正面，因此

`P(T=k)=(1−p)^{k−1}p=(1/2)^{k−1}(1/2)=2^{-k},  k=1,2,…`。

对整数 `m≥0`，`T>m` 等价于前 `m` 次全为反面，故 `P(T>m)=(1/2)^m=2^{-m}`；其补事件给出 `P(T≤m)=1−2^{-m}`。逐项检查：`P(T=1)=1/2`、`P(T=2)=1/4`、`P(T=3)=1/8`；前六项和为 `1/2+1/4+1/8+1/16+1/32+1/64=63/64`，故 `P(T>6)=1/64`，完整无限级数总和为 1。动画窗外概率不可丢弃。

变量 `T` 从 1 起算，表示首次成功试验编号；若改定义为首次正面前的反面次数 `F=T−1`，则 `F=0,1,…` 且 `P(F=j)=2^{-(j+1)}`，两种索引须明确区分。这里是“重复试验直到首次成功”的几何分布，不是固定试验次数、统计成功次数的二项分布，也不是负二项等待第二次成功。

定义及条件参考 [OpenStax Introductory Statistics 2e §4.4](https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution) 与 [Penn State STAT 414 Lesson 11](https://online.stat.psu.edu/stat414/Lesson11.html)。来源只用于公式和条件核对；本项目具体公平硬币路径为自建枚举，不声称教材原例或中国教材映射。主题为 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控和读屏未完成。

复核记录：注册表 107 个唯一主题、高中数学 23 条。严格 TypeScript、全量 Vitest 187 文件/1134 项、根路径 Production 构建、完整 Production 预览 E2E 448/448 均通过。全量单测首轮 186 文件通过、1 文件失败（唯一失败为旧总数 106），修正后最终全绿；保留既有构建警告。正式域名和部署别名线上专项各 5/5；两端 HTML、主 JS、动画 JS 均 HTTP 200，SHA-256 与本地相同：HTML `77e092a3b377522c9493134360738cf758a8804eb16c567bf66f56b35d08b71b`；主 JS `8b52bd8a1146b5f66ad5e63b87f1f9674e34b0dae28c33e45f5b0085bb068327`；动画 JS `48b46ac710c705d520af3d506d60b4b7e96ed93569bb2a79d3ee7875a948da3e`。Cloudflare Pages Production 部署 ID `3427c8d2-8f2b-4364-af5f-71fee646f9ab`、`main`、源提交 `b1d110e`。

## 前一已归档草稿公式复核：高中数学三次独立公平抛硬币正面次数的二项分布
对应专题 ID：`senior-three-fair-coin-heads-binomial`。
固定三次相互独立且每次正面概率 `p=1/2` 的抛掷，`n=3`。保留顺序的样本空间为 `Ω={HHH,HHT,HTH,THH,HTT,THT,TTH,TTT}`，共 8 个等可能结果，各有概率 `1/8`。令 `X` 为三次中的正面次数，则 `X=0,1,2,3` 的有序结果计数分别为 `1,3,3,1`，对应概率分别为 `1/8、3/8、3/8、1/8`。

`P(X=k)=C(3,k)(1/2)^k(1/2)^(3-k)=C(3,k)(1/2)^3,\quad k=0,1,2,3`。

逐项为 `P(X=0)=1/8`、`P(X=1)=3/8`、`P(X=2)=3/8`、`P(X=3)=1/8`，总和为 `1`。组合系数和参数只用于固定 `n=3、p=1/2` 的本例；不扩展任意 `n`、任意 `p` 的参数化计算器，也不把本条误写成事件独立判据。

[OpenStax Introductory Statistics 2e §4.3 Binomial Distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 与 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 仅作二项分布定义、固定试验次数、成功概率和独立 Bernoulli 条件的交叉核对；Ω、分组计数和完整算例为项目自建，不声称教材映射。主题保持 `draft`、`lastReviewed=null`；教材/学科人工审核、真实触控和读屏待完成。

复核记录：项目注册表共 106 个唯一主题 ID、高中数学 22。严格 TypeScript、根路径 Production 构建通过；最终 Vitest 185 个文件、1127/1127 通过；完整 Production 预览 Chromium E2E 443/443 通过（运行先于后加的标签布局断言），随后含真实文本框不重叠断言的专题复测 4/4 通过，目标单测 34/34。

Production 部署与线上检查：已推送源码提交 `4bbc40ed082cb6e13f5daeb6a110f5878e8bf494`。Cloudflare Pages `mathphysics-3d` 为 Production、`main`，部署 ID `6017cb35-f15c-483e-9429-77054b86144e`、Source `4bbc40e`，上传 110 项、复用 64 项（[部署别名](https://6017cb35.mathphysics-3d.pages.dev)）。正式域名线上 Chromium 首轮 3/4（一次 `page.goto` 30 秒超时），完整串行复测 4/4；部署别名 4/4。两端 HTML、主 JS、三次硬币动画 JS 六次 GET 全为 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：HTML `f3003bff7af4cfbd64a422893c46a95ffcfa0d47b61e58d1d8b539648870cd71`；主 JS `9864b49846e8dfc3badb1d9f5b673c05d2ea324567053caf45b539c24cdd256a`；动画 JS `d1450549354e0fd5098f394488cbcd3a958a2be3a379f89aab74510b94bd0e6a`。

## 最新草稿公式复核：高中数学两次独立公平抛硬币正面次数的二项分布
令两次抛掷相互独立且每次正面概率为 `p=1/2`，固定试验次数 `n=2`。保留顺序的样本空间为 `Ω={HH,HT,TH,TT}`，公平与独立使四个结果各有概率 `1/4`。令 `X` 为两次中正面的次数，则 `TT`、`HT/TH`、`HH` 分别对应 `X=0、1、2`，计数为 `1、2、1`，故

`P(X=k)=C(2,k)(1/2)^k(1/2)^(2-k)=C(2,k)(1/2)^2,\quad k=0,1,2`。

逐项得到 `P(X=0)=1/4`、`P(X=1)=2/4=1/2`、`P(X=2)=1/4`，且 `1/4+1/2+1/4=1`。这里的组合系数只用于固定 `n=2、p=1/2` 的本例；不扩展为任意 `n`、任意 `p` 的参数化计算器。与已有独立事件主题不同，本条的结论是随机变量 `X` 的分布，不是 `P(A∩B)=P(A)P(B)`、`P(B|A)` 或事件独立判定。

[OpenStax Introductory Statistics 2e §4.3 Binomial Distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 与 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 仅作二项分布定义、固定试验次数、成功概率及独立 Bernoulli 试验条件的交叉核对；Ω、分组计数和完整算例为项目自建，不声称教材映射。主题保持 `draft`、`lastReviewed=null`；教材/学科人工审核、真实触控和读屏待完成。

复核记录：项目总数 105、高中数学 21；源码主题 ID 与内容覆盖索引实际核对 105/105。严格 TypeScript、Production 构建通过；Vitest 初轮 180 个文件通过、2 个文件失败；1115 项测试通过、3 项测试失败（历史全局计数断言旧 104/20），修正后最终 183 文件、1122/1122 通过；开发模式单项 E2E 4/4。完整生产预览 E2E 439/439 通过、0 失败（含本专题 4/4）；线上专项和资源哈希尚未验证。
部署与线上证据：本地构建源提交 `57e6dff6efe02bdf1c2ba7107fda7afabdec305b` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 按 `main` 执行直接上传，前两次在项目 GET 阶段因网络失败、未创建新部署；第三次 CLI 报告上传 109 项、复用 64 项并返回[部署别名](https://c2f5cb51.mathphysics-3d.pages.dev)。完整部署 ID、管理界面的 Production 状态和提交元数据尚未独立核实：部署列表查询及浏览器刷新因网络失败。独立网页提取（正式站加缓存避让查询参数及部署别名）均显示 105 个知识点和硬币分布目录项；这只是首页内容证据，不等于专题交互测试通过，也不等于逐文件哈希核验。线上 Chromium 专项：正式域名 0 通过、4 失败，别名 0 通过、4 失败；均在 `page.goto` 30 秒加载超时，故功能状态未验证。对两端各 `index.html`、`assets/index-Bz1jDfZl.js`、`assets/TwoFairCoinHeadsDistributionAnimation-C-iC9cZJ.js` 共六次 curl 检查均连接超时，HTTP `000`（非服务器 HTTP 状态），curl 退出码 28，线上 SHA-256 未获得、无法比较；待网络恢复后重测。用于比较的本地 Production SHA-256：HTML `1836db1d0c92dc77cd4e3c14ecb2ac06558ea8b408e84a7df7cecd6241a22625`；主 JS `a5413ea758ff196887a9c08865916880d38ed3fb08ba515042c246c32e3c0e28`；硬币动画 JS `6dbe61f2ace9ee74bfe2c78c237d64b9e63580eb9cd83cad44a192200e41e54e`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的理论方差与标准差
设两枚相互独立且公平的六面骰为 `D₁,D₂`，保留顺序的样本空间 `Ω={(i,j):1≤i,j≤6}` 含 36 个等可能结果，`S=D₁+D₂`。沿用项目既有和分布 `N_s=(1,2,3,4,5,6,5,4,3,2,1)`，其均值为 `μ=E(S)=7`。按离散随机变量方差公式

`Var(S)=Σₛ(s−μ)²P(S=s)=Σₛ(s−7)²N_s/36`。

11 项加权平方差分子（按 `s=2,…,12`）依次为 `25,32,27,16,5,0,5,16,27,32,25`，总和为 `210`，所以 `Var(S)=210/36=35/6≈5.8333`（点数²），`SD(S)=√(Var(S))=√(35/6)≈2.415`（点数）。这是理论分布的离散程度，不是样本方差、样本标准差、实测频率或单次两骰结果预测；不据此推出正态分布或抽样结论。

一般“偏差平方乘概率后求和、再开方”的公式与解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 及 [Penn State STAT 414 Lesson 24](https://online.stat.psu.edu/stat414/Lesson24.html)。两骰分布及上述完整 11 项数值为项目推导，不声称来源原例或中国教材映射。主题保持 `draft`、`lastReviewed=null`；动画贡献进度按 11 项推进，教材映射、人工学科审核、真机触控和读屏未完成。

核验记录：检查覆盖索引增加该 ID 并核对 104/104，其中高中数学 20 条；严格 TypeScript 通过，Vitest 181 文件/1115 项通过，根路径 Production 构建通过，本专题 E2E 5/5。完整 E2E 首轮 376 通过、59 失败，系旧首页总数 103 断言；修正后 435/435 通过。早期本专题 E2E 首次 1 通过、4 失败，系动画未完成就断言；修正测试等待进度到 100 后 5/5 通过。

源码构建提交 `55103ce194787922276529676065fc9f34512700` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 `dist`，Production、`main`，部署 ID `608abd91-4374-42bd-a58a-9b373a783c01`；上传 108、复用 64。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance) 与[部署别名](https://608abd91.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance)线上专项各 5/5、0 失败。六次 GET（两端各 HTML、主 JS、动画 JS）均 HTTP 200，SHA-256 完全匹配本地：`index.html` `64aca0ff746202f2dc1a792b812640a083b5bafa2f190066e6f608b92045d397`；`assets/index-DrgpHwdq.js` `66c686f132840f06fe8dce73706786c411098a349f4c68881a07e490ff0317d4`；`assets/FairTwoDiceSumVarianceAnimation-mGp790Y6.js` `06bc7714b6bfc637d0a0eb0686b716d62b82ce50c307072bb096055869f4135d`。部署元数据 Source `55103ce`；该构建源提交独立由本地建立，不仅据元数据推断。

## 已完成 Production 发布与线上验证：两枚公平六面骰点数和的期望值
设两枚独立公平六面骰的有序结果为 `Ω={(d₁,d₂):d₁,d₂∈{1,…,6}}`，共 36 个等可能结果；`S=D₁+D₂` 只取 `s=2,…,12`。从既有计数 `N_s=(1,2,3,4,5,6,5,4,3,2,1)` 得 `P(S=s)=N_s/36`，因此
`E(S)=ΣₛsP(S=s)=ΣₛsN_s/36=(2+6+12+20+30+42+40+36+30+22+12)/36=252/36=7`。
各贡献可简化为 `1/18,1/6,1/3,5/9,5/6,7/6,10/9,1,5/6,11/18,1/3`，精确总和 7。由于 7 位于 S 的可能取值内，它既是理论加权平均也是可能的单次和；但期望并不保证单次结果为 7，也不保证有限次样本平均恰为 7。一般离散期望及长期平均解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；有序样本空间语境参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)。来源支持一般算法/样本空间，不提供本主题全部 11 项加权结果；结果由项目推导，不声称中国教材映射。主题保持 `draft`、`lastReviewed=null`；本地严格 TypeScript、Vitest 179/1104、根路径 Production 构建及完整预览 E2E 430/430 通过，Production 已发布：Cloudflare Pages 项目 `mathphysics-3d`，环境 Production、分支 `main`，部署 ID `43a97093-4f4a-44a7-a66e-9239402e1f19`，正式域名 https://mathphysics-3d.pages.dev ，部署别名 https://43a97093.mathphysics-3d.pages.dev 。本次为直接上传，构建源提交单独记录为 `65c7427eee6ddb488129efa7d00a4ec56c286e6a`，不以部署元数据推断源提交。正式域名和部署别名的两骰期望专项 Chromium E2E 各 5 通过、0 失败；两域名上的 HTML、主 JS 和专属动画 JS 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：`index.html` `85c0470aada2604b18c0726eb49648ffbe33a74f5dd6dd2aa9cae658bbd9b347`；`assets/index-DF-f-DiM.js` `270f97ec44d2ad731f2302e8cff150414bc47ac8679b85f6978e177ccbebf437`；`assets/FairTwoDiceSumExpectedValueAnimation-D2atGrVm.js` `744a186c718fcbf99b1246b1b3b9346a29a970f354362e2cb398af913127b30a`。

## 已复核并完成 Production 线上验证：两枚公平六面骰点数和的累积分布函数
令 `D₁,D₂∈{1,2,3,4,5,6}` 为两枚独立、公平六面骰点数，保留顺序的样本空间 `Ω={(i,j):1≤i,j≤6}` 含 36 个等可能结果，`S=D₁+D₂`。累积分布函数定义为 `F_S(x)=P(S≤x)`。由 36 个有序结果枚举，阈值整数 `x=2,…,12` 的累计计数依次为 `1,3,6,10,15,21,26,30,33,35,36`，因此 `F_S(x)` 依次为 `1/36,1/12,1/6,5/18,5/12,7/12,13/18,5/6,11/12,35/36,1`。由于 S 只取整数，非整数 x 的概率按 `S≤x` 的不等式确定；`x<2` 时 F=0，`x≥12` 时 F=1，故 CDF 为右连续阶梯。公平和独立是模型前提，不是由公式推出的实验事实；这些概率不是投掷频率。
CDF 一般定义参考 [OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)；离散概率分布条件参考 [§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)；36 个两骰有序样本点语境参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)。这些来源支持一般定义和样本空间语境，但不提供本项目完整累计计数表；数值由项目枚举推导，不声称来源原例或中国教材映射。模型对非整数阈值直接计算 `P(S≤x)`，对 `NaN` 抛出 `RangeError`。主题保持 `draft`、`lastReviewed=null`；教材映射与人工学科审核、真机触控和读屏待完成。
严格 TypeScript、Vitest 177 文件/1095 项、根路径 Production 构建、CDF 本地专项 5/5、完整生产预览 Chromium E2E 425/425 均通过。功能提交 `56a5204a7dc7b90ec718f00b5d1354b2d7c5befe` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `d0f3f3e2-9c60-4a46-8ebf-477ef889adb0`，分支 `main`、源提交 `56a5204`；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative) 与[部署别名](https://d0f3f3e2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative)线上专项各 5/5、0 失败。两端 HTML、主 JS、CDF 动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `e44b7eb26927b1a9bcd435d8dc79f16a3e1a59512716df7f04e038dafd4421bc`；主 JS `e4dfead1992bf1310b940adb57b43d70caa81b8d77261ef11018eed61c3d99e0`；动画 JS `bc6616057e96dc1f720794a63c4e7837de48af89077ee8029205136711af47bb`。

## 已复核并完成 Production 线上验证：高中数学两枚公平六面骰点数和分布
令 `D₁,D₂∈{1,2,3,4,5,6}` 为两枚独立公平六面骰点数，保留顺序的样本空间为 `Ω={(i,j):1≤i,j≤6}`，共 36 个等可能有序结果。定义 `S=D₁+D₂`。对 `s∈{2,…,12}`，有序结果个数 `N_s=6−|7−s|`，即 `1,2,3,4,5,6,5,4,3,2,1`；因此 `P(S=s)=N_s/36`，所有概率相加为 `36/36=1`。例如 `P(S=7)=6/36=1/6`、`P(S=2)=P(S=12)=1/36`。这里的公平与独立是模型前提；结果是理论分布，不是实测频率或具体两次掷骰的预测。
概念与样本空间核对参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)、[OpenStax Introductory Business Statistics 2e 第 4 章导言](https://openstax.org/books/introductory-business-statistics-2e/pages/4-introduction) 和 [OpenStax Introductory Statistics 2e §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。来源支持 36 个等可能有序结果及离散概率分布的一般条件；`N_s` 计数由项目直接枚举推导，不声称来源原例或中国教材映射。主题保持 `draft`、`lastReviewed=null`，课程映射及人工学科审核、真机触控与读屏待完成。严格 TypeScript、Vitest 175 文件/1085 项、生产构建、完整预览 E2E 420/420 和线上两端专项各 5/5 均通过。
提交 `31556f1d8cc5e1e69216aa3f0ce39fb1b1259936` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5832e32a-bdc5-428b-a174-506fc29ddf3e`，分支 `main`、源提交 `31556f1`。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution) 与[部署别名](https://5832e32a.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution)的专项测试各 5/5。两端 HTML、主 JS、动画 JS 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `2a9e31f1b055acae2795dc617f56d43e2a5988e9bd77edfe21747f5dfa2ec7c5`；主 JS `157ea3483b50921defe5537bae4a6bbb9178be5c13a4d953474d29c86ef391f7`；动画 JS `a324ae634c040538a26c2e6ed532b055072599137e0fc1513daeafd4128aab48`。

## 已复核并完成 Production 线上验证：高中数学公平六面骰离散随机变量方差与标准差
对公平六面骰一次结果定义 `X∈{1,2,3,4,5,6}`，六个结果各以 `1/6` 概率出现，均值 `μ=3.5=7/2`。按 `Var(X)=Σ(x−μ)²P(X=x)`，六项分别为 `25/24、9/24、1/24、1/24、9/24、25/24`，合计 `70/24=35/12≈2.9167`（点数²）；`σ=√Var(X)=√(35/12)≈1.7078`（点数）。这是理论分布的离散程度，不是样本方差、样本标准差或实测频率；不作正态分布、68% 规则或其他随机变量的推论。

一般公式与逐项“偏差平方乘概率、求和、再开方”的计算方法参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；骰子数值为项目自建例子，不声称来源原例或中国教材映射。主题仍为 `draft`、`lastReviewed=null`；学科审核、教材映射、真机触控和读屏待完成。严格 TypeScript、Vitest 173 文件/1075 项、完整预览 E2E 415/415 通过；正式域名与别名线上专项各 5/5、0 失败。构建保留既有 Zod 注释和大分块警告。
提交 `15466f75819985091421e36079f85f849e316543` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `161bbb51-38f4-40ea-8085-8d867b768595`（分支 `main`、源提交 `15466f7`，上传 104、复用 63 个资源）；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation) 与[部署别名](https://161bbb51.mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)。两端 HTML、主 JS、方差动画 JS 六次 GET 均 HTTP 200，SHA-256 匹配本地 Production 构建：HTML `18da2ea2e659a0114036595ed8775821f090e1a390f8e73d7b2b5ffdc0aee57e`；主 JS `69e20f0c9e06dda7672a072b87fd703169921447fc8befe652df2196e00e0b1e`；动画 JS `c1b4ded8e0cff5c0646fef65867ebec7f8293c5eac2cfcffd49e0c67fae2af40`。

## 已复核并完成 Production 线上验证：高中数学公平六面骰离散随机变量期望值
对公平六面骰的一次结果定义离散随机变量 `X∈{1,2,3,4,5,6}`，六种结果等可能，因此 `P(X=x)=1/6`。期望值按离散分布定义为 `E(X)=Σ_x xP(X=x)`，本例逐项为 `(1+2+3+4+5+6)/6=21/6=3.5`。`3.5` 是长期重复试验下的理论平均，不是单次掷骰可出现的结果；有限次试验的样本平均不保证恰为 `3.5`。专属 `FairDieExpectedValueAnimation` 只逐项累加这些理论贡献，不模拟随机投掷或声称实测频率。

定义和解释参考 [OpenStax Introductory Statistics 2e §4.2 Mean or Expected Value and Standard Deviation](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)。公平骰与六结果数值是项目自建示例，不据此声称中国教材映射。主题为 `draft`、`lastReviewed=null`；教材/学科审核、真机触控和读屏均未完成。严格 TypeScript、Vitest 172 文件/1072 项、完整预览 E2E 410/410 通过；正式域名及部署别名专项各 5/5、0 失败。构建保留既有 Zod 注释及大分块警告。
提交 `66274a6f55b2dd736f62cc37da883cb805a0fa0b` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `ba0f4e95-8243-4463-9674-83fe5e823dbf`，分支 `main`、源提交 `66274a6`；成功部署上传 0、复用 166 个文件。首次部署 `32fb2854-8744-42c2-a347-b91d14198fac` 状态 Failure，返回 Unknown internal error，失败别名 HTTP 404；核实后重试成功。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-die-expected-value) 与[部署别名](https://ba0f4e95.mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)线上专项各 5/5。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `95592bee34a8b748051d3fd39e0bdddd66b5d61baa3e0391c3c1ba06678c1b0b`；主 JS `43d6239aba67283ec976e68d6c2122a60799a91cc77bb9cf444f58fd75cdc45d`；动画 JS `8f649614d6d76b0d0233e6ecd7434dab061a1f1c13d4dc6ec7e86a36b81e863b`。

## 已发布并完成线上验证：两次公平硬币投掷中的独立事件
假设每次投掷公平且两次独立，保留顺序，Ω={HH,HT,TH,TT} 四结果各为 1/4。A={HH,HT}、B={HH,TH}、A∩B={HH}；P(A)=P(B)=2/4=1/2，P(A∩B)=1/4=P(A)P(B)，P(B|A)=(1/4)/(1/2)=1/2=P(B)。公平与独立是前提，不是单靠列举结果得出的实验结论。对照上一批：3 红 2 蓝均匀无放回抽两球，首红 A 与次蓝 B：P(B|A)=6/12=1/2，P(B)=8/20=2/5，故两事件依赖。数学依据：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)、[§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) 与 [§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability)。来源用于核对样本空间、独立判据与乘法规则，不证明中国教材年级映射；A/B 组合为项目自建例子。
主题保持 `draft`、`lastReviewed=null`；课程映射、人工学科审核、真机触控及读屏检查未完成。最终严格 TypeScript、Vitest 171 文件/1069 项、根路径 Production 构建和完整生产预览 Chromium E2E 405/405 均通过；独立事件基础线上专项两端各 6/6，后续键盘/窄屏专项 4/4。维护批次只增加 E2E 测试，不改动概率模型、公式或假设。构建保留既有 Zod 注释和大分块警告。
功能提交 `df08684` 与回归提交 `7b55bff` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；最新 Cloudflare Pages Production 部署 ID `3e109613-c443-4b3d-987e-9de4e5d91176`，分支 `main`、部署标记 `7b55bff`（应用 bundle 未变）。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses) 与[最新部署别名](https://3e109613.mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses)基础+键盘/窄屏线上专项各 10/10。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 匹配本地 Production 构建：HTML `521a98e8c07e7fadd2a01c5f4e64d6d5232266dd801d35d4fc2134182d3eeb15`；主 JS `7b689ffdf07dc87f9a3c4016ad23ff31d24685c6d9d10455c00e3a4e34ad999d`；动画 JS `9f9f39316092f0d37efa1e17a5dde07c567469476d855663f9ed6b78ea14ccf5`。

## 已发布并核验：高中数学无放回抽球条件概率
固定 3 个可区分红球 R₁–R₃ 与 2 个可区分蓝球 B₁–B₂，每一步在剩余球中均匀随机抽取并保留先后顺序。总结果数 `|Ω|=5×4=20` 且等可能。令 `A=首球红`、`B=次球蓝`：`|A|=3×4=12`，`|A∩B|=3×2=6`；故 `P(A)=12/20=3/5`、`P(A∩B)=6/20=3/10`，并有 `P(B|A)=P(A∩B)/P(A)=(6/20)/(12/20)=6/12=1/2`。若条件改为首球蓝，条件空间有 `2×4=8` 个有序结果，首蓝次蓝有 `2×1=2` 个，条件概率为 `2/8=1/4`。
来源：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology) 核对给定事件发生后的缩小样本空间及 `P(B|A)=P(A∩B)/P(A)`（要求 `P(A)>0`）；[§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 用于交叉核对乘法规则。具体 3 红 2 蓝数字由项目自行构造并逐项推导，不冒称来源原例。若不满足随机均匀抽取假设，不能仅以结果数相除；无放回改变了第二次抽取时的袋内组成，本例不把两次抽取视为独立，也不外推至其他机制。
主题为 `draft`、`lastReviewed=null`；课程教材映射和人工学科审核待完成。严格 TypeScript、Vitest 169 文件/1064 项、根路径 Production 构建、专项 5/5 与完整生产预览 Chromium E2E 395/395 通过。功能提交 `cf86b05eb5a04449f963fa308a42ed3840dbd87a` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `2313cb7b-1ddd-4d65-b678-1813a2155ad5`，分支 `main`、源提交 `cf86b05`；正式域名和[部署别名](https://2313cb7b.mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)线上 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、条件概率动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地构建一致：HTML `d192677d363819ebf17a25a5cf33a7dc940db9a7601d21a651278842cefb0f56`；主 JS `82e22f397be5d2d23c67642caf53ba559af0d1d948f5ef6d0fd9aa21f700c02c`；动画 JS `63304bd5c3ffaad005af1fcae0ecdb74367a1374a2964983c03d6af407adea0f`。构建保留既有 Zod 注释位置和大分块警告。

## 已完成源码复核并发布：高中数学两事件的并与概率加法
本批只研究一枚公平六面骰的一次投掷，Ω={1,…,6} 且六个结果等可能。四组 A/B 预设覆盖互斥非互补、互补、`A∩B={4,6}` 与 `A=∅`；一般公式为 `P(A∪B)=P(A)+P(B)−P(A∩B)`。互斥仅表示 `A∩B=∅`，此时公式才简化为相加；互斥不等于互补，互补还要求 `A∪B=Ω`。仅公平等可能骰可按结果个数除以 6；动画为理论枚举，不是频率估计。
参考：[OpenStax Introductory Statistics 2e §3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 与 [§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)，用于概念核对，不用于中国教材映射。主题仍为 `draft`、`lastReviewed=null`；中国教材映射、学科人工审核、真机触屏和读屏未完成。当前共 96 条结构化记录，其中高中数学 12 条。严格 TypeScript 检查、Vitest 168 文件/1060 项、根路径 Production 构建、新专题开发预览 Chromium E2E 6/6、完整生产预览 E2E 386/386 均通过；构建仍有 Zod 注释和大分块警告。
功能提交 `2f47402fa7f39e25e29f8b692dd4db84d3b46021` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages **Production** 部署 ID `f5460449-cf01-4b0d-9994-508719df39b1`，分支 `main`、源提交 `2f47402`，共 163 项资源：上传 99 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)；[部署别名主题页](https://f5460449.mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)。正式域名和别名的线上 Chromium 专项各 6/6 通过、0 失败；两端 HTML、主 JS、并事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `fdcd16e6d72e1ba7fba28fb0a50b92ee4e64c97f45367ff1b4c54348c8f90e8e`；主 JS `ebcc95f67cbcd454264ca9b847e5d48e323ff96f42d7c5b04a6829037f301318`；动画 JS `f29bdfe6e0a50de116de63ad8517231d6d864ac4a7e5e1e6f0981ae9b82c0613`。
## 最新回归批次：高中数学互补事件主题键盘与窄屏回归（已提交、已推送、已部署并完成 Production 线上验证）
仅新增 `e2e/senior-complementary-events-die-keyboard.pw.ts`，共 4 项：320px 页面无横向溢出、动画区键盘双向滚动与 Tab 顺序；用 Home/ArrowRight/End 验证阈值 1/2/6、补事件概率及六结果互斥覆盖；360px 进度键盘与图形当前结果；Enter/Space 播放暂停、速度修改及键盘重置。未修改应用实现、数学内容、公式、课程映射或审核字段；主题仍为 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控与读屏仍待核。
此前专题生产预览专项 4/4 通过；本批严格 TypeScript、Vitest 166 文件/1043 项通过，根路径构建通过。一次全量生产预览 Chromium 运行报告 377 项通过、3 个旧固体压强测试失败，原因不明/可能为运行时与构建并行干扰；构建结束后不与构建并行的完整生产预览复测为 380/380 通过、0 失败，均为真实记录。项目当前 95 条结构化记录，其中高中数学 11 条；仍保留构建警告。功能测试提交 `b74b4982d4d049d93d581cfb159d38ca6e2015f3` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production（`main`）部署 ID `e7e41d80-1951-4a6e-a87b-4ef6316da012`，源提交 `b74b498`，162 个资源上传 0 个、复用 162 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://e7e41d80.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址线上 Chromium 键盘/窄屏专项各 4/4 通过、0 失败；两端 HTML、主 JS、补事件动画 JS 六次 GET 均 HTTP 200，原始 SHA-256 与本地一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。
## 最新批次：互补事件与补事件概率（已发布并完成 Production 线上验证）
本批只研究一枚公平六面骰的一次投掷：Ω={1,…,6}，六个结果等可能；k∈{1,…,6}，A={x≥k}，Aᶜ={x<k}，所以 A∩Aᶜ=∅、A∪Aᶜ=Ω。事件 A 有 7−k 个结果，补事件 Aᶜ 有 k−1 个结果，故 P(A)=(7−k)/6、P(Aᶜ)=(k−1)/6=1−P(A)；默认 k=5，k=1 时 Aᶜ 为空。等可能计数只对公平骰成立，P(Aᶜ)=1−P(A) 的补事件恒等式适用于一般概率模型；不扩展偏骰、条件概率、多次投掷、独立性或复合试验。

来源：[OpenStax College Algebra 2e §9.7 Probability](https://openstax.org/books/college-algebra-2e/pages/9-7-probability) 支撑补事件与总概率；该页文本提取不显示公式，标准式根据文字推导。[OpenStax Introductory Statistics 2e §3.1 Terminology](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology) 支撑公平骰与等可能计数。两者均不用于中国教材年级映射。主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科人工审核、真机触控与读屏检查待完成。

最终修正文案后严格 TypeScript 通过；Vitest 166 文件、1043/1043 项通过；根路径构建、完整生产预览 Chromium E2E 376/376、新专题 6/6 均通过。前轮 6 项旧测试失败系错误数值替换（小数乘法、压强、电能、声强、液体压强练习），校对公式后恢复正确测试值，未改旧实现。构建保留 Zod 注释位置警告及 >500kB 分块警告。功能提交 `27d31f70686a9a116232a3815dd5cdb1e5a06db2` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 正式 Production（`main`）部署 ID `77cfa8af-e9e5-4da6-a7c0-a14aabf0883a`，源提交 `27d31f7`，162 个资源中上传 99 个、复用 63 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://77cfa8af.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址 Chromium 专项各 6/6、0 失败；两端 HTML、主 JS、补事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均与最终本地构建一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。下一批为补事件主题的键盘、窄屏专项增强。

## 已发布并完成 Production 线上验证：古典概率与等可能结果
本批只研究一枚公平六面骰的一次投掷：Ω={1,2,3,4,5,6}，六个结果等可能。阈值 k∈{1,2,3,4,5,6}，事件 A={x∈Ω:x≥k}={k,k+1,…,6}，因此 |A|=7−k、|Ω|=6，且 P(A)=|A|/|Ω|=(7−k)/6。示例 k=5：A={5,6}，P(A)=2/6=1/3。计算模型输出精确计数与既约分数；若结果不等可能，不能直接套用有利结果数/总数规则。动画展示理论枚举而非重复实验频率，不覆盖复合事件、条件概率、独立性或统计推断。

来源：[OpenStax Introductory Statistics 2e §3.1 Terminology](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)，用于核对样本空间、事件、等可能结果和概率规则，不用于中国教材年级映射。阈值端点、最简分数和审核字段有测试覆盖；主题仍为 `draft`、`lastReviewed=null`，教师/学科审核未完成。严格 TypeScript、Vitest 165 文件/1033 项、本地专项 6/6、完整生产预览 E2E 370/370 通过。功能提交 `c4995c58391d2e97b81a1d2b98033bd982ef36d5` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并部署至 Cloudflare Pages Production（分支 `main`）。部署 ID `aab8d913-9cf2-4410-ae00-545aca111d7e`，源提交 `c4995c5`，部署别名 `https://aab8d913.mathphysics-3d.pages.dev`；本次部署资源 97 个，其中复用 63 个、实际传输 34 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die](https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)；[部署别名主题页](https://aab8d913.mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)。正式域名和部署别名的线上 Chromium 概率专项各 6/6 通过、0 失败。两端 HTML、主 JS、概率动画 JS 的六次 GET 全部 HTTP 200，SHA-256 均与本地 Production 构建一致：HTML `5dc275393e00f85dfb0816cad2160203726385a7d8d73a66914bc385f7722861`；主 JS `6f7d2ae6d62477ce3f0871aa6e65dc0629f0caac8672917267c77cced1a6a14d`；概率动画 JS `507883d4cc44b2a99a78c1bfb5a15aa2275b3a91168f4d72b51a6b6e454adc31`。

## 已发布并完成 Production 线上验证：二次函数导数专题键盘回归
仅新增 `e2e/senior-quadratic-secant-tangent-derivative-keyboard.pw.ts` 三项测试：核对真实 Tab 次序、步长从负侧跨过 0 至正侧时的差商、割线与 Q 点及 SVG 可访问说明联动；检查 360px 窄屏横向查看、播放暂停、速度、进度与重置。未改应用实现、数学内容、公式、课程映射或审核字段；主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控及读屏仍待完成。

严格 TypeScript 检查通过；Vitest 163 文件、1022/1022 项通过；根路径 Production 构建通过；本地键盘专项 3/3、完整根路径生产预览 Chromium E2E 364/364 通过。构建保留既有 Zod 注释及大分块警告。已推送至 `main`，并部署至 Cloudflare Pages Production（`main`）：部署 ID `6e5582df-e744-4f6d-98b8-7e6e9219d74d`，别名 `https://6e5582df.mathphysics-3d.pages.dev`，源提交 `5686f67`；本次上传 0 个文件、复用 159 个。正式域名 `https://mathphysics-3d.pages.dev` 与部署别名各运行键盘专项 3/3 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次浏览器 GET 均 HTTP 200，且与本地 Production 构建 SHA-256 一致：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；导数动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：二次函数差商和导数
对于固定 f(x)=x²，且 h≠0：`(f(a+h)−f(a))/h=2a+h`；`f′(a)=lim(h→0)(2a+h)=2a`；切线 `y=2a(x−a)+a²`。h=0 的差商无定义，界面只将其作为极限目标；模型对非零 h 使用等价式避免微小差值相减的数值消减。可调范围只用于演示，不限制数学定义。来源：[OpenStax Calculus Volume 1 §2.1](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) 与 [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)；未完成中国教材年级映射与教师/学科审核，主题保持 `draft`、`lastReviewed=null`。

本地验证：严格 TypeScript 检查通过；Vitest 163 个文件、1022/1022 项通过；根路径 Production 构建通过；导数专题专项 5/5、完整根路径生产预览 Chromium E2E 361/361 通过。构建保留既有 Zod 注释及大分块警告。功能提交 `9a66c8feeb62c326e426228285817f9fd4c17ed1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5d54b7f5-981d-4adc-a70a-906c75453d8b`，分支 `main`，源提交 `9a66c8f`；上传 96 个文件、复用 63 个。 [正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)和[部署别名主题页](https://5d54b7f5.mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)的线上 Chromium 专项各 5 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次 GET 均为 HTTP 200，且 SHA-256 与本地构建匹配：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：高中数学抛物线标准方程与焦点
本批次公式记录对应 `src/data/senior-math/parabola.topic.ts` 中的 `senior-parabola-standard-form`。范围限定为顶点在原点且 `p>0` 的标准位置：水平向右为 `y²=4px`，焦点 `F=(p,0)`、准线 `x=-p`；竖直向上为 `x²=4py`，焦点 `F=(0,p)`、准线 `y=-p`。抛物线定义为点到焦点与准线的距离相等。动画的有限参数和图窗仅是示教范围，不代表一般定义；不覆盖平移、旋转、其他开口方向或一般二次曲线。

数学来源：[OpenStax College Algebra 2e §8.3 The Parabola](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)，用于核对标准式、焦点、准线与等距定义，不用于中国教材年级映射。主题为 `draft`、`lastReviewed=null`；教材映射与教师、学科人工审核尚未完成。严格 TypeScript 检查、Vitest 161 个文件/1012 项、根路径 Production 构建、抛物线本地专项 6/6 及完整根路径生产预览 E2E 356/356 均通过。Cloudflare Pages Production 部署 ID `2c25f822-1339-4e77-b489-4c942e222149`，分支 `main`、源提交 `206ccb7`；正式域名与[部署别名](https://2c25f822.mathphysics-3d.pages.dev/#/topic/senior-parabola-standard-form)线上专项各 6/6、0 失败。两端 HTML、主 JS、抛物线动画 JS 六次 GET 均 HTTP 200，哈希均匹配本地构建：HTML `ce7ccd498f5ce1b68753ef145c6b3e7fcba67bef865dc73607d24d2ecf9fc73f`；主 JS `2d5c7919a5b438ba4399bd63cf87035c126aecc62aec6df6919589c754bc06d1`；动画 JS `988979b6e48b0f51e472aeaabfbcd6ae2cb3854c8b7b6c30c8b1c7b236de47d3`。自动化不替代真机触控、屏幕阅读器或人工学科审核。

## 已发布：高中数学双曲线标准方程与焦点
本批次公式记录对应 `src/data/senior-math/hyperbola.topic.ts` 中的 `senior-hyperbola-standard-form`。范围限定为中心在原点、实轴和共轭轴平行坐标轴的标准位置，且 `a>0`、`b>0` 相互独立。水平实轴：`x²/a²−y²/b²=1`，焦点 `F₁=(−c,0)`、`F₂=(c,0)`，渐近线 `y=±(b/a)x`；竖直实轴：`y²/a²−x²/b²=1`，焦点 `F₁=(0,−c)`、`F₂=(0,c)`，渐近线 `y=±(a/b)x`。两种方向均有 `c²=a²+b²`、`c>a`；双曲线定义给出每一支上 `|PF₁−PF₂|=2a`。动画 a、b 的 1–5 整数范围和有限参数曲线仅是演示取值，不是一般定义限制。

数学来源：[OpenStax Precalculus 2e §10.2 The Hyperbola](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)。该来源用于核对标准式、焦点、渐近线及焦点距离差，不用于中国教材年级映射。主题为 `draft`、`lastReviewed=null`；教材模块/年级映射与教师、学科人工审核尚未完成。Vitest 159 个文件/1000 项全部通过、根路径 Production 构建通过；完整根路径生产预览 E2E 350/350、双曲线本地专项 6/6 通过。自动测试不代替人工学科审核。

Cloudflare Pages **Production** 部署 `af784a89-51ca-4de4-aa92-25511fda83bb`，分支 `main`，本地构建源提交 `410e99c942b04cf09f3d2db56fd3a0c0b0c7a30a`，推送至公开仓库 `sincalaway/MathPhysics-3D`。正式域名 [主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)与[部署别名主题页](https://af784a89.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)各 6/6 项线上 Chromium 专项通过（0 失败）。两端 HTML、主 JS、双曲线动画 JS 共六次 GET 均 HTTP 200，且 SHA-256 与本地根路径构建一致：HTML `30c5d18ac6371ae51bc43cb38383a1fabf6167bea03099a2afe202cb522bbbcf`；主 JS `f41e8054fdb967ba0df925d3845b01fa95812d8e2e73dee27f06056c9894fd41`；动画 JS `24744723fee823b639c97e115f9298a3bf7c50d09abb03f59c66b4ead83ea44e`。上述自动化不替代真机触控、屏幕阅读器或教师/学科人工审核。

# 公式审核清单
## 已发布：高中数学椭圆标准方程与焦点
对 a≥b>0、中心在原点且坐标轴与长短轴平行的标准位置椭圆，水平式为 x²/a²+y²/b²=1，焦点 F₁=(−c,0)、F₂=(c,0)；竖直式为 x²/b²+y²/a²=1，焦点 F₁=(0,−c)、F₂=(0,c)。两者均有 c²=a²−b²，椭圆定义给出 PF₁+PF₂=2a。演示固定 a=5、b=1…5；b=a 时 c=0、焦点重合，曲线是半径 a 的圆。范围不包含平移、旋转或一般式配方。

数学关系参考 [OpenStax Precalculus 2e §10.2 The Ellipse（LibreTexts 镜像）](https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.02%3A_The_Ellipse)；教育部普通高中课程标准通知仅作课程背景，未证明教材版本、模块或年级映射。实现用参数式描点，以数值计算核验焦点距离和；测试覆盖两种方向、b=1 焦距边界、b=a 圆边界和两焦点距离和。主题仍为 `draft`、`lastReviewed=null`，教师/学科审核待完成。

严格 TypeScript、Vitest 157 文件/990 项、根路径 Production 构建、完整生产预览 Chromium E2E 344/344 均通过；椭圆本地、正式域名及部署别名线上专项各 6/6。

## 已发布：高中数学复数的代数形式与复平面
关系记录：`i²=−1`；`z=a+bi`（`a,b∈R`）；`Re(z)=a`，`Im(z)=b`（虚部是系数 `b`，不是 `bi`）；复平面点为 `(a,b)`；共轭 `z̄=a−bi`；模长 `|z|=√(a²+b²)`，且 `z·z̄=|z|²`。分类条件分别为 `a=b=0`（零）、`b=0,a≠0`（纯实）、`a=0,b≠0`（纯虚）和 `a≠0,b≠0`（一般复数）。默认 `3+4i` 对应 `(3,4)`、共轭 `3−4i`、模长 5。整数滑块 −5 至 5 和 SVG 图窗仅为交互演示范围，不限制实数系数的一般定义；非整数结果以“≈”标示。

数学关系参考 [OpenStax College Algebra 2e §2.4 Complex Numbers](https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers) 与 [OpenStax Precalculus 2e §8.5 Polar Form of Complex Numbers](https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers)。教育部普通高中课程标准通知只作课程背景，未证明教材版本、模块或年级映射。该记录为 `draft`、`lastReviewed=null`，教师/学科审核待完成。严格 TypeScript、Vitest 155 文件/978 项、根路径构建、完整生产预览 E2E 338/338 均通过；复数专项本地及线上两端各 4/4。

功能提交 `80731a973e735ac7224b92bdabf79bfab787103f` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `3e4351f7-e0be-4693-8e90-adef189ef9b5`、源提交 `80731a9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-complex-plane)，[部署别名主题页](https://3e4351f7.mathphysics-3d.pages.dev/#/topic/senior-complex-plane)）；两端 HTML、主 JS、复数动画 JS 共六个 GET 均 HTTP 200，SHA-256 与本地构建一致：HTML `ce775a95bbb6cf2602caccd67360e682049a3eef7f6003863ab640d33674361f`；主 JS `bae962abdd1528dcf1b3c21ed37a1feb501e4841e8d171800f3f4e6384aa58eb`；动画 JS `0d942cf08cde945f210de2c8984d82c82454142d0f60136b1f459030b9264696`。

## 已发布：高中数学平面向量数量积
记录的核心关系为 `u=(a,b), v=(c,d), u·v=ac+bd`；当 u、v 均非零时，`u·v=|u||v|cosθ`，夹角 θ∈[0°,180°]，并有 `|u|=√(a²+b²)`、`|v|=√(c²+d²)`。若两向量非零且点积为 0，则 θ=90°、两向量垂直；零向量仍适用分量点积公式，但角度关系无定义，不能用点积为零单独宣称垂直。实现对计算 arccos 的浮点比值裁剪到 [−1,1]；演示整数输入的共线边界用二维行列式判别，避免舍入误判；近似读数明确写“≈”。
数学来源：[OpenStax Precalculus 2e · Vectors](https://openstax.org/books/precalculus-2e/pages/8-8-vectors)；[OpenStax Calculus Volume 3 · The Dot Product](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product)。[教育部高中课程标准印发通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)仅提供课程背景，不作为教材模块/年级映射或学科审核证明。主题仍为 `draft`、`lastReviewed=null`；尚待教师/学科专家复核。严格 TypeScript、Vitest 153 文件/965 项、根路径构建和完整生产预览 Chromium E2E 334/334 通过。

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

## 最新工程键盘回归：竖直上抛下降阶段主题公式未改

仅新增 `e2e/junior-vertical-upward-descent-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；用键盘推进至下降中点和返回抛出高度端点，检查下降时间与总时间、位移、有符号负速度、向下速度箭头及 SVG 可访问描述，并以 Home/End 覆盖初速度和重力加速度边界；另一流程覆盖 Enter/Space 播放暂停、键盘调速和恢复默认参数。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 319/319 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b8a815b02fa8256d1acab3e3a887a90492358a49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3f9f0db1-de3e-4ab4-86cb-0bb9b2913a61`，环境 Production、分支 `main`、源提交 `b8a815b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)、[部署别名主题页](https://3f9f0db1.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：竖直上抛主题公式未改

仅新增 `e2e/junior-vertical-upward-throw-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；以键盘操作两参数并覆盖低/高边界，检查最高点时间、高度、零速度、仍向下的加速度、速度箭头消失、重力箭头方向及 SVG 可访问描述；另一流程覆盖 Enter/Space 播放暂停、键盘调速、最高点讲解进度及参数重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 317/317 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `dfca5c89e5ab6b57fe5b822e4f8e41cb7e305c82` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9de3e532-0bd1-4c7c-b855-5b1f6025cf43`，环境 Production、分支 `main`、源提交 `dfca5c8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)、[部署别名主题页](https://9de3e532.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：竖直自由落体主题公式未改

仅新增 `e2e/junior-free-fall-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、讲解速度、进度、目标下落时间滑块的 Tab 顺序；用方向键及 Home/End 操作时间和进度，验证从 2.1 s 到 4 s、讲解 4/4、当前下落距离 78.4 m、速度 39.2 m/s、SVG 可访问描述与向下箭头/位置同步，并覆盖 0 s 时零距离、零速度及速度箭头不存在；另一流程覆盖 Enter/Space 播放暂停、键盘调速和回到 2 s 默认值。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 315/315 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8ecba69210faf16143bda14195f144547a7d0d49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d5c4a22c-230a-4c6a-8224-23ac3b376634`，环境 Production、分支 `main`、源提交 `8ecba69`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-free-fall)、[部署别名主题页](https://d5c4a22c.mathphysics-3d.pages.dev/#/topic/junior-free-fall)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：重力与质量主题公式未改

仅新增 `e2e/junior-gravity-weight-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和现有播放、重置、速度、进度、质量滑块的 Tab 顺序；以方向键和 Home/End 操作质量滑块，检查同一物体在地球与月球上的质量保持一致、两处重力读数随质量同步变化、SVG 可访问描述和重力条形比例，覆盖 1 kg 与 10 kg 端点；另一流程覆盖 Enter/Space 播放暂停、键盘调速、4/4 讲解进度和默认值重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 313/313 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `71c137e25e15e275c529c5078caacc6e702fa99c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e6e58572-a9d8-44d6-9b41-66f004a2d9a4`，环境 Production、分支 `main`、源提交 `71c137e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)、[部署别名主题页](https://e6e58572.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：牛顿第三定律主题公式未改

仅新增 `e2e/junior-newtons-third-law-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出、受力图可用方向键横移以及播放、重置、讲解速度、进度和力值滑块的 Tab 顺序；键盘将相互作用力从默认 20 N 调至 21 N、50 N 和 0 N，检查两力分别作用于 A、B、等大反向的读数与箭头、零力时箭头消失及 SVG 可访问名称；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和默认值重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 311/311 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8db6161a1670f5a60b009c5225ad88bf09212a13` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `75ff6286-fad1-4172-919b-832d97178781`，环境 Production、分支 `main`、源提交 `8db6161`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)、[部署别名主题页](https://75ff6286.mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：静摩擦力主题公式未改

仅新增 `e2e/junior-static-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无横向溢出及质量、静摩擦因数、水平外力和方向控件的 Tab 顺序；用键盘调至最大参数，检查支持力 49 N、静摩擦上限 58.8 N、外力超限时不显示响应箭头、回到 58.8 N 的临界状态及 58.7 N 的静止平衡，验证力方向和 SVG 可访问名称同步；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和参数重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 309/309 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `03d383d81a83f0cdf5085a385138809ba8e0857d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b4f82ffd-9b97-42e3-a1b8-0904c22cc9bd`，环境 Production、分支 `main`、源提交 `03d383d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)、[部署别名主题页](https://b4f82ffd.mathphysics-3d.pages.dev/#/topic/junior-static-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：动摩擦力主题公式未改

仅新增 `e2e/junior-kinetic-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验页面无横向溢出及质量、动摩擦因数和滑动方向控件的 Tab 顺序；键盘调参并反转方向，检查正压力、摩擦力大小/方向、力箭头和 SVG 可访问名称同步，覆盖零摩擦无箭头边界；另一流程覆盖讲解进度端点、Enter/Space 播放暂停、速度控制和参数重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 307/307 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `02d1c1e0ead738fa58bf3845533f78c315d954c8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ccc87266-2580-4777-a96e-09fe0af4fdf1`，环境 Production、分支 `main`、源提交 `02d1c1e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)、[部署别名主题页](https://ccc87266.mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：定滑轮主题公式未改

仅新增 `e2e/junior-fixed-pulley-keyboard.pw.ts` 两项有界键盘回归：核对窄屏示意区和控件的实际 Tab 顺序、方向键横向查看，以及进度、质量和高度端点对用力、绳长、功读数与 SVG 可访问名称的联动；另一流程覆盖播放、暂停、讲解速度和重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 303/303 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `7830ccc6a5a7d1bca26e3bee7b192f70a473b10b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `71ac276b-18b1-469e-9e8e-3ff64e047072`，环境 Production、分支 `main`、源提交 `7830ccc`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)、[部署别名主题页](https://71ac276b.mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：大气压与托里拆利主题公式未改

仅新增 `e2e/junior-atmospheric-pressure-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、大气压强滑块和水银/等效水柱选项；键盘将压强调到 110 kPa 并切换液体，验证水银柱与等效水柱高度、读数和 SVG 可访问名称同步；另一流程以 Home/End 控制压强和讲解步骤，使用 Enter/Space 切换液体、播放暂停和恢复默认值。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。 未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 301/301 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8e88cb648c580b67ea04bc855ae9b01996006e32` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `688f2d05-f6d0-4aff-b82a-c3f279f58699`，环境 Production、分支 `main`、源提交 `8e88cb6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)、[部署别名主题页](https://688f2d05.mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：声音强度与分贝主题公式未改

仅新增 `e2e/junior-sound-intensity-level-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、参考声强级和观察距离；键盘调整参考级与距离端点，验证声强、分贝、波前半径及 SVG 可访问名称同步；在默认参考级下将距离加倍，核对声强变为四分之一及声强级读数，并检查讲解端点、Enter/Space 播放暂停和重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 299/299 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `12fab4f7810d3dbc7bb8ee78bbd424dc0c5f3e43` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c5bbfb-198c-41e4-b433-78fbc86cfd6e`，环境 Production、分支 `main`、源提交 `12fab4f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)、[部署别名主题页](https://76c5bbfb.mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：声波关系主题公式未改

仅新增 `e2e/junior-sound-wave-relation-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、讲解速度、进度、介质选择和声源频率的实际 Tab 顺序；键盘切换空气/淡水并调整频率端点，验证波速、频率、波长及 SVG 可访问名称同步；检查讲解步骤端点、Enter/Space 播放暂停和重置恢复默认介质及参数。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 297/297 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `2c9db7e8b5ba126f6d139d8552c541a5d49d399e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a0bee728-bf50-4abf-b38e-c835da20eb96`，环境 Production、分支 `main`、源提交 `2c9db7e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)、[部署别名主题页](https://a0bee728.mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：回声距离主题公式未改

仅新增 `e2e/junior-echo-distance-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、声音速度和回声往返时间的实际 Tab 顺序；用方向键调整参数并验证单程距离、往返总路程及 SVG 可访问名称同步；检查声脉冲去程/回程的进度位置、Home/End、Enter/Space 播放暂停和重置恢复默认参数。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 295/295 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `97876d0406c86830c6f5f29234c80bdd24be0c5b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f5b3c4c0-cac7-4d7c-8d6e-5ba546c4257d`，环境 Production、分支 `main`、源提交 `97876d0`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)、[部署别名主题页](https://f5b3c4c0.mathphysics-3d.pages.dev/#/topic/junior-echo-distance)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：弹簧弹性势能主题公式未改

仅新增 `e2e/junior-spring-elastic-potential-energy-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、劲度系数和形变量的实际 Tab 顺序；方向键调参后验证弹性势能、准静态外力功、弹簧力做功及 SVG 可访问名称；覆盖进度端点、Enter/Space 播放暂停和默认参数重置。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 293/293 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `66b1b250d5e259705a4e36979c535e2ee05c5bb5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3ff831c6-56e7-470d-867f-2dae8546a18e`，环境 Production、分支 `main`、源提交 `66b1b25`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)、[部署别名主题页](https://3ff831c6.mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：胡克定律主题公式未改

仅新增 `e2e/junior-hookes-law-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、劲度系数和目标位移；用方向键调参并验证弹簧恢复力读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置默认参数。 未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 291/291 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `a0e7e70816504f2321ef6c00b50343ba0de6f577` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `348c48cf-0413-4b69-baff-200a7a4f92a4`，环境 Production、分支 `main`、源提交 `a0e7e70`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-hookes-law)、[部署别名主题页](https://348c48cf.mathphysics-3d.pages.dev/#/topic/junior-hookes-law)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：固体线膨胀主题公式未改

仅新增 `e2e/junior-linear-thermal-expansion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、材料选择、初始长度和温度变化；用方向键调参后验证线膨胀量、末长读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置恢复。 未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 289/289 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `fa1623106cd06624b662a9733c9de05cd515722f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c9977923-dcfb-4eaa-8a18-bb36f6318aa8`，环境 Production、分支 `main`、源提交 `fa16231`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)、[部署别名主题页](https://c9977923.mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：熔化潜热主题公式未改

仅新增 `e2e/junior-latent-heat-of-fusion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度和初始冰质量；方向键调节速度、进度和质量后验证潜热读数、推导步骤及 SVG 可访问名称；覆盖 Home/End 进度端点、Enter/Space 播放暂停和重置恢复。 未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 287/287 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `39da61b077965a0a375968c90a98558c2cdd9891` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `8014e96e-25ed-4ce5-9dd9-f48a12c78b81`，环境 Production、分支 `main`、源提交 `39da61b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)、[部署别名主题页](https://8014e96e.mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：热平衡与混合主题公式未改

仅新增 `e2e/junior-thermal-equilibrium-mixing-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度及四个热平衡参数控件；方向键调节质量和温度后验证共同温度、热量读数及 SVG 可访问名称；覆盖进度端点、推导步骤与公式、Enter/Space 播放暂停和重置恢复。 未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 285/285 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b989bd18d99a927becaa8b3d0c3bad6afaf09352` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c26f51f1-d000-4ba0-b507-df2c2218e2d3`，环境 Production、分支 `main`、源提交 `b989bd1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)、[部署别名主题页](https://c26f51f1.mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：比热容与温度变化主题公式未改

仅新增 `e2e/junior-specific-heat-temperature-change-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、材料按钮、质量与升温参数的 Tab 顺序；键盘切换材料及调参后验证传入能量读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 283/283 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `9faf19b22148acaa40f6abc00741d38e6aeecf10` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `156d0702-3084-4dee-b839-490540ece075`，分支 `main`、源提交 `9faf19b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)、[部署别名主题页](https://156d0702.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：焦耳热主题公式未改

仅新增 `e2e/junior-joule-heating-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电流、电阻与持续时间的 Tab 顺序；方向键调参后验证电阻耗散功率、热量与 Wh 读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 281/281 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `910b5fd777a77bc5ccd5c76d86f3e4d68d546e49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `2e6e7bbf-01f3-422a-bce3-43a8189004fa`，分支 `main`、源提交 `910b5fd`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-joule-heating)、[部署别名主题页](https://2e6e7bbf.mathphysics-3d.pages.dev/#/topic/junior-joule-heating)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：混联电路主题公式未改

仅新增 `e2e/junior-mixed-series-parallel-circuit-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电压与三只电阻的 Tab 顺序；方向键调参后验证并联等效电阻、总电阻、电流读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 279/279 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `ffcfd2fae09c30de014306ab7b408cffa751be85` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ea04fcc0-b633-43cd-8b79-213040a32c83`，分支 `main`、源提交 `ffcfd2f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)、[部署别名主题页](https://ea04fcc0.mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：凹透镜成虚像主题公式未改

仅新增 `e2e/junior-diverging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、有符号焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证有符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 277/277 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `13238a58b87ce839725be08bd6d61d0dce1f71de` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `32281258-3b31-447f-9b19-97f062db1b3d`，分支 `main`、源提交 `13238a5`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)、[部署别名主题页](https://32281258.mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：凸透镜成虚像主题公式未改

仅新增 `e2e/junior-converging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证带符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 275/275 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `0dd8ab9993a5c57b21c1538e6cec554ed9d3e95c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8ccb4dd-8bcf-45ef-95f4-784e5b5d811c`，分支 `main`、源提交 `0dd8ab9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)、[部署别名主题页](https://e8ccb4dd.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：凸透镜成实像主题公式未改

仅新增 `e2e/junior-converging-lens-real-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证像距、带符号像高和放大率读数、成像分类及图示可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置恢复。未修改公式、物理模型或其适用条件，未新增公式审核结论；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 273/273 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b69671b647ca40bce16c0ffde06f66acdb86efc5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `dae05ef0-0a63-438c-8c3f-6638c2d7fe5c`，分支 `main`、源提交 `b69671b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)、[部署别名主题页](https://dae05ef0.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：平面镜成像主题公式未改

仅新增 `e2e/junior-plane-mirror-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、物距和物高的 Tab 顺序及焦点可见性；用方向键调整物像距离/高度并核对读数及 SVG 可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置后恢复默认参数。项目仍为 86 条结构化记录、其中初中物理 44 条；未新增公式审核结论；未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 271/271 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f31d7600430271cb2e1a0e6fccfbe1c2755825e1` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `87899ae8-4174-48a0-896d-ea1cfe0648ce`，环境 Production、分支 `main`、源提交 `f31d760`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)、[部署别名主题页](https://87899ae8.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：折射主题公式未改

仅新增 `e2e/junior-refraction-keyboard.pw.ts` 两项有界键盘回归：覆盖折射率与入射角控件的 Tab 顺序、方向键调参及折射读数/SVG 可访问名称联动；检查全反射、法线入射、讲解进度端点、播放暂停和重置。项目仍为 86 条结构化记录、其中初中物理 44 条；未新增公式审核结论；未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 269/269 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `38854abb0068bcf9405ae364bebf05b589a1bb87` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a61e5a7f-7ebd-4dd0-acbd-e6932245c6ee`，环境 Production、分支 `main`、源提交 `38854ab`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-refraction)、[部署别名主题页](https://a61e5a7f.mathphysics-3d.pages.dev/#/topic/junior-refraction)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 更早批次：初中物理直流电路中的电功率与电能键盘回归

仅新增 `e2e/junior-electric-power-energy-keyboard.pw.ts` 两项有界键盘回归：按 Tab 顺序以方向键调整电压、电阻与时间，核对电流、功率、电能、J/Wh/kWh 换算及 SVG 可访问读数；另覆盖讲解进度端点、速度、播放/暂停和参数重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 267/267 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `3b54f3cdc33355c2d5f1ed5be24831d7d914e051` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `257d63ac-8062-45ff-b00a-705adfe13ef0`，环境 Production、分支 `main`、源提交 `3b54f3c`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-electric-power-energy)、[部署别名主题页](https://257d63ac.mathphysics-3d.pages.dev/#/topic/junior-electric-power-energy)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批工程键盘回归：连通器静液压强关系式未变

仅为既有 `junior-communicating-vessels` 新增两项键盘 E2E，未修改 `Δp=ρgh`、同一水平面静液压强相等及 `hA=hB` 的条件、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 265/265 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f47359d7feb63585dda9164eef31e93db7d4cacd` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ab51d1a1-424d-47af-9e9e-fe386f4cd0eb`，环境 Production、分支 `main`、源提交 `f47359d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)、[部署别名](https://ab51d1a1.mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：物体漂浮与悬浮平衡关系式未变

仅为既有 `junior-floating-equilibrium` 新增两项键盘 E2E，未修改浮力、重力与平衡条件、公式适用条件、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 263/263 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `60b081634fec418b8a2657c8a995263e67e9f6f8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c2d2eb97-937a-41c2-be36-f09c289de3f7`，环境 Production、分支 `main`、源提交 `60b0816`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)、[部署别名](https://c2d2eb97.mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：物体浮沉条件关系式未变

仅新增既有 `junior-object-buoyancy-condition` 两项键盘 E2E，未修改 `F合=F浮−G=(ρ液−ρ物)gV`、完全浸没和静止释放条件、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 261/261 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `05585aeb8c900774b26b16052cee5eed6b6ff3e8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ddf18fc9-306d-49a2-b2a2-c7cafa9a5ae7`，环境 Production、分支 `main`、源提交 `05585ae`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)、[部署别名主题页](https://ddf18fc9.mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)），复用 152 个既有文件、本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：固体压强关系式未变

仅新增既有 `junior-solid-pressure` 两项键盘 E2E，未修改 `p=F⊥/S`、面积单位换算、适用条件、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 259/259 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `963299ac33246827c6f985bf0ad17151b75247e6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e325c3e5-4059-4ce4-9239-1083340e3bb3`，环境 Production、分支 `main`、源提交 `963299a`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)、[部署别名主题页](https://e325c3e5.mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)），复用 152 个既有文件、本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：动滑轮关系式未变

仅新增既有 `junior-movable-pulley` 两项键盘 E2E，未修改 `2T=G`、`F=T=G/2`、`s_rope=2h`、`W_in=F(2h)=Gh` 或理想模型 `η=100%`，未改适用条件、动画/物理模型或示例，也未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 257/257 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。提交 `92f288913cd76628cf0e6950564f7a877670aad2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9f14172f-59a5-403f-8cb9-5a6ae5379b64`，环境 Production、分支 `main`、源提交 `92f2889`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)、[部署别名主题页](https://9f14172f.mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：机械效率公式未变

仅新增既有 `junior-mechanical-efficiency` 两项键盘 E2E，未修改 `F=Gh/s+R`、`W_in=Fs`、`W_useful=Gh`、`W_loss=Rs`、`η=W_useful/W_in×100%`、适用条件、模型或示例；未新增学科审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 255/255 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `94ae032a12c860dec3951a3b53809be2352e3a2d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `72bfd909-b450-41fd-975b-162babf6732b`，环境 Production、分支 `main`、源提交 `94ae032`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)、[部署别名主题页](https://72bfd909.mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：牛顿第二定律关系未变

仅新增既有 `junior-newtons-second-law` 两项键盘 E2E，未修改 `F_net=F_R−F_L`、`a=F_net/m`、适用条件、动画/物理模型或示例；未新增学科审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 253/253 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `3b402f17dabcf89cb8e2b1857fef062566f22781` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c859a4-800d-4471-a8aa-2435278c8795`，源提交 `3b402f1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)、[部署别名主题页](https://76c859a4.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)），复用 152 个既有文件。自动化不等同真机、读屏或人工学科审核。

## 上一批工程键盘回归：牛顿第一定律关系未变

仅新增既有 `junior-newtons-first-law` 两项键盘 E2E，未修改惯性参考系中合外力为零时速度保持不变、`F_net=F_R−F_L`、适用条件、动画/物理模型或示例；未新增学科审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 251/251 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `b18e28340090dcd40cfede1954cfea57518a4ff4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7613a3e3-d941-471a-9c69-1cf4fed39a7e`，源提交 `b18e283`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)、[部署别名](https://7613a3e3.mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)），复用 152 个既有文件。自动化不等同真机、读屏或人工学科审核。

## 工程键盘回归：机械功率公式未变

仅新增既有 `junior-mechanical-power` 两项键盘 E2E，未修改 `W=Fs`、`P_avg=W/Δt=Fs/Δt`、非零力与位移同向及正时间间隔的适用条件、零边界、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 249/249 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `06e4fb953491ca85fe01dc196b7af9e5b7d3431d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f41bd4df-1f4c-4991-a1a2-ed423c0cbe97`，源提交 `06e4fb9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)、[部署别名](https://f41bd4df.mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)），复用 152 个既有文件。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 工程键盘回归：机械功公式未变
仅新增既有 `junior-mechanical-work` 两项键盘 E2E，未修改 `W=Fs`、同向恒力与直线位移的适用条件、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 247/247 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `da2e54d6c324eaaa5fa09374e4544095e1a9b293` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b3a2f566-1bd1-45ba-a013-210b4a39f194`，源提交 `da2e54d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)、[部署别名](https://b3a2f566.mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)），复用 152 个既有文件。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 工程键盘回归：杠杆平衡公式未变
仅新增既有 `junior-lever-balance` 两项键盘 E2E，未修改 `τ左=F₁l₁`、`τ右=F₂l₂`、`τ净=F₁l₁−F₂l₂`、`F₁l₁=F₂l₂`、其适用条件、动画/物理模型或示例；未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

## 工程键盘回归：液体压强公式未变
仅新增既有 `junior-liquid-pressure` 三项键盘 E2E，未修改 `Δp=ρgh`、`p=p₀+ρgh`、既有适用条件、模型或示例，也未新增公式审核结论。主题保持 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 243/243 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `6d57abf609b63ddd5e35e36092f838353ff7d50c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6f52c6fb-4d2a-4496-aad5-39b9d54914dd`，源提交 `6d57abf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)、[部署别名](https://6f52c6fb.mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 工程键盘回归：阿基米德原理公式未变
仅新增既有 `junior-archimedes-buoyancy` 三项键盘 E2E，未修改 `F浮=G排=ρ液gV排`、既有适用条件、模型或示例，也未新增公式审核结论。主题保持 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 240/240 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `5fbaabf495a93aae8d402c6518b9f85fae4bb3ff` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `677143fc-021a-402d-857b-4f116fdca67e`，源提交 `5fbaabf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)、[部署别名](https://677143fc.mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 工程键盘回归：串并联电路公式未变
仅新增既有 `junior-series-parallel-circuit` 三项键盘 E2E，未修改串并联电阻、电压、电流的既有公式、适用条件、模型或示例，也未新增公式审核结论。主题保持 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 237/237 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `2fb0423f7f3c70529aa84182db2fd4f23b84c813` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `058e7b80-ba19-42eb-b0cc-0848b067cfef`，源提交 `2fb0423`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)、[部署别名](https://058e7b80.mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)），沿用 152 个既有文件。既有 Zod 注释及大分块警告保留；自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 工程键盘回归：欧姆定律公式未变
仅新增既有 `junior-ohms-law` 三项键盘 E2E；`I=U/R`、既有适用条件、模型和示例未改，也未新增公式审核结论。主题保持 `draft`、`lastReviewed=null`，课程映射和人工学科审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 234/234 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `c6b53a61d4adf624680484dfaeeab4c576c4a470` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6da5fef8-eef1-4c9a-80f4-2f42e078ef22`，源提交 `c6b53a6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-ohms-law)、[部署别名](https://6da5fef8.mathphysics-3d.pages.dev/#/topic/junior-ohms-law)），沿用 152 个既有文件。部署时存在未跟踪的下一批测试和临时线上配置，构建在该测试创建之前完成，应用产物未改。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 工程键盘回归：平面镜反射公式未变
仅为既有初中物理 `junior-plane-mirror-reflection` 增加三项键盘 E2E；未修改 `θᵢ=θᵣ`、两角相对法线测量的条件、模型或示例，也未新增公式审核结论。主题保持 `draft`、`lastReviewed=null`，课程映射及人工学科审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 231/231 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `bad3ce44dc6240a15a621782d2d120391158662d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `bedef53f-80c3-40c9-bf3e-2e291cbd653a`，源提交 `bad3ce4`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)、[部署别名](https://bedef53f.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)），沿用 152 个既有文件。自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 工程键盘回归：密度公式未变
本批仅为既有初中物理 `junior-density` 增加三项键盘 E2E；未修改密度关系 `ρ=m/V`、排水法测体积读数关系、适用条件、物理模型或示例数值，也未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 228/228 通过；密度专项本地、正式域名与部署别名各 3/3。测试提交 `930c85c6efc7230744dae9c061a369a4141e1ab2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8309503-3881-4e31-b322-b9972a3325cf`（源提交 `930c85c`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-density)、[部署别名](https://e8309503.mathphysics-3d.pages.dev/#/topic/junior-density)），两处 HTTP 200。此批仅测试/文档变更，Production 沿用 152 个既有文件、无新文件；自动化不等同真实设备键盘、辅助技术/屏幕阅读器或人工学科审核。

## 上批工程键盘回归：平抛公式未变
本批仅为既有高中物理 `senior-horizontal-projectile` 增加三项键盘 E2E；未修改 `x=v_0t`、`y=h_0-\frac{1}{2}gt^2`、`v_y=-gt`、公式适用条件、模型或算例，也未新增公式审核结论。主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 225/225 通过。提交 `8cc8c19af7a86010113f93d1d267df3da550a4d6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4e43623f-6b07-4943-9f1b-84664565a325`，源提交 `8cc8c19`。正式域名与[部署别名](https://4e43623f.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)线上专项各 3/3、HTTP 200。自动化不等同真实设备键盘、辅助技术/屏幕阅读器或人工学科审核。

## 工程键盘回归：匀强电场公式未变
本批仅为既有高中物理 `senior-uniform-electric-field-particle-motion` 新增三项键盘 E2E；未修改 `\vec F_e=q\vec E`、`a_y=qE/m`、`x=v_0t`、`y=qEt^2/(2m)`、`v_y=qEt/m`、公式适用条件、物理模型或算例，也未新增公式审核结论。主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 222/222 通过。提交 `8107c5f175114b9a16c2ba8ca6df7da24bf7008d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4ae91372-e63d-443a-8bae-a8540d283a7c`，源提交 `8107c5f`。正式域名与[部署别名](https://4ae91372.mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)线上键盘专项各 3/3、HTTP 200。自动化不等同真实设备键盘、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 本批数值复核：高中一维完全非弹性碰撞的动能减少
令 `M=m₁+m₂`，系统净外冲量可忽略且两物体粘连时，`v_f=(m₁u₁+m₂u₂)/M`。由 `Kᵢ=½(m₁u₁²+m₂u₂²)`、`K_f=½Mv_f²` 得：

`ΔK=Kᵢ−K_f=½[m₁u₁²+m₂u₂²−(m₁u₁+m₂u₂)²/M]=½[m₁m₂/M](u₁−u₂)²=½μ(u₁−u₂)²`，其中 `μ=m₁m₂/(m₁+m₂)>0`。故对正质量 `ΔK≥0`，且仅当 `u₁=u₂` 时为零；这里比较的是两物体系统的总平动动能，不把动能减少说成总能量消失。

默认 `m₁=2 kg、m₂=3 kg、u₁=+6 m/s、u₂=+1 m/s`：`v_f=+3 m/s`、`μ=1.2 kg`，`Kᵢ=37.5 J`、`K_f=22.5 J`，差值 `15 J`；相对速度式也给 `½×1.2×(6−1)²=15 J`。同速边界取 `u₁=u₂=+2 m/s` 时 `v_f=+2 m/s`，`Kᵢ=K_f=10 J`，所以 `ΔK=0 J`；该边界没有相对运动，不表示正在发生真实碰撞。

来源：[OpenStax《College Physics 2e》§8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)支持完全非弹性碰撞的粘连条件及碰前后动能比较；[§8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum)支持系统动量守恒条件。约化质量形式是本页根据共同速度与动能定义推导的等价式，不声称 §8.5 原文直接印有该恒等式。主题保持高中物理 `draft`、`lastReviewed=null`；课程模块、教材版本及学科审核待核。

严格 TypeScript 检查通过；Vitest 151 个文件/953 项通过；根路径 Production 构建、完整生产预览 Chromium E2E 200/200 通过。代码提交 `17b6fd52221d7ddba3cd9afffab91c1c7cec4616` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ffbdd2be-914d-46a6-b73c-85bceb1c66d9`，源提交一致。正式域名和[部署别名](https://ffbdd2be.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上碰撞专项均 3/3 通过，核对默认 `ΔK=15 J`、窄屏公式/能量卡与同速 `ΔK=0 J` 边界。自动化只说明实现与数值一致，不代表课程映射、真机读屏或人工学科审核。

## 工程键盘可访问性回归：碰撞公式与数值未变
本批只为既有完全非弹性碰撞页的范围滑块补充键盘焦点可见样式，并验证 Tab 顺序、方向键、按钮 Enter/Space 及窄屏图横移；未修改 `ΔK=Kᵢ−K_f=½μ(u₁−u₂)²`、任何公式适用条件或算例数值，也未新增公式审核结论。主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射和人工学科审核待核。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 204/204 通过。代码提交 `bb30e5b04e96e5171d2cd85bc3cc63820b23c812` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d708c842-6a84-4f87-8d46-aa70c99f6b65`（源提交 `bb30e5b`）。正式域名与[部署别名](https://d708c842.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上专项各 1/1 通过。自动化不等同真实键盘设备、辅助技术/读屏或人工学科审核。

## 工程键盘可访问性回归：冲量公式未变
本批只增加既有高中物理 `senior-impulse-momentum-1d` 的键盘端到端回归，覆盖共享控制器、滑块 Tab/方向键、播放与重置按钮键盘激活，以及窄屏示意图横移；未修改 `J=F_avgΔt=Δp=m(v_f−v_i)`、`p=mv`、末速度关系、公式适用条件或示例数值，也未新增公式审核结论。主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射和人工学科审核待核。

严格 TypeScript 与根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 207/207 通过。提交 `16f0d10` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e68e98bb-a4f1-408d-bd90-4685f0b0bec8`。正式域名与[部署别名](https://e68e98bb.mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)线上键盘专项各 3/3 通过，HTTP 200 且无页面运行时错误。自动化不等同真实键盘设备、辅助技术/屏幕阅读器或人工学科审核。

## 工程键盘可访问性回归：弹性碰撞公式未变
本批只为既有高中物理 `senior-elastic-collision-1d` 增加键盘端到端回归；未修改动量守恒、总平动动能守恒、相对速度反向关系、碰后速度关系、适用条件或算例，也未新增公式审核结论。主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 210/210 通过。测试提交 `49899a2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `0e400435-0e43-4592-90b4-b2c4afff346d`，源提交 `49899a2`。正式域名与[部署别名](https://0e400435.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)线上键盘专项各 3/3 通过。自动化不等同真实键盘设备、辅助技术/屏幕阅读器或人工学科审核。

## 工程键盘可访问性回归：机械能公式未变
本批仅为既有高中物理 `senior-mechanical-energy-conservation` 增加键盘端到端测试；未修改 `Eₚ=mgh`、`Eₖ=½mv²`、无空气阻力/摩擦时的 `Eₚ+Eₖ=mgh₀`、速度关系、适用条件或算例，也未新增公式审核结论。主题仍为 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 213/213 通过。测试提交 `c432080` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `125106af-a6e3-4ae7-be33-e5d28ed422ae`，源提交 `c432080`。正式域名与[部署别名](https://125106af.mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)线上键盘专项各 3/3 通过。自动化不等同真实键盘设备、辅助技术/屏幕阅读器或人工学科审核。

## 工程键盘可访问性回归：高中牛顿第二定律公式未变
本批只为既有高中物理 `senior-newton-second-law` 增加三项键盘端到端测试；未修改 `Fₙₑₜ=ma`、静止起始条件下的 `v=at` 与 `Δx=at²/2`、公式适用条件、模型或算例，也未新增公式复核结论。主题继续为高中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 216/216 通过。测试提交 `222cd72` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `5bc4b977-af6b-4d0a-a4e7-51a2abd50794`，源提交 `222cd72`。正式域名与[部署别名](https://5bc4b977.mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)线上键盘专项各 3/3、HTTP 200。自动化不等同真实设备键盘、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 工程键盘可访问性回归：匀速圆周运动公式未变
本批只为既有高中物理 `senior-uniform-circular-motion` 增加三项键盘端到端测试；未修改 `a_c=v²/r=ω²r`、`F_c=ma_c=mv²/r`、`ω=v/r`、`T=2πr/v (v>0)`、公式适用条件、模型或算例，也未新增公式审核结论。主题继续为高中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

严格 TypeScript、根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 219/219 通过。提交 `5806a57795e04e92c2f0230a34324a55b5fd0f24` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7aec2c9e-3224-442e-887d-4a78db492fdc`，源提交 `5806a57`。正式域名与[部署别名](https://7aec2c9e.mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)线上键盘专项各 3/3，HTTP 200。自动化不等同真实设备键盘、辅助技术/屏幕阅读器或人工学科审核。

## 上一批工程可访问性合同：物理公式未变
仅为既有完全非弹性碰撞主题的公式卡和动态读数补充 ARIA 合同及自动化测试；不改变 `ΔK=Kᵢ−K_f=½μ(u₁−u₂)²`、适用条件、示例数值或课程审核状态。主题仍为高中物理 `draft`、`lastReviewed=null`。严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建与生产预览 Chromium E2E 201/201 通过；提交 `bc13be6c266e26e9f66e50625a1bddfd340299c4` 已推送，Cloudflare Pages Production 部署 `447eb4cd-6dd8-4aac-ac88-81d2d61f9f8e`。正式域名与部署别名碰撞专项各 4/4 通过。自动化 DOM 合同不等同真实读屏或学科审核。

## 上一批数值复核：高中一维完全非弹性碰撞的动量变化与冲量
取向右为正。对碰后粘连的两物体，若系统净外冲量可忽略，则共同速度 `v_f=(m₁u₁+m₂u₂)/(m₁+m₂)`，总动量守恒。默认 `m₁=2 kg、m₂=3 kg、u₁=+6 m/s、u₂=+1 m/s`，有 `v_f=+3 m/s`；`Δp₁=m₁(v_f−u₁)=−6 kg·m/s`，`Δp₂=m₂(v_f−u₂)=+6 kg·m/s`，故 `Δp₁+Δp₂=0`。一般地，`Δp₁+Δp₂=(m₁+m₂)v_f−(m₁u₁+m₂u₂)`，等于系统总动量变化。

动量定理分别适用于每个物体：其净冲量 `J_net,i=Δp_i`。若要把 `Δp_i` 解释为碰撞相互作用冲量，还须该物体所受其他外力冲量可忽略。系统净外冲量可忽略是总动量守恒条件，不自动意味着每个物体的其他外力冲量都可忽略。`1 N·s=1 kg·m/s`。本例系统动能从 `K_i=½(2×6²+3×1²)=37.5 J` 降为 `K_f=½(2+3)×3²=22.5 J`，减少 `15 J`；动能不守恒并不违反动量守恒。

关系参考 [OpenStax《College Physics 2e》§8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)、[§8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 与 [§8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)。模型仍为高中物理 `draft`、`lastReviewed=null`；课程模块、教材版本与学科审核待完成。动画只对照理想化状态，不模拟接触、碰撞时间、实际力、形变或热声分配。

严格 TypeScript、Vitest 151 个文件/951 项、根路径 Production 构建和完整生产预览 Chromium E2E 200/200 通过；新增 320/390/1280 CSS px 公式实际边界回归。自动化数值一致性不等同于课程映射或学科审核。


## 显示修复复核：弹性碰撞公式的窄屏表达
曾部署的长主公式在 320 CSS px 视口溢出公式框并被隐藏裁切。侧栏现在展示两行核心关系 `Δp₁+Δp₂=0` 与 `ΔEₖ=0`：第一式依据碰撞期间系统净外冲量可忽略，第二式仅用于理想弹性碰撞的总平动动能守恒。完整个体关系 `Δpᵢ=mᵢ(vᵢ′−uᵢ)`、冲量定义及适用条件仍在页面推导和读数中；没有把各物体合冲量无条件等同于相互作用冲量。320/390/1280 CSS px 内容边界回归、Vitest 151/948、严格 TypeScript、根路径构建及完整生产预览 E2E 199/199 通过。代码提交 `43cca49` 部署至 Cloudflare Pages Production，ID `b311e906-8bd9-4706-8406-a9c4288d2684`；正式域名与别名弹性碰撞/冲量专项各 7/7 通过。该工程修正不构成课程映射或人工学科审核。

## 上一批数值复核：高中一维冲量与动量变化
取向右为正，单个物体质量 `m>0` 且恒定，初速度为 `v_i`，正时长区间内平均合外力为带符号的 `F_avg`。初动量 `p_i=mv_i`；冲量 `J=F_avgΔt`，并由动量定理 `J=Δp=p_f−p_i=m(v_f−v_i)` 得 `p_f=p_i+J`、`v_f=v_i+J/m`。力—时间图中平均合外力矩形的带符号面积表示冲量；不把平均值表述为瞬时合力恒定。

默认例 `m=2 kg、v_i=−3 m/s、F_avg=+10 N、Δt=0.8 s`：`J=(+10)(0.8)=+8 N·s`，`p_i=2(−3)=−6 kg·m/s`，`p_f=−6+8=+2 kg·m/s`，`v_f=2/2=+1 m/s`。`1 N·s=1 kg·m/s`。零时长只作为退化边界，令 `J=0、Δp=0、v_f=v_i`；此时区间平均合外力不定义，不能用 `Δp/Δt` 反推。`F_avg=0` 只表示零冲量和动量不变，不代表物体静止。关系参考 [OpenStax《College Physics 2e》§8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)；记录为高中物理 `draft`、`lastReviewed=null`，课程模块、教材版本及学科审核待核。

本地验证通过：严格 TypeScript、Vitest 150 个文件/946 项、根路径 Production 构建、完整 Production 预览 Chromium E2E 198/198。代码提交 `e8ba78a` 已推送公开 `main`；Cloudflare Pages Production 部署 `d8101387-0591-4c3e-955f-ed93eabe58b8`，正式域名和部署别名线上专项各 3/3 通过。数值复核与自动化不构成课程映射或学科审核。

## 上一批数值复核：高中一维理想弹性碰撞
取向右为正，令两物体质量 `m₁,m₂>0`、碰前速度为带符号的 `u₁,u₂`，碰后速度为 `v₁′,v₂′`。若碰撞期间系统净外部冲量可忽略，则 `m₁u₁+m₂u₂=m₁v₁′+m₂v₂′`；再限于一维理想弹性碰撞，总平动动能满足 `½m₁u₁²+½m₂u₂²=½m₁v₁′²+½m₂v₂′²`。联立可得 `v₁′=((m₁−m₂)u₁+2m₂u₂)/(m₁+m₂)`、`v₂′=(2m₁u₁+(m₂−m₁)u₂)/(m₁+m₂)`。

相对速度反向可由两式相减推出：动量式给出 `m₁(u₁−v₁′)=m₂(v₂′−u₂)`；能量式分解平方差后，除以非零动量差并约去质量，得到 `u₁+v₁′=v₂′+u₂`，因此 `v₁′−v₂′=−(u₁−u₂)`。若 `u₁=u₂`，没有相对接近速度，模型显式返回两物体原速度，避免数值误差。

-默认例 `m₁=2 kg、m₂=3 kg、u₁=+5 m/s、u₂=−1 m/s` 得 `v₁′=−2.2 m/s、v₂′=+3.8 m/s`；碰前后总动量均 `7 kg·m/s`，总平动动能均 `26.5 J`，相对速度由 `+6` 变为 `−6 m/s`。模型校验正质量、有限输入及计算溢出；它只对照已给定的前后状态，不检查几何接触/追及，不模拟碰撞时长、形变、旋转、声热或非理想能量损耗。关系参考 [OpenStax《College Physics 2e》§8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 与 [§8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension)；§8.4 指出现实宏观碰撞通常只是近似弹性，因此本主题严格作为理想化状态模型，不将总平动动能守恒推广到所有真实碰撞。记录为高中物理 `draft`、`lastReviewed=null`；课程模块、教材版本及学科审核待核。

本地验证通过：严格 TypeScript、Vitest 148 个文件/938 项、根路径 Production 构建、完整 Production 预览 Chromium E2E 195/195。提交 `fc87979` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `de28cba7-e37a-4252-adcb-6a415232858a`，源提交 `fc87979`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名](https://de28cba7.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。两处线上专项各 2/2 通过，核对草稿标记、碰后速度 `−2.2/+3.8 m/s`、总动量 `7 kg·m/s`、总平动动能 `26.5 J`、相对速度 `+6→−6 m/s`，未见页面错误。构建保留既有 Zod 注释与长方体 3D 分块警告；自动化数值复核不代表课程映射或学科审核。

## 历史批次公式复核：竖直上抛最高点后的下降（已正式部署）
以最高点为时间原点、向上为正，近地恒定重力且忽略空气阻力时 `a=−g`。设最高点后的时间为 `τ`，则 `h=hmax−½gτ²`、`v=−gτ`，定义域为 `0≤τ≤v₀/g`；终点 `h=0`（相对抛出位置）、`v=−v₀`。不含地面、碰撞或反弹。提交 `0284949` 与端点 E2E `5bfb0b0` 已推送；Vitest 147 个文件/927 项、严格类型检查、根路径构建及生产预览 E2E 187/187 通过；Cloudflare Pages Production 部署 `ce553227-8884-4802-b9e7-135dd7becb9b`，正式站和部署别名端点核验通过。记录为 `draft`、`lastReviewed=null`，自动化不代表课程/学科审核。

## 历史批次公式复核：竖直上抛至最高点（已正式部署）
向上取正，近地恒定重力且忽略空气阻力时，`a=−g`；代入恒加速度关系得 `v=v₀−gt`、`h=v₀t−½gt²`。最高点条件是 `v=0`，故 `t_apex=v₀/g`；代回位移式可得 `h_max=v₀²/(2g)`。默认 `v₀=20 m/s、g=9.8 m/s²`：`t_apex=20/9.8≈2.04 s`，`h_max=400/19.6≈20.41 m`。只适用于 `0≤t≤v₀/g` 的上升段；最高点速度归零但加速度仍为 `−g`，不代表地面位置，也不推出下降/碰撞模型。OpenStax College Physics 2e [§2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension)与[§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)用于关系核对；教育部课程标准仅作范围参考，年级、教材映射和学科审核待核。

实现提交 `21297a97e197444f74a59a21b3bc402e5c6ab404` 已推送公开 `main`；严格 TypeScript、Vitest 145 个文件/917 项、根路径 Production 构建、Production 预览 Chromium E2E 184/184 与正式站/部署别名线上检查均通过。Cloudflare Pages Production 部署 `57846b7b-fc6f-4270-b14c-f164073b3af8`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)、[部署别名](https://57846b7b.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)。记录仍为 `draft`、`lastReviewed=null`；自动化不代表课程映射或学科审核。

## 历史批次数值复核：小数乘整数十分位（已正式部署）
十分位模式令 `b=0`，`x=(100m+10a)/100`；`1.3×4=(130×4)/100=5.20`，最大示例 `9.9×9=(990×9)/100=89.10`。固定两位结果及参数范围仅为图示选择；不改变一般公式。实现提交 `12dc396a85a1912ffdac3cf9671f1dfe2625066b` 已推送，Vitest 900 项、根路径构建和生产预览 Chromium 178/178 通过；Cloudflare Pages Production 部署 `30342b6e-777b-432e-b185-007a398a9e43`，正式域名与部署别名线上专项各 2/2 通过。主题仍为 `draft`、`lastReviewed=null`；自动化不代替课程映射或学科审核。

## 最新复核记录：小数加法双十分位模式
`6.6+5.5=(660+550)/100=12.10`；补成 `6.60+5.50`，百分位 0+0=0，十分位 6+5=11 向个位进 1，个位 6+5+1=12 向十位进 1。双十分位最大 `9.9+9.9=19.80`，总体展示最大仍为 `9.99+9.99=19.98`。记录仍待课程和学科审核。
代码提交 `001fbcc137ed009046a38c423e917ceebe85b1a3` 已推送公开 `main`；以该代码构建的根路径产物经 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `dd7b057c-0836-494d-b25d-0f87fe279df9`。Dashboard 显示 `main`，未记录源提交；构建来源由本地确定。[正式加法主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://dd7b057c.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。严格 TypeScript、Vitest 140 文件/896 项、根路径构建和完整 Production 预览 Chromium E2E 178/178 通过。正式域名与别名的加减法专项各 4/4 通过：四种精度、双补零、滑块隐藏与恢复、算例、第六题、刷新、320/390/1265 px 与无页面错误。既有 Zod 注释及大分块警告保留；自动化不等于真机、触控、读屏、课程或学科审核。

## 最新复核记录：小数减法双十分位模式
`5.1−2.8=(510−280)/100=2.30`；补写为 `5.10−2.80`，百分位 0−0=0，十分位 1 不足减 8，从个位借一后得 3，个位 5−1−2=2。模型仍限 A≥B；课程映射与人工学科审核待核，`draft`、`lastReviewed=null`。
代码提交 `d0e5ed0` 已推送公开 `main`；从该代码构建的根路径文件通过 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `d65d1a46-1085-4860-b384-ebf540cd7547`。Dashboard 标识 `main`，未记录源提交；代码来源由本地构建确定。正式[主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)和[部署别名](https://d65d1a46.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)线上 Chromium 专项各 2/2 通过：四种精度、双补零、隐藏滑块与值恢复、`5.1−2.8=2.30`、A<B 防护、第六题、Hash 刷新、320/390/1265 px 布局及无页面错误。自动化不代表真机触控、读屏或课程/学科审核。

## 最新复核记录：小数减法 B 十分位混合模式
`5.13−2.8=(513−280)/100=2.33`；将减数补写为 `2.80` 后，百分位 `3−0=3`，十分位 `1` 不足减 `8`，从个位借 `1` 后 `1+10−8=3`，个位 `5−1−2=2`。此模式将 B 百分位按 0 计算，不改变一般减法公式；仍要求 `A≥B`，记录保持 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

代码提交 `3177ee7ce8ccc0e960af641e2011f93719ef09ef` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `95ddf4f0-c7d8-4c62-ab62-9d7c9be70cce`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)、[部署别名](https://95ddf4f0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)）。严格类型检查、Vitest 140 文件/893 项、根路径 Production 构建、Production 预览 Chromium E2E 178/178 及正式/部署域名线上目标各 2/2 通过；桌面自动化不等同真机、触控、读屏或学科审核。

## 上一批复核：小数加法 B 十分位混合模式
`6.68+5.5=(668+550)/100=12.18`；先将 `5.5` 补写为 `5.50`，百分位 `8+0=8`，十分位 `6+5=11` 向个位进 1，个位 `6+5+1=12` 向十位进 1。混合模式令 `d=0`，不改变一般加法公式；记录仍为 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。

代码提交 `d5046b1b4884770e7d3cce29e8949c079d0ff313` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `aa28e0a1-2110-44d7-a8b8-d5cb4b026eee`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://aa28e0a1.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)）。严格类型检查、Vitest 140 文件/890 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 通过；正式域名与部署别名线上专项各 2/2，通过三种模式、补零、隐藏滑块与值恢复、进位、练习、Hash 刷新和 320/390/1265 px 布局检查。既有大分块警告仍在；桌面自动化不等同真机、触控、读屏或学科审核。



## 小数乘小数双十分位模式：算例复核（仍为草稿）
两个因数输入 `T_A`、`T_B` 个十分之一时，分别有 `x=T_A/10=(10T_A)/100=A/100`、`y=T_B/10=(10T_B)/100=B/100`；故一般面积关系仍为 `P=xy=AB/10,000`。例如 `0.6×0.3=60×30/10,000=1,800/10,000=0.1800`。本批只增加输入精度组合；因数 0–1、面积格和四位显示是图示约定，不限制一般乘法公式。主题仍为 `draft`、`lastReviewed=null`，自动化计算复核不构成课程映射或学科审核。


## 小数乘小数 B 十分位模式：算例复核（仍为草稿）
当 B 为 `T` 个十分之一时，`T/10=(10T)/100`、`B=10T`；`0.24×0.3=(24/100)(30/100)=720/10,000=0.0720`。A 为十分位时对应 `A=10T`，双百分位时不附加此条件。显示四位及因数 0–1 是本图示约定，不限制一般公式。方法依据沿用下方 OpenStax 和 Illustrative Mathematics 的参考，自动化复算不构成课程映射或学科审核。


## 混合精度小数乘小数：算例复核（仍为草稿）
十分位 `T/10=(10T)/100`，与 B 的 `B/100` 相乘为 `10TB/10,000`；`0.6=0.60`，`0.6×0.36=60×36/10,000=0.2160`。其余算例为 `0.24×0.36=0.0864`、`0.05×0.20=0.0100`、`0.75×0.80=0.6000`；零因数得 `0.0000`、`1.00×1.00=1.0000`。四位格式及 `0–1` 输入是本图示约定，不限制一般公式。参考下方既有 OpenStax 和 Illustrative Mathematics 方法来源；复算及工程验收不构成学科审核或中国教材映射。


## 当前结论

较早历史快照曾记录 59 条结构化知识；不代表当前统计。当前共 89 条记录，均为 `draft`，没有任何条目达到 `checked` 或 `verified`：小学数学 28 条、初中数学 4 条、高中数学 5 条、初中物理 44 条、高中物理 8 条，工程演示 0 条；原匀速直线运动工程示例已迁入小学数学。自动化检查仅说明代码和数值一致性，不等同于教材版本核验、课程模块映射或教师/学科专家审查。所有记录的 `lastReviewed` 仍为空。

课程来源：小学与初中数学目录按教育部[《义务教育数学课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)组织；阶段五初中物理也参照同一版《义务教育课程方案和课程标准》中的物理课程标准。以上仅作课程范围参照，具体知识点、教材版本、年级和单元映射仍需逐项核对。高中数学版本参考[教育部普通高中课程标准（2017年版2020年修订）印发通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。阶段六物理另记录了[华南师范大学课程教材研究所的 2017 版 2025 年修订信息页](https://pmc.scnu.edu.cn/a/20251127/25.html)作为版本提示，但它不是课程标准原文；教育部 2020 年印发通知只对应 2017 版 2020 年修订，课程模块映射仍待依据标准原文核实。

匀速直线运动方法核对：[OpenStax Physics §2.2 Speed and Velocity](https://openstax.org/books/physics/pages/2-2-speed-and-velocity) 已核对平均速率定义，仅作数学方法参考；教育部课程 PDF 仅作课程背景，不作中国教材映射。

体积公式方法核对：[OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 明确给出长方体 `V=lwh=Bh`，并用立方单位和分层理解体积；[Open Up Resources Grade 7 Lesson 14](https://access.openupresources.org/curricula/our6-8math-v3/en/acc/grade-7/unit-6/section-d/lesson-14/student.html) 也以底面积乘高解释棱柱体积。两项仅作数学方法参考，不证明中国教材年级映射；正方体式由令 `l=w=h=a` 代入长方体式直接得到。

圆面积扇形重排的几何直观参考：[Academo 的圆面积重排演示](https://academo.org/demos/circle-area-rearrangement-method/)。该来源用于演示方法核对，不构成课程年级或教材版本确认。

小数乘小数方法核对：[OpenStax Prealgebra 2e §5.1](https://openstax.org/books/prealgebra-2e/pages/5-1-decimals)用于核对十分位、百分位与分母为 10 的幂的分数表示；[§5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)说明小数乘法可按整数相乘并按因数小数位数定位小数点；[Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7)与[5.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4)仅作位值、图示与面积模型方法参考，不代表中国课程映射或学科审核。

本次范围扩展核对：将因数写为 `x=A/100`、`y=B/100`，其中整数 `A,B=0–100`，所以 `P=AB/10,000`；默认 `0.24×0.36=864/10,000=0.0864`。两个百分位因数的积固定显示四位小数（如 `0.05×0.20=0.0100`），这是本动画的位值格式约定；因数限制在 `0.00–1.00` 仅为单位正方形面积图的演示范围，不构成一般乘法公式限制。课程年级、教材版本与单元顺序仍待核，记录保持草稿。

比例方程方法核对：[OpenStax Prealgebra 2e §6.5](https://openstax.org/books/prealgebra-2e/pages/6-5-solve-proportions)参考比例基本性质的交叉乘积法与求未知项步骤；本主题限定 `a,b,c` 为正整数，求 `a:b=c:x`，因此 `x=bc/a`。输入范围 1–99 仅为动画示例；不代表中国教材年级映射或学科审核。

比例尺方法核对：[USGS Map Scale Help](https://ngmdb.usgs.gov/ngmdb/ngmdb_help_comp.html)用于核对 `1:n` 为地图距离与对应地面距离之比、换算前须使用相同长度单位；[Open Up Resources Grade 7 Lesson 11](https://access.openupresources.org/curricula/our6-8math-tn/en/tn/grade-7/unit-1/section-b/lesson-11/student.html)仅作比例关系与单位转换的方法参考。均不用于推断中国课程或教材年级映射。

按比例分配方法核对：[OpenStax Contemporary Mathematics §5.4](https://openstax.org/books/contemporary-mathematics/pages/5-4-ratios-and-proportions)与 [Prealgebra 2e §5.6](https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate)用于比的部分关系与同单位表达参考；[Illustrative Mathematics 6.RP.A.3](https://tasks.illustrativemathematics.org/content-standards/6/RP/A/3)列举比与比率推理的图示和问题解决方法。设两份为 `p:q`，由总份数 `p+q` 与每份 `u=T/(p+q)` 直接推出 `A=pu、B=qu`。模型限定 `p,q` 为正整数、`T` 为非负整数且 `(p+q)|T`，不对余数舍入或分摊；`T=0` 时两部分为零，但 `0:0` 比值未定义。以上来源仅作方法参考，不用于中国课程映射或学科审核。

三部分按比例分配方法核对：[Third Space Learning “Dividing ratios”](https://thirdspacelearning.com/us/math-resources/topic-guides/ratio-and-proportion/dividing-ratios/)直接示范把三项份数相加、用总量除以总份数求每份、再乘回各项（30 按 3:2:1 分成 15、10、5）。设三份为 `p:q:r`，总份数 `n=p+q+r`，在 `n|T` 时令 `u=T/n`，于是 `A=pu、B=qu、C=ru`，且 `A+B+C=T`；三项均乘同一个 u，因此保持原份数比。模型限定 `p,q,r` 为正整数、`T` 为非负整数且必须整除；`T=0` 时 A、B、C 均为 0，但 `0:0:0` 比值未定义。不可整分时只显示商与余数，不舍入、不丢弃或另行分摊余数。OpenStax 比例资料只作一般比关系背景，教育部 2022 课标只作课程范围背景；均不据此推断具体中国年级或完成学科审核。

小数除以整数方法核对：[OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)说明商的小数点与被除数小数点对齐，必要时在被除数末尾补零继续除；同章的金额题只作为“按百分位舍入需读取千分位”的方法参考。[Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7)支持用位值模型、图示和书面算法解释到百分位的小数运算。两者不代表中国课程映射或学科审核。本模型默认限 `x=H/100`、`H=0–999`、`n=1–9`；新增十分位模式以 `T=0–99` 表示 `x=T/10=(10T)/100`，在百分之一模型中归一化 `H=10T`。写成 `H=kn+r`，`r=0` 时 `q=k/100` 精确，`r>0` 时补零并按百分位半入，使用 `≈` 标示近似；非零商可能舍入显示为 `≈0.00`。十分位示例 `6.4÷2=3.20`、`6.4÷3≈2.13`；模式切换只改变精度输入与可见控件，不改变除数 `n=1–9`。

## 已录入公式与关键条件

| ID | 表达式/关系 | 当前记录的核验边界 | 状态 |
|---|---|---|---|
| `primary-average-meaning` | `平均数=总和/数据个数` | 数据集非空且各数据同单位；4 个整数 0–20 仅为动画示例范围，不是公式限制 | 草稿 |
| `primary-simple-bar-chart` | `h_i=kf_i`（`f_i≥0、k>0`） | 分类数据为非负整数频数；各类同单位；柱形等宽且彼此分开；纵轴从 0 起并使用统一刻度；零计数仍保留类别标签。四类水果 0–20、每格 4 个仅为动画示例；课程年级映射待核 | 草稿 |
| `primary-simple-line-chart` | `P_i=(t_i,y_i)`；`Δ_i=y_{i+1}-y_i` | 一个变量按时间顺序重复记录；纵轴在演示中从 0°C 起且每格 5°C。五日 0–30°C 整数气温为虚构数据；直线段只连接相邻记录，不等于中间测量或线性过程，不据此预测；课程年级映射待核 | 草稿 |
| `primary-double-bar-chart` | `h_{ij}=kf_{ij}`（`f_{ij}≥0、k>0`） | 同类别两柱并列、共用零基线、刻度、单位和同一比例系数 k，图例区分系列。固定假设数据为苹果 (9,4)、香蕉 (4,7)、橙子 (5,5)、梨 (2,4)，两组各 20 人；纵轴 0–10 人、每格 2 人。不是实际调查、不开放数据编辑；课程年级映射待核 | 草稿 |
| `primary-pie-chart-fixed-categories` | `p_i=f_i/N`；`θ_i=360°×p_i`（完整圆周角几何推导） | 16 名学生四类互斥且穷尽，人数 8/4/2/2，总数 N=16；份额为 1/2、1/4、1/8、1/8，圆心角为 180°、90°、45°、45°，份额和为 1、角度和为 360°。角度关系由整圆 360° 推得，不当作 OpenStax 的逐字直接公式；不含百分率、随机概率或总体推断，教材映射待核 | 草稿 |
| `cuboid-volume` | `V=lwh=Bh`；正方体特例 `V=a³` | 长宽高使用相同长度单位；体积单位为该长度单位的三次方；只含长方体及三边相等的正方体；演示滑块范围不是公式限制 | 草稿 |
| `uniform-motion` | `s=vt`；`v=s/t`（`t>0`）；`t=s/v`（`v>0`） | 仅同方向匀速直线；s、v、t 分别为路程、速率、时间，示例单位 m、m/s、s 且须一致。v=0 时 s=0；`s=0、v=0` 的 `0/0` 不能唯一反求 t；t=0 时 `0/0` 不能反求 v。平均速率可作为总路程/总时间关系，但动画不含变速或转弯 | 草稿 |
| `primary-fraction-comparison` | 同整体、同正整数分母时比较分子 | 条形演示固定分母 8；两份必须是同一个整体且平均分；不外推到不同分母 | 草稿 |
| `primary-rectangle-area` | `S = ab`；`P = 2(a+b)` | 长宽为整数厘米以对应单位格；面积单位 cm²，周长单位 cm，不能混用 | 草稿 |
| `primary-triangle-area` | `S = bh/2` | h 是对所选底 b 的垂直高；钝角三角形的高可能落在边的延长线上 | 草稿 |
| `primary-parallelogram-area` | `S = bh` | h 必须垂直于所选底边；剪切沿对应高，平移不改变面积；斜边不等于高 | 草稿 |
| `primary-circle-area-derivation` | `S = πr²`；`bₙ = nr sin(π/n) → πr`；`hₙ=r cos(π/n) → r` | `r>0`；n 为 8–64 的偶数演示值；每侧弧长为半圆弧长 `πr`，有限 n 的弦长估值趋近 `πr`；波浪形排列只在极限下成为长方形 | 草稿 |
| `primary-circle-circumference` | `π=C/d`；`C=πd=2πr`，其中 `d=2r` | 理想圆且 `d>0`；C、d、r 用相同长度单位。`π` 为精确常数，3.14/3.1416 和计算出的周长是近似值；真实测量的 `Ĉ/d` 受误差影响，动画的 `ε` 仅模拟误差、不是实测 | 草稿 |
| `primary-decimal-number-line` | `0.1=1/10`；`x=n+m/10`（`0≤m<10`） | 只演示 0–2 之间精确到十分位的一位小数；每单位等分为 10 份；不涵盖百分位或小数运算，参数范围不是定义限制 | 草稿 |
| `primary-decimal-place-value` | `x=a/10+b/100`；`10/100=1/10` | 仅展示 `0.00–0.99`，a、b 为 0–9 的位上数字；0.09 不可写成 0.9；0.90 与 0.9 数值相等；百分格全体表示 1，最大可选目标为 0.99 | 草稿 |
| `primary-decimal-addition` | 对齐小数点后逐列相加；`6.68+5.57=(668+557)/100=12.25`；混合模式 `6.6+5.57=(660+557)/100=12.17` 与 `6.68+5.5=(668+550)/100=12.18` | 两个加数各在 `1.00–9.99`；可双百分位，也可 A 或 B 到十分位，分别令 `b=0` 或 `d=0`，将 `6.6` 对齐写作 `6.60`。双百分位默认例百分位 `8+7=15`、十分位 `6+5+1=12`、个位 `6+5+1=12`、十位 `0+1=1`，展示连续三级进位；混合例百分位 `0+7=7`、十分位 `6+5=11`、个位 `6+5+1=12`，结果为 `12.17`。`1.00+1.00=2.00`、`9.99+9.99=19.98` 为最小/最大边界；输出固定两位小数。此为受限扩展模型，不是通用小数笔算器。课标相关条目为“一位小数的加减法”（印刷页 21），两位小数为扩展；方法来源见 `src/data/primary-math/topics.ts` | 草稿 |
| `primary-decimal-subtraction` | `x−y=[100m+10a+b−(100n+10c+d)]/100`；当 A<B，`x−y=−[(100n+10c+d)−(100m+10a+b)]/100`；混合模式把缺位百分位设为 0 | 两输入均为正的 `1.00–9.99`；保留四种精度模式，缺位补 0、隐藏相应滑块且切回恢复原值。A≥B 沿用逐列退位；A<B 先以 B−A 的绝对差逐列退位，再显示负号。示例 `5.1−2.87=2.23`、`5.13−2.8=2.33` 与 `1.13−9.87=−(987−113)/100=−8.74`；跨模式结果范围 `−8.99–8.99`。不含负数输入或更高精度；课程映射与学科审核待核 | 草稿 |
| `primary-decimal-integer-division` | 百分位：`x=H/100`；十分位：`x=T/10=(10T)/100`；`q=x/n`；若归一化后的 `H=kn+r`，则精确商/近似显示为 `q=k/100`（`r=0`）或 `q̂=(1/100)⌊H/n+1/2⌋`（`r>0`） | 默认 `H∈{0,…,999}`，新增十分位 `T∈{0,…,99}` 并归一化 `H=10T`；`n∈{1,…,9}` 为正整数。十分位模式显示原始 `6.4` 和补零 `6.40`，隐藏 H 滑块；切回恢复既有 H 值。示例 `6.48÷3=2.16`、`6.4÷2=3.20`、`6.4÷3≈2.13`；补零求第三位后按百分位四舍五入并用 `≈` 标示。不包含负数、负除数、分数除数或超过两位小数精度。来源见上方方法核对；不代表中国课程映射/学科审核 | 草稿 |
| `primary-decimal-times-integer` | `H=100m+10a+b`；`x=H/100`；`P=nx=nH/100` | `m,a,b∈{0,…,9}`，所以动画因数 `x∈[0.00,9.99]`；整数因数 `n∈{0,…,9}`，包含零乘数；按整数个百分之一算 `nH`，每 10 个成 1 个十分之一、每 100 个成 1 个整体。端点 `9.99×9=89.91`，分解为 89 个整单位和 91 个百分之一；两位小数输出保留末尾零。参数仅为演示范围，不限制公式；课程来源作背景，OpenStax §5.2 与 IM 5.NBT.B.7 仅作方法参考，不作中国教材映射 | 草稿 |
| `primary-decimal-times-decimal` | `x=A/100`；`y=B/100`；`P=xy=AB/10,000`；十分位输入时相应 `A=10T_A`、`B=10T_B`，单边或双边成立 | `A,B∈{0,…,100}`；`T_A,T_B∈{0,…,10}` 且 `T/10=(10T)/100`；概念 100×100 等分；例 `0.6×0.36=0.2160`、`0.24×0.3=0.0720`、`0.6×0.3=0.1800`；零因数得 `0.0000`，`1.00×1.00=1.0000`；固定四位显示和因数 0–1 为图示选择，不限制一般公式；课程映射及学科审核待核 | 草稿 |
| `primary-ratio-meaning` | 红:蓝=`a:b`；最简整数比；比值=`a÷b`；默认 `6:4=3:2`、`3/2=1.5` | 红球 `a=0–12`、蓝球 `b=1–12`，同单位整数计数；保持红:蓝顺序，后项不为 0；`a=0` 可演示；非终止小数只作带约等号的近似读数。不表示一般比、比例方程或异单位比率。方法参考 [Illustrative Mathematics 6.RP.A.1](https://tasks.illustrativemathematics.org/content-standards/6/RP/A/1) 与 [OpenStax 5.4](https://openstax.org/books/contemporary-mathematics/pages/5-4-ratios-and-proportions)；教育部课标仅作范围参考 | 草稿 |
| `primary-proportion-solving` | `a:b=c:d ⇔ ad=bc`；`a:b=c:x ⇒ x=bc/a` | 一般比例式要求后项 `b,d≠0`；本模型限定 `a,b,c>0` 且各为 1–99 整数，因此可将 `a×x=b×c` 两边同除以 `a`。结果保留约分精确整数/分数；循环小数用 `≈` 标示六位近似。范围只为动画示例；OpenStax §6.5 作方法参考，不代表中国课程映射或学科审核 | 草稿 |
| `primary-map-scale` | `1:n=d图上:d实地`（同一长度单位）；`d实地(cm)=d图上(cm)×n` | 图上距离与对应实地距离须先使用同一长度单位；输入单位为 cm，随后换算 `m=cm/100`、`km=cm/100,000`。交互仅示范图上距离 1–10 cm（步长 0.5）与 `n=10,000–100,000`（步长 10,000）；仅解释地图两点间实地平面直线距离，不代表道路路线长度，不模拟地形、投影变形、地图拼接或测量误差。USGS 与 Open Up Resources 仅作概念/方法参考，不代表中国课程映射或学科审核 | 草稿 |
| `primary-ratio-allocation` | `u=T/(p+q)`；`A=pu`；`B=qu`；默认 `T=75、p:q=2:3→u=15、A=30、B=45` | `T` 为非负整数、`p,q` 为正整数且 `T` 必须能被 `p+q` 整除；仅输出整数两份额，不舍入、不吞余数、不规定余数再分配。`T=0` 时 `A=B=0`，但 `A:B=0:0` 未定义。参数范围只为动画示例；按比例分配方法来源仅作数学方法参考，不作中国教材映射或学科审核 | 草稿 |
| `primary-three-part-ratio-allocation` | `n=p+q+r`；`u=T/n`；`A=pu`；`B=qu`；`C=ru`；默认 `T=120、p:q:r=2:3:5→u=12、A=24、B=36、C=60` | `T` 为非负整数、`p,q,r` 为正整数且 `T` 必须能被 `p+q+r` 整除；只输出三个整数份额，不舍入、不丢弃或另行分摊余数。`T=0` 时三份均为 0，但 `A:B:C=0:0:0` 未定义；动画范围仅为示例。Third Space Learning 直接示范三部分份数的“求总份数→求每份→分别乘回”；教育部课标只作范围背景，不代表中国课程映射或学科审核 | 草稿 |
| `primary-percent-meaning` | `n%=n/100=n÷100` | 百分格表示同一整体等分的 100 份；只展示整数 `n=0–100`，不把演示范围误作一般百分数定义限制（百分数也可超过 100% 或为非整数）。`9%=0.09`、`90%=0.90`、`100%=1.00`；不覆盖求数量的百分之几。参考 [OpenStax Prealgebra 2e 6.1](https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent)，教材年级未映射 | 草稿 |
| `primary-percent-of-quantity` | 部分量=整体量×p/100 | 整体量 10–100、步长 10；p 为 0–100%、步长 10；默认 `60×30%=18`。独立 SVG 将整体均分 10 组，进度逐步选择部分；动画范围仅为举例，不限制百分数或公式；`80×25%=20` 仅作范围外计算例；练习为 `60×30%=18`、`80×25%=20`、`70×0%=0`。教育部既有课程标准仅作范围参考；数学方法参考 [OpenStax Prealgebra 2e 6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，不代表教材映射；不覆盖比例方程、倒求整体及百分率等更广内容 | 草稿 |
| `primary-percent-change` | `Δ=|N−O|`；`r=|N−O|/O×100%` | `O` 与 `N` 为同类且同单位，原量 `O>0`、新量 `N≥0`；变化量 `Δ=|N−O|`，变化率 `r=Δ/O×100%`，始终以原量 O 为基准。动画 `O=20–100`、`N=0–200`，均步长 10；默认 `60→90` 为增加 50%，端点 `20→200` 为增加 900%、`100→0` 为减少 100%、`60→60` 为不变 0%。增加率可超过 100%，减少至 0% 时为 100%；O=0 不适用。仅处理已知原量和新量，不覆盖反求或连续变化。方法参考 [OpenStax Prealgebra 2e 6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，不作中国教材映射 | 草稿 |
| `primary-whole-from-percent`（历史批次） | `N=A/(p/100)=100A/p` | `A`、`N` 为同单位连续量，`A>0`、`p>0`、`N>0`；`p>100%` 合法，不称真子集。`p=0,A>0` 无解；`p=0,A=0` 时 N 不唯一；`p>0,A=0` 虽方程得 N=0，但百分率 A/N 无定义，均不纳入。动画 A=10–100、p=10–200（步长 10），默认 30kg÷50%=60kg；端点 100kg÷10%=1000kg、10kg÷200%=5kg；非整除标约等号；练习 30÷50%=60、80÷160%=50、25÷100%=25。方法参考 [OpenStax Prealgebra 2e §6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，教育部课程标准仅作范围参考，不宣称教师审核或教材映射 | 草稿 |
| `primary-successive-percent-change` | `M=O(1+r1/100)`；`N=M(1+r2/100)`；百分数数值 `((N−O)/O)×100 = r1+r2+r1*r2/100`，实际总体变化率为 `(r1+r2+r1*r2/100)%` | 同单位 `O>0`、`r1>-100`、`r2≥-100`；`r` 是百分数数值，20 表示 20%，第二次变化基准为 `M`；动画 O=20–100、r1=-90–100、r2=-100–100（步长 10）；默认 `100→120→96`、总体 `-4%`；练习 `96、96、121`；仅两次变化，不含连续更多次、倒求或真实利税；OpenStax §6.2 仅作单次百分数方法参考，不作连续变化证明 | 草稿 |
| `linear-function` | `y = kx + b`，`k ≠ 0` | k、b 为常数；k=0 时退化为常值函数；图窗只显示有限范围；教材定义需按版本核对 | 草稿 |
| `junior-linear-equation` | `ax + b = c`，`a ≠ 0` | 动画采用 a 为正整数、b/c 非负整数的简化形式；等式两边须施加相同运算；除数非零 | 草稿 |
| `junior-pythagorean-theorem` | `a² + b² = c²` | 只适用于直角三角形；a、b 是直角边，c 是斜边；三边长度同单位、面积为平方单位 | 草稿 |
| `junior-quadratic-function` | `y=ax²+bx+c`（a≠0）；`x=-b/(2a)`；`Δ=b²−4ac` | a≠0 才是二次函数；Δ>0/＝0/<0 对应 2/1/0 个实数零点；a=0 时退化为一次或常值函数，顶点/对称轴/二次判别式不适用；OpenStax 关系参考，不用于中国教材映射 | 草稿 |
| `senior-unit-circle-trigonometry` | `P=(cos θ, sin θ)`；`cos²θ + sin²θ = 1` | θ 控件用角度制 0°–360°；计算换算为弧度；点在单位圆上，横纵坐标分别为余弦、正弦 | 草稿 |
| `senior-arithmetic-sequence` | `aₙ=a₁+(n−1)d`；`Sₙ=n(a₁+aₙ)/2` | d 为相邻项的恒定差，n 为正整数；演示首项、公差取正整数，项数限 4–10，不是公式本身的限制 | 草稿 |
| `senior-exponential-function-growth` | `y=aˣ`；`a>0、a≠1` | 指数函数一般定义域为实数；a>1 时递增，0<a<1 时递减；底数按钮和图窗是动画演示值，不是一般定义限制 | 草稿 |
| `senior-plane-vector-dot-product` | `u=(a,b)、v=(c,d)`；`u·v=ac+bd`；非零向量 `u·v=|u||v|cosθ` | 分量点积适用于零向量；夹角只对非零向量定义；两个向量非零且点积为零才判垂直 | 草稿 |
| `senior-complex-plane` | `i²=−1`；`z=a+bi`；`Re(z)=a`、`Im(z)=b`；`z̄=a−bi`；`|z|=√(a²+b²)` | `a,b∈R`；虚部是系数 b；复平面点 `(a,b)`；分类条件与演示范围说明见上文 | 草稿 |
| `junior-free-fall` | `h=½gt²`；`v=gt` | 仅限物体从静止释放、竖直向下为正且空气阻力可忽略的近地面匀加速模型；`g=9.8 m/s²` 为代表值，`t≥0` 且输入/结果需有限；动画 `t=0–4 s` 是演示范围，不是公式定义限制；不适用于任意初速度，也不模拟地面、碰撞、反弹或真实实验计时。默认 `t=2 s` 得 `h=19.6 m、v=19.6 m/s`。来源：[OpenStax College Physics 2e §2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)；课程范围参考[教育部义务教育物理课程标准](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)；年级/教材映射与学科审核待核 | 草稿 |
| `junior-vertical-upward-throw` | `a=−g`；`v=v₀−gt`；`h=v₀t−½gt²`；`t_apex=v₀/g`；`h_max=v₀²/(2g)` | 向上为正、`v₀>0`、近地恒定正值 `g`、忽略空气阻力；主题只定义上升域 `0≤t≤v₀/g`。最高点 `v=0` 但 `a=−g` 仍向下；`h` 相对抛出位置，不表示离地高度。默认 `v₀=20 m/s、g=9.8 m/s²→t_apex≈2.04 s、h_max≈20.41 m`；输入范围仅为动画示例，不限制公式。来源 OpenStax College Physics 2e §2.5/§2.7；教育部课程标准仅作课程范围参照；具体年级/教材映射与学科审核未完成 | 草稿 |
| `junior-vertical-upward-descent` | `a=−g`；`h=hmax−½gτ²`；`v=−gτ` | 向上为正、以最高点为 `τ=0`、`v₀>0`、近地恒定正值 `g`、忽略空气阻力；主题只定义下降域 `0≤τ≤v₀/g`，且 `hmax=v₀²/(2g)`。在 `τ=v₀/g` 时回到抛出高度、速度为 `−v₀`；不含地面、碰撞或反弹。具体年级/教材映射与课程/学科审核未完成；记录为 `draft`、`lastReviewed=null` | 草稿 |

| `junior-density` | `ρ=m/V`；排水法 `V=V₁−V₀` | m 用 g、V 用 cm³ 时结果为 g/cm³；SI 换算 `1 g/cm³=1000 kg/m³`；V 必须大于 0；排水法限定不溶、不吸水且可完全浸没固体 | 草稿 |
| `junior-plane-mirror-reflection` | `θᵢ=θᵣ` | 入射角、反射角都相对入射点法线测量；动画控制范围 0°–75°；公式针对理想光滑平面镜的镜面反射 | 草稿 |
| `junior-plane-mirror-image` | `dᵢ=dₒ`；`hᵢ=hₒ` | 理想平面镜、镜前直立物体；距离沿垂直镜面的方向测量；像正立、等大、镜后虚像，不能投屏；真实反射光线未在镜后汇聚；动画范围不是公式限制 | 草稿 |
| `junior-converging-lens-real-image` | `1/f=1/dₒ+1/dᵢ`；`dᵢ=fdₒ/(dₒ−f)`；`m=hᵢ/hₒ=−dᵢ/dₒ`；`hᵢ=mhₒ` | 仅为空气中的理想薄凸透镜且 `dₒ>f`；因此 `dᵢ>0`、`m<0`，实像在透镜另一侧且倒立；`dₒ=f` 时像在无穷远，不是有限像距；控件范围不是公式限制 | 草稿 |
| `junior-converging-lens-virtual-image` | `1/f=1/dₒ+1/dᵢ`；`dᵢ=fdₒ/(dₒ−f)`；`m=hᵢ/hₒ=−dᵢ/dₒ`；`hᵢ=mhₒ` | 仅为空气中的理想薄凸透镜且 `0<dₒ<f`；因此 `dᵢ<0`、`m>1`、`hᵢ>0`，像为物体同侧正立放大虚像、不能投屏；`dₒ=f` 时像在无穷远，不是有限像距；控件范围不是公式限制；真实折射光线与反向延长线须区分 | 草稿 |
| `junior-diverging-lens-virtual-image` | `1/f=1/dₒ+1/dᵢ`；`dᵢ=fdₒ/(dₒ−f)`；`m=hᵢ/hₒ=−dᵢ/dₒ=|f|/(dₒ+|f|)`；`hᵢ=mhₒ` | 空气中的理想薄凹透镜，`f<0、dₒ>0、hₒ>0`；`dᵢ<0`、`0<m<1`、`hᵢ>0`，物侧正立缩小虚像且不能投屏；实际折射光发散、虚线反向延长线相交；有限正物距无焦平面奇点 | 草稿 |
| `junior-ohms-law` | `U=IR`；`I=U/R` | U 用 V、R 用 Ω、I 用 A；要求欧姆导体且工作条件（特别是温度）使 R 可视为常数；理想单回路忽略导线电阻和电源内阻 | 草稿 |
| `junior-series-parallel-circuit`（上一批） | 串联：`Rₛ=R₁+R₂`、`I=I₁=I₂`、`U=U₁+U₂`、`Uᵢ=IRᵢ`；并联：`1/Rₚ=1/R₁+1/R₂`、`U=U₁=U₂`、`I=I₁+I₂`、`Iᵢ=U/Rᵢ` | 两只正电阻、条件不变的欧姆元件和理想直流电源；仅纯串联或纯并联；忽略导线电阻与电源内阻。动画范围 U=1–12 V、R₁/R₂=10–60 Ω（步长 5 Ω）不是公式限制 | 草稿 |
| `junior-mixed-series-parallel-circuit` | `R₂₃=(1/R₂+1/R₃)⁻¹`；`R_eq=R₁+R₂₃`；`I=U/R_eq`；`I=I₁=I₂+I₃`；`U=U₁+U₂₃`；`I₂=U₂₃/R₂`；`I₃=U₂₃/R₃` | 只适用于理想稳态直流拓扑 `R₁+(R₂∥R₃)`，`R₂、R₃` 必须共享同一对节点，`R₁` 至分流点之间无其他支路；三个电阻为正有限、恒定欧姆电阻，源电压非负，忽略内阻、导线电阻、仪表负载和瞬态；不能将主干总电流当作每条支路电流；`R₂₃` 是等效表示而非额外实体电阻；不适用于任意网状/桥式网络 | 草稿 |
| `junior-electric-power-energy` | `I=U/R`；`P=UI`；欧姆电阻中 `P=I²R=U²/R`；恒功率 `E=PΔt`；`1 Wh=3600 J`、`1 kWh=3.6×10⁶ J` | 理想直流源与单个稳态、阻值恒定的欧姆电阻；`P=UI` 为该负载吸收功率，后两种电阻改写式不能推广到任意器件；`E=PΔt` 仅在功率恒定区间适用；min 必须换算为 s；忽略内外电阻、瞬态和温升 | 草稿 |
| `junior-joule-heating` | `P=UI=I²R`（恒定欧姆电阻）；恒定 `I、R` 区间 `Q=PΔt=I²RΔt`；时变一般关系 `Q=∫I(t)²R(t)dt` | 单个固定阻值欧姆电阻，理想稳态直流；`I≥0、R>0、Δt≥0`，输入与结果须有限；该热量关系由电阻功率和恒功率能量式推导，不可扩展到任意器件；不计算温升、热容量或散热 | 草稿 |
| `junior-specific-heat-temperature-change` | `Q=mcΔT` | 单一均匀物质、固定物态、温度区间内 `c` 近似恒定、`m>0、c>0、ΔT≥0`，并假设无其他能量交换；`Q` 是传入物体的能量；`kg×J/(kg·°C)×°C=J`；不含相变/潜热、散热、做功、混合/量热或温度不均匀 | 草稿 |
| `junior-thermal-equilibrium-mixing` | `Q_h=Q_c`；`m_hc(T_h−T_f)=m_cc(T_f−T_c)`；`T_f=(m_hT_h+m_cT_c)/(m_h+m_c)` | 只适用于两份同种液态水、相同且近似恒定的比热容、`m_h,m_c>0、T_h>T_c` 和理想绝热；忽略杯壁热容、环境散热、蒸发、相变及其他能量交换；质量加权温度位于两个初温之间；热量量纲为 `kg×J/(kg·°C)×°C=J`；温度参数范围只是演示示例 | 草稿 |
| `junior-latent-heat-of-fusion` | `Q=m_melt L_f`；`L_f≈334,000 J/kg` | 仅限标准大气压下初始在 0°C 的纯冰熔化；`m_melt` 为已经熔化的冰质量，`0≤m_melt≤m₀`；冰水共存及刚好全熔时温度仍为 0°C；进度代表熔化分数而非时间；不含低温升温、全熔后升温、混合、热损耗或真实熔化速率 | 草稿 |
| `junior-linear-thermal-expansion` | `ΔL=αL₀ΔT`；`L=L₀+ΔL` | 小温差下把 `α` 近似为常量；仅限均匀、近似各向同性、未受约束的固体一维自由伸缩；`ΔT=T末−T初` 可正/零/负，摄氏与开尔文温差数值相同；`α` 单位 `1/°C`，`αL₀ΔT` 的单位为长度；示例系数铁/铜/铝为 12/17/25 ×10⁻⁶/°C 代表值，资料表可能因材料成分和条件略有不同；不含热应力、非均匀温度、相变、永久变形或体积膨胀 | 草稿 |
| `junior-hookes-law` | `Fₛ=−kx` | 一维单根理想弹簧，向右为正，`x` 相对未形变平衡长度定义且伸长为正；`k>0`，单位 N/m；仅在小形变线性弹性范围内，负号表示恢复力与位移相反；不表示本主题模拟简谐运动、能量或阻尼 | 草稿 |
| `junior-spring-elastic-potential-energy` | `Uₛ=½kx²`；`ΔUₛ=½k(x_f²−x_i²)=−Wₛ` | `x` 相对未形变位置、`k>0`，单根理想弹簧小形变线性弹性范围；以未形变位置为势能零点，`x=±0.050 m` 在默认 `k=40 N/m` 时均为 `0.050 J`，`x=0` 时 `Uₛ=0`；仅在准静态、无耗散且动能变化可忽略时外力功等于势能增加；不模拟振荡、阻尼、非线性或永久形变 | 草稿 |
| `junior-archimedes-buoyancy` | `F浮=G排=m排g=ρ液gV排` | 仅展示浸入比例变化导致的排开液体体积与浮力；液体密度 `500–1500 kg/m³`、完全浸没体积 `0.5–5 L`（参数范围为动画示例），使用 SI 单位，体积控件以 L 输入并换算 m³；示例 `1000 kg/m³×2.0 L=19.6 N`，三道练习答案为 `29.4 N、19.6 N、5.88 N`；固定 `g=9.8 m/s²`；不模拟自由落体、不判断浮沉平衡、不扩展液体压强整章；已部署至正式站，线上 55 项浏览器验收通过 | 草稿 |
| `junior-liquid-pressure` | `Δp=ρgh`；`p=p₀+ρgh` | 仅静止、密度均匀液体和恒定近地重力；`h` 是从自由液面竖直向下的深度。前式仅为相对液面压强增量（表压），后式才包含液面处压强 `p₀`；同种静止液体同一水平深度压强相同；参数范围只是动画示例 | 草稿 |
| `junior-lever-balance` | `τ左=F₁l₁`；`τ右=F₂l₂`；`τ净=F₁l₁−F₂l₂`；平衡时 `F₁l₁=F₂l₂` | 水平、无质量刚性杠杆，固定支点，两侧竖直向下力；逆时针为正；力臂为支点至作用线的最短垂直距离；支点反力通过支点且力矩为零；不涵盖杠杆自重、摩擦、斜向力或转动动力学 | 草稿 |
| `junior-mechanical-power` | `W=Fs`；`P_avg=W/Δt=Fs/Δt` | 单个恒力与直线位移非零同向，`Δt>0`；`F=0` 或 `s=0` 时功及功率为 0、方向未定义；所选力平均功率不自动等于净功率或动能变化率 | 草稿 |
| `junior-mechanical-efficiency` | `F=G sinθ+R=Gh/s+R`；`W_in=Fs=Gh+Rs`；`W_useful=Gh`；`W_loss=Rs`；`η=W_useful/W_in×100%=Gh/(Gh+Rs)×100%` | 固定直斜面、负载向上匀速；`sinθ=h/s`、`G>0、h>0、s>h、R≥0`，`R` 是恒定等效沿斜面阻力，不是摩擦系数；输入功不小于有用输出功；`R=0` 的 100% 为理想无损边界，未断言损耗全为热 | 草稿 |
| `junior-movable-pulley` | `2T=G`；`F=T=G/2`；`s_rope=2h`；`W_in=F(2h)=Gh=W_useful`；理想 `η=100%` | 单个理想动滑轮由两段等张力支撑负载；定滑轮只改变拉力方向。绳轻且不可伸长、滑轮无质量无摩擦、匀速提升；真实损耗、滑轮自重与加速度不在模型内 | 草稿 |
| `junior-fixed-pulley` | `F=T=G=mg`；`s_rope=h`；`W_in=Fh=mgh=W_useful`；理想机械优势 `1`、效率 `100%` | 固定轴单个理想定滑轮只改方向；绳轻且不可伸长、滑轮无质量无摩擦、无打滑、负载匀速/准静态提升；真实摩擦、转动惯量、起停和加速度不在模型内 | 草稿 |
| `junior-pulley-system` | `NT=G`；`F=T=G/N`；`MA=G/F=N`；`s_rope=Nh`；`W_in=F·s_rope=Gh=W_useful`；理想 `η=100%` | `N` 是直接支撑运动负载的承重绳段数，不是滑轮总数；本演示只提供 `N=2–6`。轻且不可伸长的单根绳、滑轮与运动支架无质量、无摩擦/打滑，各承重段平行竖直且张力相等；负载匀速或准静态提升。奇数/偶数 N 绳端锚点和自由端方向依示意而异；不代表真实效率或加速张力 | 草稿 |
| `junior-solid-pressure` | `p=F⊥/S`；`1 Pa=1 N/m²`；`1 cm²=10⁻⁴ m²` | 平均压强为标量，`F⊥` 是法向合压力大小、`S` 是实际接触面积；仅当物体静止在水平刚性支承面且无其他竖直外力/加速度时，支持力大小等于重力；局部压强分布不模拟 | 草稿 |
| `junior-kinetic-friction`（上一批） | 仅在对应受力条件下 `N=mg`；动摩擦大小按经验近似 `fₖ≈μₖN` | 仅研究物体已相对静止水平面滑动；竖直方向无加速度且只有重力、支持力时才有 `N=mg`；摩擦方向与相对滑动相反；`μₖ` 为接触表面组合相关的无量纲经验参数，不能将近似说成普适精确规律，也不要求 `μₖ<1`；不讨论静摩擦、起滑条件或完整运动过程 | 草稿 |
| `junior-static-friction`（上一批） | `N=mg`；`0≤fₛ≤fₛ,max=μₛN`；单一水平外力且仍静止时 `fₛ=F∥`、方向相反 | 仅在竖直方向无加速度且只有重力和支持力时用 `N=mg`；`μₛN` 是依赖接触面的经验上限，不是实际静摩擦力恒等式；外力等于上限为临界，超过时本模型不再给出实际静摩擦值或起滑后状态。OpenStax §6.2、§5.1 仅作关系参考；主题保持草稿 | 草稿 |
| `junior-newtons-third-law`（上一批） | `F⃗_A→B=−F⃗_B→A`；相互作用力等大反向且分别作用在 B 与 A 上 | 下标明确施力者/受力者；该力对不在同一物体的自由体图中相消；若把 A+B 作为系统，该对力是内力，不属于系统外力；不能从两力等大推出两物体加速度相同。动画仅用一维、向右为正、力值 0–50 N 的教学示例，不计算运动。关系核对来源：[OpenStax §5.5](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 和 [University of Tennessee](https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html)；不作教材年级映射 | 草稿 |
| `junior-newtons-first-law`（上一批） | 惯性参考系中 `ΣF⃗_ext=0⇒v⃗=constant`；一维水平模型 `F_net=F_R−F_L` | 合外力为零时速度矢量保持不变，静止只是 `v⃗=0` 的特例；惯性不是力。模型只考虑同一物体所受两个水平外力且正方向向右，默认 `F_R=F_L=20 N、v₀=+2 m/s`；只有合力为零时输出速度保持不变。非零合力仅报告条件不成立，不用第一定律计算加速度或后续速度。概念参考 [OpenStax University Physics Volume 1 §5.2](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 与 [Yale Open Courses Lecture 3](https://oyc.yale.edu/physics/phys-200/lecture-3)；年级/教材映射待核 | 草稿 |
| `junior-newtons-second-law`（上一批） | `ΣF⃗_ext=m a⃗`；一维水平模型 `F_net=F_R−F_L`、`a=F_net/m` | 惯性参考系、恒质量 `m>0`，向右为正；`F_R/F_L` 是作用于同一物体的全部向右/向左水平外力分量大小之和，其他方向不在模型内。`m=2 kg、F_R=20 N、F_L=10 N` 得 `F_net=+10 N、a=+5 m/s²`；负号表示沿所选轴负向。`F_net=0` 时 `a=0`，不推出静止。只计算加速度，不计算速度、位移或时间演化。关系核对来源：[OpenStax University Physics Volume 1 §5.3](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law) 与 [OpenStax College Physics 2e §4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system)；不作教材年级映射 | 草稿 |
| `junior-gravity-weight`（上一批） | `\vec F_g=m\vec g`；大小 `F_g=mg` | 只比较天体表面附近的重力大小；对同一物体，质量不随地点改变，`g` 取当地代表值（地球 `9.80 m/s²`、月球 `1.62 m/s²`）。默认 `m=5 kg` 得地球 `49.0 N`、月球 `8.10 N`；重力方向指向相应天体中心。模型不计算秤的表观读数、其他作用力或运动。关系来源：[OpenStax University Physics Volume 1 §5.4](https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight) 与 [NASA/NSSDC Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)；NASA 数值采用表中 surface gravity，年级/教材映射与学科审核待核 | 草稿 |
| `junior-object-buoyancy-condition` | `V排=V`；`F浮=ρ液gV`；`G=ρ物gV`；`F合=F浮−G=(ρ液−ρ物)gV` | 均匀、不可渗液实体完全浸没于均匀静止液体，不接触容器且静止释放；只判断释放瞬间合力与初始加速度，向上为正；等密度只表示初始净力和加速度为零，不推断后续运动或最终平衡；SI 单位、`g=9.8 m/s²` | 草稿 |
| `junior-floating-equilibrium` | `F浮=ρ液gV排=G=ρ物gV物`；`V排/V物=ρ物/ρ液` | 静态且无其他竖直支撑；小于液体平均密度时部分浸没漂浮；等密度时可完全浸没中性悬浮；大于液体密度时没有自由漂浮平衡。只判断静态平衡，不声称稳定性，不模拟运动或沉底 | 草稿 |
| `senior-horizontal-projectile` | `x=v₀t`；`y=h₀−gt²/2`；`vᵧ=−gt` | 水平抛出、竖直初速度为 0；+y 向上；忽略空气阻力且 `g` 恒定；只允许 `0≤t≤T=√(2h₀/g)`，落地后不模拟 | 草稿 |
| `senior-newton-second-law` | `Fₙₑₜ=ma`；`a=Fₙₑₜ/m`；初静止时 `v=at`、`Δx=at²/2` | 一维惯性系，质量正且恒定、合力恒定、初速度为零；+x 向右，合力及运动量保留符号；SI：`N=kg·m/s²` | 草稿 |
| `senior-mechanical-energy-conservation` | `Eₚ=mgh`；`Eₖ=mv²/2`；`Eₚ+Eₖ=mgh₀`；`v=√(2g(h₀−h))` | 从静止释放、地面为势能零点、近地面恒定 g；忽略空气阻力/摩擦/转动能；向上为正时 `vᵧ=−v`；不模拟碰撞 | 草稿 |
| `senior-momentum-conservation-inelastic-collision` | `p_i=p_f`；`m₁u₁+m₂u₂=(m₁+m₂)v_f` | 一维、取右为正、速度带符号；两物体碰后粘连；碰撞期间系统净外力冲量可忽略；总动量守恒而动能通常不守恒。动画滑块限制 `u₁>u₂` 以确保示意中发生接近/碰撞 | 草稿 |
| `senior-elastic-collision-1d` | `m₁u₁+m₂u₂=m₁v₁′+m₂v₂′`；`½m₁u₁²+½m₂u₂²=½m₁v₁′²+½m₂v₂′²`；`v₁′−v₂′=−(u₁−u₂)` | 一维，+x 向右，`m₁,m₂>0`，速度带符号；系统碰撞期间净外部冲量可忽略且总平动动能守恒；仅比较理想前后状态，不检验接触/追及或模拟非弹性损耗；方法参考 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 与 [§8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension) | 草稿 |
| `senior-uniform-circular-motion` | `a_c=v²/r=ω²r`；`F_c=ma_c=mv²/r`；`ω=v/r`；`T=2πr/v`（`v>0`） | 半径固定且速率恒定；逆时针为正；速度沿切线、加速度和合径向力指向圆心；`F_c` 是合径向力而非新增的一种力；v=0 时静止且周期未定义 | 草稿 |
| `senior-uniform-electric-field-particle-motion` | `F⃗ₑ=qE⃗`；`aᵧ=qE/m`；`x=v₀t`；`y=qEt²/(2m)`；`vᵧ=qEt/m` | 电场沿 +y，`E≥0` 为场强大小、`q` 带符号；SI 分别为 C、N/C、kg；输入显示 nC、mg 并换算；忽略重力/磁场/阻力/边缘效应；只算到首次碰板或右端出场，角点归碰板；`q=0` 或 `E=0` 时水平直线 | 草稿 |
| `junior-echo-distance` | `vtₑ=2d`；`d=vtₑ/2`；`tₑ=2d/v` | `d` 是声源到固定反射面的单程距离，`tₑ` 包含去程与回程；假设声源静止、反射面固定、同一介质内声速已知且恒定，忽略反射/接收延迟。声速随介质、温度等条件变化；`343 m/s` 仅为空气约 20°C 的近似示例。默认 `343×0.40/2=68.6 m`、总路程 `137.2 m`；方法与速度边界参考 [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)、[College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength) 和 [University Physics Volume 1 §17.2](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound) | 草稿 |
| `junior-sound-wave-speed-frequency-wavelength` | `v=fλ`；`λ=v/f`；`f=v/λ`；由 `v=λ/T`、`f=1/T` 得到 | 研究周期性纵向声波；`f` 是声源频率，`λ` 是相邻同相位置（如相邻压缩区）间距，不是介质质点的运动路程。固定介质/温度下把 `v` 近似视为常量；约 20°C 空气 `343 m/s`、淡水 `1480 m/s` 均为代表值。默认 `f=500 Hz` 分别得 `λ=0.686 m`、`2.960 m`；频率范围 `200–1000 Hz` 仅为演示范围，不模拟频散、声强、衰减、反射或完整介质边界过程。来源：[OpenStax College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength)、[§16.9](https://openstax.org/books/college-physics-2e/pages/16-9-waves) 与 [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength) | 草稿 |
| `junior-sound-intensity-level` | `I=P/A`；理想各向同性点声源自由场 `A=4πr²`，因此 `I=P/(4πr²)`、`I₂/I₁=(r₁/r₂)²`；`β=10log₁₀(I/I₀)`；`β₂−β₁=20log₁₀(r₁/r₂)` | `I₀=1.0×10⁻¹² W/m²`；参考声强级 `β₁` 用于反算 1.00 m 处参考强度。仅限恒定声功率、稳定各向同性理想点源及自由场；默认 `60.0 dB→1.00×10⁻⁶ W/m²`，距离加倍后为 `2.50×10⁻⁷ W/m²`、`53.98 dB`，差值 `−6.0206 dB`。强度级不是声压级或主观响度；不推及反射房间、吸收、背景噪声或多声源。通用关系参考 [OpenStax College Physics 2e §17.3](https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level)，平方反比在所列几何和能量假设下推导；记录为草稿，不代表课程/教材映射或学科审签 | 草稿 |

## 历史批次验证边界：小学数学除法扩展

当时记录的除法扩展已通过严格 TypeScript 检查、针对性 Vitest（3 个文件、21 项）及聚焦 E2E（2/2）；在该历史记录时，完整 Vitest、Production 构建、完整 E2E 与部署仍待完成。主题保持 `draft`、`lastReviewed=null`，课程映射与学科审核未验证。

## 练习与关键数值复算

- 静摩擦默认例：`m=2 kg、g=9.8 m/s²`，所以 `N=mg=19.6 N`；`μₛ=0.50` 给出经验上限 `fₛ,max=μₛN=9.8 N`。单一水平外力 `F∥=4 N` 且物体仍静止时，平衡要求实际 `fₛ=4 N`、方向相反，而不是 9.8 N。若 `F∥=9.8 N` 为临界状态；若 `F∥>9.8 N`，本模型不宣称实际静摩擦力数值，也不计算起滑后状态。
- 牛顿第三定律示例：以向右为正，A 对 B 施加 `+20 N` 时，B 对 A 同时施加 `−20 N`；两力大小相等但分别作用于 B 与 A。单独画 A 或 B 的自由体图时，各自只画作用于所选物体的力；合并系统 A+B 的外力图不把这对内力画成外力。第三定律只给出这对力的关系，不提供各物体的合力或加速度。
- 牛顿第二定律示例：`m=2 kg、F_R=20 N、F_L=10 N`，故 `F_net=20−10=+10 N`，`a=F_net/m=+10/2=+5 m/s²`；对 `m=4 kg、F_R=10 N、F_L=6 N`，得 `a=+1 m/s²`。合力为零时 `a=0`；速度状态不由本主题计算。
- 重力与质量示例：同一物体质量 `m=5 kg`，取地球表面代表值 `g_E=9.80 m/s²`、月球表面值 `g_M=1.62 m/s²`，得 `F_{g,E}=mg_E=49.0 N`、`F_{g,M}=mg_M=8.10 N`；质量两处仍为 5 kg。另核对 `m=2 kg` 得 `19.6 N` 与 `3.24 N`，以及 `m=10 kg` 得 `98 N` 与 `16.2 N`。NASA/NSSDC 表中的选择项是 surface gravity；数值为代表值，不是所有地点的精确重力。
- 牛顿第一定律示例：惯性系中左右外力各 `20 N`，所以 `F_net=20−20=0 N`；若初速度 `v₀=+2 m/s` 向右，则速度保持 `+2 m/s`，位移随时间不由本主题计算。若合力不为零，只能说第一定律的零合力条件不成立，不能由此套用第一定律推出加速度。
- 冰在熔点熔化：取 `L_f=334,000 J/kg`，初始冰质量 `m₀=0.50 kg`。完全熔化 `Q=0.50×334,000=167,000 J`；半熔 `m_melt=0.25 kg` 时 `Q=83,500 J`；进度为 0、0.5、1 时剩余冰质量分别为 0.50、0.25、0 kg，三种状态温度均为 0°C（在冰水共存和刚好全熔的模型范围内）。

- 分数比较：同一整体平均分成 8 份时，`7/8 > 4/8`，答案 `7/8`。
- 长方形：`7 cm × 3 cm = 21 cm²`；周长 `2 × (7+3) = 20 cm`。
- 三角形：`8 cm × 5 cm ÷ 2 = 20 cm²`。
- 平行四边形：`9 cm × 4 cm = 36 cm²`。
- 长方体：`B=4×3=12 cm²`，`V=Bh=12×2=24 cm³`；正方体：`a=3 cm` 时 `V=a³=27 cm³`；`6×2×1.5=18 cm³`。
- 圆面积：半径 `5 cm` 时精确面积 `25π cm²`；取 `π≈3.14` 得 `25×3.14=78.5 cm²`。动画中半径 `4 cm`、`n=32` 时，`bₙ=32×4×sin(π/32)≈12.55 cm`，趋近 `πr≈12.57 cm`；顶点间高度 `hₙ=4cos(π/32)≈3.98 cm` 趋近 `r=4 cm`，面积 `πr²≈50.27 cm²`。
- 圆周长：直径 `8 cm` 时精确式为 `C=8π cm`；取 `π≈3.1416` 得 `C≈25.1328 cm≈25.13 cm`。半径 `4 cm` 代入 `2πr` 同样得到 `8π cm`。若模拟读数偏差 `ε=+0.1 cm`，则 `Ĉ≈25.2328 cm`、`Ĉ/d≈3.1541`；该偏差只展示测量值可能偏离 π，不改变理想关系 `C/d=π`。练习直径 `10 cm`、取 `π≈3.14` 时 `C≈31.4 cm`，精确式为 `10π cm`。
- 小数数轴：0 到 1 有 10 个十分之一刻度，所以第 14 个小刻度为 `1+4/10=1.4`；练习中 1 后第 6 个小刻度为 `1+6/10=1.6`。一小格 `0.1=1/10`，量值与答案一致。
- 小数位值：`0.34=3/10+4/100`；`0.09=9/100`；`0.90=9/10=0.9`；`0.99=9/10+9/100`；一个百分格为 `1/100`，10 个百分格为 `1/10`，全部 100 格为 1。练习要求保留两位小数，输入 `0.90`。
- 小数加法：`6.68+5.57=(668+557)/100=1225/100=12.25`；逐列分别为百分位 `8+7=15`、十分位 `6+5+1=12`、个位 `6+5+1=12`、十位 `0+1=1`，复核连续进位。混合模式 `6.6+5.57=(660+557)/100=12.17`，将 `6.6` 补写为 `6.60` 后，百分位 `0+7=7`、十分位 `6+5=11`、个位 `6+5+1=12`。反向混合模式 `6.68+5.5=(668+550)/100=12.18`，B 补成 `5.50`；百分位 `8+0=8`、十分位 `6+5=11`、个位 `6+5+1=12`。`1.00+1.00=2.00` 核对最小和，`9.99+9.99=19.98` 核对最大和；主题练习 `2.42+3.38=5.80` 核对固定两位格式与末尾零。
- 小数减法：混合模式 `5.1−2.87=(510−287)/100=223/100=2.23`；将 `5.1` 补写为 `5.10`，百分位 `0+10−7=3`，十分位先扣除百分位借出的 1，再从个位借入 10，得 `1+10−1−8=2`，个位 `5−1−2=2`。负差例 `1.87−2.12=−(212−187)/100=−0.25`：交换列算顺序后，百分位从十分位借 1 得 `12−7=5`，十分位再从个位借 1 得 `10−8=2`，个位 `1−1=0`，绝对差为 `0.25` 后加负号。跨模式结果范围 `−8.99–8.99`；共有 7 道练习，包含负差；不接受负数输入或千分位及更高精度。课程映射与学科审核仍待核。
- 小数乘小数初版历史算例：默认 `0.4×0.6=(4/10)(6/10)=24/100=0.24`，10×10 面积格交叠 `4×6=24` 格；`0.0×1.0=0/100=0.00`；`1.0×1.0=100/100=1.00`。练习复算 `0.7×0.4=28/100=0.28`、`0.8×0.9=72/100=0.72`；面积模型范围只为示例，不限制公式。
- 比例尺默认值：图上 `3 cm`、`1:50,000`，因为 `1 cm` 对应 `50,000 cm`，所以 `3×50,000=150,000 cm=1,500 m=1.5 km`。联动例 `2.5 cm×50,000=125,000 cm=1,250 m=1.25 km`；改为 `1:100,000` 后为 `250,000 cm=2,500 m=2.5 km`。练习核算：`1 cm×50,000=500 m`；`4 cm×50,000=2 km`；`3 cm×50,000=1,500 m`。`100,000 cm=1 km`；这些数值指地图两点之间的实地平面直线距离。
- 按比例分配默认值：`T=75、p:q=2:3`，总份数 `2+3=5`，每份 `75÷5=15`，两份 `2×15=30` 与 `3×15=45`；核对 `30+45=75` 且 `30:45=2:3`。另验 `84 kg` 按 `3:4` 得 `36 kg、48 kg`；`90` 按 `2:1` 得 `60、30`。不整分例 `76÷5=15 余 1`，模型只提示不能整分，不给出圆整或余数归属；零总量例两部分为零但比 `0:0` 未定义。
- 百分数：同一整体分成 100 等份，34 格为 `34%=34/100=0.34`；9 格为 `9%=9/100=0.09`；90 格为 `90%=90/100=0.90`；全部 100 格为 `100%=100/100=1.00`。
- 求一个数量的百分之几：`60×30/100=18`；`80×25/100=20`（仅计算例，动画范围外）；`70×0/100=0`。
- 百分比增加与减少（历史快照）：原量 `O=60` 变为新量 `N=90`，变化量 `30`，变化率 `50%`；边界含 900%、100% 和 0%。
- 已知百分率与比较量求基准量（历史批次）：`30kg÷50%=30/(50/100)=60kg`；`80÷160%=50`；`25÷100%=25`。端点 `100÷10%=1000`、`10÷200%=5`；非整除结果标约等号。
- 一次函数：`y = 2x − 3`，取 `x = 4`，得到 `y = 5`。
- 一元一次方程：`3x + 5 = 20`，两边减 5 后 `3x = 15`，再除以 3 得 `x = 5`。
- 勾股定理：直角边 6 cm、8 cm 时，`c² = 36 + 64 = 100`，斜边正长度 `c = 10 cm`。
- 单位圆：`θ = 0°、90°、180°` 分别得到 `(cos θ,sin θ)=(1,0)、(0,1)、(−1,0)`；特殊角 `30°` 为 `(√3/2,1/2)`。
- 等差数列：`a₁=3、d=2、n=6` 时，`a₆=13`、`S₆=6×(3+13)/2=48`；奇数项例 `a₁=2、d=3、n=5` 时，`a₅=14`、`S₅=5×(2+14)/2=40`。
- 密度：`m=270 g`、`V₀=100 cm³`、`V₁=200 cm³`，所以 `V=V₁−V₀=100 cm³`，`ρ=270/100=2.70 g/cm³=2700 kg/m³`；例题与动画统一按读数差计算。
- 平面镜反射：入射角相对法线为 `35°`，反射角为 `35°`；不能把角度误读成光线与镜面的夹角。
- 欧姆定律：`U=6 V`、`R=20 Ω` 时 `I=6/20=0.30 A`；`U=4 V`、`R=20 Ω` 时 `I=0.20 A`。动画参数范围内最大电流 `6 V/10 Ω=0.60 A`，与电流条量程一致。
- 两电阻串并联：默认 `U=6 V、R₁=20 Ω、R₂=30 Ω`。串联 `Rₛ=50 Ω`、`I=6/50=0.12 A`，所以 `U₁=0.12×20=2.4 V`、`U₂=0.12×30=3.6 V` 且 `U₁+U₂=6 V`。并联 `1/Rₚ=1/20+1/30=1/12 Ω⁻¹`，故 `Rₚ=12 Ω`；`U₁=U₂=6 V`，`I₁=6/20=0.30 A`、`I₂=6/30=0.20 A`，`I=I₁+I₂=0.50 A`。练习复算：`12/(20+40)=0.20 A`；`6/30+6/60=0.30 A`；`(9/30)×20=6 V`。
- 平抛：`h₀=19.6 m`、`v₀=10 m/s`、`g=9.8 m/s²` 时 `T=√(2h₀/g)=2 s`、`R=v₀T=20 m`；`t=1 s` 时 `(x,y)=(10,14.7) m`、`vᵧ=−9.8 m/s`，在 `t=T` 时令高度为 0，超过 T 拒绝输入。
- 牛顿第二定律：`m=5 kg`、`Fₙₑₜ=−10 N` 时 `a=−2 m/s²`；从静止经过 `2 s`，`v=−4 m/s`、`Δx=−4 m`。零合力与零时长由模型测试覆盖；负号表示沿选定轴负向，不把箭头长度当作物理量值。
- 机械能：`m=2 kg`、`h₀=10 m`、下降四分之一时 `h=7.5 m`、`Eₚ=147 J`、`Eₖ=49 J`、`v=7 m/s` 向下，`Eₚ+Eₖ=196 J=mgh₀`。起始和地面高度端点测试覆盖守恒边界；进度需在 `[0,1]`，端点不表示模拟碰撞。
- 完全非弹性碰撞：`m₁=2 kg,u₁=6 m/s`、`m₂=3 kg,u₂=1 m/s`，取向右为正，初动量 `12+3=15 kg·m/s`；粘连后 `v_f=15/5=3 m/s`，末动量仍为 `15 kg·m/s`。初动能 `37.5 J`，末动能 `22.5 J`，减少 `15 J`。另测试相向速度（负号）、相同速度（动能损失为零）、质量/速度非法输入及溢出边界。
- 匀速圆周运动：`m=2 kg,r=4 m,v=6 m/s`，得 `a_c=36/4=9 m/s²`、`F_c=2×9=18 N`、`ω=6/4=1.5 rad/s`、`T=2π/1.5=4π/3≈4.19 s`。四分之一周时位置角为 90°、速度向左且加速度向下指向圆心；`v=0` 时 `a_c=F_c=ω=0` 且周期未定义。
- 匀强电场：`m=2.0 mg=2.0×10⁻⁶ kg`、`q=+2.0 nC=2.0×10⁻⁹ C`、`E=2000 N/C`，得 `Fₑ=qE=+4.0×10⁻⁶ N`、`aᵧ=+2.0 m/s²`。取 `v₀=4.0 m/s`、场区长 `L=0.40 m`，右端时间 `t=L/v₀=0.100 s`；`x=0.400 m`、`y=½aᵧt²=+0.0100 m`、`vᵧ=aᵧt=+0.200 m/s`，位移仍小于半板距 `0.040 m`，故先从右端出场。维度检查：`qE` 为 N，`qE/m` 为 m/s²；负 q 使 y 与 vᵧ 反向，零 q 或零 E 时竖直量为零。
- 液体压强：默认 `ρ=1000 kg/m³、g=9.8 m/s²、h=5.0 m`，所以 `Δp=ρgh=1000×9.8×5.0=49,000 Pa`；若液面处外部压强为 `p₀`，总压强应写成 `p=p₀+49,000 Pa`，不能把表压增量与总压强混用。单位检查：`(kg/m³)(m/s²)(m)=kg/(m·s²)=N/m²=Pa`。三题复算：`800×9.8×5=39,200 Pa`、`1200×9.8×2=23,520 Pa`、`1000×9.8×3=29,400 Pa`。
- 回声测距：`v=343 m/s、tₑ=0.40 s` 时，往返总路程 `vtₑ=343×0.40=137.2 m`，单程 `d=137.2/2=68.6 m`。三题复算：`343×0.50/2=85.75 m`；`2×51.45/343=0.30 s`；`2×68.6/0.40=343 m/s`。量纲 `(m/s)·s=m`；不能把往返时间误作单程时间。
- 声波关系：`v=λ/T` 且 `f=1/T`，所以 `v=fλ`；空气默认例 `343/500=0.686 m`；淡水同频例 `1480/500=2.960 m`。三题复算：`343/200=1.715 m`；`343/0.490=700 Hz`；`1480/1000=1.480 m`。量纲 `m/s=(1/s)·m`，且固定介质时提高频率会缩短波长。

- 理想定滑轮：`m=5 kg、g=9.8 m/s²` 时 `G=mg=49 N`；匀速/准静态时 `T=F=49 N`。提升 `h=0.50 m` 时绳端移动 `s_rope=h=0.50 m`，故 `W_in=Fs=49×0.50=24.5 J`，负载势能增加 `mgh=24.5 J`；理想机械优势为 1。模型只描述轻且不可伸长的绳、无质量无摩擦滑轮和固定轴，不推断真实装置效率。方法依据 [OpenStax Physics §9.3](https://openstax.org/books/physics/pages/9-3-simple-machines)、[Oregon State §5.4](https://lipa.physics.oregonstate.edu/sec_ideal-pulleys.html) 和 [UCSB Pulleys](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html)；不表示教材映射或学科审核。

- 理想滑轮组：`N=4、G=120 N、h=0.50 m`，则 `T=F=G/N=30 N`、`s_rope=Nh=2.0 m`、`W_in=30×2.0=60 J`，`W_useful=Gh=120×0.50=60 J`，理想 `MA=4`、`η=100%`。练习复算：`G=120 N、N=4→F=30 N`；`N=6、h=0.40 m→s_rope=2.4 m`；`G=80 N、N=4、h=0.50 m→W_in=W_useful=40 J、η=100%`。
- 水平面上滑动物体的动摩擦力：默认 `m=2 kg、g=9.8 m/s²` 且竖直方向只有重力和支持力、无竖直加速度，所以 `N=mg=19.6 N`；若这对接触表面的 `μₖ=0.30`，依经验近似 `fₖ≈μₖN=5.88 N`。物体相对水平面向右滑时摩擦力向左，反向滑动时摩擦方向相反。`m=5 kg、μₖ=0.20` 得 `N=49 N、fₖ≈9.8 N`；`m=1.5 kg、μₖ=0.40` 得 `N=14.7 N、fₖ≈5.88 N`。此复算不表示 `fₖ=μₖN` 在任何材料/表面状态下都精确成立，也不纳入静摩擦或加速度。

以上历史复算和自动测试记录仅说明当时实现内部一致，不代表课程标准映射、教材版本核对或学科专家签核。圆周长概念活动参考 NCTM [圆周长与直径之比探索课](https://www.nctm.org/Classroom-Resources/ARCs/Measures-of-Circles/Circles-Lesson-1/)：测量多个圆、比较 `C/d`，并由 `π=C/d` 得 `C=πd`、再用 `d=2r` 得 `C=2πr`；这是美国教学资源，只用于关系和活动核对，不据此判断中国年级。教育部 2022 课程标准 PDF 作为课程范围参照，具体年级/教材映射仍待核。所有条目的 `lastReviewed` 仍为 `null`。

## 历史批次：小学平均数

`primary-average-meaning` 的公式和边界已登记：数据集非空且各数据同单位，平均数为总和除以数据个数；4 个整数 0–20、默认 `2、4、6、8` 及练习答案 `5、6、7.5` 只是教学示例。严格类型检查通过；Vitest 40 个文件、241 项通过；Playwright Chromium 开发服务器和根路径生产预览各 38 项通过；根路径构建入口 514.94 kB（gzip 157.58 kB），平均数懒加载块 3.59 kB（gzip 1.65 kB），3D 块 891.51 kB（gzip 239.44 kB）。Cloudflare Pages Production 直接上传成功，部署 ID 为 `d5914c07-df3f-4a8b-acc2-b3226e0b8bc7`；正式站 3 项 Chromium Playwright 验收通过：390px 桌面模拟首页与交互，320px 桌面模拟无横向溢出、三道练习和 Hash 刷新；覆盖草稿提示、四柱进度、默认 `20÷4=5`、参数改至 `24÷4=6` 以及播放/暂停/重置。以上为桌面 Chromium CSS 视口模拟，不等同真机/触屏/读屏或学科审核。

## 自动测试与审核流程边界

- 上一批“求一个数量的百分之几”验证记录：严格 TypeScript 检查通过；Vitest 30 个文件、176 项通过；Playwright Chromium 开发服务器和根路径生产预览各 21 项通过；根路径构建入口 489.89 kB（gzip 151.33 kB），动画块 4.26 kB（gzip 1.87 kB），Cloudflare deployment ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。这是上一批历史结果，非本批结果。
- 历史百分率主题验证记录（非当前连续百分比变化批次）：文档曾记录严格 TypeScript、Vitest、Playwright 和构建结果；这些历史记录不作为本轮验证结果。该历史批次的类型检查、测试、构建、部署与线上抽查结果均为历史快照，不代表本批结果。自动化验收不代表真机、触屏、读屏或学科审核。所有工程验证均不等同教师或学科专家审核。
- 上一批自动化验证历史快照（2026-11-28，非当前批结果）：Vitest 为 24 个测试文件、115 项通过；Playwright Chromium 在开发服务器和根路径生产预览上分别运行 17 项，均通过；`VITE_BASE_PATH=/ npm run build` 成功。根路径构建入口为 476.95 KB（gzip 147.72 KB），上一批新增动画分块为 7.95 KB（gzip 2.78 KB）；构建仍提示 Zod 依赖源码注释位置以及长方体 3D 懒加载分块 891.07 KB（gzip 239.29 KB）的警告。以上不是教师或学科专家审核。
- 自动化测试覆盖记录 Schema、唯一 ID、学段目录、课程来源、关联知识、搜索、关键计算、动画读数、练习提交和应用路由；小数加法单元测试覆盖无进位、连续进位、末尾零和范围；小数减法待后续补录实际测试结果；预期覆盖混合补零、借位、不借位、零差、负差提示、参数边界和非法数字。浏览器测试只覆盖桌面 Chromium CSS 视口和界面/键盘交互，不能替代课程映射、教师审核或真实移动设备、触控及读屏验收。
- 测试能发现代码、数值和数据字段不一致，不能代替教材核对、课程模块映射、定义边界审查、教学适切性判断或教师/学科专家审核。
- 在补齐适用教材版本、来源核验和人工审核记录前，当时的 69 条记录全部保持 `draft`，其中初中物理 34 条；该统计是旧批次历史快照，不代表当前数量；没有任何条目标记为 `checked` 或 `verified`，各条 `lastReviewed` 仍为 `null`。上一批液体压强的本地自动化、开发与根路径生产预览验收通过，Cloudflare Pages 正式部署 ID `4fcdf514-3e9d-4670-adf0-4a8d88cd961c`，正式域名 Chromium 浏览器验收 58 项通过。上一批已完成的自动化验证和生产构建不等同学科、教材、真实移动设备触控或读屏审核。二次函数、小数加法、小数减法、比值和百分数主题的公开方法来源与自动测试均未替代人工学科审核。各物理公式来源记录于具体知识记录与内容覆盖清单。
- 上一批声强分贝主题的本地 TypeScript 检查、全套 674 项 Vitest、根路径 Production 构建和主题专项 Chromium E2E 3/3 均通过；默认值与距离加倍结果已在模型、SVG 和浏览器中交叉验证。该自动化验证不等同课程/教材映射或学科审签。Cloudflare Pages Production 部署 ID `5b641eb7-54f6-4330-a516-f4f9a5b0bf85`，源提交 `7f47d358`；正式域名和部署别名的线上 Chromium 专项验收各 3/3。
- **历史 `primary-percent-change`**：`Δ=|N−O|`，`r=Δ/O×100%`，要求同类同单位 `O>0、N≥0`；`N>O` 标注增加，`N<O` 标注减少，`N=O` 为 0%，`N=0` 时减少为 100%，`O=0` 不适用。动画范围 `O=20–100、N=0–200`，默认 `60→90` 为 50%，端点 `20→200` 为 900%。方法参考 [OpenStax §6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，不作中国教材映射；`draft`、`lastReviewed=null`。


## 上一批：连续两次百分比变化

- `primary-successive-percent-change` 的数学定义为：`O>0`、`r1>-100`、`r2≥-100`，`M=O(1+r1/100)`，`N=M(1+r2/100)`，总体变化率的百分数数值 `r1+r2+r1*r2/100`（实际变化率为 `(r1+r2+r1*r2/100)%`）；第二次百分比变化以第一次结果 `M` 为基准。
- 动画 O=20–100、r1=-90–100、r2=-100–100，步长均为 10；默认 `100→120→96`，总体 -4%；三道练习答案为 96、96、121。范围仅为两次变化，不含连续更多次、倒求或真实利税。OpenStax §6.2 仅作单次百分数方法参考，不能作为连续变化证明。
- 该主题为 `draft`，`lastReviewed=null`；具体年级教材未映射，尚未人工审核。上一批验证已完成：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 32 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 507.04 kB（gzip 155.23 kB）、新动画块 6.16 kB（gzip 2.25 kB），存在 Zod 注释和超过 500 kB 代码块警告；Cloudflare Production 发布 ID 为 `53453f50-345c-4d87-97aa-111de476702d`，正式站 3 项 Playwright Chromium 验收通过，覆盖首页 34/17、草稿、公式、默认值与端点、三道练习、Hash 深链刷新和 320/390 px 桌面模拟。不表示真机触屏、读屏或学科审核。

## 历史批次：长方体与正方体的体积

- 长方体公式为 `V=lwh=Bh`，其中 `B=l×w` 是底面积；长、宽、高必须同单位，体积使用立方单位。正方体满足 `l=w=h=a`，所以 `V=a³`。
- 参数范围为 1–6 cm、步长 0.5 cm，仅是交互演示范围。默认值 `4×3×2` 得 `24 cm³`；正方体棱长 3 cm 得 `27 cm³`；`6×2×1.5` 得 `18 cm³`。练习答案为 `24、27、18`。
- 数学方法参考 [OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 和 [Open Up Resources Grade 7 Lesson 14](https://access.openupresources.org/curricula/our6-8math-v3/en/acc/grade-7/unit-6/section-d/lesson-14/student.html)；仅作公式/分层方法核对，不用于中国教材年级映射。具体年级、版本与单元顺序未核，范围不含单位换算、表面积或其他立体图形。
- 主题继续保持 `draft`，`lastReviewed=null`；自动化验证不等于教材映射或学科审核。

## 历史批次：路程、速度与时间：匀速直线运动

- 公式关系为 `s=vt`；当 `t>0` 时可反求 `v=s/t`，当 `v>0` 时可反求 `t=s/v`。模型只覆盖同方向匀速直线运动，要求路程、速度、时间使用相容单位；示例使用 m、m/s、s。
- 边界：`v=0` 时 `s=0`；`t=0` 时 `s=0`，此时 `s/t` 为 `0/0`，不能反求速率；`s=0、v=0` 时 `s/v` 为 `0/0`，不能唯一反求时间。平均速率为总路程/总时间时可用于总路程，但不改变动画仅限恒速、不含变速/转弯的范围。
- 三道练习分别求路程、速度、时间；具体数值以实现为准，本文不猜测参数。OpenStax §2.2 仅作方法参考，不作中国教材映射；教育部课程 PDF 仅作背景。条目为 `draft`、`lastReviewed=null`，学科审核、真实移动端与读屏验收待完成。


## 上一批：串联与并联电路

关系式参考 [OpenStax College Physics 2e §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel)：串联电流相同、各电压降之和为源电压、串联电阻相加；并联支路两端电压相同、支路电流之和为总电流、等效电阻倒数为各支路倒数之和。[§21.3 Kirchhoff's Rules](https://openstax.org/books/college-physics-2e/pages/21-3-kirchhoffs-rules) 用电荷守恒解释节点电流，用能量守恒解释闭合回路电势变化。资料仅用于物理关系与推导核对，不用于断言中国教材年级或学科审定。

模型函数 `seriesParallelCircuitState` 仅接受 `series`/`parallel` 模式、有限非负电压与有限正电阻，并拒绝溢出结果；动画控件进一步限制电压 1–12 V、电阻各 10–60 Ω（步长 5 Ω）。课堂范围限理想直流、两只工作条件不变的欧姆电阻，忽略导线电阻和电源内阻，不含混联、动态变化、非欧姆元件。条目仍为 `draft`、`lastReviewed=null`；自动数值复算不是学科审核。

## 上一批：浮力与阿基米德原理

`junior-archimedes-buoyancy` 使用 `F浮=G排=m排g=ρ液gV排`，动画模型仅随浸入比例计算排开液体体积和浮力；体积控件以 L 输入并换算 m³，固定 `g=9.8 m/s²`，采用 SI 单位。三道练习已设计，主题已部署至正式站且线上 55 项浏览器验收通过；记录仍为 `draft`、`lastReviewed=null`，尚未完成学科审核。概念/方法来源为 [OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)，仅作参考，不代表中国教材年级映射或专家审签。


## 上一批：液体内部压强与深度关系

本条 `junior-liquid-pressure` 保持 `reviewStatus: draft`、`lastReviewed: null`。公式表达两种不同量：`Δp=ρgh` 为相对自由液面由液柱造成的压强增量（表压）；若需深度处总压强，则 `p=p₀+ρgh`，其中 `p₀` 是液面处压强。模型限定静止、密度均匀液体、恒定近地重力，且 `h` 从自由液面竖直向下测量；同种静止液体同一水平深度压强相同。方法交叉参考 [OpenStax College Physics 2e §11.4](https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid) 与 [University Physics Volume 1 §14.1](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure)，不代表中国教材映射或专家审签。

默认 `ρ=1000 kg/m³、h=5 m、g=9.8 m/s²`：`Δp=49,000 Pa`；总压强须另加 `p₀`。练习复算分别为 `800×9.8×5=39,200 Pa`、`1200×9.8×2=23,520 Pa`、`1000×9.8×3=29,400 Pa`。动画取值 `ρ=500–1500 kg/m³、h=0–10 m` 仅为示例范围。严格类型检查、51 个 Vitest 文件/290 项及开发/根路径生产预览 Chromium 各 58 项通过；根路径构建成功，入口 JS 548.82 kB（gzip 167.59 kB），动画块 5.35 kB（gzip 1.89 kB）。Zod 依赖源码注释提示及 891.51 kB（gzip 239.44 kB）的长方体 3D 懒加载分块警告仍存在。正式部署 ID `4fcdf514-3e9d-4670-adf0-4a8d88cd961c`，正式域名 Chromium 浏览器验收 58 项通过；自动复算不等同学科审核。


## 历史批次公式核对：杠杆平衡条件与力臂

[OpenStax《College Physics 2e》§9.2](https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium) 将力矩大小写为力乘以对转轴的垂直力臂，力臂是转轴到力作用线的最短垂直距离；转动平衡要求净外力矩为零，逆时针常取正。当前条目据此使用 `τ=Fl⊥` 与带符号净力矩；水平无质量杠杆、支点固定、两侧竖直向下力及忽略摩擦等是本演示的明确建模边界，不据此声称完成中国教材映射或学科审核。


## 历史批次复核：杠杆平衡条件与力臂

本条数值复算：默认 `20×1.5=30 N·m`、`30×1.0=30 N·m`，净力矩 `0 N·m`、理想支点支持力 `50 N`；练习分别得到 `0 N·m`、`+15 N·m` 和 `12 N`。力矩定义、垂直力臂与转动平衡条件见 [OpenStax College Physics 2e §9.2](https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium)。该来源仅用于通用力学方法核对；质量可忽略的水平杠杆、竖直向下的两侧力及固定支点是本演示边界。记录保持 `draft`、`lastReviewed=null`；本批严格类型检查、295 项单测、根路径构建以及开发和生产预览各 61 项 Chromium 测试已通过；该批已正式部署并已推送，Production 前缀 `08f5e775`，提交 `f6a8df1`。


## 历史批次公式核对：恒力与直线位移同向时的机械功

`junior-mechanical-work` 使用机械功定义 `W=Fs`，适用范围为单个恒力、`F≥0`、`s≥0`，且力与直线位移同向（非零时）。零力或零位移均给出 `0 J`。这里的功是该力的功，不自动等同于净功或动能变化；`1 J=1 N·m`，但力矩同样使用 `N·m`，必须区分物理量。方法参考 [OpenStax College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)，仅用于通用方法核对。非同向力、变力、功率和净功不在本批范围。

专属 SVG 参数为 `F=0–50 N`（步长 5）和目标位移 `0–10 m`（步长 1），默认 `20 N、5 m`，得 `W=100 J`；进度是位移百分比，不表示时间或动力学，零目标位移时起终点重合，图示按总位移归一化。三道练习答案为 `48、0、500`。记录为 `reviewStatus=draft`、`lastReviewed=null`；课程年级教材及学科审核未完成。严格类型检查、301 项单测及开发服务器、根路径预览和正式站各 64 项 Chromium 测试通过；Production 部署 ID `ca93f084-de50-4cda-8d22-44c07ef2b2e9`。自动化核对不等于学科审核。


## 历史批次公式核对：恒力与直线位移同向时的区间平均机械功率

`junior-mechanical-power` 使用 `W=Fs`、`P_avg=W/Δt=Fs/Δt`。适用条件为单个恒力、非零且同向的直线位移、`Δt>0`；`F=0` 或 `s=0` 时功及功率为 0，方向未定义。这里的平均功率只针对所选力，不自动等于净功率或动能变化率。默认 `20 N、5 m、10 s` 得 `100 J、10 W`；练习答案 `6、40、250 W`。来源为 [OpenStax College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)、[§7.7](https://openstax.org/books/college-physics-2e/pages/7-7-power) 与 [University Physics Volume 1 §7.4](https://openstax.org/books/university-physics-volume-1/pages/7-4-power)，仅作通用方法核对；课程教材与学科审核尚未完成。历史批次本地类型检查、314 项单测、根路径构建及开发版/生产预览各 67 项浏览器测试通过；正式部署和线上验收尚未完成。


## 上一批公式核对：斜面提升中的机械效率

限定负载在固定直斜面向上匀速移动，斜面长度 `s>h>0`。几何关系 `sinθ=h/s`；沿斜面合力为零，所以外力 `F=G sinθ+R=Gh/s+R`，其中 `R≥0` 是沿斜面的恒定等效阻力，不直接推出摩擦系数。输入功 `W_in=Fs=(Gh/s+R)s=Gh+Rs`，有用输出功取负载重力势能增加 `W_useful=Gh`，在此简化模型中 `W_loss=W_in−W_useful=Rs`；效率为 `η=W_useful/W_in×100%=Gh/(Gh+Rs)×100%`，因而 `0<η≤100%`。`R=0` 是理想无损边界；没有进一步宣称现实的未计入有用输出功全部变成热。默认 `30 N、2 m、5 m、5 N` 得 `17 N、85 J、60 J、25 J、70.59%`；练习复算 `80%、100%、66.67%`。

关系核对来源：[OpenStax Physics §9.3 Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines) 说明效率是输出功/输入功，通常用百分数表示；[OpenStax College Physics 2e §9.5 Simple Machines](https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines) 用于斜面与简单机械概念；[§7.6 Conservation of Energy](https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy) 用于有用输出与能量转换方法参考。教育部[义务教育课程方案和课程标准（2022年版）](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)仅作为课程范围背景，不声称具体教材、年级、单元映射已核定。以上来源不构成学科审核；记录保持 `draft`、`lastReviewed=null`。

## 上一批公式核对：动滑轮的省力与距离关系

限定单个理想动滑轮由两段近似平行、竖直的绳支撑负载。绳轻且不可伸长、滑轮无质量且转轴无摩擦；只讨论匀速提升时的受力平衡，不包含起动/停止、加速度、动滑轮自重或其他外力。两段绳张力相等为 `T`，故 `2T=G`，自由端拉力 `F=T=G/2`。负载上升 `h` 时，两段支撑绳各缩短 `h`，自由端必须移动 `s_rope=2h`。于是 `W_in=F·s_rope=(G/2)(2h)=Gh`；负载重力势能增加 `W_useful=Gh`，理想效率 `η=W_useful/W_in×100%=100%`。此效率只针对明确的理想模型，不表示现实装置效率为 100%。

默认复算：`G=40 N、h=0.6 m`，`T=F=20 N`、`s_rope=1.2 m`、`W_in=20×1.2=24 J`、`W_useful=40×0.6=24 J`。练习答案 `40、0.8、100`。方法核对来源：[OpenStax Physics §9.3 Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines)（支撑负载的绳段数与输入距离）及 [College Physics 2e §9.5 Simple Machines](https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines)（单个动滑轮的力—距离交换）。教育部课程标准仅作范围背景，不据此宣称年级、教材映射或学科审核已完成；记录仍为 `draft`、`lastReviewed=null`。
上一批本地验收：严格类型检查通过；Vitest 60 个文件、330 项通过；Chromium 开发服务器及根路径生产预览各 73 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 575.32 kB（gzip 175.43 kB），动滑轮懒加载块 7.97 kB（gzip 2.98 kB）；构建仍有 Zod 依赖注释提示及 3D 分块 891.51 kB 的体积警告。Cloudflare Pages Production 部署 ID `6f46fc41-ae4d-4fb6-b867-67a3b650e1c0`，正式域名 73 项 Chromium 测试通过；自动化不改变 `draft`、`lastReviewed=null`，也不代表学科审核。

## 上一批公式核对：固体压强与受力面积

定义 `p=F⊥/S` 中，`F⊥` 是垂直于所选接触面的合压力大小、`S` 是实际接触面积；不使用物体全部表面积，也不把沿面切向力放入分子。将 `S` 从 cm² 转成 m²：`S(m²)=S(cm²)×10⁻⁴`，则 `N/m²=Pa`。模型只给出接触面的平均压强，不表示局部压强处处均匀。

重力边界单独限定：只有在物体静止于水平刚性支承面、竖直加速度为零且没有其他竖直外力时，竖直受力平衡才给出支持力大小等于重力；这不意味着任意情况下 `F⊥=G`。

默认值复算：`S=20 cm²=0.002 m²`，所以 `p=60 N/0.002 m²=30,000 Pa`；若同一垂直压力作用在 `40 cm²=0.004 m²`，`p=60/0.004=15,000 Pa`。练习复算依次为 `40/0.002=20,000 Pa`、`60/0.002=30,000 Pa`、`60/0.004=15,000 Pa`。

方法核对来源：[OpenStax College Physics 2e §11.3 Pressure](https://openstax.org/books/college-physics-2e/pages/11-3-pressure) 给出垂直力除以受力面积的定义、帕斯卡单位和相同力作用于较大面积时压强减小；[OpenStax University Physics Volume 1 §14.1](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure) 交叉核对法向力/单位面积定义、压强为标量及面积对压强的影响。教育部《义务教育课程方案和课程标准（2022年版）》仅为课程范围背景，不声称教材年级映射已完成。主题保持 `draft`、`lastReviewed=null`。

上一批类型检查、单元测试、开发/生产预览浏览器验收及根路径生产构建均通过，结果详见[路线图](ROADMAP.md#上一批固体压强与受力面积)。已部署至 Cloudflare Pages Production（`262fadb1`），正式站 Chromium 线上验收 76 项通过；自动化结果不等同教材或学科审核。

## 上一批公式核对：物体的浮沉条件

范围：均匀、不可渗液实体完全浸没在密度均匀、静止的液体中，不接触容器，且释放前静止。完全浸没时 `V排=V`。阿基米德原理给出 `F浮=ρ液gV排=ρ液gV`；均匀实体质量 `m=ρ物V`，所以 `G=mg=ρ物gV`。以竖直向上为正，`F合=F浮−G=(ρ液−ρ物)gV`。由于 `g>0、V>0`，液体与物体密度比较决定释放瞬间净力及初始加速度的方向。等密度只说明此刻净力与初始加速度为零；不单独推出其后始终平衡、上浮到水面或最终浸没比例。

默认值复算：`V=2.0 L=0.0020 m³`，`F浮=1000×9.8×0.0020=19.60 N`，`G=800×9.8×0.0020=15.68 N`，故 `F合=+3.92 N`。练习复算：`1000/800 kg/m³、1.5 L` 得 `14.70 N、11.76 N`，上浮初始趋势；等密度时 `F浮=G、F合=0`；`800/1200 kg/m³、0.5 L` 得 `3.92 N、5.88 N`，下沉初始趋势。数值模型拒绝非正、非有限输入及无法表示的浮力/重量结果。动画密度 `500–1500 kg/m³`、体积 `0.5–5 L` 仅为交互范围，不是公式适用范围。

概念方法交叉核对来源：[OpenStax College Physics 2e §11.7 Archimedes’ Principle](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [OpenStax University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)。教育部《义务教育课程方案和课程标准（2022年版）》只作课程范围背景，不声称具体教材映射已完成。条目保持 `reviewStatus: draft`、`lastReviewed: null`；自动化与来源核对不等于教师/学科专家审签。


## 上一批公式核对：物体漂浮与悬浮的平衡条件

静止液体对物体的浮力为 `F浮=ρ液gV排`；物体重力为 `G=mg=ρ物gV物`。当没有其他竖直支撑且处于静态平衡时，`F浮=G`，因此 `ρ液gV排=ρ物gV物`。在 `g>0` 时约去重力加速度，得 `V排/V物=ρ物/ρ液`。此比例作为部分浸没漂浮比例的条件是 `0<ρ物<ρ液`；当两种平均密度相等时，完全浸没物体可呈中性浮力；若物体更密，模型不给出无支撑的自由漂浮平衡。不能把材料密度误当成空腔物体的平均密度，也不在此推断平衡稳定性。

默认复算：`V物=2.0 L=0.0020 m³`，`V排/V物=600/1000=0.60`，`V排=1.20 L=0.00120 m³`；`F浮=1000×9.8×0.00120=11.76 N`，`G=600×9.8×0.0020=11.76 N`。中性例 `ρ液=ρ物=1000 kg/m³、V物=1.2 L` 得 `F浮=G=11.76 N`；较密例 `ρ液/ρ物=800/1200 kg/m³、V物=1.0 L` 完全浸没时得 `F浮=7.84 N<G=11.76 N`，只作力比较。数值模型拒绝非正、非有限输入及溢出结果；动画范围 `500–1500 kg/m³、0.5–5 L` 仅为示例。方法交叉核对：[OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [OpenStax University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)。课程标准仅作课程范围背景；内容保持 `draft`、`lastReviewed=null`，来源核对和自动测试不等于学科审核。


## 上一批公式核对：连通器中的液面平衡

限定底部连通、同种静止均匀液体，且各自由面承受相同外压 `p₀`。同一水平面处静液压强相等：`pA=pB`。由 `pA=p₀+ρghA`、`pB=p₀+ρghB`，在 `ρ、g、p₀` 相同时约去相同项，得到 `hA=hB`。`Δp=ρgh` 仅表示相对于自由面的表压增量；深度处总压强为 `p=p₀+ρgh`。

默认复算：`ρ=1000 kg/m³、g=9.8 m/s²、h=2 m`，`Δp=1000×9.8×2=19,600 Pa`。参数为 `ρ=500–1500 kg/m³、h=0.5–4 m`，仅为动画示例范围。练习答案为 `1.5`、`23520`、`不能`；第三题明确外压不同不能直接推出等高。模型不模拟液体流动、毛细效应、不同液体或不同外压。来源：[OpenStax §11.4](https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid)、[Chapter 11 Conceptual Questions Q25](https://openstax.org/books/college-physics-2e/pages/11-conceptual-questions)、[UCSC Equilibrium Tubes](https://ucscphysicsdemo.sites.ucsc.edu/physics-5b6b-demos/equilibrium-tubes/)，仅作物理关系参考；记录为 `draft`、`lastReviewed=null`，尚未学科审核。

## 上一批公式核对：直流电路中的电功率与电能

模型对象为理想直流电源连接一个处于稳态、阻值不变的欧姆电阻，所有 `U、I、R、P` 都对应同一负载。欧姆定律给出 `I=U/R`；负载吸收功率为 `P=UI`。代入 `U=IR` 或 `I=U/R` 可得 `P=I²R=U²/R`，但这两式依赖欧姆电阻条件，不能泛化到电动机、电池或发光元件。若以负载吸收方向为正，`P` 显示其吸收功率大小；动画只显示非负标量，不讨论电源端口的被动符号约定。

仅当一段时间内功率恒定，才直接使用 `E=PΔt`；`P` 随时间变化的一般表达为 `E=∫P(t)dt`，本主题不实现该积分。时间控件用 min，先换为 s；`1 W=1 J/s`、`1 Wh=3600 J`、`1 kWh=3.6×10⁶ J`。量纲检查：`UI=V·A=W`，`PΔt=W·s=J`。

默认复算：`U=6 V、R=20 Ω、Δt=60 s`，`I=6/20=0.30 A`、`P=6×0.30=1.80 W`、`E=1.80×60=108 J=108/3600=0.0300 Wh=0.0000300 kWh`。10 min 时 `Δt=600 s`，故 `E=1080 J=0.300 Wh`。练习一：`12/30=0.40 A`、`12×0.40=4.80 W`、`4.80×120=576 J=0.160 Wh`。练习二：`24×300=7200 J=2.00 Wh=0.00200 kWh`。练习三复核与三种欧姆电阻功率式均一致，且不能将 `I²R` 用于任意电器。

OpenStax《College Physics 2e》[§20.2 欧姆定律](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits) 支持欧姆条件并非所有元件通用；[§20.3 电阻与电阻率](https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity) 讨论电阻与温度；[§20.4 电功率与电能](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) 支持 `P=UI`、恒功率能量关系、单位换算及欧姆电阻特定改写；《University Physics Volume 2》[§9.5](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power) 用于区分一般器件的端口功率与电阻耗散功率。教育部《义务教育课程方案和课程标准（2022年版）》仅作物理课程范围参照，不据此声称已确定具体教材、年级或单元。记录保持 `draft`、`lastReviewed=null`；来源核对与自动化不等于学科审核。

## 上一批：光的折射

`junior-refraction` 保持 `draft`、`lastReviewed=null`。在单平面二维界面上使用斯涅尔定律 `n1 sinθ1=n2 sinθ2`，且 `θ1、θ2` 均从法线量起。默认 `n1=1、n2=1.333、θ1=45°`，计算 `θ2≈32.04°`。非零入射时，光线进入高折射率介质后更靠近法线，进入低折射率介质后远离法线。折射率交互范围为 `1–1.7`、步长 `0.001`；入射角为 `0–89°`。

当从高折射率侧（`n1`）射向低折射率侧（`n2`）时，临界角满足 `sinθc=n2/n1`，即 `θc=arcsin(n2/n1)`；临界状态的折射角 `θ2=90°`，这不表示临界角本身为 90°。例如玻璃 `n1=1.5` 射向空气 `n2=1.0`，`θc≈41.81°`。等价判据为 `n1 sinθ1/n2=1`；严格大于 1 才是全反射。浮点比较使用小容差，避免把边界附近的数值误判为全反射。模型不涉及透镜、色散和反射强度。练习复算答案为 `22.03、48.59、0`，前两题要求两位小数精确输入。方法来源为 [OpenStax §25.3](https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction)、[Physics §16.2](https://openstax.org/books/physics/pages/16-2-refraction) 和 [§25.4](https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection)。 自动化验收：Vitest 72 个文件/403 项、完整开发版与根路径生产预览各 91 项、正式站定向 3 项均通过；Cloudflare Pages Production deployment ID `033178a0-ab9c-425c-911f-18402719eb28`。

## 上一批：平面镜成像的物像关系

理想平面镜可视作物体关于镜面的几何对称。若物体在镜前距离为 `dₒ`，则像点在镜后相同的垂直距离 `dᵢ=dₒ`；对镜面上任一点作垂线，物点和像点关于镜面对称，所以像高 `hᵢ=hₒ`，物体竖直方向不反转，像为正立、等大。以反射定律 `θᵢ=θᵣ` 作光线追迹，真实反射光线留在镜前；其镜后反向延长线相交于像点，因此像是虚像，不能投射到屏幕。距离均沿垂直镜面的方向测量，不把观察者看到的左右对应关系误作“像左右颠倒”。

实现只覆盖理想平面镜前的直立物体；默认 `dₒ=1.5 m、hₒ=1.0 m`，故 `dᵢ=1.5 m、hᵢ=1.0 m`。动画参数范围 `dₒ=0.5–3 m、hₒ=0.5–2 m` 是演示输入限制而非物理定律范围。练习复算：`dₒ=2 m→dᵢ=2 m`；`hₒ=1.2 m→hᵢ=1.2 m`；物距 `0.75 m→像距0.75 m`。不覆盖曲面镜、透镜、视野、光强、镜面缺陷或三维观察者位置。

方法核对来源：[OpenStax College Physics 2e §25.7 Image Formation by Mirrors](https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors) 说明平面镜像与物同大、位于镜后、镜后距离等于镜前物距，反射光线的反向延长线定位虚像且不能投屏；[OpenStax Physics §16.1 Reflection](https://openstax.org/books/physics/pages/16-1-reflection) 核对反射角以法线为基准以及像距等于物距。像高相等和正立由镜面对称几何推出。来源仅作关系核对，不代表中国教材映射或人工学科审核。当前条目保持 `draft`、`lastReviewed=null`。

验证：严格类型检查通过；Vitest 74 个文件、421 项；开发版与根路径生产预览各 94 项 Chromium 测试通过；正式站主题定向 3 项通过。Cloudflare Pages Production deployment ID `33f70a37-cb32-46b0-aae3-bb4fb7d4d78e`。自动化和来源交叉核对不等于教师/学科专家审核。

## 上一批：理想凸透镜焦距外成实像

`junior-converging-lens-real-image` 保持 `draft`、`lastReviewed=null`。范围仅为空气中的理想薄凸透镜、正焦距及 `dₒ>f`；交互滑块取 `f=0.5–1.0 m`、`dₒ=1.5–4.0 m`、`hₒ=0.5–2.0 m`，故所有组合都处于焦距外。薄透镜方程 `1/f=1/dₒ+1/dᵢ` 得 `dᵢ=f dₒ/(dₒ−f)>0`；正像距表示透镜另一侧的真实交点。由物像相似三角形，`m=hᵢ/hₒ=−dᵢ/dₒ`，`hᵢ=m hₒ`；负号表示倒立，`|m|` 的大小区分放大、等大和缩小。默认 `f=1 m、dₒ=2 m、hₒ=1 m`，结果 `dᵢ=2 m、hᵢ=−1 m、m=−1`。当 `f<dₒ<2f` 时实像放大，当 `dₒ=2f` 时等大，当 `dₒ>2f` 时缩小；`dₒ=f` 的平行出射/无穷远像、`dₒ<f` 的正立虚像及发散透镜均不在本主题范围。动画只作二维近轴主光线示意，不模拟厚透镜、像差、色散、有限孔径、光强或真实清晰度。

方法来源：[OpenStax College Physics 2e §25.6 Image Formation by Lenses](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[OpenStax Physics §16.3 Lenses](https://openstax.org/books/physics/pages/16-3-lenses)、[OpenStax University Physics Volume 3 §2.4 Thin Lenses](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses)。教育部课程标准仅作课程范围参照，不据此声称教材版本、年级或单元映射已经确认。

验收：严格类型检查；Vitest 76 个文件、444 项；全量开发版及根路径生产预览各 97 项；正式域名与部署别名各 3 项线上 Chromium 主题测试通过。Cloudflare Pages Production deployment ID `c27d8ceb-d4cc-4f0e-a2c9-43522e51e229`。来源核对和自动化结果不等于人工学科审核。


## 上一批公式核对：凸透镜焦距内虚像

`junior-converging-lens-virtual-image` 从 `1/f=1/dₒ+1/dᵢ` 整理得到 `dᵢ=fdₒ/(dₒ−f)`。对会聚透镜 `f>0` 且 `0<dₒ<f`，分母为负，所以 `dᵢ<0`；带符号放大率 `m=−dᵢ/dₒ=f/(f−dₒ)>1`，像高 `hᵢ=mhₒ>0`（直立物体 `hₒ>0`），对应物体同侧正立放大的虚像。默认值复算：`dᵢ=1×0.20/(0.20−1)=−0.25 m`，`m=−(−0.25)/0.20=1.25`，`hᵢ=1.25×1=1.25 m`。练习复算：`10 cm、5 cm→−10 cm`；`12 cm、4 cm→m=1.5`；物高 `2 cm` 时像高 `4 cm`。`dₒ=f` 使分母为零，代表平行出射、像在无穷远，必须排除有限虚像结果。方法参考 [OpenStax College Physics 2e §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[OpenStax Physics §16.3](https://openstax.org/books/physics/pages/16-3-lenses) 和 [University Physics Volume 3 §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses)；它们只作通用公式/符号约定参考，不代表中国教材映射或学科专家审签。记录仍为 `draft`、`lastReviewed=null`。

本批自动化验收：严格类型检查通过；Vitest 78 个文件、468 项通过；Chromium 开发和根路径生产预览各 100 项通过。Production 部署 ID `96f30075-1509-4795-85e7-7739ad095a61`；正式站与部署别名的主题定向浏览器检查通过。自动化不替代教师审核、真实设备触控或读屏验证。

## 上一批公式核对：理想凹透镜成虚像

`junior-diverging-lens-virtual-image` 采用真实物距 `dₒ>0`、正立物高 `hₒ>0` 与发散透镜焦距 `f<0`。由薄透镜公式 `1/f=1/dₒ+1/dᵢ` 整理得 `dᵢ=fdₒ/(dₒ−f)`；因为 `dₒ−f=dₒ+|f|>0`，故有限正物距下 `dᵢ<0`，且没有 `dₒ=f` 的奇点。放大率 `m=−dᵢ/dₒ=|f|/(dₒ+|f|)`，分子分母均正且分母大于分子，所以 `0<m<1`；`hᵢ=mhₒ>0`，像正立且缩小。负像距表示虚像位于物体同侧；从 `dᵢ=−|f|dₒ/(dₒ+|f|)` 可见 `|dᵢ|<|f|`，像位于物侧焦点与透镜之间。实际折射光线透镜后发散，只有反向延长线在虚像处相交，不能将虚像描述为实际光线会聚或可直接投屏。

默认值复算：`f=−1 m、dₒ=2 m、hₒ=1 m`，`dᵢ=(−1×2)/(2−(−1))=−2/3 m≈−0.67 m`，`m=−(−2/3)/2=1/3≈0.33`，`hᵢ=1/3 m≈0.33 m`。练习结果 `−5、0.5、1.5` 与当前主题数据一致。控件范围 `f=−1.0…−0.5 m、dₒ=0.8…4.0 m、hₒ=0.5…2.0 m` 只用于示例，不限制公式；极限 `dₒ→∞` 时 `dᵢ→f、m→0`，`dₒ→0⁺` 时 `dᵢ→0⁻、m→1⁻`，有限输入不取到这两个极限。

方法与符号交叉核对来源：[OpenStax College Physics 2e §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[OpenStax University Physics Volume 3 §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses) 和 [UT Austin 薄透镜讲义](https://farside.ph.utexas.edu/teaching/316/lectures/node141.html)。UT Austin 资料明确使用发散透镜 `f<0`、物侧虚像 `dᵢ<0` 与正放大率描述正立虚像，并给出虚、正立、缩小的结论。来源仅用于通用物理公式与符号约定核对，不代表中国教材年级映射或教师/学科专家审核。记录保持 `draft`、`lastReviewed=null`。

本批验收：严格类型检查通过；Vitest 80 个文件、478 项；Chromium 开发服务器和根路径生产预览各 103 项；根路径构建入口 JS 631.96 kB（gzip 190.21 kB），新动画懒加载块 7.23 kB（gzip 2.56 kB）。构建保留 Zod 依赖注释提示和 Three.js 大分块警告。Cloudflare Pages Production 部署 ID `08c44af1-3827-4cc4-94ba-867258a975e0`；正式域名抽查确认首页 56/21、主题入口、草稿、默认像距/放大率/像高、分类说明与 320 px 无横向溢出；自动化和来源核验不替代学科审核或真实设备测试。

## 上一批公式核对：焦耳定律与电流的热效应

模型仅限理想稳态直流中的单个恒定欧姆电阻，`I≥0、R>0、Δt≥0`。电阻耗散功率 `P=UI`；在欧姆关系 `U=IR` 下，`P=I²R`。若该功率在区间内恒定，能量转化 `Q=PΔt` 给出 `Q=I²RΔt`。量纲复核：`A²·Ω·s=(A·V)·s=W·s=J`；`Wh=J/3600`。默认 `(0.50 A)²×20 Ω=5.00 W`，`5.00 W×60 s=300 J=0.0833 Wh`。练习复算：`1.00²×30=30 W`，`30×120=3600 J`；`0.20²×50=2 W`，`2×300=600 J`；电流加倍、R 与时间不变时 `Q` 乘 `2²=4`，新热量 `1200 J`。

对时变欧姆电阻应表达为 `Q=∫I(t)²R(t)dt`；本实现不计算此积分，不把恒定区间公式当作任意电器的普遍热量表达。电阻受温度影响，因此不预测电阻温升、热容量、热传递、冷却或温度曲线；不模拟交流电、开关暂态、电机、电池、灯具或电源/导线内阻。参数 `I=0–2 A、R=10–60 Ω、Δt=0–10 min` 是交互范围，不是公式定义边界。持续时间输入分钟后换为秒。

方法来源：[OpenStax College Physics 2e §20.4 Electric Power and Energy](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) 核对 `P=UI`、欧姆电阻专属 `P=I²R` 及恒功率下能量关系；本主题将 `Q=I²RΔt` 明确作为上述关系在恒流、恒阻时间段的推导，而非声称来源把它列为适用于任意负载的公式。[§20.3 Resistance and Resistivity](https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity) 核对电阻与温度的关联，[第 20 章总结](https://openstax.org/books/college-physics-2e/pages/20-section-summary) 作交叉核对。教育部 2022 课程标准仅作范围背景，不代表中国教材具体年级、册次映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

严格类型检查、Vitest 86 个文件/508 项、开发版与根路径生产预览各 110 项 Chromium 测试及根路径构建均通过；自动化只验证实现内部一致，不替代教材核验与学科审核。

## 上一批公式核对：比热容与温度变化

- **关系式与范围**：`Q=mcΔT`，其中 `Q` 为传入物体、用于改变其温度的能量；`m>0`，`c>0`，本模型只取 `ΔT≥0`。要求单一均匀物质保持同一物态，并可将所选温度区间内的 `c` 近似视为常量；假定没有对外做功或其他能量交换。此处不计算相变潜热、蒸发、混合/量热器、散热、温度梯度或 `c(T)` 变化。
- **量纲检查**：`kg×J/(kg·°C)×°C=J`；温差的数值用摄氏度或开尔文相同。单位中 °C 表示温差单位，而非温度绝对零点。
- **默认值复算**：`m=0.50 kg、c≈4184 J/(kg·°C)、ΔT=50°C`，`Q=0.50×4184×50=104,600 J=104.6 kJ`。使用铜的近似 `c≈385 J/(kg·°C)` 时，`1.00 kg` 升高 `50°C` 得 `19,250 J=19.25 kJ`。
- **练习复算**：`0.20×4184×20=16,736 J`；`1.00×385×50=19,250 J`；`0.10×4184×80=33,472 J`。输入有限性、正质量/比热容、非负温差和溢出由 `src/lib/specificHeat.ts` 校验；零温差给出零传入能量。
- **来源**：[USGS Specific Heat Capacity and Water](https://www.usgs.gov/water-science-school/science/specific-heat-capacity-and-water) 用于核对水约 `4184 J/(kg·°C)` 与铜约 `385 J/(kg·°C)` 的近似物性值；[SUNY Physics §14.2 Temperature Change and Heat Capacity](https://courses.lumenlearning.com/suny-physics/chapter/14-2-temperature-change-and-heat-capacity/) 用于核对 `Q=mcΔT` 的简单温度变化关系及固定物态条件。课程标准只作学段背景，来源不等同中国教材映射或人工审核。主题保持 `draft`、`lastReviewed=null`。

本批严格 TypeScript 检查通过；Vitest 88 个文件、525 项通过；完整 Chromium 开发版和根路径生产预览各 113 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 649.48 kB（gzip 195.64 kB），动画懒加载块 5.80 kB（gzip 2.20 kB）；仍有 Zod 注释提示与 Three.js 3D 分块体积警告。自动化不替代学科、教材或真实设备验收。Cloudflare Pages Production deployment `7d848235-3a8f-41c8-9fcf-1e33c2aa473e`（Source `6434614`）正式域名及[部署别名](https://7d848235.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)各 3 项 Chromium E2E 通过；实现提交 `64346145fe2752230b3891a96fa33c2bd8427756` 已推送公开 `main`。这些发布与自动化结果不改变草稿状态或 `lastReviewed=null`。


## 历史批次公式核对：同种液体混合后的热平衡温度

- **关系式与范围**：仅限两份同种液态水在理想绝热条件下混合，并使用相同且近似恒定的比热容 `c`。热水初温 `T_h` 高于冷水初温 `T_c`，两份质量均为正；忽略杯壁/量热器热容、环境热交换、蒸发、相变和外界做功。热水放热量与冷水吸热量按大小表示，故 `Q_h=Q_c`；代入 `Q=mcΔT` 得 `m_hc(T_h−T_f)=m_cc(T_f−T_c)`。约去共同的 `c` 并整理得到 `T_f=(m_hT_h+m_cT_c)/(m_h+m_c)`。若材料不同或比热容不同，不能使用本主题的简单质量加权式。
- **量纲及温标检查**：比热容项的量纲为 `kg×J/(kg·°C)×°C=J`；温差的数值用摄氏度或开尔文相同。因两种水的热容量相同且权重归一，摄氏温度的加权平均可直接用于求共同温度；结果应位于 `T_c` 与 `T_h` 之间。
- **默认值复算**：`m_h=0.20 kg、T_h=80°C、m_c=0.40 kg、T_c=20°C`，`T_f=(0.20×80+0.40×20)/0.60=40°C`。热水放热 `0.20×4184×(80−40)=33,472 J`；冷水吸热 `0.40×4184×(40−20)=33,472 J`，满足绝热能量收支。
- **练习复算**：`0.40 kg、80°C` 与 `0.20 kg、20°C` 得 `60°C`，两侧各 `33,472 J`；等质量 `0.30 kg` 的 `70°C` 与 `30°C` 得 `50°C`，两侧各 `25,104 J`；`0.40 kg、90°C` 与 `0.20 kg、30°C` 得 `70°C`，两侧各 `33,472 J`。输入有限性、正质量、合理水温、热水初温高于冷水及总质量/计算结果溢出由 `src/lib/thermalEquilibriumMixing.ts` 校验。
- **来源**：[OpenStax University Physics Volume 2 §1.4](https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry) 核对热隔离系统中冷物体吸热量与热物体放热量相等及共同平衡温度；[OpenStax Chemistry 2e §5.2](https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry) 交叉核对理想量热的零净热量条件和忽略环境热交换。公式按本主题的同种水假设独立整理，不照录教材例题。课程标准仅作学段背景，不构成中国教材年级映射或人工学科审核；主题保持 `draft`、`lastReviewed=null`。

本批严格 TypeScript 检查通过；Vitest 91 个文件、550 项通过；Chromium 开发版和根路径生产预览各 116 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 655.34 kB（gzip 197.24 kB），热平衡动画懒加载块 6.96 kB（gzip 2.48 kB）；Three.js 3D 分块 891.51 kB 的体积警告仍在。自动化不替代学科、教材或真实设备验收。


## 较早批次：冰在熔点熔化时的潜热

一般物理关系经 [OpenStax Physics §11.3](https://openstax.org/books/physics/pages/11-3-phase-change-and-latent-heat)、[University Physics Volume 2 §1.5](https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes) 和 [College Physics 2e §14.3](https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat) 交叉核对：相变潜热按已熔化质量计算，熔化过程中温度保持在熔点。水的熔化潜热取约 334 kJ/kg。实现仅为固定初始 0°C、标准大气压纯冰熔化模型；引用不构成中国教材映射或学科签核，主题继续保持 `draft`。Cloudflare Pages Production 部署 `6b4bd867-be00-4705-9f8d-6bffb01cf0ef` 已完成；线上定向验收于正式域名与部署别名各 3 项通过，自动化仅核验代码/界面，不构成公式学科签核。

## 上一批公式核对：弹簧弹力与伸长量——胡克定律

`Fₛ=−kx` 中，`x` 是相对未形变平衡位置的一维位移，向右取正；`k>0` 是劲度系数，量纲为 `N/m`，因此 `kx` 的单位为 N。负号表达恢复力与形变方向相反：伸长 `x>0` 时 `Fₛ<0`，压缩 `x<0` 时 `Fₛ>0`。模型只把单根理想弹簧限制在线性弹性区的小形变响应，并计算静态力，不由公式外推振荡、速度、加速度、阻尼或势能。该主题保持 `draft`、`lastReviewed=null`。

默认值复算：`−(40 N/m)(+0.050 m)=−2.0 N`；压缩 `x=−0.050 m` 时同一弹簧力为 `+2.0 N`；`x=0` 时弹簧力为 0。方法来源：[OpenStax College Physics 2e §5.3](https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain) 核对小形变线性区及弹性边界，[OpenStax Physics §5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion) 核对弹簧恢复力 `F=−kx` 和劲度系数单位。来源用于概念与符号核对，不表示中国教材映射或人工审核。本批严格 TypeScript 检查通过，Vitest 97 个文件/606 项和根路径生产预览 Chromium E2E 125 项通过；正式域名与部署别名上的专属线上 Chromium E2E 各 3/3 通过。实现提交 `a5f52d39787bd8fd4934a5963d9d6521df585537` 已推送公开 main，并部署为 Cloudflare Pages Production `5f05fe81-3a5a-4b4a-9e04-7d7723565265`。自动化验收不等同教材映射或学科审核。

## 历史批次公式核对：弹簧的弹性势能与形变量

`Uₛ=½kx²`，并且从初态到末态 `ΔUₛ=½k(x_f²−x_i²)=−Wₛ`。这里 `x` 相对未形变位置取值，`k>0`；模型限定单根理想弹簧的小形变线性弹性范围。以未形变位置为势能零点，只有在准静态、无耗散且动能变化可忽略时，外力功才等于势能增加；不模拟振荡、阻尼、非线性或永久形变。

默认复算：`k=40 N/m、x=+0.050 m` 时 `Uₛ=½×40×0.050²=0.050 J`；`x=−0.050 m` 因平方相同也为 `0.050 J`；`x=0` 时 `Uₛ=0`。主题练习答案为 `0.05 J、0.04 J、0.05 m`，分别由 `½×40×0.050²`、`½×50×(−0.040)²` 和 `|x|=√(2×0.10/80)` 得到。来源：[OpenStax College Physics 2e §7.4 Conservative Forces and Potential Energy](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy) 与 [University Physics Volume 1 §8.1 Potential Energy of a System](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system)，仅作一般关系参考，不声称中国教材映射或学科审核。

本批仍为 `draft`、`lastReviewed=null`；本地验证：严格 TypeScript 检查通过，Vitest 99 个文件/623 项通过，根路径生产预览 E2E 128/128 通过。实现提交 `ca70388b79223b438a7463ea34f79ec858981eb7` 已推送公开 `main` 并部署 Cloudflare Pages Production（ID `c8f60edb-2a25-4b95-8cc7-421131f1a5ce`）。正式域名和部署别名均通过线上专项检查；自动化验证不等同教材版本核验或教师/学科专家审核。


## 历史批次公式核对：大气压与托里拆利水银气压计

### 工程自动化验收

严格 TypeScript 检查通过；Vitest 107 个文件、687 项通过；根路径生产预览 Chromium E2E 141/141 通过；根路径 Production 构建成功。提交 `076473ec02cad4e6badcffae933a9328cddaceed` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b00d8178-70c4-4e47-bd61-3b3f50256bf3`。正式域名与部署别名均通过线上专项 Chromium 核验。该验收仅说明代码和交互自动化结果，不代表来源、教材映射或学科审核。

理想静止液柱满足 `p_bottom=p_top+ρgh`，其中 `h` 沿重力方向所对应的垂直高度差，不是玻璃管总长或沿管长度。托里拆利装置中，管内液柱下端与槽面同高、同一静止液体压强相等；槽面承受大气压，管顶在理想模型中近似真空，所以 `p_atm≈ρ_Hggh`，更一般的边界需保留 `p_top`。这里得到的是大气**绝对压强**；不要把 `ρgh` 称作大气压的表压。若比较两个都受同一大气压作用的自由液面，该共同外压会抵消。

代表值复算：`101325/(13600×9.81)=0.7594666307 m≈759.47 mm`；以 `ρ_water=1000 kg/m³` 代入，等效水柱为 `10.3287461774 m≈10.33 m`。`760 mm` 是对约 `759.47 mm` 的常用近似。模型忽略管顶汞蒸气压、毛细效应、温度依赖密度、当地重力、天气/海拔变化及读数误差；这些值和边界只支持本草稿的理想演示。

来源：[OpenStax College Physics 2e §11.6](https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement) 用于核对绝对压强/表压及液柱测压概念；[University Physics Volume 1 §14.2 Measuring Pressure](https://openstax.org/books/university-physics-volume-1/pages/14-2-measuring-pressure) 用于核对静止流体深度压强、托里拆利气压计及管顶近真空；[OpenStax Chemistry 2e §9.1](https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure) 用于交叉核对托里拆利气压计与约 760 mm Hg 的标准示例。来源不表示中国教材映射、年级确认或学科审签；主题保持 `draft`、`lastReviewed=null`。

## 历史批次本地验收（理想定滑轮）

定滑轮主题保持 `draft`、`lastReviewed=null`。严格 TypeScript 检查通过；全量 Vitest 110 个文件/694 项通过；根路径生产构建通过；根路径生产预览 Chromium E2E 144/144 通过。默认值 `5 kg、9.8 m/s²、0.50 m` 在纯模型、动画读数和 E2E 中对应 `49 N、0.50 m、24.5 J`。自动化仅校验实现一致性，不等同教材映射或学科审核。


## 已发布公式复核：正三棱柱的体积、侧面积与表面积（2026-12-06）
新增 `senior-regular-triangular-prism` 与动画注册项 `regular-triangular-prism-3d`。范围限定为两个全等正三角形底面、侧棱垂直底面的正三棱柱，`s>0、h>0`；`B=√3s²/4`、`V=Bh`、`S侧=3sh`、`S全=2B+3sh`。默认 `s=4 cm、h=6 cm` 时，`B=4√3 cm²`、`V=24√3 cm³`、`S侧=72 cm²`、`S全=(72+8√3) cm²`。

动画几何已统一前后底面与柱高向量；进度 `p` 表示从底面沿柱高方向截取的高度比例，截取子棱柱体积为 `pV`，不是时间。`p=0` 时不显示子棱柱；图形为二维 SVG 标注示意，不代表真实折叠、三维测量或物理运动，也不以透明度冒充体积/面积。

主题固定为 `reviewStatus: 'draft'`、`lastReviewed: null`。参考链接：[OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area)、[OpenStax Formula Review](https://openstax.org/books/contemporary-mathematics/pages/10-formula-review)；教育部课程背景：[教育部通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。这些链接仅作公式与课程背景参考，不声称教材映射或人工学科审核；真机触控与读屏验收仍待完成。

验证历史保留如下：全量 Vitest 初轮 **1408/1413**，另轮 **1410/1413**，随后 **1413/1413**；最终修正几何后 **244 文件、1416/1416**。严格 `typecheck` 与根路径 Production 构建通过；专项最初旧版 **2/2**，修正后独立端口现版 **4/4**。全量 Playwright 曾误连旧预览，结果 **0/552**，因测试环境错误不能称为通过；其后一次重跑卡住并中止，未得到完整结果；随后在独立 **4187** 端口全量运行时发现 22 条旧首页高中数学数量断言仍为 45（当前真实为 46），主动中止，实报 **168 通过、4 中断、382 未运行、0 失败**，不计作全量通过；该轮后已仅精确修正这 22 条断言，完整回归在独立端口重跑 **554/554 通过、0 失败**。额外桌面 Chromium 320px 视口检查：页面无横向溢出，动画区域可聚焦并用方向键横向滚动；这不是触控或读屏验收。

公式复核要点：正三角形底面积 `B=(√3/4)s²`；棱柱体积为底面积乘高 `V=Bh`；三个矩形侧面面积之和为 `S侧=3sh`；总表面积为 `S全=2B+S侧`。上述默认值按精确式保留，未将近似值冒充精确值。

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

## 单项式乘多项式（两项正系数）（2026-12-20）
本专题限定 `k,a,b∈{1,…,6}`，演示 `kx(a+bx)=kax+kbx²`。分配律给出 `kx·a=kax` 与 `kx·bx=kb(x·x)=kbx²`，再汇总两项；默认 `3x(2+3x)=6x+9x²`，练习 `4x(2+3x)=8x+12x²`。这是多项式恒等式，对所有实数 `x`（包括 `x=0`）成立；控件边界仅是有限正系数示例，不涵盖负系数、多个括号、公式法、分组、方程或一般多项式乘法解析器。

来源仅采用 [OpenStax Elementary Algebra 2e §6.3](https://openstax.org/books/elementary-algebra-2e/pages/6-3-multiply-polynomials) 的 “Multiply a Polynomial by a Monomial” 小节：逐项分配单项式并化简。该来源不用于推定中国教材年级或单元；专题保持 `draft`、`lastReviewed=null`，自动化测试不替代人工学科审核。

发布核验：源码提交 `baf9a5cd8ba265431905768d41aacf20c6d5cc17` 已推送 `main`；Production 部署 `2ee2bbb5-192d-4a97-81e3-61a9b509bea4`。全量 Vitest 2193/2193 通过，正式域与部署别名专项 Chromium 各 4/4；两域 270 个发布文件全部逐字节和 SHA-256 匹配本地构建。公式仍严格限于上述正系数范围，课程映射与人工学科审核待核。

## 两个二项式相乘（正系数）（2026-12-20）
参数 `a,b,c,d∈{1,…,6}`，公式为 `(ax+b)(cx+d)=acx²+adx+bcx+bd=acx²+(ad+bc)x+bd`。四项分别来自两个括号各两项之间的四次相乘；中间 `adx` 和 `bcx` 都是一次项，合并系数得到 `(ad+bc)x`。恒等式对所有实数 `x` 成立。默认 `(2x+3)(x+4)=2x²+11x+12`；练习 `(3x+2)(2x+1)=6x²+7x+2`。来源：[OpenStax Elementary Algebra 2e §6.3](https://openstax.org/books/elementary-algebra-2e/pages/6-3-multiply-polynomials) 的 “Multiply a Binomial by a Binomial” 分配律示例。只覆盖正系数二项式，不延伸到负系数、更多项、特殊乘法公式或方程。

发布核验：源码提交 `86e7e7d6974d2fc3ace5d7c9034a2939144b3ddf` 推至公开 `main`；Cloudflare Pages Production/main 部署 `001fd7f1-2420-4671-b922-a3e097193b49`。全量 Vitest 2200/2200、全站 Chromium 838/838；正式域和部署别名专项各 4/4，双域 dist 资源 542/542 均逐字节及 SHA-256 匹配本地构建。公式范围和来源见上节；课程年级/单元映射、人工学科审核仍待核实。

## 平方差公式（共轭二项式）（2026-12-20）
由分配律逐项相乘：`(x+a)(x−a)=x²−ax+ax−a²`；中间两项互为相反数，故对任意实数 `x` 有 `(x+a)(x−a)=x²−a²`。专题仅将 `a∈{1,…,6}` 作为交互演示的正整数范围，不限制恒等式的一般适用范围。默认 `a=4` 得 `(x+4)(x−4)=x²−16`，练习 `a=5` 得 `(x+5)(x−5)=x²−25`。

概念依据为 [OpenStax Elementary Algebra 2e §6.4](https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products) 中共轭二项式乘积，交叉核对 [OpenStax College Algebra 2e §1.4](https://openstax.org/books/college-algebra-2e/pages/1-4-polynomials) 对平方差与交叉项相消的表述。来源用于核对代数恒等式，不表示中国教材的年级或单元映射。主题保持 `draft`、`lastReviewed=null`，教师/学科专家审核待核。

发布核验：源码提交 `a27305a0ad50007111b52364211787b22ac0d309` 已推送公开 `main`，Cloudflare Pages Production 部署 `5b0f0ffd-c0d6-4e12-8606-90839f57f886`。全量 Vitest 2206/2206、严格 TypeScript 和主题索引 192 项通过；正式域与部署别名专题 Chromium 各 4/4，双域 272 个 dist 文件共 544/544 次 HTTP 200 响应均与本地字节数及 SHA-256 一致。

## 完全平方公式（平方二项式）（2026-12-20）
平方表示二项式乘以自身：`(x+a)²=(x+a)(x+a)=x²+ax+ax+a²=x²+2ax+a²`；同理 `(x−a)²=x²−ax−ax+a²=x²−2ax+a²`。两式对所有实数 `x,a` 成立，参数 `a∈{1,…,6}` 仅为交互示例范围。默认加号例为 `(x+4)²=x²+8x+16`，减号例及练习为 `(x−5)²=x²−10x+25`。完全平方的两个交叉项同号，合并后是 `±2ax`；它不同于共轭二项式乘积中的相反项相消。

概念依据为 [OpenStax Elementary Algebra 2e §6.4](https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products) 的 “Square a Binomial Using the Binomial Squares Pattern”：首项和末项分别平方，两个相等的交叉乘积合并成两项乘积的两倍。来源用于核对代数恒等式，不代表中国教材年级或单元映射。主题保持 `draft`、`lastReviewed=null`，人工学科审核待核。

发布核验：源码提交 `b75fc4ca7e9d867c10e7617fc50d0df8afe83100` 已推送公开 `main`；最终 Cloudflare Pages Production/main 部署 `f2a9c65d-aa78-4e7c-bd8a-fed511314221`，来源 `b75fc4c`。正式域与部署别名专题 Chromium 各 4/4；双域 273 个 dist 文件共 546/546 次请求均为 HTTP 200，字节数与 SHA-256 匹配。全量 Vitest 2,214/2,214、严格 TypeScript、193 条结构化主题索引及根路径 Production 构建通过。


## 初中数学：平行线被截线所截——同旁内角互补（2027-01-02）

令不同平行线 ℓ₁∥ℓ₂ 被截线 t 截于 P、Q；A、B 分别沿两平行线向左，D 在 t 上且位于 P 的另一侧。`∠APQ` 与 `∠BQP` 位于两平行线之间并在截线同一侧。由于射线 PQ 与 PD 是反向射线，`∠APQ` 与 `∠APD` 构成平角：`m(∠APQ)+m(∠APD)=180°`。又因 ℓ₁∥ℓ₂，`∠APD` 与 `∠BQP` 为对应角，故二者相等。代入得 `m(∠APQ)+m(∠BQP)=180°`；若 `m(∠APQ)=θ`，则 `m(∠BQP)=180°−θ`。辅助对应角只用于该证明，不延伸成另一项教学专题。

默认 `θ=60°` 得另一角 120°；示例 `64°` 得 `116°`，练习 `128°` 得 `52°`。动画输入 `30°≤θ≤150°` 仅是有限整数示例范围，不限制定理的一般成立条件。概念来源为 [CK-12 Basic Geometry Concepts §3.6 · Same Side Interior Angles](https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/3.6/primary/lesson/same-side-interior-angles-bsc-geom/)，用于核对同旁内角的定义与平行线被截时的互补性质；教育部《义务教育数学课程标准（2022年版）》仅作第四学段范围背景，不代表具体教材版本、年级或单元已核实。专题保持 `draft`、`lastReviewed=null`，自动化校核不替代人工学科审核。

本地模型、动画和主题覆盖定向 Vitest **108/108**；完整 Vitest **498 个测试文件、3,149/3,149**；专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,049/1,055**，6 项失败均在本专题范围外，分类与 Production 双域结果见 `ROADMAP.md`。源码提交 `fc0cbf7db722d9f236316da39e768cca3f022f86` 已推送授权公开 `main`；Cloudflare Pages Production/main 部署 `d28d88b0-e08b-40d4-aba5-070a6a77ed14`，正式域和别名专题 Chromium 各 **3/3**，两域 **682/682** 次资源 GET 均 HTTP 200 且响应长度与 SHA-256 匹配本地。完整关键资源和 ZIP 指纹见 `ROADMAP.md`。
