## 小学数学：简单可能性——必然、可能与不可能（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-simple-likelihood` | 简单可能性：必然、可能与不可能 | 小学数学主题参考；年级与教材版本待核 | `draft` |

固定等分四格转盘只含红、蓝、黄、绿。固定事件“转到红色”判为可能（有红色格，但也有其他格，所以可能但非必然），“转到紫色”判为不可能（没有紫色格），“转到任意颜色”判为必然（一定停在四种颜色中的一种）。专题只做三类语言分类与步骤讲解，不做随机模拟、数值概率、分数百分数或开放编辑。MathsLinks [ACMSP047](https://mathslinks.net/browse/2_ACMSP047) 仅作 chance、certain、possible、impossible 概念参考，不用于中国教材年级映射。主题保持 `draft`、`lastReviewed=null`。

覆盖验收：源码注册、索引、模型和动画定向 Vitest **41/41**；完整 Vitest 首轮 **2,564/2,566**，其中超时的 `CourseNavigation` **5/5** 与 `MagneticWireForceAnimation` **9/9** 后续隔离通过，累计 **2,566** 项均至少通过一次。严格 TypeScript、`npm run check:topic-index`、`git diff --check` 与根路径 Production 构建通过；运行时主题总数 **219**，小学数学 **35**。专题 Playwright **3/3**（首页入口、三事件切换与步骤、320px 练习/无横向溢出）。全站根路径 Production 预览首轮 **906/931**；修正 18 处旧 34 条基线后，受影响的 19 个规格共 **48/48** 通过；完整复跑 **924/931**。余下 7 项既有溢出失败经三份规格单 worker 隔离复测仍失败（课程目录 320px 4 项、混联电路公式 1 项、阶段七首页 320px 与 768px 各 1 项），因此全站 E2E 不能记为通过；这 7 项不在本专题改动范围。教材映射、人工学科审核、真机触控与读屏检查待完成。

Production 双域验收：源码提交 `1e3dfca12951ce7186b2e2de20151faee156c6e2` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `62bf4f9e-ea8d-44bb-98f2-33d5433d42a0` 为 Production/main、来源 `1e3dfca`，部署别名为 [62bf4f9e.mathphysics-3d.pages.dev](https://62bf4f9e.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-simple-likelihood)与部署别名专题页的 Chromium 各 **3/3**；301 个本地 `dist` 文件在两域共 **602/602** 次 GET 均为 HTTP 200，响应大小与 SHA-256 逐项匹配。

归档 ZIP `/workspace/MathPhysics-3D/dist-primary-simple-likelihood.zip` 含 **301** 个 `dist` 文件、未压缩 **5,579,595 B**、压缩后 **2,274,005 B**，SHA-256 `10a3df0537ac9d295eb98eab0020a51b1de4a563138b7f1314f17d63f0f13e66`。ZIP 逐文件匹配本地 `dist`；实际 Production 上传的是根路径 `dist`。

## 小学数学：固定整数数据的频数表——逐值计数与总数核验（2027-01-02）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-frequency-table-fixed-integer-data` | 固定整数数据的频数表：逐值计数与总数核验 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定 15 条虚构整数记录 `[2,1,3,2,4,1,5,3,2,4,1,2,5,3,4]`，升序列出 `1、2、3、4、5`，频数依次为 `3、4、3、3、2`；合计 `3+4+3+3+2=15`，与原记录条数一致。只做升序逐值计数与合计核验，不比较众数，不扩展到相对频数、百分率、概率、其他统计量或开放输入。频数定义和合计关系参考 [OpenStax Introductory Statistics 2e §1.3](https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement)；逐值计数方法参考 [NIST Integer Frequency Table](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/intfreq.htm)，其面向卡方检验的低频合并建议不属于本专题范围。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、主题登记与覆盖定向 Vitest **87/87**；主题汇总断言 **10/10**；完整 Vitest **488 个测试文件、3,081/3,081**。严格 TypeScript、**249** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,027/1,034**；7 项范围外失败为课程导航窄屏 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 横溢各 1 项；全站 E2E 不记为通过。根路径 `dist` 共 **333** 个文件、**5,952,428 B**；专属动画块 `PrimaryFrequencyTableAnimation-B9j4q2yS.js` 为 **5,472 B**。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `e6b2d1c17847409fae8eb0ed77f74c0eaf58a5e5` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `9103db5a-b4bd-44bf-a68e-e36986003755` 为 **Production/main**、来源 `e6b2d1c`，部署别名为 [9103db5a.mathphysics-3d.pages.dev](https://9103db5a.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-frequency-table-fixed-integer-data)与部署别名专题页 Chromium 各 **3/3**。两域全部 **333** 个 `dist` 文件各 **333/333**、共 **666/666** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地构建；Wrangler 上传 **259** 个文件、复用 **74** 个缓存文件。Production 发布的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-frequency-table-fixed-integer-data.zip` 含 **333** 个文件、未压缩 **5,952,428 B**、压缩 **2,373,835 B**，SHA-256 `3c2c1573e9b36951871b6dd6ba3f323de82dc117d583381a0409e06a97c7c343`；文件集和逐文件字节均与 `dist` 完全匹配，ZIP 仅作归档，Production 上传的是 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `50be0e9fadd6f66f652f2f7cbbcc7905e44236f9a94eb6d266b351a62d77ee97` |
| `assets/index-BNFb2t8C.js` | 664,868 B | `7d91fdf172f0d03aa4d3dbcab0651cf44e8def05873c93d86377347d29751f12` |
| `assets/index-iSI1PxpL.css` | 232,911 B | `04aa9026a96dab2b58879eefb987f30217c5809f8f99e0cc1d21faea24fb5876` |
| `assets/TopicPage-_bUgSHp4.js` | 107,079 B | `f4e0b21688ea429c12f08988636172f397cf5ffc69adc5b1696078dae09fa546` |
| `assets/PrimaryFrequencyTableAnimation-B9j4q2yS.js` | 5,472 B | `246e69795b06f7b2d027eb7df1e77fedde13ed239ae8941bca56b208401391df` |

Turnstile 仍延后至所有内容批次完成后。

## 小学数学：用量角器测量和画整度角（2027-01-02）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-angle-measurement-protractor` | 用量角器测量和画整度角 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

范围限定 0°–180°整度角，半圆量角器每 1°一格、每 10°标数。测量时将中心对准顶点、0°基线对齐起始射线，从其对应的正确 0°端读取另一射线；作图时由指定刻度定位第二条射线。CCSS 4.MD.C.6 与 4.MD.C.5(a) 仅作使用量角器测量/作图和角度单位理解的方法参考，不推断中国教材年级映射。只做测量和按角度画图，不扩展到角分类、角相加、余角/补角、三角函数或综合几何；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题登记与覆盖定向 Vitest **86/86**；总数基线更新为主题 **250**、小学数学 **62** 后，完整 Vitest **490 个测试文件、3,088/3,088**。严格 TypeScript、**250** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,030/1,037**；7 项范围外失败为课程导航 5 项（320px 首页溢出、目录键盘收起/Escape 焦点、窄屏目录面板及 dark/light 各 1 项）、混联电路公式窄屏 1 项、阶段七首页 320px 横溢 1 项，因此全站 E2E 不记为通过。`dist` 共 **334** 个文件、**5,964,295 B**；专属动画块 `PrimaryAngleMeasurementAnimation-B4tsIWlm.js` 为 **5,118 B**。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `f438882b2ef076c70e30a90ad3945fdf6e83b30e` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7791afd0-a485-40ba-98c7-6af12fc396c2` 为 **Production/main**、来源 `f438882`，别名为 [7791afd0.mathphysics-3d.pages.dev](https://7791afd0.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-angle-measurement-protractor)与部署别名专题页 Chromium 各 **3/3**。两域全部 **334** 个 `dist` 文件各 **334/334**、共 **668/668** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建；Wrangler 上传 **260** 个文件、复用 **74** 个缓存文件。Production 发布的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-angle-measurement-protractor.zip` 含且仅含 **334** 个 `dist` 文件，未压缩 **5,964,295 B**、压缩后 **2,382,017 B**，SHA-256 `0c48b368483afae14c9e97a0f65b171f2835f27f093c85f1a7cd8c5270ff7dc3`；文件集及逐文件内容与 `dist` 完全一致。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `c1c78a9b2518b4fca8b17fcfa0b21fd9eaba82d4f5512f4b796818b7d3673b88` |
| `assets/index-CuzWQ024.js` | 666,157 B | `8542ce021e7341eeff3ac32e38f9d87229b5cb4abb02eaec7aeba0d9e664be3c` |
| `assets/index-DuiTjlrU.css` | 234,748 B | `5fb5f8030b6cdf0321530f2f883de9dfc6cb5545129e77f6ec26a999acc71d9d` |
| `assets/TopicPage-DCRhwYe8.js` | 107,278 B | `4303b4320c327e1353009782f9bda0bebd7f619bf2d8148a76ab6f88e5030289` |
| `assets/PrimaryAngleMeasurementAnimation-B4tsIWlm.js` | 5,118 B | `a1e247102264672690b1e7ec049f357e6d58fa8bf2fa5cade146d8524d45a82f` |

Turnstile 仍延后至所有内容批次完成后。

## 小学数学：角的分类——锐角、直角、钝角与平角（2027-01-02）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-angle-classification` | 角的分类：锐角、直角、钝角与平角 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

交互范围为 1°–180°整度凸角，以 90°作比较基准：锐角满足 `0°<θ<90°`，直角 `θ=90°`，钝角 `90°<θ<180°`，平角 `θ=180°`。0°是零角，不属于这四类；大于 180°的反角不在范围内。独立动画逐步显示起始射线、90°参考射线、角度弧和四类范围卡片，并随角度参数更新当前分类。只做角的类别判定，不重复前一专题的量角器测量和作图，也不扩展到角相加、余角/补角、三角函数或综合几何。定义参考 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，不据此推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题与覆盖登记定向 Vitest **4 文件、88/88**；完整 Vitest **492 个测试文件、3,095/3,095**；严格 TypeScript、**251** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**；全站根路径 Production-preview E2E **1,033/1,040**，7 项范围外失败为课程导航 320px 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项，全站不记为通过。开发模式首轮因共享 KaTeX 字体路径被 Vite 拒绝返回 403，Production-preview 专项复测通过。

**Production 双域验收**：源码提交 `36b8f78a279afd81cca824ee121e3bb6794f9d54` 已推送并 fetch 核对授权公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `37a39428-8c16-463c-afec-e5c7eb36e0de` 为 **Production/main**、来源 `36b8f78`，别名 [37a39428.mathphysics-3d.pages.dev](https://37a39428.mathphysics-3d.pages.dev)。正式域和部署别名专题 Chromium 各 **3/3**；两域 **336** 个 `dist` 文件共 **672/672** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地。Wrangler 上传 **262** 个文件、复用 **74** 个缓存文件。

ZIP `/workspace/mathphysics-fraction-next/dist-primary-angle-classification.zip` 含且仅含 **336** 个构建文件、未压缩 **5,976,777 B**、压缩后 **2,381,597 B**，SHA-256 `e12ff93cc6eb5b5a27341dbe8853cbebf0c24e966d5f4766b9d7acd968c64fa7`；文件集与逐文件内容 **336/336** 一致。Turnstile 仍延后至所有内容批次完成后。

## 小学数学：余角与补角：角度和决定关系（2027-01-02）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-angle-complementary-supplementary` | 余角与补角：角度和决定关系 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

互余角满足 `α+β=90°`，互补角满足 `α+β=180°`；已知一角时分别以 `90°−α` 或 `180°−α` 求另一角，并检查两角均为正。角对关系只由角度和决定，不要求相邻或共顶点；动画将每个角分在不同顶点绘制。滑块以 1°–89°整度示例角同时显示其余角和补角，练习另覆盖 90°+90°。概念定义参考 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，不据此推断中国教材年级、版本或顺序；范围不包含量角器、角分类、相邻角定理、垂直角、平行线或三角形角和。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题和覆盖定向 Vitest **7 文件、107/107**；完整 Vitest **494 文件、3,106/3,106**。严格 TypeScript、**252** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**；全站根路径 Production-preview E2E **1,037/1,043**，6 项范围外失败为课程导航 320px 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 1 项；因此全站 E2E 不记为通过。

Production 双域验收：源码提交 `cb51da49847de87a146f258a30b711ac6535bb3a` 已推送并 fetch 核对授权公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `12ae2ddd-7a96-42b2-a5d0-47f2385f01ca` 为 **Production/main**、来源 `cb51da4`，别名 [12ae2ddd.mathphysics-3d.pages.dev](https://12ae2ddd.mathphysics-3d.pages.dev)。正式域与部署别名专题 Chromium 各 **3/3**；两域全部 **337** 个 `dist` 文件共 **674/674** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地。归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-angle-complementary-supplementary.zip` 含且仅含 **337** 个构建文件、未压缩 **5,990,288 B**、压缩后 **2,385,540 B**，SHA-256 `177608773813dbb051cecc70697c0e2e0147b830db48187ae2250c0ac95d045a`；ZIP 文件集与逐文件字节 **337/337** 一致。Turnstile 仍延后至所有内容批次完成后。

## 小学数学：扇形统计图：固定分类数据的整体份额（2027-01-01）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-pie-chart-fixed-categories` | 扇形统计图：固定分类数据的整体份额 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定的 16 名虚构学生各选一种课余活动：读书 8 人、足球 4 人、画画 2 人、音乐 2 人。四类互斥且穷尽，总数为 16；份额依次为 `1/2、1/4、1/8、1/8`，对应圆心角 `180°、90°、45°、45°`。模型写作 `pᵢ=fᵢ/N`；`θᵢ=360°×fᵢ/N` 是由完整圆周角推导的几何关系，不是来源的逐字公式。饼图类别份额与扇形大小的关系及标签/图例参考 [OpenStax Contemporary Mathematics §8.2](https://openstax.org/books/contemporary-mathematics/pages/8-2-visualizing-data)；互斥且完整分类前提参考 [OpenStax Introductory Statistics 2e §1.2](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling)。不讲百分率、随机概率、总体代表性推断、趋势或因果解释，不开放编辑；不据此推断中国教材年级。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题注册与覆盖定向 Vitest **77/77**；完整 Vitest **461 个测试文件、2,947/2,947**；严格 TypeScript、**236** 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview Playwright **988/995**；7 项范围外失败为课程导航 320px 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项，单 worker 隔离复测中 **7/7 仍失败**，因此全站 E2E 不记为通过。`dist` 共 **318** 个文件、**5,791,987 B**；专属动画块 `PrimaryPieChartAnimation-Cd2liIB2.js` 为 **5,001 B**，SHA-256 `a4f434afa061d68f11c2e0f76f758c28136d48098d25e2ed5ec67dd630738121`。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。Cloudflare Pages `mathphysics-3d` 部署 `3c00eb54-4777-411f-8180-54e2f1cc0aa4` 为 Production/main，来源提交 `11389bf80d72429512e10f6918645a8e2b7ca506`，部署别名 [3c00eb54.mathphysics-3d.pages.dev](https://3c00eb54.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名专题 Chromium 各 **3/3**；两域全部 **318** 个资源各 **318/318**、合计 **636/636** 次 GET 均 HTTP 200，长度与 SHA-256 均和本地逐字节一致。ZIP `dist-primary-pie-chart-fixed-categories.zip` 为 **2,321,573 B**（构建 **5,791,987 B**），SHA-256 `95663890a89f09ea2458b70172a335cae06c7773ebb375c0b8d13834752c1cb2`，文件集与内容 **318/318** 精确匹配。Turnstile 仍延后至内容批次完成后。

## 小学数学：点图：在数轴上读取数值频数（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-dot-plot-fixed-integer-data` | 点图：在数轴上读取数值频数 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定 12 条虚构整数记录为 `0、1、1、2、2、2、2、3、3、4、4、4`，数轴刻度为 0–4；每条记录恰好对应一个点，相同值的点逐个垂直堆叠。完整频数依次为 1、2、4、2、3。只练在数轴上读取数值及比较频数；不做均值、中位数、极差、分布形状、概率或开放数据编辑。Common Core Grade 6 6.SP.B.4 与 Illustrative Mathematics Puppy Weights 仅作数轴点图和数值数据呈现的方法/课程范围参考，不据此推断中国课程年级、教材版本或单元；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、课程登记与覆盖定向 Vitest **68/68**；完整 Vitest **459 个文件、2,939/2,939**；严格 TypeScript、**235** 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题 Chromium **3/3**，含页面错误及 `console.error` 断言。全站根路径 Production-preview E2E **986/992**；6 项范围外失败为课程导航 320px 首页/目录面板/dark/light 各 1 项、混联电路公式窄屏 1 项、阶段七首页 320px 溢出 1 项，因此全站 E2E 不记为通过。

**Production 与双域验收**：源码提交 `366dbe8555ca5946b952e363261fbf45736ff944` 已推送并 fetch 核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `621beeea-e21a-401b-bd17-ba22e98de2f6` 为 **Production/main**、来源 `366dbe8`，部署别名为 [621beeea.mathphysics-3d.pages.dev](https://621beeea.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-dot-plot-fixed-integer-data)与部署别名专题页 Chromium 各 **3/3**，两边均无 `console.error` 或 `pageerror`。两域全部 **317** 个构建文件共 **634/634** 次 GET 均 HTTP 200，响应大小及 SHA-256 逐项匹配本地 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-dot-plot-fixed-integer-data.zip` 含 **317** 个文件、未压缩 **5,779,031 B**、压缩后 **2,316,920 B**，SHA-256 `8e63363811205ecc908e940c2a4aa8863db4a3a50d31f4ce30a51a7294459707`；清单及逐文件字节与根路径 `dist` 一致，Production 实际上传的是 `dist`。

## 小学数学：直方图：按等宽区间读取整数数据频数（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-histogram-equal-width-fixed-integer-data` | 直方图：按等宽区间读取整数数据频数 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定 20 条虚构整数阅读时长记录按 `[0,5)`、`[5,10)`、`[10,15)`、`[15,20)` 四个等宽、相邻区间分组；区间左闭右开，5、10、15 分钟分别属于以下一个区间，20 不在定义域内。频数依次为 4、5、6、5，合计 20。相邻柱无缝、宽度相同，纵轴从零起按统一刻度表示各段频数。只讲这组固定记录的分箱计数和读图；不含不等宽区间、频率密度、相对频率/百分率、概率推断、总体分布判断、其他统计量、累积直方图或开放数据编辑。方法参考 [OpenStax Introductory Statistics 2e §2.2](https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs) 与 [NIST/SEMATECH Histogram](https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm)，仅作图表方法依据；具体中国课程、年级、教材版本与单元映射待核验。主题保持 `draft`、`lastReviewed=null`。

本地验收：定向 Vitest **82/82**，完整 Vitest **463 个文件、2,958/2,958**；严格 TypeScript、**237** 项主题索引检查、`git diff --check` 和根路径 Production 构建通过。专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **992/998**；6 项范围外失败为课程导航 320px **4** 项、混联电路公式窄屏 **1** 项、阶段七首页 320px **1** 项，不计作全站通过。

Production 双域验收：源码提交 `078f8ae2afa06dd46d16711a8deb9fa58e3e7211` 已推送并 fetch 核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `cfec9735-eb7e-48e1-92f8-bbe2ea827f0d` 为 **Production/main**、来源提交 `078f8ae`，部署别名为 [cfec9735.mathphysics-3d.pages.dev](https://cfec9735.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-histogram-equal-width-fixed-integer-data)与部署别名专题页 Chromium 各 **3/3**；两域 **319** 个构建文件共 **638/638** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-histogram-equal-width-fixed-integer-data.zip` 含且仅含 **319** 个 `dist` 文件，未压缩 **5,804,268 B**、压缩后 **2,344,304 B**；文件集及逐文件字节与 `dist` 精确一致，SHA-256 `21143a24228048ae540ffc6d6b0a5eab8f4f4d43428729b1bcf22113475ae404`。关键线上资源：`index.html` **628 B**、SHA-256 `e61ba4c2474d28c72274ca4019a1eb2ff62ce9b10898b3810203c1c2e0fa0893`；`assets/PrimaryHistogramAnimation-BZGOY012.js` **4,910 B**、SHA-256 `2c25576cf96431ce4eae5a622c379d26d1ec2eef281efa04d359eff6d440aac7`。Production 实际上传的是根路径 `dist`。

## 小学数学：茎叶图：按位分组并读取固定整数记录（2027-01-01）
登记：`primary-stem-and-leaf-fixed-integer-data`；小学数学主题参考，具体年级与教材版本待核；`draft`。

固定 20 条虚构两位整数记录按十位茎分行，个位叶逐行升序排列；每个叶表示一条记录并保留重复值。默认记录的分组为 `1 | 2 3 5 8 8`、`2 | 1 2 3 4 5 7 9`、`3 | 1 5 5 8`、`4 | 2 4 7 9`，键 `2 | 3 = 23`。只讲固定数据的整理与读取，不含开放输入、并列茎叶图、异常值规则或总体推断。方法参考 [OpenStax Introductory Statistics 2e §2.1](https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs)；不据此推断中国教材年级映射。主题保持 `draft`、`lastReviewed=null`。

## 小学数学：整数乘正真分数：把同一分数重复 n 组（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-integer-times-proper-fraction` | 整数乘正真分数：把同一分数重复 n 组 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

范围仅为正整数 `n` 乘正真分数 `a/b`（`0<a<b`）：把 `a/b` 重复 n 组，每组 a 个 `1/b`，所以 `n×(a/b)=(n×a)/b`。动画控件取 `1≤n≤6`、`2≤b≤12`、`1≤a<b`；乘积可大于 1，保留未约分的 `na/b`，并按 b 个 `1/b` 合成带分数或整数，不做约分。默认 `4×2/5=8/5=1 3/5`。不扩展到分数乘分数矩形面积模型、其他运算或应用题。概念与关系参考 [Illustrative Mathematics 4.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4)；重复等组与条形示意参考 [Task 857](https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4/tasks/857)。这些来源不用于推断中国教材年级、版本或单元；主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **453 个文件、2,871/2,871**；严格 TypeScript、**232** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题 Production-preview Chromium **4/4**。全站根路径 Production-preview E2E **972/979**；7 项范围外失败为课程目录 320px 场景 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 横溢各 1 项，因此全站 E2E 不记为通过。

Production 双域验收：源码提交 `ad99a1026d959f77ed9160b7108b2fca7ef38ccf` 已推送并核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `fcabc4b5-66df-4efe-8dc8-51c32b828a66` 为 **Production/main**、来源提交 `ad99a10`，部署别名为 [fcabc4b5.mathphysics-3d.pages.dev](https://fcabc4b5.mathphysics-3d.pages.dev)。正式域专题页与部署别名专题页 Chromium 各 **4/4**；本地 `dist` 的 **314** 个文件在两域共 **628/628** 次 GET 均为 HTTP 200，响应大小及 SHA-256 逐项匹配。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-integer-times-proper-fraction.zip` 含且仅含 **314** 个 `dist` 文件，未压缩 **5,741,559 B**、压缩后 **2,304,805 B**；ZIP 内文件集与 `dist` 无缺漏、无额外项，逐文件字节相同；SHA-256 `6e4e9b9be2e2e752334ef4e0a2dd1f54a8b7dbd2f0bfd4b22e47ff8f59f20c2a`。Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `19ea84317e2ea2a342123aa77b6c27e570c39f61a175b5f7f4f5d9cf725ada19` |
| `assets/index-C9hKic6Q.js` | 639,742 B | `69f0b5f5b47ff9e707c160198bccd4e182360206c8fd17df7029552c3efd4593` |
| `assets/index-SmcqmyeH.css` | 218,761 B | `6c9e54c117b9331e8e1f80ecb15d37fe233515b220be4b7b077cc821dcccdf8f` |
| `assets/TopicPage-dysnG1eu.js` | 103,703 B | `340d0118bdfd7496fcab7566e22eb1015ec2f85ddaa213412a46aecb7d4c4745` |
| `assets/IntegerTimesProperFractionAnimation-DzQKm6V-.js` | 5,874 B | `00092c7d970dabaed796da786aea1b063649ef8f93a9e5c1ffc281b8edacfdf2` |

## 小学数学：正真分数除以正整数：平均分成 n 份（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-proper-fraction-divided-by-integer` | 正真分数除以正整数：平均分成 n 份 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

## 小学数学：假分数与带分数互化：按分母成组（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-improper-fraction-mixed-number-conversion` | 假分数与带分数互化：按分母成组 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅讨论正假分数 `p/q`（`q≥2`、`q≤p<5q`）与整数部分为正的带分数互化。整数除法 `p=kq+r` 给出商与余数，故 `p/q=k r/q`；反向按 `kq+r` 合并单位分数，余数为 0 时直接写整数。动画演示 `2≤q≤12`、`1≤k≤4`、`0≤r<q`，保留原分母、不自动约分。默认 `8/5=1 3/5`，边界 `12/4=3`，反向 `2 2/7=16/7`。不含真分数转带分数、负数、小数、零分母或其他分数运算。互化规则与单位分数组合参考 [OpenStax Prealgebra 2e §4.1](https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions)；仅作数学内容参考，不据此推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

范围仅为正真分数 `a/b` 平均分给正整数 `n` 份，`0<a<b`、`n>0`；将每个 `1/b` 再等分成 n 个 `1/(bn)`，每份得到 a 个小份，所以 `a/b÷n=a/(bn)`。动画演示范围为 `2≤n≤6`、`2≤b≤8`、`1≤a<b`，结果保持未约分。[Illustrative Mathematics Grade 5 Unit 3 Lesson 11](https://curriculum.illustrativemathematics.org/k5/teachers/grade-5/unit-3/lesson-11/lesson.html) 与 [Common Core 5.NF.B.7 官方标准](https://corestandards.org/wp-content/uploads/2023/09/ADA-Compliant-Math-Standards.pdf) 直接涉及单位分数除以整数；一般 `a>1` 形式在本专题中明确作为等分模型的数学推导，不声称是标准原文的直接要求。两来源不用于推断中国教材年级或版本。排除分数除分数、整数除以分数、带分数、小数、负数和应用题解析；主题保持 `draft`、`lastReviewed=null`。

本地验收：Vitest 全量首轮 **2,896/2,898**，两项为小学数学主题 ID 与练习答案旧基线未加入本专题，补正后受影响定向测试 **82/82**、完整复跑 **455 个文件、2,898/2,898** 通过；严格 TypeScript、**233** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过；本专题根路径 Production-preview Chromium **4/4**。全站根路径 Production-preview E2E **976/983**：7 项失败为课程导航 320px 首页、目录面板、dark 与 light 横溢 4 项，课程目录键盘收起当前章节 1 项，混联电路公式 320px 页面横溢 1 项，阶段七首页 320px 横溢 1 项；本次 768px 阶段七通过。7 项均位于本专题之外，全站 E2E 不记为通过。

Production：源码提交 `9a82765f472ab0cd9370f37924baad89e9e5dc8e` 已推送至公开 `sincalaway/MathPhysics-3D` 的 `main` 并核对一致。Cloudflare Pages `mathphysics-3d` 部署 `02f052dd-4088-4fdb-b568-62c4cee1c057` 为 Production/main，来源 `9a82765`，别名 [02f052dd.mathphysics-3d.pages.dev](https://02f052dd.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-proper-fraction-divided-by-integer)与部署别名专题 Chromium 各 **4/4**；两域全部 **315** 个 `dist` 文件共 **630/630** 次 GET 均为 HTTP 200，响应大小及 SHA-256 逐项匹配本地构建。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-proper-fraction-divided-by-integer.zip` 仅含 **315** 个文件，未压缩 **5,756,285 B**、压缩后 **2,309,302 B**；文件清单及逐文件字节与 `dist` 一致；ZIP SHA-256 `71568d4becb41c0a8108e9c00e9fc8f1ba3a1878e547bb662a8a6fb1efdfca67`。实际 Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `388b7cd6102a68e7437f01977cf34efe0b2d8c020059b9303928d530defe4d93` |
| `assets/index-BMSxjwQF.js` | 641,115 B | `a8941fc5e1b82bdd247328b60cdb20d22633d3dfe430c3e6c6e6aaa4221e777b` |
| `assets/index-BkJQo2P7.css` | 219,911 B | `51e2d6636b2aadd009048b2a15a7ddc11d7633e0add000b0118bb6767f0e5cb0` |
| `assets/TopicPage-Cx3YKg8M.js` | 103,977 B | `9b3fd08ea366a30b43c8c4ca4f6be1d393be2e9671edfb5945b2d2ca51a9e783` |
| `assets/ProperFractionDividedByIntegerAnimation-CUycQRse.js` | 7,167 B | `f31c80a526413cc20ddcde97d1e83f1f15ed688e3cc8520c69a558e776047ca2` |

## 小学数学：异分母分数大小比较：先通分再比较（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-comparison-different-denominators` | 异分母分数大小比较：先通分再比较 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理同一个整体的两个正真分数 `a/b`、`c/d`，其中 `2≤b,d≤10`、`b≠d`、`1≤a<b`、`1≤c<d`。取 `L=lcm(b,d)`，分别写成 `a×(L/b)/L` 和 `c×(L/d)/L`，再比较通分后的分子并记录 `<`、`=` 或 `>`。默认 `2/3>3/5`，通分为 `10/15>9/15`；示例还覆盖小于与等于。明确排除零分数、假分数、带分数、其他比较方法、排序及加减乘除。概念与比较符号参考 [California Department of Education 4.NF.2](https://www2.cde.ca.gov/cacs/id/web/377)；[OpenStax Prealgebra 2e §4.5](https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators) 仅用于核对通分步骤。来源不用于推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

## 小学数学：分数乘法——用矩形面积模型理解分数相乘（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-multiplication-area` | 分数乘法：用矩形面积模型理解分数相乘 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理两个正真分数 `(a/b)×(c/d)`，其中 `2≤b,d≤12`、`1≤a<b`、`1≤c<d`。把矩形高度分成 b 等份、宽度分成 d 等份，共有 `bd` 个等面积小格；两个分数代表的区域交叉于 `ac` 格，所以乘积为 `ac/(bd)`，再将结果约分为最简分数。默认 `2/3×3/5=6/15=2/5`。范围不含零分数、假分数、带分数、分数乘整数、分数除法或加减法。矩形面积模型及乘积分子、分母相乘参照 [Illustrative Mathematics 5.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4) 与 [OpenStax Prealgebra 2e §4.2](https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions)；仅作数学方法参考，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题注册和覆盖定向 Vitest **84/84**；完整 Vitest 首轮未全绿：**445 个文件、2,809/2,811 项通过**，`App` 导航与 `CourseNavigation` 各有一次超时。随后单 worker 隔离复测：`App.test.tsx` **18/18**、`CourseNavigation.test.tsx` **5/5**，合计 **23/23**，0 失败、0 超时；按本批要求未再运行完整 Vitest。严格 TypeScript、**229** 条主题索引检查、`git diff --check` 和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题 Chromium 本地 **4/4**；全站 E2E 未运行。初次冷启动预览 **0/4** 的直接原因是挂载路径错配：服务实际指向 `/MathPhysics-3D/`，测试访问 `/`；改用根路径 Production 构建与预览后，页面脚本、样式和懒加载 chunk 均正常，控制台及网络错误为 0，专题 **4/4**。

Production 双域验收：源码提交 `53780bd95d8e96feb8eadc5a9a77c41b7fb96549` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `a6cba3e3-98a6-4145-8cd8-a21757548047` 为 **Production/main**、来源 `53780bd`，部署别名为 [a6cba3e3.mathphysics-3d.pages.dev](https://a6cba3e3.mathphysics-3d.pages.dev)；正式域专题页与部署别名专题 Chromium 各 **4/4**。两域全部 **311** 个 `dist` 文件共 **622/622** 次 GET 均为 HTTP 200，响应字节数与 SHA-256 逐项匹配本地根路径构建。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-multiplication-area.zip` 含 **311** 个文件、未压缩 **5,700,411 B**、压缩后 **2,292,397 B**，逐文件匹配本地 `dist`；SHA-256 `a7c3e941c59166f74a9b5fc5d4077564f7f63375f7f66d1eadb28edaea8b3a34`。ZIP 仅作归档，Cloudflare 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `4438d4836079c4d94100276f55729156779ae2c40cb764f00ee8d1d53358baca` |
| `assets/index-CJM8D9-K.js` | 635,404 B | `f348bdd2cd0044cb4760d6b75d75dd979c00b826ec083a1b704e4861221f3064` |
| `assets/index-uyGl485l.css` | 215,039 B | `90ab5df6a172c130c02f2ae8d0487f50a939e33fc153a7e2d250df5d5e2d041a` |
| `assets/TopicPage-CKX0mA6O.js` | 101,857 B | `e8e487d1d4105b0b60226e23cb2af250bfdae9d54449390cac241a6849c2761b` |
| `assets/FractionMultiplicationAreaAnimation-Chmxyphc.js` | 6,567 B | `111631bc1d2398ceda4a99e07b3f9358d4eaae65805924da70308b5c15cadc56` |

## 小学数学：双条形统计图：比较两组固定分类数据（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-double-bar-chart` | 双条形统计图：比较两组固定分类数据 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

只比较甲班与乙班对相同四类水果的假设计数；两班各 20 人，每人选择一种。固定记录为苹果 (9,4)、香蕉 (4,7)、橙子 (5,5)、梨 (2,4)，纵轴共用 0–10 人范围、每格 2 人和同一零基线；每类两柱并列，图例区分班级。模型为 `hᵢⱼ=kfᵢⱼ`。动画示范乙班香蕉 7 人、苹果甲班多 5 人、橙子两班同为 5 人；数据不是实际调查结果，不开放编辑，也不作代表性推断。双组并列比较依据 [Open University OpenLearn：Other types of bar chart](https://www.open.edu/openlearn/ocw/mod/oucontent/view.php?id=83404&section=3.1.3) 与 [K12 LibreTexts：Double Bar Graphs](https://k12.libretexts.org/Bookshelves/Mathematics/Statistics/02%3A_Visualizing_Data_-_Data_Representation/2.03%3A_Bar_Graphs/2.3.02%3A_Double_Bar_Graphs)；来源仅作图表方法参考，不据此推断中国教材年级、版本或单元。主题保持 `draft`、`lastReviewed=null`。

## 小学数学：异分母分数减法：先通分再相减（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-subtraction-different-denominators` | 异分母分数减法：先通分再相减 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理两个非负真分数 `a/b−c/d`，其中 `b,d=2..10` 且不同、`0≤a<b`、`0≤c<d`；只在 `a/b≥c/d` 时显示非负差。先取 `L=lcm(b,d)`，改写成 `a×(L/b)/L−c×(L/d)/L`，再相减分子并保留最小公分母形式。默认 `3/4−1/3=9/12−4/12=5/12`；不继续约分，不交换顺序或生成负差。公式步骤参考 [OpenStax Prealgebra 2e §4.5](https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators)，仅用于数学规则核对，不推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型 Vitest **18/18**；主题、注册与覆盖定向测试 **75/75**；完整 Vitest **443 个文件、2,764/2,764**。严格 TypeScript、**227** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **4/4**。全站根路径 Production 预览 Playwright **952/960**：多 worker 首轮 8 项失败，其中电功率/电能与反比例函数相关的 6 个规格单 worker 复测 **6/6** 通过；课程导航、混联电路公式、阶段七窄屏等范围外规格单 worker 共 **29/36**，7 项仍失败（课程导航 5 项，其中 4 项为 320px 溢出、1 项为详情目录键盘收起；混联电路公式窄屏 1 项；阶段七首页 320px 溢出 1 项）。全站 E2E 不记为通过，失败不在本专题范围。`dist` 共 **309** 个文件、**5,676,090 B**；懒加载动画块 `FractionSubtractionDifferentDenominatorsAnimation-Czi4-I1o.js` **6,441 B**，SHA-256 `383607ef32d0dca98390637209797605af33df25545dabf4f10662f0cb960656`。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。

Production 双域验收：源码提交 `027b2ed31ba36cd576d469a9bfbf9831f3d5ca63` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `3d7274a3-58e6-4ffd-b37a-18827a7e8b27` 为 Production/main、来源 `027b2ed`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-subtraction-different-denominators)与[部署别名专题页](https://3d7274a3.mathphysics-3d.pages.dev/#/topic/primary-fraction-subtraction-different-denominators)的 Chromium 各 **4/4**。两域全部 **309** 个 `dist` 文件共 **618/618** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建；实际发布内容为根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-subtraction-different-denominators.zip` 含 **309** 个文件、未压缩 **5,676,090 B**、压缩后 **2,284,387 B**，逐文件匹配本地 `dist`；SHA-256 `d5ee5d65bd45f542e939834d9783c76efd606810787f27a366172959b236dde0`。ZIP 仅作归档，不是 Cloudflare 上传包。

## 小学数学：分数约分为最简分数（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-simplification` | 分数约分为最简分数 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理整数正真分数 `a/b`，满足 `0<a<b`。令 `g=gcd(a,b)`，把分子和分母同时除以这个正整数：`a/b=(a÷g)/(b÷g)`；同除一个因数保持分数值不变，随后检验约分结果的最大公因数为 1。若 `g=1`，原分数已经最简并保持不变。默认 `10/15=(10÷5)/(15÷5)=2/3`，再验 `gcd(2,3)=1`；另示 `12/18=2/3`、`2/3` 已最简，以及练习中的 `19/20` 已最简。动画输入仅取 `b=2..20`、`a=1..b−1`，是有限的演示控件范围，不是规则的完整定义域；不涉及零分子、假分数、带分数或其他分数运算。规则与示例参照 [OpenStax Prealgebra 2e §4.2](https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions)，仅用于数学定义核对，不推断中国教材年级或版本。专题保持 `draft`、`lastReviewed=null`。

本地验收：约分模型、动画组件、主题列表与覆盖登记定向 Vitest **59/59**；完整 Vitest **445 个测试文件、2,786/2,786**。严格 TypeScript、**228** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；本地专题 Chromium **4/4**，双域线上专题 Chromium 各 **4/4**。全站根路径 Production 预览 Playwright **957/964**，7 项范围外失败：课程目录窄屏 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 溢出各 1 项；全站 E2E 不记为通过。最终 `dist` 共 **310** 个文件、**5,687,593 B**；动画块 `assets/FractionSimplificationAnimation-1P2VyElm.js` **5,478 B**、SHA-256 `55df492c78dc7174f36bfd690ccc96c236c5809ac07fe8b99de513e48682ad38`；`index.html` **628 B**、SHA-256 `2e4dc5d9e569673fdd8a3de488ff53b5464fcad2852fb586723191a7561b4f64`。保留既有 Zod 注释提示和约 **891.51 kB** Cuboid 分块警告。

Production 双域验收：源码提交 `de722ec94ac88ef8ff539673e9ee7ac3ad26633b` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 最终部署 `93dc85d2-c51c-4e14-877b-b70ae6b69847` 为 **Production/main**，来源 `de722ec`，部署别名 [93dc85d2.mathphysics-3d.pages.dev](https://93dc85d2.mathphysics-3d.pages.dev)；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-simplification)与[部署别名专题页](https://93dc85d2.mathphysics-3d.pages.dev/#/topic/primary-fraction-simplification) Chromium 各 **4/4**。首轮核验发现默认子路径资源 URL 与根目录部署不匹配，已使用 `VITE_BASE_PATH=/` 重建并重新发布；以下为修正后的最终部署。两域全部 **310** 个 `dist` 文件共 **620/620** 次 GET 均 HTTP 200，响应字节数及 SHA-256 逐项匹配本地构建。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-simplification.zip` 含 **310** 个文件、未压缩 **5,687,593 B**、压缩后 **2,287,795 B**，逐文件匹配本地 `dist`；SHA-256 `43f823b125b9ce5ef24c6bb59d70ada664846b09e04bd26e77d166cf2c454ebf`。ZIP 仅作归档，Cloudflare 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `2e4dc5d9e569673fdd8a3de488ff53b5464fcad2852fb586723191a7561b4f64` |
| `assets/index-BvCk9-9B.js` | 634,047 B | `9c285888732f8087b098820296ef5cdd36314c70e3d096dcb570da885e5525ee` |
| `assets/index-uyGl485l.css` | 215,039 B | `90ab5df6a172c130c02f2ae8d0487f50a939e33fc153a7e2d250df5d5e2d041a` |
| `assets/TopicPage-CcpdVmm5.js` | 101,596 B | `165a092ac2ab82e71ba2860e2ec075d8d53bcafdbb98c65e4eb37273d62b0393` |
| `assets/FractionSimplificationAnimation-1P2VyElm.js` | 5,478 B | `55df492c78dc7174f36bfd690ccc96c236c5809ac07fe8b99de513e48682ad38` |

## 小学数学：异分母分数加法：先通分再合并相同份数（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-addition-different-denominators` | 异分母分数加法：先通分再合并相同份数 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅演示两个非负真分数 `a/b+c/d`，其中 `b,d=2..10` 且不同、`0≤a<b`、`0≤c<d`；先取 `L=lcm(b,d)`，改写成 `a×(L/b)/L` 与 `c×(L/d)/L`，再相加相同大小的份数。默认 `1/3+1/4=4/12+3/12=7/12`；只有和不超过一个整体时显示结果，并保留通分后的最小公分母形式，不再约分。不含减法、乘法、除法或超过一个整体的和。步骤参考 [OpenStax Prealgebra 2e §4.5](https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators)，仅用于数学规则核对，不推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **442 个文件、2,744/2,744**；异分母分数加法专题 Chromium **4/4**。严格 TypeScript、**226** 条主题索引检查、`git diff --check` 和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。`dist` 共 **308** 个文件、**5,660,950 B**；专属动画块 `FractionAdditionDifferentDenominatorsAnimation-D6V7nm0Z.js` 为 **6,095 B**，SHA-256 `87323d356924bef469e34432d687cd5c162f81b88f9138883c7071114200371b`。全站根路径 Production 预览 Playwright **949/956**；7 项失败与此前记录的范围外基线相同（课程导航 4 项、混联电路公式窄屏 1 项、阶段七首页 320px/768px 各 1 项），不涉及本专题，因此全站 E2E 不记为通过。

Production 双域验收：源码提交 `1de7313f151f68d1cbc5d6ae98bb1672cc7dbae7` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7967924c-54dd-4143-9b59-4e37c4762f50` 为 Production/main、来源 `1de7313`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-different-denominators)与[部署别名专题页](https://7967924c.mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-different-denominators)的 Chromium 各 **4/4**。两域全部 **308** 个 `dist` 文件共 **616/616** 次 GET 均 HTTP 200，响应字节数和 SHA-256 逐项匹配本地构建。

归档 ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-addition-different-denominators.zip` 含 **308** 个文件、未压缩 **5,660,950 B**、压缩后 **2,280,903 B**，逐文件匹配 `dist`；ZIP SHA-256 `5164e4c08e4664d7b343abc693e35502b33c4bade4d1d51c2f761713793691dd`。ZIP 仅作归档，实际发布内容为根路径 `dist`。

## 小学数学：梯形面积：两底之和乘高的一半（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-trapezoid-area` | 梯形面积：两底之和乘高的一半 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理两条平行底边 `a、b` 与两底间垂直高 `h`；沿对角线分成以 a、b 为底且高均为 h 的两个三角形，面积相加得 `S=½ah+½bh=½(a+b)h`。默认 `a=4 cm、b=8 cm、h=3 cm`，面积为 `18 cm²`；另含 `a=3、b=8、h=3` 的 `16.5 cm²` 半整数面积练习。斜边不是高；不扩展到周长、复合图形或不规则图形。参考 [OpenStax Prealgebra 2e §9.4](https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids) 核验公式与对角线分解，不据此推定中国课程年级或教材映射。

本地验收：模型、动画、主题、总数基线和覆盖登记定向 Vitest **67/67**；完整 Vitest 首轮 **2,596/2,597**，唯一失败为旧的 220 条主题数断言，更新至 221/小学 36 后相关 67 项通过，累计 **2,597** 项均至少通过一次。严格 TypeScript、**221** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题 Production preview Chromium **3/3**。全站 Chromium **930/937**，7 项范围外失败经单 worker 隔离仍复现：课程目录 5 项、混联电路公式窄屏 1 项、阶段七首页 320px 溢出 1 项；本专题范围内 E2E 全部通过。

补跑完整 Vitest：**432 个文件、2,597/2,597 通过**。

Production 双域验收：源码提交 `3da169a3c14ba2194ec40a053228769db4adee0a` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7122b7c9-61af-424c-a195-ba3734683a62` 为 Production/main、来源 `3da169a`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-trapezoid-area)与[部署别名专题页](https://7122b7c9.mathphysics-3d.pages.dev/#/topic/primary-trapezoid-area) Chromium 各 **3/3**。两域的全部 **303** 个 `dist` 文件共 **606/606** 次 GET 均为 HTTP 200，响应大小及 SHA-256 逐项匹配本地构建。

归档 ZIP `/workspace/MathPhysics-3D/dist-primary-trapezoid-area.zip` 仅含 **303** 个 `dist` 文件，未压缩 **5,602,846 B**、压缩后 **2,284,648 B**，逐文件匹配本地 `dist`；SHA-256 `491f5dccc4831af2ebe87b67eafd8e2efa4372b1f9d99fac26c6cc4f964daedf`。关键资源哈希见 `ROADMAP.md`。

## 小学数学：四类别固定数据象形统计图（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-scaled-pictograph` | 象形统计图：读图例并比较分类数量 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定展示苹果、香蕉、橙子、梨四类，分别为 3、5、2、4 个完整星形；每个完整星形代表相同票数，图例单位可在 1–5 票之间调节。默认每个星形代表 2 票，读出各类票数并做一步比较（香蕉 10 票、橙子 4 票，差 6 票）。不含半图标、开放式数据编辑或其他统计图。Common Core State Standards 3.MD.B.3 仅作缩放象形图与图例单位的一般概念参考；其中明确的多少比较表述针对缩放条形图，本专题不据此推断中国课程年级或教材对应。主题保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript 与根路径 Production 构建通过；主题索引 **218** 项且检查通过；专题及主题/覆盖定向 Vitest **57/57**，完整 Vitest **425 个文件、2,561/2,561**；专题 Chromium **3/3**。全站 Playwright **928 项中 919 项通过**；9 项失败均在已有的课程目录窄屏、混联电路公式可视、加载重试、阶段七横向溢出及主题分块性能用例，专题专项不受影响。构建保留 Zod 注释位置提示与约 **891.51 kB** Cuboid 分块体积警告。

**Production 与归档**：源码提交 `149db3df49a08d8dec5a79e5287a4aae59601bbe` 已推送公开 `main`。首次部署入口误引用子路径，导致根路径空白；重建根路径资源并重新发布后，Cloudflare Pages `mathphysics-3d` 部署 `69fef617-9725-49d8-9a35-ba8fdf8d8b87` 为 Production/main、来源 `149db3d`。正式域与[部署别名专题页](https://69fef617.mathphysics-3d.pages.dev/#/topic/primary-scaled-pictograph)的 Chromium 各 **3/3**；两域全部 **300** 个文件共 **600/600** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项与本地构建一致。

ZIP `/workspace/MathPhysics-3D/dist-primary-scaled-pictograph.zip` 含 **300** 个文件、未压缩 **5,569,198 B**，压缩后 **2,252,944 B**，逐文件匹配 `dist`；SHA-256 `0245186f586c07e9092a5e68193cc3541418868d889031ad8c8fc6879f112a53`。关键资源哈希与完整过程见 `ROADMAP.md`。

## 小学数学：千分位小数乘整数：逐列计算与进位（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-decimal-times-integer-thousandths` | 千分位小数乘整数：逐列计算与进位 | 小学数学主题参考；千分位方法扩展示例，不绑定年级或教材 | `draft` |

仅处理 `1.000–9.999` 固定三位小数乘以非负整数 `0–9`：把因数表示为整数个千分之一，逐列乘并向左传递进位，按位值恢复并保留三位小数。默认 `2.037×4=8.148`，连续进位 `1.999×9=17.991`，范围上端点 `9.999×9=89.991`，零乘数结果写作 `0.000`。不含负数因数、非整数乘数或更高精度；算法方法参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)，不据此推定中国固定年级或教材映射；专题保持 `draft`、`lastReviewed=null`。

覆盖验收：模型、动画、主题清单与覆盖记录定向 Vitest **43/43**；完整 Vitest **423 个测试文件、2,555/2,555**；新专题根路径 Chromium **2/2**。本批后运行时主题总数为 **217**，其中小学数学 **33**。全站 Chromium 首轮 **919/925**；相关三个既有页面规格单 worker 隔离复测 **29/36**，仍有 7 项既有 320px 页面/目录、键盘焦点与窄屏公式检查失败，不涉及新专题。

线上验收：源码提交 `3d9a6d923c864a15527a0fc59bddc96cf7c82193` 已推送至公开 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `edc3069c-245a-4d9b-b68e-ddcbe5af77b8`，来源 `3d9a6d9`；正式域与[部署别名专题页](https://edc3069c.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-integer-thousandths)交互各 **2/2**。两域各 **299** 个 `dist` 文件共 **598/598** 次 GET 均为 HTTP 200，大小与 SHA-256 逐项匹配本地构建。归档：`/workspace/MathPhysics-3D/dist-primary-decimal-multiplication-thousandths.zip`，仅含 **299** 个构建文件，未压缩 **5,558,280 B**、压缩后 **2,249,382 B**，SHA-256 `9380079af7693b238d8cdde661ea8800e3cd474fac5b4e1b3180ba276093bc32`。

## 小学数学：千分位小数加法中的数位对齐与连续进位（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-decimal-addition-thousandths` | 千分位小数加法中的数位对齐与连续进位 | 小学数学主题参考；千分位方法扩展示例，不绑定年级或教材 | `draft` |

仅讨论两个 `1.000–9.999` 的固定三位小数；换成整数千分之一份数 `N_A=1000A`、`N_B=1000B` 后计算 `A+B=(N_A+N_B)/1000`。小数点上下对齐，从千分位开始逐列相加；每满 10 个当前单位就向左侧高一位进 1，必要时进到十位。默认 `5.997+2.006=8.003`，另示 `1.999+8.001=10.000`；总和范围 `2.000–19.998`，固定保留三位小数。范围不含负数输入、混合精度、更高精度或其他运算，既有百分位加法不变。算法位值参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)，不据此推定中国固定年级或教材映射；专题保持 `draft`、`lastReviewed=null`。

覆盖验收：模型与动画定向 Vitest **18/18**，专题浏览器测试 **2/2**；完整 Vitest **2,546/2,546**，根路径 Production preview 全站 Playwright **923/923**。该批次完成时主题覆盖总数为 **216**，其中小学数学 **32**；后续千分位乘法批次将运行时总数更新为 **217**、小学数学 **33**。

线上验收：源码提交 `105584bdf94ae54be2a089c4922660cbb5c227ea` 已在授权公开 `main`；Cloudflare Pages Production/main 部署 `fbaa43fd-b32e-4e8d-a02d-053cfc7fbb5f` 来源 `105584b`。正式域与[部署别名](https://fbaa43fd.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition-thousandths)交互各 **2/2**；两域全部 **298** 个 `dist` 文件逐项 HTTP 200，大小与 SHA-256 均匹配本地构建。ZIP 指纹与大小见 `ROADMAP.md`。

## 高中数学：正四棱锥体积——截面积积分（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-square-pyramid-volume-slicing-integral` | 正四棱锥体积：截面积积分 | 高中数学 | `draft` |

仅讨论底面边长 `a>0` 的正方形、顶点在底面中心正上方且垂直高 `h>0` 的正四棱锥；高度 `z` 从底面向顶点量取，`0≤z≤h`。相似截面边长 `s=a(1−z/h)`，面积 `A(z)=a²(1−z/h)²`，故 `V=∫₀ʰA(z)dz=a²h/3`。默认 `a=6 cm、h=4 cm`，得 `48 cm³`；边长和高控件均为 1–10 cm 的有限示例范围。范围不扩展到表面积、棱台、一般棱锥、斜截面或其他积分。方法参照 [OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)；来源例题以距顶点的 x 表示高度，本专题取自底面的 z，坐标关系为 `x=h−z`。专题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。

本地验收：专题 Chromium **4/4**；完整 Vitest **417 文件、2,514/2,514**；严格 TypeScript、**214** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。全站根路径 Production 预览 Playwright 首轮 **918/919**；唯一失败的既有课程目录键盘收起用例隔离复跑 **1/1**，累计 **919 项均至少通过一次**。

**Production 与归档**：公开 `main` 源码提交 `bb40974a75161e050437443ed18fb6b158647e0c`；Cloudflare Pages `mathphysics-3d` 部署 `8ddc0a7c-3287-4c70-ad40-4c8f28a3f70a` 为 Production/main、来源 `bb40974`。正式域与[部署别名](https://8ddc0a7c.mathphysics-3d.pages.dev/#/topic/senior-square-pyramid-volume-slicing-integral)专题 Chromium 各 **4/4**；两域全部 **296** 个 `dist` 文件共 **592/592** 次 GET HTTP 200，响应大小和 SHA-256 逐项匹配。ZIP `/workspace/mathphysics-3d-senior-square-pyramid-volume-slicing-integral-root-2026-12-31.zip` 含 **296** 个文件、未压缩 **5,496,948 B**，压缩后 **2,234,021 B**，SHA-256 `18de61c17f0e71586f5024ccdc7e17f18f8a5ce10ac079f98e7a2ee96e6a7c5a`；完整关键资源哈希见 `ROADMAP.md`。

## 小学数学：千分位小数减法（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-decimal-subtraction-thousandths` | 千分位小数减法中的数位对齐与连续退位 | 小学数学主题参考；千分位方法扩展示例，不绑定年级或教材 | `draft` |

限定 `A、B∈[1.000,9.999]` 且 `A≥B`；按整数千分之一份数计算 `A−B=(N_A−N_B)/1000`，逐列演示百分位到千分位、十分位到百分位及个位到十分位的连续借位。默认 `5.003−2.678=2.325`，固定保留三位小数；`A<B` 只显示范围提示。OpenStax Prealgebra 2e §5.2 仅支持对齐小数点和按位值算法的说明；教育部课程标准相关条目涉及一位小数加减，千分位在此仅作拓展示例，不据此声称固定年级或教材映射。专题保持 `draft`、`lastReviewed=null`。

本地验收：专题定向 Vitest **62/62**、专题 Chromium **2/2**；完整 Vitest **417 文件、2,525/2,527** 首轮通过，两个超时用例所在文件单 worker 复测 **14/14**，全部用例均至少通过一次。全站根路径 Production 预览 Playwright 首轮 **920/921**，唯一失败的既有课程目录键盘收起用例单 worker 复测 **1/1**，累计 **921 项均至少通过一次**。严格 TypeScript、**215** 条主题索引、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **297** 个文件、**5,518,829 B**；动画 chunk **12,367 B**，SHA-256 `4da2de630e0d9e01931d3f897b7886df45d47e253b8f2800f897ae817f840c3c`。

**Production 与归档**：源码提交 `ce425e5a637adbf59608ebeabd399615bd6b95b5` 已推送并核对公开 `main`。Cloudflare Pages `mathphysics-3d` 部署 `06df78e0-aeeb-46aa-af9b-2789b54f582b` 为 Production/main、来源 `ce425e5`。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction-thousandths)与[部署别名专题页](https://06df78e0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction-thousandths) Chromium 各 **2/2**；两域全部 **297** 个 `dist` 文件共 **594/594** 次 GET 均 HTTP 200，大小与 SHA-256 逐项匹配。

ZIP `/workspace/mathphysics-3d-primary-decimal-subtraction-thousandths-root-2026-12-31.zip` 含 **297** 个文件、未压缩 **5,518,829 B**，逐文件匹配 `dist`；压缩后 **2,260,556 B**，SHA-256 `5e5daac767f68a8bc2170753742439db0785d88be4e3f643b3a1bdd06c8e4a84`。ZIP 仅作归档，发布内容为根路径 `dist`。

## 小学数学：长度单位换算：mm、cm、m、km（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-length-unit-conversion` | 长度单位换算：mm、cm、m、km | 小学数学长度主题参考；年级与教材版本待核对 | `draft` |

只讨论同一长度在 mm、cm、m、km 间的独立等值换算：`10 mm=1 cm`、`100 cm=1 m`、`1000 m=1 km`。输入为 1–1000 的整数，示例覆盖双向与跨级换算；不涉及地图、面积、体积、速度、误差或混合单位。单位进率依据 [NIST SI Units of Length](https://www.nist.gov/pml/owm/si-units-length) 与 [BIPM SI prefixes](https://www.bipm.org/en/measurement-units/si-prefixes)；主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

## 高中物理：同一直线上两个点电荷的标量电势叠加（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-two-point-charge-electric-potential-superposition` | 同一直线上两个点电荷的标量电势叠加 | 高中物理 | `draft` |

仅讨论真空中同一直线上的两个固定点电荷，q₁ 在左、q₂ 在右，场点 P 严格位于两者之间，`r₁、r₂>0`，并取 `V(∞)=0`。两个带符号源电势分别为 `V₁=kₑq₁/r₁`、`V₂=kₑq₂/r₂`，总电势为标量代数和 `V=V₁+V₂=kₑ(q₁/r₁+q₂/r₂)`；正负号不表示方向，零电势只表示抵消。默认 `q₁=+2 μC、q₂=−1 μC、r₁=20 cm、r₂=40 cm`，得 `V₁≈+89875.52 V、V₂≈−22468.88 V、V≈+67406.64 V`；有限控件为 `q₁、q₂=−5…+5 μC、r₁、r₂=10…60 cm`。不含电场矢量叠加、连续电荷、介质、两源外的观察点、试探电荷或电势能。公式、无穷远参考零点与标量叠加参照 [OpenStax《University Physics Volume 2》§7.3](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential) 和 [《College Physics 2e》第 19 章总结](https://openstax.org/books/college-physics-2e/pages/19-section-summary)。主题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。

本地验收：完整 Vitest **408 文件、2,462/2,462**；专题 Chromium **4/4**；全站 Playwright 首轮 **867/905**，38 个失败项单 worker 复测 **38/38**，累计 905 项均至少通过一次。严格 TypeScript、**210** 条主题索引、`git diff --check` 和根路径 Production 构建通过。

**Production 与归档**：源码提交 `405f06afc083ae8e06830b26e257a56b0ec79ef7` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端一致。Cloudflare Pages `mathphysics-3d` 部署 `9ac03269-d16f-48a4-b6e9-1ea35bbd7c1b` 为 Production/main、来源 `405f06a`；正式域与[部署别名](https://9ac03269.mathphysics-3d.pages.dev/#/topic/senior-two-point-charge-electric-potential-superposition)的专题 Chromium 各 **4/4**。两域全部 **292** 个文件共 **584/584** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项匹配 `dist`。ZIP `/workspace/mathphysics-3d-two-point-charge-electric-potential-superposition-root-2026-12-31.zip` 含 **292** 个文件、**2,218,321 B**，逐文件匹配 `dist`，SHA-256 `765886f85cd943304ef12292aa603d7dd62b4d4d1af3189b77dca8e5defc368f`；关键资源哈希见 `ROADMAP.md`。

## 小学数学：三部分按比例分配（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-three-part-ratio-allocation` | 三部分按比例分配 | 小学数学比例应用参考；具体年级与教材版本待核 | `draft` |

公式为 `n=p+q+r`、`u=T/n`、`A=pu`、`B=qu`、`C=ru`。仅接受正整数 `p,q,r`、可被 `n` 整除的非负整数 `T`；默认 `T=120、2:3:5→24、36、60`，练习覆盖 `120/2:3:5`、`84/1:2:4` 与 `90/2:3:4`。不能整分时提示商与余数，不舍入、不吞余数或分配余数；零总量的三份均为 0，但 `0:0:0` 比值未定义。独立懒加载五步 SVG，不扩大既有两部分专题。Third Space Learning 的三部分示例仅作方法参考；教育部 2022 课程标准仅作课程范围背景，不据此声明年级映射或学科审核完成。

## 高中物理：理想平行板间电场能量密度（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-parallel-plate-field-energy-density` | 理想平行板间电场能量密度 | 高中物理 | `draft` |

本专题只讨论真空、理想平行且正对的极板间匀强场，忽略边缘效应：`E=V/d`，单位体积场能 `u_E=½ε₀E²`，板间体积为 `Ad`，故总场能 `U=u_EAd=½CV²`（`C=ε₀A/d` 用于交叉核对）。有限示例范围为 `A=0.02–0.2 m²、d=0.5–5 mm、V=0–100 V`；默认 `A=0.1 m²、d=1 mm、V=10 V`，得到 `E=10,000 V/m、u_E≈4.427×10⁻⁴ J/m³、Ad=10⁻⁴ m³、U≈44.271 nJ`。不扩展到介质、边缘场、击穿、漏电或电路暂态；主题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。公式参照 [OpenStax《University Physics Volume 2》§8.3](https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor)；平行板几何关系参照 [OpenStax《College Physics 2e》§19.5](https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics)。

本地验收：完整 Vitest **398 文件、2,383/2,383**；全站根路径 Production 预览 Playwright **885/885**；严格 TypeScript、**205** 条主题索引检查和根路径 Production 构建通过。

**Production 与归档**：公开 `main` 源码提交 `b9f3d498faaae0d86fc0b03eb66c27f8d6fa2fce` 已推送并 fetch 核对。Cloudflare Pages `mathphysics-3d` 部署 `75a6b20f-0a3d-4f02-b880-929c5a246655` 为 Production/main、来源 `b9f3d49`；正式域与[部署别名](https://75a6b20f.mathphysics-3d.pages.dev/#/topic/senior-parallel-plate-field-energy-density)专题 Chromium 各 **4/4**。两域全部 **286** 个 `dist` 文件共 **572/572** 次请求均 HTTP 200，响应大小和 SHA-256 逐项匹配，页面错误与失败请求均为 **0**。ZIP `/workspace/mathphysics-3d-senior-parallel-plate-field-energy-density-root-2026-12-31.zip` 含 **286** 个文件、**2,199,251 B**，逐文件匹配 `dist`，SHA-256 `265e41ce49b5b5762c920094f3f396c58c5bb97664f5a2e2339c0a85cbe19d4a`；关键资源哈希见 `ROADMAP.md`。

## 高中物理：点电荷的电势与电势能（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-point-charge-electric-potential-energy` | 点电荷的电势与电势能 | 高中物理 | `draft` |

仅讨论真空中一个固定点电荷 Q 与一个试探电荷 q，间距 `r>0`，并取 `V(∞)=U(∞)=0`：源电势 `V(r)=kₑQ/r`，相互作用电势能 `U=qV=kₑQq/r`。V 的符号由 Q 决定且不依赖 q；U 的符号由 Qq 决定，q=0 时 V 不变而 U=0。默认 `Q=+2 μC、q=+1 μC、r=30 cm`，得 `V≈59,917.011949 V、U≈0.059917012 J`；交互有限范围 `Q、q=−5…+5 μC、r=10…60 cm`。两者均为标量；不扩展到多源叠加、介质或运动过程。关系与无穷远零点参照 [OpenStax《University Physics Volume 2》§7.3](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential)、[《College Physics 2e》§19.3](https://openstax.org/books/college-physics-2e/pages/19-3-electric-potential-due-to-a-point-charge) 与 `ΔU=qΔV` 参照 [§19.1](https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference)。主题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。

本地验收：模型、主题与动画相关定向 Vitest **63/63**（5 个文件）；完整 Vitest **406 文件、2,446/2,446**；专题 Chromium **4/4**。根路径 Production 预览全站 Playwright 首轮 **900/901**；唯一失败的既有课程目录键盘用例独立复测 **1/1**，累计 **901 项均至少通过一次**。严格 TypeScript、**209** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **291** 个文件、**5,428,820 B**；专属动画 chunk `SeniorPointChargePotentialEnergyAnimation-CIYfINQ0.js` 为 **5,911 B**，SHA-256 `534e0289d2d7f7fbea76c434e9c9c8f9f003dea92aeb3bf47e3a8a9c83d64160`。

**Production 与归档**：公开 `main` 源码提交 `bb63c700da353d82346291bae064be1cb53deffc` 已推送并核验远端一致。Cloudflare Pages `mathphysics-3d` 部署 `17643a39-f3b9-4baf-b408-d58515c12925` 确认为 Production/main、来源 `bb63c70`；Wrangler 上传 **218** 个文件、复用 **73** 个。正式域 [专题页](https://mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-potential-energy) 与[部署别名专题页](https://17643a39.mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-potential-energy) 的专题 Chromium 各 **4/4**；两域全部 **291** 个 `dist` 文件共 **582/582** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配，页面错误、失败请求和非 2xx 响应均为 **0**。

ZIP `/workspace/mathphysics-3d-senior-point-charge-electric-potential-energy-root-2026-12-31.zip` 含 **291** 个文件、未压缩 **5,428,820 B**，逐文件匹配 `dist`；压缩后 **2,214,037 B**，SHA-256 `5c90a6f9885d533a76ce6d72bf0b0dba43972a306dd61abfd6c27748af041b0b`。ZIP 仅作归档，发布内容为根路径 `dist`；关键资源哈希见 `ROADMAP.md`。

## 高中物理：库仑定律与两个点电荷（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-coulombs-law-point-charges` | 库仑定律：同一直线上两个点电荷间的作用力 | 高中物理 | `draft` |

仅讨论真空中同一直线上两个静止点电荷，中心距 `r>0`：力的大小 `F=kₑ|q₁q₂|/r²`，`kₑ=1/(4πε₀)≈8.99×10⁹ N·m²/C²`；两力沿连线、等大反向，同号排斥、异号吸引。任一电荷为零时力为零，方向规则不适用。控件范围 `q₁、q₂=−5…+5 μC`（步长 1 μC）、`r=10…100 cm`（步长 10 cm）；计算换为 SI 单位。默认 `q₁=+2 μC、q₂=−3 μC、r=30 cm`，得 `F≈0.59917012 N`、相互吸引。范围不含多电荷矢量叠加、连续电荷分布、非真空介质、运动电荷或电磁辐射；图形不是实际比例。公式与方向参照 [OpenStax《College Physics 2e》§18.3](https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law) 和 [《University Physics Volume 2》§5.3](https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law)，不据此推定中国教材映射。主题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。

本地验收：模型与动画 Vitest **13/13**、专题 Chromium **4/4**；完整 Vitest **400 文件、2,397/2,397**；根路径 Production 预览全站 Playwright **889/889**；严格 TypeScript、**206** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **287** 个文件、**5,386,961 B**；专属动画 chunk **6,370 B**，SHA-256 `f5ed2598f803b430856d1affffb6b700ee33d8f28e449097ba6b575ed9db967e`。

**Production 与归档**：公开 `main` 源码提交 `03a5ae09e1670a7ad9d4df7154fb9db9633805b8` 已推送并核对；Cloudflare Pages `mathphysics-3d` 部署 `2ea504de-f321-48d1-9c51-b650364f3e54` 为 Production/main、来源 `03a5ae0`。正式域与[部署别名](https://2ea504de.mathphysics-3d.pages.dev/#/topic/senior-coulombs-law-point-charges) 的专题 Chromium 各 **4/4**；两域全部 **287** 个 `dist` 文件共 **574/574** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地，pageerror、失败请求及非 2xx 响应均为 **0**。ZIP `/workspace/mathphysics-3d-senior-coulombs-law-root-2026-12-31.zip` 共 **287** 个文件、**2,200,822 B**，逐文件匹配 `dist`，SHA-256 `14e2c1cdc798f307868c51fdae01178a880c671357a66936c33cf76741c7146b`；完整资源哈希见 `ROADMAP.md`。

## 高中物理：单个点电荷的电场：场强与方向（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-point-charge-electric-field` | 单个点电荷的电场：场强与方向 | 高中物理 | `draft` |

只讨论单个静止点电荷在 `r>0` 处的电场：`E⃗=kₑ(Q/r²)r̂`、`E=kₑ|Q|/r²`，`r̂` 从源电荷指向场点。按正试探电荷所受力定义方向，正源电荷向外、负源电荷向内；`Q=0` 时 `E=0` 且方向无定义，`r=0` 不在定义域。默认 `Q=+2 μC、r=30 cm` 得 `E≈199723.37 N/C`；距离加倍时场强为四分之一。只用 SI 模型并以两份 OpenStax 资料核对正试探电荷方向、场强单位和点电荷矢量关系：[College Physics 2e §18.4](https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited)、[University Physics Volume 2 §5.4](https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field)。不含多电荷叠加、连续电荷分布和运动电荷；主题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。

本地验收：模型/动画 Vitest **16/16**，完整 Vitest **402 文件、2,414/2,414**；点电荷专题 Chromium **4/4**、全站根路径 Production 预览 Chromium **893/893**。严格 TypeScript、**207** 条主题索引检查、`git diff --check` 和根路径 Production 构建通过。构建产物共 **289** 个文件、**5,400,774 B**；专题动画 chunk **6,802 B**，完整发布/归档记录见 `ROADMAP.md`。

## 高中物理：同一直线上两个点电荷的电场叠加（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-two-point-charge-electric-field-superposition` | 同一直线上两个点电荷的电场叠加 | 高中物理 | `draft` |

仅讨论真空中同一直线上的两个静止点电荷，q₁ 在左、q₂ 在右，场点 P 严格位于两者之间；取从 q₁ 指向 q₂ 为 +x。令 r₁ 为 q₁ 到 P 的距离、r₂ 为 P 到 q₂ 的距离，带符号分量为 `E₁ₓ=kₑq₁/r₁²`、`E₂ₓ=−kₑq₂/r₂²`，故 `Eₓ=E₁ₓ+E₂ₓ=kₑ(q₁/r₁²−q₂/r₂²)`。`Eₓ>0` 向右，`Eₓ<0` 向左；合场为零时方向无定义。默认 `q₁=+2 μC、q₂=+1 μC、r₁=20 cm、r₂=40 cm`，得到 `E₁ₓ≈449377.59 N/C`、`E₂ₓ≈−56172.20 N/C`、`Eₓ≈393205.39 N/C`，方向向右；等量同号且等距时抵消，等量异号且等距时两贡献同向。控件范围为 `q₁、q₂=−5…+5 μC`（步长 1 μC）、`r₁、r₂=10…60 cm`（步长 10 cm），计算先换算至 SI。范围不含场点在两源外、二维/三维分量、连续电荷、介质、运动电荷或试探电荷运动；箭头长度不表示场强大小。叠加原理与方向约定参照 [OpenStax《University Physics Volume 2》§5.4](https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field) 和 [《College Physics 2e》§18.5](https://openstax.org/books/college-physics-2e/pages/18-5-electric-field-lines-multiple-charges)。主题保持 `draft`、`lastReviewed=null`，课程模块映射和人工学科审核待完成。

本地验收：模型/动画定向 Vitest **15/15**，完整 Vitest **404 文件、2,430/2,430**；专题 Chromium **4/4**。全站根路径 Production 预览 Playwright 首轮 **769/897**，修正共享主题计数基线后失败子集复测 **128/128**，累计 897 项全部通过。严格 TypeScript、**208** 条主题索引一致性检查与根路径 Production 构建通过。`dist` 共 **290** 个文件、**5,415,544 B**；动画 chunk **7,351 B**，SHA-256 `120d805f4e78b05d991426cbd2566f3b9cdebbdb55904b4c1a08384bc5d4f1a0`。

## 初中数学：平行四边形的对边相等：对角线与 ASA 全等证明（2026-12-28）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-parallelogram-opposite-sides` | 平行四边形的对边相等：对角线与 ASA 全等证明 | 初中数学 | `draft` |

只取平行四边形 ABCD 的正向性质。由定义 `AB∥CD、AD∥BC`；作对角线 BD 后，两组内错角分别相等，且 BD 是公共边，故 `△ABD≅△CDB（ASA）`，再按对应顶点顺序得到 `AB=CD、AD=BC`。交互宽度、高度与水平切变只构造有限非退化示意，不是定理限制。本专题不含逆命题、对角线/角性质、矩形或菱形判定、面积及其他四边形。概念与证明依据 [K12 LibreTexts · Parallelograms](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/05%3A_Quadrilaterals_and_Polygons/5.09%3A_Parallelograms)；只用于数学关系核对，不代表中国教材映射。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

## 初中数学：圆的切线性质——切线在切点处垂直于半径（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-circle-tangent-radius-perpendicular` | 圆的切线性质：切线垂直于切点半径 | 初中数学 | `draft` |

只讨论圆 O 在 T 点的切线 ℓ 与半径 OT 的正向性质：`OT⊥ℓ`，夹角为 90°。坐标模型令 `T=(r cosθ,r sinθ)`、单位切向量 `uℓ=(−sinθ,cosθ)`，由 `OT·uℓ=0` 表示垂直关系。控件仅展示 `r=3–6 cm`、`θ=30°–150°` 的有限示例，默认 `r=5 cm、θ=60°`。概念参考 [K12 LibreTexts · Tangent Lines](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines) 与 [Texas Instruments Education · Geometry: Tangents to a Circle](https://education.ti.com/en/timathnspired/us/detail?id=781A8E99FD1843E19F448C7AF38667CA&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB)，仅用于数学关系核对，不据此推定中国教材映射。本专题不讨论逆命题、两条切线段关系或其他圆性质；保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：专题定向 Vitest **5 文件、59/59**；完整 Vitest **391 文件、2341/2341**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **873/873**（4 workers）；严格 TypeScript、**202** 条主题索引生成/一致性检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **282** 个文件、**5,335,047 B**，专属动画 chunk **5,288 B**。构建保留既有 Zod 源码注释提示与约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：公开 `main` 源码提交 `752550eb5257a2ba99f09e3dc4bccffd961690c0`；Cloudflare Pages `mathphysics-3d` 部署 `2de22c8e-95b2-49ea-bd16-e62465f5dc9c` 为 Production/main、来源 `752550e`。正式域与部署别名专题 Chromium 各 **3/3**；两域全部 **282** 个构建文件共 **564/564** 次请求均 HTTP 200，字节数和 SHA-256 与本地逐项一致。ZIP `/workspace/mathphysics-3d-junior-circle-tangent-radius-perpendicular-root-2026-12-21.zip` 共 **282** 个文件、**2,183,039 B**，逐文件匹配 `dist`，SHA-256 `fbbe038595dcea68774d90225f08a4a5397756f4c94e1b18691c79294e6bb89b`；关键资源哈希见 `ROADMAP.md`。

## 初中数学：对顶角相等——两条相交直线的角关系
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-vertical-angles-equal` | 对顶角相等：两条相交直线的角关系 | 初中数学 | `draft` |
| `junior-alternate-interior-angles-equal` | 平行线被截线所截：内错角相等 | 初中数学 | `draft` |
| `junior-corresponding-angles-equal` | 平行线被截线所截：同位角相等 | 初中数学 | `draft` |
| `junior-same-side-interior-angles-supplementary` | 平行线被截线所截：同旁内角互补 | 初中数学 | `draft` |

限定两条直线 AC、BD 相交于 O，角按 `∠AOB`、`∠BOC`、`∠COD`、`∠DOA` 标记。由 `m(∠AOB)+m(∠BOC)=180°` 与 `m(∠BOC)+m(∠COD)=180°` 消去共同邻角得 `m(∠AOB)=m(∠COD)`；再比较 `m(∠AOB)+m(∠BOC)=180°` 与 `m(∠AOB)+m(∠DOA)=180°`，消去共同的 `m(∠AOB)` 得 `m(∠BOC)=m(∠DOA)`。滑块 `θ=m(∠BOC)` 仅示例 30°–150°，不限制定理的一般条件。概念和对顶角相等结论参考 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，共同邻角的两组平角证明思路参考 [Khan Academy](https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-geometry/cc-7th-angles/v/proof-vertical-angles-are-equal)；不据此推断中国教材年级或版本。本专题不扩展到平行线与截线、综合角追踪或其他几何，保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画与专题登记定向 Vitest **104/104**；完整 Vitest **495 个测试文件、3,119/3,119**。严格 TypeScript、**253** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**；全站根路径 Production-preview E2E **1,018/1,046**，28 项失败涉及课程导航窄屏溢出、混联电路公式窄屏、其他专题入口/状态断言及简谐能量动画时序，均非本专题范围，全站 E2E 不记为通过。前两项旧专题线性不等式与消元法在正确根路径预览的单 worker 定向复测分别 **3/3** 通过（共 **6/6**）；全站原始结果如实保留。根路径 `dist` 共 **338** 个文件、**6,001,493 B**；专属动画块 `assets/JuniorVerticalAnglesEqualAnimation-DNZorbwq.js` **5,635 B**。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-junior-vertical-angles-equal.zip` 含且仅含 **338** 个 `dist` 文件，未压缩 **6,001,493 B**、压缩后 **2,389,064 B**，SHA-256 `542736e9920a246304dd3c12a473938a7aabbe8cf6f2743eb590bc8877bc637d`；文件集与逐文件字节 **338/338** 一致。

**Production 与双域验收**：源码提交 `a11bb11ad77bca291a0bbdd2a80eed2ff8f32877` 已推送并 fetch 核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `10a445bc-0242-40f6-8c93-524104e43aa8` 为 **Production/main**、来源 `a11bb11`，部署别名为 [10a445bc.mathphysics-3d.pages.dev](https://10a445bc.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-angles-equal)与部署别名专题页 Chromium 各 **3/3**；两域全部 **338** 个 `dist` 文件各 **338/338**、共 **676/676** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项匹配本地构建。Wrangler 上传 **262** 个文件、复用 **76** 个缓存文件；Production 发布的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `a9236ec38b2c0af296f5fedaab57e8bea7335b4d88bb1fc9a0e38728992c4b9d` |
| `assets/index-D6xq4R87.js` | 670,203 B | `d3ec3e322cc599888a4b1d81017ad8a293403c7402392d67abab880885be336c` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-B95oBwmR.js` | 107,956 B | `1b3bcd847301b17dc842de3ba4855b7b639100104685c1ff46c9281956d44c97` |
| `assets/JuniorVerticalAnglesEqualAnimation-DNZorbwq.js` | 5,635 B | `e1de4b12c4c40f3db1ac437b3b3bb695790bbabdf60648c11b3c410bb8df8c12` |

Turnstile 仍延后至所有内容批次完成后。

## 初中数学：平行线被截线所截——内错角相等

仅研究两条不同的平行线 ℓ₁、ℓ₂ 被截线 t 所截，分别交于 P、Q；∠APQ 与 ∠PQR 位于两平行线之间并分居截线两侧，因此是一对内错角，满足 `m(∠APQ)=m(∠PQR)`。专属 SVG 滑块 θ=30°–150°只展示数值示例，不是定理适用范围；不扩展到逆命题、同位角、外错角、同旁内角互补或综合角追踪。内角/截线定义与内错角关系参考 [OpenStax Contemporary Mathematics §10.2 Angles](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，不据此推断中国教材年级或版本映射；专题保持 `draft`、`lastReviewed=null`。

本地验收：专题模型、动画及覆盖登记定向 Vitest **93/93**；完整 Vitest **3,129/3,129**。严格 TypeScript、**254** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,033/1,049**（16 项失败），因此不记为通过；10 个旧专题失败规格单 worker 复核 **29/29**。课程导航、混联电路公式与阶段七首页的 36 项聚焦复测 **29/36**；其中 6 项范围外窄屏溢出可复现：课程导航 4 项（320px 首页、目录面板、dark/light）、混联电路公式 1 项（页面宽 327px）、阶段七首页 1 项（320px 页面宽 327px）。该聚焦组另有一次课程目录键盘收起失败，单项复跑 **1/1** 通过，属于间歇现象。根路径 `dist` 共 **339** 个文件、**6,012,350 B**；专属动画块 `assets/JuniorAlternateInteriorAnglesEqualAnimation-DN5OfnqS.js` **5,640 B**。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-junior-alternate-interior-angles-equal.zip` 含且仅含 **339** 个 `dist` 文件，未压缩 **6,012,350 B**、压缩 **2,396,835 B**，SHA-256 `d83c1fa8f58b268fabc9c1e7c31968d042c04ec73697a06c6ced01f7261dd996`；文件集与逐文件内容 **339/339** 一致。

**Production 与双域验收**：源码提交 `6aa349044e173cbeeb5de6f0e5f00ab2a4730d16` 已推送并 fetch 核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `02bbe051-319d-4ae7-839d-fdcf99d31d50` 为 **Production/main**、来源提交 `6aa3490`，部署别名为 [02bbe051.mathphysics-3d.pages.dev](https://02bbe051.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名专题 Chromium 各 **3/3**；两域全部 **339** 个 `dist` 文件各 **339/339**、合计 **678/678** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建。Wrangler 上传 **263** 个文件、复用 **76** 个缓存文件；Production 发布的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `ab7e73b362017403a48d153d7b562729a9c174e35a025a051bf543527d3b753c` |
| `assets/index-mXs8I5HQ.js` | 671,647 B | `099ee7fb8adc6e8cde8e5b5e4107b0a2bbb3e1a5a94387854b51273fa0deb8d6` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-0Od7NFSZ.js` | 108,176 B | `669e79ba9c3538cc43c791093cb136539124f39c54e2c7a0404a3c244c2254e0` |
| `assets/JuniorAlternateInteriorAnglesEqualAnimation-DN5OfnqS.js` | 5,640 B | `58da1d4ccf21b3c3794d19e49862f960d86cefd644ed4c9319621831d84ad190` |

Turnstile 仍延后至所有内容批次完成后。

## 初中数学：非退化平面三角形内角和（2027-01-02）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-triangle-interior-angle-sum` | 三角形内角和：三个内角之和为 180° | 初中数学 | `draft` |

只讨论欧氏平面内非退化三角形 △ABC 的内角 α、β、γ，结论为 `α+β+γ=180°`。证明过 C 作 `ℓ∥AB`，把 C 点处两个辅助角分别与 α、β 对应，再与 γ 拼成平角；辅助角关系仅服务于本证明。动画仅示例 `α=30°–70°、β=30°–60°`，范围不限制定理的一般条件。参考 [OpenStax Contemporary Mathematics §10.3 · Triangles](https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles) 与 [Khan Academy · Angles in a triangle sum to 180° proof](https://www.khanacademy.org/math/geometry/hs-geo-congruence/hs-geo-congruence-theorems/v/proof-sum-of-measures-of-angles-in-a-triangle-are-180)；不据此推断中国教材具体年级、版本或单元。不扩展到三角形外角定理、角分类、综合角追踪或非欧几何；保持 `draft`、`lastReviewed=null`。

## 初中数学：圆外一点引两条切线段相等（2026-12-26）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-circle-tangent-segments-equal` | 圆外一点引两条切线：切线段相等 | 初中数学 | `draft` |

只讨论同一圆 O 外同一点 P（`OP>r`）引出的两条切线 PA、PB。因 `OA=OB=r`、切线半径垂直，且 OP 是两直角三角形的公共斜边，△OAP 与 △OBP 按 HL/RHS 全等，故 `PA=PB`；数值示例用勾股关系 `PA=PB=√(OP²−r²)`。控件令 `δ=OP−r>0`，有限范围 `r=2–6 cm、δ=1–4 cm`，默认 `r=3、δ=2、OP=5`，两段均为 4 cm。来源：[K12 LibreTexts · Tangent Lines](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines)、[Mathematics LibreTexts · Tangents to the Circle §7.3](https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.03%3A_Tangents_to_the_Circle)、[CK-12 FlexBooks · Tangent Lines](https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/9.2/primary/lesson/tangent-lines-bsc-geom/)，仅用于概念与证明方法核对，不用于推定中国教材映射。不含逆命题、割线、圆幂、两圆公切线或其他圆性质；保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待核。

本地验收：专题模型/动画/数据定向 Vitest **56/56**（模型与动画单测 **12/12**）；专题 Chromium **3/3**；完整 Vitest **393 文件、2355/2355**。全站根路径 Production 预览 E2E 为 **872/876**，另 4 个不相关失败用例在单 worker 下复测 **4/4**。

**Production 与公式修复**：专题随公开 `main` 的公式修复构建 `694ee77` 一并发布至 Cloudflare Pages Production/main 部署 `be982f02-9c1b-4450-8716-a4a0ddf9af07`；正式域和部署别名切线专题 Chromium 各 **3/3**。公式显示修复未新增主题，结构化索引仍为 **203** 条；全量 Vitest **2357/2357**，双域公式显示各 **5/5 项检查**，全部 **566/566** 个域-资源请求与本地构建大小、SHA-256 一致。ZIP 与关键资源哈希见 `ROADMAP.md`。

## 同圆中圆周角与圆心角的关系（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-inscribed-central-angle` | 同圆中圆周角与圆心角的关系 | 初中数学 | `draft` |

在同一个圆 O 中，A、B 关于经过 O 的水平中心线对称；圆心角 θ 对应小弧 AB，C 位于 AB 优弧内部，因此 ∠ACB=θ/2。θ 控件范围为 40°–160°，C 的圆周位置为 140°–220°，步长均为 1°；默认 θ=80°、C=180°。仅展示同圆中圆心角和圆周角的关系，不扩展到 C 在小弧、直径/半圆特例、切线、圆内外角、内接四边形或一般证明。概念来源为 [K12 LibreTexts · Inscribed Angles in Circles](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.14%3A_Inscribed_Angles_in_Circles)，用于核对数学关系，不用于推定中国教材映射。专题保持 `draft`、`lastReviewed=null`，学科审核与教材映射待核。

## 垂径定理：圆心垂线平分弦（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-perpendicular-chord-bisector` | 垂径定理：圆心垂线平分弦 | 初中数学 | `draft` |

在同一圆 O 中，直径 OM 垂直弦 AB 于 M，则 `AM=MB`。令 `r=OA=OB`、`d=OM`、`h=AM=MB`，半弦直角三角形满足 `h²+d²=r²`，故 `h=√(r²−d²)`、`AB=2h`。有限示例控件为 `r=3–6 cm`（步长 0.5、默认 5）和 `ρ=d/r=0.1–0.8`（步长 0.1、默认 0.6）；默认 `d=3 cm、h=4 cm、AB=8 cm`，练习 `r=5 cm、d=4 cm` 得 `AB=6 cm`。控件保证 `0<d<r`，不展示直径弦或退化极限，但这不是定理的一般限制。范围仅包括圆心垂线平分弦及半弦长关系，不延展至弧平分、逆命题、切线、割线、相交弦或圆周角。数学关系参照 [LibreTexts · Circles §7.02](https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.02%3A_Circles) 与 [Texas Instruments · Geometry: Chords of a Circle](https://education.ti.com/en/timathnspired/us/detail?id=4A7753BDF5514E25A169AFA465EC1FBE&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB)，仅用于概念核对，不用于推定中国教材版本、年级或单元。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待核。

## 相似三角形对应边比例求未知边（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-similar-triangle-proportions` | 相似三角形对应边比例求未知边 | 初中数学 | `draft` |

只在已知 `△ABC∼△DEF` 且顶点顺序明确时，按 `A↔D、B↔E、C↔F` 匹配对应边并列比例；用固定 3:4:5 小三角形和 `λ∈{1/2,1,3/2,2}` 作为有限交互示例。默认 `4/6=3/x`，交叉相乘得 `4x=18`、`x=4.5 cm`；只演示对应边比例和求未知边，不讲相似判定、面积/体积比或应用题。依据 [OpenStax Contemporary Mathematics §10.3 · Triangles](https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles) 与 [OpenStax Elementary Algebra 2e §8.7](https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications)；专题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

本地验收：专题模型/动画/数据定向 Vitest **44/44**；完整 Vitest **381 个文件、2269/2269**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **858/858**（4 workers、无重试）；严格 TypeScript、**197** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。预览器启动时需同时传入根路径 base；默认配置会重定向到项目子路径并导致资源 404，使用正确环境重跑后全站通过。`dist` 共 **277** 个文件、**5,275,639 B**；专属动画块 **4,928 B**。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。

**Production 与归档：**源码提交 `94362aeeefdb5d3acaa634c7480c7bf01df778f0` 已推送并核对公开 `main`。Cloudflare Pages `mathphysics-3d` 部署 `72a213c6-dba9-4b7f-9717-4baa9934c412` 为 Production/main、来源 `94362ae`。正式站 [专题页](https://mathphysics-3d.pages.dev/#/topic/junior-similar-triangle-proportions) 与[本次部署别名](https://72a213c6.mathphysics-3d.pages.dev/#/topic/junior-similar-triangle-proportions) 的 Chromium 专题交互各 **3/3**；两域全部 **277** 个构建文件共 **554/554** 次浏览器请求均 HTTP 200，响应大小与 SHA-256 逐项匹配本地。归档 `/tmp/mathphysics-3d-junior-similar-triangle-proportions-root-2026-12-21.zip` 含 **277** 个文件、**2,179,203 B**，逐文件匹配 `dist`，ZIP SHA-256 `07614bccf534abc007caf95f0155897145cbb9e74b25c43a1d3ecf39106a1d62`；ZIP 仅供本地归档，发布的是 `dist`。

## 全等三角形的对应元素识别（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-congruent-triangle-correspondence` | 全等三角形的对应元素识别 | 初中数学 | `draft` |

只在已知 `△ABC≅△DEF` 时按书写位置匹配顶点 `A↔D、B↔E、C↔F`，再得到边 `AB↔DE、BC↔EF、AC↔DF` 及角 `∠A↔∠D、∠B↔∠E、∠C↔∠F`；对应边长与角度相等。动画用重合轮廓示意全等的刚体移动含义。本专题不演示全等判定、证明、相似比例或应用题。数学概念参照 [CK-12 Triangle Congruence Study Guide](https://www.ck12.org/studyguides/geometry/triangle-congruence-study-guide.html) 与 [CK-12 Congruent Figures](https://flexbooks.ck12.org/cbook/ck-12-cbse-maths-class-7-as-per-nep-2020-ii/section/1.1/primary/lesson/congruent-figures-27447903/)；不据此推定中国教材年级或单元。主题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

本地验收：专题定向 Vitest **28/28**；完整 Vitest **385 个文件、2,292/2,292**；根路径 Production 预览全站 Chromium **864/864**；严格 TypeScript、**199** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **279** 个文件、**5,300,811 B**；专属动画 chunk **6,818 B**（gzip **2.62 KB**）。这些自动化结果不替代人工学科审核或教材映射。

**Production 与归档：**源码提交 `615e08a717eb7764e698fc380c0b940f321e6f14` 已推送公开 `main`。Cloudflare Pages `mathphysics-3d` 部署 `311e9b17-2c73-49ae-8999-721d6ff11ba9` 为 Production/main、来源 `615e08a`。[正式站专题页](https://mathphysics-3d.pages.dev/#/topic/junior-congruent-triangle-correspondence) 与[部署别名专题页](https://311e9b17.mathphysics-3d.pages.dev/#/topic/junior-congruent-triangle-correspondence) 的 Chromium 专题交互各 **3/3**；两域全部 **279** 个文件共 **558/558** 次浏览器请求 HTTP 200，响应大小及 SHA-256 与本地逐项一致。本地根路径归档 `/tmp/mathphysics-3d-junior-congruent-triangle-correspondence-root-2026-12-21.zip` 含 **279** 个文件、**2,170,961 B**，逐文件匹配 `dist`，SHA-256 `bcd989126d25a4562ccf82669cb35a1ffdedd8204a08a4a771b064aa78b0bbef`；ZIP 用于归档，发布内容为 `dist`。

## 反比例函数 y=k/x 的图像与象限（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-inverse-proportional-function` | 反比例函数 y=k/x 的图像与象限 | 初中数学 | `draft` |

仅覆盖 `y=k/x`、`k≠0`、`x≠0`：`k>0` 时两支在第一、第三象限，`k<0` 时两支在第二、第四象限；通过非零示例点联动展示 `y=k/x`。坐标轴 `x=0` 与 `y=0` 是渐近线，图形不与坐标轴相交。控件只提供 `k∈{−6,…,−1,1,…,6}`、`x∈{−6,…,−1,1,…,6}` 的有限整数样例，不把控件范围当作数学定义域，不扩展一般有理函数或应用题解析器。参考 [OpenStax College Algebra 2e §5.8](https://openstax.org/books/college-algebra-2e/pages/5-8-modeling-using-variation)；主题保持 `draft`、`lastReviewed=null`，待人工学科审核。

本地验收：模型/动画定向 Vitest 9/9；全量 Vitest 379 个文件、2254/2254；根路径 Production 预览全站 Chromium 855/855；严格 TypeScript、196 条主题索引、`git diff --check` 与根路径 Production 构建通过。构建保留既有 Zod 注释提示与 891.51 kB 3D 分块体积警告。

**Production 与归档：**源码提交 `8fc3f7480ff33e9d9c3a0d9f22cc57d6ca328a27` 已推至公开 `main` 并 fetch 核对一致；Cloudflare Pages `mathphysics-3d` 部署 `041c5d8e-b207-497d-a0a7-ad1d5649f983` 为 Production/main，来源 `8fc3f74`。正式站 [反比例函数专题](https://mathphysics-3d.pages.dev/#/topic/junior-inverse-proportional-function) 与[本次部署别名](https://041c5d8e.mathphysics-3d.pages.dev/#/topic/junior-inverse-proportional-function) 的 Chromium 交互验收各 3/3；320px 窄屏无页面横向溢出。两域全部 276 个构建文件共 552/552 次浏览器请求均为 HTTP 200，大小与 SHA-256 均逐项匹配本地；`dist` 共 276 个文件、5,264,990 B。归档 `/tmp/mathphysics-3d-junior-inverse-proportional-function-root-2026-12-21.zip` 已逐文件比对一致，ZIP SHA-256：`4f57eb833295949f48eecef2a746cdac5fd862067982d895911fd759b1a71547`。

## 二元一次方程组的消元法（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-linear-system-elimination` | 二元一次方程组的消元法 | 初中数学 | `draft` |

只演示 `ax+y=u`、`x−ky=v` 这一有限参数族：`a、k∈{1,2,3,4}`，`u、v∈[−6,12]` 整数。两边及每项将第一式同乘 `k`，与第二式相加消去 `y`，得 `(ak+1)x=ku+v`；因 `ak+1>0`，本参数族每组都有唯一解，再回代求 `y`、写成 `(x,y)` 并逐式检验。只覆盖倍乘、相加消元和回代，不涵盖图像法、代入法、三元方程组、无解/无穷多解分类、含参讨论或应用题。方法参考 [OpenStax Elementary Algebra 2e §5.3](https://openstax.org/books/elementary-algebra-2e/pages/5-3-solve-systems-of-equations-by-elimination)；教育部《义务教育数学课程标准（2022年版）》只作第四学段背景，不推断具体教材年级或单元。主题保持 `draft`、`lastReviewed=null`，待人工学科审核。

本地验收：模型/动画/内容定向 Vitest **27/27**；完整 Vitest **377 文件、2244/2244**；根路径 Production 预览全站 Chromium **852/852**；严格 TypeScript、**195** 条主题索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **275** 个文件、**5,255,396 B**。

**Production 与归档**：源码提交 `8c6b223fc8d901248223073dc2068ce83af34b29` 已推送并 fetch 核对公开 `main`；Cloudflare Pages `mathphysics-3d` 部署 `59c1c5bc-b9f6-4737-9d1e-14be841e2336` 确认为 Production/main、来源 `8c6b223`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://59c1c5bc.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **275** 个构建文件共 **550/550** 次浏览器请求 HTTP 200，大小及 SHA-256 与本地逐项一致。ZIP 和关键资源哈希见 `ROADMAP.md`。

## 数字系数一元一次不等式与数轴解集（2026-12-21）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-linear-inequality` | 数字系数一元一次不等式与数轴解集 | 初中数学 | `draft` |

只演示 `ax+b⋈c` 且 `a≠0`：对两边同减 `b`，再除以 `a`；`a<0` 时关系符反向。端点 `(c−b)/a` 精确约分；严格关系用空心点、含等号用实心点，化简关系决定数轴射线方向。控件有限示例为 `a∈{−3,−2,−1,1,2,3}`、`b,c∈[−6,6]` 整数，四种关系符；不扩展到不等式组、绝对值、含参或应用题解析。规则参考 [OpenStax Elementary Algebra 2e §2.7](https://openstax.org/books/elementary-algebra-2e/pages/2-7-solve-linear-inequalities)；教育部《义务教育数学课程标准（2022年版）》仅作第四学段“方程与不等式”的宽泛背景，不据此推断具体教材年级或单元。主题保持 `draft`、`lastReviewed=null`，尚待人工学科审核。

本地验收：本专题模型/动画/数据定向回归 **4 文件、36/36**；完整 Vitest **375 文件、2234/2234**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **849/849**；严格 TypeScript、194 条索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **274** 个文件、**5,242,661 B**；保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 发布与双域核验**：源码提交 `c3ffb62e2937f4ccb144bd2581a499fe873c804a` 已推送并 fetch 核对公开 `main`。Cloudflare Pages `mathphysics-3d` 最新部署 `b9668860-619f-4a88-b7ca-1d5ce62dca54`，Wrangler 确认为 Production/main、来源 `c3ffb62`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://b9668860.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **274** 个 `dist` 文件共 **548/548** 次浏览器请求均 HTTP 200，文件大小及 SHA-256 与本地逐项一致。本地 ZIP `/tmp/mathphysics-3d-junior-linear-inequality-root-2026-12-21.zip` 含 **274** 个文件、**2,167,361 B**，逐项匹配 `dist`，SHA-256 `5fe8b47a5eb6c54dade2aa413317e7a290f8c149f2f07e538e51e8a8242af9c0`；ZIP 仅供本地归档，发布的是 `dist`。关键资源哈希见 `ROADMAP.md`。

## 提取公因式（两个正系数单项式）（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-common-factor` | 提取公因式（两个正系数单项式） | 初中数学 | `draft` |

仅演示 `ax+bx²=gx((a/g)+(b/g)x)`，其中 `a,b` 为控件选择的 1–12 正整数，`g=gcd(a,b)`；x¹ 与 x² 的最低指数为 1，变量部分是 `x¹=x`，所以公因式为 `g×x¹=gx`，而不是 g 与数字指数相乘。动画以 `6x+9x²=3x(2+3x)` 为默认例，按“识别—因子拆分—乘回验证”推进；`6x=3x×2`、`9x²=3x×(3x)` 是多项式层面的改写，不把 x=0 时无定义的数值除法当作普遍等式。由拆因子和分配律得到的恒等关系对所有实数 x（包括 x=0）成立。不涵盖零或负系数、更多变量、公式法、分组法或解方程。来源为 [OpenStax Elementary Algebra 2e §7.1](https://openstax.org/books/elementary-algebra-2e/pages/7-1-greatest-common-factor-and-factor-by-grouping) 的提公因式部分；不据此推定中国教材年级或单元，主题保持 `draft`、`lastReviewed=null`。

本地验收：模型/动画/内容定向 Vitest **17/17**、完整 Vitest **365 文件、2187/2187**，专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **830/830**，严格 TypeScript、**189** 条结构化索引检查、根路径 Production 构建和 `git diff --check` 通过。自动化验收不等同人工学科审核、教材映射或真机读屏验收。

**Production 归档**：源码提交 `652cb1739dc3f2e5ca0d3d5f2977fddc26f12966` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `0691b5a1-8379-41d3-8486-e0ed7bfae7f4`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://0691b5a1.mathphysics-3d.pages.dev 专题 Chromium 各 **3/3**；两域全部 **269** 个文件共 **538/538** 次浏览器请求 HTTP 200，字节数及 SHA-256 与本地一致。ZIP 和资源哈希见 `ROADMAP.md`。

## 实数的分类与数轴表示（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-real-number-classification` | 实数的分类与数轴表示 | 初中数学 | `draft` |

说明实数由互不相交的有理数与无理数组成，`ℕ⊂ℤ⊂ℚ⊂ℝ`，并呈现数轴点与实数的一一对应。有理数可写成分母非零的整数之比；有限小数和循环小数为有理数，无理数不能写成整数之比。根号示例仅取 2–10 的整数：完全平方根如 `√4=2` 为有理数，非完全平方根如 `√2`、`√7` 为无理数；数轴位置用近似小数绘制，并明确近似不代表精确刻度。教育部发布页与附件用于确认课标来源；华东师范大学出版社材料是课标解读而非课标原文；概念另参 [OpenStax Elementary Algebra 2e §1.8](https://openstax.org/books/elementary-algebra-2e/pages/1-8-the-real-numbers) 与 [LibreTexts · The Real Number Line](https://math.libretexts.org/Bookshelves/Algebra/Elementary_Algebra_(Ellis_and_Burzynski)/02%3A_Basic_Properties_of_Real_Numbers/2.03%3A_The_Real_Number_Line_and_the_Real_Numbers)。具体年级、教材和单元映射待核对，主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **363 文件、2180/2180**；本地专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **827/827**；严格 TypeScript、**188** 项索引检查、`git diff --check` 和根路径 Production 构建通过。

**Production 归档**：源码提交 `8e0bfdc5393de9040d0904c5f36655644ebe63f0` 已推送并核对公开 `main`；Cloudflare Pages Production/main 部署 `c0521891-b7ed-4765-9858-fc221d154d37`。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://c0521891.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **268** 个构建文件共 **536/536** 次浏览器请求均 HTTP 200 且字节数和 SHA-256 与本地一致。ZIP 及关键资源哈希见 `ROADMAP.md`。

## 有理数除法（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-rational-division` | 有理数除法 | 初中数学 | `draft` |

以 `a÷b=a×(1/b)`（`b≠0`）演示除以非零数转化为乘以除数倒数；同号商为正、异号商为负，`0÷非零=0`，除数为 0 时未定义。默认 `−3÷1.5=−2`，练习 `4÷(−2)=−2`；控件仅限 −5 至 5、步长 0.5 的有限样例，不宣称覆盖全部有理数。规则参考 [Mathematics LibreTexts 9.2.4](https://math.libretexts.org/Bookshelves/Applied_Mathematics/Developmental_Math_(NROC)/09%3A_Real_Numbers/9.02%3A_Operations_with_Real_Numbers/9.2.04%3A_Multiplying_and_Dividing_Real_Numbers) 与 [OpenStax Prealgebra 2e §1.5](https://openstax.org/books/prealgebra-2e/pages/1-5-divide-whole-numbers)。教材年级/单元映射待核对；主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **361 文件、2169/2169**；专题模型、动画和内容定向测试通过；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **824/824**；严格 TypeScript、结构化主题索引 **187/187**、索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。`dist` 共 **267** 个文件（**5,170,304 B**），专属动画块 **6,239 B**，SHA-256 `3dba08ad7a18f135f6b0903caad5f59f89e2f9372e3d1f21634bcf820a8f9901`。

**Production 归档**：源码提交 `0c830ae1cad4b76936333ca7f18c42a7248cfc68` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `34629ae9-fda3-410d-bae2-8dc1e1aaaa8e` 完成，来源 `0c830ae`；正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://34629ae9.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**。两域全部 **267** 个构建文件共 **534/534** 次请求均 HTTP 200，字节数与 SHA-256 和本地 `dist` 一致。本地 ZIP `/tmp/mathphysics-3d-junior-rational-division-root-2026-12-20.zip` 含 **267** 个文件、**2,127,057 B**，逐文件匹配 `dist`，SHA-256 `8b2a71d714506ff7bc05c2c1954236817d8294be8955595e87657b90de192282`。主题仍为 `draft`、`lastReviewed=null`；自动化验收不等同人工学科审核。

## 有理数乘法的符号法则（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-rational-multiplication-sign` | 有理数乘法的符号法则 | 初中数学 | `draft` |

以 `ab=(sgn(a)sgn(b))|a||b|` 分开处理符号和绝对值：同号得正、异号得负，含零因数时积为零。坐标矩形把因数放在横纵方向，象限表示符号组合；普通几何面积始终非负。控制范围 −4 至 4、步长 0.5 仅是交互示例，不代表有理数运算的定义域。概念参考 [OpenStax §1.4](https://openstax.org/books/elementary-algebra-2e/pages/1-4-multiply-and-divide-integers) 与 [CK-12 有理数乘法](https://flexbooks.ck12.org/cbook/ck-12-basic-algebra-concepts/section/2.6/primary/lesson/multiplication-of-rational-numbers-bsc-alg/)；教材年级和单元映射待核对。主题保持 `draft`、`lastReviewed=null`，自动化验收不等同人工学科审核。

本地验收：完整 Vitest **357 文件、2144/2144**；专题模型/动画定向测试及数据断言通过；专题 Chromium **3/3**，根路径 Production 预览全站 Chromium **818/818**（4 workers、零失败）；严格 TypeScript、185 项结构化索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **265** 个文件；专属动画块 **5,767 B**。构建保留既有 Zod 注释提示及约 891.51 kB 的 Cuboid 分块警告。

**Production 归档**：源码提交 `ed9df0175bd76c0007ee7ff2e930b6faa57aa144` 已推送并核对公开 `main`；Cloudflare Pages Production/main 部署 `e7e0c877-d74a-47ba-a9d7-a5baea22e7b0` 成功。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://e7e0c877.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **265** 个构建文件共 **530/530** 次浏览器请求均 HTTP 200 且与本地 `dist` 逐字节一致。ZIP、关键资源 SHA-256 与完整验收记录见 `ROADMAP.md`。专题仍为 `draft`、`lastReviewed=null`；自动化验收不等于人工学科审核。

## 合并同类项（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-combine-like-terms` | 合并同类项 | 初中数学 | `draft` |

同类项的字母部分与对应指数完全相同，合并时将系数相加并保留字母部分；不同指数或不同字母的项不能合并，常数项彼此为同类项。演示分别处理 x² 项、x 项和常数项；交互范围 −5 至 5、步长 0.5 仅是示例。依据 [OpenStax §6.1](https://openstax.org/books/elementary-algebra-2e/pages/6-1-add-and-subtract-polynomials) 与 [Khan Academy](https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-expressions-and-variables/cc-6th-equivalent-expressions/a/variables-and-expressions-faq)。教材年级/单元映射仍待核对，专题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **359 文件、2154/2154**；全站 Chromium **821/821**；根路径 Production 构建和本地专题 Chromium **3/3**；严格 TypeScript 与 186 项结构化索引检查通过。

**Production 归档**：源码提交 `9dde41920dfa4d64e9a846853dc6b076085a9d17` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `97cdb009-696a-4ba7-ac95-98767e872555` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://97cdb009.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **266** 个构建文件共 **532/532** 次请求均 HTTP 200，大小与 SHA-256 与本地 `dist` 一致。ZIP、资源哈希及初次子路径构建问题见 `ROADMAP.md`。

## 数轴上的有理数减法（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-number-line-subtraction` | 数轴上的有理数减法 | 初中数学 | `draft` |

以 `a−b=a+(−b)` 将减法转成加相反数：数轴上先从 0 定位 a，再沿 −b 的方向移动；减正数向左、减负数向右、减零不移动。示例输入范围 −10 至 10、步长 0.5，仅为有限交互样例，不代表任意有理数输入能力。依据 [OpenStax Elementary Algebra 2e §1.3](https://openstax.org/books/elementary-algebra-2e/pages/1-3-add-and-subtract-integers) 与 [CK-12 有理数减法](https://flexbooks.ck12.org/cbook/meghalaya:-ck-12-cbse-maths-class-8/section/1.2/related/lesson/subtraction-of-rational-numbers-bsc-alg/)。主题保持 `draft`、`lastReviewed=null`；自动化测试不等于人工学科审核。

本地回归：相关内容数据和结构化索引检查通过；完整 Vitest **355 文件、2130/2130**，专题 Chromium **3/3**、全站根路径 Production 预览 Chromium **815/815**（4 workers、零重试）；主题状态仍为 `draft`、`lastReviewed=null`。

**Production 归档**：源码提交 `7f9a6032d4570feb2de23cc3e39bc65e8a1287ba` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `45e71c49-bb18-44bd-b525-02085f37f906` 完成。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://45e71c49.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域全部 **264** 个构建文件共 **528/528** 次浏览器请求均 HTTP 200 且与本地 `dist` 逐字节一致。ZIP 与资源 SHA-256 见 `ROADMAP.md`。

## 单原子理想气体等温过程与热力学第一定律（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-gas-isothermal-first-law` | 单原子理想气体等温过程与热力学第一定律 | 高中物理 | `draft` |

限定封闭系统、n 不变、单原子理想气体、恒温准静态路径且仅有边界功：`pV=nRT`、`p=nRT/V`、`W_by=∫p dV=nRT ln(V₂/V₁)`、`ΔU=0`，由 `ΔU=Q−W_by` 得 `Q=W_by`。体积按路径进度变化，累计功必须按对数路径计算而非线性插值；膨胀 `W_by>0`、压缩 `W_by<0`。默认 n=0.50 mol、T=300 K、V₁=10 L、V₂=15 L，p₁≈124716.939 Pa、p₂≈83144.626 Pa、W_by=Q≈505.684 J、ΔU=0；中途 V=12.5 L 时累计功约 278.298 J。准静态不自动等于可逆；进度表示路径位置，不是真实时间。来源：[OpenStax §3.2](https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy)、[§3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics) 与 [§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes)。主题保持 `draft`、`lastReviewed=null`；自动化验收不等同教材映射或人工学科审核。
本地验收：完整 Vitest **349 文件、2083/2083**；关联定向回归 **61/61**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **806/806**（4 workers）；严格 TypeScript、结构化索引 **181 项（高中物理 52 项）**、索引检查、`git diff --check` 与根路径 Production 构建通过。构建产物 **260** 个文件；专属动画块 **10,834 B**（gzip **3,852 B**）。
**Production 归档**：源码提交 `352f1b7` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production/main 部署 `3f6c4231-9082-455b-a472-bab9b94424f5` 完成，上传新文件 **190** 个、复用 **70** 个；[正式域名](https://mathphysics-3d.pages.dev) 与[部署别名](https://3f6c4231.mathphysics-3d.pages.dev)专题 Chromium 各 **3/3**。两域名专题页面实际加载资源共 **20/20** 次 HTTP 200 且与本地 `dist` 逐字节一致。本地 ZIP 含 **260** 个文件并逐项匹配 `dist`，SHA-256 `679f9bd5cb1d7b23c948da859db2f61ef1f319d9a8b3be0213d04b2ea1e8b1f7`；资源哈希见[路线图](ROADMAP.md)。

## 单原子理想气体准静态可逆绝热过程与热力学第一定律（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-gas-adiabatic-first-law` | 单原子理想气体准静态可逆绝热过程与热力学第一定律 | 高中物理 | `draft` |

限定封闭系统、n 不变、单原子理想气体、准静态可逆绝热路径、仅有 p–V 边界功：`pV^(5/3)=const`、`TV^(2/3)=const`、`Q=0`、`ΔU=3nR(T₂−T₁)/2`、`W_by=−ΔU`。默认 n=0.50 mol、T₁=600 K、V₁=10 L、V₂=15 L，T₂≈457.886 K、p₁≈249.434 kPa、p₂≈126.902 kPa、W_by≈886.203 J、ΔU≈−886.203 J。膨胀降温且系统对外功为正；压缩升温且系统对外功为负。绝热不自动等于可逆，也不等于自由膨胀。来源：[OpenStax §3.6](https://openstax.org/books/university-physics-volume-2/pages/3-6-adiabatic-processes-for-an-ideal-gas)、[§3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics)、[§3.5](https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas)。专题保持 `draft`、`lastReviewed=null`；自动化验收不替代人工学科审核。
本地验收：完整 Vitest **351 文件、2094/2094**；绝热模型/动画/数据定向测试 **31/31**；绝热专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **809/809**（4 workers）；严格 TypeScript、结构化索引 **182 项（高中物理 53 项）**、索引检查、`git diff --check` 与根路径 Production 构建通过。构建产物 **261** 个文件；专属动画块 **10,642 B**（gzip **3,741 B**）。
**Production 归档**：源码提交 `97da1e068c0167ca48ae1b3f4550cf57983d2a0b` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `8bf3fe4a-9775-4e4b-bee7-0d4cf45ec0fd` 完成，上传 **191** 个文件、复用 **70** 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://8bf3fe4a.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**；两域名全部 261 个构建文件共 **522/522** 次 GET 均 HTTP 200 且与本地 `dist` 逐字节一致。ZIP 共 **261** 个文件且逐项匹配 `dist`，SHA-256 `bd42c3b21f037dd80611a3182471e5a40b1c3619b174eb658963bf4a24365eb7`；资源哈希见[路线图](ROADMAP.md)。

## 数轴上的有理数加法（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-number-line-addition` | 数轴上的有理数加法 | 初中数学 | `draft` |

以有向线段呈现 `a+b`：先由 0 移至 a，再依 b 的符号向右或向左移动，终点为 `a+b`；动画进度仅控制第二段位置。GoOpenNC 的整数数轴模型与 OpenStax 的数轴方向、整数加法模型共同支持此规则；CK-12 提供有理数数轴加法示例。交互步长为 0.5，参数限于 −10 至 10，仅覆盖有限演示样例，不代表任意有理数输入。来源：[GoOpenNC](https://goopennc.oercommons.org/courseware/lesson/5087/overview)、[OpenStax §3.1](https://openstax.org/books/prealgebra-2e/pages/3-1-introduction-to-integers)、[OpenStax §3.2](https://openstax.org/books/prealgebra-2e/pages/3-2-add-integers)、[CK-12](https://flexbooks.ck12.org/cbook/ck-12-cbse-maths-class-8/section/1.2/related/lesson/addition-of-rational-numbers-alg-i/)。主题保持 `draft`、`lastReviewed=null`；自动化测试不等于人工学科审核。
本地验收：完整 Vitest **353 文件、2113/2113**；模型测试 **9/9**、动画组件测试 **9/9**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **812/812**（4 workers、零重试）；严格 TypeScript、结构化索引 **183 项（高中物理 53 项）**、索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **262** 个文件；专属动画块 **5,953 B**（gzip **2,480 B**）。
**Production 归档**：源码提交 `632bc64f4f2ea5b79ceedfb6142decb9dec2c38c` 已推送并核对公开 `main`；Cloudflare Pages Production/main 部署 `b635a2e0-b305-49a3-bfdd-0b040021fa69` 完成。正式域名与部署别名专题 Chromium 各 **3/3**；两域名全部 **262** 个构建文件共 **524/524** 次 GET 均 HTTP 200 且与本地 `dist` 逐字节一致。ZIP 含 **262** 个文件并逐项匹配，SHA-256 `8386050dc83f17bb535d0e62ee9e0f125773b83e5dfce3582447b18b972e13da`；资源哈希见 `ROADMAP.md`。

## 单原子理想气体等容过程与热力学第一定律（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-gas-isochoric-first-law` | 单原子理想气体等容过程与热力学第一定律 | 高中物理 | `draft` |

限定封闭系统、n 不变、刚性密闭容器、单原子理想气体、无其他功。`pV=nRT`、`V` 恒定、`p/T` 恒定、`W_by=∫p dV=0`、`ΔU=Q=3nRΔT/2`；默认 n=0.50 mol、V=10.0 L、T₁=300 K、T₂=450 K，p₁≈124716.939 Pa、p₂≈187075.409 Pa、W_by=0 J、ΔU=Q≈935.377 J。升温/降温/零变化与单位均在专题数据和动画中明确。一般第一定律不要求准静态；等容功零依赖边界不位移且排除其他功。来源：[OpenStax §3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics)、[§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes) 与 [§3.5](https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas)。主题保持 `draft`、`lastReviewed=null`；教材映射和人工学科审核待完成，自动化验收不替代人工学科审核。
本地验收：完整 Vitest **347 文件、2071/2071**；专题模型/组件与数据定向测试 **30/30**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **803/803**（4 workers）；严格 TypeScript、结构化专题索引 **180 项（高中物理 51 项）**、索引检查、`git diff --check` 和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。
**Production 归档**：源码提交 `871d197f2e8b40e671f3c2e54cc28e8581fcadae` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production/main 部署 `85a2307f-72e6-43c2-af0d-aec32bf8957a` 完成，上传 189 个新文件、复用 70 个；正式域名与部署别名专题 Chromium 各 **3/3**。两域名共 **24/24** 次关键 GET 均 HTTP 200 且与本地构建逐字节一致；资源哈希及本地 ZIP 归档见 [路线图](ROADMAP.md)。
## 单原子理想气体准静态等压过程与热力学第一定律（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-gas-isobaric-first-law` | 单原子理想气体准静态等压过程与热力学第一定律 | 高中物理 | `draft` |

限定封闭系统、n 不变的单原子理想气体，无摩擦活塞、无其他功、近机械平衡且 p外=p内的准静态等压理想极限。采用 `W_by=pΔV`、`ΔU=3nRΔT/2`、`Q=ΔU+W_by=5nRΔT/2`；Q>0 为吸热，W_by>0 为系统对外做功。温度用 K、压强为绝对压强、L 换算为 m³；准静态是可逆必要条件但非充分条件，本专题另行排除耗散，且第一定律本身不限准静态。默认 n=0.50 mol、p=100 kPa、T₁=300 K、T₂=450 K，V₁=12.471694 L、V₂=18.707541 L、W_by=623.585 J、ΔU=935.377 J、Q=1558.962 J。依据 [OpenStax §3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics) 与 [§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes)。主题 `draft`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **345 文件、2061/2061**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **800/800**（4 workers）；严格 TypeScript、结构化索引 **179/179**、索引检查及根路径 Production 构建通过。专题仍为 `draft`、`lastReviewed=null`；教材映射和人工学科审核待完成。

**Production 归档**：源码提交 `c1428ab4344fd82c05add1218ff81793e46b0083` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `8b3e252b-281d-4ae1-a27a-59637071fff1` 状态 `success`，共 258 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://8b3e252b.mathphysics-3d.pages.dev 的专题 Chromium 各 **3/3**；两域名 **22/22** 项关键资源 HTTP 200 且与本地构建逐字节一致。资源哈希和本地归档见 [路线图](ROADMAP.md)。

## Maxwell–Boltzmann 分子速率分布（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-maxwell-boltzmann-speed-distribution` | Maxwell–Boltzmann 分子速率分布 | 高中物理 | `draft` |

热平衡下的经典稀薄理想气体，速率概率密度 `f(v)=4π(M/(2πRT))^(3/2)v²exp[−Mv²/(2RT)]`，单位 s/m，积分面积是概率。温度用 K，界面摩尔质量由 g/mol 换算为 kg/mol。三种统计速率依次满足 `vₚ<v̄<vᵣₘₛ`；默认 300 K、28 g/mol 下分别约 422.098、476.287、516.963 m/s。详见 [OpenStax §2.4](https://openstax.org/books/university-physics-volume-2/pages/2-4-distribution-of-molecular-speeds)。有限绘图窗口未将尾部分布重新归一，模型不用于量子简并、显著非平衡和强相互作用气体；专题 `draft`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **343 文件、2050/2050**；Maxwell 专题 Chromium **2/2**、根路径 Production 预览全站 Chromium **797/797**（4 workers）；严格 TypeScript、结构化索引 **178/178**、索引检查和根路径 Production 构建通过。

**Production 归档**：源码提交 `7190aa5e8d36f995edd780c93b71ef44a9b8a285` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `cae85946-93d8-431f-b1c8-d913cafb6cf3` 状态 `success`，共 257 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://cae85946.mathphysics-3d.pages.dev 的专题 Chromium 各 **2/2**；两域名 **22/22** 项关键资源 HTTP 200 且与本地构建逐字节一致。资源哈希和本地归档包见 [路线图](ROADMAP.md)。

## 均匀弦上的横向正弦行波（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-transverse-string-traveling-wave` | 均匀弦上的横向正弦行波 | 高中物理 | `draft` |

限定理想均匀绷紧弦上的小振幅、小斜率正弦横波：`y=A sin(kx−sωt)`，波形相速 `v_ph=sω/k`，固定空间坐标处质点横向速度 `v_y=−sAω cosθ`，且 `|v_ph|=λf=√(T/μ)`。默认 `A=0.010 m、λ=1.00 m、f=2.00 Hz、μ=0.005 kg/m`，故波速大小 `2.00 m/s`、张力 `0.020 N`。明确区分波形传播速度和弦质点速度；观察坐标 `x=λ` 不是固定端，进度演示一个周期而不代表实际时间尺度。依据 [OpenStax §16.2](https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves) 与 [§16.3](https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string)。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

## 理想气体压强的微观解释与方均根速率（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-gas-pressure-rms-speed` | 理想气体压强的微观解释与方均根速率 | 高中物理 | `draft` |

理想气体的分子与器壁作弹性碰撞，利用各向同性统计平均得到 `pV=(1/3)Nm⟨v²⟩` 和 `p=(1/3)ρv_rms²`；联立 `pV=Nk_BT=nRT` 得 `v_rms=√(3k_BT/m)=√(3RT/M)`、`⟨K_trans⟩=3k_BT/2`。方均根速率不等于平均速率或最概然速率；摩尔质量以 g/mol 输入后换成 kg/mol，体积 L 换成 m³。默认 `n=0.50 mol、T=300 K、M=28.0 g/mol、V=10.0 L`，`v_rms≈516.963 m/s`、`ρ=1.400 kg/m³`，微观和宏观压强均约 `124.716939 kPa`，单分子平均平动动能 `6.2129205×10⁻²¹ J`。来源：[OpenStax University Physics Volume 2 §2.2](https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed)、[OpenStax College Physics 2e §13.4](https://openstax.org/books/college-physics-2e/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature)、[NIST Boltzmann constant](https://physics.nist.gov/cgi-bin/cuu/Value?k)、[NIST Avogadro constant](https://physics.nist.gov/cgi-bin/cuu/Value?na)。动画有限粒子与箭头只是示意，非真实速度分布或压强测量；专题保持 `draft`、`lastReviewed=null`，教材模块映射与人工学科审核待完成。

本地验收：完整 Vitest **341 文件、2026/2026**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **795/795**；严格 TypeScript、结构化索引 **177/177**、索引检查和根路径 Production 构建通过。动画块 **7,921 B**（gzip **3,308 B**）。

**Production 归档**：源码提交 `a0ddce3020b75e287e247c7f2f2c38fc512a85ab` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `fdb92058-00fc-4aa2-bfe1-cdf93a2691b7` 状态 `success`，上传 256 个文件。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 和部署地址 [fdb92058.mathphysics-3d.pages.dev](https://fdb92058.mathphysics-3d.pages.dev) 的专题 Chromium 各 **3/3**；两域名共 **22/22** 项关键资源为 HTTP 200 且与本地构建逐字节一致。资源哈希和上传包核验见 [路线图](ROADMAP.md)。

## 理想气体状态方程与状态变化（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-gas-state-equation` | 理想气体状态方程与状态变化 | 高中物理 | `draft` |

限定封闭且物质的量不变的理想气体：`pV=Nk_B T=nRT`，因此 `p₁V₁/T₁=p₂V₂/T₂`。必须使用绝对压强与开尔文温度；体积以 L 输入后换算为 m³。动画固定 `n=0.50 mol`，参考态为 `300 K、10 L、124.716939 kPa`，目标态默认 `450 K、15 L`，温度和体积同增 1.5 倍，故压强仍为 `124.716939 kPa`。参考依据为 [OpenStax College Physics 2e §13.3](https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law) 与 [University Physics Volume 2 §2.1](https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas)。模型忽略分子自身体积和分子间作用；插值仅用于比较两端状态，不表示真实热力学过程或物理时间。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **339 文件、2015/2015**；专题 Chromium **3/3**；全站根路径 Production 预览 Chromium **792/792**；严格 TypeScript、主题索引 **176/176**、索引检查与根路径构建通过。窄屏为桌面 Chromium 视口模拟。部署提交、两域名线上结果及资源哈希见 [路线图](ROADMAP.md)。

Production 归档：源码提交 `d07bd1c85ab0718bc93dec777647c7ac8d89dfc4` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `117b6464-6716-4848-92f4-41fc305dc3b3`。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [117b6464.mathphysics-3d.pages.dev](https://117b6464.mathphysics-3d.pages.dev)。两个域名专题 Chromium 各 **3/3**，14 项关键资源全部 HTTP 200 且与本地构建逐字节一致。

## 真空正弦平面电磁波传播（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-vacuum-plane-wave` | 真空正弦平面电磁波传播 | 高中物理 | `draft` |

限均匀真空中的单色线偏振理想平面行波：`Eᵧ=E₀sin(kx−sωt)`、`B_z=sEᵧ/c`，`s=±1`；反向传播时固定坐标分量反相。默认 100 MHz、120 V/m，λ≈2.997925 m、B₀≈0.400 μT、周期 10 ns。数学精确节点瞬时能流为零；距最近 `nπ` 不超过 `1e−12 rad` 的相位只作近似节点显示，瞬时能流按零展示且字段数值不钳位。来源为 [OpenStax §16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves) 和 [§16.3](https://openstax.org/books/university-physics-volume-2/pages/16-3-energy-carried-by-electromagnetic-waves)。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **335 文件、1994/1994**；专题 Chromium **3/3**，全站根路径 Production 预览 Chromium **786/786**（4 workers、无重试）；严格 TypeScript、索引 **174/174**、索引检查与根路径构建通过。

Production 归档：源码提交 `3125946bd47bdc09d0f8df05aac7e52d2f3aa5df` 已推送公开 `main`；Cloudflare Pages Production/main 部署 `44ad1a00-8cab-4278-ac54-d2c72728ee82`。正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [44ad1a00.mathphysics-3d.pages.dev](https://44ad1a00.mathphysics-3d.pages.dev)。两域名专题 Chromium 各 **3/3**；首页、入口 JS、CSS、动画 JS 共 **8/8** HTTP 200 且逐字节匹配本地构建，哈希详见 `ROADMAP.md`。

## 布儒斯特角与反射偏振（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-brewster-angle` | 布儒斯特角与反射光的偏振 | 高中物理 | `draft` |

新增高中物理专题 `senior-brewster-angle`。限定平面界面、非偏振入射、`n₁=1.00`、`n₂=1.10–2.00`（步长 0.01，默认 1.52）及入射角 `0–80°`（步长 0.001°，默认 56.659°）。由 `tanθB=n₂/n₁` 得布儒斯特角；反射角 `θᵣ=θᵢ`，折射角由 Snell 定律 `n₁sinθᵢ=n₂sinθₜ` 求得。精确 Brewster 条件下 `θB+θₜ=90°`；非偏振入射时反射光完全线偏振，折射光通常部分偏振。依据 [OpenStax University Physics Volume 3 §1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization)。

默认冠玻璃 `n₂=1.52` 的理论 `θB=56.659292653523°`；滑块输入 `56.659°` 与理论值差 `−0.000292653523°`，实际 Snell 折射角 `33.340580678175°`。仅当角差落在输入步长半值 `±0.0005°` 内时标为“角度分辨率内接近”；这只是显示分辨率阈值，不是物理容差，界面同时显示实际角差，不将近似角度说成精确条件。`n₂=1.333` 是模型理论算例，不符合网页 `0.01` 步长，不能由滑块精确选取；网页可选 `n₂=1.33`，理论 `θB≈53.061237267710°`，输入 `53.061°` 时折射角约 `36.938628599125°`。模型不计算 Fresnel 振幅系数、反射率或偏振度，也不推断非 Brewster 条件下的偏振状态；全反射边界有保护。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **331 文件、1972/1972**；布儒斯特 Chromium 专项 **6/6**；根路径 Production 预览全站 Chromium **777/777**；严格 TypeScript、索引 **172/172**、索引检查及根路径 Production 构建通过。

Production 归档：源码提交 `db2d45161f38e08e75427730d0db3c3ba110c635` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production/main 部署 `cc85db05-ec91-408f-8644-0067113772f7`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [cc85db05.mathphysics-3d.pages.dev](https://cc85db05.mathphysics-3d.pages.dev)。静态文件 **251**（上传 **181**、复用 **70**）；归档 ZIP 为 251 个文件且与 `dist` 逐字节一致，SHA-256 `1a54b59668cc480c4723970cac0a648be5ca69d2959bed899283b9d530a39968`。两域名专题 Chromium 各 **6/6**；首页、入口 JS、CSS、动画 JS 共 **8/8** HTTP 200 并逐字节一致。资源 SHA-256：`index.html` `d7a9cb425152ebc7aa14d354b514bdac7921c2d9eb7e6a287f3591e89298918c`；`index-BWiOK0_G.js` `9f08cfc7964b9b41d35c700a79a33f732b23f950c6ff2702a22d3297249a759c`；`index-BAYlv0XA.css` `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`；`BrewsterAngleAnimation-BHEo7UNK.js` `a6baefde2c3752922d9f00c675f2649c6e4cf75a112cf3a5cd9ef538589d5fbc`。详见路线图。

## 衍射光栅：主极大、级次与角分散（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-diffraction-grating` | 衍射光栅：主极大、级次与角分散 | 高中物理 | `draft` |

限定法向入射的理想透射光栅，`g` 以条/mm 计、`d=10⁻³/g` m，主极大满足 `d sinθₘ=mλ`。传播条件为 `|m|λ≤d`；等号是 `±90°` 掠射，不与有限屏相交，大于时不传播；有限屏最高正整数级为 `ceil(d/λ)−1`。动画显示 `N` 条等振幅狭缝的归一化干涉因子 `[sin(Nα)/(N sinα)]²`，不含单缝衍射包络；增加 `N` 使峰变窄但不移动主极大。局部角分散 `dθ/dλ=m/(d cosθ)` 仅适用于远离掠射处，不能单独视作仪器分辨能力。默认 500 条/mm、550 nm、m=2 得 `d=2.000 μm`、`θ≈33.367°`、有限屏最高正级次 3。公式与适用条件参照 [OpenStax §4.4](https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings)、[UC Davis LibreTexts §3.3](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9B__Waves_Sound_Optics_Thermodynamics_and_Fluids/03%3A_Physical_Optics/3.03%3A_Diffraction_Gratings) 和 [RIT 光栅方程讲义](https://www.cis.rit.edu/class/simg401/DiffractionGratingEquation.pdf)。专题保持 `draft`，高中教材映射和人工学科审核待完成。

本地验收：完整 Vitest **333 文件、1986/1986**；光栅专项 Chromium **6/6**；根路径 Production 预览全站 Chromium **783/783**；严格 TypeScript、索引 **173/173**、索引检查和根路径生产构建通过。专题仍为 `draft`、`lastReviewed=null`；教材映射与人工学科审核待完成。

**Production 与线上验收**：源码提交 `71483e09acda59e4de05698c8120e08704726fe9` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production/main 部署 `f23b264a-5226-4e63-b44e-b13be82a3905` 完成。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://f23b264a.mathphysics-3d.pages.dev 的光栅专题 Chromium 各 **6/6**；两域名首页、入口、样式、动画共八次 GET 均 HTTP 200 且与本地构建逐字节一致。资源哈希详见 `ROADMAP.md`。

## 单缝菲涅耳近场/过渡衍射（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-fresnel-single-slit-diffraction` | 单缝菲涅耳近场/过渡衍射 | 高中物理 | `draft` |

单色均匀平面波、无限长缝的傍轴标量 Fresnel 模型：`U(x,D)∝∫[-a/2,a/2] exp[iπ(x−ξ)²/(λD)]dξ`，相对强度定义为 `Iₙ(x)=|U(x,D)|²/|U(0,D)|²`，不把轴上值误称为全局最大。`NF=a²/(λD)` 使用全缝宽定义；默认 `λ=550 nm、a=0.20 mm、D=0.10 m`，`NF≈0.727`。`NF≪1` 时说明远场 sinc² 极限，但本条仍是傍轴近似，不是任意近距离的精确解；教材映射和人工学科审核待完成。

**本地验证**：严格 TypeScript、结构化索引 **170/170**、根路径 Production 构建通过；完整 Vitest **327 文件、1953/1953**，本专题 Chromium **7/7**、根路径 Production 预览全站 Chromium **765/765**。修复图示光轴不对齐、易误解图例和重叠采样条带后，全量回归通过。

**Production 与线上验收**：源码提交 `fea5d57b4e193caa0d5b8eb2a97875f347253dd0` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production / `main` 部署 `7476c6e8-62f8-4f57-ae6b-b82b84518b17` 成功，上传 **249** 个文件；正式域名 https://mathphysics-3d.pages.dev 与部署地址 https://7476c6e8.mathphysics-3d.pages.dev 的本专题 Chromium 各 **7/7**。两域名首页、入口 JS、样式和专题动画共八次 GET 均 HTTP 200 且与本地构建逐字节一致。曾有错误子路径部署和不完整网页 ZIP 上传尝试，均未作为通过或发布；最终使用 Wrangler 完成完整部署。资源哈希及过程细节见 `ROADMAP.md`。

## 理想线偏振通过检偏器的马吕斯定律（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-malus-law` | 理想线偏振通过检偏器的马吕斯定律 | 高中物理 | `draft` |

仅研究已线偏振的入射光通过理想线性检偏器：相对夹角 `0°≤θ≤90°`，振幅投影 `E=E₀cosθ`，透射强度 `I=I₀cos²θ`。默认 `I₀=100、θ=45°`，振幅比约 `0.707`、透射率 `50%`、透射强度 `50`；平行时透射率为 100%，正交时为 0。未偏振光经过第一片偏振片后的平均减半不属于本模型；不包含有限消光比、反射、吸收、散射、双折射或相位延迟。依据 [HyperPhysics：Crossed Polarizers](https://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/polcross.html) 与 [OpenStax §1.7 Polarization](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization)。专题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

讲解进度只切换“入射方向—电场投影—强度平方”三步，不代表光传播时间；当 `θ=90°` 时图示不保留残余出射光。窄屏横向查看与键盘操作由桌面 Chromium 视口模拟验证，真实设备触控和读屏审核待完成。

本地验收：运行时专题 **171**、高中物理 **42**、结构化索引 **171/171**；完整 Vitest **329 文件、1962/1962**，严格 TypeScript 和根路径 Production 构建通过；Malus 专项 Chromium **6/6**，全站根路径 Production 预览 Chromium **771/771**（分别 1 与 4 workers、无重试、退出码 0）。来源链接修正后的主题数据与索引定向测试 **27/27** 通过；线上部署证据见下方发布记录及 `ROADMAP.md`。

**Production 与线上验收**：部署 `b56dd690-ae3d-41ba-bfc5-adf78c35881c` 已完成；正式域名和部署别名上的 Malus 专项 Chromium 各 **6/6**（单 worker、无重试），首页、入口 JS、CSS 与专题动画均 HTTP 200 且与本地构建逐字节一致。公开源码提交及完整资源哈希见 `ROADMAP.md`。

## 单缝夫琅禾费衍射：强度、暗纹与中央亮纹（2026-12-20）

| ID | 主题 | 学段 | 状态 |

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-single-slit-diffraction` | 单缝夫琅禾费衍射：强度、暗纹与中央亮纹 | 高中物理 | `draft` |

单色相干均匀照明的理想单缝远场模型：`β=πa sinθ/λ`、`I/I₀=(sinβ/β)²`，中央点按极限取 1；暗纹满足 `a sinθ=mλ`，小角中央宽度约 `2λD/a`。默认 `λ=550 nm、a=20 μm、D=1 m` 时中央宽度约 55 mm。依据 [OpenStax §4.1](https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction) 和 [§4.2](https://openstax.org/books/university-physics-volume-3/pages/4-2-intensity-in-single-slit-diffraction)；教材映射和人工学科审核待完成。

**本地验证**：运行时专题 **169** 条、高中物理 **40** 条、结构化索引 **169/169**；完整 Vitest **325 文件、1938/1938**，严格 TypeScript、索引检查和根路径生产构建通过；单缝组件 **11/11**、专题 Chromium **7/7**、生产预览全站 Chromium **758/758** 通过。曾有高负载下单测一次 5 秒超时，单独运行并调整单项超时后完整重跑通过。窄屏为桌面视口模拟。

**Production 与线上验收**：源码提交 `8439e8a58ad66f0250b6de9e8d81c9ec8b82a87e` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production / main 部署 `67e1b6b5-dd3d-4194-a499-8bb5af129a06` 状态 `success`、上传 **248** 个文件。正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://67e1b6b5.mathphysics-3d.pages.dev 的专题 Chromium 各 **7/7**（单 worker、无重试、退出码 0）。两域名首页、入口、样式和动画共八次 GET 均 HTTP 200、与本地构建逐字节一致；ZIP 与 `dist` 逐文件一致。直接上传元数据不证明源码提交，详细哈希见 `ROADMAP.md`。

## 杨氏双缝干涉：路差、亮暗纹与小角条纹（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-young-double-slit-interference` | 杨氏双缝干涉：路差、亮暗纹与小角条纹 | 高中物理 | `draft` |

理想单色、相干、等振幅窄缝，初始相位差为零；计算有限源点精确路差 `r₂−r₁`，并与远屏近似 `d sinθ` 比较。以 `I/Imax=cos²(πΔl/λ)` 表示归一化强度，小角时 `y_m≈mλD/d`、`β≈λD/d`。默认 `λ=550 nm、d=0.50 mm、D=1 m`，条纹间距约 `1.10 mm`；排除有限缝宽衍射包络和非相干光。依据 [OpenStax §3.1](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference) 与 [§3.2](https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference)。教材映射与人工学科审核待完成。

**本地验证**：主题 **168** 条、高中物理 **39** 条、结构化索引 **168/168**；完整 Vitest **324 文件、1927/1927**，严格 TypeScript、索引检查和根路径生产构建通过；专题 Chromium **5/5**、全站 Chromium **751/751**（无重试、退出码 0）。动画块 **6.00 kB**（gzip **2.44 kB**）；窄屏是桌面视口模拟，主题仍为 `draft`。

**Production 与线上验收**：源码提交 `7e38096e11d7a22ff2768184ba918be1fbd02f1e` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production 部署 `1d0b143e-a7b3-43bc-8091-be169bf69198` 状态 `success`，上传 **247** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://1d0b143e.mathphysics-3d.pages.dev 的专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）；两域名首页、入口、样式和动画共八次 GET 均 HTTP 200、与本地构建逐字节一致。上传 ZIP 与 `dist` 逐文件一致；直接上传元数据不证明源码提交，ZIP 和资源哈希详见 `ROADMAP.md`。

## 康普顿散射：光子波长位移与电子反冲（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-compton-scattering` | 康普顿散射：光子波长位移与电子反冲 | 高中物理 | `draft` |

限定初始静止、近似自由或弱束缚电子与单个光子散射，`0°≤θ≤180°`。电子康普顿波长 `λC=h/(mₑc)=2.42631023538 pm`，波长位移 `Δλ=λ′−λ=λC(1−cosθ)`；光子能量 `Eγ=hc/λ`，电子反冲动能 `Kₑ=Eγ−Eγ′`，动量由 `p⃗ₑ=p⃗γ−p⃗γ′` 求得。默认 `λ=71 pm、θ=90°`，`Δλ≈2.426310 pm、λ′≈73.426310 pm、Kₑ≈577.036 eV、φₑ≈−44.03754°`。前向散射无位移和反冲，背散射位移最大 `2λC≈4.85262047 pm`。公式与自由电子/初始静止条件参照 [OpenStax University Physics Volume 3 §6.3](https://openstax.org/books/university-physics-volume-3/pages/6-3-the-compton-effect)；常数参照 [NIST CODATA 2022](https://physics.nist.gov/cgi-bin/cuu/Value?ecomwl)。不覆盖显著束缚效应、显著初始电子动量、原子整体反冲或多体效应。保留 `draft` 状态；高中课程映射和人工学科审核待完成。

**本地验证**：运行时主题 **167** 条、高中物理 **38** 条，结构化索引 **167/167**；完整 Vitest **323 文件、1915/1915**，严格 TypeScript、索引检查与根路径 Production 构建通过。修正后的康普顿 Chromium 专项 **5/5**、全站 Chromium **746/746**（4 workers、无重试、退出码 0）。新增动画块 **8.38 kB**（gzip **2.97 kB**）。构建保留既有 Zod 注释提示及 **891.51 kB** 3D 分块警告。

**Production 与线上验收**：源码提交 `81f93a91431205e7888955c92af13ad183dc31b1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production 部署 `6885f6ef-763d-4e08-b928-0eea42a7ccbb` 状态 `success`，上传 **246** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://6885f6ef.mathphysics-3d.pages.dev 的专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）；两域名首页、入口、样式和动画共八次 GET 均 HTTP 200、与本地构建逐字节一致。上传 ZIP 与 `dist` 逐文件一致；直接上传元数据不证明源码提交，ZIP 和资源哈希详见 `ROADMAP.md`。

## 静止介质中的一维声波多普勒效应（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-doppler-effect` | 静止介质中的一维声波多普勒效应 | 高中物理 | `draft` |

只研究静止、均匀介质中的一维经典声波，声源位于观察者后方，波沿 `+x` 传播。令 `v>0` 为介质中的声速，`vₛ`、`vₒ` 分别为沿 `+x` 的带符号声源与观察者速度，限制 `|vₛ|<v`、`|vₒ|<v`；声源周期内的前方波长 `λ₊=(v−vₛ)/fₛ`，波峰相对观察者的遇波速度为 `v−vₒ`，因此 `fₒ=(v−vₒ)/λ₊=fₛ(v−vₒ)/(v−vₛ)`、`Δf=fₒ−fₛ`。`vₛ>0` 表示声源向前方观察者靠近，`vₒ<0` 表示观察者迎向波峰。源速改变波峰间距，观察者速度改变遇波率；普通音调公式不覆盖运动介质、反射、非一维传播或声源达到/超过声速时的冲击波与音爆。默认 `v=343 m/s、fₛ=440 Hz、vₛ=+30 m/s、vₒ=−10 m/s`，得 `λ₊≈0.711364 m、fₒ≈496.230 Hz、Δf≈56.230 Hz`。来源：[OpenStax University Physics Volume 1 §17.7](https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect)、[§17.8](https://openstax.org/books/university-physics-volume-1/pages/17-8-shock-waves) 与 [UC Davis Physics LibreTexts §8.4](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_7C_-_General_Physics/8%3A_Waves/8.4%3A_Doppler_Effect)。专题保持 `draft`、`lastReviewed=null`，中国教材映射和人工学科审核待完成。

**本地验证**：运行时专题 **166** 条、高中物理 **37** 条，结构化索引 **166/166**；定向模型、组件和专题测试 **47/47**，完整 Vitest **321 文件、1905/1905**，多普勒 Chromium 专项 **4/4**，根路径 Production 预览全站 Chromium **741/741**。严格 TypeScript、索引检查及根路径 Production 构建通过；动画块 **7.04 kB**（gzip **2.48 kB**）。保留既有 Zod 注释及 **891.51 kB** 3D 分块警告。窄屏讲解文字需横向滚动，自动化为桌面视口模拟。

**Production 发布与线上核验**：源码提交 `9215540270550ec6d72a490aa2fef332104b3121` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production 部署 `816b7c43-237d-4d64-a475-ac88accd524a` 状态 `success`，上传 **245** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://816b7c43.mathphysics-3d.pages.dev 的专题 Chromium 各 **4/4 通过**；两域名的首页、入口、样式和动画共八次 GET 均 HTTP 200、与本地构建逐字节一致。上传 ZIP 与 `dist` 逐文件一致；上传元数据不证明源码提交，资源哈希详见 `ROADMAP.md`。

## 临界与过阻尼串联 RLC 电路的自由响应（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-critical-overdamped-series-rlc-response` | 临界与过阻尼串联 RLC 电路的自由响应 | 高中物理 | `draft` |

研究无外源理想串联 RLC 回路，`Lq″+Rq′+q/C=0`，初始条件 `q(0)=Q₀>0、i(0)=dq/dt=0`。由方程特征根与初值推导临界 `ζ=1` 的重根解，以及过阻尼 `ζ>1`、`α=√(γ²−ω₀²)` 的双实根解；`γ=R/(2L)`、`ω₀=1/√(LC)`。用 `R=2ζ√(L/C)` 联动临界电阻；展示 `U_C=q²/(2C)`、`U_L=Li²/2`、`d(U_C+U_L)/dt=−Ri²` 和累计电阻耗散 `E_R=U₀−U_C−U_L`。默认 `L=10 mH、C=100 μF、Q₀=5 mC、ζ=2`，`ω₀=1000 rad/s、R=40 Ω、α≈1732.051 s⁻¹、τslow≈0.00373205 s`；一个 `τslow` 时 `q≈1.981675 mC、i≈−0.530987 A`。进度映射 `0–5τslow`，有限终点保留正的电荷与储能尾项；不包含外源驱动或非理想参数。公式基础及阻尼分类依据：[OpenStax University Physics Volume 2 §14.6 RLC Series Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)；教材展示的欠阻尼解以外，临界和过阻尼闭式表达由该方程和指定初值推导。主题保持 `draft`、`lastReviewed=null`，人工学科审核和中国教材章节映射待完成。

**本地验收**：运行时专题 **164** 条、高中物理 **35** 条，结构化索引 **164/164**；严格 TypeScript、索引检查及 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **317 文件、1861/1861 通过**；新专题 Chromium **6/6**，根路径 Production 预览全站 Chromium **731/731**。新动画块 **11.85 kB**（gzip **3.46 kB**）。构建仍有既有 Zod 注释位置提示及 **891.51 kB** 3D 大分块警告；窄屏仅为桌面 Chromium 视口模拟。

**Production 与线上验收**：代码提交 `a233b1b5e92ced5ef33563bf93ad76c6b160eeec` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production 部署 `f66dc921-7045-42ba-89a6-9aa607c80d48` 状态 `success`，上传 **243** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://f66dc921.mathphysics-3d.pages.dev 的本专题 Chromium 各 **6/6 通过**（单 worker、无重试、退出码 0）；两域名首页、入口、样式和专题动画共八个资源请求均 HTTP 200，且与构建的哈希和字节数一致。上传 ZIP 中 243 个文件与本地 `dist` 逐文件一致，ZIP SHA-256 `dc547f9aea9505b81dc577f6d030d453616019ade610f841987bf801078bc772`。直接上传元数据不证明源码提交，详细资源哈希见 `ROADMAP.md`；Turnstile 安全验证按顺序留到最后。

## 理想 RC 电容放电（2026-12-20）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-rc-discharging` | 理想 RC 电路的电容放电 | 高中物理 | `draft` |

电源断开后，预充电电容由理想固定电阻构成闭合单回路放电：`τ=RC`、`q=Q₀e^(−t/τ)`、`V_C=V₀e^(−t/τ)`。放电电流定义为沿正极板经电阻流向负极板的正方向，故 `I_d=−dq/dt=(V₀/R)e^(−t/τ)>0`，并有 `V_R=I_dR=V_C`。储能 `U_C=U₀e^(−2t/τ)`，电阻功率 `P_R=I_d²R=V_CI_d`，满足 `dU_C/dt=−P_R`；累计焦耳耗散 `E_R=U₀−U_C`。动画进度映射 `0–5τ`，5τ 仍余约 0.674% 电荷和 0.00454% 储能，不能称作完全放电。默认 `R=1000 Ω、C=1 mF、V₀=10 V`，`τ=1 s、Q₀=10 mC、U₀=50 mJ`。依据 [OpenStax §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 与 [UC Davis Physics LibreTexts §3.5 RC Circuits](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。专题保持 `draft`、`lastReviewed=null`；中国教材映射与人工学科审核待完成。

**本地验收**：运行时专题 **165** 条、高中物理 **36** 条，结构化索引 **165/165**；严格 TypeScript、索引检查及 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **319 文件、1886/1886 通过**；RC 放电专题 Chromium **5/5**，根路径 Production 预览全站 Chromium **737/737**（3 workers、无重试）。新动画块 **9.34 kB**（gzip **3.24 kB**）。构建仍有既有 Zod 注释位置提示及 **891.51 kB** 3D 大分块警告；窄屏为桌面 Chromium 视口模拟，不等同真机或真实读屏验收。主题仍为 `draft`、`lastReviewed=null`，人工学科审核与中国教材章节映射待完成。

**Production 与线上验收**：源码提交 `e94d6c8bff0936db03506771b76ba09eb970a166` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production 部署 `fc4a2e34-c412-44cb-a5be-7e9449ba8f20` 状态 `success`，上传 **244** 个文件。正式域名 https://mathphysics-3d.pages.dev 和部署地址 https://fc4a2e34.mathphysics-3d.pages.dev 的专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）；两域名的首页、入口 JS、样式和动画共八次 GET 均 HTTP 200、与本地构建逐字节一致。上传 ZIP 与本地 `dist` 逐文件一致，直接上传元数据不证明源码提交；ZIP 及资源哈希详见 `ROADMAP.md`。

## 本地验收通过：理想 LC 电路的电磁振荡（2026-12-19；Production 暂缓至代码批次完成）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-lc-oscillation` | 理想 LC 电路的电磁振荡 | 高中物理 | `draft` |

仅研究无电阻、无外源的闭合理想串联 LC 电路，从初始带电且电流为零出发：`L d²q/dt²+q/C=0`、`ω₀=1/√(LC)`、`T=2π/ω₀`、`q(t)=q₀cos(ω₀t)`、`i(t)=dq/dt=−ω₀q₀sin(ω₀t)`；按流入所选正极板定义电流，因此 `V_C+V_L=0`。电容电场能与电感磁场能满足 `U_C=q²/(2C)`、`U_L=Li²/2`、`U_C+U_L=U₀=q₀²/(2C)`。默认 `L=2 H、C=0.005 F、q₀=0.02 C`，得 `ω₀=10 rad/s、T≈0.628319 s、i(T/4)=−0.2 A、U₀=0.04 J`。进度映射 `t=pT`；不包含电阻、阻尼、外源驱动、寄生参数和能量损耗。

公式来源：[OpenStax University Physics Volume 2 §14.5](https://openstax.org/books/university-physics-volume-2/pages/14-5-oscillations-in-an-lc-circuit) 与 [OpenStax College Physics 2e §23.12](https://openstax.org/books/college-physics-2e/pages/23-12-rlc-series-ac-circuits)。运行时专题 **161** 条、高中物理 **32** 条，结构化索引 **161/161**；主题保持 `draft`、`lastReviewed=null`。完整 Vitest **311 文件、1796/1796 通过**，根路径 Production 预览完整 Chromium **715/715 通过**；LC 专项 **4/4**。真实手机触控、真实读屏验收、中国教材映射和人工学科审核尚未完成。

## 已发布 Production 草稿批次：受迫串联 RLC 正弦稳态与共振（2026-12-19）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-series-rlc-resonance` | 受迫串联 RLC 正弦稳态与共振 | 高中物理 | `draft` |

限定理想串联 RLC 在外部正弦源下已达到稳态，展示 `X_L=ωL`、`X_C=1/(ωC)`、`Z=√(R²+(X_L−X_C)²)`、`I_rms=V_rms/Z`、`φ=atan2(X_L−X_C,R)`、`cosφ=R/Z`、`P̄=I_rms²R`；共振时 `ω₀=1/√(LC)`、`f₀=1/(2π√(LC))`、`Z=R`、`I_rms=V_rms/R`。默认 `L=10 mH、C=100 μF、R=10 Ω、V_rms=12 V、f/f₀=1`，得 `f₀≈159.155 Hz、X_L=X_C=10 Ω、I_rms=1.2 A、P̄=14.4 W`。低于共振时 `X_C>X_L`、呈容性，电流超前源电压；高于共振时 `X_L>X_C`、呈感性，源电压超前电流。相位动画以 `θ=2πp` 展示一个稳态周期，不模拟接通暂态、自由衰减、非正弦输入、非理想元件或寄生效应。依据：[OpenStax College Physics 2e §23.12](https://openstax.org/books/college-physics-2e/pages/23-12-rlc-series-ac-circuits)；自由响应边界参照：[OpenStax University Physics Volume 2 §14.6](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

**本地验收**：运行时专题 **163** 条、高中物理 **34** 条，结构化索引 **163/163**；严格 TypeScript、索引检查和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **315 文件、1839/1839 通过**；专题 Chromium **5/5**，根路径 Production 预览全站 Chromium **725/725**。新动画块 **14.34 kB**（gzip **4.69 kB**）。构建仍有既有 Zod 注释提示及 **891.51 kB** 长方体 3D 分块警告；窄屏测试为桌面 Chromium 视口模拟，不等同真实手机或读屏验收。

**Production 与线上验收**：代码提交 `128937e71182a76736f4a11fcea7dc7dc53fd832` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages Production 部署 `fe5ecea2-eb41-4c58-9e38-69921554ddb3` 状态 `success`，上传 242 个文件。正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://fe5ecea2.mathphysics-3d.pages.dev 的专题 Chromium 测试各 **5/5 通过**；两域名的首页、入口及 RLC 动画共六个资源请求均为 HTTP 200，且与构建逐字节一致。上传包与本地 `dist` 逐文件一致，ZIP SHA-256 `fb1e05f84154254be1328ab92cb4acc61a2aa974f2cb3de179031552ffd7a1af`。直接上传元数据不证明源码提交；Turnstile 安全验证按要求留到最后。

## 本地验收通过：欠阻尼串联 RLC 电路的自由振荡（2026-12-19；Production 暂缓至代码批次完成）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-underdamped-series-rlc-oscillation` | 欠阻尼串联 RLC 电路的自由振荡 | 高中物理 | `draft` |

限定无外源理想串联 RLC 回路，`Lq''+Rq'+q/C=0`，`γ=R/(2L)`、`ωd=√(1/(LC)−γ²)` 且 `ζ<1`。初始 `q(0)=Q₀>0、i(0)=dq/dt=0`；动画显示满足这两个初值的指数衰减电荷解、电流、阻尼相位、瞬时电容/电感储能和累计电阻耗散 `E_R=U₀−U_C−U_L`。默认 `L=10 mH、C=100 μF、R=2 Ω、Q₀=5 mC`，`γ=100 s⁻¹、ωd≈994.987 rad/s、Td≈0.00631484 s、U₀=0.125 J`。滑块范围 `L=10–100 mH、C=10–100 μF、R=0.1–5 Ω、Q₀=1–10 mC` 的所有组合均保持欠阻尼，最坏阻尼比为 `0.25`。进度映射 `0–5Td`；有限五周期后仍有正储能尾项。排除临界/过阻尼、外源驱动、非理想器件和寄生损耗。依据 [OpenStax University Physics Volume 2 §14.6 RLC Series Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)。主题保持 `draft`、`lastReviewed=null`；教材映射和人工学科审核尚未完成。

**本地验收**：运行时专题 **162** 条、高中物理 **33** 条，结构化索引 **162/162**；严格 TypeScript、索引检查和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **313 文件、1817/1817 通过**；RLC 专项 Chromium **5/5**，根路径 Production 预览完整 Chromium **720/720**。专属动画块 **11.24 kB**（gzip **3.28 kB**）。构建保留既有 Zod 注释位置提示及 **891.51 kB** 长方体 3D 分块警告。窄屏为桌面 Chromium 视口模拟，不等同真机/读屏验收。本批只做本地代码与测试，未执行 Turnstile、Cloudflare Pages Production 发布或线上核验。

## 本地验收通过：理想串联 RL 电路的断电暂态（2026-12-19；Production 暂缓至代码批次完成）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-rl-discharging` | 理想串联 RL 电路的断电暂态 | 高中物理 | `draft` |

限定电源在 `t=0` 切出后电阻与电感仍组成闭合续流回路，初始电流 `I(0+)=I₀>0` 且沿原方向取正；`L dI/dt+RI=0`、`τ=L/R`、`I(t)=I₀e^(−t/τ)`。被动参考下 `V_L=L dI/dt=−RI`，感应电动势 `ε_ind=−L dI/dt=+RI`；磁能 `U_L=½LI²` 以 `P_R=RI²` 耗散，`U_L+Q_R=U₀`。默认 `R=4 Ω、L=2 H、I₀=3 A`，`τ=0.5 s、U₀=9 J`；`1τ` 后 `I≈1.10364 A、U_L≈1.21802 J、Q_R≈7.78198 J`。动画进度映射 `t=5τp`，有限 `5τ` 时保留非零指数尾项；不模拟断路、开关电弧、交流、寄生参数、线圈电阻或非理想磁芯效应。

公式依据：[OpenStax University Physics Volume 2 §14.4 RL Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits) 与 [OpenStax College Physics 2e §23.10 RL Circuits](https://openstax.org/books/college-physics-2e/pages/23-10-rl-circuits)。

## 新增专题：理想串联 RL 电路通电暂态

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-rl-energizing` | 理想串联 RL 电路的通电暂态 | 高中物理 | `draft` |

仅研究恒定正直流源在 `t=0` 接入、`I(0)=0` 的理想串联 RL 回路：`ε−L dI/dt−IR=0`、`τ=L/R`、`I(t)=(ε/R)(1−e^(−t/τ))`、`V_R=RI`、`V_L=L dI/dt=εe^(−t/τ)`、`ε_L=−L dI/dt`、`U_L=½LI²`，并满足 `εI=I²R+dU_L/dt`。默认 `R=4 Ω、L=2 H、ε=12 V`，时间常数 `0.5 s`、稳态电流 `3 A`；`t=τ` 时 `I≈1.896 A、V_R≈7.585 V、V_L≈4.415 V、U_L≈3.596 J`。进度 `p∈[0,1]` 映射 `t=5τp`；5τ 时电流约为稳态的 99.326%、储能约为终值的 98.661%，均非精确终值。排除断电衰减、交流、其他电路拓扑、线圈电阻、磁芯损耗/饱和及寄生参数。

依据 [OpenStax University Physics Volume 2 §14.4 RL Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits) 与 [OpenStax College Physics 2e §23.10 RL Circuits](https://openstax.org/books/college-physics-2e/pages/23-10-rl-circuits)。

**本地验收**：运行时主题 **160** 条、高中物理 **31** 条，结构化索引 **160/160**；严格 TypeScript、索引检查和 `VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过。完整 Vitest **309 个文件、1776/1776 通过**；断电专题 Chromium **4/4**，根路径 Production 预览全站 Chromium **711/711**。曾有一轮全站回归因 Preview 子进程未继承根路径变量而进入仓库子路径；统一测试运行器与 Preview 的 `VITE_BASE_PATH=/` 后，本轮全站回归全部通过。新动画块 **10.99 kB**（gzip **3.51 kB**）；构建仍有既有 Zod 注释位置提示和 3D 大分块警告。窄屏为桌面 Chromium 视口模拟，不等同真机触控或读屏验收。主题继续保持 `draft`、`lastReviewed=null`，课程映射和人工学科审核待完成；Turnstile、Cloudflare Pages Production 发布与线上核验留待所有代码批次完成后处理。

## 本地验收通过：理想变压器的匝数比、电压与电流（2026-12-19；Production 暂缓至代码批次完成）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ideal-transformer` | 理想变压器：匝数比、电压与电流 | 高中物理 | `draft` |

新增高中物理专题 `senior-ideal-transformer` 与专属懒加载 SVG `senior-ideal-transformer-2d`。仅限共享变化磁通的理想单相稳态正弦交流变压器和纯电阻负载：`v_P=−N_P dΦ/dt`、`v_S=−N_S dΦ/dt`、`V_S,rms/V_P,rms=N_S/N_P`、`I_S,rms/I_P,rms=N_P/N_S`（电流为正的 RMS 大小比），理想无损时输入与负载平均有功功率相等。默认 `N_P=200、N_S=25、V_P=120 V RMS、R_L=12 Ω`，得 `V_S=15 V RMS、I_S=1.25 A RMS、I_P=0.15625 A RMS`，两侧平均有功功率均为 `18.75 W`。瞬时量按正弦相位显示；进度映射一周相位，不代表时间、频率或周期；磁通仅示方向且示意匝数不按参数比例。忽略励磁、漏磁、电阻损耗、磁滞、涡流、饱和及其他非理想效应；示例电压不表示现实器件的安全等级或可实现性。

依据 [OpenStax University Physics Volume 2 §15.6](https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers) 与 [OpenStax College Physics 2e §23.7](https://openstax.org/books/college-physics-2e/pages/23-7-transformers)。运行时主题 **158** 条、高中物理 **29** 条，结构化主题索引 **158/158**；严格 TypeScript、索引检查与 `VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过。完整 Vitest **305 文件、1738/1738 通过**；变压器 Chromium 专项 **4/4**，根路径 Production 预览全站 Chromium **703/703**。首次全量回归因覆盖文档漏列本专题及测试环境未使用根路径Production预览而失败，补齐索引记录、统一根路径后重跑通过。新动画块 **10.67 kB**（gzip **3.74 kB**）；构建仍提示既有 Zod 注释位置及长方体 3D 块 **891.51 kB**。自动化窄屏为桌面 Chromium 视口模拟，不等同真机触控或读屏验收；主题保持 `draft`、`lastReviewed=null`，人工学科审核和教材映射待完成。Turnstile、Cloudflare Pages Production 发布及线上核验留待所有代码批次完成后处理。

## 本地验收通过：理想旋转线圈交流发电机（2026-12-19；Production 暂缓至代码批次完成）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-ac-generator` | 旋转线圈交流发电机：磁通与感应电动势 | 高中物理 | `draft` |

新增专题 `senior-ac-generator` 与专属懒加载 SVG `senior-ac-generator-2d`。仅限恒定均匀静磁场中的刚性 N 匝平面线圈以恒角速度旋转，面积法向初始与 B 同向；每匝磁通 `Φ=BA cosθ`、`θ=ωt`、磁通链 `NΦ`，按右手定则约定绕组正向 C⁺ 与法向配对，沿线圈 A→B、负载 B→A。法拉第定律得 `ε_C+=−N dΦ/dt=NBAω sinθ`、峰值 `ε₀=NBAω`、`f=ω/(2π)`、`T=2π/ω`，纯电阻负载 `I=ε_C+/R`。进度 p 对 ω>0 映射一整周；ω=0 时保持初始磁通 BA，ε=I=0，无周期且时间不由进度定义。使用理想滑环与固定纯电阻，不含换向器整流、线圈电阻、自感、负载电感、接触压降、反作用、摩擦、磁滞、涡流或温升。默认 N=20、B=0.5 T、A=0.02 m²、ω=10 rad/s、R=5 Ω，峰值电动势 2 V、峰值电流 0.4 A、频率约 1.59155 Hz、周期约 0.62832 s；四分之一周期时 Φ=0、ε=+2 V、I=+0.4 A。来源：[OpenStax University Physics Volume 2 §13.6](https://openstax.org/books/university-physics-volume-2/pages/13-6-electric-generators-and-back-emf) 与 [OpenStax College Physics 2e §23.5](https://openstax.org/books/college-physics-2e/pages/23-5-electric-generators)。滑环交流与分裂环脉动直流的差别已核对；主题保持 `draft`、`lastReviewed=null`，人工学科审核和教材映射未完成。

## 本地验收通过：滑动导体棒的动生电动势（2026-12-19；Production 暂缓至代码批次完成）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-motional-emf` | 滑动导体棒的动生电动势与楞次定律 | 高中物理 | `draft` |

新增专题 `senior-motional-emf` 与专属懒加载 SVG `senior-motional-emf-2d`。模型限定垂直匀强静磁场、两根导轨与一根向右恒速滑动的棒构成闭合回路，回路总电阻固定为 R。取出屏为正磁通法向、从屏幕正面观察逆时针为正环向：`Φ=B_zℓx`、`ε_CCW=−dΦ/dt=−B_zℓv`、`I=ε/R`；磁力向左阻碍运动，恒速时向右外力功率与电阻焦耳热相等：`F_extv=I²R`。进度映射 0–1 s 模型时间，初始棒位 `x₀=0.5 m`；参数范围为 B=0–1.5 T、方向 ±1、ℓ=0.2–0.8 m、v=0–3 m/s、R=1–10 Ω。默认 B=0.5 T 入屏、ℓ=0.4 m、v=2 m/s、R=4 Ω；在 t=0.5 s 时 x=1.5 m、Φ=−0.30 Wb、ε=+0.40 V、I=+0.10 A、磁力向左 0.020 N、输入功和电阻热各 0.040 W。忽略自感/互感、摩擦、加速度、非均匀或随时间变化的磁场、导轨和触点电阻分布变化；箭头和几何图形不按比例。

公式与方向依据：[OpenStax University Physics Volume 2 §13.3 Motional Emf](https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf)、[OpenStax College Physics 2e §23.3 Motional Emf](https://openstax.org/books/college-physics-2e/pages/23-3-motional-emf)。课程标准来源只用于版本和范围背景，不代表教材章节映射；主题仍为 `draft`、`lastReviewed=null`，教师/学科审核待完成。

**本地验收**：运行时主题 **157** 条、高中物理 **28** 条，结构化索引 **157/157**；严格 TypeScript、索引检查、`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；完整 Vitest **304 个文件、1726 项通过**；新主题 Chromium 专项 **5/5**，根路径 Production 预览全站 **699/699**。最初专项发现四分之三周期的理论零磁通出现 `−0.000000`，已钳为精确 0 并以严格断言复测通过。新动画懒加载块为 **8.73 kB**（gzip **3.54 kB**）；构建仍提示既有 Zod 注释和长方体 3D 块 **891.51 kB**。窄屏为桌面 Chromium 视口模拟，不等同真机触控或读屏验收。按任务顺序，Turnstile 与 Cloudflare Pages Production 发布及线上核验留待全部代码批次完成后处理。

## 本地验证完成、Production 待部署：理想 RC 电路的电容充电（2026-12-13）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-rc-charging` | 理想 RC 电路的电容充电 | 高中物理 | `draft` |

新增高中物理专题 `senior-rc-charging` 与动画 `senior-rc-charging-2d`。严格限于理想单电源、固定正电阻 R、固定正电容 C，从 `Vc(0)=q(0)=0` 开始的串联充电：`τ=RC`、`q=Cε(1−e^(−t/τ))`、`Vc=ε(1−e^(−t/τ))`、`I=(ε/R)e^(−t/τ)`、`Vr=εe^(−t/τ)`，满足 `Vc+Vr=ε`。进度 `p∈[0,1]` 映射 `t=5τp`，显示物理时间及 τ；5τ 仅达约 99.326%，不标为完全充满，初始电流为 `ε/R`。参数范围 R=100…10000 Ω、C=0.1…10 mF、电源 ε=1…24 V；默认 R=1000 Ω、C=1 mF、ε=10 V，τ=1 s。1τ 时 Vc≈6.321 V、I≈3.679 mA、Vr≈3.679 V；5τ 时 Vc≈9.933 V。模型排除放电、交流、非理想器件、内阻、漏电、寄生参数及其他网络拓扑。SVG 已修正为电源正端→电阻→电容→负端的单一串联路径，无旁路短接，充电填充限制在电容极板内。依据 [OpenStax University Physics Volume 2 §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 与 [UC Davis Physics 9C §3.5 RC Circuits](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化测试与独立代码审查不等同人工学科审核，中国教材章节映射尚待人工确认，320px 窄屏为桌面 Chromium 视口模拟。独立审查曾发现图示导线短接电容，已修复并添加拓扑和填充边界断言；无需将错误图示视为通过。

**本地验证**：运行时专题 **154** 项、高中物理 **25** 项，结构化索引 **154/154**。最终完整 Vitest **294 文件、1684 通过、0 失败**，退出码 0；严格 TypeScript 检查和 `VITE_BASE_PATH=/` 生产构建均退出码 0（仍有大于 500 kB 分块警告）。最终生产预览 RC 专题 Chromium **3 通过、0 失败、0 超时**（1 worker、无重试），全站 Chromium **659 通过、0 失败、0 超时**（4 workers、无重试），均由 Python 直接捕获退出码 0；本地预览首页 HTTP 200、curl 退出码 0，且与 `dist/index.html` 逐字节一致。首次完整 Vitest 因遗漏 RC 索引行及旧的 153/24 数量断言失败：294 文件中 292 通过、1680 通过、2 失败，退出码 1；更新索引和相关旧计数测试后重跑全过。

**Production 状态**：源码与本地验证归档提交 `ea92dfdefb9acb5ad17faeae6f39825af466b0a4` 已推送指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并经 fetch 验证一致。根路径上传包包含 227 个文件，ZIP SHA-256 为 `78c0dad84df486df3a75cd642c71e08ad967a15040d329b00544d2484b684ac9`，已与 `dist` 逐文件比对一致。访问 Cloudflare 项目概览时出现 Page not found，刷新后页面持续 Loading；尝试新开页面时浏览器返回 `ACTION_IN_DOUBT`，未获新部署状态。RC 版 Production 部署尚未确认完成；正式域名与本批部署别名的 Chromium、HTTP、SHA-256 和本地逐字节检查均待实测，不能把本地预览结果当作线上通过。


**2026-12-13 续查**：远端 `main` 与本地 `fe968ee1e70e57f3237d3d258c73638e557960cb` 一致；基于该提交重新执行 `VITE_BASE_PATH=/ npm run build` 成功，既有 RC 上传包与新构建的 227 个文件逐文件字节一致。新构建 SHA-256：`index.html` 为 `89795d1b747ef7df58e236ec50f14a5e1c3419b2f5a18ce41adfcdf1f020bcda`；`assets/index-DDWIPR3R.js` 为 `b7029ff38d3b2a23665f4f1c3a8578f832ea63361bc869e87217161f9428f1ab`；`assets/SeniorRcChargingAnimation-Bt1LxNn6.js` 为 `15d5dbaaeba018be8130cc61d292fa07d7d8073c6195340538c62f6c2df4215e`。已登录项目页重开仍停留 Loading；Wrangler 的过期认证令牌因认证服务不可达无法刷新，当前环境访问 Cloudflare API 和正式站连接超时。独立网页提取读取正式站首页显示旧版 153 个专题、高中物理 24 个；其不替代部署记录或浏览器专题核验。RC Production 仍未确认，部署 ID、正式域名和本批部署别名的线上 Chromium、HTTP 与资源字节核验仍待完成。
**2026-12-13 11:30 续查**：公开仓库仍为 `sincalaway/MathPhysics-3D`，默认分支 `main`，实查远端当时指向 `f8bf694e16a558f25406e3f2ef31851215f91d05`；对应 RC 本地构建的首页、入口 JS 和 RC 动画 JS SHA-256 与上一轮记录一致。当前环境直接请求正式站、Cloudflare API 与控制台均在 TLS 握手超时（curl 退出码 28）；项目页刷新仍未加载出部署列表。另一路独立网页提取显示正式首页仍为 153 个结构化专题、高中物理 24 个，不能当作本批部署记录或线上浏览器测试。尚未确认 RC Production 部署，正式域名与本批部署别名的 Chromium 专项及资源 HTTP/SHA-256/逐字节核验仍待完成。

布儒斯特角与反射偏振专题已完成实现并进入本批发布验收；物理范围、测试和 Production 证据见本文件前部的专题归档。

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

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-parallel-plate-capacitor-energy` | 理想平行板电容器的电容与储能 | 高中物理 | `draft` |

## 已发布 Production 草稿批次：固定线圈在匀强磁场中的电磁感应（2026-12-06）

新增高中物理专题 `senior-uniform-field-induction` 与动画 `senior-uniform-field-induction-2d`。固定线圈在垂直匀强磁场的线性变化窗口内使用 `Φ=BA`、`ε=−NA·dB/dt`、`I=ε/R`；正环向定义为从屏幕正面观察逆时针，楞次定律抗磁通变化。B=0 不绘制点叉方向符号；跨零时仍按 dB/dt 判定感应场的正/负法向。仅覆盖固定线圈，不含运动线圈、动生电动势、自感/互感或非匀强场。

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-uniform-field-induction` | 固定线圈在匀强磁场中的电磁感应 | 高中物理 | `draft` |

当前运行时主题共 **152** 个，高中物理 **23** 个；结构化主题索引 **152/152**，每个运行时主题 ID 恰有一条记录。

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
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-uniform-magnetic-field-charged-particle` | 带电粒子速度垂直匀强磁场的二维匀速圆周运动 | 高中物理 | `draft` |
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

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-two-fair-coin-heads-binomial` | 两次独立公平抛硬币正面次数的离散概率分布 | 高中数学 | `draft` |
| `senior-die-expected-value` | 离散随机变量的期望值：公平六面骰 | 高中数学 | `draft` |
| `senior-die-variance-standard-deviation` | 离散随机变量的方差与标准差：公平六面骰 | 高中数学 | `draft` |
| `senior-two-fair-dice-sum-distribution` | 两枚公平六面骰点数和的离散概率分布 | 高中数学 | `draft` |
| `senior-two-fair-dice-sum-cumulative` | 两枚公平六面骰点数和的累积分布函数 | 高中数学 | `draft` |
| `senior-two-fair-dice-sum-expected-value` | 两枚公平六面骰点数和的期望值 | 高中数学 | `draft` |
| `senior-two-fair-dice-sum-variance` | 两枚公平六面骰点数和的方差与标准差 | 高中数学 | `draft` |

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

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-universal-gravitation-two-point-masses` | 两个点质量之间的牛顿万有引力 | 高中物理 | `draft` |

当前运行时主题共 150 个，高中物理 21 个；按运行时 ID 与本文件表格首列唯一 ID 求交，加入本行后为 **143/150**。仍缺 7 个历史 ID：`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-coin-heads-binomial`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。

## 已发布 Production 草稿批次：粗糙斜面做功（2026-12-06）

源码新增 `senior-rough-incline-work`：沿固定斜面向下取正，恒质量、恒 `g=9.8 m/s²`、恒倾角、恒动摩擦因数和一维位移扫描；覆盖 `F_g=mg sinθ`、`N=mg cosθ`、`f_k=μ_kN`、`W_g=F_gs`、`W_f=−f_ks`、`W_net=ΔK` 及首停截断。进度表示请求位移比例，不是时间；不覆盖静摩擦平衡、停后重新启动、反向运动或时间动力学。源码默认值为 `m=2 kg、v_i=3 m/s、θ=30°、μ_k=0.8、L=6 m`，参数范围按专题定义保留为演示窗口。

严格 TypeScript、根路径构建、Vitest **284 文件 1634/1634**、定向验证 **28/28** 和生产预览专题 E2E **5/5** 已完成记录；首次全站 Chromium E2E 634/638 通过、4 项失败（均为首页高中物理标题仍断言“十九项”）；已将断言更新为实际“二十项”：四个相关文件回归 15/15 通过；完整回归重测 **638/638 通过、0 失败**，退出码 0。按当前运行时集合与本文件表格首列集合核对，运行时主题 **149**，结构化覆盖 **142/149**，仍缺 7 个历史 ID。

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-rough-incline-work` | 粗糙斜面做功：重力与摩擦力的功—能变化 | 高中物理 | `draft` |
| `senior-photoelectric-effect` | 光电效应：单色光照射单一金属 | 高中物理 | `draft` |

缺失 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。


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

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-piecewise-force-work` | 一维分段变力做功：F–s 有符号面积与动能变化 | 高中物理 | `draft` |

缺失 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。按运行时 ID 与表格首列集合求交。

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

新增结构化索引行如下。按运行时 147 个主题 ID 与表格首列集合求交，本专题纳入后覆盖 **140/147**；7 个未索引历史 ID 为 `senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-variance`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-expected-value`。

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-linear-force-work` | 一维非负线性变力做功 | 高中物理 | `draft` |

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

### 本批新增结构化主题索引

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-work-energy-theorem` | 功—能定理：净功改变动能 | 高中物理 | `draft` |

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

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-magnetic-wire-force` | 匀强磁场中直导线所受安培力 | 高中物理 | `draft` |

独立核对：当前结构化索引 **137 个唯一 ID**；计入本专题后 **138/145**，仍缺 7 个历史 ID。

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

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-uniform-electric-potential` | 平行板间匀强电场电势 | 高中物理 | `draft` |

独立核对：新增后运行时主题总数 **144**、高中物理 **15**；本文件结构化主题索引 **137/144**（按唯一 ID 计数），仍缺 7 个历史主题 ID。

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
| 专题 ID | 内容 | 学段 | 审核状态 |
| --- | --- | --- | --- |
| `senior-standing-wave-string` | 两端固定均匀弦的驻波正常模 | 高中物理 | `draft` |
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

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-damped-harmonic-motion` | 一维水平弹簧—质点线性阻尼运动 | 高中物理 | `draft` |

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


| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-simple-harmonic-energy` | 简谐运动中的动能、弹性势能与机械能转化 | 高中物理 | `draft` |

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

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-finite-amplitude-pendulum` | 有限振幅单摆周期与小角度周期比较 | 高中物理 | `draft` |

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

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-simple-pendulum` | 理想小角度单摆 | 高中物理 | `draft` |

## 已发布 Production 草稿批次：一维理想水平弹簧—质点简谐运动（2026-12-06）

新增 `senior-simple-harmonic-motion` 和 `simple-harmonic-motion-2d`，只讨论一维水平无摩擦、无外部驱动力的理想弹簧—质点模型；竖直重力与支持力平衡，正方向向右，取初始相位 φ=0、从最大正位移由静止释放。`x=A cos(ωt)`、`v=−Aω sin(ωt)`、`a=−ω²x`、`ω=√(k/m)`、`T=2π/ω`；加速度与位移反相、速度与位移相差四分之一周期。默认 A=0.05 m、m=1 kg、k=40 N/m，ω≈6.325 rad/s、T≈0.993 s。滑块展示范围 A=0.01…0.10 m、m=0.2…2 kg、k=10…80 N/m 仅为演示范围。只模拟一个周期窗口，不讨论阻尼、驱动、共振、单摆、波、碰撞、势能或三维；浮点计算对不可表示的非有限中间结果抛错，不保证所有极端参数都能计算。

二维示意图中青色速度、黄色加速度箭头随相位同步；零量不画箭头。进度是 t/T，读数 t 是模型时间，播放并非真实秒数，100% 不表示运动结束；关键相位附近标注“接近”，不将邻近状态说成精确到达。参考 [OpenStax Physics §5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion) 和 [University Physics Volume 1 §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion)。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控和读屏验收未完成。

独立审查指出相位误称“同相位”、窄屏图形不可聚焦、进度标签与计算可能不一致、旧计数及回归不足；已修正并增加关键相位方向、近似标签、参数、模型时间、非有限输入和键盘滚动测试。原模型绝对零阈值会抹掉极小但有效的数值，已改为相对容差并增加回归；受力说明与来源书名也已纠正。首次全量 Vitest **1508/1509 通过、1 失败**，失败为旧主题总数 137 断言，修正后高中物理数量断言亦同步为 9；首轮不记为通过。最终严格 TypeScript 通过，全量 Vitest **266 文件、1513/1513 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建通过，保留 Zod 注释与 >500 kB 分块警告。本地预览 HTTP 200，首页与 `dist/index.html` 逐字节一致，SHA-256 `7d0b8b1157721567904acc533574367f4dcd640ccf3ddb885702e2fe1082afb9`；专项 Chromium **3/3 通过、0 失败**（单 worker、无重试），完整 Chromium **592/592 通过、0 失败**（3 worker、无重试）。320/390px 是桌面视口模拟，不等同真机触控或读屏验收。

本批运行时主题总数 **138**，高中物理 **9**；结构化索引计入本专题后 **131/138**，仍缺 7 个历史主题 ID。源码构建提交 `ed25b05d9c2253b80dd98adb824888584ea327ea` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 212/212 文件，部署 `bdca3abe-4d72-47e6-b1fe-969fe3f5a247`，详情状态 `success`；直接上传元数据不证明构建提交，故单独记录。

正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://bdca3abe.mathphysics-3d.pages.dev 各执行专项 Chromium **3/3 通过、0 失败、0 超时**（单 worker、无重试）。两个域名各自 HTML、入口 JS `/assets/index-Cvz9B3W-.js`、动画 JS `/assets/SimpleHarmonicMotionAnimation-Dvda4UuN.js` 共六次 GET 均 HTTP 200 且各与本地构建逐字节一致：HTML SHA-256 `7d0b8b1157721567904acc533574367f4dcd640ccf3ddb885702e2fe1082afb9`，入口 JS SHA-256 `49ce669c9b736c84bd6921328f83506dd2a7cebae8e3fd75e96870297e451ab9`，动画 JS SHA-256 `c7a0675c281b70cb667ffe3462f94863542922cdd249971ab5508190fbff23ae`。

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-simple-harmonic-motion` | 一维理想水平弹簧—质点简谐运动 | 高中物理 | `draft` |

## 已发布 Production 草稿批次：等比数列通项与增长/衰减（2026-12-06）
新增 `senior-geometric-sequence` 和 `geometric-sequence-2d`，只演示正首项、正公比的等比数列：正整数项号 `n` 的通项 `aₙ=a₁rⁿ⁻¹`；`r>1` 时增长、`0<r<1` 时衰减、`r=1` 时恒定。默认 `a₁=3、r=2、n=6`，则 `a₆=96`；交互窗口限定 `a₁=1…8、r=0.5…3、n=1…8`，并非数列的一般定义域，也不表示数列在窗口末项结束。不覆盖负公比（可产生符号交替）、零公比、负首项、级数、无穷和、概率几何分布、复数或连续自变量。参考 [OpenStax · Geometric Sequences](https://openstax.org/books/college-algebra-2e/pages/9-3-geometric-sequences)，geometric sequence 在这里译为等比数列。
动画使用二维离散柱状图，随首项、公比、窗口项数及进度改变读数和高亮；公式推导每步乘以公比，进度表示讲解而非连续项号。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控和读屏验收未完成。
审查与测试：独立审查指出中文术语、正参数范围和边界/进度测试覆盖；已修正并增加回归，另修正动画窗口说明随实际项数改变。首次全量 Vitest **1502/1505 通过、3 失败**，原因为旧主题数量断言未同步，现已修正；首次不计通过。修正后严格 TypeScript 通过；全量 Vitest **264 文件、1505/1505 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建通过，保留 Zod 注释位置及大于 500 kB 分块警告。本地预览 HTTP 200，首页与 `dist/index.html` 逐字节一致，SHA-256 `512d35c0601ee47df5246d2df283e278994aeab4068aee94e75b5f0f99973ca4`；专项 Chromium **5/5 通过、0 失败**（单 worker、无重试）。完整 Chromium 首轮 **565/589 通过、24 失败**，均为高中数学数量旧断言 52 未更新为 53，24 处已同步；首轮不计通过。重跑时旧预览服务中途停止，结果 **286/589 通过、303 失败**（302 项连接被拒绝、1 项 locator.evaluate 测试超时），该轮不计通过；已重启预览并再次完整重跑。320/390px 为桌面视口模拟，不代表真机触控或读屏验收。重新启动预览后完整 Chromium 回归 **589/589 通过、0 失败**（3 worker、无重试）。源码构建提交 `71c1ad9ba0bbf2d2f2782f72ece259ca3e73d831` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 211/211 文件，部署 `ab45a31e-b47f-47a1-b83e-9be8590b7454`，详情状态 `success`；直接上传元数据不证明构建提交，故单独记录。
正式域名 https://mathphysics-3d.pages.dev 和部署别名 https://ab45a31e.mathphysics-3d.pages.dev 各执行专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试）；两个域名各自 HTML、入口 JS `/assets/index-C-gIwoyD.js`、动画 JS `/assets/GeometricSequenceAnimation-CO-t_2D5.js` 共六次 GET 均为 HTTP 200，且分别与本地构建逐字节一致：HTML SHA-256 `512d35c0601ee47df5246d2df283e278994aeab4068aee94e75b5f0f99973ca4`，入口 JS SHA-256 `5b9ed17a3ca4ad6a166e5bfb8414993c6f5254611220f3f7378016745f59ce01`，动画 JS SHA-256 `8e6dd234382109c801f160366936267e766f5ab7677be071c448d50666c24da2`。
本批运行时主题总数 **137**，高中数学 **53**；结构化索引计入本专题后 **130/137**，仍缺 7 个历史主题 ID。
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-geometric-sequence` | 等比数列通项与增长/衰减 | 高中数学 | `draft` |
## 已发布 Production 草稿批次：正四棱锥平行底面截面的边长与面积（2026-12-06）

新增 `senior-square-pyramid-parallel-section` 与 `square-pyramid-parallel-section-3d`。只讨论底面为正方形、顶点在底面中心正上方的正四棱锥：`a>0、h>0、0≤z≤h`，高度 `z` 从底面垂直向上量；由相似比得截面边长 `s=a(1−z/h)` 和面积 `A=a²(1−z/h)²`。`z=0` 为底面，`0≤z<h` 为正方形截面，`z=h` 退化为顶点；不讨论斜截面、棱台、积分或体积。默认 `a=6 cm、h=4 cm`，在 `z=1 cm` 时 `s=4.5 cm、A=20.25 cm²`。演示滑块各为 `1…10 cm`，不是公式定义域。

动画以二维斜投影展示锥体和随 `z/h` 同比缩小的截面；进度表示位置与讲解，不表示真实切割或运动。数值函数对正负无穷高度分别钳制到对应端点、NaN 回到底面，超出可表示面积时抛错。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，未完成中国教材映射、人工学科审核、真机触控或读屏验收。参考 [MathWorld · Pyramid](https://mathworld.wolfram.com/Pyramid.html)、[MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html) 和 [OpenStax · Determining Volumes by Slicing](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing) 的相似截面和定义；本专题不展开积分。

审查与测试：开发方定向测试 41/41 通过；独立审查发现进度标签语义与无穷高度钳制缺陷，均已修复并增加回归。全量 Vitest 首轮 **1495/1497 通过、2 失败**，原因是应用流程两处数量断言仍为 135，现已改为 136；首轮不计通过。修正后严格 TypeScript 通过；全量 Vitest **262 文件、1499/1499 通过、0 失败**；`VITE_BASE_PATH=/` 根路径构建成功，保留 Zod 注释和大于 500 kB 分块警告。4195 本地预览首页 HTTP 200 且与 `dist/index.html` 逐字节一致，SHA-256 `2a3f5207d4404d7b87a4e3c6cdcb02fe44a8873d98de4d64b4bc69ccfa7dc2b1`。本地专项 Chromium **5/5 通过、0 失败**（单 worker、无重试）；完整 Chromium **584/584 通过、0 失败**（3 worker、无重试）。320px/390px 是桌面视口模拟，不代表真机触控或读屏验收。源码构建提交 `6fb7ef10981e62cb4644a15aeec822c9ddddaefb` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 210/210 文件，部署 `ef9d383d-e6bc-4b50-8120-a5e1a04c9b28`，详情状态 `success`；直接上传的部署元数据不证明构建提交，构建提交另行记录。
正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://ef9d383d.mathphysics-3d.pages.dev 各执行专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试）；两域名各自 HTML、入口 JS `/assets/index-kKKvgyAH.js` 和专题动画 JS `/assets/SquarePyramidParallelSectionAnimation-BOQJcAMz.js` 共六次 GET 均 HTTP 200，分别与本地构建逐字节一致：HTML SHA-256 `2a3f5207d4404d7b87a4e3c6cdcb02fe44a8873d98de4d64b4bc69ccfa7dc2b1`，入口 JS SHA-256 `bfc1c9f48991082c9a81939af23acecdad72c2732891269f494d0056383fa4ca`，动画 JS SHA-256 `cf40d207aa9b07932917a7eaf2e769f1ab90561e6a1accfc835fe95ca80eb150`。

本批运行时主题总数 **136**，高中数学 **52**；结构化索引计入本专题后 **129/136**，仍缺 7 个历史主题 ID。既有浏览器和聚合数量断言已更新。

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-square-pyramid-parallel-section` | 正四棱锥平行底面的正方形截面边长与面积 | 高中数学 | `draft` |

## 已发布 Production 草稿批次：正四棱锥的内切球（2026-12-06）
新增 `senior-square-pyramid-insphere` 与 `senior-square-pyramid-insphere-2d`，仅讨论正方形底边 `a>0`、顶点在底面中心正上方且高 `h>0` 的正四棱锥。侧面斜高 `ℓ=√(h²+(a/2)²)`，球心在对称轴、距底面高度为半径 `r=ah/(a+2ℓ)`，与底面及四侧面相切。默认 `a=6 cm、h=4 cm` 时 `ℓ=5 cm、r=1.5 cm`。演示参数 `a=2…10 cm、h=1…10 cm` 仅是控件范围。由球心到侧面距离 `a(h−r)/(2ℓ)=r` 推导公式。
二维真实比例轴截面通过顶点及一对底边中点，底边截距 `±a/2`；与外接球的对角线截面 `±a/√2` 不同。内切圆与底边和两腰相切且不经过顶点；进度 15%、30%、45%、60%、80% 逐步显隐截距、截面、斜高、内切圆和切点法线，表示讲解而非真实运动或体积变化。数值模型以比例计算并限制不可表示结果，不声称所有极端有限正输入均可准确返回。
参考 [MathWorld · Slant Height](https://mathworld.wolfram.com/SlantHeight.html)、[Wolfram · Insphere](https://reference.wolfram.com/language/ref/Insphere.html) 的定义；上述内切半径公式为等距推导，不声称来源直接给出。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控及读屏验收均未完成。
测试和审查：pnpm 的 esbuild ignored-builds 策略阻止直接运行，使用本地依赖执行；开发中独立定向审查发现默认半径分支错误，3 项测试失败，随后已修正并重跑；检查发现零长度半径线、讲解进度标签以及极大尺度中间溢出，也已修复并增加几何与边界回归。最终严格 TypeScript 检查通过；全量 Vitest **259 文件、1489/1489 通过、0 失败**；`VITE_BASE_PATH=/` 根路径 Production 构建通过，保留 Zod 注释及超过 500 kB 分块警告。4195 本地预览首页 HTTP 200，SHA-256 `b45c53f4541c971ff7ddab6b5c9133c42f011c3626bf17f81f2ab7b2d8b83b85`，与构建首页逐字节一致。本地专项 Chromium 首轮 **4/5 通过、1 失败**，原因是测试将 a=2、h=4 的半径误期望为 0.83，正确约为 0.78，已修正断言；同期完整测试因该已知错误被主动中断（退出码 130），不计通过。修正后专项 Chromium **5/5 通过、0 失败**（单 worker、无重试），完整 Chromium **579/579 通过、0 失败**（3 worker、无重试）。320px/390px 为桌面视口模拟，不代表真机触控或读屏验收。源码构建提交 `71a9f1a0fb3efe4f93c4f5249f79a951335943bc` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，推送后本地与远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production 直接上传 209/209 文件，部署 `f7a96ad0-2401-4a58-96c4-0a56a7e2a92c`，详情状态 `success`；直接上传的部署元数据不证明构建提交，构建提交另行记录。

正式域名 https://mathphysics-3d.pages.dev 与实际部署别名 https://f7a96ad0.mathphysics-3d.pages.dev 各执行专项 Chromium **5/5 通过、0 失败、0 超时**（单 worker、无重试）；两个域名各自的 HTML、入口 JS `/assets/index-auRe3lpE.js` 和专题动画 JS `/assets/SeniorSquarePyramidInsphereAnimation-BO8SqItK.js` 共六次 GET 均为 HTTP 200，分别与本地构建逐字节一致：HTML SHA-256 `b45c53f4541c971ff7ddab6b5c9133c42f011c3626bf17f81f2ab7b2d8b83b85`，入口 JS SHA-256 `b0f9957359c65fe215679f81f5ef23eb3a3d971867373d3ee46979e03606338d`，动画 JS SHA-256 `6aff34954a3cdf5e33ac12d2b977145e743de8ca10f37d36f335fc7c9f6c76de`。
本批运行时主题总数 **135**，高中数学 **51**；结构化索引计入本专题后 **128/135**，仍缺 7 个历史主题 ID。旧浏览器首页总数断言已同步。
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-square-pyramid-insphere` | 正四棱锥的内切球 | 高中数学 | `draft` |
## 已发布 Production 草稿批次：正四棱锥的外接球（2026-12-06）

新增 `senior-square-pyramid-circumsphere` 和 `senior-square-pyramid-circumsphere-2d`，仅讨论正四棱锥：正方形底边 `a>0`，锥顶在底面中心正上方，高 `h>0`；外接球过锥顶与底面四角，不涉及内切球。取底面中心为零高度，由顶点和底面角到球心等距得到球心高度 `z=(h²−a²/2)/(2h)`、半径 `R=(a²+2h²)/(4h)`。默认 `a=6 cm、h=4 cm` 得 `z=−0.25 cm`（底面下方）、`R=4.25 cm`；`h=a/√2` 时球心在底面，低于或高于该临界值可分别在下方或上方。演示滑块 `a=2…10 cm、h=1…10 cm` 不是公式定义域。

动画是真实比例的二维对角轴截面，平面通过锥顶和底面对角线，截距为 `±a/√2`，不把边中点或斜高误用为该截面。进度按 20%、40%、60%、80% 逐步显示对角线、锥体截面、外接圆、等距半径，不表示物理运动或体积变化；画面不是透视图。数值计算采用缩放方式避免可表示结果在中间平方溢出；球心临界分类使用与尺寸相称的浮点容差。

参考 [MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html)、[Mathwords · Square Pyramid](https://www.mathwords.com/s/square_pyramid.htm) 的正四棱锥定义，外接球公式由等距代数推导，并不声称来源直接给出。专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控与读屏验收未完成。

测试和审查记录：初次 `pnpm` 命令被 esbuild ignored-builds 策略阻止，专题初测修复临界浮点分类、ARIA 文案和聚合旧断言；随后自行复核修复临界位置展示、进度仅改读数而未分阶段的问题及 KaTeX 多余反斜杠；独立审查发现极大有限输入的中间运算溢出，也已修复并添加回归。一次测试因 Vitest 不支持 `basic` reporter 而未启动，不计通过。最终严格 TypeScript 检查通过；全量 Vitest **256 文件、1482/1482 通过、0 失败**；`VITE_BASE_PATH=/` 根路径 Production 构建通过，保留 Zod 注释和超过 500 kB 分块警告。4195 本地预览首页 HTTP 200，SHA-256 `f4eefd7370845a26b6ce75372edbff45b174b32f5019d3225a5f54d91dad37e7`，与 `dist/index.html` 逐字节一致。本地专项 Chromium 首轮 **4/5 通过、1 失败**，失败因 Playwright 将零高度水平 SVG 线按包围盒判为不可见，虽其 `visibility` 已为 `visible`；已改用属性断言。最终本地专项 Chromium **5/5 通过、0 失败**，单 worker、无重试；完整 Production 预览 Chromium **574/574 通过、0 失败**，3 worker、无重试。320px/390px 为桌面视口模拟，不等同真机触控或读屏验收。源码推送、Production 部署及线上核验结果见下。

本批运行时主题总数 **134**，高中数学 **50**；结构化索引计入本专题后 **127/134**，仍缺 7 个历史主题 ID。首页总数和高中数学数量的旧浏览器断言已分别同步 79 和 22 处。

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-square-pyramid-circumsphere` | 正四棱锥的外接球 | 高中数学 | `draft` |

源码构建提交 `80bd322645b04c77fcaae0920771f8c737140d9c` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **208/208** 个文件至 **Production**；部署详情为 `success`，部署 ID `4566f0fa-a6c6-4a96-83a8-d841feb10934`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。
[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败、0 超时**；[实际部署别名](https://4566f0fa.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败、0 超时**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件相同且逐字节一致：
| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `f4eefd7370845a26b6ce75372edbff45b174b32f5019d3225a5f54d91dad37e7` |
| `assets/index-CgYbh5q-.js` | `34e6590326580d0b761525d6f91573537242844069968a04752caa7980dc86bf` |
| `assets/SeniorSquarePyramidCircumsphereAnimation-Ccn3yToE.js` | `e127be2a356cfb8105d69e6d10e2a8ba22977e3a000bf9a345bc89ec7cce085e` |

## 已发布 Production 草稿批次覆盖记录：正四棱锥的体积、侧面积与总表面积（2026-12-06）

新增 `senior-square-pyramid-volume-surface-area` 与动画注册项 `square-pyramid-volume-surface-area-3d`。仅讨论正方形底面的正四棱锥，`a>0、h>0`：`ℓ=√(h²+(a/2)²)`、`V=a²h/3`、`S侧=2aℓ`、`S全=a²+2aℓ`。默认 `a=6 cm、h=4 cm` 得 `ℓ=5 cm`、`V=48 cm³`、`S侧=60 cm²`、`S全=96 cm²`；`a,h=1…10 cm` 为演示范围，不是定义域。二维斜投影与进度 `p` 仅作示意；相似小棱锥当前体积为 `p³V`，投影不用于真实测量。范围不含斜四棱锥、一般四棱锥或棱台。来源：[MathWorld](https://mathworld.wolfram.com/SquarePyramid.html)、[Mathwords](https://www.mathwords.com/s/square_pyramid.htm)、[OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)。主题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核未完成。

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-square-pyramid-volume-surface-area` | 正四棱锥的体积、侧面积与总表面积 | 高中数学 | `draft` |

覆盖核验：运行时注册主题总数 **133**，其中高中数学 **49**；本文件结构化索引确认 **126/133**，仍缺此前列明的 7 个历史主题 ID。全量 Vitest **253 个文件、1470 项通过**；严格 TypeScript 通过。初次 `pnpm` 被 esbuild ignored-builds 策略阻止；初测单测 **43/46 通过、3 失败**，已修复并完成单测回归。浏览器初版 **2/5 通过、3 失败**，原因是首页选择器不存在、面积误期望 `300` 而实际为 `323.61`、以及 `p³` 位置断言错误，均已修正；源码推送、Production 部署和线上核验结果见下。


最终本地验证：修正后 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本地预览首页与 `dist/index.html` 的 SHA-256 一致且逐字节相同。专项 Chromium **5/5 通过、0 失败**，无重试；独立全量 Chromium **569/569 通过、0 失败**，3 worker、无重试。首次整合测试脚本在专项通过后退出码处理错误而终止，全量回归随后单独运行，未将该脚本错误记为通过。320/390px 是桌面视口模拟，不等于真机触控或读屏验收。构建保留 Zod 注释及大于 500 kB 分块警告。

正四棱锥源码构建提交 `69cabb12cc20793e00d8e7709d4a819f852d827f` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **207/207** 个文件至 **Production**；部署详情为 `success`，部署 ID `65e2472e-3c9f-4e40-980f-9148698a69b8`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://65e2472e.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `3b74443b16961fd12e3cf6c2b720b74cbff6c8dda4ea87fbb7a1c62dfd7f7f12` |
| `assets/index-BGBnikNH.js` | `c896c0f21a97b46b5f02b6d7e4ea7b2b9acc6dceb0fbe3d6d94f9995382b17f3` |
| `assets/SquarePyramidVolumeSurfaceAreaAnimation-BlkZiCgk.js` | `b4cde397d40db3a8e10c5dc081b7dfb8eaf0897905d38ab28751ffaa07b2cde0` |

## 已发布 Production 草稿专题覆盖记录：实心球体积与半径三次方关系

新增 `senior-sphere-volume`：仅讨论 `r>0` 的实心球，`V=4πr³/3=πd³/6`、`d=2r`；默认 `r=3 cm` 得 `36π cm³≈113.10 cm³`。球面是边界，体积包含内部，单位为立方长度；排除半球、球冠、球壳、椭球、密度、非欧空间和表面积。二维 SVG 示意同心相似球，进度 `p` 是半径比，体积比 `p³`，不是高度线性填充，也不是透明度代表体积。来源：[NASA Glenn Research Center · Volume](https://www.grc.nasa.gov/www/k-12/airplane/volume.html)、[MathWorld · Sphere](https://mathworld.wolfram.com/Sphere.html)；教育部仅作课程背景。保持 `draft`、`lastReviewed=null`，未完成中国教材映射与人工学科审核。

### 结构化索引新增条目

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-sphere-volume` | 实心球体积与半径三次方关系 | 高中数学 | `draft` |

独立核验：源码 registry **129 个唯一 ID**，其中高中数学 **45 条**；本文件结构化索引加入上述条目后实际 **122/129 条**，仍缺 **7 个历史 ID**：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。这项统计是表的实际索引条数，不把段落重复计数。

验证实报：全量 Vitest **241 文件/1405 项通过**；严格 TypeScript 与 `VITE_BASE_PATH=/` Production 构建通过；保留 Zod 注释与 >500KB chunk 警告。专项 Chromium 初轮 **2/4**，错误断言了读数区的 `36π` 且预期零进度球仍可见；修正断言后复测 **4/4**。本地根路径 Production 预览全量 Chromium **550/550 通过**；线上部署与资源校验结果见下。


源码构建对应本地提交 `a06084da468ceb1966be9ec8fd9ce9235fc5617d`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **203** 个文件；部署 ID `a1cf525a-ee22-47dd-b01c-ec501b32d480`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a1cf525a.mathphysics-3d.pages.dev](https://a1cf525a.mathphysics-3d.pages.dev)；项目总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。
正式域名线上专题 Chromium **4/4 通过、0 失败**；部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `53bd74ab1c8ca5cf94783a6501dab182e0866d7eb2cb2cd5880f4164389fc744` |
| `assets/index-DJRD_swX.js` | `b15e85923e91ce4a4221f4605d4e3a66d813c34f8cf654a29c7824a7fd86a742` |
| `assets/SphereVolumeAnimation-TdGAjobB.js` | `c483f5ea41fb68d354195ea07490065bfe032a99578f957c8cc9de379b4f6a06` |

## 已发布 Production 草稿专题覆盖记录：直圆锥侧面积与表面积

新增 `senior-right-cone-surface-area`：封闭直圆锥 `r>0、h>0`，`l=√(r²+h²)`，`S侧=πrl`、`S底=πr²`、`S全=πrl+πr²`；扇形展开半径为 `l`，外弧 `2πr`，圆心角 `2πr/l` 弧度（`360r/l` 度）。默认 `r=3 cm、h=4 cm` 得 `l=5 cm`、`15π/9π/24π cm²`、`216°`。图示为静态等尺度展开，进度仅表示角/弧/侧面积比例，不表示物理折叠。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材年级映射、真机触控和读屏验收未完成。来源：[OpenStax Calculus Volume 1 §6.4](https://openstax.org/books/calculus-volume-1/pages/6-4-arc-length-of-a-curve-and-surface-area)、[Mathwords](https://www.mathwords.com/r/right_circular_cone.htm)。

结构化索引实数核验：源码 registry **128 个唯一主题 ID**，其中高中数学 **44 条**；本文件主题表原有 **120 条**，加入本条后实际为 **121/128**，仍缺 7 个历史 ID。严格 TypeScript、`VITE_BASE_PATH=/` Production 构建通过；全量 Vitest **238 文件/1399 项全通过**；专项 Chromium 初轮 **3/4**（SVG 底圆与标签边界重叠 0.08 单位），标签 y=425→432 后 **4/4**；全量根路径 Production 预览 **546/546**。保留 Zod 注释警告与 >500KB chunks 警告。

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
注册表 **125 个唯一 ID**、高中数学 **41 条**；结构化内容覆盖 **118/125**，仍缺 7 个历史 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。根路径 Production 构建通过；保留 Zod 注释位置提示与 >500 kB 分块警告。完整根路径 Production 预览 Chromium **534/534 通过、0 失败**。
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
注册表 **124 个唯一 ID**、高中数学 **40 条**；结构化内容覆盖 **117/124**，仍缺 7 个历史 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。根路径 Production 构建已通过；专题 Chromium 首轮 **4/5 通过、1 失败**，原因是搜索后同一专题同时出现建议与卡片链接，测试选择器有歧义；限定专题卡片后重跑 **5/5 通过、0 失败**；完整根路径 Production 预览 Chromium **532/532 通过、0 失败**。构建保留既有 Zod 注释位置提示与超过 500 kB 的分块警告。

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

验证结果：模型、专题数据、动画组件专项共 3 个 Vitest 文件/22 项；全量 Vitest **220 文件、1294/1294**；严格 TypeScript 检查通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；本专题 Chromium **5/5**；完整根路径 Production 预览 E2E **524/524**。此前全量 Vitest 首轮有 5 项旧主题计数、课程目录与练习答案断言失败，更新目录及相关断言后复测通过。构建仍有 Zod 注释位置提示和超过 500 kB 分块警告。真机触控、读屏及人工学科审核未完成。

当前注册表为 **122 个唯一主题 ID**，高中数学 **38 条**；内容覆盖结构化索引加入本专题后为 **115/122**，仍有 7 个既有 ID 未列入。

Cloudflare Pages `mathphysics-3d` **Production / main** 直接上传成功，部署详情 `success`、上传 **196/196** 文件；部署 ID `0e840c5c-2486-4279-9c4e-29d4b7eadd39`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/)，部署别名 [0e840c5c.mathphysics-3d.pages.dev](https://0e840c5c.mathphysics-3d.pages.dev/)。本地构建源码提交 `e02e86707d0c3c1381c6571b74af51fde91dcb80`；直接上传的部署元数据未显示源码提交，不将其冒称为 Cloudflare Source commit。

正式域名和部署别名线上专题 Chromium E2E 分别为 **5/5 通过、0 失败**。两端下列每项资源 HTTP **200**，各自 SHA-256 与本地构建逐字节匹配：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `88186fc302c5f9a341562a02967e0cb4ed31c5d2a0f586758bf37daf10c41bfe` |
| `assets/index-D0VKs1mQ.js` | `faa4c52c60750abf815a9a4e7899bf625ef65c153f2a30ea2e6f1e42e32cead6` |
| `assets/ParabolaNormalAnimation-zJQBtYkl.js` | `60ba3f3366fa0b70f18271e4590b687707fb9dbe31a2dca8f1d20d84e0166a74` |

## 已发布 Production 草稿专题覆盖记录：标准抛物线切线方程与切点参数

新增 `senior-parabola-tangent-equation`，范围仅限顶点在原点、坐标轴平行且 `p>0` 的标准抛物线：水平右开口 `y²=4px` 的切点为 `P=(pt²,2pt)`、切线为 `x−ty+pt²=0`；竖直上开口 `x²=4py` 的切点为 `P=(2pt,pt²)`、切线为 `y−tx+pt²=0`，其中 `t∈R`。代入分别得到 `(y−2pt)²=0` 和 `(x−2pt)²=0`；`t=0` 时分别为 `x=0` 和 `y=0`。不扩展平移、旋转、左/下开口、其他圆锥或一般焦点弦。

标准式与切线定义参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)；参数化、切线方程与二重根验证由项目推导。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，不声称完成学科人工审核或中国教材映射。

专属懒加载 SVG 支持方向及 `p=1…5` 交互；进度映射 `t=−1.5…1.5`，仅为演示范围，不限制公式的 `t∈R`。模型包含 20 项测试、组件 4 项测试；方向切换、切点/切线、顶点、控件、练习和窄屏键盘访问均有覆盖。严格 TypeScript、根路径 Production 构建、全量 Vitest **217 文件/1272 项（1272/1272）**、专题本地 Chromium **7/7**、最终构建完整 Production 预览 Chromium E2E **519/519** 均通过。既有 Zod 注释提示和 >500 kB 分块警告仍在；真机触控、读屏与人工学科审核未完成。

注册表 **121 个唯一主题 ID**、高中数学 **37 条**。内容覆盖索引核对为 **114/121**，尚缺 7 个历史 ID；此前若干历史条目仅有段落而未实际列入结构化表，本次一并补入并按实际表项统计。

源码构建提交 `1a8bff7f48601ab8e6b946a4ff0b8455e1786c68` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare 控制台选择 **Production**，直接上传根路径构建 195/195 文件；项目概览显示 **Production**、分支 `main`，部署 ID `29249fc2-d0a3-4ceb-8b02-a9703d1775d2`，详情状态 `success`。直接上传的部署元数据未显示源码提交，构建提交单独记录，不冒称部署元数据。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)；部署别名：[链接](https://29249fc2.mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)。线上 Chromium 专项：正式域名 **7/7、0 失败**，部署别名 **7/7、0 失败**。两端以下三项 GET 分别均为 **HTTP 200**，每项 SHA-256 均与本地构建匹配：`index.html` `86eb1e835ab2909fcdb341948ab2d2dd6abda7d9c56a8e1865ce5d4bc7f24b75`；`assets/index-CrurM-06.js` `95d7aeb2e0cb5d1a0d764e436ca9cb6b4418001fb3c9dd93292b8505663c23f5`；`assets/ParabolaTangentAnimation-B2feXm1L.js` `5f56c63fafad01b42f716a4fe4884b5c0fd82e86b3a9875d20d1eb5b177b5213`。

## 最新 Production 草稿专题覆盖记录：原点顶点标准抛物线通径长度

新增 `senior-parabola-latus-rectum`，范围限于原点顶点、坐标轴平行、正向开口的 `y²=4px` 与 `x²=4py`（`p>0`）。焦点分别为 `(p,0)`、`(0,p)`；通径线分别为 `x=p`、`y=p`，代入方程得到端点 `(p,±2p)`、`(±2p,p)`，长度均为 `4p`。来源 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola) 支持通径定义和标准位置；端点与长度是本项目的代入推导。主题仍为 `draft`、`lastReviewed=null`，不宣称中国教材映射或人工学科审核。

覆盖核验：Vite 注册表 **120/120 个唯一 ID**，其中高中数学 **36 条**；本覆盖归档新增本专题后为 **113/120**，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、Vitest **215 文件/1247 项（1247/1247）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **512/512**、根路径构建均通过；保留既有 Zod 注释提示及 >500 kB 分块警告。

源码提交 `ef558f0dba9401b35a258ed4f148f4ee85cfd20b` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 已核对一致。Cloudflare 控制台选中 **Production** 直接上传根路径构建，194/194 文件上传成功；项目概览显示环境 **Production**、分支 `main`、部署 ID `b9ce8b0e-8197-42f8-9cea-33d2966552a3`。直接上传的部署元数据未显示源码提交，因此源码构建提交单独记录为 `ef558f0`，不将其冒充 Cloudflare 所列提交。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)；部署别名：[链接](https://b9ce8b0e.mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)。正式域名与部署别名线上 Chromium 专项分别 **6/6、0 失败**。两端 HTML、入口 JS、专题动画 JS 六次 GET 均 **HTTP 200**，SHA-256 与本地 Production 构建逐项匹配：`index.html` `3cf5feec6182f16ea0e5ef839b52e139c2d0206a214a09839fbe6511ef6543f3`；`assets/index-BteJIf36.js` `d363b7a52cc935d25d313de946544918356ab967d6d8bf91a6c10f9b16abe6f4`；`assets/ParabolaLatusRectumAnimation-obpPgYs1.js` `2722dde8accf899e59d058644f42ebb7287d8ecb9ef505a67b5acf3b1d3cb40b`。

## 最新 Production 草稿专题覆盖记录：椭圆焦点—准线距离比与离心率

新增 `senior-ellipse-focus-directrix-eccentricity`，只讨论原点中心、坐标轴平行的非圆标准椭圆，`a>b>0`、`c²=a²−b²`、`e=c/a∈(0,1)`。水平椭圆焦点 `(±c,0)` 配对准线 `x=±a²/c=±a/e`；竖直椭圆交换坐标，准线为 `y=±a/e`。必须把每个焦点与同侧对应准线配对，垂足距离为 `PD`，并验证 `PF/PD=e`。圆因 `e=0` 而无有限 `a/e` 准线；平移/旋转、极坐标、其他圆锥曲线及轨道力学均排除。

水平右焦点 `F=(c,0)` 与准线 `x=a/e` 的证明：椭圆上 `x≤a`，且 `y²=(b²/a²)(a²−x²)`，故 `PF²=(x−c)²+y²=(ex−a)²`。由于 `0<e<1` 且 `x≤a`，`PF=a−ex=e(a/e−x)=e·PD`。左侧与竖直情形由对称和交换坐标得到。一般焦点—准线离心率定义及标准椭圆准线关系参考 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)；`PF/PD=e` 与椭圆范围参考 [OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)。具体坐标推导和算例由项目完成。

覆盖核验：Vite 注册表 **119/119 个唯一 ID**，其中高中数学 35 条；本覆盖归档当前覆盖 **112/119**，仍未列入 7 个既有 ID。验证：严格 TypeScript、全量 Vitest **213 个文件/1235 项（1235/1235）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **506/506**、根路径 Production 构建均通过；既有 Zod 注释提示和 >500 kB 分块警告仍在。项目注册表 **119 个唯一主题 ID**，高中数学 **35 条**；结构化内容覆盖 **112/119**，仍有 7 个既有 ID 未列入索引。

源码提交 `ff5c103e4a278e056b46517800847faaecc39f36` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 部署为 **Production**、分支 `main`、Source `ff5c103`，部署 ID `2655719f-dd33-426d-ab2b-c67ec60f1d9f`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)；部署别名：[2655719f.mathphysics-3d.pages.dev](https://2655719f.mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)。正式域名与别名线上 Chromium 专项各 **6/6、0 失败**。两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：HTML `d62d3bcd925012f5a226d941fc17882bb3ae6968ebb6a93abdd88c4ae6cf2ea8`；入口 JS `ab688fad34cc3fc5c7938f0507a60f7727af57f3366dbd7857cba089209dffd1`；专题动画 JS `247e412688e97af70e2bb7774a7d3a5c8c304607939c05a06256c7384512ddc8`。
## 前一 Production 草稿专题覆盖记录：双曲线焦点—准线距离比与离心率

新增 `senior-hyperbola-focus-directrix-eccentricity`。范围仅限原点中心、坐标轴平行的水平/竖直标准双曲线：`PF/PD=e=c/a>1`，水平准线 `x=±a²/c=±a/e`，竖直准线 `y=±a²/c=±a/e`。分支焦点和准线须配对；本专题证明右支，再由对称与交换坐标覆盖其他方向和分支。来源：[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)、[OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)、[OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)。主题保持草稿，教材模块/年级映射与学科审核待核；不纳入极坐标、平移/旋转或轨道力学。

覆盖核验：Vite 注册表 **118/118 个唯一 ID**，高中数学 34 条；结构化覆盖索引本条加入后为 **111/118**，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、Vitest 211 文件/1227 项（1227/1227）、本地专题 E2E 6/6、完整根路径 Production 预览 E2E 500/500、根路径 Production 构建通过；保留既有 Zod 注释提示和 >500 kB 分块警告。

源码提交 `ffe61bda8f2f0ad6a2fd2101fe026f9464313bc9` 已推送授权公开 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `ffe61bd`、部署 ID `3c1b4f39-baad-4bef-b784-6eb9a460adcd`。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)；部署别名：[链接](https://3c1b4f39.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)。两端线上 Chromium 专项各 6/6、0 失败；两端 HTML、入口 JS、动画 JS 六次 GET 均 HTTP 200 且 SHA-256 匹配本地 Production 构建：HTML `e0868a5e4eabd33b8a7e8ef0f762e5319209d619bb158442abb43c5a38f00d69`；入口 JS `9e5c91536993df9a25c2740a1867cdadbc5c3170ff6c78f166f8b4a0495eb15f`；专题动画 JS `42f33640417a30c32276388b7dd2a8d23f1a320244e23079ad138504ce90a482`。

## 最新已发布 Production 草稿专题覆盖记录：原点中心标准双曲线离心率与半轴比

新增 `senior-hyperbola-eccentricity`。范围限定为原点中心、实轴/共轭轴平行坐标轴的水平或竖直标准双曲线。由 `c²=a²+b²` 与 `e=c/a` 得 `e=√(1+(b/a)²)>1`，反算 `b/a=√(e²−1)`；数学定义域 `b/a>0`，没有有限上界，动画示例不代表定义域。来源：[OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola) 核对标准式及焦点关系；[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections) 核对离心率定义和 `e>1`。关系式由项目结合来源推导；不声称中国教材映射或人工学科审核，主题保持 `draft`、`lastReviewed=null`。

覆盖核验：Vite 注册表 117/117 个唯一 ID；本覆盖归档新增本条后覆盖 110/117，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、全量 Vitest 208 文件/1215 项（1215/1215）、本地专题 E2E 6/6、完整根路径 Production 预览 Chromium E2E 494/494、根路径 Production 构建均通过；保留既有 Zod 注释提示及 >500 kB 分块警告。

源码提交 `9ecd87fe94632a2c9d15b7c91a2b78ee8035aab0` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `9ecd87f`、部署 ID `fa81c38e-39a9-481f-9f3b-fabf25c2a1b3`，本次上传 121、复用 70。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)；部署别名：[链接](https://fa81c38e.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)。两端线上 Chromium 专项各 6/6、0 失败。两端 HTML、入口 JS、双曲线动画 JS 六次 GET 全 HTTP 200，SHA-256 均匹配本地根路径 Production 构建：`index.html` `eca36f3a42690a21c4d10811f58ffe97d5267242295cd1ec4595d244c0755a2d`；`assets/index-DFxCay23.js` `e63fc404d85156c8444975d943c726d5634844faa094640a57f1f97b34ce515c`；`assets/HyperbolaEccentricityAnimation-BcrfNvDk.js` `2d8a49c5ab5937f6dc1bc067a796d7708288fb50da072160b89365b24560c485`。

## 最新已发布 Production 草稿专题覆盖记录：三次独立公平抛硬币正面次数的累积分布函数

新增 `senior-three-fair-coin-heads-cumulative`。固定三次独立公平抛掷，八个有序等可能结果按正面数聚合为 `P(X=0,1,2,3)=1/8、3/8、3/8、1/8`；CDF `F_X(x)=P(X≤x)` 的分段值为 `x<0:0`、`0≤x<1:1/8`、`1≤x<2:1/2`、`2≤x<3:7/8`、`x≥3:1`。主题保持 `draft`、`lastReviewed=null`；固定算例由项目推导，参考 [Penn State STAT 414 §7.3](https://online.stat.psu.edu/stat414/Lesson07.html)、[OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review) 与 [§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)，不声称教材映射或人工学科审核。

覆盖核验：Vite 注册表 116/116 个唯一 ID，其中高中数学 32 条；本覆盖档案现有结构化条目覆盖 109/116，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、目标 Vitest 5 文件/65 项、全量 Vitest 205 文件/1206 项、本地 CDF E2E 5/5、完整 Production 预览 E2E 488/488 和根路径构建均通过；保留既有 Zod 注释警告及 >500 kB 分块警告。

源码提交 `d4bc255c873655054223f3d66a3d49ac560ffc2d` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `d4bc255`、部署 ID `0cf00f32-56a8-4b2d-a7c5-0069c8f8eb1f`。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)；部署别名：[链接](https://0cf00f32.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)。线上两端专项各 5/5、0 失败；两端 HTML、主 JS、CDF 动画 JS 六次 GET 全为 HTTP 200 且 SHA-256 匹配本地 Production 构建：HTML `184ec2e6b146aa96d2f61cfd6b04028f9e38192d5cc26b3337ab3a0a272a1004`；主 JS `0049b9603593ea3c432cc3700463a571584ff3c213f7a19321e9040286541906`；动画 JS `06495dfdf96621d9bf9776f8f7e30e6cfb1de8e59d7495816790c092bbb170e3`。

## 最新已发布 Production 草稿专题：高中数学三次独立公平抛硬币正面次数的理论方差与标准差

新增 `senior-three-fair-coin-heads-variance`。固定三次独立公平抛掷，正面数 `X=0、1、2、3` 的概率为 `1/8、3/8、3/8、1/8`，均值 `3/2`。平方离差加权贡献 `9/32、3/32、3/32、9/32`，故 `Var(X)=24/32=3/4=0.75`、`σ=√3/2≈0.8660`。`np(1−p)=3/4` 仅用于固定模型的交叉核对；不将理论量当作单次结果，不使用 `n−1` 样本方差。本例由项目推导，参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 与 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。不声称中国教材映射或人工学科审核；主题仍为 `draft`、`lastReviewed=null`。

覆盖核验：注册表为 115/115 个唯一 ID，其中高中数学 31 条；本归档现有结构化条目覆盖 108/115，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript 通过；目标 Vitest 62/62；全量 Vitest 203 文件/1196 项（1196/1196、0 失败）；专题 Production 预览 E2E 最终 5/5，完整预览 E2E 483/483。首轮专题 E2E 4/5，唯一失败因条件文本定位到摘要而非条件卡片；修正后 5/5。根路径 Production 构建通过，保留既有 Zod 注释提示与 >500 kB 分块警告。

源码提交 `5c8d75701d5935f3d4e336c255d68b74c6049d91` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `5c8d757`、部署 ID `5990c19a-2588-4b06-9f5b-b4b78e40056d`。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)；部署别名：[链接](https://5990c19a.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)。两端线上 Chromium 专项各 5/5、0 失败；两端 HTML、入口 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `be376dfb489800a56ed180e27dd8892bddb6b40894939e66e8e9f58f4c54c8cb`；主 JS `96a7b35d0305dd31fbd5670ab4aad2af09bc98d1563ec71b863d99c5bb2baaa0`；动画 JS `1dce50090cd4ff47d013df7bcb1111e01a816eaac886ff3dc39467d30a87a6ab`。

## 最新已发布 Production 草稿专题：三次独立公平抛硬币正面次数的理论期望值

新增 `senior-three-fair-coin-heads-expected-value`。固定三次独立公平抛掷；正面数 `X=0、1、2、3` 的概率沿用 `1/8、3/8、3/8、1/8`，故 `E(X)=0×1/8+1×3/8+2×3/8+3×1/8=12/8=3/2=1.5`。这表示理论长期平均，不是单次结果；固定值与 `μ=np=3×1/2` 一致。来源：[OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)、[§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)，只用于一般概念核对，不声称中国教材映射或人工学科审核。主题为 `draft`、`lastReviewed=null`。

覆盖核验：注册表 114/114 个唯一 ID，其中高中数学 30 条；本文件结构化记录覆盖 107/114，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、目标 Vitest 59/59、全量 Vitest 201 文件/1188 项（1188/1188、0 失败）、本专题 E2E 4/4、完整根路径 Production 预览 E2E 478/478（0 失败）及根路径 Production 构建均通过。首轮浏览器复测 406 通过、72 失败，原因是旧首页主题数断言；修正后 478/478 全通过。保留既有 Zod 注释提示和 >500kB 分块警告。

源码提交 `c12fd1ad6c7fbffe41f0ddde2b0336d0e3fdefab` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages 项目 `mathphysics-3d` 为 **Production**、分支 `main`、Source `c12fd1a`，部署 ID `e8a2c335-ef6c-4629-a4bc-3dbfcd15dc81`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)；部署别名：[e8a2c335.mathphysics-3d.pages.dev](https://e8a2c335.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)。两端线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建匹配：HTML `366504877eb61138850eb7349ee214a77a195e0a06df65680a9781a5b4386992`；主 JS `99dc97db9fba7624d39dafe961ecc04cbeaa6b753dc27aeaabbfa7e902109c4d`；动画 JS `397c5fe9b63d4a2da241d6234ba5c8f3e037eea83e33fa9706653dfe85f887a3`。

## 最新已部署 Production 草稿：高中数学两次独立公平抛硬币正面次数的方差与标准差

新增 `senior-two-fair-coin-heads-variance`：固定 `n=2、p=1/2` 的两次独立公平抛掷，样本空间 `Ω={HH,HT,TH,TT}`。正面数 `X=0,1,2` 的概率为 `1/4、1/2、1/4`，`E(X)=1`；`Var(X)=Σ(x−1)²P(X=x)=1/4+0+1/4=1/2`，`σ=√2/2≈0.7071`。结果为理论分布量，不是实测投掷或单次结果，不推广其他参数。方差定义参考 [OpenStax §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，固定次数独立二项模型参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。主题保持 `draft`、`lastReviewed=null`，不声称中国教材映射或人工学科审核。

覆盖核验：Vite 注册表为 113/113 个唯一 ID，其中高中数学 29 条；本文件结构化记录新增本专题后覆盖 106/113，仍有 7 个既有 ID 未列入：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、核心 Vitest 51/51、专题 E2E 5/5、全量 Vitest 199 文件/1182 项（1182/1182、0 失败）、完整 E2E 474/474（0 失败）及根路径 Production 构建通过。旧首页目录断言曾使用 112/28，已更新为 113/29；保留既有 Zod 注释提示和 >500kB 分块警告。

源码提交 `865ef757ee5d38973f9ebb4978337b4bcdf2b8bc` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `865ef75`、部署 ID `e5d495c2-210d-4fe7-a82b-258c34eda9db`。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)；[部署别名](https://e5d495c2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)。两端线上 Chromium 专项各 5/5、0 失败；HTML、主 JS、方差动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建匹配：HTML `5817fdb174c92c111afbfaad67eb44ba4f9616a64797655230c2dc82c0d43b31`；主 JS `7332eddfbfd619ba19d77b54172ce63e9719d14e6cbd5130afc9584f94a9004e`；动画 JS `1271d39a8e3802d913bcd19b9ff9d8c3cf1ee46fcc448df12c163d96e4d4d010`。

## 前一已部署 Production 草稿：高中数学 3 红 2 蓝无放回抽 2 球的红球数方差与标准差

新增 `senior-hypergeometric-urn-red-count-variance`：固定 3 红 2 蓝总体，均匀无放回抽 2 球；红球数分布保持 `P(X=0,1,2)=1/10、6/10、3/10`，`E(X)=6/5`。三项平方离差加权贡献为 `36/250、6/250、48/250`，因此 `Var(X)=9/25=0.36`、`σ=3/5=0.6`。来源：[OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 与 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)，只核对一般公式与无放回抽样语义；不声称中国教材映射或人工学科审核，主题保持 `draft`、`lastReviewed=null`。

覆盖核验：Vite 注册表为 112/112 个唯一 ID，其中高中数学 28 条；本文件“当前结构化记录”表新增本行后为 105/112，仍有 7 个既有 ID 未列入：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、目标测试 5 文件/60 项、Vitest 197 文件/1174 项、根路径 Production 构建、完整 Production 预览 E2E 469/469、本地专题 E2E 4/4 通过；主题仍为草稿，构建保留既有 Zod 注释提示和 >500kB 分块警告。

源码提交 `9cf4a9b16b5f5e01789a5d8fcd5851fb022e5b11` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `9cf4a9b`、部署 ID `3fbea49c-5db7-49a9-a43b-56f24c96d27d`。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)；[部署别名](https://3fbea49c.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)。两端线上 Chromium 专项各 4/4、0 失败；HTML、主 JS、动画 JS 六次 GET 均 HTTP 200 且 SHA-256 与本地根路径 Production 构建匹配：HTML `5d2a69acc00bc13374bcba73d93b8ec1aa11d0a63a7b6da3861dff947ff23fde`；主 JS `79deb3f0ed1a20d357e19209890dc312edb8c88912b6739e66a861a4cada725a`；方差动画 JS `8e41659994f2d54ac427a4d474f74f5d41348ca28384732a66fb72ab850c4e86`。

## 前一批 Production 草稿：高中数学无放回抽球的红球数期望值

新增 `senior-hypergeometric-urn-red-count-expected-value`：固定 3 红 2 蓝，均匀无放回抽 2 球，红球数 `X` 取 `0、1、2`，概率分别为 `1/10、6/10、3/10`。因此 `E(X)=ΣxP(X=x)=6/5=1.2`，与超几何均值 `nK/N=2×3/5` 一致。`1.2` 是长期理论平均，不是一次抽取可出现的红球数；不拓展总体参数、方差或标准差。概念来源为 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 与 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)，不用于证明中国教材映射或人工学科审核。

覆盖核验：Vite 注册表 111/111 个唯一 ID，其中高中数学 27 条；本文件结构化记录表新增本行后为 104/111，仍缺 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、Vitest 195 文件/1165 项、根路径 Production 构建、完整生产预览 E2E 465/465、本专题本地 E2E 4/4 通过。主题保持 `draft`、`lastReviewed=null`；构建保留既有 Zod 注释位置及 >500kB 分块警告。

源码提交 `5eb7a2a79c09077a82a386b6005fbd8bcbd2f9e6` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、`main`、Source `5eb7a2a`，部署 ID `b34a0bc5-3a45-41d1-b84c-f599d2e0492e`，上传 115 项、复用 66 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)；[部署别名](https://b34a0bc5.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)。两端线上专项各 4/4、0 失败；HTML、主 JS、动画 JS 六次 GET 全部 HTTP 200 且哈希匹配本地 Production 构建：HTML `e4a26067d2427efabdb251052ee931ec9125ce5e561037b7b1b28762826c927d`；主 JS `b5fc923ec0da846efefb3fcb46b97c948fbde00601e2cfaf99e8dfb0e2492aa9`；动画 JS `19f9a485d2e2b4fff0ca9241bf6c2fe654db7f3a310f4578eac7d009b07660f5`。

## 最新已发布草稿：高中数学椭圆离心率与扁圆程度

新增 `senior-ellipse-eccentricity`：仅讨论中心在原点、长轴水平的标准椭圆 `x²/a²+y²/b²=1`，`0<b≤a`，焦点为 `(±c,0)`。半轴关系 `c²=a²−b²` 与离心率定义 `e=c/a` 给出 `e=√(1−(b/a)²)`，因此 `0≤e<1`；圆时 `b/a=1`、焦点重合、`e=0`。专属动画逐步改变轴比并显示焦点、焦距和离心率；不扩展到其他圆锥曲线、准线或轨道力学。

来源：[OpenStax College Algebra 2e §8.1](https://openstax.org/books/college-algebra-2e/pages/8-1-the-ellipse) 核对标准式、半轴与焦点关系；[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections) 核对离心率定义、圆 `e=0` 和椭圆 `e<1`。轴比公式由项目结合半轴关系推导，不将其误作来源原文。主题保持 `draft`、`lastReviewed=null`；中国教材版本/年级映射与人工学科审核未完成。

覆盖核验：Vite 注册表为 110/110 个唯一 ID，其中高中数学 26 条；当前结构化记录覆盖表加入本条后为 103/110，仍有 7 个既有 ID 未列入：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、Vitest 193 文件/1,157 项、根路径 Production 构建、本地专题 Chromium 4/4、完整 Production 预览 E2E 461/461 通过；保留既有 Zod 注释位置及 >500kB 分块警告。

提交 `0e47da622199bb6e2514e2fa43ecf8a7d6c14c07` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`，Source `0e47da6`，部署 ID `b7bfe462-5413-43de-8326-ffc9914079b9`，上传 114、复用 65。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)；部署别名：[b7bfe462.mathphysics-3d.pages.dev](https://b7bfe462.mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)。正式域名与别名线上 Chromium 专项各 4/4、0 失败；HTML、主 JS、椭圆动画 JS 的六次 GET 均 HTTP 200，SHA-256 全部与本地 Production 构建匹配：HTML `5d30d1686a18712820027e09d265047f202bca0ed274aa98175668a9add1ab1f`；主 JS `7f3833467a103d894e7bc8370a866a7c76042c9248446dcfbc4228a5779e0b25`；动画 JS `b0ef5c620f4a581880e1a05e0bc5b2056998d2662e035521d6079cf651f9bf71`。

## 最新已发布草稿：高中数学 3 红 2 蓝无放回抽 2 球的红球数超几何分布

新增 `senior-hypergeometric-urn-red-count`。袋中固定 3 个可区分红球、2 个可区分蓝球，均匀无放回抽 2 球；以无序球对构成 `C(5,2)=10` 个等可能结果，令 `X` 为红球数，`P(X=x)=C(3,x)C(2,2−x)/C(5,2)`（`x=0,1,2`）。计数为 `1、6、3`，概率为 `1/10、6/10、3/10`。该随机变量分布与原有有序条件概率主题不同，不互相替代。

来源：[OpenStax Introductory Statistics 2e §4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution) 与 [Penn State STAT 414 Lesson 7 §7.4](https://online.stat.psu.edu/stat414/Lesson07.html)，用于核对无放回抽样、关注群体个数及组合计数结构。网页文本抽取没有保留通用 PMF 公式；本例公式由固定样本空间组合计数独立推导。主题保持 `draft`、`lastReviewed=null`，不声称教材映射或人工学科审核完成。

覆盖核验：Vite 实际注册表 109/109 个唯一 ID，其中高中数学 25 条；“当前结构化记录”表增加本行后为 102/109，仍未列出 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、Vitest 191 文件/1148 项、根路径 Production 构建、本地主题 Chromium 专项 4/4、完整 Production 预览 E2E 457/457 通过；保留既有 Zod 注释位置及 >500kB 分块警告。

源码提交 `962a0764fd0a14aeb3b3e709f508a5e8a900f5b1` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 已部署为 Production、分支 `main`、Source `962a076`，部署 ID `f0a54434-12fb-458d-9470-12d5a8130716`，上传 112 项、复用 65 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count)，[部署别名主题页](https://f0a54434.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count)。正式域名及部署别名线上 Chromium 专项各 4/4 通过、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200 且与本地 SHA-256 匹配：HTML `c51a1450d30d3b33a288094c436d371d59a0a246935389bbd1ca06b2bd5c2452`；主 JS `249bb880bd318b969d40b680245e2664a88a5ee6dc57f9d211da930de4b90bb1`；动画 JS `3ed7f55d1f624a87b53dc5e7a29a97dd73f3bd4b6f3446bda1d851126ff78cc8`。

## 前一已归档草稿：高中数学公平硬币第二次出现正面的负二项等待分布

新增 `senior-negative-binomial-second-head`。固定独立公平硬币 `r=2、p=1/2`，令 `N` 为第二次正面所在的抛掷编号；`P(N=n)=C(n−1,1)(1/2)^2(1/2)^(n−2)=(n−1)/2^n`（`n≥2`）。对整数 `m≥0`，`N>m` 表示前 `m` 次中有 0 或 1 个正面，故 `P(N>m)=[C(m,0)+C(m,1)]/2^m=(m+1)/2^m`，`P(N≤m)=1−(m+1)/2^m`。动画窗口 `n=2…7` 的质量总和为 `15/16`，`N>7` 的无限尾部为 `1/16`。不把试验编号变量误写成第二次成功前失败次数，也不声称课程映射完成。

公式定义、独立 Bernoulli 条件与试验编号 PMF 参考 [Penn State STAT 414 Lesson 11 §11.4](https://online.stat.psu.edu/stat414/Lesson11.html)；组合计数证明及“试验编号/成功前失败次数”两种参数约定参考 [Siegrist / LibreTexts §11.4](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)/11%3A_Bernoulli_Trials/11.04%3A_The_Negative_Binomial_Distribution)。

覆盖核验：Vite 实际注册表 108/108 个唯一 ID，其中高中数学 24 条；“当前结构化记录”表增加本行后为 101/108，仍未列出 7 项：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript、全量 Vitest 189 文件/1141 项、根路径 Production 构建和完整 Production 预览 E2E 453/453 通过；专题专项 5/5。源码提交 `ba246c9c94db25702239d70e9c088684e8fb228a` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 已部署为 Production、分支 `main`、Source `ba246c9`，部署 ID `76c6d84e-2858-441e-bb8c-e3894df1d2a2`，本次直接上传 112 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)，部署别名主题页：[76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)。正式域名与部署别名线上 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、负二项动画 JS 共六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建匹配：`index.html` `91bd95e6b61793b6a923f716be99a9789c6a8804eb9608dc7fc93bb30593ca46`；`assets/index-DvPNBDWM.js` `110ac1413b268e34b855af44c9dbf1ee9e3ffa5a9e00b54ab1f1c8f22064c5eb`；`assets/NegativeBinomialSecondHeadAnimation-DEZfLofu.js` `aca5f1ec63e7858244d209e83056158f84e58fb63481b01cb4e74390208a6df7`。

## 前一已归档草稿：高中数学公平硬币首次出现正面的几何分布

新增 `senior-geometric-first-head`。令 `T` 为首次出现正面的抛掷编号（1 起算），公平独立硬币下 `P(T=k)=2^{-k}`（`k≥1`）、`P(T≤m)=1−2^{-m}`、`P(T>m)=2^{-m}`；`m=0` 时尾概率为 1。动画仅展示 `k=1…6` 的前六项，累计 `63/64`，并单独保留 `T>6` 尾部 `1/64`。不要把显示窗口当作完整有限支持集，也不要把从 0 起算的失败次数当成同一变量。

来源：[OpenStax Introductory Statistics 2e §4.4](https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution) 与 [Penn State STAT 414 Lesson 11](https://online.stat.psu.edu/stat414/Lesson11.html) 用于核对独立 Bernoulli 条件、首次成功编号及 PMF/CDF。六项样本路径和公平硬币应用是项目自建，不声称教材映射。主题保持 `draft`、`lastReviewed=null`；教材/年级映射、教师/学科人工审核、真机触控和读屏待完成。

覆盖核验：通过 Vite 实际加载 `src/data/topics.ts`，注册表 107/107 个唯一 ID，其中高中数学 23 条。本文件“当前结构化记录”表新增本主题行后为 100/107；无额外或重复 ID，仍未列出 7 条：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。严格 TypeScript 通过；Vitest 187 文件/1134 项全过；根路径 Production 构建通过；完整 Production 预览 E2E 448/448 通过。全量单测首轮 1 文件、1 项失败，旧主题总数断言 106；更新为 107 后复测通过。构建保留既有 Zod 注释位置与 >500kB 分块警告。

Production 与线上证据：源码提交 `b1d110e4b99e922bf47f0a308293f06ffe7ef719` 已推送授权公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 为 Production、分支 `main`，部署 ID `3427c8d2-8f2b-4364-af5f-71fee646f9ab`、Source `b1d110e`，上传 111、复用 64 个，别名 `https://3427c8d2.mathphysics-3d.pages.dev`。正式域名与部署别名线上专项各 5/5、0 失败；两端 HTML、主 JS、几何动画 JS 六次 GET 均 HTTP 200，哈希均匹配本地：HTML `77e092a3b377522c9493134360738cf758a8804eb16c567bf66f56b35d08b71b`；主 JS `8b52bd8a1146b5f66ad5e63b87f1f9674e34b0dae28c33e45f5b0085bb068327`；动画 JS `48b46ac710c705d520af3d506d60b4b7e96ed93569bb2a79d3ee7875a948da3e`。

## 前一已归档草稿：高中数学三次独立公平抛硬币正面次数的二项分布
新增 `senior-three-fair-coin-heads-binomial`。固定 `n=3、p=1/2`，8 个等可能有序结果为 `HHH、HHT、HTH、THH、HTT、THT、TTH、TTT`，每项概率 `1/8`。令 `X` 为正面次数，`X=0,1,2,3` 的分组计数为 `1,3,3,1`，概率为 `1/8、3/8、3/8、1/8`，且 `P(X=k)=C(3,k)(1/2)^3`。这是固定参数的二项分布归档，不是已有独立事件主题的 A/B 交集或条件概率复述。

来源 [OpenStax Introductory Statistics 2e §4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 与 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 仅用于一般定义和独立 Bernoulli 前提核对；完整枚举、计数、概率与动画为项目自建，不声称教材或年级映射。主题为 `draft`、`lastReviewed=null`；教师/学科审核、真实触控与读屏待完成。

覆盖核验记录：使用 Vite 实际加载 `src/data/topics.ts`，确认注册表为 106 个唯一主题 ID，其中高中数学 22 条；本文件“当前结构化记录”表加入本行后共 99/106 条，仍未列出 7 条：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。因此不宣称整张明细表与注册表 106/106 一一覆盖。专题 E2E 4/4、目标单测 34/34、严格 TypeScript（tsc）通过；最终 Vitest 185 个文件、1127/1127 通过，根路径 Production 构建通过；完整 Production 预览 E2E 443/443 通过（先于后加的标签布局断言），随后含真实文本框不重叠断言的专题复测 4/4 通过。

Production 发布与线上验证：源码提交 `4bbc40ed082cb6e13f5daeb6a110f5878e8bf494` 已推送至公开 `main`。Cloudflare Pages 项目 `mathphysics-3d`，环境 Production、分支 `main`、部署 ID `6017cb35-f15c-483e-9429-77054b86144e`、Source `4bbc40e`，上传 110、复用 64；[部署别名](https://6017cb35.mathphysics-3d.pages.dev)。正式域名专项首轮 3/4（1 次 `page.goto` 30 秒超时），完整串行复测 4/4；部署别名 4/4。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地 Production 构建匹配：HTML `f3003bff7af4cfbd64a422893c46a95ffcfa0d47b61e58d1d8b539648870cd71`；主 JS `9864b49846e8dfc3badb1d9f5b673c05d2ea324567053caf45b539c24cdd256a`；动画 JS `d1450549354e0fd5098f394488cbcd3a958a2be3a379f89aab74510b94bd0e6a`。此前二次硬币批线上结果保留在下方历史归档。

## 最新草稿：高中数学两次独立公平抛硬币正面次数的二项分布
新增 `senior-two-fair-coin-heads-binomial`。固定 `n=2、p=1/2`，两次独立公平抛硬币的有序样本空间为 `Ω={HH,HT,TH,TT}`，四结果各为 `1/4`。令 `X` 为正面次数，则 `X=0,1,2` 的分组结果分别为 `TT`、`HT/TH`、`HH`，计数 `1,2,1`，概率 `1/4、1/2、1/4`；`P(X=k)=C(2,k)(1/2)^2`。这是离散随机变量的二项分布例子，不是已有独立事件主题的 A/B 交集或条件概率复述。

来源 [OpenStax Introductory Statistics 2e §4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 与 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 仅用于核对二项分布定义和独立性前提；本例是项目自建，不声称教材、模块或年级已映射。主题为 `draft`、`lastReviewed=null`；教材映射、教师/学科审核、真实触控与读屏待完成。

覆盖核验：项目总计 105 条结构化记录，其中高中数学 21 条；源码主题 ID 与本内容覆盖索引实际核对 105/105，无缺项或额外项。严格 TypeScript、Production 构建通过；Vitest 初轮 180 个文件通过、2 个文件失败；1115 项测试通过、3 项测试失败（历史全局计数断言旧 104/20），修正后最终 183 文件、1122/1122 通过；开发模式单项 E2E 4/4。完整 Production 预览 E2E 439/439 通过、0 失败（含本专题 4/4）；正式部署独立状态与线上专项、哈希仍待核验。
部署与线上证据：本地构建源提交 `57e6dff6efe02bdf1c2ba7107fda7afabdec305b` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 按 `main` 执行直接上传，前两次在项目 GET 阶段因网络失败、未创建新部署；第三次 CLI 报告上传 109 项、复用 64 项并返回[部署别名](https://c2f5cb51.mathphysics-3d.pages.dev)。完整部署 ID、管理界面的 Production 状态和提交元数据尚未独立核实：部署列表查询及浏览器刷新因网络失败。独立网页提取（正式站加缓存避让查询参数及部署别名）均显示 105 个知识点和硬币分布目录项；这只是首页内容证据，不等于专题交互测试通过，也不等于逐文件哈希核验。线上 Chromium 专项：正式域名 0 通过、4 失败，别名 0 通过、4 失败；均在 `page.goto` 30 秒加载超时，故功能状态未验证。对两端各 `index.html`、`assets/index-Bz1jDfZl.js`、`assets/TwoFairCoinHeadsDistributionAnimation-C-iC9cZJ.js` 共六次 curl 检查均连接超时，HTTP `000`（非服务器 HTTP 状态），curl 退出码 28，线上 SHA-256 未获得、无法比较；待网络恢复后重测。用于比较的本地 Production SHA-256：HTML `1836db1d0c92dc77cd4e3c14ecb2ac06558ea8b408e84a7df7cecd6241a22625`；主 JS `a5413ea758ff196887a9c08865916880d38ed3fb08ba515042c246c32e3c0e28`；硬币动画 JS `6dbe61f2ace9ee74bfe2c78c237d64b9e63580eb9cd83cad44a192200e41e54e`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的理论方差与标准差
新增 `senior-two-fair-dice-sum-variance`。在两枚相互独立且公平的六面骰模型中，保留 36 个等可能有序结果，和 `S=2,…,12` 的计数为 `1,2,3,4,5,6,5,4,3,2,1`，均值为 `μ=7`。11 个和对应的加权平方差分子为 `25,32,27,16,5,0,5,16,27,32,25`，和为 `210`，因此 `Var(S)=210/36=35/6`、`SD(S)=√(35/6)≈2.415`。数值是项目由既有两骰和分布推导的理论结果，不是实测频率或样本估计；不声称教材原例或中国教材映射。

一般方差与标准差公式参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 及 [Penn State STAT 414 Lesson 24](https://online.stat.psu.edu/stat414/Lesson24.html)，来源仅用于一般公式核对。主题为 `draft`、`lastReviewed=null`；教材/学科人工审核、真机触控和读屏未完成。动画贡献进度按 11 项推进。

覆盖索引已增加该 ID，并与源码核对为 104/104，无缺项或额外项；其中高中数学 20 条。严格 TypeScript 通过；Vitest 181 个文件、1115/1115 项通过；根路径 Production 构建通过；本专题 E2E 5/5 通过。完整 E2E 首轮 376 通过、59 失败，原因是旧首页总数 103 断言；修正后 435/435 通过。早期本专题 E2E 首次 1 通过、4 失败，原因是动画未完成就断言；修正测试等待进度到 100 后 5/5 通过。

源码构建提交 `55103ce194787922276529676065fc9f34512700` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 `dist`，Production、`main`，部署 ID `608abd91-4374-42bd-a58a-9b373a783c01`；上传 108、复用 64。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance) 与[部署别名](https://608abd91.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance)线上专项各 5/5、0 失败。六次 GET（两端各 HTML、主 JS、动画 JS）均 HTTP 200，SHA-256 完全匹配本地：`index.html` `64aca0ff746202f2dc1a792b812640a083b5bafa2f190066e6f608b92045d397`；`assets/index-DrgpHwdq.js` `66c686f132840f06fe8dce73706786c411098a349f4c68881a07e490ff0317d4`；`assets/FairTwoDiceSumVarianceAnimation-mGp790Y6.js` `06bc7714b6bfc637d0a0eb0686b716d62b82ce50c307072bb096055869f4135d`。部署元数据 Source `55103ce`；该构建源提交独立由本地建立，不仅据元数据推断。


## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的期望值
主题 `senior-two-fair-dice-sum-expected-value` 接续既有两骰和离散分布与 CDF，定义 `S=D₁+D₂`，沿用 36 个等可能有序结果。点数和 `s=2,…,12` 的计数 `N_s=(1,2,3,4,5,6,5,4,3,2,1)`，逐项求 `sP(S=s)=sN_s/36`，加权分子合计 252，因此 `E(S)=252/36=7`。该期望值属于两骰点数和，不同于已完成的单骰期望 `3.5`；7 虽为可能和，但不是每次投掷的保证值。
一般离散期望与长期平均解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，36 个两骰有序结果语境参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)。两骰完整加权表由项目对既有分布逐项推导，不将其称为教材原例。主题 `draft`、`lastReviewed=null`；教材模块映射、人工学科审核、真机触控和读屏仍未完成。
验证：全项目 103 条结构化主题、高中数学 19 条；严格 TypeScript 通过，Vitest 179 文件/1104 项通过，根路径 Production 构建通过，本专题 E2E 5/5，完整 Production 预览 Chromium E2E 430/430。Production 已发布：Cloudflare Pages 项目 `mathphysics-3d`，环境 Production、分支 `main`，部署 ID `43a97093-4f4a-44a7-a66e-9239402e1f19`，正式域名 https://mathphysics-3d.pages.dev ，部署别名 https://43a97093.mathphysics-3d.pages.dev 。本次为直接上传，构建源提交单独记录为 `65c7427eee6ddb488129efa7d00a4ec56c286e6a`，不以部署元数据推断源提交。正式域名和部署别名的两骰期望专项 Chromium E2E 各 5 通过、0 失败；两域名上的 HTML、主 JS 和专属动画 JS 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：`index.html` `85c0470aada2604b18c0726eb49648ffbe33a74f5dd6dd2aa9cae658bbd9b347`；`assets/index-DF-f-DiM.js` `270f97ec44d2ad731f2302e8cff150414bc47ac8679b85f6978e177ccbebf437`；`assets/FairTwoDiceSumExpectedValueAnimation-D2atGrVm.js` `744a186c718fcbf99b1246b1b3b9346a29a970f354362e2cb398af913127b30a`。

## 已覆盖并完成 Production 线上验证：高中数学两枚公平六面骰点数和累积分布函数
新增 `senior-two-fair-dice-sum-cumulative`，令两枚独立公平六面骰点数为 `D₁,D₂`，`S=D₁+D₂`，并定义 `F_S(x)=P(S≤x)`。阈值 2–12 对应的累计有序结果数为 `1,3,6,10,15,21,26,30,33,35,36`，精确概率依次为 `1/36,1/12,1/6,5/18,5/12,7/12,13/18,5/6,11/12,35/36,1`。阶梯函数在 `x<2` 取 0、`x≥12` 取 1，非整数输入仍按不等式 `S≤x` 解释。主题只适用于公平且相互独立的两骰模型，不是实测频率或真实投掷结论。来源：[OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)核对一般 CDF 定义，[§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)核对离散分布条件，[OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)核对骰子有序样本空间语境。累计计数为项目枚举推导，来源不提供本主题的完整 CDF 表，也不证明中国教材映射。
主题保持 `draft`、`lastReviewed=null`；学科/教材人工审核、真机触控和读屏未完成。当前 102 条结构化记录、高中数学 18 条。严格 TypeScript、Vitest 177 文件/1095 项、根路径 Production 构建、CDF 本地专项 5/5 和完整预览 Chromium E2E 425/425 均通过。
功能提交 `56a5204a7dc7b90ec718f00b5d1354b2d7c5befe` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `d0f3f3e2-9c60-4a46-8ebf-477ef889adb0`，分支 `main`、源提交 `56a5204`，上传 106、复用 64 个文件。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative) 与[部署别名](https://d0f3f3e2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative)线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、CDF 动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地 Production 构建匹配：HTML `e44b7eb26927b1a9bcd435d8dc79f16a3e1a59512716df7f04e038dafd4421bc`；主 JS `e4dfead1992bf1310b940adb57b43d70caa81b8d77261ef11018eed61c3d99e0`；动画 JS `bc6616057e96dc1f720794a63c4e7837de48af89077ee8029205136711af47bb`。

## 已覆盖并完成 Production 线上验证：高中数学两枚公平六面骰点数和分布
新增 `senior-two-fair-dice-sum-distribution`：对两枚独立公平六面骰，定义 `S=D₁+D₂`，样本空间为 36 个等可能有序结果。点数和 `s=2,…,12` 对应计数 `N_s=(1,2,3,4,5,6,5,4,3,2,1)`，所以 `P(S=s)=N_s/36`；概率总和 `36/36=1`。专属动画呈现 6×6 有序结果表以及和为 2–12 的概率柱。不模拟骰子、实测频率或有限样本统计。数学参考：[OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)、[OpenStax Introductory Business Statistics 2e 第 4 章导言](https://openstax.org/books/introductory-business-statistics-2e/pages/4-introduction) 和 [OpenStax Introductory Statistics 2e §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。来源用于核对一般概念和 36 个有序结果；逐和计数及动画是项目自建，不声称中国教材映射。
主题保持 `draft`、`lastReviewed=null`；课程/学科人工审核、真机触控和读屏未完成。全项目 101 条结构化记录，高中数学 17 条。严格 TypeScript、Vitest 175 文件/1085 项、根路径 Production 构建及完整生产预览 Chromium E2E 420/420 均通过；正式域名与部署别名线上专项各 5/5、0 失败。
提交 `31556f1d8cc5e1e69216aa3f0ce39fb1b1259936` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `5832e32a-bdc5-428b-a174-506fc29ddf3e`，环境 Production、分支 `main`、源提交 `31556f1`。正式页 [主题链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution) 与[部署别名](https://5832e32a.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution)专项各 5/5。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200；SHA-256 全匹配本地 Production 构建：HTML `2a9e31f1b055acae2795dc617f56d43e2a5988e9bd77edfe21747f5dfa2ec7c5`；主 JS `157ea3483b50921defe5537bae4a6bbb9178be5c13a4d953474d29c86ef391f7`；动画 JS `a324ae634c040538a26c2e6ed532b055072599137e0fc1513daeafd4128aab48`。

## 已覆盖并完成 Production 线上验证：高中数学公平六面骰离散随机变量方差与标准差
新增 `senior-die-variance-standard-deviation`：在公平六面骰一次结果分布 `X∈{1,…,6}`、`P(X=x)=1/6`、`μ=3.5` 下，逐项计算平方偏差加权贡献 `Σ(x−μ)²P(X=x)`，得到 `Var(X)=70/24=35/12≈2.9167`，`σ=√(35/12)≈1.7078`。明确方差单位为点数²、标准差单位为点数；数值属于理论分布，不是有限样本估计、实测频率或正态分布结论。一般定义参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；具体公平骰示例由项目自建，不声称中国教材映射。

主题为 `draft`、`lastReviewed=null`；学科/教材人工审核、真机触控和读屏未完成。当前全项目 100 条结构化记录，其中高中数学 16 条。严格 TypeScript、Vitest 173 文件/1075 项、根路径 Production 构建、完整生产预览 E2E 415/415 全通过；正式域名和部署别名线上专项各 5/5、0 失败。
提交 `15466f75819985091421e36079f85f849e316543` 已推送公开 `main`。Cloudflare Pages Production 部署 `161bbb51-38f4-40ea-8085-8d867b768595`，分支 `main`、源提交 `15466f7`，上传 104、复用 63 个资源；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)与[部署别名](https://161bbb51.mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)专项均 5/5。两端 HTML、主 JS、动画 JS 六次 GET 全为 HTTP 200，SHA-256 与本地 Production 构建相同：HTML `18da2ea2e659a0114036595ed8775821f090e1a390f8e73d7b2b5ffdc0aee57e`；主 JS `69e20f0c9e06dda7672a072b87fd703169921447fc8befe652df2196e00e0b1e`；动画 JS `c1b4ded8e0cff5c0646fef65867ebec7f8293c5eac2cfcffd49e0c67fae2af40`。

## 已覆盖并完成 Production 线上验证：高中数学公平六面骰离散随机变量期望值
新增 `senior-die-expected-value`：六种等可能结果 `1,2,3,4,5,6` 构成离散随机变量 `X`，`P(X=x)=1/6`，覆盖 `E(X)=Σ xP(X=x)=21/6=3.5` 的逐项计算。明确 `3.5` 仅是长期理论平均，不是单掷结果，有限次不保证平均值恰为 `3.5`；专属 `FairDieExpectedValueAnimation` 逐项累加理论期望，不模拟随机投掷。定义和解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；公平骰为项目自建示例，不声称中国教材映射。
主题为 `draft`、`lastReviewed=null`；教材/学科审核、真机触控和读屏均未完成。当前全项目 99 条结构化记录，其中高中数学 15 条。严格 TypeScript 通过；Vitest 172 文件、1072/1072 通过；完整生产预览 E2E 410/410 通过、0 失败；正式域名与部署别名专项各 5/5、0 失败。构建保留既有 Zod 注释和大分块警告。
提交 `66274a6f55b2dd736f62cc37da883cb805a0fa0b` 已推送公开 `main`。Cloudflare Pages Production 部署 `ba0f4e95-8243-4463-9674-83fe5e823dbf`，分支 `main`、源提交 `66274a6`，上传 0、复用 166 个资源；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)与[部署别名](https://ba0f4e95.mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)。首次部署 `32fb2854-8744-42c2-a347-b91d14198fac` 状态 Failure（Unknown internal error，失败别名 HTTP 404），核实生产未被替换后重试成功。两端专项各 5/5；HTML、主 JS、动画 JS 六次 GET 全为 HTTP 200，哈希匹配本地 Production 构建：HTML `95592bee34a8b748051d3fd39e0bdddd66b5d61baa3e0391c3c1ba06678c1b0b`；主 JS `43d6239aba67283ec976e68d6c2122a60799a91cc77bb9cf444f58fd75cdc45d`；动画 JS `8f649614d6d76b0d0233e6ecd7434dab061a1f1c13d4dc6ec7e86a36b81e863b`。

## 已发布并核验：独立公平硬币投掷中的独立事件
新增 `senior-independent-events-coin-tosses`：两个独立、公平的有序硬币结果组成 Ω={HH,HT,TH,TT}，展示首掷正面 A、次掷正面 B、交集及概率；与 3 红 2 蓝无放回例子作有限对照。公平性与独立性为模型前提，不代表实物实验已验证；不扩展偏币、相关投掷、多次试验或统计推断。数学依据：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)、[§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) 与 [§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability)。来源用于核对样本空间、独立判据与乘法规则，不证明中国教材年级映射；A/B 组合为项目自建例子。
主题保持 `draft`、`lastReviewed=null`；教材版本/年级映射、教师或学科人工审核、真机触控及读屏检查未完成。全项目 98 条结构化记录，其中高中数学 14 条。最终严格 TypeScript、Vitest 171 文件/1069 项、根路径 Production 构建和完整生产预览 Chromium E2E 405/405 通过。本专题基础线上专项正式域名与别名各 6/6；后续键盘/窄屏专项 4/4，覆盖多视口与键盘控件，不改数学内容。
功能提交 `df08684` 与键盘/窄屏回归提交 `7b55bff` 均已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。最新 Cloudflare Pages Production 部署 ID `3e109613-c443-4b3d-987e-9de4e5d91176`，环境 Production、分支 `main`、部署标记 `7b55bff`；回归批次未改应用 bundle，上传 0、复用 165 个资源。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses) 与[最新部署别名](https://3e109613.mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses)基础+键盘/窄屏线上专项各 10/10。两端 HTML、主 JS、动画 JS 均 HTTP 200，SHA-256 与本地构建一致：HTML `521a98e8c07e7fadd2a01c5f4e64d6d5232266dd801d35d4fc2134182d3eeb15`；主 JS `7b689ffdf07dc87f9a3c4016ad23ff31d24685c6d9d10455c00e3a4e34ad999d`；动画 JS `9f9f39316092f0d37efa1e17a5dde07c567469476d855663f9ed6b78ea14ccf5`。构建保留既有 Zod 注释和大分块警告。

## 已发布并核验：高中数学无放回抽球条件概率
新增 `senior-conditional-probability-urn` 与专属主题内容：固定 3 个可区分红球、2 个可区分蓝球，随机依次不放回抽取；在 20 个等可能有序结果中，首红条件空间有 12 项、首红次蓝有 6 项，条件概率为 `6/12=1/2`；改为首蓝条件空间 8 项，其中 2 项为次球蓝，概率 `1/4`。边界明确指出均匀随机抽取前提、无放回导致样本组成改变、项目示例并非来源原例；不扩展其他球数/机制，未完成中国教材模块和年级映射。
OpenStax Introductory Statistics 2e §§3.1、3.3 用于核对条件概率定义、条件空间缩小与乘法规则，项目自行推导 3 红 2 蓝计数。主题仍为 `draft`、`lastReviewed=null`，人工教材映射、学科审核、真机触控与读屏未完成。项目当前有 97 条结构化记录，其中高中数学 13 条；覆盖表行数已更新至 97，但本次不宣称源码注册表与全表完成 97/97 一对一复核。
本地严格 TypeScript、Vitest 169 文件/1064 项、根路径 Production 构建、新主题专项 5/5、完整根路径预览 Chromium E2E 395/395 通过；仅保留既有 Zod 注释和大分块警告。功能提交 `cf86b05eb5a04449f963fa308a42ed3840dbd87a` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `2313cb7b-1ddd-4d65-b678-1813a2155ad5`，分支 `main`、源提交 `cf86b05`；正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)，[部署别名主题页](https://2313cb7b.mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)。两端线上 Chromium 专项各 5/5 通过、0 失败；HTML、主 JS、条件概率动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建一致：HTML `d192677d363819ebf17a25a5cf33a7dc940db9a7601d21a651278842cefb0f56`；主 JS `82e22f397be5d2d23c67642caf53ba559af0d1d948f5ef6d0fd9aa21f700c02c`；动画 JS `63304bd5c3ffaad005af1fcae0ecdb74367a1374a2964983c03d6af407adea0f`。表格目前 97 行，但没有宣称源码注册表与全表 97/97 一对一核验。

## 已归档并发布：高中数学两事件的并与概率加法
新增 `senior-die-union-probability`：一次公平六面骰的四组 A/B 预设，覆盖互斥非互补、互补、交集 `{4,6}` 和空 A；同时呈现一般并集概率公式、事件集合与逐结果理论枚举。仅公平等可能时用有利结果数除以 6；不扩展偏骰、条件概率、独立性或多次投掷。来源：[OpenStax Introductory Statistics 2e §3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 与 [§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)，不用于中国教材映射。
主题仍为 `draft`、`lastReviewed=null`；中国教材映射、学科人工审核、真机触屏和读屏未完成。当前共 96 条结构化记录，其中高中数学 12 条。严格 TypeScript 检查、Vitest 168 文件/1060 项、根路径 Production 构建、新专题开发预览 Chromium E2E 6/6、完整生产预览 E2E 386/386 均通过；构建仍有 Zod 注释和大分块警告。
功能提交 `2f47402fa7f39e25e29f8b692dd4db84d3b46021` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages **Production** 部署 ID `f5460449-cf01-4b0d-9994-508719df39b1`，分支 `main`、源提交 `2f47402`，共 163 项资源：上传 99 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)；[部署别名主题页](https://f5460449.mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)。正式域名和别名的线上 Chromium 专项各 6/6 通过、0 失败；两端 HTML、主 JS、并事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `fdcd16e6d72e1ba7fba28fb0a50b92ee4e64c97f45367ff1b4c54348c8f90e8e`；主 JS `ebcc95f67cbcd454264ca9b847e5d48e323ff96f42d7c5b04a6829037f301318`；动画 JS `f29bdfe6e0a50de116de63ad8517231d6d864ac4a7e5e1e6f0981ae9b82c0613`。
## 最新键盘回归批次：高中数学互补事件主题键盘与窄屏回归（已提交、已推送、已部署并完成 Production 线上验证）
仅新增 `e2e/senior-complementary-events-die-keyboard.pw.ts`，共 4 项：320px 页面无横向溢出、动画区键盘双向滚动与 Tab 顺序；用 Home/ArrowRight/End 验证阈值 1/2/6、补事件概率及六结果互斥覆盖；360px 进度键盘与图形当前结果；Enter/Space 播放暂停、速度修改及键盘重置。未修改应用实现、数学内容、公式、课程映射或审核字段；主题仍为 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控与读屏仍待核。
此前专题生产预览专项 4/4 通过；本批严格 TypeScript、Vitest 166 文件/1043 项通过，根路径构建通过。一次全量生产预览 Chromium 运行报告 377 项通过、3 个旧固体压强测试失败，原因不明/可能为运行时与构建并行干扰；构建结束后不与构建并行的完整生产预览复测为 380/380 通过、0 失败，均为真实记录。源码注册与内容覆盖索引当前核对 95/95；项目当前 95 条结构化记录，其中高中数学 11 条；仍保留构建警告。功能测试提交 `b74b4982d4d049d93d581cfb159d38ca6e2015f3` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production（`main`）部署 ID `e7e41d80-1951-4a6e-a87b-4ef6316da012`，源提交 `b74b498`，162 个资源上传 0 个、复用 162 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://e7e41d80.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址线上 Chromium 键盘/窄屏专项各 4/4 通过、0 失败；两端 HTML、主 JS、补事件动画 JS 六次 GET 均 HTTP 200，原始 SHA-256 与本地一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。
## 最新批次：高中数学互补事件与补事件概率（已发布并完成 Production 线上验证）
新增 `senior-complementary-events-die` 与专属 `ClassicalProbabilityComplementAnimation`：只讨论一枚公平六面骰的一次投掷，Ω={1…6}，k∈{1,…,6}，A={x≥k}、Aᶜ={x<k}，A∩Aᶜ=∅、A∪Aᶜ=Ω；P(A)=(7−k)/6、P(Aᶜ)=(k−1)/6=1−P(A)，默认 k=5，k=1 为空补事件。等可能计数仅适用于公平骰，补事件恒等式一般概率模型也适用；不覆盖偏骰、条件概率、多次投掷、独立性或复合试验。来源：[OpenStax College Algebra 2e §9.7](https://openstax.org/books/college-algebra-2e/pages/9-7-probability)（文字支撑补事件与总概率，文本提取不显示公式，标准式据文字推导）及 [OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)（公平骰与等可能计数）；均不用于中国教材年级映射。主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科人工审核、真机触控与读屏检查待完成。

源码注册与内容覆盖索引当前核对 95/95；全项目 95 条结构化记录，其中高中数学 11 条。最终修正文案后严格 TypeScript 通过；Vitest 166 文件、1043/1043 项通过；根路径构建、完整生产预览 Chromium E2E 376/376、新专题 6/6 均通过。前轮 6 项旧测试失败系错误数值替换（小数乘法、压强、电能、声强、液体压强练习），校对公式后恢复正确测试值，未改旧实现。构建保留 Zod 注释位置警告及 >500kB 分块警告。功能提交 `27d31f70686a9a116232a3815dd5cdb1e5a06db2` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 正式 Production（`main`）部署 ID `77cfa8af-e9e5-4da6-a7c0-a14aabf0883a`，源提交 `27d31f7`，162 个资源中上传 99 个、复用 63 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://77cfa8af.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址 Chromium 专项各 6/6、0 失败；两端 HTML、主 JS、补事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均与最终本地构建一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。下一批为补事件主题的键盘、窄屏专项增强。

## 已发布并完成 Production 线上验证：高中数学古典概率
新增 `senior-classical-probability-die`（`src/data/senior-math/classical-probability.topic.ts`）：只讨论一枚公平六面骰的一次投掷，Ω={1,2,3,4,5,6}，A={x∈Ω:x≥k}，k∈{1,…,6}。当且仅当结果等可能时使用 P(A)=|A|/|Ω|；例如 k=5 时 A={5,6}，概率为 2/6=1/3。动画逐项显示理论样本点而非实测频率，不覆盖偏骰、复合事件、条件概率、独立性或统计推断。来源：[OpenStax Introductory Statistics 2e §3.1 Terminology](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)，用于核对概率定义，不用于中国教材年级映射。主题为 `draft`、`lastReviewed=null`，教材映射与教师/学科审核待完成。

源码注册与内容覆盖索引核对 94/94；当前全项目 94 条记录，其中高中数学 10 条。严格 TypeScript、Vitest 165 文件/1033 项、根路径构建、本地概率专项 6/6、完整生产预览 E2E 370/370 均通过。功能提交 `c4995c58391d2e97b81a1d2b98033bd982ef36d5` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并部署至 Cloudflare Pages Production（分支 `main`）。部署 ID `aab8d913-9cf2-4410-ae00-545aca111d7e`，源提交 `c4995c5`，部署别名 `https://aab8d913.mathphysics-3d.pages.dev`；本次部署资源 97 个，其中复用 63 个、实际传输 34 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die](https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)；[部署别名主题页](https://aab8d913.mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)。正式域名和部署别名的线上 Chromium 概率专项各 6/6 通过、0 失败。两端 HTML、主 JS、概率动画 JS 的六次 GET 全部 HTTP 200，SHA-256 均与本地 Production 构建一致：HTML `5dc275393e00f85dfb0816cad2160203726385a7d8d73a66914bc385f7722861`；主 JS `6f7d2ae6d62477ce3f0871aa6e65dc0629f0caac8672917267c77cced1a6a14d`；概率动画 JS `507883d4cc44b2a99a78c1bfb5a15aa2275b3a91168f4d72b51a6b6e454adc31`。

## 已发布并完成 Production 线上验证：二次函数导数专题键盘回归
仅新增 `e2e/senior-quadratic-secant-tangent-derivative-keyboard.pw.ts` 三项测试：核对真实 Tab 次序、步长从负侧跨过 0 至正侧时的差商、割线与 Q 点及 SVG 可访问说明联动；检查 360px 窄屏横向查看、播放暂停、速度、进度与重置。未改应用实现、数学内容、公式、课程映射或审核字段；主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控及读屏仍待完成。

严格 TypeScript 检查通过；Vitest 163 文件、1022/1022 项通过；根路径 Production 构建通过；本地键盘专项 3/3、完整根路径生产预览 Chromium E2E 364/364 通过。构建保留既有 Zod 注释及大分块警告。已推送至 `main`，并部署至 Cloudflare Pages Production（`main`）：部署 ID `6e5582df-e744-4f6d-98b8-7e6e9219d74d`，别名 `https://6e5582df.mathphysics-3d.pages.dev`，源提交 `5686f67`；本次上传 0 个文件、复用 159 个。正式域名 `https://mathphysics-3d.pages.dev` 与部署别名各运行键盘专项 3/3 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次浏览器 GET 均 HTTP 200，且与本地 Production 构建 SHA-256 一致：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；导数动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：二次函数割线、切线与导数
新增 `senior-quadratic-secant-tangent-derivative`（`src/data/senior-math/secant-tangent-derivative.topic.ts`）：仅讨论 f(x)=x² 的差商、割线趋于切线与导数；h=0 不计算差商。数学关系参考 [OpenStax Calculus Volume 1 §2.1](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) 与 [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)，不用于中国教材年级映射。全项目 93 条结构化记录、高中数学 9 条；源码主题 ID 在本档案中均可找到，覆盖 93/93；主题为 `draft`、`lastReviewed=null`，教材版本/年级映射和教师、学科审核待完成。自动测试不替代真机或读屏检查。

本地验证：严格 TypeScript 检查通过；Vitest 163 个文件、1022/1022 项通过；根路径 Production 构建通过；导数专题专项 5/5、完整根路径生产预览 Chromium E2E 361/361 通过。构建保留既有 Zod 注释及大分块警告。功能提交 `9a66c8feeb62c326e426228285817f9fd4c17ed1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5d54b7f5-981d-4adc-a70a-906c75453d8b`，分支 `main`，源提交 `9a66c8f`；上传 96 个文件、复用 63 个。 [正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)和[部署别名主题页](https://5d54b7f5.mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)的线上 Chromium 专项各 5 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次 GET 均为 HTTP 200，且 SHA-256 与本地构建匹配：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：高中数学抛物线标准方程与焦点
新增 `senior-parabola-standard-form` 草稿主题（源码：`src/data/senior-math/parabola.topic.ts`）。范围限定为顶点在原点、`p>0` 的标准位置：`y²=4px` 时焦点为 `(p,0)`、准线为 `x=-p`；`x²=4py` 时焦点为 `(0,p)`、准线为 `y=-p`。定义为抛物线上任一点到焦点与准线等距。有限参数、图窗和两种正向开口仅为示教范围，不限制一般定义；不覆盖平移、旋转、其他开口方向或一般二次曲线。数学来源为 [OpenStax College Algebra 2e §8.3 The Parabola](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)，不用于中国教材年级映射。主题仍为 `draft`、`lastReviewed=null`，教材映射/教师学科人工审核待完成；自动测试不能替代真机触控及读屏检查。

覆盖索引复核：源码主题 ID 与本覆盖归档当前均为 92/92，一一匹配，无缺项或额外项。当前全项目 92 条结构化记录，其中高中数学 8 条；模型组件专题 17/17。严格 TypeScript 检查、Vitest 161 个文件/1012 项、根路径 Production 构建、抛物线本地专项 6/6 及完整根路径生产预览 E2E 356/356 均通过。Cloudflare Pages Production 部署 ID `2c25f822-1339-4e77-b489-4c942e222149`，分支 `main`、源提交 `206ccb7`；正式域名及[部署别名](https://2c25f822.mathphysics-3d.pages.dev/#/topic/senior-parabola-standard-form)线上专项各 6/6、0 失败。两端 HTML、主 JS、抛物线动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地构建一致：HTML `ce7ccd498f5ce1b68753ef145c6b3e7fcba67bef865dc73607d24d2ecf9fc73f`；主 JS `2d5c7919a5b438ba4399bd63cf87035c126aecc62aec6df6919589c754bc06d1`；动画 JS `988979b6e48b0f51e472aeaabfbcd6ae2cb3854c8b7b6c30c8b1c7b236de47d3`。教材映射、教师/学科审核、真机触控和读屏仍待完成。下一有界专题为二次函数 y=x² 的割线、切线与导数。

## 已发布：高中数学双曲线标准方程与焦点
新增 `senior-hyperbola-standard-form` 草稿主题（源码：`src/data/senior-math/hyperbola.topic.ts`）。覆盖中心在原点、实轴/共轭轴平行坐标轴的标准位置双曲线：水平式 `x²/a²−y²/b²=1`、竖直式 `y²/a²−x²/b²=1`，其中 `a>0`、`b>0`、`c²=a²+b²`；焦点分别位于 `(±c,0)` 或 `(0,±c)`，渐近线分别为 `y=±(b/a)x` 或 `y=±(a/b)x`，每一支满足 `|PF₁−PF₂|=2a`。动画将 a、b 取 1–5 的整数并绘制有限曲线片段，这些是可视化范围而非一般定义限制。数学来源为 [OpenStax Precalculus 2e §10.2 The Hyperbola](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)，不用于中国教材年级映射。主题仍为 `draft`、`lastReviewed=null`，教材映射与教师/学科人工审核待核；自动测试不代替人工学科审核。

覆盖索引复核：源码主题 ID 与本覆盖归档当前均为 91/91，一一匹配，无缺项或额外项。当前全项目 91 条结构化记录，其中高中数学 7 条。Vitest 159 个文件/1000 项全部通过，根路径 Production 构建通过；完整根路径生产预览 E2E 350/350、双曲线本地专项 6/6 通过。下一小批次为“抛物线标准方程与焦点”。

Cloudflare Pages **Production** 部署 `af784a89-51ca-4de4-aa92-25511fda83bb`，分支 `main`，本地构建源提交 `410e99c942b04cf09f3d2db56fd3a0c0b0c7a30a`，推送至公开仓库 `sincalaway/MathPhysics-3D`。正式域名 [主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)与[部署别名主题页](https://af784a89.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)各 6/6 项线上 Chromium 专项通过（0 失败）。两端 HTML、主 JS、双曲线动画 JS 共六次 GET 均 HTTP 200，且 SHA-256 与本地根路径构建一致：HTML `30c5d18ac6371ae51bc43cb38383a1fabf6167bea03099a2afe202cb522bbbcf`；主 JS `f41e8054fdb967ba0df925d3845b01fa95812d8e2e73dee27f06056c9894fd41`；动画 JS `24744723fee823b639c97e115f9298a3bf7c50d09abb03f59c66b4ead83ea44e`。上述自动化不替代真机触控、屏幕阅读器或教师/学科人工审核。

# 知识内容覆盖清单
## 历史已发布：高中数学椭圆标准方程与焦点
新增 `senior-ellipse-standard-form` 草稿主题；椭圆批次当时全项目 90 条结构化记录、高中数学 6 条。动画演示中心在原点、长短轴与坐标轴平行的椭圆：水平长轴为 x²/25+y²/b²=1、焦点 (±c,0)；竖直长轴为 x²/b²+y²/25=1、焦点 (0,±c)，其中 c²=25−b²。椭圆上任一点满足 PF₁+PF₂=2a；b=a 时 c=0、两个焦点重合，按圆处理。a=5、b=1–5 是演示范围，不是一般定义限制。数学参考 [OpenStax Precalculus 2e §10.2 The Ellipse（LibreTexts 镜像）](https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.02%3A_The_Ellipse)；教育部课程标准通知只作课程背景。主题为 `draft`、`lastReviewed=null`，教材映射和学科审核待核。

覆盖索引复核：源码注册表 90/90 个 ID 唯一；本清单去重后与注册表 90/90 一一匹配，无缺项或额外项。此次补入此前未以 ID 记载的既有 `cuboid-volume`（长方体与正方体的体积）和 `linear-function`（一次函数图像）。

## 已发布：高中数学复数的代数形式与复平面
新增 `senior-complex-plane` 草稿主题，当前全项目 89 条结构化记录、高中数学 5 条。定义 `z=a+bi` 时，实部是 `a`、虚部是系数 `b`，复平面坐标为 `(a,b)`；记录共轭 `a−bi` 与模长 `√(a²+b²)`，并在交互中区分零、纯实、纯虚和一般复数。整数滑块 −5 至 5 仅为演示范围。数学关系参考 [OpenStax College Algebra 2e §2.4](https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers) 与 [OpenStax Precalculus 2e §8.5](https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers)；教育部普通高中课程标准通知仅作课程背景，教材模块/年级映射与教师/学科审核仍待核。主题为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 155 文件/978 项、根路径 Production 构建和完整根路径生产预览 Chromium E2E 338/338 通过；复数专项本地及正式域名、部署别名线上各 4/4。功能提交 `80731a973e735ac7224b92bdabf79bfab787103f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3e4351f7-e0be-4693-8e90-adef189ef9b5`，源提交 `80731a9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-complex-plane)，[部署别名主题页](https://3e4351f7.mathphysics-3d.pages.dev/#/topic/senior-complex-plane)）。两端 HTML、主 JS、复数动画 JS 共六个 GET 均 HTTP 200，SHA-256 与本地构建一致（HTML `ce775a95bbb6cf2602caccd67360e682049a3eef7f6003863ab640d33674361f`；主 JS `bae962abdd1528dcf1b3c21ed37a1feb501e4841e8d171800f3f4e6384aa58eb`；动画 JS `0d942cf08cde945f210de2c8984d82c82454142d0f60136b1f459030b9264696`）。

## 已发布：高中数学平面向量坐标与数量积
新增主题 `senior-plane-vector-dot-product`，使结构化记录总数为 88 条、高中数学 4 条。用户可调节 u=(a,b)、v=(c,d) 四个整数分量（每项 −5 到 5），观察坐标图和数量积、长度、夹角与垂直状态。课题边界：交互范围不是定义域；零向量可参与 u·v=ac+bd，但夹角未定义且不判为垂直；只在两个向量非零时使用 u·v=|u||v|cosθ。来源包括教育部普通高中课程标准印发通知（仅课程背景）及 [OpenStax Vectors](https://openstax.org/books/precalculus-2e/pages/8-8-vectors)、[The Dot Product](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product)。主题仍为 `draft`、`lastReviewed=null`；教材版本、模块和年级映射与学科审核待核。严格 TypeScript、Vitest 153 文件/965 项、根路径构建和完整生产预览 E2E 334/334 通过（向量专项 4/4）。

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

## 最新工程键盘回归：竖直上抛下降阶段主题知识内容未改

仅新增 `e2e/junior-vertical-upward-descent-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；用键盘推进至下降中点和返回抛出高度端点，检查下降时间与总时间、位移、有符号负速度、向下速度箭头及 SVG 可访问描述，并以 Home/End 覆盖初速度和重力加速度边界；另一流程覆盖 Enter/Space 播放暂停、键盘调速和恢复默认参数。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 319/319 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b8a815b02fa8256d1acab3e3a887a90492358a49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3f9f0db1-de3e-4ab4-86cb-0bb9b2913a61`，环境 Production、分支 `main`、源提交 `b8a815b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)、[部署别名主题页](https://3f9f0db1.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：竖直上抛主题知识内容未改

仅新增 `e2e/junior-vertical-upward-throw-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；以键盘操作两参数并覆盖低/高边界，检查最高点时间、高度、零速度、仍向下的加速度、速度箭头消失、重力箭头方向及 SVG 可访问描述；另一流程覆盖 Enter/Space 播放暂停、键盘调速、最高点讲解进度及参数重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 317/317 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `dfca5c89e5ab6b57fe5b822e4f8e41cb7e305c82` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9de3e532-0bd1-4c7c-b855-5b1f6025cf43`，环境 Production、分支 `main`、源提交 `dfca5c8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)、[部署别名主题页](https://9de3e532.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：竖直自由落体主题知识内容未改

仅新增 `e2e/junior-free-fall-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、讲解速度、进度、目标下落时间滑块的 Tab 顺序；用方向键及 Home/End 操作时间和进度，验证从 2.1 s 到 4 s、讲解 4/4、当前下落距离 78.4 m、速度 39.2 m/s、SVG 可访问描述与向下箭头/位置同步，并覆盖 0 s 时零距离、零速度及速度箭头不存在；另一流程覆盖 Enter/Space 播放暂停、键盘调速和回到 2 s 默认值。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 315/315 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8ecba69210faf16143bda14195f144547a7d0d49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d5c4a22c-230a-4c6a-8224-23ac3b376634`，环境 Production、分支 `main`、源提交 `8ecba69`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-free-fall)、[部署别名主题页](https://d5c4a22c.mathphysics-3d.pages.dev/#/topic/junior-free-fall)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：重力与质量主题知识内容未改

仅新增 `e2e/junior-gravity-weight-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和现有播放、重置、速度、进度、质量滑块的 Tab 顺序；以方向键和 Home/End 操作质量滑块，检查同一物体在地球与月球上的质量保持一致、两处重力读数随质量同步变化、SVG 可访问描述和重力条形比例，覆盖 1 kg 与 10 kg 端点；另一流程覆盖 Enter/Space 播放暂停、键盘调速、4/4 讲解进度和默认值重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 313/313 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `71c137e25e15e275c529c5078caacc6e702fa99c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e6e58572-a9d8-44d6-9b41-66f004a2d9a4`，环境 Production、分支 `main`、源提交 `71c137e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)、[部署别名主题页](https://e6e58572.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：牛顿第三定律主题知识内容未改

仅新增 `e2e/junior-newtons-third-law-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出、受力图可用方向键横移以及播放、重置、讲解速度、进度和力值滑块的 Tab 顺序；键盘将相互作用力从默认 20 N 调至 21 N、50 N 和 0 N，检查两力分别作用于 A、B、等大反向的读数与箭头、零力时箭头消失及 SVG 可访问名称；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和默认值重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 311/311 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8db6161a1670f5a60b009c5225ad88bf09212a13` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `75ff6286-fad1-4172-919b-832d97178781`，环境 Production、分支 `main`、源提交 `8db6161`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)、[部署别名主题页](https://75ff6286.mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：静摩擦力主题知识内容未改

仅新增 `e2e/junior-static-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无横向溢出及质量、静摩擦因数、水平外力和方向控件的 Tab 顺序；用键盘调至最大参数，检查支持力 49 N、静摩擦上限 58.8 N、外力超限时不显示响应箭头、回到 58.8 N 的临界状态及 58.7 N 的静止平衡，验证力方向和 SVG 可访问名称同步；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和参数重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 309/309 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `03d383d81a83f0cdf5085a385138809ba8e0857d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b4f82ffd-9b97-42e3-a1b8-0904c22cc9bd`，环境 Production、分支 `main`、源提交 `03d383d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)、[部署别名主题页](https://b4f82ffd.mathphysics-3d.pages.dev/#/topic/junior-static-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：动摩擦力主题知识内容未改

仅新增 `e2e/junior-kinetic-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验页面无横向溢出及质量、动摩擦因数和滑动方向控件的 Tab 顺序；键盘调参并反转方向，检查正压力、摩擦力大小/方向、力箭头和 SVG 可访问名称同步，覆盖零摩擦无箭头边界；另一流程覆盖讲解进度端点、Enter/Space 播放暂停、速度控制和参数重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 307/307 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `02d1c1e0ead738fa58bf3845533f78c315d954c8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ccc87266-2580-4777-a96e-09fe0af4fdf1`，环境 Production、分支 `main`、源提交 `02d1c1e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)、[部署别名主题页](https://ccc87266.mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：定滑轮主题知识内容未改

仅新增 `e2e/junior-fixed-pulley-keyboard.pw.ts` 两项有界键盘回归：核对窄屏示意区和控件的实际 Tab 顺序、方向键横向查看，以及进度、质量和高度端点对用力、绳长、功读数与 SVG 可访问名称的联动；另一流程覆盖播放、暂停、讲解速度和重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 303/303 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `7830ccc6a5a7d1bca26e3bee7b192f70a473b10b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `71ac276b-18b1-469e-9e8e-3ff64e047072`，环境 Production、分支 `main`、源提交 `7830ccc`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)、[部署别名主题页](https://71ac276b.mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：大气压与托里拆利主题知识内容未改

仅新增 `e2e/junior-atmospheric-pressure-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、大气压强滑块和水银/等效水柱选项；键盘将压强调到 110 kPa 并切换液体，验证水银柱与等效水柱高度、读数和 SVG 可访问名称同步；另一流程以 Home/End 控制压强和讲解步骤，使用 Enter/Space 切换液体、播放暂停和恢复默认值。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。 项目仍为 86 条结构化记录，其中初中物理 44 条；课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 301/301 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8e88cb648c580b67ea04bc855ae9b01996006e32` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `688f2d05-f6d0-4aff-b82a-c3f279f58699`，环境 Production、分支 `main`、源提交 `8e88cb6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)、[部署别名主题页](https://688f2d05.mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：声音强度与分贝主题知识内容未改

仅新增 `e2e/junior-sound-intensity-level-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、参考声强级和观察距离；键盘调整参考级与距离端点，验证声强、分贝、波前半径及 SVG 可访问名称同步；在默认参考级下将距离加倍，核对声强变为四分之一及声强级读数，并检查讲解端点、Enter/Space 播放暂停和重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 299/299 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `12fab4f7810d3dbc7bb8ee78bbd424dc0c5f3e43` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c5bbfb-198c-41e4-b433-78fbc86cfd6e`，环境 Production、分支 `main`、源提交 `12fab4f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)、[部署别名主题页](https://76c5bbfb.mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：声波关系主题知识内容未改

仅新增 `e2e/junior-sound-wave-relation-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、讲解速度、进度、介质选择和声源频率的实际 Tab 顺序；键盘切换空气/淡水并调整频率端点，验证波速、频率、波长及 SVG 可访问名称同步；检查讲解步骤端点、Enter/Space 播放暂停和重置恢复默认介质及参数。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 297/297 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `2c9db7e8b5ba126f6d139d8552c541a5d49d399e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a0bee728-bf50-4abf-b38e-c835da20eb96`，环境 Production、分支 `main`、源提交 `2c9db7e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)、[部署别名主题页](https://a0bee728.mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：回声距离主题知识内容未改

仅新增 `e2e/junior-echo-distance-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、声音速度和回声往返时间的实际 Tab 顺序；用方向键调整参数并验证单程距离、往返总路程及 SVG 可访问名称同步；检查声脉冲去程/回程的进度位置、Home/End、Enter/Space 播放暂停和重置恢复默认参数。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 295/295 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `97876d0406c86830c6f5f29234c80bdd24be0c5b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f5b3c4c0-cac7-4d7c-8d6e-5ba546c4257d`，环境 Production、分支 `main`、源提交 `97876d0`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)、[部署别名主题页](https://f5b3c4c0.mathphysics-3d.pages.dev/#/topic/junior-echo-distance)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：弹簧弹性势能主题知识内容未改

仅新增 `e2e/junior-spring-elastic-potential-energy-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、劲度系数和形变量的实际 Tab 顺序；方向键调参后验证弹性势能、准静态外力功、弹簧力做功及 SVG 可访问名称；覆盖进度端点、Enter/Space 播放暂停和默认参数重置。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 293/293 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `66b1b250d5e259705a4e36979c535e2ee05c5bb5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3ff831c6-56e7-470d-867f-2dae8546a18e`，环境 Production、分支 `main`、源提交 `66b1b25`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)、[部署别名主题页](https://3ff831c6.mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：胡克定律主题知识内容未改

仅新增 `e2e/junior-hookes-law-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、劲度系数和目标位移；用方向键调参并验证弹簧恢复力读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置默认参数。 项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 291/291 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `a0e7e70816504f2321ef6c00b50343ba0de6f577` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `348c48cf-0413-4b69-baff-200a7a4f92a4`，环境 Production、分支 `main`、源提交 `a0e7e70`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-hookes-law)、[部署别名主题页](https://348c48cf.mathphysics-3d.pages.dev/#/topic/junior-hookes-law)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：固体线膨胀主题知识内容未改

仅新增 `e2e/junior-linear-thermal-expansion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、材料选择、初始长度和温度变化；用方向键调参后验证线膨胀量、末长读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置恢复。 项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 289/289 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `fa1623106cd06624b662a9733c9de05cd515722f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c9977923-dcfb-4eaa-8a18-bb36f6318aa8`，环境 Production、分支 `main`、源提交 `fa16231`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)、[部署别名主题页](https://c9977923.mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：熔化潜热主题知识内容未改

仅新增 `e2e/junior-latent-heat-of-fusion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度和初始冰质量；方向键调节速度、进度和质量后验证潜热读数、推导步骤及 SVG 可访问名称；覆盖 Home/End 进度端点、Enter/Space 播放暂停和重置恢复。 项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 287/287 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `39da61b077965a0a375968c90a98558c2cdd9891` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `8014e96e-25ed-4ce5-9dd9-f48a12c78b81`，环境 Production、分支 `main`、源提交 `39da61b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)、[部署别名主题页](https://8014e96e.mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：热平衡与混合主题知识内容未改

仅新增 `e2e/junior-thermal-equilibrium-mixing-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度及四个热平衡参数控件；方向键调节质量和温度后验证共同温度、热量读数及 SVG 可访问名称；覆盖进度端点、推导步骤与公式、Enter/Space 播放暂停和重置恢复。 项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 285/285 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b989bd18d99a927becaa8b3d0c3bad6afaf09352` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c26f51f1-d000-4ba0-b507-df2c2218e2d3`，环境 Production、分支 `main`、源提交 `b989bd1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)、[部署别名主题页](https://c26f51f1.mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：比热容与温度变化主题知识内容未改

仅新增 `e2e/junior-specific-heat-temperature-change-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、材料按钮、质量与升温参数的 Tab 顺序；键盘切换材料及调参后验证传入能量读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 283/283 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `9faf19b22148acaa40f6abc00741d38e6aeecf10` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `156d0702-3084-4dee-b839-490540ece075`，分支 `main`、源提交 `9faf19b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)、[部署别名主题页](https://156d0702.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：焦耳热主题知识内容未改

仅新增 `e2e/junior-joule-heating-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电流、电阻与持续时间的 Tab 顺序；方向键调参后验证电阻耗散功率、热量与 Wh 读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 281/281 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `910b5fd777a77bc5ccd5c76d86f3e4d68d546e49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `2e6e7bbf-01f3-422a-bce3-43a8189004fa`，分支 `main`、源提交 `910b5fd`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-joule-heating)、[部署别名主题页](https://2e6e7bbf.mathphysics-3d.pages.dev/#/topic/junior-joule-heating)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：混联电路主题知识内容未改

仅新增 `e2e/junior-mixed-series-parallel-circuit-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电压与三只电阻的 Tab 顺序；方向键调参后验证并联等效电阻、总电阻、电流读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 279/279 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `ffcfd2fae09c30de014306ab7b408cffa751be85` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ea04fcc0-b633-43cd-8b79-213040a32c83`，分支 `main`、源提交 `ffcfd2f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)、[部署别名主题页](https://ea04fcc0.mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：凹透镜成虚像主题知识内容未改

仅新增 `e2e/junior-diverging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、有符号焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证有符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 277/277 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `13238a58b87ce839725be08bd6d61d0dce1f71de` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `32281258-3b31-447f-9b19-97f062db1b3d`，分支 `main`、源提交 `13238a5`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)、[部署别名主题页](https://32281258.mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：凸透镜成虚像主题知识内容未改

仅新增 `e2e/junior-converging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证带符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 275/275 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `0dd8ab9993a5c57b21c1538e6cec554ed9d3e95c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8ccb4dd-8bcf-45ef-95f4-784e5b5d811c`，分支 `main`、源提交 `0dd8ab9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)、[部署别名主题页](https://e8ccb4dd.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：凸透镜成实像主题知识内容未改

仅新增 `e2e/junior-converging-lens-real-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证像距、带符号像高和放大率读数、成像分类及图示可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置恢复。项目仍为 86 条结构化记录，其中初中物理 44 条；未改公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 273/273 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b69671b647ca40bce16c0ffde06f66acdb86efc5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `dae05ef0-0a63-438c-8c3f-6638c2d7fe5c`，分支 `main`、源提交 `b69671b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)、[部署别名主题页](https://dae05ef0.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：平面镜成像主题知识内容未改

仅新增 `e2e/junior-plane-mirror-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、物距和物高的 Tab 顺序及焦点可见性；用方向键调整物像距离/高度并核对读数及 SVG 可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置后恢复默认参数。项目仍为 86 条结构化记录、其中初中物理 44 条；未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 271/271 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f31d7600430271cb2e1a0e6fccfbe1c2755825e1` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `87899ae8-4174-48a0-896d-ea1cfe0648ce`，环境 Production、分支 `main`、源提交 `f31d760`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)、[部署别名主题页](https://87899ae8.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一工程键盘回归：折射主题知识内容未改

仅新增 `e2e/junior-refraction-keyboard.pw.ts` 两项有界键盘回归：覆盖折射率与入射角控件的 Tab 顺序、方向键调参及折射读数/SVG 可访问名称联动；检查全反射、法线入射、讲解进度端点、播放暂停和重置。项目仍为 86 条结构化记录、其中初中物理 44 条；未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 269/269 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `38854abb0068bcf9405ae364bebf05b589a1bb87` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a61e5a7f-7ebd-4dd0-acbd-e6932245c6ee`，环境 Production、分支 `main`、源提交 `38854ab`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-refraction)、[部署别名主题页](https://a61e5a7f.mathphysics-3d.pages.dev/#/topic/junior-refraction)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 更早批次：初中物理直流电路中的电功率与电能键盘回归

仅新增 `e2e/junior-electric-power-energy-keyboard.pw.ts` 两项有界键盘回归：按 Tab 顺序以方向键调整电压、电阻与时间，核对电流、功率、电能、J/Wh/kWh 换算及 SVG 可访问读数；另覆盖讲解进度端点、速度、播放/暂停和参数重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 267/267 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `3b54f3cdc33355c2d5f1ed5be24831d7d914e051` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `257d63ac-8062-45ff-b00a-705adfe13ef0`，环境 Production、分支 `main`、源提交 `3b54f3c`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-electric-power-energy)、[部署别名主题页](https://257d63ac.mathphysics-3d.pages.dev/#/topic/junior-electric-power-energy)），复用 152 个既有文件，本次上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一已发布工程批次：初中物理连通器中的液面平衡键盘回归

仅为既有 `junior-communicating-vessels` 增加两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改 `Δp=ρgh`、同种静止液体且各自由液面外压相同的条件、物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 265/265 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f47359d7feb63585dda9164eef31e93db7d4cacd` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ab51d1a1-424d-47af-9e9e-fe386f4cd0eb`，环境 Production、分支 `main`、源提交 `f47359d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)、[部署别名](https://ab51d1a1.mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理物体漂浮与悬浮平衡条件键盘回归

仅为既有 `junior-floating-equilibrium` 增加两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改浮力与物重平衡关系、物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 263/263 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `60b081634fec418b8a2657c8a995263e67e9f6f8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c2d2eb97-937a-41c2-be36-f09c289de3f7`，环境 Production、分支 `main`、源提交 `60b0816`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)、[部署别名](https://c2d2eb97.mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理物体浮沉条件键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改 `F合=F浮−G=(ρ液−ρ物)gV`、完全浸没且静止释放的限定、物理模型、课程内容/分类或审核字段；`junior-object-buoyancy-condition` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 261/261 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `05585aeb8c900774b26b16052cee5eed6b6ff3e8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ddf18fc9-306d-49a2-b2a2-c7cafa9a5ae7`，环境 Production、分支 `main`、源提交 `05585ae`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)、[部署别名主题页](https://ddf18fc9.mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)），复用 152 个既有文件、本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理固体压强键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改固体压强关系 `p=F⊥/S`、面积换算 `1 cm²=10⁻⁴ m²`、物理模型、课程内容/分类或审核字段；`junior-solid-pressure` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 259/259 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `963299ac33246827c6f985bf0ad17151b75247e6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e325c3e5-4059-4ce4-9239-1083340e3bb3`，环境 Production、分支 `main`、源提交 `963299a`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)、[部署别名主题页](https://e325c3e5.mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)），复用 152 个既有文件、本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理动滑轮键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改动动滑轮的 `2T=G`、`F=T=G/2`、`s_rope=2h`、`W_in=F(2h)=Gh`、理想模型效率 100%、动画/物理模型、课程内容/分类或审核字段；`junior-movable-pulley` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 257/257 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。提交 `92f288913cd76628cf0e6950564f7a877670aad2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9f14172f-59a5-403f-8cb9-5a6ae5379b64`，环境 Production、分支 `main`、源提交 `92f2889`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)、[部署别名主题页](https://9f14172f.mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理机械效率键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改 `F=Gh/s+R`、`W_in=Fs`、`W_useful=Gh`、`W_loss=Rs`、`η=W_useful/W_in×100%`、物理模型、课程内容/分类或审核字段；`junior-mechanical-efficiency` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 255/255 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。提交 `94ae032a12c860dec3951a3b53809be2352e3a2d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `72bfd909-b450-41fd-975b-162babf6732b`，环境 Production、分支 `main`、源提交 `94ae032`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)、[部署别名主题页](https://72bfd909.mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)），复用 152 个既有文件，本次上传 0 个文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理牛顿第二定律键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改合外力与加速度关系、动画/物理模型、课程内容/分类或审核字段；`junior-newtons-second-law` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 253/253 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。提交 `3b402f17dabcf89cb8e2b1857fef062566f22781` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c859a4-800d-4471-a8aa-2435278c8795`，源提交 `3b402f1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)、[部署别名主题页](https://76c859a4.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)），复用 152 个既有文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理牛顿第一定律键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改惯性参考系与零合力条件、动画/物理模型、课程内容/分类或审核字段；`junior-newtons-first-law` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 251/251 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。提交 `b18e28340090dcd40cfede1954cfea57518a4ff4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7613a3e3-d941-471a-9c69-1cf4fed39a7e`，源提交 `b18e283`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)、[部署别名](https://7613a3e3.mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)），复用 152 个既有文件。自动化不等同真机、读屏或人工学科审核。

## 上一已发布工程批次：初中物理机械功率键盘回归

仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改 `W=Fs`、`P_avg=Fs/Δt`、适用条件、动画/物理模型、课程内容/分类或审核字段；`junior-mechanical-power` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 249/249 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。提交 `06e4fb953491ca85fe01dc196b7af9e5b7d3431d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f41bd4df-1f4c-4991-a1a2-ed423c0cbe97`，源提交 `06e4fb9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)、[部署别名](https://f41bd4df.mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)），复用 152 个既有文件。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一已发布工程批次：初中物理机械功键盘回归
仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改 `W=Fs`、适用条件、动画/物理模型、课程内容/分类或审核字段；`junior-mechanical-work` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 247/247 通过；机械功专项本地、正式域名及部署别名各 2/2，两处 HTTP 200。提交 `da2e54d6c324eaaa5fa09374e4544095e1a9b293` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b3a2f566-1bd1-45ba-a013-210b4a39f194`，源提交 `da2e54d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)、[部署别名](https://b3a2f566.mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)），复用 152 个既有文件。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一已发布工程批次：初中物理杠杆平衡键盘回归
仅新增两项键盘 E2E；结构化知识记录仍为 86 条、其中初中物理 44 条。未改力矩公式、动画/物理模型、课程内容/分类或审核字段；`junior-lever-balance` 仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

## 最新已发布工程批次：初中物理液体压强键盘回归
仅新增三项键盘 E2E，结构化记录仍为 86 条、其中初中物理 44 条。未改液体压强公式、物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 243/243 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `6d57abf609b63ddd5e35e36092f838353ff7d50c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6f52c6fb-4d2a-4496-aad5-39b9d54914dd`，源提交 `6d57abf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)、[部署别名](https://6f52c6fb.mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布工程批次：初中物理阿基米德原理键盘回归
仅新增三项键盘 E2E，结构化记录仍为 86 条、其中初中物理 44 条。未改阿基米德原理公式、物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 240/240 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `5fbaabf495a93aae8d402c6518b9f85fae4bb3ff` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `677143fc-021a-402d-857b-4f116fdca67e`，源提交 `5fbaabf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)、[部署别名](https://677143fc.mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布工程批次：初中物理串并联电路键盘回归
仅新增三项键盘 E2E，结构化记录仍为 86 条、其中初中物理 44 条。未改公式、物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`，课程映射和人工审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 237/237 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `2fb0423f7f3c70529aa84182db2fd4f23b84c813` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `058e7b80-ba19-42eb-b0cc-0848b067cfef`，源提交 `2fb0423`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)、[部署别名](https://058e7b80.mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)），沿用 152 个既有文件。既有 Zod 注释及大分块警告保留；自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 最新已发布工程批次：初中物理欧姆定律主题键盘回归
仅新增三项键盘 E2E；未新增结构化记录，项目仍 86 条，其中初中物理 44 条。未改 `I=U/R`、物理模型、课程内容/分类或审核字段；主题保持初中物理 `draft`、`lastReviewed=null`，课程映射和人工学科审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 234/234 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `c6b53a61d4adf624680484dfaeeab4c576c4a470` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6da5fef8-eef1-4c9a-80f4-2f42e078ef22`，源提交 `c6b53a6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-ohms-law)、[部署别名](https://6da5fef8.mathphysics-3d.pages.dev/#/topic/junior-ohms-law)），沿用 152 个既有文件。部署时存在未跟踪的下一批测试和临时线上配置，构建在该测试创建之前完成，应用产物未改。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 最新已发布工程批次：初中物理平面镜反射主题键盘回归
仅新增三项键盘 E2E；未新增结构化记录，项目仍为 86 条，其中初中物理 44 条。未修改反射公式、物理模型、课程内容/分类或审核字段；`junior-plane-mirror-reflection` 保持初中物理 `draft`、`lastReviewed=null`，课程映射及人工学科审核待核。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 231/231 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `bad3ce44dc6240a15a621782d2d120391158662d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `bedef53f-80c3-40c9-bf3e-2e291cbd653a`，源提交 `bad3ce4`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)、[部署别名](https://bedef53f.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)），沿用 152 个既有文件。自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 最新已发布工程批次：初中物理密度主题键盘回归
- 仅新增 `e2e/junior-density-keyboard.pw.ts` 三项键盘 E2E；未新增结构化知识记录，项目仍为 86 条记录，其中初中物理 44 条。未修改密度 `ρ=m/V`、排水法测体积关系、物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 228/228 通过；密度专项本地、正式域名及部署别名各 3/3。提交 `930c85c6efc7230744dae9c061a369a4141e1ab2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8309503-3881-4e31-b322-b9972a3325cf`（源提交 `930c85c`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-density)、[部署别名](https://e8309503.mathphysics-3d.pages.dev/#/topic/junior-density)），两处 HTTP 200。仅测试/文档改变，部署沿用 152 个既有文件、无新增上传；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上批工程批次：高中物理平抛主题键盘回归
- 仅为既有 `senior-horizontal-projectile` 新增三项键盘 E2E；未新增结构化知识记录，仍为 86 条记录（高中物理 8 条）。未修改 `x=v₀t`、`y=h₀−gt²/2`、`vᵧ=−gt`、模型、课程内容/分类或审核字段；主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 225/225 通过；专项本地、正式域名及部署别名各 3/3。提交 `8cc8c19af7a86010113f93d1d267df3da550a4d6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4e43623f-6b07-4943-9f1b-84664565a325`（源提交 `8cc8c19`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)、[部署别名](https://4e43623f.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)）。两处线上均 HTTP 200；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布工程批次：高中物理匀强电场主题键盘回归
- 仅为既有 `senior-uniform-electric-field-particle-motion` 新增三项键盘 E2E；未新增结构化知识记录，项目仍为 86 条记录、高中物理 8 条。未修改公式、物理模型、课程内容/分类或审核字段；主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射与学科人工审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建与完整生产预览 Chromium E2E 222/222 通过；专项本地、正式域名与部署别名各 3/3。提交 `8107c5f175114b9a16c2ba8ca6df7da24bf7008d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4ae91372-e63d-443a-8bae-a8540d283a7c`（源提交 `8107c5f`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)、[部署别名](https://4ae91372.mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)）。两处线上均 HTTP 200；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布批次：高中物理——完全非弹性碰撞的动能损失关系
- 只扩展既有高中物理完全非弹性碰撞草稿，不新增记录。由动量守恒共同速度及系统初末总平动动能推导 `ΔK=Kᵢ−K_f=½μ(u₁−u₂)²`，其中 `μ=m₁m₂/(m₁+m₂)>0`；正质量下损失非负，且 `u₁=u₂` 时为零。默认 `2 kg、3 kg、+6、+1 m/s` 得 `v_f=+3 m/s、Kᵢ=37.5 J、K_f=22.5 J、ΔK=15 J`。
- 交互公式卡展示当前约化质量、相对速度差和实时损失；同速边界显示分离且同速的两车与“不表示真实碰撞”说明。限定一维、碰后粘连、系统净外冲量可忽略；不扩展真实形变、热声分配或总能量去向。§8.5 用于粘连与能量变化背景，约化质量恒等式在主题内推导；[OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum)用于动量守恒条件。高中分类保持，`reviewStatus=draft`、`lastReviewed=null`，教材映射与学科审核待核。
- 严格 TypeScript 检查、Vitest 151 个文件/953 项、根路径 Production 构建、完整生产预览 Chromium E2E 200/200 通过；320/390/1280 CSS px 侧栏公式与动能关系卡均实测无溢出。代码提交 `17b6fd52221d7ddba3cd9afffab91c1c7cec4616` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ffbdd2be-914d-46a6-b73c-85bceb1c66d9`，源提交一致。正式域名与[部署别名](https://ffbdd2be.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上碰撞专项各 3/3 通过，核对 15 J 默认损失、窄屏边界、同速零损失与不合并动画。仍为 86 条结构化记录，其中高中物理 8 条；所有记录保持草稿；自动化不替代真机/读屏或学科审核。

## 已发布工程批次：一维冲量主题键盘与焦点可见性回归
- 仅为既有高中物理 `senior-impulse-momentum-1d` 增加键盘端到端回归，覆盖共享播放控制器与参数滑块的 Tab 顺序/方向键、播放和重置按钮 Enter/Space、窄屏示意图聚焦与横向查看。没有新增结构化知识记录：项目仍为 86 条记录、高中物理 8 条；公式、物理模型、课程分类与审核状态未变，该主题仍为 `draft`、`lastReviewed=null`，课程映射和人工学科审核待核。
- 严格 TypeScript 与根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 207/207 通过。测试提交 `16f0d10fee9fba90e880b49022b5a671b4d8fd1e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e68e98bb-a4f1-408d-bd90-4685f0b0bec8`，源提交 `16f0d10`。正式域名与[部署别名](https://e68e98bb.mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)线上专项各 3/3 通过，HTTP 200、主题加载正常、无页面运行时错误；自动化不等同真机、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上一批工程批次：碰撞主题的键盘与焦点可见性回归
- 仅为既有完全非弹性碰撞主题的范围滑块补充可见键盘焦点轮廓，并加入 Tab 顺序、质量/速度/进度滑块方向键、播放/重置按钮 Enter/Space、窄屏动画区左右键横移回归。没有新增知识记录，也没有改变任何物理公式或模型、课程分类、内容或审核状态；项目仍为 86 条记录、高中物理 8 条，主题保持 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 204/204 通过。提交 `bb30e5b04e96e5171d2cd85bc3cc63820b23c812` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d708c842-6a84-4f87-8d46-aa70c99f6b65`，源提交 `bb30e5b`。正式域名与[部署别名](https://d708c842.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上专项各 1/1 通过。自动化不替代真实键盘设备、辅助技术/读屏、课程映射或人工学科审核。

## 已发布工程批次：一维理想弹性碰撞主题键盘与焦点回归
- 仅为既有高中物理 `senior-elastic-collision-1d` 增加三项 Playwright 键盘回归：共享控制器和四个参数滑块的 Tab 顺序/焦点可见性、滑块方向键、播放/重置按钮 Enter/Space，以及 390 CSS px 下示意图聚焦与左右键横移。未新增结构化知识记录，仍为 86 条（高中物理 8 条）；公式、模型、课程分类和审核状态未变，主题保持 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 210/210 通过。测试提交 `49899a2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `0e400435-0e43-4592-90b4-b2c4afff346d`（源提交 `49899a2`）。正式域名与[部署别名](https://0e400435.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)线上键盘专项各 3/3 通过，HTTP 200；自动化不等同真实设备、屏幕阅读器、课程映射或人工学科审核。

## 已发布工程批次：高中物理机械能守恒主题键盘与焦点回归
- 仅为既有 `senior-mechanical-energy-conservation` 增加三项键盘 E2E；未新增结构化知识记录，仍为全项目 86 条、高中物理 8 条。未更改 `Eₚ=mgh`、`Eₖ=½mv²` 与理想条件下 `Eₚ+Eₖ=mgh₀`，也未改物理模型、课程分类或审核状态；主题保持 `draft`、`lastReviewed=null`，课程映射与人工学科审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 213/213 通过；机械能键盘专项本地及正式域名/部署别名各 3/3。测试提交 `c432080` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `125106af-a6e3-4ae7-be33-e5d28ed422ae`，源提交 `c432080`（[部署别名](https://125106af.mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)）。自动化不等同真实设备、辅助技术/屏幕阅读器或人工学科审核。

## 已发布工程批次：高中物理牛顿第二定律主题键盘回归
- 仅新增既有 `senior-newton-second-law` 的三项 Playwright 键盘 E2E；没有新增结构化知识记录，项目仍为 86 条、高中物理 8 条。没有改动 `Fₙₑₜ=ma`、静止起始下的运动关系、物理模型、课程分类或审核状态；主题保持 `draft`、`lastReviewed=null`，课程模块/教材映射与人工学科审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 216/216 通过；Newton 专项本地、正式域名与部署别名各 3/3。测试提交 `222cd72` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `5bc4b977-af6b-4d0a-a4e7-51a2abd50794`，源提交 `222cd72`（[部署别名](https://5bc4b977.mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)）。两处线上地址均 HTTP 200。自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已发布工程批次：高中物理匀速圆周运动主题键盘回归
- 仅为既有 `senior-uniform-circular-motion` 增加三项键盘 E2E，没有新增结构化知识记录；项目仍为 86 条记录、高中物理 8 条。未修改 `a_c=v²/r=ω²r`、`F_c=ma_c=mv²/r`、`ω=v/r`、`T=2πr/v (v>0)`、模型、课程分类或审核状态；主题保持高中物理 `draft`、`lastReviewed=null`，课程模块/教材映射与人工学科审核待核。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 219/219 通过；圆周运动键盘专项本地、正式域名与部署别名各 3/3、线上均 HTTP 200。提交 `5806a57795e04e92c2f0230a34324a55b5fd0f24` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7aec2c9e-3224-442e-887d-4a78db492fdc`，源提交 `5806a57`（[部署别名](https://7aec2c9e.mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)）。自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上一批工程可访问性合同：完全非弹性碰撞读数的可访问性回归
- 仅为既有碰撞主题补充公式卡具名 `group` 与 `aria-live="polite"` 动态读数合同，新增测试覆盖同速边界 SVG 可访问说明；没有新增结构化知识记录，也未改变公式、模型、课程分类或审核状态。项目仍为 86 条记录，高中物理 8 条，相关主题保持 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 201/201 通过。提交 `bc13be6c266e26e9f66e50625a1bddfd340299c4` 已推送公开 `main`；Cloudflare Pages Production 部署 `447eb4cd-6dd8-4aac-ac88-81d2d61f9f8e`。正式域名和[部署别名](https://447eb4cd.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)碰撞专项各 4/4 通过；自动化不代表真实屏幕阅读器审核或学科审核。

## 上一批：高中物理——完全非弹性碰撞的动量变化与冲量
- 已有交互显示 `Δp₁=m₁(v_f−u₁)`、`Δp₂=m₂(v_f−u₂)` 和系统变化 `Δp₁+Δp₂≈0`；只有该物体其他外力冲量可忽略时才将其动量变化近似解释为碰撞相互作用冲量。仍限系统净外冲量可忽略的两物体模型；不模拟真实接触、碰撞时长或力—时间过程。主题保持 `draft`、`lastReviewed=null`。

## 显示修复：一维理想弹性碰撞公式窄屏裁切
- 既有条目的过长主公式曾在 320 CSS px 视口被公式框隐藏裁切。现改为两行守恒关系 `Δp₁+Δp₂=0` 与 `ΔEₖ=0`；个体 `Δpᵢ=mᵢ(vᵢ′−uᵢ)` 定义和适用条件仍完整保留在主题内容中。该修复不新增结构化记录，不改变高中物理分类、课程映射状态或审核状态；当前仍为 86 条记录，其中高中物理 8 条，所有记录保持草稿。
- 严格 TypeScript、Vitest 151/948、根路径 Production 构建与生产预览 E2E 199/199 通过；新增 320/390/1280 px 的公式内容边界断言。修复提交 `43cca49` 已推送公开 `main`，Production 部署 ID `b311e906-8bd9-4706-8406-a9c4288d2684`；正式域名与部署别名专项各 7/7 通过。桌面模拟不等同实机触控、读屏或人工课程/学科审核。

## 上一批：高中物理——一维冲量与动量变化
- 新增高中物理草稿 `senior-impulse-momentum-1d`：限定单个恒质量物体的一维带符号平均合外力与非负作用时间，使用 `J=F_avg Δt=Δp=m(v_f−v_i)`、`p=mv`、`v_f=v_i+J/m`。默认 `m=2 kg、v_i=−3 m/s、F_avg=+10 N、Δt=0.8 s` 得 `J=+8 N·s、p_i=−6 kg·m/s、p_f=+2 kg·m/s、v_f=+1 m/s`。零时长只作为 `J=0、Δp=0` 边界，平均合力未定义；零合力只表示动量不变，不代表静止。主题保持 `draft`、`lastReviewed=null`，课程映射与学科审核待核；物理关系参照 [OpenStax §8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)。
- 本地严格 TypeScript、Vitest 150 个文件/946 项、根路径 Production 构建与完整 Production 预览 Chromium E2E 198/198 通过。代码提交 `e8ba78a` 已推送公开 `main`，Cloudflare Pages Production 部署 `d8101387-0591-4c3e-955f-ed93eabe58b8`；正式域名和部署别名线上专项各 3/3 通过；自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：高中物理——一维理想弹性碰撞
- 新增高中物理草稿 `senior-elastic-collision-1d`：在一维系统碰撞期间净外部冲量可忽略、总平动动能守恒的理想化模型中，联立动量与动能守恒求碰后速度，并推出相对速度反向。默认 `m₁=2 kg、m₂=3 kg、u₁=+5 m/s、u₂=−1 m/s` 得 `v₁′=−2.2 m/s、v₂′=+3.8 m/s`；前后动量均 `7 kg·m/s`、动能均 `26.5 J`。相同初速度分支精确保持不变；主题仍为 `draft`、`lastReviewed=null`，课程映射与学科审核待核。物理关系参照 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 与 [§8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension)；§8.4 还指出宏观碰撞通常只是近似弹性，本条目采用理想模型。
- 本地严格 TypeScript、Vitest 148 个文件/938 项、根路径 Production 构建与完整 Production 预览 Chromium E2E 195/195 通过。提交 `fc87979` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `de28cba7-e37a-4252-adcb-6a415232858a`，源提交 `fc87979`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名主题页](https://de28cba7.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。正式域名与部署别名线上专项各 2/2 通过：首页 85 条结构化记录/7 条高中物理、草稿标记、碰后速度 `−2.2/+3.8 m/s`、前后总动量 `7 kg·m/s` 与总平动动能 `26.5 J`、相对速度 `+6→−6 m/s`，且无页面错误。既有 Zod 注释及大分块提示保留；自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：高中动量——零动量与反向碰撞边界（已部署）
- 既有高中草稿 `senior-momentum-conservation-inelastic-collision` 将第二物体碰前速度范围从 −2–2 扩展至 −10–2 m/s，在一维、碰后粘连且外力冲量可忽略的模型内，展示总动量为零时静止、为负时共同速度反向；新增相向碰撞练习。`v_f=(m₁u₁+m₂u₂)/(m₁+m₂)`。不新增主题；高中分类、`draft`、`lastReviewed=null` 保持不变，课程映射与学科审核待核。物理方法参考 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 和 [§8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)。
- 严格 TypeScript、Vitest 147 文件/932 项、根路径构建、生产预览 Chromium E2E 192/192 通过。代码提交 `3dabbbd64d0ad154929e24d1e2ab781cc063da47` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `dcfa351b-175c-44be-87bc-278047129d20`，源提交 `3dabbbd`。动量[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)与[部署别名](https://dcfa351b.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上专项各 2/2，通过零速度、反向和练习；同一正式域名与新部署别名的平抛专项回归各 3/3 通过。自动化不等同真机、触控、读屏、课程映射或学科审核。


## 更早批次：既有高中平抛主题的可视化小改进（已部署）
不新增知识记录；仅改进既有高中物理草稿 `senior-horizontal-projectile`，保留高中分类、`draft` 与 `lastReviewed=null`。补充 `vₓ` 读数和练习、同一比例尺与图例、从抛出点出发的位移分解辅助线说明，并在 `v₀=0` 时不画水平速度箭头。高中必修2第 2.2.2 节参照[华东师范大学托管材料](https://bksy.ecnu.edu.cn/_upload/article/files/51/eb/3c1adf774e569c6143b4e852b26a/f56bcf1e-17b8-45e8-9d07-420a9c7db99a.pdf)；课程版本/教材映射和学科审核仍待核。

严格 TypeScript、Vitest 147 个文件/929 项、根路径 Production 构建及完整生产预览 E2E 190/190 通过（含平抛专项 3/3、320 px 窄屏、零水平速度和练习提交）。代码提交 `29b6e8f` 已推送公开 `main`，Cloudflare Pages Production 部署 `8aac9102-0ef2-44fa-a86f-d97132de779c`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)与[部署别名](https://8aac9102.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)线上专项各 3/3 通过，浏览器核对高中分类、草稿及默认参数中途读数。自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：竖直上抛——最高点返回抛出高度（已正式部署）
新增初中物理草稿 `junior-vertical-upward-descent`。向上为正，取最高点后的时间参数 `τ`，使用 `a=−g`、`h=hmax−½gτ²`、`v=−gτ`，定义域为 `0≤τ≤v₀/g`；忽略空气阻力，不含地面、碰撞或反弹。记录为 `draft`、`lastReviewed=null`，课程/学科审核待完成。

实现提交 `0284949` 与精确端点测试提交 `5bfb0b0` 已推送公开 `main`；严格 TypeScript、Vitest 147 个文件/927 项、根路径构建及 Production 预览 Chromium E2E 187/187 通过。Cloudflare Pages Production 部署 ID `ce553227-8884-4802-b9e7-135dd7becb9b`，标记源提交 `0284949`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)与[部署别名](https://ce553227.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)均已核对主题、草稿提示、公式及终点 `h=0 m、v=−20 m/s、t≈4.08 s`。自动化不等同真机、触控、读屏、课程映射或学科审核。

## 历史批次：竖直上抛——上升至最高点（已正式部署）
新增初中物理草稿 `junior-vertical-upward-throw`。取向上为正，`a=−g`、`v=v₀−gt`、`h=v₀t−½gt²`，仅计算 `0≤t≤v₀/g` 的上升阶段；最高点 `t_apex=v₀/g`、`h_max=v₀²/(2g)`。默认 `v₀=20 m/s、g=9.8 m/s²`，约 `2.04 s` 到达 `20.41 m`；最高点速度为零但重力加速度仍向下。记录保持 `draft`、`lastReviewed=null`，具体年级/教材映射及学科审核待核；动画不表示实验计时，也不模拟下降、地面或碰撞。方法参考 [OpenStax College Physics 2e §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension) 与 [§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)；教育部课程标准仅作课程范围参照。

实现提交 `21297a97e197444f74a59a21b3bc402e5c6ab404` 已推送公开 `main`；严格 TypeScript 检查、Vitest 145 个文件/917 项、根路径 Production 构建及 Production 预览 Chromium E2E 184/184 通过。Cloudflare Pages Production 部署 ID `57846b7b-fc6f-4270-b14c-f164073b3af8`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)与[部署别名](https://57846b7b.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)线上 Chromium 检查通过。自动化不等同真机、触控、读屏、课程映射或学科审核。

## 历史批次：小数乘整数十分位（已正式部署）
既有草稿增加一位小数补零输入模式和 `1.3×4=5.20` 示例及第四题，不新增知识点。实现提交 `12dc396a85a1912ffdac3cf9671f1dfe2625066b` 已推送；严格类型检查、Vitest 900 项、根路径构建及生产预览 Chromium 178/178 通过。Cloudflare Pages Production 部署 `30342b6e-777b-432e-b185-007a398a9e43`，正式域名与部署别名线上专项各 2/2 通过；课程映射和学科审核仍待核。

## 最新批次：小数加法双十分位模式
加法草稿支持双百分位、两种单边十分位及双十分位四种模式；新增 `6.6+5.5=12.10` 示例与第六道练习，不新增知识点。
代码提交 `001fbcc137ed009046a38c423e917ceebe85b1a3` 已推送公开 `main`；以该代码构建的根路径产物经 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `dd7b057c-0836-494d-b25d-0f87fe279df9`。Dashboard 显示 `main`，未记录源提交；构建来源由本地确定。[正式加法主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://dd7b057c.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。严格 TypeScript、Vitest 140 文件/896 项、根路径构建和完整 Production 预览 Chromium E2E 178/178 通过。正式域名与别名的加减法专项各 4/4 通过：四种精度、双补零、滑块隐藏与恢复、算例、第六题、刷新、320/390/1265 px 与无页面错误。既有 Zod 注释及大分块警告保留；自动化不等于真机、触控、读屏、课程或学科审核。

## 最新批次：小数减法双十分位模式
小数减法现支持双百分位、两种单边十分位及双十分位四种模式；新增示例与第六题 `5.1−2.8=2.30`。不新增主题，仍为草稿，教材与学科审核待核。
代码提交 `d0e5ed0` 已推送公开 `main`；从该代码构建的根路径文件通过 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `d65d1a46-1085-4860-b384-ebf540cd7547`。Dashboard 标识 `main`，未记录源提交；代码来源由本地构建确定。正式[主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)和[部署别名](https://d65d1a46.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)线上 Chromium 专项各 2/2 通过：四种精度、双补零、隐藏滑块与值恢复、`5.1−2.8=2.30`、A<B 防护、第六题、Hash 刷新、320/390/1265 px 布局及无页面错误。自动化不代表真机触控、读屏或课程/学科审核。

## 最新批次：小数减法 B 十分位混合模式
既有 `primary-decimal-subtraction` 草稿现支持双百分位与两种单边十分位混合模式。新增 A 百分位/B 十分位模式把 `2.8` 按百分位补成 `2.80`，隐藏 B 百分位滑块并在切回时恢复其值；示例和新增第五道练习 `5.13−2.8=2.33` 展示十分位向个位借位。负差仍被阻止，主题仍待课程/学科审核。

代码提交 `3177ee7ce8ccc0e960af641e2011f93719ef09ef` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `95ddf4f0-c7d8-4c62-ab62-9d7c9be70cce`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)、[部署别名](https://95ddf4f0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)）。严格 TypeScript 检查、Vitest 140 文件/893 项、根路径 Production 构建、Production 预览 Chromium E2E 178/178 通过；正式域名与部署别名线上专项各 2/2 通过，覆盖借位、补零、滑块切换恢复、边界保护、练习及响应式选项。自动化不等同真机、触控、读屏或学科审核。

## 上一批：小数加法 B 十分位混合模式
既有草稿新增 A 百分位/B 十分位模式，显示 `5.5=5.50`，新增 `6.68+5.5=12.18` 示例与第五道练习；保留原有两种模式，主题总数仍为 81，其中小学数学 28 条。年级/教材映射与学科审核待核。

代码提交 `d5046b1b4884770e7d3cce29e8949c079d0ff313` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `aa28e0a1-2110-44d7-a8b8-d5cb4b026eee`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://aa28e0a1.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)）。严格类型检查、Vitest 140 文件/890 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 通过；正式域名与部署别名线上专项各 2/2，通过三种模式、补零、隐藏滑块与值恢复、进位、练习、Hash 刷新和 320/390/1265 px 布局检查。既有大分块警告仍在；桌面自动化不等同真机、触控、读屏或学科审核。

## 上一批：小数乘小数双十分位模式
既有草稿现支持四种输入精度组合，新增两个因数均以十分位输入的模式及 `0.6×0.3=0.1800` 示例、练习；总计仍为 81 条记录，其中小学数学 28 条。因数 0–1、四位积和面积格仅为图示范围，课程映射及学科审核待核。

代码提交 `4c2dd346666f38d5b8fbabbb041e060c5aa5564c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f9965cec-897f-4381-988c-589a3c7586aa`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://f9965cec.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。严格 TypeScript 检查、Vitest 889 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177、本地目标及正式/部署域名线上目标各 3/3 通过；主题保持草稿。


## 上一批：小数乘小数 B 十分位混合模式
既有草稿支持双百分位及两种单边十分位混合模式，新增 `0.24×0.3=0.0720` 示例与练习，未增加知识点；81 条记录中小学数学 28 条，年级/教材映射及学科审核待核。

代码提交 `087631cacdf1a5bcd8c7c22fed4f24d26cc4738d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `fc8defb7-c574-4138-a8c5-4d9b99b6b9ac`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://fc8defb7.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。严格类型检查、Vitest 140 个文件/887 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 176/176 均通过；当时正式站与别名线上专项各 2/2 通过。


## 更早批次：混合精度小数乘小数
既有 `primary-decimal-times-decimal` 草稿新增 A 十分位/B 百分位模式与 `0.6×0.36=0.2160` 示例、练习，保留双百分位模式；不新增知识点，当前仍为 81 条结构化记录、其中小学数学 28 条。数学和教材年级映射仍待审核。

代码提交 `a6d7596d29cdb631742496001dec16705f50c259` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e9ea638a-4e5f-441a-91bd-4b919a1f6640`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://e9ea638a.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。 严格类型检查通过；Vitest 140 个文件/884 项；开发服务器及根路径生产预览 Chromium E2E 各 176/176；`VITE_BASE_PATH=/ npm run build` 通过，保留既有依赖注释和大分块警告。正式域名和别名各 2/2 项线上 Chromium 专项通过，覆盖首页计数 81/28、草稿、公式、两种模式、补零与切回恢复、零/满格边界、四道练习、320/390/1265 px 布局和 Hash 深链刷新。桌面自动化及模拟视口不等于真机、触控、读屏、课程映射或学科审核。


历史统计快照曾记录 98 条结构化数据：小学数学 28、初中数学 4、高中数学 14、初中物理 44、高中物理 8；工程演示 0 条。该数字不是当前源码注册表或运行时总数；本清单亦不等同于课程标准映射完成或学科审查结论。年级标注为常见教材编排参考；课程标准按学段/课程内容组织要求，具体教材的年级、单元顺序可能不同。

## 小学数学目录骨架

| 导航年级 | 课程标准学段 | 参考主题（规划目录，不表示全部已开发） |
|---|---|---|
| 一年级 | 第一学段（1–2 年级） | 数的认识与 20 以内加减；位置、分类与常见平面图形；长度、时间初步认识 |
| 二年级 | 第一学段（1–2 年级） | 表内乘除；长度与测量；数据收集整理 |
| 三年级 | 第二学段（3–4 年级） | 多位数运算与分数初步；周长、面积；时间、质量与数据表达 |
| 四年级 | 第二学段（3–4 年级） | 整数运算与小数初步；角、平行与四边形；平均数与数据分析 |
| 五年级 | 第三学段（5–6 年级） | 分数、小数与数量关系；多边形面积与立体图形；因数倍数与统计 |
| 六年级 | 第三学段（5–6 年级） | 比、百分数与比例；圆与综合测量；统计与简单可能性 |

以上为便于导航的参考顺序，不是全国统一逐年级规定。小学条目目前优先记录常见年段，暂未绑定到某个教材版本或具体册次。

## 初中数学目录骨架

| 导航年级 | 课程标准学段 | 参考主题（规划目录，不表示全部已开发） |
|---|---|---|
| 七年级 | 第四学段（7–9 年级） | 有理数与代数式；一元一次方程与不等式；平面图形与数据整理 |
| 八年级 | 第四学段（7–9 年级） | 实数、方程组与函数；三角形、全等与勾股定理；一次函数与数据分析 |
| 九年级 | 第四学段（7–9 年级） | 二次函数与方程；相似、圆与锐角三角函数；概率与综合应用 |

上述年级分布仅为常见教学编排参考，不代表课程标准对具体年级、教材册次或单元顺序作出统一规定。目录当前只建立结构骨架，不能把规划主题计入已覆盖内容。

## 高中数学阶段四（有限启动范围）

高中数学按主题逐步建设，本项目当前不建立全国统一的年级、册次或教学顺序映射；结构化主题表只记录已实现的有限范围，不构成完整高中数学目录。定积分基础已启动一个有界实例：用左右端点矩形和逼近 y=x 在 [0,2] 上的非负面积；另有正四棱锥截面积积分体积应用，二者范围不同。概率与统计等更广主题继续按后续小批次规划。

## 高中物理阶段六（首批代表主题）

当前登记 60 个代表主题，不代表高中物理课程已完整覆盖；课程模块、课程标准版本与具体教材章节映射仍待逐项核对。带电粒子主题仅研究平行板中央区域的理想匀强电场中，粒子从中线水平进入后的首次碰板/右端出场；弹性碰撞主题只对照给定的一维理想碰前/碰后状态，不模拟接触过程或碰撞时长；库仑定律主题仅研究真空中同一直线上两个静止点电荷的作用力；点电荷电场专题仅描述单个静止源在 `r>0` 处的径向场；点电荷电势专题仅讨论单一固定源与试探电荷、无穷远参考零点及 `r>0`，不含多源叠加；单点电荷电势差专题仅比较同一固定源的两场点，按 `V_B−V_A` 定义差值；双点电荷电势专题仅将两固定源在其间场点的带符号标量贡献相加，不计算电场矢量或电势能；两点电荷电场专题仅计算两静止源之间同一直线场点的带符号分量；这些条目均不代表相关模块的完整覆盖。

## 当前结构化记录

当前运行时主题总数 **257**，其中小学数学 **64** 个、初中数学 **32** 个；高中数学共 **57** 个。

| ID | 主题 | 学段/范围标注 | 公式或关系 | 状态 | 动画与练习 |
|---|---|---|---|---|---|
| `uniform-motion` | 路程、速度与时间：匀速直线运动 | 小学数学主题参考；年级、教材版本待核 | `s=vt`；`v=s/t`（`t>0`）；`t=s/v`（`v>0`） | 草稿 | 同方向匀速直线模型；m/s、s、m 同单位示例；三道分别求路程、速度、时间的练习；原工程演示迁入小学数学，动画限恒速、不含变速/转弯 |
| `primary-number-composition` | 20 以内数的组成：十和个位 | 小学数学主题参考；具体年级与教材版本待核 | `n=10t+u`，`t=floor(n/10)`，`u=n−10t`，`0≤n≤20` | 草稿 | 独立懒加载 SVG；0–20 整数按完整的十与剩下的个位表示并可互相转换；例 `14=10×1+4`、`20=10×2+0`；3 道练习；不涉及其他拆分方法、加减策略或应用题 |
| `primary-fraction-comparison` | 分数的意义与同分母比较 | 三至四年级常见编排参考 | 同整体、同分母时比较分子 | 草稿 | 8 等分条形图；1 道可提交练习 |
| `primary-fraction-comparison-different-denominators` | 异分母分数大小比较：先通分再比较 | 小学数学主题参考；具体年级与教材版本待核 | `a/b ⋄ c/d ⇔ a(L/b)/L ⋄ c(L/d)/L`，`L=lcm(b,d)`（`b,d=2..10`、`b≠d`、`1≤a<b`、`1≤c<d`） | 草稿 | 专属懒加载 SVG 三阶段讲解；默认 `2/3>3/5`，通分为 `10/15>9/15`；只用最小公分母比较；不含零分数、其他比较方法、排序或其他运算 |
| `primary-fraction-addition-same-denominator` | 同分母分数加法：合并相同大小的份数 | 小学数学主题参考；具体年级与教材版本待核 | `a/n+b/n=(a+b)/n`（`n=2..12`、`a+b≤n`） | 草稿 | 专属懒加载 SVG；默认 `3/8+2/8=5/8`，按不约分格式作答；`a+b=n` 保留 `n/n`；不含异分母、约分或大于一整体 |
| `primary-fraction-addition-different-denominators` | 异分母分数加法：先通分再合并相同份数 | 小学数学主题参考；具体年级与教材版本待核 | `a/b+c/d=[a(L/b)+c(L/d)]/L`，`L=lcm(b,d)`（`b,d=2..10`、`b≠d`、`0≤a<b`、`0≤c<d`、和≤1） | 草稿 | 独立懒加载 SVG；默认 `1/3+1/4=7/12`，先求最小公分母、通分成等值分数再加分子；保留公分母、不约分；不含减法、乘除或超过一个整体 |
| `primary-fraction-subtraction-same-denominator` | 同分母分数减法：从相同大小的份数中取走 | 小学数学主题参考；具体年级与教材版本待核 | `b/n−a/n=(b−a)/n`（`n=2..12`、`0≤a≤b≤n`） | 草稿 | 专属懒加载 SVG；默认 `7/8−2/8=5/8`，以 n 等分条表示从 b 份中拿走 a 份、留下 b−a 份；结果保留同分母原始形式；不含异分母、负结果或约分 |
| `primary-fraction-subtraction-different-denominators` | 异分母分数减法：先通分再相减 | 小学数学主题参考；具体年级与教材版本待核 | `a/b−c/d=[a(L/b)−c(L/d)]/L`，`L=lcm(b,d)`，`a/b≥c/d`（`b,d=2..10`、`b≠d`、非负真分数） | 草稿 | 独立懒加载 SVG；默认 `3/4−1/3=9/12−4/12=5/12`，先求最小公分母、通分再减分子；保留公分母不约分；不含负差 |
| `primary-equivalent-fractions` | 等值分数：同乘分子和分母表示同一部分 | 小学数学主题参考；具体年级与教材版本待核 | `a/n=(ka)/(kn)`（`n=2..10`、`0≤a≤n`、`k=2..6`） | 草稿 | 独立懒加载 SVG；默认 `1/2=2/4`，逐份细分同一整体并同步扩展分子分母；不含约分、通分、分数运算或应用题 |
| `primary-fraction-simplification` | 分数约分为最简分数 | 小学数学主题参考；具体年级与教材版本待核 | `a/b=(a÷g)/(b÷g)`，`g=gcd(a,b)`，`0<a<b` | 草稿 | 独立懒加载 SVG；默认 `10/15=2/3` 并检查 `gcd(2,3)=1`；已最简的 `2/3` 保持不变；交互演示分母 2–20；不含零分子、假分数、带分数或其他运算 |
| `primary-fraction-multiplication-area` | 分数乘法：用矩形面积模型理解分数相乘 | 小学数学主题参考；具体年级与教材版本待核 | `(a/b)×(c/d)=ac/(bd)`（`2≤b,d≤12`、`1≤a<b`、`1≤c<d`） | 草稿 | 专属懒加载 SVG；矩形分为 `bd` 个等面积小格，交叉区域 `ac` 格；默认 `2/3×3/5=6/15=2/5` 并约分；不含零分数、假分数、带分数、分数乘整数或其他分数运算 |
| `primary-integer-times-proper-fraction` | 整数乘正真分数：把同一分数重复 n 组 | 小学数学主题参考；具体年级与教材版本待核 | `n×(a/b)=(n×a)/b`（`1≤n≤6`、`2≤b≤12`、`1≤a<b`） | 草稿 | 专属懒加载 SVG 重复等组；默认 `4×2/5=8/5=1 3/5`；显示未约分假分数、不约分并给出带分数/整数；不含分数乘分数 |
| `primary-proper-fraction-divided-by-integer` | 正真分数除以正整数：平均分成 n 份 | 小学数学主题参考；具体年级与教材版本待核 | `a/b÷n=a/(bn)`（`0<a<b`、`n>0`） | 草稿 | 专属懒加载 SVG；默认 `2/3÷4=2/12`，把每个三分之一再切为四个十二分之一并等分给四份；结果不约分；一般式由单位分数等分模型推导；不含分数除分数、整数除以分数、带分数或小数 |
| `primary-improper-fraction-mixed-number-conversion` | 假分数与带分数互化：按分母成组 | 小学数学主题参考；具体年级与教材版本待核 | `p=kq+r`，`p/q=k+r/q`（`q=2..12`、`1≤k≤4`、`0≤r<q`） | 草稿 | 专属懒加载 SVG；默认 `8/5=1 3/5`、整除 `12/4=3`、反向 `2 2/7=16/7`；保留原分母、不约分；不含真分数转带分数或其他分数运算 |
| `primary-rectangle-area` | 长方形的周长与面积 | 三至四年级常见编排参考 | `S = ab`；`P = 2(a+b)` | 草稿 | 单位方格计数；分别读面积和周长；1 道练习 |
| `cuboid-volume` | 长方体与正方体的体积 | 小学数学主题参考；年级、教材版本待核 | `V=lwh=Bh`；正方体 `V=a³` | 草稿 | 复用长方体 3D 场景；长宽高 1–6 cm、步长 0.5 cm；显示底面积、累积高度与目标体积；三边相等时显示正方体特例；3 道练习 |
| `primary-triangle-area` | 三角形面积的拼接推导 | 五至六年级常见编排参考 | `S = bh/2` | 草稿 | 两块全等三角形拼成平行四边形；1 道练习 |
| `primary-parallelogram-area` | 平行四边形面积的剪拼转化 | 五至六年级常见编排参考 | `S = bh` | 草稿 | 沿对应高剪拼成长方形；1 道练习 |
| `primary-trapezoid-area` | 梯形面积：两底之和乘高的一半 | 小学数学主题参考；具体年级与教材版本待核 | `S=½(a+b)h` | 草稿 | 专属懒加载 SVG；沿对角线分成两块高均为 h 的三角形并显示 `½ah+½bh`；默认 `a=4、b=8、h=3 cm` 得 `18 cm²`，另验半整数面积 `16.5 cm²`；明确斜边不是高；不含周长、复合图形或不规则图形 |
| `primary-circle-area-derivation` | 圆面积公式动态推导 | 五至六年级常见编排参考；年级与教材版本待核 | `S = πr²`；极限下底趋近 `πr`、高为 `r` | 草稿 | 扇形分割与交错排列；半径/扇形数交互；1 道练习 |
| `primary-circle-circumference` | 圆周长与直径的关系 | 五至六年级常见编排参考；年级与教材版本待核 | `C = πd = 2πr`；`π=C/d` | 草稿 | 理想圆周长展开并比较直径刻度；直径/模拟读数误差交互；1 道练习 |
| `primary-angle-measurement-protractor` | 用量角器测量和画整度角 | 小学数学主题参考；具体年级与教材版本待核 | `m(∠AOB)=θ°`；`0°≤θ≤180°` | 草稿 | 半圆量角器含 181 个逐度刻度、每 10°标数；中心对准顶点，0°基线对齐 OA，从 OA 对应的正确 0°端读取 OB；也可按指定整度角定位 OB 作图；默认 60°，练习覆盖小角、整十角和 0°/180°端点；不扩展到角分类、角关系、三角函数或复合几何 |
| `primary-angle-classification` | 角的分类：锐角、直角、钝角与平角 | 小学数学主题参考；具体年级与教材版本待核 | `0°<θ<90°`；`θ=90°`；`90°<θ<180°`；`θ=180°` | 草稿 | 独立懒加载 SVG；以 90°作基准动态比较角度，逐步显示射线、弧和四类范围；1°–180°整度凸角，0°零角和大于180°反角不纳入；4道分类练习；不含量角器测量/作图、角关系或三角函数 |
| `primary-angle-complementary-supplementary` | 余角与补角：角度和决定关系 | 小学数学主题参考；具体年级与教材版本待核 | `α+β=90°`（互余）；`α+β=180°`（互补） | 草稿 | 独立懒加载 SVG；以 1°–89°整度示例角分别求余角和补角，四个角画在不同顶点；已知角用 `90°−α` 或 `180°−α` 求另一角；练习含 90°+90°；关系不要求相邻；不扩展到量角器、角分类、垂直角、平行线或三角形角和 |
| `primary-decimal-number-line` | 小数在数轴上的位置 | 三至四年级常见编排参考 | `0.1 = 1/10`；`x = n + m/10`（`0 ≤ m < 10`） | 草稿 | 0–2 范围的一位小数十分位数轴定位；1 道可提交练习 |
| `primary-decimal-place-value` | 小数的位值与百分之一 | 三至四年级常见编排参考；教材版本与年级待核 | `x=a/10+b/100`（a、b 为 0–9 数字） | 草稿 | 百分格整列和单格对应十分位与百分位；位值/进度交互；1 道练习 |
| `primary-decimal-addition` | 小数加法中的数位对齐与进位 | 小学数学主题参考；不绑定年级或教材 | `x=m+a/10+b/100`、`y=n+c/10+d/100`；十分位输入的百分位为 0，以整数百分之一精确计算 | 草稿 | 两个 1.00–9.99 加数；支持双百分位、两种单边十分位和双十分位；示例 `6.6+5.5=12.10`；缺位补 0，最大和 19.98；6 道练习 |
| `primary-decimal-addition-thousandths` | 千分位小数加法中的数位对齐与连续进位 | 小学数学主题参考；千分位方法扩展示例，不绑定年级或教材 | `x+y=(N_A+N_B)/1000` | 草稿 | 专属懒加载 SVG；固定三位加数 1.000–9.999；整数千分之一从千分位逐列相加并连续进位；默认 `5.997+2.006=8.003`，另例 `1.999+8.001=10.000` 进至十位；和范围 2.000–19.998；3 道练习；不含负数输入、混合精度或其他运算 |
| `primary-decimal-subtraction` | 小数减法中的数位对齐、退位与负差 | 小学数学主题参考；不绑定年级或教材 | `x−y=[100m+10a+b−(100n+10c+d)]/100`；若 A<B，则 `x−y=−(y−x)` | 草稿 | 两个 1.00–9.99 数；双百分位、两种单边十分位与双十分位四种模式，缺位补 0 并隐藏滑块、切回恢复；A<B 时交换列算顺序求绝对差后显示负号；范围 `−8.99–8.99`；例 `5.1−2.8=2.30`、`1.13−9.87=−8.74`；7 道练习 |
| `primary-decimal-subtraction-thousandths` | 千分位小数减法中的数位对齐与连续退位 | 小学数学主题参考；千分位方法扩展示例，不绑定年级或教材 | `x−y=(N_A−N_B)/1000`（`N_A≥N_B`） | 草稿 | 固定输入 1.000–9.999、A≥B 和三位小数；整数千分之一逐列计算，展示百分位→千分位、十分位→百分位、个位→十分位借位；默认 `5.003−2.678=2.325`；A<B 显示范围提示、不生成负差；3 道练习 |
| `primary-ratio-meaning` | 比的意义与比值 | 小学数学主题参考；年级与教材版本待核 | 红:蓝=`a:b`，最简整数比；比值=`a÷b` | 草稿 | 红球 `a=0–12`、蓝球 `b=1–12` 的同单位整数计数；保持红:蓝顺序；默认 `6:4=3:2`，比值 `3/2=1.5`；非终止小数仅作带约等号的近似读数；独立懒加载分步 SVG 动画和 3 道练习 |
| `primary-percent-meaning` | 百分数的意义 | 小学数学主题参考；年级和教材版本待核 | `n% = n/100 = n÷100` | 草稿 | 独立懒加载 100 格图；目标整数 0–100，进度逐格填色；百分数、分数与小数对应；3 道练习；不覆盖一般百分数应用 |
| `primary-average-meaning` | 平均数的意义 | 小学数学主题参考；年级和教材版本待核 | `平均数=总和/数据个数` | 草稿 | 4 个整数数据 0–20；默认 2、4、6、8；逐渐均分动画；练习答案 5、6、7.5；上一批自动化验证通过并已部署；正式站 3 项 Chromium Playwright 验收通过（390/320px 桌面视口模拟，含首页交互、无横向溢出、三道练习、Hash 刷新、草稿提示、四柱进度、`20÷4=5`、`24÷4=6` 与播放/暂停/重置），不等同真机/触屏/读屏验收
| `primary-scaled-pictograph` | 象形统计图：读图例并比较分类数量 | 小学数学主题参考；具体年级与教材版本待核 | `Nᵢ=pᵢ×u`；`D=(pₘₐₓ−pₘᵢₙ)×u` | 草稿 | 四类固定数据（苹果/香蕉/橙子/梨）；各类 3/5/2/4 个完整星形；图例每个星形 1–5 票，默认香蕉 10 票、橙子 4 票、相差 6 票；3 道练习；不含半图标或自定义数据编辑；CCSS 3.MD.B.3 仅作缩放图概念参考，其中多少比较明确指条形图，不推断中国年级映射 |
| `primary-simple-bar-chart` | 简单条形统计图：分类数据的数量比较 | 小学数学主题参考；具体年级与教材版本待核 | `h_i=kf_i`（`f_i≥0、k>0`） | 草稿 | 四类水果计数，整数 0–20；从 0 起的统一纵轴、等宽分开条形、保留零数量类别；默认 6、4、8、2；3 道练习；OpenStax §8.2 仅作方法参考；课程年级映射待核 |
| `primary-double-bar-chart` | 双条形统计图：比较两组固定分类数据 | 小学数学主题参考；具体年级与教材版本待核 | `hᵢⱼ=kfᵢⱼ`（`fᵢⱼ≥0、k>0`） | 草稿 | 四类水果的固定假设数据，两班各 20 人；同类两柱并排，共用 0–10 人纵轴、零基线与每格 2 人，图例区分甲/乙班；数据非真实调查、不可编辑；3 道练习；Open University 与 K12 LibreTexts 仅作双组条形图方法参考；不推断中国教材年级映射 |
| `primary-pie-chart-fixed-categories` | 扇形统计图：固定分类数据的整体份额 | 小学数学主题参考；具体年级与教材版本待核 | `pᵢ=fᵢ/N`；`θᵢ=360°×fᵢ/N`（完整圆周角推导） | 草稿 | 固定 16 名学生各选一种；读书/足球/画画/音乐为 8/4/2/2；份额 `1/2、1/4、1/8、1/8`，圆心角 `180°、90°、45°、45°`；互斥且穷尽；不讲百分率、概率、趋势或总体推断；不开放编辑；不推断中国教材年级映射 |
| `primary-dot-plot-fixed-integer-data` | 点图：在数轴上读取数值频数 | 小学数学主题参考；具体年级与教材版本待核 | 每个点=1 条；`f(x)` 为数值 x 的点数 | 草稿 | 0–4 数轴上的固定 12 条虚构整数记录，每个点代表一条记录，相同值逐个向上堆叠；最终频数为 1、2、4、2、3；只练读数与频数比较；CCSS 6.SP.B.4、Illustrative Mathematics 仅作方法参考，不推断中国教材年级映射 |
| `primary-histogram-equal-width-fixed-integer-data` | 直方图：按等宽区间读取整数数据频数 | 小学数学主题参考；具体年级与教材版本待核 | `fⱼ=# {i: aⱼ≤xᵢ<aⱼ+w}`，`w=5` | 草稿 | 20 条固定虚构整数阅读时长记录分入 `[0,5)`、`[5,10)`、`[10,15)`、`[15,20)`；等宽 5 分钟、左闭右开、相邻矩形无缝；频数 4、5、6、5，合计 20；只读区间频数，不含不等宽区间、频率密度、概率推断或开放编辑；OpenStax §2.2 与 NIST 仅作统计图方法参考 |
| `primary-box-plot-fixed-integer-data` | 箱线图：由五数概括画出箱与须 | 小学数学主题参考；具体年级与教材版本待核 | `S₅=(min,Q₁,Q₂,Q₃,max)`；排除整体中位数后取两半中位数 | 草稿 | 固定记录 `[7,2,11,4,9,3,5]`；排序后五数概括为 2、3、5、9、11；数轴箱体 `[3,9]`、中位线 5、须端 2 与 11；仅表示五数概括，不做异常值围栏、IQR 规则、组间比较、总体推断或开放输入；OpenStax、NIST、LibreTexts 仅作箱线图方法参考，不推断中国教材年级映射 |
| `primary-stem-and-leaf-fixed-integer-data` | 茎叶图：按位分组并读取固定整数记录 | 小学数学主题参考；具体年级与教材版本待核 | `x=10s+ℓ`（十位茎 `s`、个位叶 `ℓ`） | 草稿 | 20 条固定虚构两位整数记录，茎升序、行内叶升序；重复叶保留，每叶对应一条记录；键 `2&nbsp;|&nbsp;3 = 23`；不含开放输入；不含并列茎叶图、异常值规则或总体推断；OpenStax §2.1 仅作茎叶图方法参考 |
| `primary-median-fixed-integer-data` | 中位数：排序后寻找中央值 | 小学数学主题参考；具体年级与教材版本待核 | 先升序排序；奇数 `n` 取一个中央值，偶数 `n` 取两个中央值的算术平均 | 草稿 | 7 条示例排序后 `M=8`；6 条示例中央值为 `6、7`，中位数 `M=(6+7)/2=6.5`；重复记录保留；不含众数、异常值、四分位数、分组数据、总体推断或开放输入 |
| `primary-mode-fixed-integer-data` | 众数：用最高频数识别最常见数值 | 小学数学主题参考；具体年级与教材版本待核 | `f(v)=值 v 出现的次数`；达到最高频数的值为众数 | 草稿 | 固定记录 `[4,6,3,6,5,6,3]` 的众数为 6；`[1,1,2,2,3,4]` 的 1、2 并列为众数；`[2,5,7,9]` 四个不同值均只出现一次时无众数；逐值数频数、不开放输入；OpenStax §2.5、Prealgebra §5.5 仅作定义和方法参考 |
| `primary-frequency-table-fixed-integer-data` | 固定整数数据的频数表：逐值计数与总数核验 | 小学数学主题参考；具体年级与教材版本待核 | `f(v)=# {i:xᵢ=v}`；`Σᵥf(v)=n` | 草稿 | 固定记录 `[2,1,3,2,4,1,5,3,2,4,1,2,5,3,4]` 中 `1、2、3、4、5` 的频数为 `3、4、3、3、2`，合计 `3+4+3+3+2=15`，与 15 条记录相等；只做升序逐值计数与合计核验，不比较众数或讲相对频数/百分率；OpenStax §1.3、NIST 仅作定义与方法参考 |
| `primary-range-fixed-integer-data` | 极差：最大值与最小值之差 | 小学数学主题参考；具体年级与教材版本待核 | `R=x_max−x_min` | 草稿 | 固定整数记录 `[9,4,16,7,12]` 与 `[4,4,5,15,16,16]` 端点均为 4、16，极差都为 12；`[6,11,8,9]` 极差为 5；重复记录保留；极差不描述中间数据的分散情况；不含其他离散程度指标、异常值、分组数据、总体推断或开放输入；NIST §1.3.5.6 仅作方法参考，不推断中国教材年级映射 |
| `primary-interquartile-range-fixed-integer-data` | 四分位距：Q₃−Q₁ 表示中间一半数据的跨度 | 小学数学主题参考；具体年级与教材版本待核 | `IQR=Q3−Q1` | 草稿 | 固定整数记录按明确的上下半组中位数约定求 Q₁、Q₃；奇数条先排除总中位数、偶数条平分；示例 `IQR=9`、`IQR=6`；解释 Q₁ 到 Q₃ 之间中间 50% 的跨度；不含异常值围栏、其他离散程度指标、分组数据、总体推断或开放输入；NIST、OpenStax 仅作定义和解释参考，不推断中国教材年级映射 |
| `primary-mean-absolute-deviation-fixed-integer-data` | 平均绝对偏差：平均每条记录离算术平均数多远 | 小学数学主题参考；具体年级与教材版本待核 | `MAD=(1/n)Σabs(xᵢ−x̄)` | 草稿 | 固定记录 `[2,4,4,6]`、`[1,3,5,7]` 的算术平均数均为 4；绝对偏差分别为 `[2,0,0,2]`、`[3,1,1,3]`，MAD 分别为 1、2；中心是算术平均数，不是中位数；不含中位绝对偏差、极差、IQR、方差、标准差、分组数据、总体推断或开放输入；Khan Academy 与 Statistics by Jim 仅作定义/单位参考 |
| `primary-variance-standard-deviation-fixed-integer-data` | 固定整数记录的方差与标准差：平均平方偏差与开平方 | 小学数学主题参考；具体年级与教材版本待核 | `σ²=(1/N)Σ(xᵢ−μ)²`；`σ=√σ²` | 草稿 | 三组固定记录 `[1,1,3,3]`、`[0,0,4,4]`、`[2,2,2,2]` 的方差为 1、4、0，标准差为 1、2、0；使用整体分母 N，不使用样本 n−1 或作总体推断；方差单位平方，标准差回到原记录单位；OpenStax §2.7、NIST 仅作定义/单位参考 |
| `primary-simple-line-chart` | 简单折线统计图：按时间观察变化 | 小学数学主题参考；具体年级与教材版本待核 | `P_i=(t_i,y_i)`；`Δ_i=y_{i+1}-y_i` | 草稿 | 周一至周五五个时间点，温度整数 0–30°C；统一纵轴从 0 起、每格 5°C；逐步标点并按序连接；默认 12、16、14、22、20；3 道练习；OpenStax Introductory Statistics 2e §2.2 仅作方法参考；连线不是中间实测或预测 |
| `primary-decimal-times-integer` | 小数乘整数：把小数转化为整数计算 | 小学数学主题参考；年级、教材版本待核；不映射具体年级 | `H=100m+10a+b`；`x=H/100`；`P=nH/100` | 草稿 | 将 `x=0.00–9.99` 表示为整数个百分之一后乘 `n=0–9`；默认 `0.24×3=0.72`，含整数部分示例 `1.38×4=5.52`，最大端点 `9.99×9=89.91`；两位数整单位用精确计数及最多 8 个单块摘要表示；5 道示例、3 道练习；OpenStax §5.2 与 Illustrative Mathematics 5.NBT.B.7 仅作方法参考 |
| `primary-decimal-times-integer-thousandths` | 千分位小数乘整数：逐列计算与进位 | 小学数学主题参考；千分位方法扩展示例，不绑定年级或教材 | `x=M/1000`；`M=1000m+100a+10b+c`；`P=nM/1000` | 草稿 | 固定因数 `1.000–9.999`，乘数 `0–9`；以整数千分之一逐列乘并传递进位；默认 `2.037×4=8.148`，连续进位 `1.999×9=17.991`，最大 `9.999×9=89.991`；三位小数保留末尾零；4 道练习；不含负数输入或非整数乘数；OpenStax §5.2 仅作算法方法参考 |
| `primary-decimal-times-decimal` | 小数乘小数：百分位因数与面积格 | 小学数学主题参考；年级、教材版本与单元顺序待核 | `x=A/100`、`y=B/100`；`P=AB/10,000`；十分位输入时相应有 `A=10T_A`、`B=10T_B` 或二者均成立 | 草稿 | 因数范围 0–1；双百分位、A 十分位/B 百分位、A 百分位/B 十分位、双十分位；`0.6×0.36=0.2160`、`0.24×0.3=0.0720`、`0.6×0.3=0.1800`；概念 100×100 面积格、积显示四位；七道示例、六道练习；动画范围不限制一般乘法；来源仅供数学方法参考，不代表课程映射或学科审核 |
| `primary-decimal-integer-division` | 小数除以整数：按百分之一份数做竖式 | 小学数学小数除法主题参考；年级、教材版本和单元顺序待核 | 百分位模式 `x=H/100`；十分位模式 `x=T/10=(10T)/100`；`q=x/n`；`H=kn+r` | 草稿 | 保留默认 `H=0–999`、`n=1–9`；新增 `precisionMode` 十分位模式 `T=0–99`，归一化 `H=10T`，显示原始十分位和补零百分位，隐藏 H 滑块；切回时恢复 H 值。示例 `6.4÷2=3.20`、`6.4÷3≈2.13`；4 道练习（含 6.4÷2），保留 3 道既有练习；负数、负除数、分数除数及超过两位小数精度未纳入。OpenStax §5.2 与 Illustrative Mathematics 5.NBT.B.7 仅作算法/位值方法参考，不代表中国课程映射或学科审核；完整验收通过：typecheck、Vitest 140 个文件/882 项、根路径构建、开发/预览 Chromium E2E 各 176/176；Production ID `913a4a28-9099-4160-a4f9-f97ee0bd90f0`，正式主题页与部署别名线上专项均通过；课程映射与学科审核待核 |
| `primary-proportion-solving` | 比例的基本性质与解比例 | 小学数学比例主题参考；教材年级与版本待核 | `a:b=c:d ⇔ ad=bc`（`b,d≠0`）；`a:b=c:x ⇒ x=bc/a`（`a,b,c>0`） | 草稿 | 独立懒加载分步 SVG；输入 `a,b,c=1–99` 正整数，求解 `a:b=c:x`；优先显示约分精确分数，循环小数带 `≈` 六位近似；3 道练习；参考 OpenStax Prealgebra 2e §6.5，仅作数学方法参考 |
| `primary-map-scale` | 比例尺：地图距离与实际距离 | 小学数学比例应用草稿；年级与教材版本待核 | `1:n=d图上:d实地`（同单位）；`d实地(cm)=d图上(cm)×n` | 草稿 | 独立懒加载分步 SVG；图上直线距离 1–10 cm（步长 0.5）、分母 `n=10,000–100,000`（步长 10,000）；默认 `3 cm、1:50,000→150,000 cm=1,500 m=1.5 km`；三道练习；只计算地图两点间实地平面直线距离，不代表道路路线，不模拟地形/投影/测量误差；教育部课标仅作课程范围背景，USGS Map Scale Help 与 Open Up Resources Grade 7 Lesson 11 仅作概念和方法参考，不代表中国教材映射或学科审核 |
| `primary-length-unit-conversion` | 长度单位换算：mm、cm、m、km | 小学数学长度主题参考；年级与教材版本待核对 | `10 mm=1 cm`；`100 cm=1 m`；`1000 m=1 km` | 草稿 | 1–1000 整数输入，支持 mm、cm、m、km 的双向与跨级等值换算；四步讲解进度；3 道练习；只涉及独立长度单位，不涉及地图、面积、体积、速度或混合单位；依据 NIST 与 BIPM 单位关系 |
| `primary-ratio-allocation` | 按比例分配 | 小学数学比例应用主题参考；年级与教材版本待核对 | `u=T/(p+q)`；`A=pu`；`B=qu` | 草稿 | 两部分正整数份数比、非负整数总量；默认 `75` 按 `2:3` 分成 `30` 与 `45`；仅当 `T` 能被 `p+q` 整除时输出整数份额；余数显式提示、不舍入也不丢弃；零总量说明 `0:0` 未定义；专属分步 SVG 和三道练习；方法来源仅作数学参考，不作中国教材映射或学科审核 |
| `primary-three-part-ratio-allocation` | 三部分按比例分配 | 小学数学比例应用参考；年级与教材版本待核对 | `n=p+q+r`；`u=T/n`；`A=pu`；`B=qu`；`C=ru` | 草稿 | 三部分正整数份数比、非负整数总量；默认 `120` 按 `2:3:5` 分成 `24、36、60`；仅当 `T` 能被 `p+q+r` 整除时输出三个整数份额；余数只显示商和余数，不舍入、不丢弃或再分配；零总量三份为 0，但 `0:0:0` 未定义；独立五步 SVG、第三份数控件和三道练习；Third Space Learning 仅作数学方法参考，不作中国年级映射或学科审核 |
| `primary-percent-of-quantity` | 求一个数量的百分之几 | 小学数学主题参考；年级和教材版本待核 | 部分量=整体量×p/100 | 草稿 | 独立 SVG 将整体均分 10 组；整体量 10–100（步长 10）、p 为 0–100%（步长 10）；默认 60×30%=18，进度逐步选择部分；练习 60×30%=18、80×25%=20、70×0%=0；动画范围仅为举例，不限制百分数或公式；80×25%=20 亦为动画范围外计算例 |
| `primary-percent-rate` | 一个数是另一个数的百分之几（历史批次） | 小学数学主题参考；年级和教材版本待核 | `p% = A/N×100%`（`N>0`） | 草稿 | 独立懒加载 SVG 百分率刻度；同单位非负量，`N=50–100`、`A=0–200`（均步长 10），显示 0–400%；默认 `40/60=2/3≈66.67%`，练习 30/60=50%、80/50=160%、0/70=0%；交互范围不限制公式；参考 OpenStax Prealgebra 2e §6.2 |
| `primary-percent-change` | 百分比增加与减少（历史批次） | 小学数学主题参考；年级和教材版本待核 | `Δ=|N−O|`；`r=Δ/O×100%`（`O>0`） | 草稿 | 独立懒加载 SVG；O=20–100、N=0–200；默认 60→90 增加 50%，含 900%、100%、0% 边界；仅作历史快照 |
| `primary-successive-percent-change` | 连续两次百分比变化 | 小学数学主题参考；具体年级与教材版本待核 | `M=O(1+r₁/100)`；`N=M(1+r₂/100)`；`r总=r₁+r₂+r₁r₂/100`（`O>0、r₁>−100、r₂≥−100`） | 草稿 | 第二次变化以第一次变化后的 M 为基准；默认 `100→120→96`、总体变化 `−4%`；参数范围仅作演示；3 道练习；不含倒求或超过两次变化；课程映射与人工审核待核 |
| `primary-whole-from-percent` | 已知百分率与比较量求基准量（历史批次） | 小学数学主题参考；年级和教材版本待核 | `N=A/(p/100)=100A/p` | 草稿 | 同一数量刻度条形图；kg 参数 A=10–100、p=10–200（步长 10）；默认 30kg÷50%=60kg；端点 100kg÷10%=1000kg、10kg÷200%=5kg；3 道练习；非整除标约等号 |
| `linear-function` | 一次函数图像 | 七至九年级常见编排参考 | `y = kx + b`，`k ≠ 0` | 草稿 | 阶段三复用专属 2D 函数图像；1 道练习 |
| `junior-linear-equation` | 一元一次方程的等式变形 | 七至九年级常见编排参考 | `ax + b = c`，`a ≠ 0` | 草稿 | 两边同减、同除的天平步骤；1 道练习 |
| `junior-linear-inequality` | 数字系数一元一次不等式与数轴解集 | 七至九年级常见编排参考 | `ax+b⋈c`（`a≠0`）；a<0 时乘除反向关系 | 草稿 | 专属懒加载 SVG；a∈{−3,−2,−1,1,2,3}、b,c∈[−6,6] 整数、四种关系符；空心/实心端点与左/右射线；默认 −2x+2<6→x>−2，练习 3x−5≤7→x≤4；不含不等式组、绝对值、含参和应用题解析 |
| `junior-inverse-proportional-function` | 反比例函数 y=k/x 的图像与象限 | 七至九年级常见编排参考 | `y=k/x`（`k≠0`、`x≠0`） | 草稿 | 专属懒加载 SVG；k、x 为非零有限整数示例；对应点与两支图像联动；k>0 在 I/III 象限、k<0 在 II/IV 象限；坐标轴为渐近线且图形不相交；不把控件范围当定义域，不含一般有理函数或应用题解析器 |
| `junior-similar-triangle-proportions` | 相似三角形对应边比例求未知边 | 七至九年级常见编排参考 | `△ABC~△DEF`；`AB/DE=BC/EF=AC/DF` | 草稿 | 专属懒加载 SVG；3:4:5 cm 示例，λ∈{1/2,1,3/2,2}；默认 4/6=3/x→x=4.5 cm；只讲已知相似后的对应边比例与求未知边，不演示相似判定或应用题 |
| `junior-acute-angle-trigonometry` | 锐角三角函数：直角三角形中的边比 | 七至九年级常见编排参考 | `sin θ=对边/斜边`；`cos θ=邻边/斜边`；`tan θ=对边/邻边` | 草稿 | 专属懒加载 SVG；θ 的定义域 0°<θ<90°，控件仅展示 15°–75°、斜边 2–8 cm；以所选角命名对边/邻边，演示 tan θ=sin θ/cos θ 和固定角度下同比缩放边比不变；不含单位圆、反三角函数、一般三角形或解三角形 |
| `junior-congruent-triangle-correspondence` | 全等三角形的对应元素识别 | 七至九年级常见编排参考 | `△ABC≅△DEF`；按顺序配对顶点、边、角，且对应长度与角度相等 | 草稿 | 专属懒加载 SVG；展示顶点、对应边、对应角及重合示意；只处理已知全等后的对应关系，不演示全等判定或证明 |
| `junior-inscribed-central-angle` | 同圆中圆周角与圆心角的关系 | 七至九年级常见编排参考 | `∠ACB=½∠AOB` | 草稿 | 专属懒加载 SVG；A、B 关于 O 的水平中心线对称，C 位于 AB 优弧内部，`40°≤θ≤160°`、C 的圆周位置为 `140°–220°`；`∠ACB=θ/2`；不含直径/半圆特例、C 在小弧、切线、圆内外角、内接四边形或一般证明 |
| `junior-perpendicular-chord-bisector` | 垂径定理：圆心垂线平分弦 | 七至九年级常见编排参考；教材映射待核 | `OM⊥AB⇒AM=MB`；`h²+d²=r²`；`AB=2√(r²−d²)` | 草稿 | 专属懒加载 SVG；`r=3–6 cm`、`ρ=d/r=0.1–0.8`；默认 `r=5,d=3,h=4,AB=8`；练习弦长 6 cm；仅展示圆心垂线平分弦与半弦勾股关系，不含弧平分、逆命题、切线或其他圆性质 |
| `junior-circle-tangent-radius-perpendicular` | 圆的切线性质：切线垂直于切点半径 | 七至九年级常见编排参考；教材映射待核 | `ℓ 在 T 处切圆 O⇒OT⊥ℓ`；`OT·uℓ=0`；夹角 `90°` | 草稿 | 专属懒加载 SVG 三阶段展示切点、切线与半径及 90° 垂直标记；`r=3–6 cm`、`θ=30°–150°`，默认 `r=5、θ=60°`；不含逆命题、两切线段关系或其他圆性质 |
| `junior-circle-tangent-segments-equal` | 圆外一点引两条切线：切线段相等 | 七至九年级常见编排参考；教材映射待核 | `PA=PB`；`PA²=OP²−r²`（`OP>r`） | 草稿 | 专属懒加载 SVG 三阶段显示圆外点、两切线和直角、HL/RHS 全等；`r=2–6 cm`、`δ=OP−r=1–4 cm`；默认 `r=3、δ=2、OP=5、PA=PB=4 cm`；不含逆命题、割线、圆幂或两圆公切线 |
| `junior-parallelogram-opposite-sides` | 平行四边形的对边相等：对角线与 ASA 全等证明 | 七至九年级常见编排参考；教材映射待核 | `AB=CD、AD=BC`；`∠ABD=∠CDB`、`∠ADB=∠CBD`、`BD=DB` 判 ASA | 草稿 | 专属懒加载 SVG；显示平行四边形、辅助对角线 BD、两组内错角、公共边 BD、`△ABD≅△CDB（ASA）` 及两组对应边；1 道练习；不含逆命题、角/对角线性质、面积或其他四边形 |
| `junior-vertical-angles-equal` | 对顶角相等：两条相交直线的角关系 | 七至九年级常见编排参考；教材映射待核 | `m(∠AOB)=m(∠COD)`；`m(∠BOC)=m(∠DOA)` | 草稿 | 专属懒加载 SVG；两条相交直线 AC、BD 形成四角；分别用两组平角等于 180°并消去共同邻角证明两组对顶角相等；`θ=m(∠BOC)=30°–150°` 仅为示例；不扩展到平行线、截线或综合角追踪 |
| `junior-alternate-interior-angles-equal` | 平行线被截线所截：内错角相等 | 七至九年级常见编排参考；教材映射待核 | `ℓ₁∥ℓ₂`；`m(∠APQ)=m(∠PQR)=θ` | 草稿 | 专属懒加载 SVG；两条不同平行线与一条截线；只标一对位于平行线之间、分居截线两侧的内错角；`θ=30°–150°` 仅为示例；不含逆命题、其他截线角关系或综合角追踪 |
| `junior-corresponding-angles-equal` | 平行线被截线所截：同位角相等 | 七至九年级常见编排参考；教材映射待核 | `ℓ₁∥ℓ₂`；`m(∠BPR)=m(∠DQP)=θ` | 草稿 | 专属懒加载 SVG；只展示两条不同平行线与一条截线在两个交点相同相对位置的一对同位角；`θ=30°–150°` 仅为示例；不含逆命题、其他截线角关系或综合角追踪 |
| `junior-same-side-interior-angles-supplementary` | 平行线被截线所截：同旁内角互补 | 七至九年级常见编排参考；教材映射待核 | `ℓ₁∥ℓ₂`；`m(∠APQ)+m(∠BQP)=180°` | 草稿 | 专属懒加载 SVG 四步展示两线之间、截线同侧的一对内角；`θ=30°–150°` 仅为示例，另一角为 `180°−θ`；以平角关系及一对对应角作辅助证明，不扩展其他截线角关系或综合角追踪 |
| `junior-triangle-interior-angle-sum` | 三角形内角和：三个内角之和为 180° | 七至九年级常见编排参考；教材映射待核 | `α+β+γ=180°`（非退化平面三角形） | 草稿 | 专属懒加载 SVG；过 C 作 `ℓ∥AB`，把两个辅助角与 γ 拼成平角；α=30°–70°、β=30°–60°仅为示例；1 道练习；不含三角形外角定理、角分类或综合角追踪 |
| `junior-linear-system-elimination` | 二元一次方程组的消元法 | 七至九年级常见编排参考 | `ax+y=u`、`x−ky=v`；`x=(ku+v)/(ak+1)`、`y=(u−av)/(ak+1)` | 草稿 | 专属懒加载 SVG；a、k=1–4，u、v=−6–12 整数；倍乘第一式后相加消元、回代并检验两式；例 `(4,−1)`，练习 `(4,−2)`；仅该参数族保证唯一解；不含图像法、代入法、三元方程组、多解分类或应用题 |
| `junior-pythagorean-theorem` | 勾股定理的面积拼图证明 | 七至九年级常见编排参考 | `a² + b² = c²` | 草稿 | 四个全等直角三角形和中央正方形面积分解；1 道练习 |
| `junior-quadratic-function` | 二次函数图像与参数 | 七至九年级常见编排参考 | `y=ax²+bx+c`（a≠0）；`Δ=b²−4ac` | 草稿 | a、b、c 参数图像；顶点/对称轴/判别式/零点；a=0 退化；1 道练习 |
| `junior-binomial-square` | 完全平方公式（平方二项式） | 初中数学 | `draft` |
| `probability-from-relative-frequency` | 重复试验的相对频率与概率估计 | 七至九年级常见编排参考；具体年级、教材版本与单元待核 | `\hat p_{\mathrm{est}}=m/n`（`n>0、0≤m≤n`） | 草稿 | 一份有限重复试验记录以 `m/n` 作概率估计，可显示原始分数、约分后分数、小数、百分数；默认 `13/20=0.65=65%`；固定有限记录计数，不生成随机试验；不等于已知真实概率，也不保证未来频率稳定或收敛；2 道练习；不含等可能理论概率、条件/复合概率和分布 |
| `senior-unit-circle-trigonometry` | 单位圆上的三角函数 | 高中数学主题；教材模块与年级待核 | `cos θ = x`、`sin θ = y`、`x²+y²=1` | 草稿 | 单位圆投影与正弦曲线同步；1 道练习 |
| `senior-arithmetic-sequence` | 等差数列通项与前 n 项和 | 高中数学主题；教材模块与年级待核 | `aₙ=a₁+(n−1)d`；`Sₙ=n(a₁+aₙ)/2` | 草稿 | 参数化数列柱图、当前项定位与首末项配对；1 道练习 |
| `senior-exponential-function-growth` | 指数函数增长与衰减 | 高中数学主题；教材模块与年级待核 | `y=aˣ`；`a>0、a≠1` | 草稿 | 专属曲线与动态点演示增长/衰减；底数与图窗只是示例范围；5 道练习 |
| `senior-plane-vector-dot-product` | 平面向量坐标与数量积 | 高中数学主题；教材模块与年级待核 | `u=(a,b)、v=(c,d)`；`u·v=ac+bd`；非零向量 `u·v=|u||v|cosθ` | 草稿 | 二维向量图联动分量、点积、模长、夹角/垂直；零向量角度未定义；1 道练习 |
| `senior-complex-plane` | 复数的代数形式与复平面 | 高中数学主题；教材模块与年级待核 | `i²=−1`；`z=a+bi`；`Re(z)=a`、`Im(z)=b`；`z̄=a−bi`；`|z|=√(a²+b²)` | 草稿 | 复平面点、共轭点与模长联动；虚部是系数 b；−5 至 5 仅为演示范围；1 道练习 |
| `senior-ellipse-standard-form` | 椭圆标准方程与焦点 | 高中数学主题；模块与年级待核 | `x²/a²+y²/b²=1` 或 `x²/b²+y²/a²=1`；`c²=a²−b²` | 草稿 | 专属 SVG；水平/竖直方向、焦点及距离和；参数范围仅为示例 |
| `senior-ellipse-eccentricity` | 椭圆离心率与扁圆程度 | 高中数学主题；教材模块与年级待核 | `e=c/a=√(1−(b/a)²)`；`0≤e<1` | 草稿 | 固定中心与水平长轴的标准椭圆；专属 SVG 联动轴比、焦点、焦距和离心率；轴比选项为演示值；1 道练习 |
| `senior-hyperbola-focus-directrix-eccentricity` | 双曲线焦点—准线距离比与离心率 | 高中数学主题；教材模块与年级待核 | `PF/PD=e=c/a>1`；`x=±a/e` 或 `y=±a/e` | 草稿 | 原点中心、坐标轴平行标准双曲线；分支与对应焦点/准线配对；专属 SVG、方向/分支/a/e/t 交互；Vitest 1227/1227、完整预览 E2E 500/500、本地及正式/别名专题各 6/6；两端关键资源均 HTTP 200 且哈希匹配；Production 部署 `3c1b4f39-baad-4bef-b784-6eb9a460adcd`；学科审核与教材映射待核 |
| `senior-hyperbola-standard-form` | 双曲线标准方程与焦点 | 高中数学主题；模块与年级待核 | `x²/a²−y²/b²=1` 或 `y²/a²−x²/b²=1`；`c²=a²+b²` | 草稿 | 专属 SVG；分支、焦点、渐近线及距离差；参数范围仅为示例 |
| `senior-ellipse-focus-directrix-eccentricity` | 椭圆焦点—准线距离比与离心率 | 高中数学主题；模块与年级待核 | `PF/PD=e=c/a`（`a>b>0`） | 草稿 | 原点中心、坐标轴平行的非圆标准椭圆；同侧焦点准线配对；专属 SVG 与练习 |
| `senior-hyperbola-eccentricity` | 双曲线离心率与半轴比关系 | 高中数学主题；模块与年级待核 | `e=√(1+(b/a)²)>1` | 草稿 | 原点中心、坐标轴平行标准双曲线；半轴比交互与 SVG、练习 |
| `senior-parabola-latus-rectum` | 标准抛物线通径长度 | 高中数学主题；模块与年级待核 | `L=4p`（`p>0`） | 草稿 | 原点顶点、水平向右或竖直向上开口；端点与长度 SVG、练习 |
| `senior-parabola-tangent-equation` | 标准抛物线切线方程与切点参数 | 高中数学主题；模块与年级待核 | `P=(pt²,2pt)`、`x−ty+pt²=0`；交换坐标得竖直式 | 草稿 | 限 `p>0`、`t∈R` 与原点顶点正向标准式；参数点和切线 SVG、练习；显示范围不限制公式域 |
| `senior-parabola-normal-equation` | 标准抛物线法线方程与切点参数 | 高中数学主题；模块与年级待核 | `T=(pt²,2pt)`、`y+tx−pt(t²+2)=0`；交换坐标得竖直式 | 草稿 | 限 `p>0`、`t∈R` 与原点顶点正向标准式；法线 SVG、两方向及顶点参数练习；显示范围不限制公式域 |
| `senior-parabola-normals-from-point` | 给定平面点作抛物线的法线 | 高中数学主题；模块与年级待核 | `pt³+(2p−h)t−k=0`、`Δ=[4(h−2p)³−27pk²]/p³` | 草稿 | 限原点顶点右开口 `y²=4px`；区分不同实法线和根的重数，临界数值不确定；动态图与练习 |
| `senior-parabola-tangents-from-point` | 给定点作标准抛物线切线的条数与参数 | 高中数学主题；模块与年级待核 | `pt²−kt+h=0`、`S=k²−4ph` | 草稿 | 限原点顶点右开口 `y²=4px`；区分二、一、零条切线；顶点竖直切线、临界数值不确定；动态图与练习 |
| `senior-right-cylinder-volume` | 直圆柱体积：底面积与高 | 高中数学主题；模块与年级待核 | `B=πr²`、`V=Bh=πr²h` | 草稿 | 仅直圆柱；演示进度填充与总体积区分，交互 SVG 与练习 |
| `senior-right-cylinder-surface-area` | 直圆柱侧面积与表面积 | 高中数学主题；模块与年级待核 | `S侧=2πrh`、`S全=2πrh+2πr²` | 草稿 | 仅直圆柱；分离展示同尺度侧面与两个底面，进度控制侧面宽度与底面显示强度，交互 SVG 与练习 |
| `senior-right-cone-volume` | 直圆锥体积：同底同高圆柱的三分之一 | 高中数学主题；模块与年级待核 | `V=πr²h/3`、`V(p)=V·p³` | 草稿 | 仅直圆锥；顶点起高度比例 p 的相似小圆锥半径和高均按 p 缩放，体积按 p³ 缩放；交互 SVG 与练习 |
| `senior-right-cone-surface-area` | 直圆锥侧面积与表面积 | 高中数学主题；模块与年级待核 | `l=√(r²+h²)`；`S侧=πrl`、`S底=πr²`、`S全=πrl+πr²`；扇形角 `2πr/l` | 草稿 | 静态等尺度扇形展开与直圆锥示意；进度仅对应角/弧/侧面积比例，不表示物理折叠；默认 3,4 得 `15π/24π` 与 `216°`；交互 SVG 与练习 |
| `senior-square-pyramid-volume-slicing-integral` | 正四棱锥体积：截面积积分 | 高中数学主题；教材模块与年级待核 | `s=a(1−z/h)`；`A=a²(1−z/h)²`；`V=∫₀ʰA dz=a²h/3` | 草稿 | 专属懒加载三阶段 SVG；默认 `a=6 cm、h=4 cm` 得 `48 cm³`；仅讲底面正方形、顶点位于中心正上方的正四棱锥平行截面积积分；不扩展表面积、棱台、一般棱锥、斜截面或其他积分；两道示例及两道练习 |
| `senior-two-fair-coin-heads-variance` | 两次独立公平抛硬币正面次数的方差与标准差 | 高中数学主题；模块与年级待核 | `Var(X)=1/2`、`σ=√2/2` | 草稿 | 固定两次公平独立试验；理论加权平方偏差 SVG 与练习 |
| `senior-three-fair-coin-heads-expected-value` | 三次独立公平抛硬币正面次数的理论期望值 | 高中数学主题；模块与年级待核 | `E(X)=3/2` | 草稿 | 固定三次公平独立试验；理论期望加权贡献 SVG 与练习 |
| `senior-three-fair-coin-heads-variance` | 三次独立公平抛硬币正面次数的理论方差与标准差 | 高中数学主题；模块与年级待核 | `Var(X)=3/4`、`σ=√3/2` | 草稿 | 固定三次公平独立试验；理论加权平方偏差 SVG 与练习 |
| `senior-parabola-standard-form` | 抛物线标准方程与焦点 | 高中数学主题；模块与年级待核 | `y²=4px` 或 `x²=4py`；焦点参数为 p | 草稿 | 专属 SVG；仅原点顶点、向右/向上开口及等距关系 |
| `senior-quadratic-secant-tangent-derivative` | 二次函数割线、切线与导数 | 高中数学主题；模块与年级待核 | `f(x)=x²`；差商 `2a+h`；`f′(a)=2a` | 草稿 | 专属 SVG 展示 h 趋近 0、割线到切线；h=0 不计算差商 |
| `senior-classical-probability-die` | 公平骰子的古典概率 | 高中数学主题；模块与年级待核 | 等可能有限 Ω：`P(A)=|A|/|Ω|` | 草稿 | 单枚公平六面骰、一次投掷；阈值事件与有利结果计数 |
| `senior-complementary-events-die` | 补事件概率 | 高中数学主题；模块与年级待核 | `P(Aᶜ)=1−P(A)` | 草稿 | 单枚公平六面骰一次投掷；与一般补事件恒等式区分等可能计数条件 |
| `senior-die-union-probability` | 两事件并集概率 | 高中数学主题；模块与年级待核 | `P(A∪B)=P(A)+P(B)−P(A∩B)` | 草稿 | 单枚公平六面骰一次投掷；互斥/互补/重叠/空事件预设 |
| `senior-conditional-probability-urn` | 无放回抽球条件概率 | 高中数学主题；模块与年级待核 | `P(B|A)=P(A∩B)/P(A)`（`P(A)>0`） | 草稿 | 3 红 2 蓝、依次无放回抽两球；显示 20/12/6 结果和首蓝条件 8/2；OpenStax §§3.1、3.3 为一般公式参考，例子为项目构造 |
| `senior-hypergeometric-urn-red-count` | 3 红 2 蓝无放回抽 2 球的红球数超几何分布 | 高中数学主题；模块与年级待教材映射 | `P(X=x)=C(3,x)C(2,2−x)/C(5,2)`（`x=0,1,2`） | 草稿 | 10 个等可能无序球对按红球数分为 `1、6、3` 项，概率 `1/10、6/10、3/10`；专属 SVG、键盘/播放/暂停/重置、练习；严格 TypeScript、Vitest 1148/1148、完整预览 E2E 457/457；正式域名与别名专项各 4/4；两端三项关键资源 HTTP 200、SHA-256 与本地构建匹配；部署 `f0a54434-12fb-458d-9470-12d5a8130716` |
| `senior-hypergeometric-urn-red-count-expected-value` | 3 红 2 蓝无放回抽 2 球的红球数期望值 | 高中数学主题；模块与年级待教材映射 | `E(X)=ΣxP(X=x)=6/5=1.2`；`nK/N=2×3/5` | 草稿 | 固定 3 红 2 蓝、抽 2 球；`P(X=0,1,2)=1/10、6/10、3/10`；专属 SVG 展示球对分组、概率与加权贡献，含播放/暂停/重置、练习及键盘/窄屏浏览 |
| `senior-hypergeometric-urn-red-count-variance` | 3 红 2 蓝无放回抽 2 球的红球数方差与标准差 | 高中数学主题；模块与年级待教材映射 | `Var(X)=Σ(x−6/5)²P(X=x)=9/25`；`σ=3/5` | 草稿 | 固定 3 红 2 蓝、抽 2 球；贡献 `36/250、6/250、48/250`；专属 SVG 逐项累加、播放/暂停/重置、练习和键盘/窄屏浏览；严格 TypeScript、Vitest 1174/1174、完整预览 E2E 469/469；正式域名与别名线上专项各 4/4；六次资源 GET 均 HTTP 200、SHA-256 与本地 Production 构建匹配；部署 `3fbea49c-5db7-49a9-a43b-56f24c96d27d`
| `senior-sample-variance-standard-deviation-fixed-integer-data` | 固定整数样本的样本方差与样本标准差 | 高中数学主题；模块与年级待教材映射 | `s²=Σ(xᵢ−x̄)²/(n−1)`；`s=√s²`（`n≥2`） | 草稿 | 固定样本 `[2,4,6]`：`x̄=4`、平方离差和 `8`、`s²=4 u²`、`s=2 u`；专属五阶段 SVG；不做抽样模拟；不含总体方差、随机变量方差、标准误、置信区间或检验 |
| `senior-standard-error-fixed-integer-sample` | 固定整数样本的样本均值标准误估计 | 高中数学主题；模块与年级待教材映射 | `SÊ(x̄)=s/√n`（`n≥2`） | 草稿 | 固定 `[2,4,6]`：`n=3`、`x̄=4`、`s=2 u`、估计值约 `1.1547 u`；前提为独立同分布抽样模型；滑条固定 `s=2 u` 仅比较公式值，不生成新样本，也不证明抽样模型成立；不扩展到抽样分布形状、中心极限定理、置信区间、检验或 p 值 |
| `senior-riemann-sums-linear-area` | 定积分入门：用左右矩形和逼近 y=x 的面积 | 高中数学主题；模块与年级待核 | `Δx=2/n`；`Lₙ=2−2/n`；`Rₙ=2+2/n`；`∫₀²x dx=2` | 草稿 | 专属 SVG 对照左右端点矩形；默认 `n=4` 得 `L₄=1.5`、`R₄=2.5`，`n→∞` 时两和间距 `4/n→0`；有限 n 是近似；仅覆盖固定 `y=x` 与 `[0,2]` 上的面积，不含一般积分技巧或体积应用 |

| `senior-independent-events-coin-tosses` | 两次公平硬币投掷中的独立事件 | 高中数学主题；模块与年级待教材映射 | `P(A∩B)=P(A)P(B)` | 草稿 | 两次公平且独立的有序投掷；四结果理论枚举；进度仅浏览结果 |
| `senior-three-fair-coin-heads-binomial` | 三次独立公平抛硬币正面次数的二项分布 | 高中数学主题；模块与年级待核 | `P(X=k)=C(3,k)(1/2)^3`（`k=0,1,2,3`） | 草稿 | 8 个等可能有序结果；正面次数 `X=0,1,2,3` 的计数 `1,3,3,1`、概率 `1/8,3/8,3/8,1/8`；专属 SVG、键盘/播放/暂停/重置；E2E 与真实文本标签布局回归 4/4 |
| `senior-three-fair-coin-heads-cumulative` | 三次独立公平抛硬币正面次数的累积分布函数 | 高中数学主题；模块与年级待核 | `F_X(x)=P(X≤x)`；跳跃值 `1/8、1/2、7/8、1` | 草稿 | 固定 `n=3、p=1/2`；专属 SVG 呈现 8 条有序结果、四类正面数和五个实数区间；目标 Vitest 65/65、全量 1206/1206、本地 E2E 5/5、完整 Production 预览 488/488；Cloudflare Production 两处线上各 5/5，HTML/主 JS/动画 JS HTTP 200 且 SHA-256 与本地构建匹配；学科审核与教材映射待核 |
| `senior-geometric-first-head` | 公平硬币首次出现正面的等待次数 | 高中数学主题；教材模块与年级待核 | `P(T=k)=2^{-k}`（`k≥1`）；`P(T>m)=2^{-m}`；`P(T≤m)=1−2^{-m}` | 草稿 | 首正面前六路径及 `63/64` 累计、保留 `1/64` 尾部；专属 SVG、键盘/播放/暂停/重置；1 道练习 |
| `senior-negative-binomial-second-head` | 公平硬币第二次出现正面的等待时间：负二项分布 | 高中数学主题；模块与年级待教材映射 | `P(N=n)=(n−1)/2ⁿ`（`n≥2`）；`P(N>m)=(m+1)/2ᵐ`（`m≥0`） | 草稿 | 固定独立公平硬币 `r=2、p=1/2`；每个 `n` 有 `n−1` 条路径；显示 `n=2…7` 六项质量 `15/16` 并保留 `N>7` 尾部 `1/16`；专属 SVG、键盘/播放/暂停/重置、1 道练习；目标 Vitest 38/38、完整 Vitest 1141/1141、Production 预览 E2E 453/453；正式域名与别名专项各 5/5、0 失败；两端 HTML/主 JS/动画 JS 六次 GET 均 HTTP 200 且 SHA-256 匹配本地 Production 构建；学科审核待核 |
| `junior-free-fall` | 竖直自由落体：下落距离与速度 | 七至九年级（常见编排参考）；章节“运动和力 · 重力作用下的运动”，具体教材/单元待核 | `h=½gt²`；`v=gt` | 草稿 | `src/lib/freeFall.ts` 计算从静止释放且忽略空气阻力时的下落距离与速度；默认 `g=9.8 m/s²`、`t=2 s` 得 `h=19.6 m、v=19.6 m/s`；动画目标时间 `0–4 s`，进度映射计算时刻，不是实验计时；三道练习；来源[教育部义务教育物理课程标准](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)与[OpenStax College Physics 2e §2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)，仅作课程范围/关系参考；课程映射与学科审核待核；`lastReviewed=null` |
| `junior-vertical-upward-throw` | 竖直上抛：速度变化与最大高度 | 七至九年级主题方向参考；章节“运动和力 · 重力作用下的运动”，具体教材/单元待核 | `a=−g`；`v=v₀−gt`；`h=v₀t−½gt²`；`t_apex=v₀/g`；`h_max=v₀²/(2g)` | 草稿 | 只计算从抛出至最高点的上升阶段 `0≤t≤v₀/g`，向上为正且忽略阻力；默认 `v₀=20 m/s、g=9.8 m/s²` 得 `t_apex≈2.04 s、h_max≈20.41 m`；演示参数 `v₀=4–30 m/s、g=9.0–10.6 m/s²`；最高点 `v=0` 但 `a=−g` 仍向下；不模拟下降、地面或碰撞，进度不是计时；三道练习；来源 [OpenStax College Physics 2e §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension)、[§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects) 与教育部课程范围参照；年级映射、学科审核待核；`lastReviewed=null` |
| `junior-vertical-upward-descent` | 竖直上抛：最高点返回抛出高度 | 七至九年级主题方向参考；章节“运动和力 · 重力作用下的运动”，具体教材/单元待核 | `a=−g`；`h=hmax−½gτ²`；`v=−gτ` | 草稿 | 以最高点为 `τ=0`，只计算最高点后的下降阶段 `0≤τ≤v₀/g`；向上为正且忽略空气阻力；默认沿用 `v₀=20 m/s、g=9.8 m/s²`，下降域终点回到抛出高度；不含地面、碰撞或反弹；课程/学科审核待完成；`lastReviewed=null` |

| `junior-density` | 密度与排水法测体积 | 七至九年级常见编排参考 | `ρ=m/V`；`V=V₁−V₀` | 草稿 | 天平称质量、量筒读数差与单位换算；1 道练习 |
| `junior-plane-mirror-reflection` | 平面镜的光反射定律 | 七至九年级常见编排参考 | `θᵢ=θᵣ`（两角均相对法线） | 草稿 | 入射/反射光线与法线角度；1 道练习 |
| `junior-ohms-law` | 欧姆定律与简单电路 | 九年级常见编排参考，具体版本待核 | `U=IR`；`I=U/R` | 草稿 | 闭合直流电路、常规电流方向与实时电流读数；1 道练习 |
| `junior-series-parallel-circuit` | 串联与并联电路中的电流、电压关系（历史批次） | 初中物理主题参考；年级、教材版本待核 | 串联：`Rₛ=R₁+R₂`、`I=I₁=I₂`、`U=U₁+U₂`；并联：`1/Rₚ=1/R₁+1/R₂`、`U=U₁=U₂`、`I=I₁+I₂` | 草稿 | 两只欧姆电阻的纯串/并联切换、SVG 读数与三道练习；仅理想直流，不含混联；历史批次记录 |
| `junior-mixed-series-parallel-circuit` | 串联与并联组合的混联电路（上一批） | 初中物理主题参考；年级、教材版本待核 | `R₂₃=(1/R₂+1/R₃)⁻¹`；`R_eq=R₁+R₂₃`；`I=U/R_eq`；`I=I₁=I₂+I₃`；`U=U₁+U₂₃`；`I₂=U₂₃/R₂`、`I₃=U₂₃/R₃` | 草稿 | 仅限理想稳态直流 `R₁+(R₂∥R₃)`，三个正有限恒定欧姆电阻；默认 `12 V、20 Ω、30 Ω、60 Ω` 得 `R₂₃=20 Ω、R_eq=40 Ω、I=0.30 A、U₁=U₂₃=6 V、I₂=0.20 A、I₃=0.10 A`；不涵盖任意网状电路、非欧姆元件或瞬态；方法参考 OpenStax《College Physics 2e》§21.1 与第 21 章总结；年级映射与学科审核待核 |
| `junior-electric-power-energy` | 直流电路中的电功率与电能 | 初中物理主题参考；年级、教材版本待核 | `I=U/R`；`P=UI`；欧姆电阻才可改写 `P=I²R=U²/R`；恒功率 `E=PΔt` | 草稿 | 理想直流源与单个恒定欧姆电阻稳态；默认 `6 V、20 Ω、1 min→0.30 A、1.80 W、108 J=0.0300 Wh`；时间由 min 换算为 s，含三道练习；不模拟变功率、内阻、瞬态、温升或一般电器能量转换 |
| `junior-joule-heating` | 焦耳定律与电流的热效应（上一批） | 初中物理主题参考；年级、教材版本待核 | `P=I²R`（恒定欧姆电阻）；恒定区间 `Q=PΔt=I²RΔt`；时变一般关系 `Q=∫I(t)²R(t)dt` 未纳入模型 | 草稿 | 理想稳态直流、单个固定阻值欧姆电阻；默认 `0.50 A、20 Ω、60 s→5.00 W、300 J=0.0833 Wh`；不模拟温升、热容量、散热、交流、暂态或一般电器；三道练习；来源 OpenStax §20.3/§20.4 与章总结 |
| `junior-specific-heat-temperature-change` | 比热容与温度变化（上一批） | 初中物理主题参考；年级、教材版本待核 | `Q=mcΔT`；仅限固定物态且 `c` 近似恒定的温度变化 | 草稿 | 专属懒加载 SVG；默认 `0.50 kg` 水升高 `50°C`，`Q=104,600 J=104.6 kJ`；另含铜近似值；只演示吸热升温，不含相变/潜热、其他能量交换或散热；三道练习；来源 USGS 与 SUNY Physics §14.2 |
| `junior-thermal-equilibrium-mixing` | 同种液体混合后的热平衡温度（上一批） | 初中物理主题参考；年级、教材版本待核 | `Q_h=Q_c`；`m_hc(T_h−T_f)=m_cc(T_f−T_c)`；`T_f=(m_hT_h+m_cT_c)/(m_h+m_c)` | 草稿 | 专属懒加载 SVG；限同种液态水、理想绝热、相同且近似恒定的比热容；默认 `0.20 kg、80°C` 与 `0.40 kg、20°C` 得 `T_f=40°C`，两侧各 `33,472 J`；忽略杯壁、环境散热、蒸发、相变和温变物性；三道练习；来源 OpenStax University Physics 2 §1.4 与 Chemistry 2e §5.2 |
| `junior-latent-heat-of-fusion` | 冰在熔点熔化时的潜热（上一批） | 初中物理主题参考；年级、教材版本待核 | `Q=m_melt L_f`；`L_f≈334000 J/kg` | 草稿 | 专属懒加载 SVG；标准大气压下初始 0°C 的纯冰，进度表示熔化分数；默认 0.50 kg 全熔需 167,000 J、半熔吸热 83,500 J；冰水共存及刚好全熔仍为 0°C；不含低温升温、全熔后升温、混合、热损耗或真实熔化速率；来源 OpenStax Physics §11.3、University Physics Volume 2 §1.5、College Physics 2e §14.3；Cloudflare Production `6b4bd867-be00-4705-9f8d-6bffb01cf0ef` 已部署，正式站与别名各 3 项主题验收通过 |
| `junior-linear-thermal-expansion` | 固体的线膨胀与温度变化（上一批） | 初中物理主题参考；年级、教材版本待核 | `ΔL=αL₀ΔT`；`L=L₀+ΔL` | 草稿 | 专属懒加载 SVG；小温差下自由伸缩固体的一维线性近似；代表系数：铁 12、铜 17、铝 25 ×10⁻⁶/°C；默认 2.000 m 铝杆升温 40°C，约伸长 2.000 mm、末长 2.002000 m；ΔT 可正、零、负；图形夸大变化、不按比例且进度不表示时间；不含受约束热应力、温度不均匀、相变、永久形变或体积膨胀；来源 OpenStax University Physics Volume 2 §1.3 与 HyperPhysics 系数表，系数表存在材料/条件差异，均为代表值；年级映射与学科审核待核 |
| `junior-hookes-law` | 弹簧弹力与伸长量：胡克定律（上一批） | 初中物理主题参考；年级、教材版本待核 | `Fₛ=−kx` | 草稿 | 单根理想弹簧的一维静态模型，向右为正，限小形变线性弹性区；默认 `k=40 N/m、x=+0.050 m`，恢复力 `−2.0 N`；专属懒加载 SVG 联动弹簧形变、恢复力方向和力—位移关系；动画进度不表示真实时间；不模拟振荡、速度、阻尼、弹性势能、非线性响应或永久形变；来源 OpenStax《College Physics 2e》§5.3 与《Physics》§5.5；年级映射与学科审核待核 |
| `junior-spring-elastic-potential-energy` | 弹簧的弹性势能与形变量（上一批） | 初中物理主题参考；年级、教材版本待核 | `Uₛ=½kx²`；`ΔUₛ=½k(x_f²−x_i²)=−Wₛ` | 草稿 | 未形变位置取势能零点；仅限单根理想弹簧的小形变线性弹性区。默认 `k=40 N/m、x=±0.050 m` 均为 `0.050 J`；准静态、无耗散且动能变化可忽略时外力功等于势能增加；独立懒加载 SVG 显示形变、势能曲线及功读数；动画进度不表示真实时间；三道练习；不模拟振荡、阻尼、非线性响应或永久形变；来源 OpenStax《College Physics 2e》§7.4 与《University Physics Volume 1》§8.1；Cloudflare Production `c8f60edb-2a25-4b95-8cc7-421131f1a5ce` 已部署，[部署别名](https://c8f60edb.mathphysics-3d.pages.dev)线上通过主题专项验收；年级映射与学科审核待核 |
| `junior-echo-distance` | 回声测距：声音往返时间与距离（上一批） | 初中物理主题参考；年级、教材版本待核 | `vtₑ=2d`；`d=vtₑ/2`；`tₑ=2d/v` | 草稿 | 单程距离 `d`，回声往返时间 `tₑ`；假设声源静止、反射面固定、同一介质声速已知且恒定，忽略反射/接收延迟；默认空气近 20°C 的近似 `v=343 m/s`、`tₑ=0.40 s`，得 `d=68.6 m`、总路程 `137.2 m`；动画进度不表示真实时间；声速随介质与温度变化，343 m/s 非普适值；三道练习答案 `85.75 m、0.30 s、343 m/s`；来源 [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)、[College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength)、[University Physics Volume 1 §17.2](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound)；年级映射与学科审核待核 |
| `junior-sound-wave-speed-frequency-wavelength` | 声音的波速、频率与波长（上一批） | 初中物理主题参考；年级、教材版本待核 | `v=fλ`；`λ=v/f`；`f=v/λ` | 草稿 | 由 `v=λ/T`、`f=1/T` 推导；空气约 20°C 取 `343 m/s`，默认 `500 Hz→0.686 m`；淡水约 20°C 代表值 `1480 m/s`，同频率得 `2.960 m`。固定介质模型中 v 近似不变，频率范围 `200–1000 Hz` 仅为交互示例；纵波 SVG 用相邻压缩区显示波长，介质点疏密不是上下振动曲线，进度是讲解步骤而非传播时间；不模拟频散、声强、衰减、反射或完整介质边界过程；三道练习答案 `1.715 m、700 Hz、1.480 m`；来源 [OpenStax College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength)、[§16.9](https://openstax.org/books/college-physics-2e/pages/16-9-waves) 与 [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)；年级映射与学科审核待核 |
| `junior-sound-intensity-level` | 声音强度与分贝：距离平方反比（历史批次） | 初中物理主题参考；年级、教材版本待核 | `I=P/A`；`A=4πr²`；`β=10log₁₀(I/I₀)`；理想自由场下 `I∝1/r²` | 草稿 | 稳定各向同性理想点声源、恒定声功率、自由场球面扩散；默认 1.00 m 处 60.0 dB 对应 `1.00×10⁻⁶ W/m²`，2.00 m 处 `2.50×10⁻⁷ W/m²`、约 53.98 dB；距离加倍时强度为四分之一、声强级约降 6.02 dB；`I₀=1.0×10⁻¹² W/m²`。专属懒加载 SVG 和纯计算模型；声强级不等同声压级或主观响度；不模拟反射、吸收、混响、噪声或多声源；三道练习；来源 [OpenStax College Physics 2e §17.3](https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level)、[Chapter 17 summary](https://openstax.org/books/college-physics/pages/17-section-summary) 与 [Problems & Exercises](https://openstax.org/books/college-physics/pages/17-problems-exercises)；Cloudflare Pages Production `5b641eb7-54f6-4330-a516-f4f9a5b0bf85`，源提交 `7f47d358`；[部署别名](https://5b641eb7.mathphysics-3d.pages.dev)与[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)线上 Chromium 各 3/3 通过；年级映射与学科审核待核 |
| `junior-refraction` | 光的折射：入射角与折射角（上一批） | 初中物理主题参考；年级、教材版本待核 | `n1 sinθ1=n2 sinθ2`；高到低折射率时 `sinθc=n2/n1` | 草稿 | 单平面二维介质界面、角度相对法线；`n1、n2=1–1.7`、`θ1=0–89°`；默认空气到水 `45°→约32.04°`；临界时折射角 90°，玻璃 1.5 到空气 1.0 的 `θc≈41.81°`；三道练习答案 `22.03、48.59、0`；不模拟反射光、透镜、色散或强度；来源与学科审核待核 |
| `junior-plane-mirror-image` | 平面镜成像的物像关系（上一批） | 初中物理主题参考；年级、教材版本待核 | `dᵢ=dₒ`；`hᵢ=hₒ` | 草稿 | 理想平面镜前直立物体；默认 `dₒ=1.5 m、hₒ=1.0 m`，像距与像高相同；像正立、等大、镜后虚像，不能投屏；真实反射光线留在镜前，镜后只画反向延长线；三道练习答案 `2、1.2、0.75`；不模拟曲面镜、透镜、视野、强度、镜面误差或三维观察者；不作“左右颠倒”结论；来源 [OpenStax §25.7](https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors)、[Physics §16.1](https://openstax.org/books/physics/pages/16-1-reflection) |
| `junior-converging-lens-real-image` | 理想凸透镜成像：物体位于焦距外（上一批） | 初中物理主题参考；年级、教材版本待核 | `1/f=1/dₒ+1/dᵢ`；`m=hᵢ/hₒ=−dᵢ/dₒ` | 草稿 | 空气中的理想薄凸透镜，严格 `dₒ>f`；`f=0.5–1.0 m`、`dₒ=1.5–4.0 m`、`hₒ=0.5–2.0 m`；默认 `f=1 m、dₒ=2 m、hₒ=1 m`，得 `dᵢ=2 m、hᵢ=−1 m、m=−1`；三条近轴主光线在另一侧实像处共点；三道练习答案 `15、−1、−4`；不含焦平面、焦内虚像、发散透镜、厚透镜或像差；来源 [OpenStax §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[Physics §16.3](https://openstax.org/books/physics/pages/16-3-lenses)、[University Physics §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses) |
| `junior-converging-lens-virtual-image` | 理想凸透镜成像：物体位于焦距内（上一批） | 初中物理主题参考；年级、教材版本待核 | `1/f=1/dₒ+1/dᵢ`；`m=hᵢ/hₒ=−dᵢ/dₒ`；`hᵢ=mhₒ` | 草稿 | 空气中的理想薄凸透镜，严格 `0<dₒ<f`；默认 `f=1 m、dₒ=0.20 m、hₒ=1 m`，得 `dᵢ=−0.25 m、m=1.25、hᵢ=1.25 m`；实际折射光透镜后发散，反向延长线在物体同侧相交，像正立、放大且不能投屏；控件组合均在焦距以内；不含 `dₒ=f` 的无穷远像、焦外实像、发散/厚透镜或像差；三道练习答案 `−10、1.5、4`；来源 [OpenStax §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[Physics §16.3](https://openstax.org/books/physics/pages/16-3-lenses) |
| `junior-diverging-lens-virtual-image` | 理想凹透镜成像：正立、缩小的虚像（上一批） | 初中物理主题参考；年级、教材版本待核 | `1/f=1/dₒ+1/dᵢ`；`dᵢ=fdₒ/(dₒ−f)`；`m=hᵢ/hₒ=−dᵢ/dₒ=|f|/(dₒ+|f|)`；`hᵢ=mhₒ` | 草稿 | 仅为空气中的理想薄凹透镜，`f<0、dₒ>0、hₒ>0`；控制范围 `f=−1.0…−0.5 m、dₒ=0.8…4.0 m、hₒ=0.5…2.0 m`；默认 `−1 m、2 m、1 m` 得 `dᵢ≈−0.67 m、m≈0.33、hᵢ≈0.33 m`；像位于物体同侧、焦点与透镜之间，正立、缩小、不能直接投屏；实际折射光发散，反向延长线相交；有限正物距下无焦平面奇点；练习答案 `−5、0.5、1.5`；来源 [OpenStax §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[University Physics §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses)、[UT Austin 薄透镜讲义](https://farside.ph.utexas.edu/teaching/316/lectures/node141.html) |
| `junior-archimedes-buoyancy` | 浮力与阿基米德原理 | 初中物理主题参考；年级、教材版本待核 | `F浮=G排=m排g=ρ液gV排` | 草稿 | 专属 SVG 仅随浸入比例展示排开液体体积与浮力；液体密度 `500–1500 kg/m³`（步长 100、初值 1000），完全浸没体积 `0.5–5 L`（步长 0.5、初值 2），体积控件以 L 输入并换算 m³，固定 `g=9.8 m/s²`；示例 `1000 kg/m³×2.0 L→19.6 N`，三道练习答案 `29.4 N、19.6 N、5.88 N`；不模拟自由落体、不判断浮沉平衡、不扩展液体压强整章；已部署至正式站，线上 55 项浏览器验收通过；仍为草稿 |
| `junior-liquid-pressure` | 液体内部压强与深度关系 | 初中物理主题参考；年级、教材版本待核 | `Δp=ρgh`（液柱压强增量/表压）；`p=p₀+ρgh`（总压强） | 草稿 | 静止、密度均匀液体，垂直深度自自由液面量起，`g=9.8 m/s²`；同种静止液体同一水平深度压强相同。参数 `ρ=500–1500 kg/m³`、`h=0–10 m`，默认 `1000 kg/m³、5 m→49,000 Pa`；三道练习；容器与压力条为概念示意；已部署正式站，正式域名 Chromium 浏览器验收 58 项通过 |
| `junior-atmospheric-pressure` | 大气压与托里拆利水银气压计 | 初中物理主题参考；年级、教材版本待核 | `p_atm=p_top+ρgh≈ρgh`；`h≈p_atm/(ρg)` | 草稿 | 理想托里拆利气压计：液体静止、密度均匀、管竖直、管顶压强近似为零；明确大气绝对压强与表压、垂直液面高度差；默认 `101325 Pa、ρ_Hg=13600 kg/m³、g=9.81 m/s²→0.75947 m≈759.47 mm`，等效水柱约 `10.32875 m`；80–110 kPa 为交互范围，不是天气/海拔模型；水柱示意不按高度比例绘制；三道练习；来源 OpenStax College Physics 2e §11.6、University Physics Volume 1 §14.2、Chemistry 2e §9.1；汞蒸气压、毛细效应、温度及读数误差未模拟，仍待学科审核 |
| `junior-lever-balance` | 杠杆平衡条件与力臂 | 初中物理主题参考；年级、教材版本待核 | `τ净=F₁l₁−F₂l₂`；平衡时 `F₁l₁=F₂l₂` | 草稿 | 水平、无质量刚性杠杆，固定支点，两侧竖直向下力；力臂为支点到作用线的最短垂直距离；力和力臂参数分别为 0–50 N 与 0.5–2.5 m；示出两侧力矩、净力矩及支点支持力；非平衡只提示转动趋势；三道练习 |
| `junior-mechanical-work` | 恒力与直线位移同向时的机械功（历史批次） | 初中物理主题参考；年级、教材版本待核 | `W=Fs` | 草稿 | 单个恒力，`F≥0、s≥0`，二者非零时同向；`0 N/0 m` 均为 `0 J`；参数 `F=0–50 N` 步长 5、目标位移 `0–10 m` 步长 1，默认 `20 N、5 m→100 J`；进度为位移百分比；三道练习答案 `48、0、500`；不扩展非同向力、变力、功率或净功；类型检查、301 项单测、开发/预览/正式站各 64 项 Chromium 测试通过，已部署 Production |
| `junior-mechanical-power` | 恒力与直线位移同向时的区间平均机械功率 | 初中物理主题参考；年级、教材版本待核 | `W=Fs`；`P_avg=W/Δt=Fs/Δt` | 草稿 | 单个恒力；非零 `F、s` 同向且 `Δt>0`；`F=0` 或 `s=0` 时功及功率为 0、方向未定义；参数 `F=0–50 N`、`s=0–10 m`、`Δt=1–10 s`；默认 `20 N、5 m、10 s→100 J、10 W`；进度为讲解步骤；练习答案 `6、40、250 W`；课程教材与学科待审核 |
| `junior-mechanical-efficiency` | 斜面提升中的机械效率 | 初中物理主题参考；年级、教材版本待核 | `F=Gh/s+R`；`W_in=Fs`；`W_useful=Gh`；`η=W_useful/W_in×100%` | 草稿 | 负载沿固定直斜面匀速上升；`G>0、h>0、s>h、R≥0`，`R` 为恒定等效沿斜面阻力而非摩擦系数；默认 `G=30 N、h=2 m、s=5 m、R=5 N`，得 `F=17 N、W_in=85 J、W_useful=60 J、W_loss=25 J、η≈70.59%`；`R=0` 为理想无损 100% 边界；三道练习答案 `80、100、66.67`；损耗不分解为热；学科待审核 |
| `junior-movable-pulley` | 动滑轮的省力与距离关系 | 初中物理主题参考；年级、教材版本待核 | `2T=G`；`F=T=G/2`；`s_rope=2h`；`W_in=F(2h)=Gh`；理想 `η=100%` | 草稿 | 单个理想动滑轮由两段绳支撑负载；定滑轮仅改方向；默认 `G=40 N、h=0.6 m`，得 `F=20 N、s_rope=1.2 m、W_in=W_useful=24 J`；假设轻绳、无质量无摩擦滑轮与匀速提升；不代表真实装置效率；三道练习；来源为 OpenStax §9.3/§9.5；学科待审核 |
| `junior-fixed-pulley` | 理想定滑轮改变施力方向 | 初中物理主题参考；年级、教材版本待核 | `F=T=G=mg`；`s_rope=h`；`W_in=Fh=mgh=W_useful`；理想机械优势 `1`、效率 `100%` | 草稿 | 固定轴单个理想定滑轮只改变施力方向，不改变所需力大小；默认 `m=5 kg、g=9.8 m/s²、h=0.50 m→F=49 N、s_rope=0.50 m、W_in=W_useful=24.5 J`；限轻且不可伸长的绳、无质量无摩擦滑轮、无打滑及匀速/准静态提升；不模拟真实损失、转动惯量、起停或加速度；三道练习；来源 OpenStax §9.3、Oregon State §5.4、UCSB Pulleys；仍待学科审核 |
| `junior-pulley-system` | 理想滑轮组：承重绳段数、机械优势与距离关系（历史批次） | 初中物理主题参考；年级、教材版本待核 | `NT=G`；`F=T=G/N`；`MA=N`；`s_rope=Nh`；`W_in=F·s_rope=Gh=W_useful`；理想 `η=100%` | 草稿 | `N=2、3、4、5、6`；负载重力 `G=40–160 N`（步长 20）、高度 `h=0.2–1.0 m`（步长 0.1）；默认 `N=4、G=120 N、h=0.50 m→F=T=30 N、s_rope=2.0 m、W_in=W_useful=60 J`；先数直接支撑运动负载的承重绳段，不按滑轮总数；奇数/偶数 N 用不同锚绳示意，方向可不同；轻绳、无质量无摩擦滑轮/运动块、无打滑、匀速/准静态理想假设；不保证真实效率、不模拟加速张力；三道练习；来源 OpenStax Physics §9.3、College Physics 2e §9.5；年级映射与学科审核待核 |
| `junior-solid-pressure` | 固体压强与受力面积 | 初中物理主题参考；年级、教材版本待核 | `p=F⊥/S`；`1 Pa=1 N/m²`；`1 cm²=10⁻⁴ m²` | 草稿 | `F⊥` 为法向合压力大小，`S` 为实际接触面积；仅静止于水平刚性支承、无其他竖直外力/加速度时支持力大小等于重力；`F⊥=20–100 N`、`S=10–100 cm²`；默认 `60 N、20 cm²→30,000 Pa`；面积加倍压强减半；局部压强不模拟；三道练习 `20,000、30,000、15,000 Pa`；来源为 OpenStax §11.3/§14.1；保持草稿 |
| `junior-kinetic-friction` | 水平面上滑动物体的动摩擦力（上一批） | 初中物理主题参考；年级、教材版本待核 | 条件满足时 `N=mg`；`fₖ≈μₖN`（接触面相关的经验近似） | 草稿 | 仅限物体已相对静止水平面滑动，竖直方向无加速度且只有重力和支持力时使用 `N=mg`；`g=9.8 m/s²`；动画 `m=0.5–5 kg`、`μₖ=0–1.2`，示例默认 `m=2 kg、μₖ=0.30→N=19.6 N、fₖ≈5.88 N`；摩擦方向与相对滑动相反；μₖ不要求小于 1；不模拟静摩擦、起滑条件、减速过程、斜面或速度依赖；三道练习；来源 [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) 与 [College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)；学科审核待核 |
| `junior-static-friction` | 水平面上静止物体的静摩擦力（上一批） | 初中物理主题参考；年级、教材版本待核 | 竖直条件满足时 `N=mg`；`0≤fₛ≤fₛ,max=μₛN`；单一水平外力且仍静止时 `fₛ=F∥` | 草稿 | 仅研究物体相对静止水平面保持静止且受一个水平外力；仅当竖直方向无加速度且只有重力/支持力时使用 `N=mg`；`μₛN` 是依赖接触面的经验上限，不是实际值总等于上限；默认 `m=2 kg、μₛ=0.50、F∥=4 N→N=19.6 N、fₛ,max=9.8 N、实际 fₛ=4 N`；方向可切换，覆盖临界状态；超限后不显示虚构实际值或模拟起滑后状态；三道练习；来源 [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) 与 [College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)；学科审核待核 |
| `junior-newtons-third-law` | 牛顿第三定律：相互作用中的一对力（上一批） | 七至九年级常见编排参考；具体教材与年级待核 | `F⃗_A→B=−F⃗_B→A`；两力大小相等、方向相反且作用在不同物体上 | 草稿 | 独立懒加载 SVG 显示 A/B 两物体及带符号力矢量；单体自由体图分别绘制，合系统外力图不画这对内力；不把力对当作同一物体上的平衡力，不由等大力推出相同加速度；力值 0–50 N 仅为演示范围，播放进度只推进讲解；默认 20 N，含三道练习；来源 [OpenStax University Physics Volume 1 §5.5](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 与 [University of Tennessee](https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html)；年级映射与学科审核待核 |
| `junior-newtons-first-law` | 牛顿第一定律：合外力为零与惯性（上一批） | 七至九年级常见编排参考；具体教材与年级待核 | 惯性系中 `ΣF⃗_ext=0⇒v⃗=constant`；水平模型 `F_net=F_R−F_L` | 草稿 | 专属懒加载 SVG 和有限输入模型；只讨论同一物体所受两个水平外力，向右为正。默认左右各 20 N、`v₀=+2 m/s`，合力为零所以速度不变；非零合力只提示零合力条件不成立，不计算加速度或后续速度；惯性不是力；含三道练习；来源 [OpenStax University Physics Volume 1 §5.2](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 与 [Yale Open Courses Lecture 3](https://oyc.yale.edu/physics/phys-200/lecture-3)；年级映射与学科审核待核 |
| `junior-newtons-second-law` | 牛顿第二定律：合力、质量与加速度（上一批） | 七至九年级常见编排参考；具体教材与年级待核 | `ΣF⃗_ext=m a⃗`；一维 `F_net=F_R−F_L`、`a=F_net/m` | 草稿 | 惯性系中的一维水平恒质量模型；向右为正，左右外力为同一物体所受各水平分量之和，其他方向不展开；默认 `m=2 kg、F_R=20 N、F_L=10 N→F_net=+10 N、a=+5 m/s²`；`F_net=0` 表示 `a=0`，不表示物体必定静止；不计算速度、位移或时间演化；含三道练习；来源 [OpenStax University Physics Volume 1 §5.3](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law) 与 [OpenStax College Physics 2e §4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system)；年级映射与学科审核待核 | 草稿 |
| `junior-object-buoyancy-condition` | 物体的浮沉条件 | 初中物理主题参考；年级、教材版本待核 | `V排=V`；`F浮=ρ液gV`；`G=ρ物gV`；`F合=(ρ液−ρ物)gV`（向上为正） | 草稿 | 仅限均匀静止液体中完全浸没、均匀不可渗液实体、静止释放且不接触容器；只判断释放瞬间合力及初始加速度；SI 单位、`g=9.8 m/s²`；默认 `ρ液/ρ物=1000/800 kg/m³、V=2 L`，读数 `19.60/15.68/+3.92 N`；密度比较决定上浮/中性/下沉初始趋势，不推演后续运动或最终平衡；含三道练习；来源为 OpenStax §11.7/§14.4；保持草稿 |
| `junior-floating-equilibrium` | 物体漂浮与悬浮的平衡条件 | 初中物理主题参考；年级、教材版本待核 | `F浮=G`；`V排/V物=ρ物/ρ液` | 草稿 | 限均匀静止液体、无外部支撑的静态受力；较轻物体部分浸没漂浮，等密度时可完全浸没中性悬浮；更密物体只作完全浸没受力比较，不模拟下沉、沉底或稳定性；默认 `ρ液/ρ物=1000/600 kg/m³、V物=2 L`，浸没 60%、`V排=1.20 L`、`F浮=G=11.76 N`；含三道练习；来源为 OpenStax §11.7/§14.4；保持草稿 |
| `junior-communicating-vessels` | 连通器中的液面平衡 | 初中物理主题参考；年级、教材版本待核 | `Δp=ρgh`；`p=p₀+ρgh`；`pA=pB ⇒ hA=hB` | 草稿 | 底部连通、同种静止均匀液体、各自由面相同外压；默认 `ρ=1000 kg/m³、h=2 m、g=9.8 m/s²`，表压 `19,600 Pa`；参数 `ρ=500–1500 kg/m³、h=0.5–4 m`；三题答案 `1.5、23520、不能`；不模拟流动、毛细效应或不同液体/外压；来源与人工审核待核 |
| `junior-gravity-weight` | 重力与质量：地球和月球上的重量对比（上一批） | 七至九年级常见编排参考；具体教材与年级待核 | `\vec F_g=m\vec g`；大小 `F_g=mg` | 草稿 | 同一物体在两处质量不变；只比较天体表面附近重力大小，代表值 `g_E=9.80 m/s²、g_M=1.62 m/s²`；默认 `m=5 kg→49.0 N、8.10 N`；方向指向相应天体中心，不模拟秤的表观读数、其他力或运动；含三道练习；来源 [OpenStax University Physics Volume 1 §5.4](https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight) 与 [NASA/NSSDC Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)；年级映射与学科审核待核 |

| `senior-horizontal-projectile` | 平抛运动（水平抛出） | 高中物理主题；高中必修2 2.2.2 材料已登记，教材/现行标准逐条映射待核 | `x=v₀t`；`y=h₀−gt²/2`；`vₓ=v₀`；`vᵧ=−gt` | 草稿 | 独立分解水平/竖直运动，限落地前；同一比例尺图例、从抛出点出发的位移分解辅助线、v₀=0 不绘制水平箭头；3 道练习 |
| `senior-newton-second-law` | 牛顿第二定律（一维恒力） | 高中物理主题；模块与教材版本待映射 | `Fₙₑₜ=ma`；静止起始时 `v=at`、`Δx=at²/2` | 草稿 | 显示带符号力、加速度、速度和位移；1 道练习 |
| `senior-mechanical-energy-conservation` | 机械能守恒：重力势能与动能转化 | 高中物理主题；模块与教材版本待映射 | `Eₚ=mgh`；`Eₖ=mv²/2`；理想模型中 `Eₚ+Eₖ=mgh₀` | 草稿 | 从静止下落，显示势能、动能与向下速度；1 道练习 |
| `senior-momentum-conservation-inelastic-collision` | 动量守恒：一维完全非弹性碰撞 | 高中物理主题；模块与教材版本待映射 | `m₁u₁+m₂u₂=(m₁+m₂)v_f`；`Δpᵢ=mᵢ(v_f−uᵢ)`；`Δp₁+Δp₂≈0` | 草稿 | 两车粘连；显示系统总动量、每个物体与系统的动量变化、动能；明确冲量适用条件；3 道练习；本批自动化验收 200/200 |
| `senior-impulse-momentum-1d` | 一维冲量与动量变化 | 高中物理（课程模块与教材版本待映射） | `J=F_avgΔt=Δp=m(v_f−v_i)`；`p=mv`；`v_f=v_i+J/m` | 草稿 | 单个恒质量物体的一维带符号平均合外力—时间矩形；默认 `m=2 kg、v_i=−3 m/s、F_avg=+10 N、Δt=0.8 s` 得 `J=+8 N·s、p_i=−6 kg·m/s、p_f=+2 kg·m/s、v_f=+1 m/s`；零时长平均合力不定义，零合力不代表静止；四道练习；本批本地 198/198 E2E 通过；已推送并部署，线上专项两处各 3/3 通过 |
| `senior-elastic-collision-1d` | 一维理想弹性碰撞 | 高中物理主题；课程模块与教材版本待映射 | `m₁u₁+m₂u₂=m₁v₁′+m₂v₂′`；`½m₁u₁²+½m₂u₂²=½m₁v₁′²+½m₂v₂′²`；`v₁′−v₂′=−(u₁−u₂)` | 草稿 | 专属 SVG 碰前/碰后状态对照；显示两项守恒量与相对速度反向，不判定位置接触或模拟碰撞过程；3 道练习；来源 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum)、[§8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension) |
| `senior-uniform-circular-motion` | 匀速圆周运动与向心加速度 | 高中物理主题；模块与教材版本待映射 | `a_c=v²/r=ω²r`；`F_c=ma_c`；`ω=v/r` | 草稿 | 圆轨迹、切向速度与向心加速度矢量；1 道练习 |
| `senior-uniform-electric-field-particle-motion` | 匀强电场中的带电粒子运动 | 高中物理主题；模块与教材版本待映射 | `F⃗ₑ=qE⃗`；`aᵧ=qE/m`；`x=v₀t`；`y=qEt²/(2m)`；`vᵧ=qEt/m` | 草稿 | 平行板间带符号抛物线轨迹；只到首次碰板/右端出场；1 道练习 |
| `senior-parallel-plate-field-energy-density` | 理想平行板间电场能量密度 | 高中物理（课程模块与教材版本待映射） | `u_E=½ε₀E²`；`E=V/d`；`U=u_EAd=½CV²` | 草稿 | 静态均匀场 SVG；联动显示 E、u_E、Ad、U；不含介质、边缘场与电路暂态；3 道练习 |
| `senior-coulombs-law-point-charges` | 库仑定律：同一直线上两个点电荷间的作用力 | 高中物理（课程模块与教材版本待映射） | `F=kₑ|q₁q₂|/r²`；同号排斥、异号吸引 | 草稿 | 真空静止点电荷一维 SVG；带符号电荷与中心距联动；不含多电荷叠加、介质和运动电荷；3 道练习 |
| `senior-point-charge-electric-field` | 单个点电荷的电场：场强与方向 | 高中物理（课程模块与教材版本待映射） | `E=kₑ|Q|/r²`；`E⃗=kₑ(Q/r²)r̂`；正源向外、负源向内 | 草稿 | 单个静止点电荷径向 SVG；`Q、r` 联动；不含多源叠加、连续电荷和运动电荷；4 道练习 |
| `senior-point-charge-electric-potential-energy` | 点电荷的电势与电势能 | 高中物理（课程模块与教材版本待映射） | `V=kₑQ/r`；`U=qV=kₑQq/r`；`V(∞)=U(∞)=0` | 草稿 | 单点电荷静态标量电势与试探电荷相互作用电势能；`Q、q、r` 联动；仅真空和无穷远参考，不含多源叠加或运动；5 道练习 |
| `senior-two-point-charge-electric-potential-superposition` | 同一直线上两个点电荷的标量电势叠加 | 高中物理（课程模块与教材版本待映射） | `V=V₁+V₂=kₑ(q₁/r₁+q₂/r₂)`；`V(∞)=0` | 草稿 | 两个固定源、P 位于其间；带符号标量代数相加；`q₁、q₂、r₁、r₂` 联动；零电势仅表示抵消；不含电场矢量、试探电荷或电势能；4 道练习 |
| `senior-point-charge-potential-difference` | 单个点电荷产生的两点间电势差 | 高中物理（课程模块与教材版本待映射） | `ΔV_AB=V_B−V_A=kₑQ(1/r_B−1/r_A)`；`V(∞)=0` | 草稿 | 单个固定源的两场点，带符号顺序为 B 减 A；不含电场矢量、试探电荷、电势能或运动；4 道练习 |
| `senior-two-point-charge-electric-field-superposition` | 同一直线上两个点电荷的电场叠加 | 高中物理（课程模块与教材版本待映射） | `Eₓ=E₁ₓ+E₂ₓ=kₑ(q₁/r₁²−q₂/r₂²)`；`+x` 从 `q₁` 指向 `q₂` | 草稿 | 真空静止点电荷一维 SVG；P 在两者之间；带符号分量叠加，零合场方向无定义；3 道练习；不含二维/三维分量与连续电荷 |

历史快照曾为 49 条；上一批电功率与电能完成后为 51 条、其中 16 条初中物理；上一批光的折射完成后为 52 条、17 条初中物理。上一批平面镜批次完成后共 53 条结构化记录：23 条小学数学、4 条初中数学、2 条高中数学、18 条初中物理、6 条高中物理；上一批焦距外凸透镜批次完成后共 54 条：23 条小学数学、4 条初中数学、2 条高中数学、19 条初中物理、6 条高中物理；上一批凸透镜焦内虚像批次完成后共 55 条：23 条小学数学、4 条初中数学、2 条高中数学、20 条初中物理、6 条高中物理；上一批凹透镜虚像批次完成后共 56 条：23 条小学数学、4 条初中数学、2 条高中数学、21 条初中物理、6 条高中物理；阶段一工程演示已迁入小学数学，当前为 0 条。历史“百分比增加与减少”为第 15 条小学数学草稿；上一批“已知百分率与比较量求基准量”为第 16 条小学数学草稿；上一批新增“连续两次百分比变化”为第 17 条小学数学草稿，按两次乘法变化求解：`M=O(1+r1/100)`、`N=M(1+r2/100)`，动画范围为 `O=20–100、r1=-90–100、r2=-100–100`，默认 `100→120→96`、实际总体变化率 `-4%`。上一批新增“平均数的意义与求平均数”为第 19 条小学数学草稿；上一批新增“简单条形统计图：分类数据的数量比较”为第 20 条小学数学草稿，使用四类水果整数计数作分类比较；上一批新增“简单折线统计图：按时间观察变化”为第 21 条小学数学草稿，使用虚构的周一至周五气温记录演示时间顺序、相邻读数变化与趋势观察；历史批次新增“小数乘整数：把小数转化为整数计算”为第 22 条小学数学草稿，以整数百分之一模型演示乘法和位值重组；长方体与正方体体积为历史批次草稿。

此前已为普通详情路径增加 Hash 路由归一化，并分批新增小数数轴、圆面积、圆周长、百分格位值、小数加减法、比主题及百分数相关草稿。当前百分数相关条目包括百分数意义、已知整体求部分量，以及历史批次的已知比较量和基准量求百分率；全部保持独立范围并配有专属动画和练习。收藏和完成状态不代表审核结论；当前运行时共 248 条记录，均为 `draft` 且 `lastReviewed` 为空；其中高中数学 57 项、初中物理 44 项、高中物理 60 项。

## 上一批：水平面上滑动物体的动摩擦力

`junior-kinetic-friction` 只研究物体已经相对静止水平面滑动的阶段。只有在竖直方向无加速度且竖直方向仅受重力和支持力时，才使用 `N=mg`；动摩擦力大小按依赖接触表面的经验近似 `fₖ≈μₖN` 估算，方向与相对滑动相反。默认质量 `2 kg`、`g=9.8 m/s²`、`μₖ=0.30`，得 `N=19.6 N`、`fₖ≈5.88 N`。模型不要求 `μₖ<1`，也不模拟静摩擦、何时开始滑动、加速度/完整减速过程、斜面或速度依赖。方法依据 [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) 与 [OpenStax College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)；课程标准只作范围参照，具体教材映射与学科审核仍待完成，记录保持 `draft`、`lastReviewed=null`。

## 上一批：水平面上静止物体的静摩擦力

`junior-static-friction` 仅研究物体相对静止水平面保持静止、并受到一个水平外力的模型。只有竖直方向无加速度且仅有重力与支持力时才使用 `N=mg`；实际静摩擦力按平衡需要变化，满足 `0≤fₛ≤fₛ,max=μₛN`，其中 `μₛN` 是接触面相关经验上限，不是实际值总等于上限。默认 `m=2 kg、μₛ=0.50、F∥=4 N` 得 `N=19.6 N、fₛ,max=9.8 N、fₛ=4 N`；支持力和外力方向可切换，范围内可到达临界点，超限后不输出虚构的实际值或模拟起滑后过程。主题包含三道练习，保持 `draft`、`lastReviewed=null`；课程年级、教材映射和学科审核待核。来源：[OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction)与 [College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)。

## 上一批：牛顿第三定律——相互作用中的一对力

`junior-newtons-third-law` 以施力者和受力者明确标记相互作用力：若 A 对 B 的力取向右为正，则 B 对 A 的力等大反向，满足 `F⃗_A→B=−F⃗_B→A`。这两力分别作用于 B 与 A，不能在单个物体的受力图中相消；对合并的 A+B 系统，它们属于内力，不作为该系统的外力绘出。苹果受重力与桌面支持力都作用在苹果上，不能互称第三定律力对；等大作用力也不意味着加速度相同，因为还取决于各物体的质量及其他力。本主题只演示 0–50 N 的一维力对，不计算运动、碰撞或形变；进度仅切换讲解步骤。默认相互作用力为 20 N，含力对大小、方向和受力图识别三道练习。主题保持 `draft`、`lastReviewed=null`，具体课程层级、教材版本、年级映射与学科审核待核。概念来源：[OpenStax《University Physics Volume 1》§5.5](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 与 [University of Tennessee](https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html)；义务教育课程标准仅作范围参照，不表示中国教材映射。

本地验收：严格类型检查通过；Vitest 121 个文件、746 项通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建成功；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 Chromium 156/156 通过。入口 JS 731.47 kB（gzip 219.48 kB），牛顿第三定律懒加载块 7.36 kB（gzip 2.36 kB）；构建仍有 Zod 依赖注释位置提示与超过 500 kB 的长方体 3D 分块警告。自动化不等同真实设备、触控、读屏、课程/教材映射或学科审核。

## 历史批次：牛顿第一定律——合外力为零与惯性

`junior-newtons-first-law` 在惯性参考系中表达：合外力为零时速度矢量保持不变；静止是零速度特例，惯性不是一种力。交互模型限定同一物体所受的两个水平外力，向右为正，`F_net=F_R−F_L`；默认两侧各 20 N、初速度向右 2 m/s，因此合力为零且速度保持不变。非零合力时只说明该条件不成立，不推算加速度或之后速度。独立懒加载 SVG 展示受力、速度读数与讲解步骤，动画步骤不表示时间或真实运动；含三道练习。来源：[OpenStax University Physics Volume 1 §5.2](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/)与[Yale Open Courses Lecture 3](https://oyc.yale.edu/physics/phys-200/lecture-3)。课程层级、教材/年级映射和学科审核仍待核，记录保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript 检查通过；Vitest 124 个文件、762 项通过；根路径 Production 构建成功；根路径生产预览 Chromium E2E 159/159 通过。入口 JS 737.34 kB（gzip 220.98 kB），第一定律懒加载块 6.33 kB（gzip 2.39 kB）；构建仍提示 Zod 依赖注释位置和超过 500 kB 的长方体 3D 分块。Cloudflare Pages Production 已部署公开 `main` 提交 `7157a68`（部署 ID `6f2f1d01-3ce4-4988-85fd-51ccafa79fde`；[部署别名](https://6f2f1d01.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)）。正式域名与部署别名各 3/3 项线上 Chromium 验收通过，覆盖首页 74/39、草稿、默认读数和非零合力边界、三道练习、320 px 窄屏及 Hash 深链刷新。自动化不等同真实设备、触控、读屏、课程映射或学科审核。

## 上一批：平面镜成像的物像关系

`junior-plane-mirror-image` 仅表示理想平面镜和镜前直立物体。镜面对称给出 `dᵢ=dₒ` 与 `hᵢ=hₒ`；像为正立、等大、镜后虚像，不能投射到屏幕。镜前真实反射光线与镜后反向延长线在 SVG 中明确区分；不模拟曲面镜、透镜、视野、光强、镜面误差或三维观察者，也不把“左右颠倒”表述为物理结论。默认物距 1.5 m、物高 1.0 m；练习答案 `2、1.2、0.75`。方法依据 [OpenStax College Physics 2e §25.7](https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors) 与 [OpenStax Physics §16.1](https://openstax.org/books/physics/pages/16-1-reflection)；课程标准只作范围背景，不确定中国教材年级。记录保持 `draft`、`lastReviewed=null`。

验收：严格类型检查通过；Vitest 74 个文件、421 项通过；Playwright Chromium 开发服务器和根路径生产预览各 94 项通过；正式站主题定向 3 项通过。部署 ID `33f70a37-cb32-46b0-aae3-bb4fb7d4d78e`。线上检查涵盖首页 53/18 计数、草稿标记、反射/虚像光线几何、物像参数联动、320 px 无横向溢出与三道练习。自动化不等同真实设备、读屏或学科审核。

## 上一批：理想凸透镜成像——物体位于焦距外

`junior-converging-lens-real-image` 仅处理空气中的理想薄凸透镜，且物体严格位于焦点外。薄透镜公式为 `1/f=1/dₒ+1/dᵢ`；放大率为 `m=hᵢ/hₒ=−dᵢ/dₒ`，负号表示倒立。默认 `f=1 m、dₒ=2 m、hₒ=1 m`，故 `dᵢ=2 m、hᵢ=−1 m、m=−1`。滑块 `f=0.5–1.0 m、dₒ=1.5–4.0 m、hₒ=0.5–2.0 m` 保证每种组合都满足 `dₒ>f`。动画用三条近轴作图主光线示意实像共点；范围不包括 `dₒ=f` 的无穷远像、焦内虚像、发散/厚透镜、像差或光强。方法参考 [OpenStax College Physics 2e §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[OpenStax Physics §16.3](https://openstax.org/books/physics/pages/16-3-lenses) 和 [University Physics Volume 3 §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses)。记录保持 `draft`、`lastReviewed=null`，不表示中国教材映射或学科审核完成。

验收：严格类型检查通过；Vitest 76 个文件、444 项通过；Chromium 开发服务器和根路径生产预览各 97 项通过；入口 JS 619.00 kB（gzip 187.42 kB），凸透镜懒加载块 6.66 kB（gzip 2.30 kB）。Cloudflare Pages Production 部署 ID `c27d8ceb-d4cc-4f0e-a2c9-43522e51e229`；正式域名和部署别名各 3 项主题定向 Chromium 验收通过，覆盖首页 54/19、主题 Hash 路由、草稿提示、实像主光线共点、参数联动、320 px 布局及三道练习。该验收是历史批次记录。

## 上一批：理想凸透镜成像——物体位于焦距内

`junior-converging-lens-virtual-image` 限定为空气中的理想薄凸透镜，物距满足 `0<dₒ<f`。薄透镜方程 `1/f=1/dₒ+1/dᵢ` 给出 `dᵢ=fdₒ/(dₒ−f)<0`；放大率 `m=−dᵢ/dₒ>1`，像高 `hᵢ=mhₒ>0`，因此形成物体同侧、正立放大的虚像。默认 `f=1 m、dₒ=0.20 m、hₒ=1 m`，结果为 `dᵢ=−0.25 m、m=1.25、hᵢ=1.25 m`。专属 SVG 分别绘出透镜后真实发散光线与反向延长线；延长线在物体同侧交于虚像，二者不混作实际传播路径。控件范围 `f=0.5–1.0 m、dₒ=0.1–0.3 m、hₒ=0.5–2.0 m`，每种组合保持 `0<dₒ<f`；`dₒ=f` 的无穷远像、焦外实像、发散或厚透镜及像差不在范围。练习答案为 `−10、1.5、4`。方法参考 [OpenStax College Physics 2e §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[OpenStax Physics §16.3](https://openstax.org/books/physics/pages/16-3-lenses) 与 [University Physics Volume 3 §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses)，不代表中国教材映射或学科审核；记录保持 `draft`、`lastReviewed=null`。

验收：严格类型检查通过；Vitest 78 个文件、468 项通过；Chromium Playwright 开发服务器与根路径生产预览各 100 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 625.20 kB（gzip 188.57 kB），虚像动画懒加载块 7.63 kB（gzip 2.46 kB）。构建仍提示 Zod 依赖源码注释和 Three.js 大分块。Cloudflare Pages Production 部署 ID `96f30075-1509-4795-85e7-7739ad095a61`，正式域名 https://mathphysics-3d.pages.dev；正式域名与部署别名的主题定向 Chromium 验收均通过，覆盖初中物理 20 项入口、草稿标记、默认像距/放大率、两类光线几何、参数联动、320 px 页面宽度及三道练习。自动化不等同真实设备、触控、读屏或学科审核。

## 上一批：理想凹透镜成虚像

`junior-diverging-lens-virtual-image` 仅研究空气中的理想薄凹透镜，约定 `f<0、dₒ>0、hₒ>0`。由 `1/f=1/dₒ+1/dᵢ` 得 `dᵢ=fdₒ/(dₒ−f)<0`；放大率 `m=−dᵢ/dₒ=|f|/(dₒ+|f|)`，所以 `0<m<1`，像高 `hᵢ=mhₒ>0`。虚像位于物体同侧、焦点与透镜之间，正立且缩小，不能直接投屏。有限正物距下分母 `dₒ−f>0`，不存在物距等于焦距的有限像距奇点。默认 `f=−1 m、dₒ=2 m、hₒ=1 m` 得 `dᵢ≈−0.67 m、m≈0.33、hᵢ≈0.33 m`；控制范围 `f=−1.0…−0.5 m、dₒ=0.8…4.0 m、hₒ=0.5…2.0 m`。SVG 将透镜后的实际发散折射光线与物侧虚线反向延长线明确分开。三道练习答案为 `−5、0.5、1.5`。

方法来源：[OpenStax College Physics 2e §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[OpenStax University Physics Volume 3 §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses) 与 [UT Austin 薄透镜讲义](https://farside.ph.utexas.edu/teaching/316/lectures/node141.html)。UT Austin 讲义的符号约定同样令发散透镜焦距为负、物侧虚像像距为负、正立像放大率为正；来源仅作一般物理方法与符号核对，不代表中国教材映射或学科专家审核。主题保持 `draft`、`lastReviewed=null`。

验收：严格 TypeScript 检查通过；Vitest 80 个文件、478 项通过；Chromium Playwright 开发服务器与根路径生产预览各 103 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 631.96 kB（gzip 190.21 kB），凹透镜动画懒加载块 7.23 kB（gzip 2.56 kB）。构建仍有 Zod 依赖源码注释提示及 Three.js 大分块警告。Cloudflare Pages Production 部署 ID `08c44af1-3827-4cc4-94ba-867258a975e0`，分支 `main`。正式域名浏览器抽检确认首页总数 56、初中物理 21、新主题入口与草稿状态、默认像距/放大率/像高、虚像分类说明、320 px 无横向溢出及无页面异常。自动化不等同真实设备、触控、读屏或学科审核。


比主题历史自动化验证：`npm run typecheck` 通过；Vitest 为 26 个文件、139 项通过；Playwright 开发服务器和根路径生产预览各 18 项通过。测试覆盖 320–1024 CSS px 多种视口、详情路由与键盘交互；比主题用例检查公式、进度起点隐藏/末端显示、零前项、滑块与非终止小数，并提交三道练习。`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 为 481.40 kB（gzip 149.06 kB），比动画懒加载块为 5.82 kB（gzip 2.22 kB）；构建仍有 Zod 依赖源码注释提示和长方体 3D 分块 891.07 kB（gzip 239.29 kB）的体积警告。测试不验证课程覆盖或学科审核，也不等同真机、触控或读屏验收。

上一批“求一个数量的百分之几”的历史验证：严格类型检查通过；Vitest 30 个文件、176 项通过；Playwright Chromium 开发服务器 21 项、根路径生产预览 21 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 为 489.89 kB（gzip 151.33 kB），该批新增动画块为 4.26 kB（gzip 1.87 kB）；Cloudflare 部署 ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`；当时线上首页 30 条、其中 13 条小学数学，已核验默认 `60×30%=18`、0% 和 100% 端点及动画终点。

历史百分率与百分比增减批次的本地验证、部署和线上抽查均保留为历史快照，不作为当前批次结果；上一批液体压强条目的本地自动化、开发/生产预览验收和正式域名 58 项浏览器验收均已通过；正式部署 ID `4fcdf514-3e9d-4670-adf0-4a8d88cd961c`；浮力与串并联为前序批次，历史验证不作为本批结果。

## 上一批：斜面提升中的机械效率

`junior-mechanical-efficiency` 限定负载沿固定、笔直斜面向上匀速移动，`G>0、h>0、s>h、R≥0`；`R` 为恒定等效沿斜面阻力（N），不代表摩擦系数。几何关系 `sinθ=h/s`，沿斜面平衡得 `F=Gh/s+R`；输入功 `W_in=Fs`，有用输出功取负载重力势能增加 `W_useful=Gh`，本简化模型的等效损耗 `W_loss=W_in−W_useful=Rs`，故 `η=W_useful/W_in×100%=Gh/(Gh+Rs)×100%`。默认 `G=30 N、h=2 m、s=5 m、R=5 N` 得 `F=17 N、85 J、60 J、25 J、η≈70.59%`；`R=0` 时 100% 是理想无损边界，未把损耗全归因为热。练习答案为 `80、100、66.67`。OpenStax [Physics §9.3 Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines)、[College Physics 2e §9.5 Simple Machines](https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines) 和 [§7.6 Conservation of Energy](https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy) 仅用于机械效率、斜面及能量关系参考，不作中国教材映射或学科审核；教育部课程标准仅作范围背景。记录为 `draft`、`lastReviewed=null`。


## 上一批：动滑轮的省力与距离关系

`junior-movable-pulley` 限定一个与负载连接的理想动滑轮，由两段近似平行、竖直的绳支撑；示意中的定滑轮只改变自由端拉动方向，不增加支撑负载的绳段数。假设绳轻且不可伸长、滑轮无质量且转轴无摩擦、负载匀速提升，忽略起停、滑轮自重和实际损耗。两段绳张力相等，`2T=G`，故 `F=T=G/2`；绳长不变得 `s_rope=2h`。输入功 `W_in=F·s_rope=Gh` 等于负载重力势能增加 `W_useful=Gh`，所以该理想模型效率为 100%，不能外推为真实机械必然无损。

默认 `G=40 N、h=0.6 m`：`F=20 N`、`s_rope=1.2 m`、`W_in=W_useful=24 J`。参数只做正有限输入和溢出检查；交互范围不是公式限制。三道练习答案为 `40 N、0.8 m、100%`。方法来源：[OpenStax Physics §9.3 Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines) 与 [College Physics 2e §9.5 Simple Machines](https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines)，仅用于一般机械优势与力—距离交换关系，不代表中国教材映射或学科审核。记录仍为 `draft`、`lastReviewed=null`。
上一批本地验收：严格类型检查通过；Vitest 60 个文件、330 项通过；Chromium 开发服务器及根路径生产预览各 73 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 575.32 kB（gzip 175.43 kB），动滑轮懒加载块 7.97 kB（gzip 2.98 kB）；构建仍有 Zod 依赖注释提示及 3D 分块 891.51 kB 的体积警告。Cloudflare Pages Production 部署 ID `6f46fc41-ae4d-4fb6-b867-67a3b650e1c0`，正式域名 73 项 Chromium 测试通过；自动化不等同真机触控、读屏或学科审核。

## 上一批：固体压强与受力面积

`junior-solid-pressure` 使用平均压强定义 `p=F⊥/S`；法向力取非负有限值，实际接触面积必须为正有限值。模型将 `S(cm²)` 乘以 `10⁻⁴` 换算成 m² 后输出 Pa，并拒绝面积换算或压强计算溢出。默认 `60 N、20 cm²=0.002 m²` 得 `30,000 Pa`；同力下 `40 cm²` 得 `15,000 Pa`。练习复算：`40/0.002=20,000 Pa`、`60/0.002=30,000 Pa`、`60/0.004=15,000 Pa`。仅讨论静止物体置于水平刚性支承面且无其他竖直外力或竖直加速度时，支持力大小才等于重力；一般情况下不把垂直压力直接写成重力。局部压强分布、材料形变和切向力不在模型范围内。方法参考 [OpenStax College Physics 2e §11.3](https://openstax.org/books/college-physics-2e/pages/11-3-pressure) 与 [University Physics Volume 1 §14.1](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure)；教育部课标仅作课程范围背景。记录为 `draft`、`lastReviewed=null`。

上一批本地验收：`npm run typecheck` 通过；Vitest 62 个文件、337 项通过；Chromium 开发服务器和根路径生产预览各 76 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 580.10 kB（gzip 176.66 kB），固体压强懒加载块 6.10 kB（gzip 2.35 kB）；构建仍提示 Zod 依赖注释及 3D 分块 891.51 kB 的体积警告。已部署至 Cloudflare Pages Production（`262fadb1`），正式站 Chromium 线上验收 76 项通过；自动化不等同真机触控、读屏或学科审核。

## 仍待补齐

小学数学尚未完成系统覆盖。已实现的小数位值、小数加减法、圆面积、圆周长、比主题和百分数相关主题仍待教材版本与教师审核；加法限两个 1.00–9.99 加数，保留双百分位及 A/B 任一侧到十分位的两种单边混合模式，结果为 2.00–19.98；减法接受两个 1.00–9.99 的正数输入，支持双百分位及 A 到十分位/B 到百分位、A 到百分位/B 到十分位两种单边混合模式。任一操作数缺少的百分位均按 0 补齐并隐藏相应滑块；A≥B 逐列相减，A<B 交换列算顺序求绝对差并加负号，结果范围为 `−8.99–8.99`，混合模式正差最大分别为 8.90（`9.9−1.00`）和 8.99（`9.99−1.0`）；示例 `5.1−2.87=2.23`、`5.13−2.8=2.33` 与 `1.13−9.87=−8.74`。不含负数输入、千分位及更高精度。“求一个数量的百分之几”按 10% 步长演示 0–100% 的已知整体求部分量；历史批次“一个数是另一个数的百分之几”可计算 A/N×100%，并在 50–100 的基准量与 0–200 的比较量滑块范围内演示至 400%；历史 `primary-percent-change` 以原量 O 为基准计算 `|N−O|/O×100%`；上一批 `primary-whole-from-percent` 处理 `N=100A/p`，不覆盖由变化率倒求或连续百分比变化。长方体与正方体体积作为历史批次草稿保留，但教材年级、版本映射和人工审核仍待完成；其他待开发主题包括更多一般比情境，以及尚未覆盖的其他统计呈现与统计方法。已实现的统计图包括简单条形图、简单折线图、四类别固定数据象形图、点图、等宽直方图、箱线图、单列茎叶图、扇形统计图与双条形统计图；具体覆盖范围以本表当前结构化索引为准。以上计划不计入当前覆盖数量。

初中数学仍在首批扩展阶段。尚待逐项补充有理数与实数、整式运算和因式分解、方程组的其他解法及无解/多解分类、不等式的更多情形、反比例函数的更多情形、全等和相似的其他内容、四边形与圆、锐角三角函数的其他情形、统计与概率等；这些计划条目不计入当前覆盖。

高中数学当前有 57 条结构化主题，涉及单位圆、数列、指数函数、平面向量与复数、椭圆/双曲线/抛物线标准方程及椭圆离心率、二次函数导数、概率统计、固定整数样本方差与标准误估计、定积分入门等有界内容；仍不代表完整高中数学目录。更广的统计推断与积分基础尚待逐项开发。初中物理阶段五当前有 44 个代表主题，覆盖密度与浮力、光学、直流电路、热学、静力学与功（含动/静摩擦）、自由落体与竖直上抛，以及回声测距、声波波速/频率/波长和声强/分贝；具体公式、边界、来源和教学审核状态以本表与公式审核清单为准。更复杂的混联网络、其他力学、热学与电磁基础待续。高中物理阶段六当前有 60 个代表主题，其中电磁学包含单个静止点电荷的径向场、电势与试探电荷电势能、理想平行板真空匀强场能量密度、两个点电荷间的库仑力与电场叠加、固定线圈的匀强场感应和滑动导体棒的动生电动势等独立理想样例；其他电磁情形、圆周运动与动量守恒的更多情形、天体运动、更多牛顿定律应用、波动、热学和近代物理仍待后续逐项选择和审核，不在本轮批量补齐。

## 数据质量约定

每条知识记录保留唯一 ID、章节、LaTeX 公式、变量及单位、适用条件、推导、示例、参数范围、练习、关联知识、教材适用信息、来源与审核状态。没有完成课程映射和教师/学科专家审核的记录必须保持 `draft`；当前注册表有 251 条唯一记录，其中小学数学 63 条、初中数学 27 条、初中物理 44 条、高中数学 57 条、高中物理 60 条。状态以每条记录为准，不因本统计宣称人工审核完成。小学与初中课程范围参考[教育部《义务教育课程方案和课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)；来源只作范围参照，不代表教材逐项映射或学科审核完成。小数加法和减法条目均注明课标相关条目写明“一位小数的加减法”（印刷页 21），这里的两位小数仅作为位值模型扩展示例；百分率计算方法参考 OpenStax Prealgebra 2e §6.2，均不用于推断中国教材年级。高中主题的具体来源详见各知识记录与公式审核清单。

## 百分数相关主题范围

`primary-percent-meaning` 用同一整体的 100 格解释整数百分数；目标在 0–100，播放进度决定当前已填份数，并显示对应分数和小数。`primary-percent-of-quantity` 交互演示 0–100% 的整十百分率；25% 仅作计算例。历史 `primary-percent-rate` 已知比较量 A 和基准量 N，计算 `A/N×100%`，要求二者同单位、`A≥0` 且 `N>0`；滑块 N=50–100、A=0–200（均步长 10），默认 `40/60=2/3≈66.67%`，并显示 0–400%，包括超过 100% 的情况。滑块只是模型选择，不限制公式；百分率循环小数保留两位并标“≈”。该百分率条目本身不处理已知百分率求部分量、百分比增减或比例方程；前两者已有独立条目。百分数意义参考 [OpenStax Prealgebra 2e 6.1](https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent)，百分率计算参考 [OpenStax Prealgebra 2e 6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)；均不用于确定中国教材年级。该历史批次当时共 50 条记录，全部为 `draft`；当时最新批次为 53 条（后续批次继续扩展），尚待学科审核。
## 历史批次：百分比增加与减少

`primary-percent-change`：已知同类同单位 `O>0`、`N≥0`，计算 `|N−O|` 与 `|N−O|/O×100%`；动画 O=20–100、N=0–200（步长 10），默认 `60→90` 增加 50%，四阶段及端点为 20→200 增加 900%、100→0 减少 100%、60→60 不变 0%。只处理已知原量与新量，不覆盖反求或连续变化。教育部标准仅作范围参考，方法参考 [OpenStax §6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，不作中国教材映射。`draft`，`lastReviewed=null`。该批历史快照为 36 条，含 20 条小学数学。


## 上一批：连续两次百分比变化

`primary-successive-percent-change` 要求同单位 `O>0、r1>-100、r2≥-100`；`M=O(1+r1/100)`，`N=M(1+r2/100)`；百分数数值满足 `((N−O)/O)×100 = r1+r2+r1*r2/100`，实际总体变化率写作 `(r1+r2+r1*r2/100)%`（`r` 为百分数数值），第二次变化基准为 `M`。动画参数为 `O=20–100、r1=-90–100、r2=-100–100`，步长均为 10，默认 `100→120→96`、总体 `-4%`；练习答案为 `96、96、121`。只覆盖两次变化，不含连续更多次、倒求或真实利税；全部记录仍为 `draft`，`lastReviewed=null`，具体年级教材未映射且尚未人工审核。OpenStax Prealgebra 2e [§6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent) 仅作单次百分数方法参考，不作连续变化证明。本批验证已完成：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 32 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 507.04 kB（gzip 155.23 kB）、新动画块 6.16 kB（gzip 2.25 kB），存在 Zod 注释和超过 500 kB 代码块警告；Cloudflare Production 发布 ID 为 `53453f50-345c-4d87-97aa-111de476702d`，正式站 3 项 Playwright Chromium 验收通过。覆盖首页 34/17、草稿、公式、默认值与端点、三道练习、Hash 深链刷新和 320/390 px 桌面模拟；不表示真机触屏、读屏或学科审核。

## 历史批次：长方体与正方体的体积

`cuboid-volume` 保留原 ID，从工程演示迁入小学数学草稿，复用既有 3D 模型。范围是长方体和正方体：`V=lwh=Bh`；当 `l=w=h=a` 时，`V=a³`。长、宽、高须使用同一长度单位，体积使用其三次方单位；演示使用 cm，参数为 1–6 cm、步长 0.5 cm。当前不含单位换算、表面积或其他立体图形。公式方法参考 [OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 和 [Open Up Resources Grade 7 Lesson 14](https://access.openupresources.org/curricula/our6-8math-v3/en/acc/grade-7/unit-6/section-d/lesson-14/student.html)，两者均不用于推断中国教材年级。`reviewStatus: 'draft'`，`lastReviewed: null`；验证和发布状态见[路线图历史批次记录](ROADMAP.md#历史批次长方体与正方体的体积)。

## 历史批次：路程、速度与时间：匀速直线运动

`uniform-motion` 保留既有 ID，从阶段一工程演示迁入小学数学目录。仅覆盖同方向匀速直线运动：`s=vt`，以及在 `t>0` 时 `v=s/t`、在 `v>0` 时 `t=s/v`；速度为零时路程为 0，`0/0` 不能唯一反求时间，零时间下的 `0/0` 不能反求速率。示例使用 m/s、s、m，并要求单位一致。动画只表达恒速直线模型，不含变速或转弯；若 `v` 表示总路程/总时间的平均速率，该关系可用于总路程，但不扩大本演示的恒速范围。OpenStax [§2.2 Speed and Velocity](https://openstax.org/books/physics/pages/2-2-speed-and-velocity) 已核对平均速率定义，仅作数学方法参考；教育部课程标准 PDF 仅作课程背景，不作中国教材年级映射。条目为 `draft`，`lastReviewed=null`，学科审核、真实移动端与读屏验收待完成。


## 上一批：串联与并联电路中的电流、电压关系

`junior-series-parallel-circuit` 只研究理想直流电源连接两只条件不变的欧姆电阻，模式为纯串联或纯并联；电压交互范围 1–12 V，两个电阻各为 10–60 Ω（步长 5 Ω），这些只是动画参数范围。串联时 `Rₛ=R₁+R₂`、电流相同且 `U=U₁+U₂`；并联时 `1/Rₚ=1/R₁+1/R₂`、各支路电压相同且 `I=I₁+I₂`。默认 6 V、20 Ω、30 Ω：串联 `50 Ω、0.12 A、2.4 V、3.6 V`；并联 `12 Ω、0.50 A`，支路为 `6 V/0.30 A` 与 `6 V/0.20 A`。练习答案依次为 `0.2 A、0.3 A、6 V`。明确不覆盖混联、动态电路或非欧姆元件；忽略导线电阻与电源内阻。方法来源为 [OpenStax College Physics 2e §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) 和 [§21.3](https://openstax.org/books/college-physics-2e/pages/21-3-kirchhoffs-rules)。课程年级映射待核，记录保持 `draft`、`lastReviewed=null`。


## 历史批次：恒力与直线位移同向时的机械功

`junior-mechanical-work` 仅研究单个恒力与同一直线位移：`F≥0`、`s≥0`，且二者非零时同向，因此 `W=Fs`。`0 N` 或 `0 m` 均得 `0 J`；该力的功不必等于净功或动能变化。`1 J=1 N·m`，但力矩也使用 `N·m`，两者不可混同。专属 SVG 的 `F=0–50 N`（步长 5）、目标位移 `0–10 m`（步长 1），默认 `20 N、5 m` 得 `100 J`；进度表示位移百分比，不表示时间或动力学，零目标位移时起终点重合，图示按总位移归一化而非统一比例尺。练习答案为 `48、0、500`。不扩展非同向力、变力、功率或净功。方法参考 [OpenStax College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)。记录保持 `reviewStatus: draft`、`lastReviewed: null`，课程年级教材及学科审核未完成；本批类型检查、301 项单测及开发/根路径预览/正式站各 64 项 Chromium 测试通过，Production 部署 ID `ca93f084-de50-4cda-8d22-44c07ef2b2e9`。


## 历史批次：恒力与直线位移同向时的区间平均机械功率

`junior-mechanical-power` 研究单个恒力在一段直线位移中的区间平均机械功率：`W=Fs`，`P_avg=W/Δt=Fs/Δt`。非零 `F`、`s` 平行且同向，`Δt>0`；`F=0` 或 `s=0` 时功及功率为 0，方向未定义。所选力的平均功率不自动等于净功率或动能变化率。参数为 `F=0–50 N`、`s=0–10 m`、`Δt=1–10 s`，默认 `20 N、5 m、10 s` 得 `100 J、10 W`；进度表示讲解步骤，不是物理时间。练习答案为 `6、40、250 W`。来源为 [OpenStax College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)、[§7.7](https://openstax.org/books/college-physics-2e/pages/7-7-power) 与 [University Physics Volume 1 §7.4](https://openstax.org/books/university-physics-volume-1/pages/7-4-power)，仅作关系参考；课程教材与学科未审核。历史批次本地类型检查、314 项单测、根路径构建及开发版/生产预览各 67 项浏览器测试通过；正式部署和线上验收尚未完成。

## 上一批：物体的浮沉条件

`junior-object-buoyancy-condition` 对完全浸没且静止释放的均匀、不可渗液实体，采用 `V排=V`、`F浮=ρ液gV`、`G=ρ物gV`；取竖直向上为正，`F合=F浮−G=(ρ液−ρ物)gV`。因 `g>0、V>0`，密度关系决定释放瞬间合力及初始加速度方向：液体密度较大为上浮初始趋势、相等为净力和初始加速度为零的中性情形、液体密度较小为下沉初始趋势。不会推演后续运动、阻力或最终平衡。默认 `1000/800 kg/m³、2 L` 得 `19.60 N、15.68 N、+3.92 N`；练习分别判断上浮趋势、中性、下沉趋势。方法参考 [OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [OpenStax University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)，不作中国教材年级映射或学科审核。条目保持 `draft`、`lastReviewed=null`。


## 上一批：物体漂浮与悬浮的平衡条件

`junior-floating-equilibrium` 补充上一批完全浸没物体的浮沉初始判据未覆盖的静态漂浮与中性悬浮。由 `F浮=ρ液gV排`、`G=ρ物gV物` 和静态平衡 `F浮=G` 得 `V排/V物=ρ物/ρ液`。默认液体/物体平均密度 `1000/600 kg/m³`、总体积 `2.0 L`：浸没比例 `0.60`，排开液体 `1.20 L`，浮力和物重均为 `11.76 N`。若物体平均密度等于液体密度，动画显示完全浸没的中性浮力；若更大，只比较完全浸没时浮力小于物重，不模拟运动或底部支撑。参考 [OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [OpenStax University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)。不据此推断中国教材年级映射或平衡稳定性；记录为 `draft`、`lastReviewed=null`。


## 上一批：连通器中的液面平衡

`junior-communicating-vessels` 限定底部连通的容器装有同种静止均匀液体，且各自由面承受相同外压。对同一水平面，`pA=pB`；分别写作 `pA=p₀+ρghA`、`pB=p₀+ρghB`，在 `p₀、ρ、g` 相同时得到 `hA=hB`。`Δp=ρgh` 是相对自由面的表压增量，总压强为 `p=p₀+ρgh`。默认 `ρ=1000 kg/m³、h=2 m、g=9.8 m/s²` 得 `19,600 Pa`；参数范围 `ρ=500–1500 kg/m³、h=0.5–4 m`；三题答案 `1.5、23520、不能`。不模拟流动、毛细效应、不同液体或不同外压；记录为 `draft`、`lastReviewed=null`。

## 上一批：直流电路中的电功率与电能

`junior-electric-power-energy` 研究理想直流电源连接一个处于稳态、阻值视为恒定的欧姆电阻。由 `I=U/R` 求同一电阻中的电流，再用 `P=UI` 求负载吸收功率；把欧姆定律代入后得到的 `P=I²R=U²/R` 只适用于此欧姆电阻，不能推广到任意电器。功率在时间段内保持恒定时，电能 `E=PΔt`；时间以分钟输入时先换算成秒。单位关系为 `1 W=1 J/s`、`1 Wh=3600 J`、`1 kWh=3.6×10⁶ J`。默认 `U=6 V、R=20 Ω、Δt=60 s` 得 `I=0.30 A、P=1.80 W、E=108 J=0.0300 Wh=0.0000300 kWh`；10 min 时电能为 `1080 J=0.300 Wh`。参数 `U=1–12 V、R=10–60 Ω`（步长 5 Ω）、`Δt=1–10 min` 只是动画示例范围。模型忽略导线/电源内阻、开关瞬态和温升；电阻内能发热的解释不推广到电动机、电池或发光器件，变功率过程需积分且不在本主题中。三题答案：`0.40 A；4.80 W；576 J；0.160 Wh`、`7200 J；2.00 Wh；0.00200 kWh`、`0.30 A；1.80 W；1080 J；0.300 Wh；不能`。参考 [OpenStax College Physics 2e §20.2](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)、[§20.3](https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity)、[§20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) 与 [University Physics Volume 2 §9.5](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power)。记录为 `draft`、`lastReviewed=null`；课程映射和学科审核未完成。

## 上一批：光的折射（历史快照）

`junior-refraction` 为初中物理草稿，记录为 `draft`、`lastReviewed=null`。模型限定单平面二维介质界面，折射率 `n1、n2=1–1.7`（步长 `0.001`），入射角交互范围 `0–89°`；角度从法线量起，满足 `n1 sinθ1=n2 sinθ2`。默认 `n1=1、n2=1.333、θ1=45°`，折射角约 `32.04°`。非零入射时高折射率介质靠近法线、低折射率介质远离；从高折射率侧 `n1` 射向低折射率侧 `n2` 时，`sinθc=n2/n1`，临界角 `θc=arcsin(n2/n1)`；此时折射角 `θ2=90°`（并非临界角为 90°）。玻璃 1.5 到空气 1.0 的临界角约 `41.81°`；严格超过临界角才全反射。本演示不画反射光，浮点判断采用小容差。仅覆盖折射方向和讲解步骤，不模拟透镜、色散或反射强度；练习答案为 `22.03、48.59、0`，前两题需按两位小数精确输入。此处保留折射批次验收时的历史范围，不代表当前主题清单或线上计数。

来源：[OpenStax College Physics 2e §25.3 The Law of Refraction](https://openstax.org/books/college-physics-2e/pages/25-3-the-law-of-refraction)、[OpenStax Physics §16.2 Refraction](https://openstax.org/books/physics/pages/16-2-refraction)、[OpenStax College Physics 2e §25.4 Total Internal Reflection](https://openstax.org/books/college-physics-2e/pages/25-4-total-internal-reflection)。折射批次完成时共 52 条结构化记录，其中 17 条初中物理；当时验证记录属于历史快照，当前平面镜批次的验收结果见本清单前文。

## 上一批：焦耳定律与电流的热效应

`junior-joule-heating` 仅研究理想稳态直流通过单个固定阻值欧姆电阻的情形。该电阻的耗散功率为 `P=UI=I²R`；当电流与电阻在持续时间 `Δt` 内恒定时，`Q=PΔt=I²RΔt`。一般时变情形应写为 `Q=∫I(t)²R(t)dt`，本主题不模拟时变电流或阻值。默认 `I=0.50 A、R=20 Ω、Δt=60 s` 得 `P=5.00 W、Q=300 J=0.0833 Wh`；滑块范围 `I=0–2 A、R=10–60 Ω、Δt=0–10 min` 仅为演示范围。Q 表示电阻中的热量/能量转化，不是电荷量；不预测温升、热容量、散热或环境温度，也不推广至交流、暂态或一般电器。

练习答案：`P=30 W、Q=3600 J`；`P=2 W、Q=600 J`；电流加倍时热量为 4 倍，即 `1200 J`。方法来源：[OpenStax College Physics 2e §20.4 Electric Power and Energy](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) 提供电阻功率关系及恒功率能量关系，本主题据此推得恒定区间的 `Q=I²RΔt`；[§20.3 Resistance and Resistivity](https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity) 提醒电阻会随温度变化，故模型明确把阻值视为不变；[第 20 章总结](https://openstax.org/books/college-physics-2e/pages/20-section-summary) 用于交叉核对。另以教育部 2022 课程标准作学段背景，不据此确定教材年级。记录保持 `draft`、`lastReviewed=null`。

本地验收：严格类型检查通过；Vitest 86 个文件、508 项通过；Chromium 开发版与根路径生产预览各 110 项通过；根路径构建入口 644.34 kB（gzip 193.90 kB），焦耳热动画块 5.75 kB（gzip 2.31 kB）。部署和线上验收结果在发布后补记；自动化不等同真实设备、教材映射或学科审核。

## 上一批：比热容与温度变化

`junior-specific-heat-temperature-change` 使用 `Q=mcΔT`，仅讨论单一均匀物质、固定物态、比热容 `c` 在所选温度范围内近似恒定、吸热升温 (`ΔT≥0`) 且传入能量无其他去向的简化情形。`Q` 是传入物体的能量，不是物体储存的“热量”。默认 `0.50 kg` 水从 20°C 升高到 70°C，取近似 `c=4184 J/(kg·°C)`，得到 `Q=0.50×4184×50=104,600 J=104.6 kJ`。另一材料示例使用铜约 `385 J/(kg·°C)`；两者均为近似值，状态和温度范围会影响物性数据。模型不涉及相变、潜热、蒸发、混合/量热器、环境散热、对外做功或温度不均匀。

三道练习复算：`0.20×4184×20=16,736 J`；`1.00×385×50=19,250 J`；`0.10×4184×80=33,472 J`。控件范围只是演示取值，公式不受滑块限制。动画进度切换讲解步骤，不表示真实加热时间；温度计与物体图形均为示意。来源：[USGS Specific Heat Capacity and Water](https://www.usgs.gov/water-science-school/science/specific-heat-capacity-and-water) 提供水和铜的近似值；[SUNY Physics §14.2](https://courses.lumenlearning.com/suny-physics/chapter/14-2-temperature-change-and-heat-capacity/) 核对简单温度变化关系及固定物态范围。教育部课程标准只作学段背景，不能确定教材年级。本记录保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript 检查通过；Vitest 88 个文件、525 项通过；Chromium 开发版与根路径生产预览各 113 项通过；根路径生产构建入口 JS 649.48 kB（gzip 195.64 kB），比热容动画懒加载块 5.80 kB（gzip 2.20 kB）。仍有 Three.js 大分块警告；自动化不等同真实设备、教材映射或学科审核。Cloudflare Pages `mathphysics-3d` Production 部署 ID `7d848235-3a8f-41c8-9fcf-1e33c2aa473e`（branch `main`，Source `6434614`）；正式域名与[部署别名](https://7d848235.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)各 3 项 Chromium E2E 通过且 HTTP 200，覆盖首页入口/59 与 24 计数、草稿、默认水和铜读数、参数联动、零温差、三题、320px 视口模拟及 Hash 深链刷新。实现提交 `64346145fe2752230b3891a96fa33c2bd8427756` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；记录依然为 `draft`。


## 历史批次：同种液体混合后的热平衡温度

`junior-thermal-equilibrium-mixing` 限定两份同种液态水在理想绝热系统中混合，采用相同且近似恒定的比热容。热水放热与冷水吸热大小相等：`m_hc(T_h−T_f)=m_cc(T_f−T_c)`；约去相同的 `c` 得 `T_f=(m_hT_h+m_cT_c)/(m_h+m_c)`，即质量加权的初温平均值。默认 `0.20 kg、80°C` 与 `0.40 kg、20°C` 得 `40°C`，热水放热和冷水吸热均为 `33,472 J`。热水与冷水质量控件分别为 `0.2–1.0 kg`，温度控件分别为 `50–90°C` 与 `10–40°C`；这些只是示例范围。忽略杯壁/量热器热容、环境散热、蒸发、相变和比热容随温度明显变化，不处理不同物质混合。主题关联比热容主题，配有专属懒加载 SVG 和三道练习；记录保持 `draft`、`lastReviewed=null`，不据来源宣称年级映射或学科审核完成。

方法来源：[OpenStax University Physics Volume 2 §1.4](https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry) 核对热隔离系统热量收支与共同平衡温度；[OpenStax Chemistry 2e §5.2](https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry) 交叉核对理想量热的能量守恒假设。公式由项目按同种水、相同比热容条件独立整理，未照录教材例题。

本地验收通过：严格 TypeScript 检查；Vitest 91 个文件、550 项；Chromium 开发版与根路径生产预览各 116 项；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 655.34 kB（gzip 197.24 kB），动画块 6.96 kB（gzip 2.48 kB）。Three.js 3D 分块 891.51 kB 的体积警告仍在。自动化不等同真实设备、教材映射或学科审核。


## 较早批次：冰在熔点熔化时的潜热

主题 `junior-latent-heat-of-fusion` 仅研究标准大气压下初始处于熔点 0°C 的纯冰熔化。采用 `Q=m_melt L_f`，冰的熔化潜热取约 `334,000 J/kg`；默认初始冰质量 0.50 kg，全部熔化需 167,000 J，熔化一半需 83,500 J。冰和水共存期间温度不变，刚好全熔时仍为 0°C。动画进度是熔化分数，不是时间；不模拟零下冰升温、全熔后继续升温、热量混合或损失、容器影响以及实际熔化速率。方法来源为 [OpenStax Physics §11.3](https://openstax.org/books/physics/pages/11-3-phase-change-and-latent-heat)、[University Physics Volume 2 §1.5](https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes) 与 [College Physics 2e §14.3](https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat)。来源用于核对一般物理关系，不表示中国教材映射或教师/学科审核；记录保持 `draft`、`lastReviewed=null`。

## 上一批：弹簧弹力与伸长量——胡克定律

`junior-hookes-law` 使用 `Fₛ=−kx`，约定向右为正，`x` 从未形变平衡位置计，伸长为正、压缩为负；`k>0`，单位为 N/m。只研究一维单根理想弹簧在小形变线性弹性范围内的静态恢复力。默认 `k=40 N/m、x=+0.050 m`，得 `Fₛ=−2.0 N`。动画有弹簧形变、恢复力方向及力—位移关系图；进度不代表时间。不模拟振荡、速度、阻尼、势能、串并联弹簧或非线性/永久形变。来源：[OpenStax College Physics 2e §5.3](https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain) 与 [OpenStax Physics §5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion)。年级、教材映射和学科审核待核，记录保持 `draft`、`lastReviewed=null`。


## 历史批次：弹簧的弹性势能与形变量

`junior-spring-elastic-potential-energy` 取弹簧未形变位置为弹性势能零点，位移 `x` 可正可负，弹簧常量 `k>0`。在单根理想弹簧的小形变线性弹性区，`Uₛ=½kx²`；弹簧从 `x_i` 到 `x_f` 的势能变化为 `ΔUₛ=½k(x_f²−x_i²)=−Wₛ`，其中 `Wₛ` 是弹簧力做功。只有在准静态、无耗散且动能变化可忽略的条件下，外力功才等于弹簧势能增加。默认 `k=40 N/m`，压缩 `x=−0.050 m` 与伸长 `x=+0.050 m` 都对应 `Uₛ=0.050 J`；未形变时为 0。专属懒加载 SVG 联动弹簧形变、势能抛物线及功和势能读数，播放进度只是讲解步骤、不表示时间；不模拟振荡、速度、阻尼、非线性弹簧或永久形变。含三道练习。方法来源：[OpenStax College Physics 2e §7.4](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy) 与 [OpenStax University Physics Volume 1 §8.1](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system)，用于核对一般物理关系，不代表中国教材年级映射或学科审核完成。主题保持 `draft`、`lastReviewed=null`。

本地验收：严格类型检查通过；Vitest 99 个文件、623 项通过；根路径生产预览 Playwright 128 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 676.33 kB（gzip 203.59 kB），弹簧动画懒加载块 6.72 kB（gzip 2.47 kB）；Zod 依赖注释提示和超过 500 kB 的 Three.js 分块警告仍在。自动化不等同真实设备、触控、读屏、教材映射或学科审核。


## 历史批次：理想定滑轮改变施力方向

`junior-fixed-pulley` 仅表示固定轴的理想定滑轮：滑轮只改变拉力方向，不减小所需力。绳轻且不可伸长、滑轮无质量无摩擦、无打滑并以匀速/准静态提升时，绳张力相同，`F=T=G=mg`；绳长约束给出 `s_rope=h`，因此 `W_in=Fs=mgh=W_useful`，理想机械优势为 1、效率为 100%。默认 `m=5 kg、g=9.8 m/s²、h=0.50 m` 得 `49 N、0.50 m、24.5 J`。不模拟真实摩擦、转动惯量、起停或加速度；来源：[OpenStax Physics §9.3](https://openstax.org/books/physics/pages/9-3-simple-machines)、[Oregon State §5.4](https://lipa.physics.oregonstate.edu/sec_ideal-pulleys.html)、[UCSB Pulleys](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html)。仍为草稿，教材映射和学科审核待核。

本批本地验收：严格 TypeScript 检查通过；Vitest 110 个文件/694 项；根路径生产预览 Chromium E2E 144/144；根路径构建和线上核验结果见[路线图](ROADMAP.md)。


## 已发布批次覆盖记录：正三棱柱的体积、侧面积与表面积（2026-12-06）
新增 `senior-regular-triangular-prism` 与动画注册项 `regular-triangular-prism-3d`，范围限定为两个全等正三角形底面、侧棱垂直底面的正三棱柱，`s>0、h>0`；`B=√3s²/4`、`V=Bh`、`S侧=3sh`、`S全=2B+3sh`。动画统一前后底面与柱高向量；进度 `p` 表示沿柱高方向截取的高度比例，子棱柱体积为 `pV`，不是时间；`p=0` 时无子棱柱。主题固定为 `reviewStatus: 'draft'`、`lastReviewed: null`。

参考：[OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area)、[OpenStax Formula Review](https://openstax.org/books/contemporary-mathematics/pages/10-formula-review)、[教育部课程背景](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。不声称教材映射或人工学科审核；正式发布与线上验证结果见下方。

### 本批新增结构化主题索引

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-regular-triangular-prism` | 正三棱柱的体积、侧面积与表面积 | 高中数学 | `draft` |

独立核验：运行时 registry **130 个唯一主题 ID**；本文件结构化主题索引实际 **123/130**（按唯一 ID 计数，不按段落重复计数），仍缺此前球体积记录顶部列出的 7 个 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。

验证历史保留如下：全量 Vitest 初轮 **1408/1413**，另轮 **1410/1413**，随后 **1413/1413**；最终修正几何后 **244 文件、1416/1416**。严格 `typecheck` 与根路径 Production 构建通过；专项最初旧版 **2/2**，修正后独立端口现版 **4/4**。全量 Playwright 曾误连旧预览 **0/552**，因测试环境错误不能称为通过；其后一次重跑卡住并中止，未得到完整结果；随后在独立 **4187** 端口全量运行时发现 22 条旧首页高中数学数量断言仍为 45（当前真实为 46），主动中止，实报 **168 通过、4 中断、382 未运行、0 失败**，不计作全量通过；该轮后已仅精确修正这 22 条断言，完整回归在独立端口重跑 **554/554 通过、0 失败**。额外桌面 Chromium 320px 视口检查：页面无横向溢出，动画区域可聚焦并用方向键横向滚动；这不是触控或读屏验收。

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

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-regular-tetrahedron` | 正四面体的表面积、高与体积 | 高中数学 | `draft` |
延续上批唯一 ID 计数，结构化主题索引为 **124/131**，此前列明的 7 个历史主题 ID 仍缺；动画注册 ID 不计为主题 ID。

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

### 本批新增结构化主题索引
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-sphere-surface-area` | 球的表面积：平方关系 | 高中数学 | `draft` |
结构化索引 **125/132**（按唯一主题 ID 计），仍缺此前列明的 7 个历史 ID。

结构化索引由生成脚本核对为 **175/175**；每个运行时主题保持唯一一行。

## 单项式乘多项式（两项正系数）（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-monomial-multiply-polynomial` | 单项式乘多项式（两项正系数） | 初中数学 | `draft` |

仅讲 `kx(a+bx)=kax+kbx²`：`k,a,b` 为 1–6 正整数，默认 `3x(2+3x)=6x+9x²`，练习 `4x(2+3x)=8x+12x²`。动画依次展示逐项分配、`x·x=x²` 和汇总；等式对所有实数 `x`（包括 0）成立。范围限定正系数有限示例，不讲负系数、多个括号、公式法、分组、方程或一般多项式乘法解析器。来源为 [OpenStax Elementary Algebra 2e §6.3](https://openstax.org/books/elementary-algebra-2e/pages/6-3-multiply-polynomials) 的单项式乘多项式小节；教材映射待核对，主题保持 `draft`、`lastReviewed=null`。

发布验收：公开 `main` 源码提交 `baf9a5cd8ba265431905768d41aacf20c6d5cc17`；Cloudflare Pages Production/main 部署 `2ee2bbb5-192d-4a97-81e3-61a9b509bea4`。正式主题页与[部署别名](https://2ee2bbb5.mathphysics-3d.pages.dev/#/topic/junior-monomial-multiply-polynomial)专项 Chromium 各 4/4 通过；全量 Vitest 2193/2193，双域全站资源 540/540 按 HTTP 状态、字节数和 SHA-256 匹配本地。

## 两个二项式相乘（正系数）（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-binomial-multiply-binomial` | 两个二项式相乘（正系数） | 初中数学 | `draft` |

范围限定 `(ax+b)(cx+d)` 且 `a,b,c,d` 为 1–6 正整数；默认 `(2x+3)(x+4)=2x²+8x+3x+12=2x²+11x+12`，练习为 `(3x+2)(2x+1)=6x²+7x+2`。动画呈现四次分配，再把 `adx` 与 `bcx` 合并为 `(ad+bc)x`。来源为 [OpenStax Elementary Algebra 2e §6.3](https://openstax.org/books/elementary-algebra-2e/pages/6-3-multiply-polynomials) 的 “Multiply a Binomial by a Binomial” 小节；不据此推定中国教材年级或单元，主题保持 `draft`、`lastReviewed=null`。


发布验收：公开 `main` 源码提交 `86e7e7d6974d2fc3ace5d7c9034a2939144b3ddf`；Cloudflare Pages Production/main 部署 `001fd7f1-2420-4671-b922-a3e097193b49`。全量 Vitest 2200/2200、全站 Chromium 838/838、正式域与部署别名专题各 4/4 均通过；双域 271 个 dist 文件的 542/542 次请求与本地文件大小及 SHA-256 一致。构建共 5,211,870 B；已记录根路径 ZIP SHA-256 `bb7cadd1213d09a39fd1435e24432e70e213fc726a9208106432d67672a70078`。


## 平方差公式（共轭二项式）（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-difference-of-squares` | 平方差公式（共轭二项式） | 初中数学 | `draft` |

限定单变量形式 `(x+a)(x−a)=x²−a²`，其中 `a` 为 1–6 正整数示例参数；默认 `(x+4)(x−4)=x²−4x+4x−16=x²−16`，练习 `(x+5)(x−5)=x²−25`。动画依次呈现四次分配，再展示 `−ax+ax=0`。恒等式对所有实数 `x` 成立。公式参考 [OpenStax Elementary Algebra 2e §6.4](https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products) 的共轭二项式模式，并用 [OpenStax College Algebra 2e §1.4](https://openstax.org/books/college-algebra-2e/pages/1-4-polynomials) 交叉核对中间项相消；不据此推定中国教材年级或单元。主题保持 `draft`、`lastReviewed=null`。

发布验收：公开 `main` 源码提交 `a27305a0ad50007111b52364211787b22ac0d309`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `5b0f0ffd-c0d6-4e12-8606-90839f57f886`，来源 `a27305a`。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares) 与[部署别名](https://5b0f0ffd.mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares)专题 Chromium 各 4/4 通过。严格 TypeScript、主题索引 192 项、全量 Vitest 2206/2206、全站根路径 Production 预览 Chromium 842/842 通过；两域全部 272 个 dist 文件共 544/544 次请求均为 HTTP 200，字节数和 SHA-256 全部匹配本地。根路径构建 272 个文件、5,220,312 B；ZIP SHA-256 为 `3f53bb42f635756dc60d2ba03dbaa1532123bbc6ac611039b1ac328d69de8923`。

## 完全平方公式（平方二项式）（2026-12-20）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `junior-binomial-square` | 完全平方公式（平方二项式） | 初中数学 | `draft` |

恒等式为 `(x+a)²=x²+2ax+a²` 与 `(x−a)²=x²−2ax+a²`，对所有实数 `x,a` 成立；`a=1–6` 只是控件的示例范围。默认展开 `(x+4)²=x²+8x+16`，减号练习 `(x−5)²=x²−10x+25`。专属五阶段动画展示相同符号的交叉项相加为 `±2ax`，不与平方差公式的相反项消去混淆。公式来源为 [OpenStax Elementary Algebra 2e §6.4](https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products)，不据此推断中国教材年级或单元；主题保持 `draft`、`lastReviewed=null`。

发布验收：公开 `main` 源码提交 `b75fc4ca7e9d867c10e7617fc50d0df8afe83100`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `f2a9c65d-aa78-4e7c-bd8a-fed511314221`。正式域与[部署别名](https://f2a9c65d.mathphysics-3d.pages.dev/#/topic/junior-binomial-square)专题 Chromium 各 4/4 通过；全量 Vitest 2,214/2,214，严格 TypeScript、193 条主题索引及根路径构建通过；双域 273 个 dist 文件共 546/546 次请求的 HTTP 状态、字节数和 SHA-256 全部匹配本地。
## 高中物理：单个点电荷产生的两点间电势差（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-point-charge-potential-difference` | 单个点电荷产生的两点间电势差 | 高中物理 | `draft` |

仅讨论真空中一个固定点源电荷 Q，以及距源均严格大于零的观察点 A、B；以无穷远为共同零电势参考，分别计算 `V_A=kₑQ/r_A`、`V_B=kₑQ/r_B`，并明确按 A→B 次序定义 `ΔV_AB=V_B−V_A=kₑQ(1/r_B−1/r_A)`。默认 `Q=+2 μC、r_A=20 cm、r_B=40 cm`，得 `V_A≈+89875.52 V、V_B≈+44937.76 V、ΔV_AB≈−44937.76 V`；控件范围 `Q=−5…+5 μC`、`r_A/r_B=10…60 cm`，步长分别为 1 μC、10 cm。`Q=0` 或 `r_A=r_B` 时电势差为零；正负号只表示电势差代数符号，不表示空间方向。A、B 以距离而非位置向量指定，径向示意不表示运动或实际比例。不含试探电荷、电势能、电场矢量、多源、介质或粒子运动。公式与无穷远参考参照 [OpenStax《University Physics Volume 2》§7.3](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential) 和 [《College Physics 2e》§19.3](https://openstax.org/books/college-physics-2e/pages/19-3-electric-potential-due-to-a-point-charge)。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

发布验收：源码提交 `fe4b91837ebbe384bc788ad84f2c37cd1f287507`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `3f4c8c52-a0e5-4a28-a942-2b09d9026c7d`。正式域与[部署别名](https://3f4c8c52.mathphysics-3d.pages.dev/#/topic/senior-point-charge-potential-difference)专题 Chromium 各 **4/4**；全量 Vitest **2,477/2,477**、根路径 Production 预览全站 Chromium **909/909**。两域全部 293 个构建文件共 **586/586** 次 HTTP 200，响应大小和 SHA-256 与本地一致。ZIP `/workspace/mathphysics-3d-senior-point-charge-potential-difference-root-2026-12-31.zip` 含 293 个文件、2,222,270 B，SHA-256 `c698cbc2b05c366efc381ae44519f8d708c946a3d864481ee375c09d05cae5ee`。
## 小学数学：同分母分数加法：合并相同大小的份数（2026-12-31）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-addition-same-denominator` | 同分母分数加法：合并相同大小的份数 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理两个非负同分母分数 `a/n+b/n=(a+b)/n`：`n=2..12`、`a,b=0..12`，且仅当 `a+b≤n` 合法，结果不大于一个整体。默认 `3/8+2/8=5/8`；`a+b=n` 时保留 `n/n`，不约分、不改写为整数。练习统一按不约分的 `a/n` 格式作答；不含异分母、约分或大于一整体。理论概念参考 [OpenStax Prealgebra 2e §4.4](https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators)，仅作概念参考，不声明中国教材年级映射。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题集成、覆盖登记与主题索引定向 Vitest **5 文件、78/78**；专题根路径 Production preview Chromium **4/4**。严格 TypeScript、**222** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；`dist` 共 **304** 个文件。全量 Vitest 首轮 **434 文件、2,625/2,627**，两个通用 UI 超时用例在单 worker 隔离复测 **23/23**，累计所有 2,627 项均至少通过一次。全站根路径 Production preview Playwright **934/941**；本专题 4/4 全过，7 项范围外失败经单 worker 隔离复现 **7/7**：课程目录首页 320px 溢出、窄屏目录溢出、暗/亮主题窄屏溢出（4 项），混联电路公式 320px 溢出（1 项），阶段七首页 320px 与 768px 溢出（2 项）。全站 E2E 不记为通过。保留既有 Zod 注释位置提示与约 **891.51 kB** Cuboid 分块警告；教材年级映射、人工学科审核、真机触控与读屏检查待完成。


线上发布与归档：源码提交 `3d4720c225aa29581d68696295e4c92654f03878` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages `mathphysics-3d` 部署 `27548f1e-a84e-43bf-993b-60da9f096b1c` 为 Production/main、来源 `3d4720c`。正式主题页与[本次部署别名](https://27548f1e.mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-same-denominator) Chromium 各 **4/4**；正式域和部署别名的 304 个 `dist` 文件各自均为 HTTP 200，响应大小和 SHA-256 与本地完全一致，共 **608/608** 次一致。ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-addition-same-denominator.zip` 含 **304** 个文件、未压缩 **5,614,427 B**、压缩后 **2,267,366 B**，SHA-256 `cfa64d18986ecbd732201ddcdb5dacc299f3cba269cd228689f691c3e9a646ad`。全站根路径 Production preview Playwright 仍记录为 **934/941**，7 项范围外溢出失败隔离复现 **7/7**，不记为全站通过。


## 小学数学：20 以内数的组成：十和个位（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-number-composition` | 20 以内数的组成：十和个位 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理 `0≤n≤20` 整数的完整十与剩余个位：`t=floor(n/10)`、`u=n−10t`、`n=10t+u`，并支持互相转换；20 只表示为 2 个十和 0 个一。动画以整体数、十格条和个位块分步讲解；不含其他拆分方法、加减策略或应用题。主题仍为草稿，年级、教材映射与学科审核待核。

本地验收：模型 Vitest **37/37**、动画与集成定向测试 **51/51**、覆盖与搜索定向测试 **36/36**；完整 Vitest **436 文件、2,668/2,668**，严格 TypeScript、223 条主题索引检查、根路径 Production 构建通过，专题浏览器 **3/3**。全站根路径 Production preview E2E **938/944**，6 项未改动的其他范围失败（课程导航窄屏 4 项、混联电路公式 1 项、阶段七首页 1 项），全站不记为通过。

线上发布与归档：源码提交 `96f5b831153358fcd829d5c137a7427366a8755c` 已推送公开 `main`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `53de59ef-3685-4d22-8adb-9f717aef68b2`，来源 `96f5b83`。正式域与[部署别名](https://53de59ef.mathphysics-3d.pages.dev/#/topic/primary-number-composition)专题 Chromium 各 **3/3**；两域全部 **305** 个 `dist` 文件共 **610/610** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配。ZIP `/workspace/MathPhysics-3D/dist-primary-number-composition.zip` 含 **305** 个文件、未压缩 **5,622,845 B**、压缩后 **2,270,426 B**，SHA-256 `43de8681c45b4cd761ea520cf7e7971e0914122e3f2ebb33b5bd0d822ac543b4`；关键资源哈希见 `ROADMAP.md`。

## 小学数学：同分母分数减法：从相同大小的份数中取走（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-fraction-subtraction-same-denominator` | 同分母分数减法：从相同大小的份数中取走 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅处理同分母模型 `b/n−a/n=(b−a)/n`，其中 `n=2..12`、`0≤a≤b≤n`；参数语义固定为 `a/n` 是减去的份数、`b/n` 是起始份数，答案为 `(b−a)/n`。答案保留未约分的原始分母形式；不含异分母、负结果、约分或应用题。独立懒加载三步 SVG 按 n 等分、圈出取走份数、显示剩余份数与公式；提供 3 个例题和 3 道练习。数学关系参考 [OpenStax Prealgebra 2e §4.4](https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators)，该来源用于核对共同分母不变、分子相减的关系，不据此声明中国年级或教材映射。

本地验收：模型与动画定向 Vitest **29/29**；专题及主题/覆盖相关 **5 个文件、81/81**；完整 Vitest **438 个文件、2,699/2,699**。严格 TypeScript、**224** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **4/4**。全站根路径 Production preview Playwright **941/948**；7 项范围外失败为课程目录 320px 横向溢出 4 项、混联电路公式窄屏 1 项和阶段七首页 320px/768px 横向溢出 2 项，全站 E2E 不记为通过。

Production 与归档：源码提交 `c05d8353cc15c81323b9bd81fad37a36e93f907b` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7ece5517-8862-4cb7-8a74-1b96d4e1795a` 为 Production/main、来源元数据 `c05d835`；正式域与[部署别名专题页](https://7ece5517.mathphysics-3d.pages.dev/#/topic/primary-fraction-subtraction-same-denominator) Chromium 各 **4/4**。两域全部 **306** 个 `dist` 文件共 **612/612** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配。ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-subtraction-same-denominator.zip` 含 **306** 个文件、未压缩 **5,635,038 B**、压缩后 **2,273,528 B**，逐文件匹配 `dist`；SHA-256 `364f450dae6e55ca000b1cc7a3e4759bd36b0ace4dec8c5194fd1cd824adaf3d`。关键资源哈希见 `ROADMAP.md`。

## 小学数学：等值分数——同乘分子和分母（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-equivalent-fractions` | 等值分数：同乘分子和分母表示同一部分 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

在同一整体中，将每个原份再平均分为 `k` 份；原来选中的 `a` 份变为 `ak` 个小份，总份数从 `n` 变为 `nk`，故 `a/n=(ak)/(nk)`。有限交互范围为整数 `n=2–10`、`0≤a≤n`、`k=2–6`，默认 `1/2=2/4`；此范围仅为交互示例，不是性质完整定义域。不涉及约分、通分、分数运算、比较算法或应用题。概念参考 [OpenStax Prealgebra 2e §4.1](https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions)，不用于推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画和主题注册相关 Vitest **64/64**；完整 Vitest **440 个文件、2,721/2,721**。严格 TypeScript、**225** 条主题索引、`git diff --check` 与根路径 Production 构建通过；专题 Chromium **4/4**。全站 Production preview **946/952**；课程导航 4 项、混联电路公式 1 项、阶段七首页 320px 溢出 1 项失败；单 worker 隔离的 8 项中 2 项通过、这 6 项复现，因此全站 E2E 不记为通过，且失败不在本专题范围。

线上发布与归档：源码提交 `6ed649ab8ec75a9c24c5caf5f95b10dc47e98d0b` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `6f8d87ba-643b-4421-8fa0-1b59a1c9ddf3` 为 Production/main、来源元数据 `6ed649a`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-equivalent-fractions)与[部署别名专题页](https://6f8d87ba.mathphysics-3d.pages.dev/#/topic/primary-equivalent-fractions) Chromium 各 **4/4**。两域全部 **307** 个 `dist` 文件共 **614/614** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建。ZIP `/workspace/MathPhysics-3D/dist-primary-equivalent-fractions.zip` 含 **307** 个文件、未压缩 **5,646,623 B**、压缩后 **2,295,060 B**，逐文件匹配 `dist`；SHA-256 `2804fb378ce097d2168941aa08bd6694c6986d4c0392b2f84aa5ff184dcb9f14`。关键资源哈希见 `ROADMAP.md`。

## 小学数学：简单可能性——必然、可能与不可能（2026-12-31）


## 小学数学：箱线图：由五数概括画出箱与须（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-box-plot-fixed-integer-data` | 箱线图：由五数概括画出箱与须 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定记录 `[7,2,11,4,9,3,5]` 排序后为 `[2,3,4,5,7,9,11]`。按奇数记录排除总体中位数，再分别取上下两半中位数，得 `Q₁=3、Q₂=5、Q₃=9`，五数概括为 `(2,3,5,9,11)`；仅在数轴上表示最小值、箱体、中位线和最大值。范围不含异常值围栏、IQR 规则、组间比较、总体推断或开放输入。方法参考 [OpenStax §2.4](https://openstax.org/books/introductory-statistics-2e/pages/2-4-box-plots)、[NIST Box Plot](https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm) 与 [LibreTexts Five Number Summary and Box Plots](https://stats.libretexts.org/Courses/Rio_Hondo_College/Math_130%3A_Statistics/02%3A_Descriptive_Statistics/2.1.1%3A_Five_Number_Summary_and_Box_Plots_Part_1) 仅核对箱线图和四分位数方法，不推断中国教材年级映射；主题保持 `draft`、`lastReviewed=null`。

## 小学数学：中位数：排序后寻找中央值（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-median-fixed-integer-data` | 中位数：排序后寻找中央值 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

只使用两组固定虚构整数：7 条奇数记录升序后为 `5、5、7、8、9、12、14`，唯一中央值 `M=8`；6 条偶数记录升序后为 `2、4、6、7、10、12`，中央两值 6 与 7 的算术平均为 `M=(6+7)/2=6.5`。重复记录保留；偶数条时的算术平均只针对两个中央值。范围不扩展到众数、异常值、四分位数/箱线图、分组数据、总体推断或开放输入。方法参考 [OpenStax Introductory Statistics 2e §2.5](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data) 与 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability)，不据此推断中国课程年级映射；主题保持 `draft`、`lastReviewed=null`。

本地验收：中位数模型、动画、主题登记与覆盖定向 Vitest **76/76**；完整 Vitest **469 个测试文件、2,991/2,991**；严格 TypeScript、**240** 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**；全站根路径 Production-preview Playwright **999/1,007**，8 项范围外失败为课程导航 5 项（首页、目录键盘收起、窄屏目录面板、dark/light 窄屏各 1 项）、混联电路公式窄屏 1 项、阶段七首页 320px/768px 各 1 项；本专题 3 项均通过，全站 E2E 不记为通过。`dist` 共 **322** 个文件、**5,841,494 B**；专属动画块 `PrimaryMedianAnimation-C7ORU0im.js` **4,516 B**，SHA-256 `adad5696e9f7807eea7d709187f6cc865d8e56a74135adff0efff464476efee2`。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `52db3692d5fb814a4ce8fd61767a8988bfc59e79` 已推送并 fetch 核对至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `f5950ca9-6d40-4e23-8fa5-cc370c605bd1`，来源提交 `52db369`，别名 `https://f5950ca9.mathphysics-3d.pages.dev`。正式域与部署别名的中位数专题 Chromium 各 **3/3**，未见 console/pageerror。正式域与别名各 **322/322** 个 `dist` 文件均为 HTTP 200，响应长度和 SHA-256 与本地逐文件一致，共 **644/644**。归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-median-fixed-integer-data.zip` 含 **322** 个文件、未压缩 **5,841,494 B**、ZIP **2,337,954 B**，SHA-256 `5ba79cef3c83c141940708eb4db07d9ef35f36ef5a8bdbc054bc277a474317c8`。

## 小学数学：众数：用最高频数识别最常见数值
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-mode-fixed-integer-data` | 众数：用最高频数识别最常见数值 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅用三组固定虚构整数。`[4,6,3,6,5,6,3]` 排序后为 `[3,3,4,5,6,6,6]`，频数依次为 2、1、1、3，所以众数为 6；`[1,1,2,2,3,4]` 中 1 与 2 都以最高频数 2 出现，因此并列为众数；`[2,5,7,9]` 中四个不同值各出现一次，没有一个比其他值更常见，按本专题采用的约定为无众数。每条记录计一次、重复值保留；范围只包括固定整数的频数和众数，不含分组数据、开放输入、异常值或总体推断。参考 [OpenStax Introductory Statistics 2e §2.5](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data) 对“最高频值/并列最高频值”的定义，以及 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability) 的频数读取方法与无众数约定；不据此推断中国课程年级映射。主题保持 `draft`、`lastReviewed=null`。

本地验收：众数模型、动画、主题登记与覆盖定向 Vitest **90/90**；完整 Vitest **471 个测试文件、3,004/3,004**；严格 TypeScript、**241** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。众数专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,003/1,010**；7 项范围外失败：课程导航 5 项（首页 320px、目录键盘收起、320px 目录面板、dark/light 320px 各 1 项），混联电路公式窄屏 1 项，阶段七首页 320px 横溢 1 项；全站 E2E 不记为通过。`dist` 共 **323** 个文件、**5,853,590 B**；专属动画块 `PrimaryModeAnimation-DiRTg3My.js` **5,457 B**，SHA-256 `76dbd5dcc55103550b8e3a30c416c534c48ea9a4436e7773db66fa458a6120ae`；构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `a04d7710d0d4b6378970e422d9f8a0d044bd8f9d` 已推送并核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `7fb77e6b-1ab5-4b1b-8fa6-6ef397af936d`，来源提交 `a04d771`，别名 `https://7fb77e6b.mathphysics-3d.pages.dev`。正式域专题 Chromium **3/3**；部署别名首轮 **2/3**，唯一失败是等待“草稿”标记出现超时，针对该用例复测 **1/1** 通过；六次通过运行均无 console/pageerror。正式域与别名全部 **323** 个 `dist` 文件共 **646/646** 次 GET 最终均为 HTTP 200，响应长度与 SHA-256 逐项匹配本地构建；首轮有两项响应被截断，重新请求后长度和哈希均匹配。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-mode-fixed-integer-data.zip` 含 **323** 个文件、未压缩 **5,853,590 B**、压缩后 **2,341,881 B**，SHA-256 `ba13fd28c84209a9c877b0058585d73bee8137dfdda349b9c1932ba14b8dbb47`；文件集与 `dist` 一致且 **323/323** 项逐文件字节一致。关键资源哈希见 `ROADMAP.md`。

## 小学数学：固定整数记录的极差（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-range-fixed-integer-data` | 极差：最大值与最小值之差 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定非空整数记录仅用三组虚构数据：`[9,4,16,7,12]` 的极差是 `16−4=12`；`[4,4,5,15,16,16]` 端点相同，极差也是 12；`[6,11,8,9]` 的极差是 `11−6=5`。重复记录保留，计算只需确定最大值与最小值。相同极差不代表中间记录相同，极差不能描述中间数据的分散情况。范围不含其他离散程度指标、异常值识别、分组数据、总体推断或开放输入。定义与局限参考 [NIST/SEMATECH e-Handbook §1.3.5.6](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm)；不据此推断中国课程年级映射。主题保持 `draft`、`lastReviewed=null`。

本地验收：极差模型、动画、主题登记与覆盖定向 Vitest **92/92**；完整 Vitest **473 个测试文件、3,018/3,018**；严格 TypeScript、**242** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。极差专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,006/1,013**，7 项范围外失败为课程导航 4 项（320px 首页、窄屏课程目录面板、dark/light 主题各 1 项）、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。`dist` 共 **324** 个文件、**5,865,132 B**；专属动画块 `assets/PrimaryRangeAnimation-CsZ6x7vK.js` **5,554 B**，SHA-256 `ee959b12cdcb4b3f6379eed2b25a81e3a5091b000c045dd9ae51d1cc1d26156e`。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `90f961402b95278f8c814ddadd4e1c0d7dba0ffa` 已推送并 fetch 核对至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `02e4c6fe-4324-4442-a4bf-775168a5186d`，来源提交 `90f9614`，别名 [https://02e4c6fe.mathphysics-3d.pages.dev](https://02e4c6fe.mathphysics-3d.pages.dev)。正式域专题页 [https://mathphysics-3d.pages.dev/#/topic/primary-range-fixed-integer-data](https://mathphysics-3d.pages.dev/#/topic/primary-range-fixed-integer-data) 与[本次部署别名专题页](https://02e4c6fe.mathphysics-3d.pages.dev/#/topic/primary-range-fixed-integer-data) Chromium 各 **3/3**。两域全部 **324** 个 `dist` 文件各自均 HTTP 200、响应长度与 SHA-256 逐项匹配本地构建，共 **648/648**。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-range-fixed-integer-data.zip` 含且仅含 **324** 个构建文件、未压缩 **5,865,132 B**、ZIP **2,345,574 B**，SHA-256 `f2143f2c5b22d0e1907bc876d9d0cf65252c85b6f2a949968c034e803868b929`；文件清单和逐文件字节均与 `dist` 一致，关键资源哈希见 `ROADMAP.md`。

## 小学数学：茎叶图：按位分组并读取固定整数记录（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-stem-and-leaf-fixed-integer-data` | 茎叶图：按位分组并读取固定整数记录 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定记录 `[27,12,35,18,42,23,49,15,31,18,24,38,21,44,35,29,13,47,22,25]` 排序后按十位分为 `1 | 2 3 5 8 8`、`2 | 1 2 3 4 5 7 9`、`3 | 1 5 5 8`、`4 | 2 4 7 9`。每个叶表示一条记录，重复叶保留；键 `2 | 3 = 23`。仅做固定记录的整理、逐步排序和读取，不含开放输入、并列茎叶图、异常值规则或总体推断。方法参考 [OpenStax Introductory Statistics 2e §2.1](https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs)；不据此推断中国课程年级映射；主题保持 `draft`、`lastReviewed=null`。


本批验收：茎叶图相关定向 Vitest **75/75**、旧计数基线 `src/lib/topics.test.ts` **10/10**，全量 Vitest **467 个文件、2,980/2,980**；严格 TypeScript、**239** 项主题索引检查、`git diff --check`、`VITE_BASE_PATH=/` 根路径 Production 构建通过。茎叶图专题 Chromium **3/3**。全站根路径 Production-preview E2E **998/1,004**，6 项范围外失败：课程导航首页/目录面板/dark/light 主题 320px 无横溢共 4 项，混联电路公式页面宽 327px（1 项），阶段七首页 320px 页面宽 327px（1 项）；因此全站 E2E 不记为通过。构建保留既有 Zod 依赖注释提示及 Cuboid 分块 891.51 kB 警告。

**Production 与线上验收**：源码提交 `dbca431721bd5157da3ca17a2cd40588e022c9dc` 已推送并 fetch 核对至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `89a75263-8bec-4c5e-a045-221bb8933022`，来源 `dbca431`，本次上传 249 个文件、复用 72 个。正式域与[部署别名](https://89a75263.mathphysics-3d.pages.dev/#/topic/primary-stem-and-leaf-fixed-integer-data)的茎叶图线上 Chromium 各 **3/3**；两域全部 **321** 个 `dist` 文件共 **642/642** 次 GET 均 HTTP 200，响应长度和 SHA-256 与本地逐项匹配，且未见 console/pageerror。Wrangler 提示工作区含既存未跟踪文件；实际发布内容是从已推送源码重建的根路径 `dist`，双域全资源校验通过。ZIP `/workspace/mathphysics-fraction-next/dist-primary-stem-and-leaf-fixed-integer-data.zip` 含 **321** 个文件，未压缩 **5,830,416 B**、压缩后 **2,334,478 B**；ZIP SHA-256、关键资源哈希见 `ROADMAP.md`。

## 小学数学：固定整数记录的四分位距
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-interquartile-range-fixed-integer-data` | 四分位距：Q₃−Q₁ 表示中间一半数据的跨度 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

两组固定虚构整数分别有 7 条和 8 条记录。7 条记录排序后为 `[3,5,6,9,12,14,18]`，排除总体中位数 9 后，两半中位数为 `Q₁=5、Q₃=14`，`IQR=14−5=9`；8 条记录排序后均分为 `[2,4,6,7]` 与 `[9,10,12,14]`，两半中位数为 `Q₁=5、Q₃=11`，`IQR=11−5=6`。本专题采用与当前箱线图相同的“奇数条排除总体中位数、偶数条均分、各半取中位数”约定，并说明四分位数可能存在不同计算约定；范围只解释 Q₁ 到 Q₃ 之间中间 50% 数据的跨度，不含异常值围栏、其他离散程度指标、分组数据、总体推断或开放输入。参考 [NIST Dataplot 的 IQR 定义](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/iqrange.htm)、[OpenStax Introductory Statistics 2e §2.3](https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data) 与 [NIST Box Plot](https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm)；这些来源用于定义及解释，不用于宣称本专题分半算法为唯一约定，也不推断中国课程年级映射。主题保持 `draft`、`lastReviewed=null`。


本地验收：IQR 模型、动画、主题登记与覆盖定向 Vitest **88/88**；完整 Vitest **475 个测试文件、3,026/3,026** 通过。严格 TypeScript、**243** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E 共 **1,016** 项，**1,010** 项通过、**6** 项范围外失败：课程导航 320px 首页、目录面板、dark 与 light 场景各 1 项；混联电路公式 320px 页面横溢 1 项；阶段七首页 320px 横溢 1 项，因此全站 E2E 不记为通过。`dist` 共 **326** 个文件、**5,878,964 B**；动画块 `assets/PrimaryInterquartileRangeAnimation-y_QgIF_k.js` **5,898 B**，SHA-256 `7d87255c9047c1973390961deb2bb4c89ee8020c9dbc9004a217cbb28355e4c0`。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `fa57ffc4d642255335db4638e9ad841e959500a7` 已推送并 fetch 核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `9cdb34ae-763d-4416-87a1-55e594847ca4`，来源提交 `fa57ffc`，别名 [9cdb34ae.mathphysics-3d.pages.dev](https://9cdb34ae.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-interquartile-range-fixed-integer-data) 与[部署别名专题页](https://9cdb34ae.mathphysics-3d.pages.dev/#/topic/primary-interquartile-range-fixed-integer-data) Chromium 各 **3/3**。两域全部 **326** 个 `dist` 文件各 **326/326**、共 **652/652** 次 GET 均 HTTP 200，响应长度、SHA-256 与本地逐文件一致。实际 Production 发布的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-interquartile-range-fixed-integer-data.zip` 含且仅含 **326** 个 `dist` 文件、未压缩 **5,878,964 B**、压缩后 **2,349,935 B**，SHA-256 `9de6b727a1efc83595d369cf67cc660e239347126b4918b39908c58933742b51`；文件集与逐文件字节均和 `dist` 精确一致。Turnstile 继续留到内容批次全部完成后。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `2b484445595ebb1d3257f1bfbb266acd2e10f3a8a0766235acc72e83a125b0ba` |
| `assets/index-B4iYORfl.js` | 654,783 B | `d8909bda61cffdd5266fa4a01c52624f3687fa9628066ce48a845e04e105a97a` |
| `assets/index-Bn_rwxoJ.css` | 229,922 B | `9352c11707633506a8f1833a008d71689064295eebacfcdb261c6eec1d0e40f4` |
| `assets/PrimaryInterquartileRangeAnimation-y_QgIF_k.js` | 5,898 B | `7d87255c9047c1973390961deb2bb4c89ee8020c9dbc9004a217cbb28355e4c0` |


## 小学数学：固定整数记录的平均绝对偏差（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-mean-absolute-deviation-fixed-integer-data` | 平均绝对偏差：平均每条记录离算术平均数多远 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

只用两组固定虚构整数记录 `[2,4,4,6]` 与 `[1,3,5,7]`。两组算术平均数均为 `x̄=4`；绝对偏差分别为 `[2,0,0,2]`、`[3,1,1,3]`，所以关于算术平均数的平均绝对偏差 `MAD=(Σ|xᵢ−x̄|)/n` 分别为 1 与 2。MAD 保持原数据单位。本专题明确以算术平均数为中心，以免与以中位数为中心的中位绝对偏差混淆；不扩展到极差、四分位距、方差、标准差、分组数据、总体推断或开放输入。定义步骤参考 [Khan Academy 的 MAD review](https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/other-measures-of-spread/a/mean-absolute-deviation-mad-review) 与 [Statistics by Jim 的 MAD 说明](https://statisticsbyjim.com/basics/mean-absolute-deviation/)；不据此推断中国课程年级映射。主题保持 `draft`、`lastReviewed=null`。


**本批验收与发布归档（2027-01-01）**：模型、动画、主题登记和覆盖结构定向 Vitest **92/92**；完整 Vitest **477 个文件、3,036/3,036 项通过**。严格 TypeScript、244 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。MAD 本地 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,012/1,019**；7 项范围外失败仍是既有窄屏溢出：课程导航 320px 首页、目录面板、dark 与 light 场景各 1 项，混联电路公式 1 项，阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `2dd3dd1efc18903bae3914b9e46367999e538be7` 已推送至授权公开 `sincalaway/MathPhysics-3D` 的 `main`，fetch 与 GitHub API 均核对远端一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `c812ab63-a102-45e5-bd19-a6d8bad77f88`，来源提交 `2dd3dd1`，部署别名 [c812ab63.mathphysics-3d.pages.dev](https://c812ab63.mathphysics-3d.pages.dev)。正式域专题页与部署别名 Chromium 各 **3/3**；正式域与别名全部 **327** 个 `dist` 文件各 **327/327** 次 HTTP 200、共 **654/654**，响应体字节数及 SHA-256 逐文件匹配本地构建。Production 上传的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-mean-absolute-deviation-fixed-integer-data.zip` 仅含 **327** 个构建文件，未压缩 **5,891,196 B**、ZIP **2,353,939 B**，SHA-256 `438cd4c91e2ce72bd36161a0c535ab74c2545623e884bd653fc2fdccfc481c81`；文件集和逐文件内容均与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `e1822c4f7cb7b575180eab6198537f1401477ac41c7c079714526312c453bd75` |
| `assets/index-CSzY6hkk.js` | 656,418 B | `9e145158a128e177dd2f53ab0e62716e019a31ca769335d0a1e5374813c0bf36` |
| `assets/index-7Ms0n9No.css` | 230,767 B | `27b7774f8dd1524e74cf509b3dac3e511a276bcdbd427ecf094e9250a547fcd5` |
| `assets/TopicPage-DGvz7Qh8.js` | 105,972 B | `8ba98621348cd777864368129aadb38205f2e46d0dcee1463ee2a3a668c9c327` |
| `assets/PrimaryMeanAbsoluteDeviationAnimation-Dnf_08_h.js` | 5,329 B | `9266e0041884e0e52009f7053b4cd070a93b05df7cc3fe5a90362395adb248bd` |

Turnstile 继续留到内容批次全部完成后。


## 小学数学：固定整数记录的方差与标准差（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-variance-standard-deviation-fixed-integer-data` | 固定整数记录的方差与标准差：平均平方偏差与开平方 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

仅用三组固定、虚构的四条整数记录 `[1,1,3,3]`、`[0,0,4,4]`、`[2,2,2,2]`，每组均值为 2。平方偏差分别全为 1、全为 4、全为 0，因此总体方差分别为 1、4、0，标准差分别为 1、2、0。把每组固定记录视为本例所描述的全部数据，使用 `σ²=Σ(xᵢ−μ)²/N`，不使用样本方差的 `n−1` 分母，也不作总体推断。方差单位是原记录单位的平方，标准差开平方后回到原记录单位。范围不扩展到随机变量分布、样本估计或其他离散程度指标。公式分母与标准差定义参考 [OpenStax Introductory Statistics 2e §2.7](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data)；方差和标准差的单位关系参考 [NIST/SEMATECH e-Handbook：Measures of Scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm)。不据此推断中国课程年级映射；主题保持 `draft`、`lastReviewed=null`。


**本批验收与发布归档（2027-01-01）**：模型、五阶段动画、主题登记与覆盖/基线定向 Vitest **92/92**；完整 Vitest **479 个文件、3,044/3,044 项通过**。TypeScript、245 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,015/1,022**，7 项范围外失败：课程导航 320px 首页、目录面板、dark/light 各 1 项，混联电路公式窄屏 1 项，阶段七首页 320px 1 项，简谐能量动画重播进度断言 1 项；末项单独复测 **1/1** 通过。全站 E2E 不记为通过。既有 Zod 注释提示与约 891.51 kB Cuboid 分块警告仍存在。

**公开仓库与 Production**：源码提交 `ea5763e7702fd989a35e6dffcba130a73eddd108` 已推送至授权公开 `sincalaway/MathPhysics-3D` 的 `main`，fetch 与 GitHub API 核对一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `55c8a60a-c317-4c03-8104-990c21cc23bf`，来源提交 `ea5763e`，别名 [55c8a60a.mathphysics-3d.pages.dev](https://55c8a60a.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与别名专题 Chromium 各 **3/3**。两域 **328** 个 `dist` 文件各 **328/328** HTTP 200，响应长度与 SHA-256 全匹配本地构建，共 **656/656** 次 GET；Production 上传的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-variance-standard-deviation-fixed-integer-data.zip` 仅含 **328** 个构建文件，未压缩 **5,905,477 B**、ZIP **2,357,535 B**，SHA-256 `0a9e56cf89660ab040b8808cdd2e86e3432831b41f5503970da4dba1abcf73f9`；逐文件校验与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `676d66098cd27e572308318c18c11bc1ed93df9c1e614b309c9322c555f3ec57` |
| `assets/index-BHEomNil.js` | 658,112 B | `372a85fb508c3cd70c2570b76596552662565357e7d04de312d0738ef42f9941` |
| `assets/index-DKyU0Buy.css` | 231,745 B | `37c1856eed36ff408d6def9af0ce5b60fa0111ef8f3d334cbc44310fca9d3f7f` |
| `assets/TopicPage-GEnuIDtl.js` | 106,188 B | `0f25b2bc20c886e39db13e1be40d0dea221b4cd34b2a0bb3177f32877bc493a6` |
| `assets/PrimaryVarianceStandardDeviationAnimation-DqFa1abd.js` | 6,409 B | `f84c0a13da32ffa69c54a646a530d9b4dd0dad5a537a19c0d6c6c73f0113c04c` |

## 高中数学：固定整数样本的样本方差与样本标准差（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-sample-variance-standard-deviation-fixed-integer-data` | 固定整数样本的样本方差与样本标准差 | 高中（模块与年级待教材映射） | `draft` |

只使用固定整数样本 `[2,4,6]`，`n=3`、样本均值 `x̄=4`、平方离差和为 8；样本方差 `s²=Σ(xᵢ−x̄)²/(n−1)=8/(3−1)=4 u²`，样本标准差 `s=√s²=2 u`。`n−1` 是样本方差估计所用分母，不把有限样本说成总体完整记录或精确总体方差；方差单位为 `u²`，标准差回到 `u`。排除总体方差重讲、随机变量分布方差、随机抽样/随机模拟、标准误、置信区间和推断检验。样本公式与样本标准差定义参考 [OpenStax Introductory Statistics 2e §2.7](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data)；教育部高中课程方案通知仅作课程框架背景，不据此断言具体教材、模块或年级映射。主题保持 `draft`、`lastReviewed=null`。

Turnstile 继续留到内容批次全部完成后。


## 高中数学：固定整数样本的样本方差与样本标准差——发布验收（2027-01-01）

**代码与本地验收**：源码提交 `d9214592f27f99e86021b57a0192f2fcb8f51adc` 已推送至授权公开 `sincalaway/MathPhysics-3D` 的 `main`，GitHub API 核对远端一致。完整 Vitest **482 个文件、3,051/3,051 项通过**；严格 TypeScript、**246 条主题索引**、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题 Chromium 本地 **3/3**。全站根路径 Production-preview E2E **993/1,025**；32 项失败包括课程导航 5 项、混联电路公式 1 项、阶段七首页窄屏 1 项，以及既有高中专题首页计数断言 25 项；全站 E2E 不记为通过。构建产物 `dist` 共 **329** 个文件、**5,916,368 B**；既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告仍在。

**Cloudflare Pages Production 与双域验收**：项目 `mathphysics-3d`，环境 **Production**、分支 `main`、来源提交 `d921459`，部署 ID `14b4d0f8-5194-4274-a9f3-0245cce9645c`，部署别名 [14b4d0f8.mathphysics-3d.pages.dev](https://14b4d0f8.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名专题 Chromium 各 **3/3**。两域的全部 **329** 个 `dist` 文件均逐项 HTTP 200，响应长度及 SHA-256 匹配本地文件，共 **658/658** 项；上传 255 个文件、复用 74 个缓存文件。

**Production ZIP**：`/workspace/mathphysics-fraction-next/dist-senior-sample-variance-standard-deviation-fixed-integer-data.zip` 含 **329** 个文件，未压缩 **5,916,368 B**、ZIP **2,361,228 B**，SHA-256 `ed3b7c141d07f4eafdabf664c2183298d368d0bbe9712fab13bdd414713a9d07`；ZIP 文件集与逐文件字节均和 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `b962e6eaa845ceb4bc0f5dff0aaed528ff14081296782f3da9c0e12b5193c690` |
| `assets/index-Bg17hjos.js` | 659,832 B | `374f4de24c72bd75904fc03c282ecb5c10d7b199e001c23d53385ec6dee4c8f0` |
| `assets/index-DKyU0Buy.css` | 231,745 B | `37c1856eed36ff408d6def9af0ce5b60fa0111ef8f3d334cbc44310fca9d3f7f` |
| `assets/TopicPage-DOQ9I6nq.js` | 106,420 B | `77b5bacb0217247fd07c50ec44722b4c0f91382be6214c104ec0ea0498b8db7d` |
| `assets/SeniorSampleVarianceStandardDeviationAnimation-BdxHT3YZ.js` | 4,714 B | `b287e058bccfa971b41827e6407fabe3d9b21b2831c3da2fc9733c032e843984` |

Turnstile 继续留到内容批次全部完成后。


## 高中数学：固定整数样本的样本均值标准误估计（2027-01-01）
| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-standard-error-fixed-integer-sample` | 固定整数样本的样本均值标准误估计 | 高中（模块与年级待教材映射） | `draft` |

固定样本 `[2,4,6]` 中，`n=3`、`x̄=4`，此前样本方差专题得到 `s=2 u`；标准误估计为 `SÊ(x̄)=s/√n=2/√3 u≈1.1547 u`。公式依赖独立同分布抽样模型；这组固定记录不能证明抽样模型成立，也不提供重复抽样波动证据。滑条 `n=2…12` 只在固定 `s=2 u` 下比较公式值，不生成新样本。样本均值的抽样标准差 `σ/√n` 参考 [OpenStax Introductory Statistics 2e §7.1](https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages)，未知 `σ` 时用 `s/√n` 作估计参考 [OpenStax §8.2](https://openstax.org/books/introductory-statistics-2e/pages/8-2-a-single-population-mean-using-the-student-t-distribution)；只引用公式，不扩展到 t 分布教学。排除抽样分布形状、中心极限定理、置信区间、检验、p 值及其他推断。教育部高中课程方案通知仅作课程框架背景，不据此断言具体教材、模块或年级映射。专题保持 `draft`、`lastReviewed=null`。


**本批验收与发布归档（2027-01-01）**：模型、主题登记与五阶段动画定向 Vitest **93/93**；完整 Vitest **485 个测试文件、3,059/3,059 项通过**。严格 TypeScript、247 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,022/1,028**；6 项范围外失败为课程导航 320px 首页、目录面板、dark/light 各 1 项，混联电路公式 320px 页面溢出 1 项，以及阶段七首页 320px 溢出 1 项；全站 E2E 不记为通过。`dist` 共 331 个文件、5,928,705 B。

**Production 双域验收**：源码提交 `da5010ea1adde85f76d74fc9e363de5715feceab` 已推送至授权公开 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对一致。Cloudflare Pages `mathphysics-3d` 部署 `ad8c1d3f-2c95-4eff-8b57-495de6ef0b45` 为 Production/main，来源 `da5010e`，别名 [ad8c1d3f.mathphysics-3d.pages.dev](https://ad8c1d3f.mathphysics-3d.pages.dev)。正式域专题 Chromium 与部署别名专题 Chromium 各 **3/3**；两域 331 个构建文件共 **662/662** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-senior-standard-error-fixed-integer-sample.zip` 含且仅含 331 个构建文件，未压缩 5,928,705 B、压缩 2,366,284 B，SHA-256 `a15d657c42b7603b3bb6555d001b148bac8af2be7f02be409b0ced159785ee2b`；文件集及逐文件内容与 `dist` 一致。Turnstile 继续留到内容批次完成后。


## 高中数学：定积分入门——用左右矩形和逼近 y=x 的面积（2027-01-02）

| ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `senior-riemann-sums-linear-area` | 定积分入门：用左右矩形和逼近 y=x 的面积 | 高中（模块与年级待教材映射） | `draft` |

只研究 `f(x)=x` 在 `[0,2]` 上的非负曲边面积。把区间等分为 `n` 段，`Δx=2/n`、`xᵢ=2i/n`；由等差数列求和得到左端点和 `Lₙ=2−2/n`，右端点和 `Rₙ=2+2/n`。因为本例函数单调递增且非负，`Lₙ≤A≤Rₙ`，并且 `Rₙ−Lₙ=4/n→0`，故 `A=∫₀²x dx=2`。有限 n 的矩形和只是近似。滑块只显示 `n=1…16` 的有限示例，不限制数学定义中的正整数 n。OpenStax §5.1 支持等宽分割与左/右端点矩形和；本专题的 y=x 通项是依定义针对本例推导，而非教材原例公式。OpenStax §5.2 支持定积分为黎曼和极限的定义。本批不扩展到一般函数的求积技巧、体积或其他积分应用；不声称中国教材的年级映射。专题保持 `draft`、`lastReviewed=null`。来源：[OpenStax Calculus Volume 1 §5.1 Approximating Areas](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas)、[§5.2 The Definite Integral](https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral)。


## 小学数学：固定整数数据的频数表——逐值计数与总数核验（2027-01-02）

| 归档 ID | 主题 | 学段 | 状态 |
| --- | --- | --- | --- |
| `primary-frequency-table-fixed-integer-data` | 固定整数数据的频数表：逐值计数与总数核验 | 小学数学主题参考；具体年级与教材版本待核 | `draft` |

固定 15 条虚构整数记录 `[2,1,3,2,4,1,5,3,2,4,1,2,5,3,4]`，升序列出不同数值 `1、2、3、4、5`，频数依次为 `3、4、3、3、2`；频数合计 `3+4+3+3+2=15`，与记录条数一致。记 `f(v)` 为数值 `v` 在记录中出现的次数，并核对 `Σᵥ f(v)=n`。动画四步为查看原始记录、列出升序不同值、逐值计数、核对合计。范围只处理固定整数频数表，不重做众数判断，不扩展到点图/直方图、相对频数、百分率、概率、其他统计量或开放输入。频数定义与合计关系参考 [OpenStax Introductory Statistics 2e §1.3](https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement)；整数值频数表的逐值计数方式参考 [NIST Integer Frequency Table](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/intfreq.htm)。NIST 页面面向卡方检验的低频合并建议不属于本专题范围。来源仅作数学定义与方法参考，不推断中国教材年级映射；主题保持 `draft`、`lastReviewed=null`。

## 初中数学：平行线被截线所截——同位角相等发布归档（2027-01-02）

专题 `junior-corresponding-angles-equal` 仅说明两平行线被一条截线所截时一对同位角相等，示例 θ=30°–150°；不包含逆命题或其他角关系。完整 Vitest **3,139/3,139**、主题 Chromium **3/3**、255 项主题索引、严格 TypeScript 与根路径构建通过。全站根路径 E2E **1,030/1,052**，其中旧入口/状态用例隔离后 **16/16** 通过，仍有 6 项既有范围外窄屏溢出（课程导航 4、混联电路公式 1、阶段七首页 1），因此不记为全站通过。

源码提交 `5f9383717dbbe7098a751df6914c8b89d51556e1` 已推送并核对授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `e57ded5d-9781-4e2e-a1d1-3ded2f1c55cb`，来源 `5f93837`，别名 [e57ded5d.mathphysics-3d.pages.dev](https://e57ded5d.mathphysics-3d.pages.dev)。正式域与部署别名交互检查通过；两域 **340** 个 `dist` 资源共 **680/680** 次 GET 均 HTTP 200，大小和 SHA-256 逐项匹配本地构建。归档 ZIP `/workspace/mathphysics-fraction-next/dist-junior-corresponding-angles-equal.zip` 含 **340** 个文件、未压缩 **6,023,430 B**、压缩 **2,395,971 B**，SHA-256 `075fa21fc01fa42f4821c72100f48b6e6ac31bc7290825f498605b5c96cb9bf4`，清单和逐文件内容均与 `dist` 完全一致。关键资源哈希详见 `ROADMAP.md`。Turnstile 仍留待所有内容批次之后。
