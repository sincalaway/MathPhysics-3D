## 小学数学：简单可能性——必然、可能与不可能（2026-12-31）

新增草稿专题 `primary-simple-likelihood`，固定等分四格红、蓝、黄、绿转盘，固定三类事件：转到红色=可能、转到紫色=不可能、转到任意颜色=必然。动画用四步说明逐格观察、对照事件、判断是否有机会发生和说出分类；明确“可能但非必然”。选项仅在这三种事件间切换，练习要求回答可能/不可能/必然；不做随机模拟、数值概率、分数百分数、开放编辑或其他课题。概念参考 [MathsLinks ACMSP047](https://mathslinks.net/browse/2_ACMSP047) 对 chance、certain、possible、impossible 的区分，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript、`npm run check:topic-index`、`git diff --check` 与根路径 Production 构建通过；主题索引 **219** 项。定向 Vitest **41/41**；完整 Vitest 首轮 **2,564/2,566**，两项超时分别在隔离运行中通过（`CourseNavigation` **5/5**、`MagneticWireForceAnimation` **9/9**），累计 **2,566** 项均至少通过一次。专题 Chromium **3/3**。全站根路径 Production 预览首轮 **906/931**；18 处旧 34 条小学主题基线断言修正后，受影响的 19 个规格 **48/48** 通过；完整复跑 **924/931**。余下 7 项既有溢出失败经三份规格单 worker 隔离复测仍失败（课程目录 320px 4 项、混联电路公式 1 项、阶段七首页 320px 与 768px 各 1 项）；因此全站 E2E 不能记为通过，且这些失败不在本专题改动范围。教材映射、教师/学科人工审核、真机触控与屏幕阅读器检查仍未完成。

Production 与双域验收：源码提交 `1e3dfca12951ce7186b2e2de20151faee156c6e2` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `62bf4f9e-ea8d-44bb-98f2-33d5433d42a0` 为 Production/main、来源 `1e3dfca`，别名为 [62bf4f9e.mathphysics-3d.pages.dev](https://62bf4f9e.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-simple-likelihood)与部署别名专题页 Chromium 各 **3/3**；两域全部 **301** 个 `dist` 文件共 **602/602** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建。

归档 ZIP `/workspace/MathPhysics-3D/dist-primary-simple-likelihood.zip` 含 **301** 个文件、未压缩 **5,579,595 B**、压缩后 **2,274,005 B**，SHA-256 `10a3df0537ac9d295eb98eab0020a51b1de4a563138b7f1314f17d63f0f13e66`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `693f24d04d8094e894c5bb8201c4649ce05837db89916b0acc212a9e0f4d11b6` |
| `assets/index-D6gd8IJW.js` | 622,226 B | `a8e19f87853650207a8b2285a064f8fefdf9aa988d7aeaee6afbc2d5dd85a2a8` |
| `assets/index-Bk7i3WEY.css` | 205,140 B | `9b62f15f90e3efcb8525d99b5801d957a65b42a38b370ecde640acb69174e3df` |
| `assets/TopicPage-D6-wzjzA.js` | 95,367 B | `78d62d4509d0276b7c2004ff82a0bae5b14f8977acdb9abe2549c0993ae25fa7` |
| `assets/SimpleLikelihoodAnimation-DVsx08Yz.js` | 4,132 B | `092c4fb9e65aece887f9bfaed4dbf826cbb75ab813153b2312d4965c683cd58c` |

## 小学数学：角的分类——锐角、直角、钝角与平角（2027-01-02）

新增草稿专题 `primary-angle-classification`，仅按度数分类 1°–180°整度凸角：`0°<θ<90°` 为锐角、`θ=90°` 为直角、`90°<θ<180°` 为钝角、`θ=180°` 为平角。0°是零角，不并入四类；大于180°的反角不在交互范围。独立懒加载 SVG 以 90°虚线作基准，交互改变终边并呈现角弧、类别和范围，讲解分四步；含四道分类练习。概念定义依据 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，该来源分别将锐角定义为小于90°、直角为90°、钝角为90°与180°之间、平角为180°。本专题不重复量角器测量/作图，也不扩展到角关系、三角函数或复合几何；不据此推断中国教材年级或版本。状态保持 `draft`、`lastReviewed=null`。

本地验收：角分类模型、动画组件、主题数据与覆盖登记定向 Vitest **4 个文件、88/88**；完整 Vitest **492 个测试文件、3,095/3,095**。严格 TypeScript、**251** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。根路径 Production-preview 专题 Chromium **3/3**；全站 Production-preview E2E **1,033/1,040**，7 项范围外失败为课程导航 320px 首页/目录面板/dark/light 横溢 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 横溢各 1 项，因此全站 E2E 不记为通过。首次开发服务器专项因共享 KaTeX 字体目录超出 Vite 文件允许范围而返回 403；切到根路径 Production 预览后专题 3/3 通过。既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告仍在。

**Production 与双域验收**：源码提交 `36b8f78a279afd81cca824ee121e3bb6794f9d54` 已推送并 fetch 核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `37a39428-8c16-463c-afec-e5c7eb36e0de` 为 **Production/main**、来源 `36b8f78`，别名为 [37a39428.mathphysics-3d.pages.dev](https://37a39428.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-angle-classification)与部署别名专题页 Chromium 各 **3/3**；两域全部 **336** 个构建文件各 **336/336**、合计 **672/672** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地 `dist`；Wrangler 上传 **262** 个文件、复用 **74** 个缓存文件。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-angle-classification.zip` 含且仅含 **336** 个 `dist` 文件，未压缩 **5,976,777 B**、压缩后 **2,381,597 B**，SHA-256 `e12ff93cc6eb5b5a27341dbe8853cbebf0c24e966d5f4766b9d7acd968c64fa7`；文件集与逐文件内容 **336/336** 一致。

| 关键 `dist` 资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `4fca42d376b4409b76017c11650dbbe79063b6ffe5da11c5ff761e75a0ff847e` |
| `assets/index-C4eiwjNE.js` | 667,418 B | `b477ab0799b48cbd53a41d4f82b840cba3b6591029d9f2e4cbdf8bb6e5167d4e` |
| `assets/index-n0CeszNB.css` | 237,177 B | `182dde22f7e9cd5aacf88be1e7daf941ae0c7e2087f0d317ee6f8e7896e848c3` |
| `assets/TopicPage-CDXN_6G6.js` | 107,527 B | `6eeced55f61f8f3a653e7b71d13812efed13d296604fe7bbab92fe56aa4ae4b5` |
| `assets/PrimaryAngleClassificationAnimation-JmpF702u.js` | 4,990 B | `ae501c4e966463d3a185e3fa8a730f9e6c877f90a5be7511bec28d17fed8baf2` |

## 小学数学：余角与补角：角度和决定关系（2027-01-02）

新增草稿专题 `primary-angle-complementary-supplementary`。对两个正角度数 `α、β`，`α+β=90°` 时互余、`α+β=180°` 时互补；已知角 `α` 后分别用 `90°−α` 或 `180°−α` 求另一角，并要求另一角为正。交互示例角 `θ` 限定为 1°–89°整度，同时演示两种关系；四个角分别画在不同顶点，明确关系只由度数和决定、不要求相邻。四步讲解和四道练习包含 `90°+90°=180°`。定义参考 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，不据此推断中国教材年级、版本或编排；不扩展到量角器、角分类、相邻角定理、垂直角、平行线或三角形角和。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：模型、动画、主题数据和覆盖登记定向 Vitest **7 文件、107/107**；完整 Vitest **494 文件、3,106/3,106**。严格 TypeScript、**252** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；构建仍显示既有 Zod 第三方注释提示及约 **891.51 kB** 的 Cuboid 分块警告。首次预览构建未设 `VITE_BASE_PATH=/`，造成根路径浏览器请求 404；按根路径重建后专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,037/1,043**，6 项范围外失败为课程导航 320px 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 1 项，因此全站 E2E 不记为通过。

**Production 与双域验收**：源码提交 `cb51da49847de87a146f258a30b711ac6535bb3a` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `12ae2ddd-7a96-42b2-a5d0-47f2385f01ca` 为 **Production/main**、来源 `cb51da4`，别名为 [12ae2ddd.mathphysics-3d.pages.dev](https://12ae2ddd.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-angle-complementary-supplementary)与[部署别名专题页](https://12ae2ddd.mathphysics-3d.pages.dev/#/topic/primary-angle-complementary-supplementary) Chromium 各 **3/3**；两域全部 **337** 个构建文件各 **337/337**、共 **674/674** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地 `dist`；Wrangler 上传 **262** 个文件、复用 **75** 个缓存文件。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-angle-complementary-supplementary.zip` 含且仅含 **337** 个 `dist` 文件，未压缩 **5,990,288 B**、压缩后 **2,385,540 B**，SHA-256 `177608773813dbb051cecc70697c0e2e0147b830db48187ae2250c0ac95d045a`；文件集与逐文件内容 **337/337** 一致。Turnstile 仍延后至所有内容批次完成后。

| 关键 `dist` 资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `f3e1995e556b1e37e3cf23f60d6a5f6ac0ff0f7f51cfcdcc2935993e6f8c68df` |
| `assets/index-B0jC2nRX.js` | 668,814 B | `fd7f305241068fdfd494a065baa05bc5ac23e184e6d6277d65e41ec90b61ad37` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-B6BvmP3C.js` | 107,764 B | `25d16316dc3ecd37ad677861dfdbdc51eb254ddedbb92b54a1f35ca58a456932` |
| `assets/PrimaryAngleComplementarySupplementaryAnimation-fPUhFEr7.js` | 6,032 B | `ae0f2041f009600a1b7f2985487c84cbe690f0f221b2b498b9258812ca0950b2` |

## 小学数学：点图：在数轴上读取数值频数（2027-01-01）

新增草稿专题 `primary-dot-plot-fixed-integer-data`，使用 12 条固定虚构整数记录 `[0,1,1,2,2,2,2,3,3,4,4,4]`，数轴 0–4；每条记录放一个点，同值点沿竖直方向逐个堆叠，最终频数为 `[1,2,4,2,3]`。动画只演示认识刻度、逐条放点、同值堆叠及读取频数四步；范围限数值读数与频数比较，不计算均值、中位数、极差、分布形状或概率，也不开放编辑或作总体推断。参考 [Common Core Grade 6 6.SP.B.4](https://www.thecorestandards.org/Math/Content/6/SP/B/4/) 和 [Illustrative Mathematics Puppy Weights](https://tasks.illustrativemathematics.org/content-standards/6/SP/B/4/tasks/1026) 仅用于点图和数值数据呈现的方法/课程背景，不据此推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、课程登记与覆盖定向 Vitest **68/68**；完整 Vitest **459 个文件、2,939/2,939**；严格 TypeScript、**235** 项主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题 Chromium **3/3**，涵盖入口、12 个记录点、五个频数、练习、播放/暂停/重置、320px 键盘横滚和深链刷新，浏览器错误断言通过。全站根路径 Production-preview E2E **986/992**；6 项范围外失败为课程导航 320px 首页、目录面板、dark 与 light 场景各 1 项，混联电路公式窄屏 1 项，阶段七首页 320px 溢出 1 项；全站 E2E 不记为通过。`dist` 共 **317** 个文件、**5,779,031 B**；构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `366dbe8555ca5946b952e363261fbf45736ff944` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `621beeea-e21a-401b-bd17-ba22e98de2f6` 为 **Production/main**、来源 `366dbe8`，别名为 [621beeea.mathphysics-3d.pages.dev](https://621beeea.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-dot-plot-fixed-integer-data)与部署别名专题页 Chromium 各 **3/3**，两边无 `console.error` 或 `pageerror`。正式域与别名全部 **317** 个构建文件共 **634/634** 次 GET 均返回 HTTP 200，响应大小及 SHA-256 逐项匹配本地 Production 构建。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-dot-plot-fixed-integer-data.zip` 含 **317** 个文件、未压缩 **5,779,031 B**、压缩后 **2,316,920 B**，SHA-256 `8e63363811205ecc908e940c2a4aa8863db4a3a50d31f4ce30a51a7294459707`；清单及逐文件字节与根路径 `dist` 一致。Production 上传的是 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `21b156be1cc7f5cdc8c655484e87a961567ff68378b7c124590753a3f6408ec2` |
| `assets/index-C95fa4UX.js` | 643,581 B | `ceebdafa6e4601d99b52f698d7b25f2c617d797dde84b856e771fe79cc5879f8` |
| `assets/index-BLV-7Fi4.css` | 221,585 B | `13702e03a31c71ea884f0fdd1844fb105943e3fb63d6e5ab526338d08befc08d` |
| `assets/TopicPage-Bq-Q_-8F.js` | 104,400 B | `a2c9713ee39fe3040abbebc9a7008ce7e19cbf429b68b529d1dc58eba38db421` |
| `assets/PrimaryDotPlotAnimation-BELZwCPa.js` | 3,513 B | `328007af67722b11659b4a1f44155c9df8e70be7c9a57f3054d9ae277a64301c` |

## 小学数学：箱线图：由五数概括画出箱与须（2027-01-01）

排重路线图与课程覆盖表后新增单范围草稿专题 `primary-box-plot-fixed-integer-data`。固定记录 `[7,2,11,4,9,3,5]` 排序后为 `[2,3,4,5,7,9,11]`；按奇数记录排除总体中位数后分别取上下两半中位数，得到 `Q₁=3、Q₂=5、Q₃=9`，五数概括 `(2,3,5,9,11)`。动画在数轴上画出最小值、箱体、中位线和最大值；仅展示固定数据，不做异常值围栏、IQR 规则、组间比较、总体推断或开放输入。OpenStax §2.4、NIST Box Plot 与 LibreTexts Five Number Summary and Box Plots 只作箱线图/四分位数方法参考，不据此推断中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

本地验收：箱线图模型/动画及主题和覆盖定向 Vitest **83/83**；完整 Vitest **465 个文件、2,969/2,969**；严格 TypeScript、**238** 项主题索引、`git diff --check` 和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题根路径 Production-preview Chromium **3/3**，包括 320px 页面无溢出、舞台键盘横滚、固定五数概括和练习。全站根路径 Production-preview E2E **994/1,001**；7 项范围外失败为课程导航 320px 场景 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。

**Production 与双域验收**：源码提交 `5a444c09594fd74c295e8a45b65e64cb0bd99418` 已推送并 fetch 核对授权公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `8522c512-f925-44a6-8705-2fe9168bdd5d` 为 **Production/main**，来源提交 `5a444c0`，别名为 [8522c512.mathphysics-3d.pages.dev](https://8522c512.mathphysics-3d.pages.dev)。正式域箱线图专题 Chromium **3/3**；部署别名 **2/3**，其中一次直接打开专题页在 5 秒断言时仍显示“正在加载知识详情…”，草稿标记尚未出现；该次无 `console.error` 或 `pageerror`，其余两项通过。两域全部 **320** 个 `dist` 文件各 **320/320** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地构建，共 **640/640** 精确匹配。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-box-plot-fixed-integer-data.zip` 含 **320** 个文件、未压缩 **5,818,922 B**、压缩后 **2,330,402 B**，SHA-256 `cbb57230f1296e062ed75be9177ec66043b369e33ecf190bd56080493d592d5d`；ZIP 文件集和逐文件内容均与 `dist` 一致。Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `725e1d32adfd95c6c3925268b184e81258a30253415ac85cbdc34b10269a6cc4` |
| `assets/index-78cvztZQ.js` | 648,368 B | `a4d27ac2b7392efd94ae3b8dad21a52845f9f1f805c3d3f774737e93ba37683f` |
| `assets/index-CUL7DGHq.css` | 224,815 B | `b6d1fc1130ab66519c139655c86332ee2bc0ed6055414a86e0c0977206379694` |
| `assets/TopicPage-DQRiqUt8.js` | 104,891 B | `52740a210b136cf2c5e4f4be795c943434bd5e230c5b1248ad70b791d6719b4b` |
| `assets/PrimaryBoxPlotAnimation-BNSeliHW.js` | 6,751 B | `043f51f41acb1c373cd2fc3485f55e63930e0cbd45e70f6d600f81dae3d1c557` |

## 小学数学：扇形统计图：固定分类数据的整体份额（2027-01-01）

排重路线图与课程覆盖表后新增草稿专题 `primary-pie-chart-fixed-categories`。使用 16 名虚构学生各选一种课余活动，四类互斥且穷尽：读书 8、足球 4、画画 2、音乐 2。类别份额 `pᵢ=fᵢ/N` 分别约成 `1/2、1/4、1/8、1/8`；由完整圆周角 360° 推得 `θᵢ=360°×pᵢ`，对应 `180°、90°、45°、45°`。四步懒加载 SVG 先呈现空整圆、核对总数、读份额，再逐个出现有类别标签的扇形；画画和音乐各 2 人但仍保留不同标签。只讲固定互斥完整分类的整体份额，不含百分率、随机概率、总体推断、趋势、因果解释或可编辑数据。OpenStax [Contemporary Mathematics §8.2](https://openstax.org/books/contemporary-mathematics/pages/8-2-visualizing-data) 参考分类份额、扇形与图例；[Introductory Statistics 2e §1.2](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling) 参考互斥完整分类前提。圆心角公式是由整圆角度推导的几何关系，不说成来源逐字公式，也不据此推断中国教材年级；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题注册与覆盖定向 Vitest **77/77**；完整 Vitest **461 个文件、2,947/2,947**；主题索引 **236** 项、严格 TypeScript、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题 Chromium **3/3**。全站根路径 Production-preview Playwright **988/995**；7 项范围外失败为课程导航 320px 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项，单 worker 隔离复测 **7/7 仍失败**，因此全站 E2E 不记为通过。`dist` 共 **318** 个文件、**5,791,987 B**；专属动画块 `PrimaryPieChartAnimation-Cd2liIB2.js` **5,001 B**，SHA-256 `a4f434afa061d68f11c2e0f76f758c28136d48098d25e2ed5ec67dd630738121`。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与双域归档**：源码提交 `11389bf80d72429512e10f6918645a8e2b7ca506` 已推送并 fetch 核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `3c00eb54-4777-411f-8180-54e2f1cc0aa4` 为 Production/main、来源 `11389bf`，别名为 [3c00eb54.mathphysics-3d.pages.dev](https://3c00eb54.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-pie-chart-fixed-categories)与部署别名专题页 Chromium 各 **3/3**；两域 **318** 个 `dist` 文件各 **318/318**、共 **636/636** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐字节匹配本地。关键资源：`index.html` **628 B**，SHA-256 `faf4129cab42b1917c7bad13affd7ba77fd98bee295447ddae994499708f104f`；`assets/index-DpJwrYk3.js` **645,275 B**，SHA-256 `528077753e9bc542dcf84b2c174784ca262d41c5f5258af3f101ee20bc423219`；`assets/index-CbLcghZG.css` **222,629 B**，SHA-256 `4782dbd8da3eb15bcd33a6aee32fb0885f8417049412e401e22e84ef223bb4b0`；`assets/TopicPage-CQAsGY4D.js` **104,564 B**，SHA-256 `3a8e97bc8302400e4c00540e62ef620210823a3366cc7045034a94ea2b398b18`；扇形动画块 `assets/PrimaryPieChartAnimation-Cd2liIB2.js` **5,001 B**，SHA-256 `a4f434afa061d68f11c2e0f76f758c28136d48098d25e2ed5ec67dd630738121`。Production ZIP `dist-primary-pie-chart-fixed-categories.zip` 为 **2,321,573 B**（dist **5,791,987 B**），SHA-256 `95663890a89f09ea2458b70172a335cae06c7773ebb375c0b8d13834752c1cb2`，文件集与内容 **318/318** 精确匹配。Turnstile 仍延后至内容批次完成后。

## 小学数学：直方图：按等宽区间读取整数数据频数（2027-01-01）

排重覆盖表中的宽泛“其他统计图”缺口后，新增单范围草稿专题 `primary-histogram-equal-width-fixed-integer-data`。固定 20 条虚构整数阅读时长记录分入 `[0,5)`、`[5,10)`、`[10,15)`、`[15,20)` 四个等宽 5 分钟区间，左闭右开；频数为 `4、5、6、5`，总数守恒为 20。边界值 5、10、15 各进入以下一区间，20 不属于定义域。动画只演示逐条分箱、相邻等宽柱的频数高度和读数；不含不等宽区间、频率密度、相对频率、概率推断、总体结论或开放编辑。OpenStax Introductory Statistics 2e §2.2 与 NIST/SEMATECH Histogram 仅用于核对相邻柱、等宽数值区间和逐箱计数方法，不据此推断中国教材映射。

本地验收：模型、动画、主题清单与覆盖定向 Vitest **82/82**；完整 Vitest **463 个文件、2,958/2,958**；严格 TypeScript、**237** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **992/998**；6 项范围外失败为课程导航 320px 首页、目录面板与 dark/light 主题 **4** 项，混联电路公式 320px 页面溢出 **1** 项，阶段七首页 320px 页面溢出 **1** 项；本专题测试通过，全站 E2E 不记为通过。

**Production 与双域归档**：源码提交 `078f8ae2afa06dd46d16711a8deb9fa58e3e7211` 已推送并 fetch 核对授权公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `cfec9735-eb7e-48e1-92f8-bbe2ea827f0d` 为 Production/main、来源 `078f8ae`，别名为 [cfec9735.mathphysics-3d.pages.dev](https://cfec9735.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-histogram-equal-width-fixed-integer-data)与部署别名专题页 Chromium 各 **3/3**；两域 **319** 个 `dist` 文件各 **319/319**、共 **638/638** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐字节匹配本地。关键资源：`index.html` **628 B**，SHA-256 `e61ba4c2474d28c72274ca4019a1eb2ff62ce9b10898b3810203c1c2e0fa0893`；`assets/PrimaryHistogramAnimation-BZGOY012.js` **4,910 B**，SHA-256 `2c25576cf96431ce4eae5a622c379d26d1ec2eef281efa04d359eff6d440aac7`。Production ZIP `/workspace/mathphysics-fraction-next/dist-primary-histogram-equal-width-fixed-integer-data.zip` 含 **319** 个文件、未压缩 **5,804,268 B**、压缩后 **2,344,304 B**，SHA-256 `21143a24228048ae540ffc6d6b0a5eab8f4f4d43428729b1bcf22113475ae404`，文件集及逐文件字节与 `dist` 精确匹配；Production 上传的是根路径 `dist`。Turnstile 仍延后至内容批次完成后。

## 小学数学：正真分数除以正整数——平均分成 n 份（2027-01-01）

新增草稿专题 `primary-proper-fraction-divided-by-integer`：仅把正真分数 `a/b` 平均分成正整数 `n` 份，`0<a<b`、`n>0`；每个 `1/b` 再等分为 n 个 `1/(bn)`，每份取得 a 个小份，所以 `a/b÷n=a/(bn)`。默认 `2/3÷4=2/12`；交互限 `2≤n≤6`、`2≤b≤8`、`1≤a<b`，结果保留未约分。排除分数除分数、整数除以分数、带分数、小数、负数和应用题解析。[Illustrative Mathematics Grade 5 Unit 3 Lesson 11](https://curriculum.illustrativemathematics.org/k5/teachers/grade-5/unit-3/lesson-11/lesson.html) 与 [Common Core 5.NF.B.7 官方标准](https://corestandards.org/wp-content/uploads/2023/09/ADA-Compliant-Math-Standards.pdf) 直接涉及单位分数除以整数；一般 `a>1` 形式是本专题由等分模型推导，并非标准原文的直接要求，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：Vitest 全量首轮 **2,896/2,898**，两项为旧小学数学主题与答案基线遗漏新专题；补齐后定向测试 **82/82**，全量复跑 **455 个文件、2,898/2,898** 通过。严格 TypeScript、**233** 项主题索引、`git diff --check`、根路径 Production 构建及专题 Chromium **4/4** 通过。全站根路径 Production-preview E2E **976/983**；7 项失败为课程导航 320px 首页/目录面板/dark/light 横溢 4 项、课程目录键盘收起当前章节 1 项、混联电路公式 320px 横溢 1 项、阶段七首页 320px 横溢 1 项；本次 768px 阶段七通过。上述失败位于本专题之外，全站 E2E 不记为通过。

**Production 与归档**：源码提交 `9a82765f472ab0cd9370f37924baad89e9e5dc8e` 已推送至授权公开 `sincalaway/MathPhysics-3D` 的 `main` 并 fetch/远端核对一致。Cloudflare Pages `mathphysics-3d` 部署 `02f052dd-4088-4fdb-b568-62c4cee1c057` 为 Production/main、来源 `9a82765`，别名为 [02f052dd.mathphysics-3d.pages.dev](https://02f052dd.mathphysics-3d.pages.dev)。正式域和部署别名专题 Chromium 各 **4/4**；两域全部 **315** 个 `dist` 文件共 **630/630** 次 GET 均 HTTP 200，响应大小及 SHA-256 逐项匹配本地构建。

ZIP `/workspace/mathphysics-fraction-next/dist-primary-proper-fraction-divided-by-integer.zip` 仅含 **315** 个构建文件、未压缩 **5,756,285 B**、压缩后 **2,309,302 B**；文件集和逐文件字节与 `dist` 一致，ZIP SHA-256 `71568d4becb41c0a8108e9c00e9fc8f1ba3a1878e547bb662a8a6fb1efdfca67`。ZIP 仅作归档，Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `388b7cd6102a68e7437f01977cf34efe0b2d8c020059b9303928d530defe4d93` |
| `assets/index-BMSxjwQF.js` | 641,115 B | `a8941fc5e1b82bdd247328b60cdb20d22633d3dfe430c3e6c6e6aaa4221e777b` |
| `assets/index-BkJQo2P7.css` | 219,911 B | `51e2d6636b2aadd009048b2a15a7ddc11d7633e0add000b0118bb6767f0e5cb0` |
| `assets/TopicPage-Cx3YKg8M.js` | 103,977 B | `9b3fd08ea366a30b43c8c4ca4f6be1d393be2e9671edfb5945b2d2ca51a9e783` |
| `assets/ProperFractionDividedByIntegerAnimation-CUycQRse.js` | 7,167 B | `f31c80a526413cc20ddcde97d1e83f1f15ed688e3cc8520c69a558e776047ca2` |

## 小学数学：整数乘正真分数——把同一分数重复 n 组（2027-01-01）

新增独立草稿专题 `primary-integer-times-proper-fraction`，仅讨论正整数 `n` 乘正真分数 `a/b`（`0<a<b`）。把 `a/b` 重复 n 组、每组含 a 个 `1/b`，得到 `n×(a/b)=(n×a)/b`；控件范围 `1≤n≤6`、`2≤b≤12`、`1≤a<b`。允许乘积大于 1，保留未约分假分数 `na/b`，并按 b 个 `1/b` 合成带分数或整数；默认 `4×2/5=8/5=1 3/5`。不扩展到分数乘分数、其他运算或应用题。概念与关系参考 [Illustrative Mathematics 4.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4)，重复等组及条形示意参考 [Task 857](https://tasks.illustrativemathematics.org/content-standards/4/NF/B/4/tasks/857)；均不用于推断中国教材年级、版本或单元。主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **453 个文件、2,871/2,871**；严格 TypeScript、**232** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本专题 Production-preview Chromium **4/4**。全站根路径 Production-preview Playwright **972/979**；7 项失败仍为范围外旧溢出问题：课程目录 320px 场景 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。

**Production 与归档**：源码提交 `ad99a1026d959f77ed9160b7108b2fca7ef38ccf` 已推送到授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并通过远端引用核对。Cloudflare Pages `mathphysics-3d` 部署 `fcabc4b5-66df-4efe-8dc8-51c32b828a66` 为 Production/main、来源 `ad99a10`，部署别名为 [fcabc4b5.mathphysics-3d.pages.dev](https://fcabc4b5.mathphysics-3d.pages.dev)；正式域专题页与部署别名专题页 Chromium 各 **4/4**。两域全部 **314** 个 `dist` 文件共 **628/628** 次 GET 均 HTTP 200，响应大小及 SHA-256 逐项匹配本地构建。

ZIP `/workspace/mathphysics-fraction-next/dist-primary-integer-times-proper-fraction.zip` 仅含 **314** 个构建文件、未压缩 **5,741,559 B**、压缩后 **2,304,805 B**；全部文件逐项与 `dist` 字节相同，ZIP SHA-256 `6e4e9b9be2e2e752334ef4e0a2dd1f54a8b7dbd2f0bfd4b22e47ff8f59f20c2a`。ZIP 仅作归档，实际 Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `19ea84317e2ea2a342123aa77b6c27e570c39f61a175b5f7f4f5d9cf725ada19` |
| `assets/index-C9hKic6Q.js` | 639,742 B | `69f0b5f5b47ff9e707c160198bccd4e182360206c8fd17df7029552c3efd4593` |
| `assets/index-SmcqmyeH.css` | 218,761 B | `6c9e54c117b9331e8e1f80ecb15d37fe233515b220be4b7b077cc821dcccdf8f` |
| `assets/TopicPage-dysnG1eu.js` | 103,703 B | `340d0118bdfd7496fcab7566e22eb1015ec2f85ddaa213412a46aecb7d4c4745` |
| `assets/IntegerTimesProperFractionAnimation-DzQKm6V-.js` | 5,874 B | `00092c7d970dabaed796da786aea1b063649ef8f93a9e5c1ffc281b8edacfdf2` |

## 小学数学：异分母分数大小比较：先通分再比较（2027-01-01）

新增草稿专题 `primary-fraction-comparison-different-denominators`，范围只含同一个整体的两个正真分数 `a/b`、`c/d`，交互分母 `2≤b,d≤10` 且 `b≠d`，`1≤a<b`、`1≤c<d`。先求 `L=lcm(b,d)`，分别通分为 `[a×(L/b)]/L` 与 `[c×(L/d)]/L`，再比较通分后的分子并给出 `<`、`=` 或 `>`；默认 `2/3>3/5`，通分为 `10/15>9/15`。只演示通分法，不含零分数、假分数、带分数、其他比较方法、排序或其他运算。California Department of Education [4.NF.2](https://www2.cde.ca.gov/cacs/id/web/377) 作为分数比较与公分母方法的概念参考；[OpenStax Prealgebra 2e §4.5](https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators) 仅核对通分步骤，不据此推断中国教材年级、版本或课次。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画无障碍、课程登记与覆盖定向 Vitest **78/78**（4 个文件）；当前工作树完整 Vitest **449 个测试文件、2,838/2,838** 通过。主题索引生成与检查均为 **230** 项，严格 TypeScript、`git diff --check` 与 `VITE_BASE_PATH=/ npm run build` 通过。根路径 Production 预览专题 Chromium **4/4** 通过；此前定位器失败的两项随后单独复测 **2/2**。上述 4/4 是新专题专项，不等同于全站 E2E。构建保留既有 Zod 第三方注释提示与约 **891.51 kB** Cuboid 分块警告。

上一批根路径 Production-preview 全站 Playwright 为 **965/972**，7 项失败且未复测：`course-navigation` 的 320px 首页、320px 目录面板场景、320px dark 与 light 菜单场景均报告页面横溢（4）；`formula-display` 的 320px 页面宽 327px（1）；`phase-seven` 首页 320px 宽 327px、768px 宽 786px（2）。

**Production 与归档**：源码提交 `adf6d0e7b437b0b3e30669513988d1ada34b6202` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `ebf6fb7c-f810-49f0-a209-bdeaedd6af20` 为 **Production/main**、来源 `adf6d0e`，部署别名为 [ebf6fb7c.mathphysics-3d.pages.dev](https://ebf6fb7c.mathphysics-3d.pages.dev)。正式域专题页与部署别名专题页的 Chromium 均 **7/7**；部署别名首次交互尝试未及时渲染标题，随后新浏览器会话完整渲染并通过 7/7。该会话无 `console.error` 或 `pageerror`；重载时一条 KaTeX 字体请求以 `net::ERR_ABORTED` 取消，没有 HTTP 错误。两域全部 **312** 个 `dist` 文件共 **624/624** 次 GET 均返回 HTTP 200，响应大小与 SHA-256 逐项匹配本地；`index.html` 经规范化跳转到 `/` 后仍返回相同 628 B 响应。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-comparison-different-denominators.zip` 仅含 **312** 个 `dist` 文件、未压缩 **5,715,090 B**、压缩后 **2,296,316 B**，逐文件与本地构建字节一致；SHA-256 `bcc42e7cf09f32e0d1eba3b10051d6101172fde226468b8843bf40f6bcf83acd`。ZIP 仅作归档，Production 上传内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `011063fed72b495a5836156c20f28cf1ebc5bdc97c17feb4de047f865d243fc1` |
| `assets/index-CaTAuMGd.js` | 637,035 B | `ff21ff7725bddaba79054212f88fe79620c47616f4b3cb65d094d6c101cdc146` |
| `assets/index-Dsrg92GW.css` | 216,277 B | `2bd2310d723373b7a7a1eba43d3e6ca517c3af10a23658ca3d1b6fc9dd8417b4` |
| `assets/TopicPage-CdIgVdbm.js` | 103,069 B | `9adc8f3f9bd0ebf4e8f981fc0a6c66ce3a839711ed4c0f1417a139877c843c09` |
| `assets/FractionComparisonDifferentDenominatorsAnimation-BseivgN2.js` | 6,410 B | `eab2c0683c5282c2211e7a115c9ac09b4a6320686f1d98885ff4f841c118a7ec` |

## 小学数学：双条形统计图：比较两组固定分类数据（2027-01-01）

新增草稿专题 `primary-double-bar-chart`，固定四类水果、甲乙两班各 20 人的假设数据：苹果 (9,4)、香蕉 (4,7)、橙子 (5,5)、梨 (2,4)。使用共享零基线与 0–10 人纵轴、每格 2 人，同类别两柱并排并以图例区分班级；关系 `hᵢⱼ=kfᵢⱼ`。动画四步说明分类、共用坐标、配对柱和比较，示范乙班香蕉 7 人、苹果甲班多 5 人、橙子两班同为 5 人。该组数字不是实际调查数据；不开放编辑、不做总体推断或额外统计分析。参考 [Open University OpenLearn](https://www.open.edu/openlearn/ocw/mod/oucontent/view.php?id=83404&section=3.1.3) 与 [K12 LibreTexts](https://k12.libretexts.org/Bookshelves/Mathematics/Statistics/02%3A_Visualizing_Data_-_Data_Representation/2.03%3A_Bar_Graphs/2.3.02%3A_Double_Bar_Graphs)，仅作图表方法来源，不推断中国教材年级、版本或单元。主题保持 `draft`、`lastReviewed=null`。

本地终检：最终根路径 `VITE_BASE_PATH=/ npm run build` 与 `git diff --check` 通过。`/`、`/assets/index-DWTj06L7.js`、`/assets/index-C16aG2Q8.css` 均 HTTP 200，大小与 SHA-256 逐字节匹配 `dist`：HTML 628 B / `5d4566f801457bd388c22d28361ca1c70a186d2015934bdacd27fc9daf213343`，JS 638,281 B / `79447d5655bae3a819b53184860241f95239893512584a433a436bb39e2b0f41`，CSS 217,666 B / `093d9c6dfb8c10aafcb000025971aff2a9f5da957aa0f24d23ef8bfb4a675bcf`；独立根页检查没有 console/page error。最终专题 Playwright **3/3**。先前预览 0/3 的根因是 `/MathPhysics-3D/` base 使根路径 JS/CSS 404；修正后中间一轮 1/3，另外两项暴露教材元数据未按登记值显示和键盘横移缺口，修复后的最终专项为 3/3。此前全量 Vitest **451 个文件、2,845/2,845** 是这些最终 UI 修复之前的结果，本批未重跑。

**Production 与双域验收**：源码提交 `a6facf2bad8da4a846db788841f157868a33214d` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `9d7f43f5-4e78-4774-8d70-b4c6388fb314`，来源提交 `a6facf2`，部署别名为 [9d7f43f5.mathphysics-3d.pages.dev](https://9d7f43f5.mathphysics-3d.pages.dev)。[正式域](https://mathphysics-3d.pages.dev/#/topic/primary-double-bar-chart)与[部署别名](https://9d7f43f5.mathphysics-3d.pages.dev/#/topic/primary-double-bar-chart)专题 Chromium 各 **3/3**；独立检查两域均无 `console.error`、`pageerror` 或 HTTP 错误。当前 `dist` 的 **313** 个文件在两域各 **313/313**、合计 **626/626** 次 GET 均 HTTP 200，响应内容逐字节及 SHA-256 匹配本地构建。

**归档**：ZIP `/workspace/mathphysics-fraction-next/dist-primary-double-bar-chart.zip` 仅含 **313** 个 `dist` 文件，未压缩 **5,728,229 B**、ZIP 文件 **2,319,379 B**；逐文件与 `dist` 字节一致，SHA-256 `9bd268ed539b78dead5ea85389556ce50ac3aff94fe385649747cfe2c725b06b`。ZIP 仅作归档；Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `5d4566f801457bd388c22d28361ca1c70a186d2015934bdacd27fc9daf213343` |
| `assets/index-DWTj06L7.js` | 638,281 B | `79447d5655bae3a819b53184860241f95239893512584a433a436bb39e2b0f41` |
| `assets/index-C16aG2Q8.css` | 217,666 B | `093d9c6dfb8c10aafcb000025971aff2a9f5da957aa0f24d23ef8bfb4a675bcf` |
| `assets/PrimaryDoubleBarChartAnimation-BQbN_OnJ.js` | 5,596 B | `21263ffca4aeae49035a4649bcdc066fb31b848abf63c73eb0f9dd76bf4236e9` |

## 小学数学：分数约分为最简分数（2027-01-01）

新增草稿专题 `primary-fraction-simplification`，仅处理整数正真分数 `0<a<b`。令 `g=gcd(a,b)`，分子与分母同时除以 g 得到等值分数；约分后验证 `gcd=1`。若 `g=1`，原分数保持不变并判为已最简。默认示例 `10/15=(10÷5)/(15÷5)=2/3`，再检验 `gcd(2,3)=1`；另演示 `12/18→2/3`、`2/3` 与 `19/20` 保持不变。动画演示控件限定分母 2–20、分子 1 到 `b−1`，不作为数学定义域；不覆盖零分子、假分数、带分数或其他分数运算。规则与示例参考 [OpenStax Prealgebra 2e §4.2](https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions)，只核对数学内容，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画组件、主题与覆盖登记定向 Vitest **59/59**；完整 Vitest **445 个测试文件、2,786/2,786**。严格 TypeScript、**228** 条主题索引和 `git diff --check` 通过；使用 `VITE_BASE_PATH=/ npm run build` 生成根路径 Production 构建，本地专题 Chromium **4/4**。全站根路径 Production 预览 Playwright **957/964**，7 项范围外失败为课程目录窄屏 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 溢出各 1 项；全站 E2E 不记为通过。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

Production 双域验收：源码提交 `de722ec94ac88ef8ff539673e9ee7ac3ad26633b` 已推送并核对公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 最终部署 `93dc85d2-c51c-4e14-877b-b70ae6b69847` 为 **Production/main**、来源 `de722ec`，部署别名为 [93dc85d2.mathphysics-3d.pages.dev](https://93dc85d2.mathphysics-3d.pages.dev)；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-simplification)与部署别名专题页 Chromium 各 **4/4**。首轮线上核验发现默认子路径资源 URL 与根目录部署不匹配，已通过 `VITE_BASE_PATH=/` 重建并重新发布；此处列出修正后的最终部署。两域全部 **310** 个 `dist` 文件共 **620/620** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地 Production 构建。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-simplification.zip` 含 **310** 个文件、未压缩 **5,687,593 B**、压缩后 **2,287,795 B**，逐文件匹配本地根路径 `dist`；SHA-256 `43f823b125b9ce5ef24c6bb59d70ada664846b09e04bd26e77d166cf2c454ebf`。实际 Production 上传的是根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `2e4dc5d9e569673fdd8a3de488ff53b5464fcad2852fb586723191a7561b4f64` |
| `assets/index-BvCk9-9B.js` | 634,047 B | `9c285888732f8087b098820296ef5cdd36314c70e3d096dcb570da885e5525ee` |
| `assets/index-uyGl485l.css` | 215,039 B | `90ab5df6a172c130c02f2ae8d0487f50a939e33fc153a7e2d250df5d5e2d041a` |
| `assets/TopicPage-CcpdVmm5.js` | 101,596 B | `165a092ac2ab82e71ba2860e2ec075d8d53bcafdbb98c65e4eb37273d62b0393` |
| `assets/FractionSimplificationAnimation-1P2VyElm.js` | 5,478 B | `55df492c78dc7174f36bfd690ccc96c236c5809ac07fe8b99de513e48682ad38` |

## 小学数学：分数乘法——矩形面积模型（2027-01-01）

新增草稿专题 `primary-fraction-multiplication-area`，仅处理两个正真分数 `(a/b)×(c/d)`，控件范围 `2≤b,d≤12`、`1≤a<b`、`1≤c<d`。将矩形高度分成 b 等份、宽度分成 d 等份，得到 `bd` 个等面积小格；两个分数区域交叉覆盖 `ac` 格，因此乘积为 `ac/(bd)`，再约分。默认 `2/3×3/5=6/15=2/5`。不覆盖零分数、假分数、带分数、分数乘整数、分数除法或加减法。矩形面积模型参考 [Illustrative Mathematics 5.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4) 与 [OpenStax Prealgebra 2e §4.2](https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions)；只核对数学方法，不推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题和覆盖定向 Vitest **84/84**；完整 Vitest 首轮未全绿：**445 个文件、2,809/2,811 项通过**，`App` 导航与 `CourseNavigation` 各有一次超时。随后单 worker 隔离复测：`App.test.tsx` **18/18**、`CourseNavigation.test.tsx` **5/5**，合计 **23/23**，0 失败、0 超时；按本批要求未再运行完整 Vitest。严格 TypeScript、**229** 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题 Chromium 本地 **4/4**；全站 E2E 未运行。首轮冷启动预览 **0/4** 源于挂载路径错配：预览服务指向 `/MathPhysics-3D/`，而用例导航根路径 `/`；改用根路径 Production 构建与预览后，脚本、样式和懒加载 chunk 均正常，控制台/网络错误为 0，专题 Chromium **4/4**。

**Production 与归档**：源码提交 `53780bd95d8e96feb8eadc5a9a77c41b7fb96549` 已推送并 fetch 核对公开 `sincalaway/MathPhysics-3D` 的 `main`；基线归档提交 `ff74021d9b5d39c95625b1b61adf2bc85b950c8f` 已在该远端历史中。Cloudflare Pages `mathphysics-3d` 部署 `a6cba3e3-98a6-4145-8cd8-a21757548047` 为 **Production/main**、来源 `53780bd`，别名为 [a6cba3e3.mathphysics-3d.pages.dev](https://a6cba3e3.mathphysics-3d.pages.dev)。正式域与部署别名专题 Chromium 各 **4/4**；两域全部 **311** 个 `dist` 文件共 **622/622** 次 GET 均 HTTP 200，响应字节数和 SHA-256 逐项匹配本地构建。

ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-multiplication-area.zip` 含 **311** 个文件，未压缩 **5,700,411 B**、压缩后 **2,292,397 B**，SHA-256 `a7c3e941c59166f74a9b5fc5d4077564f7f63375f7f66d1eadb28edaea8b3a34`；逐文件与根路径 `dist` 一致，ZIP 仅作归档。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `4438d4836079c4d94100276f55729156779ae2c40cb764f00ee8d1d53358baca` |
| `assets/index-CJM8D9-K.js` | 635,404 B | `f348bdd2cd0044cb4760d6b75d75dd979c00b826ec083a1b704e4861221f3064` |
| `assets/index-uyGl485l.css` | 215,039 B | `90ab5df6a172c130c02f2ae8d0487f50a939e33fc153a7e2d250df5d5e2d041a` |
| `assets/TopicPage-CKX0mA6O.js` | 101,857 B | `e8e487d1d4105b0b60226e23cb2af250bfdae9d54449390cac241a6849c2761b` |
| `assets/FractionMultiplicationAreaAnimation-Chmxyphc.js` | 6,567 B | `111631bc1d2398ceda4a99e07b3f9358d4eaae65805924da70308b5c15cadc56` |

## 小学数学：梯形面积：两底之和乘高的一半（2026-12-31）

新增草稿专题 `primary-trapezoid-area`，只讨论两条平行底边 `a、b` 和两底间垂直高 `h`，以 `S=½(a+b)h` 求面积。沿对角线拆成以两底为底且高度均为 h 的三角形，先显示 `½ah+½bh` 再合并公式；动画参数范围为 `a=3–7、b=8–12、h=2–6 cm`，默认 `4、8、3 cm` 得 `18 cm²`，练习 `3、8、3 cm` 得 `16.5 cm²`。示例令 `a<b` 仅为标注便利，交换底边不改变公式；斜边不是高。本批不含周长、复合图形或不规则图形。数学方法参考 [OpenStax Prealgebra 2e §9.4](https://openstax.org/books/prealgebra-2e/pages/9-4-use-properties-of-rectangles-triangles-and-trapezoids)，不据此推定中国年级或教材映射；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题、总数基线及覆盖登记定向 Vitest **67/67**；完整 Vitest 首轮 **2,596/2,597**，唯一失败是既有总数断言仍为 220，更新为 221/小学 36 后，相关 67 项全过，累计 **2,597** 项均至少通过一次。严格 TypeScript、221 条主题索引检查和 `git diff --check` 通过；`VITE_BASE_PATH=/` 根路径 Production 构建通过，保留既有约 **891.51 kB** Cuboid 分块警告。专题 Production preview Chromium **3/3**（入口计数、分解推导与半整数结果、320px 键盘横滚和练习）。完整全站 Playwright **930/937**；单 worker 隔离的 9 个筛选项中 7 个范围外失败仍复现，另 2 个窄屏课程目录用例通过。7 个失败在课程目录（首页 320px 溢出、详情键盘收起当前章节、320px 面板/暗主题/亮主题各一项）、混联电路公式 320px 溢出、阶段七首页 320px 溢出；均不在本专题范围，全站 E2E 不记为通过。

补跑完整 Vitest：**432 个文件、2,597/2,597 通过**。

**Production 与归档**：源码提交 `3da169a3c14ba2194ec40a053228769db4adee0a` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7122b7c9-61af-424c-a195-ba3734683a62` 为 Production/main、来源 `3da169a`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-trapezoid-area)与[部署别名专题页](https://7122b7c9.mathphysics-3d.pages.dev/#/topic/primary-trapezoid-area) Chromium 各 **3/3**。两域全部 **303** 个 `dist` 文件共 **606/606** 次 GET 均 HTTP 200，响应字节数和 SHA-256 逐项匹配本地构建。直接上传的来源字段为提交元数据；资源逐字节核验另行证明部署内容与本地 `dist` 一致。

归档 ZIP `/workspace/MathPhysics-3D/dist-primary-trapezoid-area.zip` 仅含 **303** 个 `dist` 文件、未压缩 **5,602,846 B**，逐文件匹配 `dist`；压缩后 **2,284,648 B**，SHA-256 `491f5dccc4831af2ebe87b67eafd8e2efa4372b1f9d99fac26c6cc4f964daedf`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `ec4cbaa1758535a989bdd5182d6bf55e20772eb4f1a97499ab8b08b55eba7603` |
| `assets/index-CMkrhVmT.css` | 207,087 B | `fe2e077f85e54921bae9b777c821e689152bf62e6a3ed1429be2964ac9f3cc05` |
| `assets/index-DOonpdPp.js` | 624,668 B | `8a460f4c75a6da638c92e6fb16bcb34638b1a325680419e62e651a0cc87f7fa4` |
| `assets/TrapezoidAreaAnimation-Bnlg-phm.js` | 5,301 B | `bcaf8d76802a23d08931d2eb11ec9c84b936f6ce7eabb288b718e6f3de86b795` |

## 小学数学：重复试验的相对频率与概率估计（2026-12-31）

新增草稿专题 `probability-from-relative-frequency`，只以有限记录中事件出现 `m` 次、总计 `n` 次形成相对频率 `m/n` 作为概率估计，限定 `n>0、0≤m≤n`；可查看原始/约分分数、小数和百分数。用固定记录示意与手动输入，默认 `13/20=0.65=65%`，练习例 `3/8=0.375=37.5%`。明确有限记录估计不是已知真实概率的精确值，也不保证未来频率稳定或收敛；不做随机模拟，不扩展到理论等可能概率、条件/复合概率或分布。来源：[OpenStax《Principles of Data Science》§3.4](https://openstax.org/books/principles-data-science/pages/3-4-probability-theory)。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、专题数据、动画和覆盖相关定向 Vitest **69/69**；完整 Vitest **430 文件、2,576/2,576**；严格 TypeScript、主题索引 **220** 项、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过；新专题根路径 Production 预览 Chromium **3/3**。全站根路径 Production 预览 E2E 首轮 **926/934**：7 项既有窄屏溢出失败（课程目录/首页及旧公式）；另有 1 项消元法专题标题超时在与新专题合并定向复测 **6/6** 中未复现，因此全站 E2E 不记为通过。根路径 `dist` 共 **302** 个文件、**5,592,547 B**；动画块 `ProbabilityFromRelativeFrequencyAnimation-CaACK3wm.js` 为 **5,290 B**，SHA-256 `7ba253c9d7d2cbf8a34c087d3b48709a25ea642ea81d3aaeb11df673e8e796c9`。

**Production 与归档**：源码提交 `901d8651b7ee404a0a527ac354e82bb510bf0f44` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `cd903693-fca8-45f4-9d2c-e4255fd6c5c5` 确认为 Production/main、来源 `901d865`；正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/probability-from-relative-frequency)与[部署别名专题页](https://cd903693.mathphysics-3d.pages.dev/#/topic/probability-from-relative-frequency)的 Chromium 各 **3/3**。两域全部 **302** 个构建文件共 **604/604** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建。

ZIP `/workspace/MathPhysics-3D/dist-primary-probability-from-relative-frequency.zip` 含 **302** 个文件、未压缩 **5,592,547 B**，逐文件匹配 `dist`；压缩后 **2,260,476 B**，SHA-256 `64352bc7bfa512e9db11c153fb9f6e725fdd1cb9c29e203fb12c6dabc2aff73d`。ZIP 仅作归档，发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `be503693f46c6c3e44a3a82a2f1cdb75dab08c2b4733e36ca3c0c614ca0929ca` |
| `assets/ProbabilityFromRelativeFrequencyAnimation-CaACK3wm.js` | 5,290 B | `7ba253c9d7d2cbf8a34c087d3b48709a25ea642ea81d3aaeb11df673e8e796c9` |

## 小学数学：四类别固定数据象形统计图（2026-12-31）

新增草稿专题 `primary-scaled-pictograph`，固定苹果、香蕉、橙子、梨四类，完整星形数分别为 3、5、2、4；每个完整星形表示相同票数，图例单位可调为 1–5 票。按 `Nᵢ=pᵢ×u` 读数，以 `D=(pₘₐₓ−pₘᵢₙ)×u` 做一步比较。默认 `u=2`，四类票数为 6、10、4、8，香蕉比橙子多 6 票；`u=5` 时为 15、25、10、20，差 15 票。不含半图标、开放式数据编辑、额外统计图或统计量。Common Core State Standards 3.MD.B.3 仅作缩放象形图的一般概念参考；其明确的多少比较文字针对条形图，不据此推断中国年级或教材映射。主题保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript 与根路径 Production 构建通过；主题索引 **218** 项且检查通过；专题与主题/覆盖定向 Vitest **57/57**，完整 Vitest **425 个文件、2,561/2,561**；象形图专题 Chromium **3/3**。全站 Playwright **928 项中 919 项通过**；9 项失败均在已有的课程目录窄屏、混联电路公式可视、加载重试、阶段七横向溢出及主题分块性能用例，专题专项不受影响。构建保留 Zod 注释位置提示与约 **891.51 kB** Cuboid 分块体积警告。

**Production 与归档**：源码提交 `149db3df49a08d8dec5a79e5287a4aae59601bbe` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。首次部署 `0dff9621-23f0-41f2-8672-8cec4008a33f` 的入口误引用 `/MathPhysics-3D/assets/`，导致根路径空白；以 `VITE_BASE_PATH=/` 重建、核对入口引用 `/assets/` 后重新发布。本地 Production 预览也以 `VITE_BASE_PATH=/` 启动，专题 Chromium **3/3**。

最终 Cloudflare Pages `mathphysics-3d` 部署 `69fef617-9725-49d8-9a35-ba8fdf8d8b87` 为 Production/main、来源 `149db3d`，上传 **222** 个文件、复用 **78** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-scaled-pictograph)与[部署别名专题页](https://69fef617.mathphysics-3d.pages.dev/#/topic/primary-scaled-pictograph)的 Chromium 各 **3/3**，覆盖首页入口、单位与步骤、练习、320px 和深链刷新。两域全部 **300** 个 `dist` 文件共 **600/600** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建。

ZIP `/workspace/MathPhysics-3D/dist-primary-scaled-pictograph.zip` 仅含 **300** 个文件、未压缩 **5,569,198 B**，逐文件匹配 `dist`；压缩后 **2,252,944 B**，SHA-256 `0245186f586c07e9092a5e68193cc3541418868d889031ad8c8fc6879f112a53`。ZIP 仅供归档，实际发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `8c6237bd0aef65e9e18f2e81d42cd99853dd5abfc1d6656ef08bdd8c593ec1f9` |
| `assets/index-BJOCKj3L.js` | 620,910 B | `03571c9b1398be9c3bace4f71b8c56cd37efb52bc8280af513264b20a0737765` |
| `assets/index-DHeR_5RI.css` | 204,312 B | `9746731f6005e0530c686329111922d1092403c8a09b89ebf211da4c95447089` |
| `assets/TopicPage-Dr98K7gc.js` | 95,200 B | `6b6349ed70bc59f33469d76e78e385a132480a412d7b4618947ee6afe9f6fbdc` |
| `assets/ScaledPictographAnimation-tZosUB_w.js` | 4,346 B | `b3f798d020b1b11ce0d291fdae5ebcfb5af221da10b97b351af6c1b1696047ae` |

## 小学数学：千分位小数乘整数：逐列计算与进位（2026-12-31）

对照路线图与覆盖表后，排除已由既有主题、源码及 E2E 覆盖的“理想平行板电容器的电容与储能”旧候选，避免重复。新增独立草稿专题 `primary-decimal-times-integer-thousandths`，只处理 `1.000–9.999` 的固定三位小数乘以 `0–9` 的非负整数。令 `x=M/1000`、`M=1000m+100a+10b+c`，逐列计算整数积 `nM` 并传递进位，按千分位还原且固定保留三位小数；默认 `2.037×4=8.148`，连续进位 `1.999×9=17.991`，上端点 `9.999×9=89.991`，零乘数结果 `0.000`。不含负数因数、非整数乘数或更高精度。算法方法参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)；千分位是扩展示例，不据此推定课程年级或教材映射，主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画、主题注册及覆盖测试 **43/43**；完整 Vitest **423 个测试文件、2,555/2,555**；新专题根路径 Chromium **2/2**。根路径 Production 构建通过，运行时索引 **217** 项、小学数学 **33** 项。全站 Chromium 首轮 **919/925**；三个既有页面规格单 worker 隔离复测 **29/36**，仍有 7 项既有窄屏/导航回归失败（320px 首页、目录/键盘焦点、混联电路公式与阶段七溢出），不涉及本专题交互。`dist` 共 **299** 个文件、**5,558,280 B**；专题动画 chunk `DecimalIntegerMultiplicationThousandthsAnimation-BOcykIOU.js` **11,131 B**，SHA-256 `ac5fbd408ec4eb6de86b04d74c98173a973f61336e3406112120530fd115d3a9`。

Production 与归档：源码提交 `3d9a6d923c864a15527a0fc59bddc96cf7c82193` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `edc3069c-245a-4d9b-b68e-ddcbe5af77b8`，来源提交 `3d9a6d9`，别名为 [edc3069c.mathphysics-3d.pages.dev](https://edc3069c.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名专题 Chromium 各 **2/2**；两域全部 **299** 个 `dist` 文件共 **598/598** 次 GET 均为 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建。归档 `/workspace/MathPhysics-3D/dist-primary-decimal-multiplication-thousandths.zip` 仅含 `dist` 内 **299** 个文件，未压缩 **5,558,280 B**、压缩后 **2,249,382 B**，SHA-256 `9380079af7693b238d8cdde661ea8800e3cd474fac5b4e1b3180ba276093bc32`。

## 小学数学：千分位小数加法中的数位对齐与连续进位（2026-12-31）

新增独立草稿专题 `primary-decimal-addition-thousandths`，仅处理两个 `1.000–9.999` 固定三位小数的相加。将加数转成整数千分之一份数 `N_A=1000A`、`N_B=1000B`，计算 `A+B=(N_A+N_B)/1000`，从千分位向左逐列传递进位并保留三位小数。默认 `5.997+2.006=8.003`，进至十位示例 `1.999+8.001=10.000`，和范围 `2.000–19.998`；不含负数输入、混合精度、更高精度或其他运算，既有百分位加法专题范围不变。小数点对齐与按整数逐列计算参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)；千分位是方法扩展示例，不据此推定课程年级或教材映射，主题保持 `draft`、`lastReviewed=null`。

本地验收：模型与动画定向 Vitest **18/18**；完整 Vitest **421 个测试文件、2,546/2,546**；专题 Chromium **2/2**，根路径 Production preview 全站 Chromium **923/923**（2 workers）。严格 TypeScript、主题索引 **216 项**、索引检查、`git diff --check` 与根路径 Production 构建均通过。`dist` 共 **298** 个文件、**5,539,110 B**；动画块 `DecimalAdditionThousandthsAnimation-5EwGORML.js` **11,178 B**，SHA-256 `046bba210f8df5dbc2ce142ef93832caff83b8e0f00d7b326a7d1d14908f333a`。

Production 与线上核验：源码提交 `105584bdf94ae54be2a089c4922660cbb5c227ea` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `fbaa43fd-b32e-4e8d-a02d-053cfc7fbb5f`，记录来源提交 `105584b`，别名为 [fbaa43fd.mathphysics-3d.pages.dev](https://fbaa43fd.mathphysics-3d.pages.dev)。[正式域名](https://mathphysics-3d.pages.dev)与部署别名的专题 Chromium 各 **2/2**；两域全部 **298** 个构建文件共 **596/596** 次 GET 均为 HTTP 200，响应大小与 SHA-256 逐项匹配本地 `dist`。本地 ZIP 含 **298** 个文件、未压缩 **5,539,110 B**、归档 **2,244,220 B**，SHA-256 `0e30ac2a0910fba222494a1783f1ca5f5c60870c34315b0d9eaf00ab01ab92c7`；ZIP 仅作本地归档，不是 Cloudflare 上传包。

## 小学数学：小数减法的负差（2026-12-31）

在既有 `primary-decimal-subtraction` 中只扩展 A<B 时的负差处理。输入仍限正数 `1.00–9.99`，沿用双百分位、两种单边十分位与双十分位四种模式；A<B 时互换竖式上下顺序，按 B−A 逐列求绝对差后加负号。例 `1.87−2.12=−(2.12−1.87)=−0.25`；跨模式结果范围 `−8.99–8.99`，零仍显示 `0.00`。不扩展负数输入、千分位及更高精度或其他运算；主题仍为草稿，不推定课程映射或人工学科审核。

本地验收：负差定向 Vitest **27/27**；完整 Vitest **414 文件、2,503/2,503**；负差交互 Chromium **1/1**；全站根路径 Production 预览 Playwright **915/915**。严格 TypeScript、**213** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **295** 个文件、**5,484,462 B**；动画块 `DecimalSubtractionAnimation-YnZfr2Jj.js` 为 **11,713 B**，SHA-256 `133d42c243c019683351575fe7c00978ba9faccc6577702c1088e9a9b98e0854`。

**Production 与归档**：源码提交 `2481695a1d9e5c2a13a719aed79b2b9befde8b69` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `d6212856-b2af-448d-ba20-fe19cab790dd` 确认为 Production/main、来源 `2481695`；Wrangler 上传 **217** 个文件、复用 **78** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)与[部署别名专题页](https://d6212856.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)均通过 320px Chromium 检验，覆盖负差、四种精度模式、连续借位、负差练习及无页面横向溢出，页面错误和失败请求均为 0。两域全部 **295** 个 `dist` 文件共 **590/590** 次 GET 均 HTTP 200，字节数和 SHA-256 逐项与本地一致。

ZIP `/workspace/mathphysics-3d-decimal-negative-difference-root-2026-12-31.zip` 含 **295** 个文件、未压缩 **5,484,462 B**，逐文件匹配 `dist`；压缩后 **2,230,289 B**，SHA-256 `157a58abfeacea07ccb07ca011ac6853ac7e7cfa0f4bab40c74e323b646bbcdd`。ZIP 仅作归档，实际发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `000b5684a15aef640338c87dfa1ddcbec5cd8258b2609a000b963186cba9978e` |
| `assets/index-DmZboKv4.js` | 612,798 B | `0612316c8b4c9e526c97cefd95474149adcf4c853994332f8102c9d527927bcf` |
| `assets/index-DZm126yq.css` | 202,648 B | `a7db0e677d9168c5da254e85d9227009a0367f0812c1a68d27cc4835094e4f5e` |
| `assets/TopicPage-CNMZMklA.js` | 93,554 B | `c0dda87db12c213e9a4871bf72655247fc522c85de9375763226f849d3945919` |
| `assets/DecimalSubtractionAnimation-YnZfr2Jj.js` | 11,713 B | `133d42c243c019683351575fe7c00978ba9faccc6577702c1088e9a9b98e0854` |

## 小学数学：千分位小数减法中的数位对齐与连续退位（2026-12-31）

新增独立草稿专题 `primary-decimal-subtraction-thousandths`，只覆盖 `A、B∈[1.000,9.999]` 且 `A≥B`。以整数千分之一份数 `N_A=1000A`、`N_B=1000B` 计算 `A−B=(N_A−N_B)/1000`，结果固定显示三位小数；默认 `5.003−2.678=2.325`，逐列说明小数点对齐和连续退位。若 `A<B`，只显示 `需要 A≥B` 的范围提示，不计算负差。方法参照 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)；课程标准相关条目仅作为一位小数运算的宽泛背景，千分位在此为方法扩展示例，不推断固定年级或教材映射。主题保持 `draft`、`lastReviewed=null`。

本地验收：专题模型、动画和数据定向 Vitest **62/62**，专题 Chromium **2/2**。完整 Vitest **417 文件、2,525/2,527** 首轮通过；两个超时用例所在文件按单 worker 隔离复测 **14/14**，全部 2,527 项均至少通过一次。全站根路径 Production 预览 Playwright 首轮 **920/921**；唯一失败的既有课程目录键盘收起用例单 worker 复测 **1/1**，累计 **921 项均至少通过一次**。严格 TypeScript、**215** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。构建保留既有 Zod 注释位置提示及约 **891.51 kB** Cuboid 分块警告。`dist` 共 **297** 个文件、**5,518,829 B**；专属动画 chunk `DecimalSubtractionThousandthsAnimation-BAYxwk15.js` 为 **12,367 B**，SHA-256 `4da2de630e0d9e01931d3f897b7886df45d47e253b8f2800f897ae817f840c3c`。

**Production 与归档**：源码提交 `ce425e5a637adbf59608ebeabd399615bd6b95b5` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `06df78e0-aeeb-46aa-af9b-2789b54f582b` 确认为 Production/main、来源 `ce425e5`；Wrangler 上传 **224** 个文件、复用 **73** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction-thousandths)与[部署别名专题页](https://06df78e0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction-thousandths)的 Chromium 各 **2/2**；两域全部 **297** 个 `dist` 文件共 **594/594** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项与本地一致。

ZIP `/workspace/mathphysics-3d-primary-decimal-subtraction-thousandths-root-2026-12-31.zip` 含 **297** 个文件、未压缩 **5,518,829 B**，逐文件匹配 `dist`；压缩后 **2,260,556 B**，SHA-256 `5e5daac767f68a8bc2170753742439db0785d88be4e3f643b3a1bdd06c8e4a84`。ZIP 仅作归档，发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `250c0746ea3317b321bccb1b655c8996914ca24643cc2c5157b1eaa43d6da339` |
| `assets/index-cYvtU_BC.js` | 616,136 B | `9c09078e5f4a1f89c9c9590d123dc88d3da9c935edc5c0d6a77a1a06a9143f11` |
| `assets/index-DZm126yq.css` | 202,648 B | `a7db0e677d9168c5da254e85d9227009a0367f0812c1a68d27cc4835094e4f5e` |
| `assets/TopicPage-Cs31bvJ0.js` | 94,595 B | `84fe8db9d981b7732841678ff93283a41dbd64272f7713f5429fedb5ef3a958f` |
| `assets/DecimalSubtractionThousandthsAnimation-BAYxwk15.js` | 12,367 B | `4da2de630e0d9e01931d3f897b7886df45d47e253b8f2800f897ae817f840c3c` |

## 高中数学：正四棱锥体积——截面积积分（2026-12-31）

新增草稿专题 `senior-square-pyramid-volume-slicing-integral`，仅研究底面边长 `a>0` 的正方形、顶点在底面中心正上方且垂直高 `h>0` 的正四棱锥。从底面向顶点取 `z∈[0,h]`，相似截面边长 `s=a(1−z/h)`、截面积 `A(z)=a²(1−z/h)²`，故 `V=∫₀ʰA(z)dz=a²h/3`。默认 `a=6 cm、h=4 cm`，得到 `V=48 cm³`。只涵盖水平平行底面的正方形截面与体积积分；排除表面积、棱台、一般/斜四棱锥、斜截面和其他旋转体。方法参照 [OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)；来源以距顶点的 `x` 量高，本专题从底面量 `z`，两者满足 `x=h−z`。主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **417 文件、2,514/2,514**；专题 Chromium **4/4**；严格 TypeScript、**214** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。全站根路径 Production 预览 Playwright 首轮 **918/919**；唯一失败的既有课程目录键盘收起用例，在相同根路径、单 worker 下隔离复跑 **1/1**，累计 **919 项均至少通过一次**。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。`dist` 共 **296** 个文件、**5,496,948 B**；专属动画块 `SeniorSquarePyramidSlicingIntegralAnimation-DEO-QyAC.js` 为 **6,422 B**，SHA-256 `252caf049d25556f35bf0b2653e4e7410363f2ac2b0804fb83bf8eeb15955237`。

**Production 与归档**：源码提交 `bb40974a75161e050437443ed18fb6b158647e0c` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `8ddc0a7c-3287-4c70-ad40-4c8f28a3f70a` 确认为 Production/main、来源 `bb40974`；Wrangler 上传 **223** 个文件、复用 **73** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/senior-square-pyramid-volume-slicing-integral)与[部署别名专题页](https://8ddc0a7c.mathphysics-3d.pages.dev/#/topic/senior-square-pyramid-volume-slicing-integral)的专题 Chromium 各 **4/4**；两域全部 **296** 个 `dist` 文件共 **592/592** 次请求均 HTTP 200，响应大小和 SHA-256 逐项与本地一致。

ZIP `/workspace/mathphysics-3d-senior-square-pyramid-volume-slicing-integral-root-2026-12-31.zip` 含 **296** 个文件、未压缩 **5,496,948 B**，逐文件匹配 `dist`；压缩后 **2,234,021 B**，SHA-256 `18de61c17f0e71586f5024ccdc7e17f18f8a5ce10ac079f98e7a2ee96e6a7c5a`。ZIP 仅作归档，发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `66abe89ad6cf8c246fb011635f534215f379bf8e3a524949836ad992b11dfa24` |
| `assets/index-M4a8HIf3.js` | 614,313 B | `eb6423ef6fe3b29873affd8a177a07dd55fc681adc402cb2eb830c0379e33dc0` |
| `assets/index-DZm126yq.css` | 202,648 B | `a7db0e677d9168c5da254e85d9227009a0367f0812c1a68d27cc4835094e4f5e` |
| `assets/TopicPage-CeVE9sTr.js` | 94,389 B | `d14a49acc30ff9bc9a55e9043d10150ad45fa36110a5a32fc3920cdc6e1798c5` |
| `assets/SeniorSquarePyramidSlicingIntegralAnimation-DEO-QyAC.js` | 6,422 B | `252caf049d25556f35bf0b2653e4e7410363f2ac2b0804fb83bf8eeb15955237` |

## 高中物理：单个点电荷产生的两点间电势差（2026-12-31）

新增草稿专题 `senior-point-charge-potential-difference`，只研究真空中一个固定点源电荷 Q 与距源均严格大于零的观察点 A、B，并取 `V(∞)=0`：`V_A=kₑQ/r_A`、`V_B=kₑQ/r_B`，按 A→B 次序定义 `ΔV_AB=V_B−V_A=kₑQ(1/r_B−1/r_A)`。默认 `Q=+2 μC、r_A=20 cm、r_B=40 cm`，得 `V_A≈+89875.52 V、V_B≈+44937.76 V、ΔV_AB≈−44937.76 V`；Q=0 或两点等距时电势差为零，符号不是空间方向。范围不含试探电荷、电势能、电场矢量、多源、介质或运动；主题保持 `draft`、`lastReviewed=null`，课程映射与人工学科审核待完成。公式与无穷远零点参照 [OpenStax《University Physics Volume 2》§7.3](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential)。

本地验收：完整 Vitest **410 文件、2,477/2,477**；专题 Chromium **4/4**，正式域与部署别名各 4/4；全站根路径 Production 预览 Playwright **909/909**。严格 TypeScript、**211** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。`dist` 共 **293** 个文件、**5,456,351 B**；专属动画块 `SeniorPointChargePotentialDifferenceAnimation-D-TVXh42.js` 为 **6,047 B**，SHA-256 `050fbec412abec0c21fdb02cd13cd76743ae4e5b01c07063fc6de9ac599c2408`。

**Production 与归档**：源码提交 `fe4b91837ebbe384bc788ad84f2c37cd1f287507` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `3f4c8c52-a0e5-4a28-a942-2b09d9026c7d` 确认为 Production/main、来源 `fe4b918`；Wrangler 上传 **220** 个文件、复用 **73** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/senior-point-charge-potential-difference)与[部署别名专题页](https://3f4c8c52.mathphysics-3d.pages.dev/#/topic/senior-point-charge-potential-difference)的专题 Chromium 各 **4/4**。两域全部 **293** 个构建文件共 **586/586** 次请求均 HTTP 200，响应字节数和 SHA-256 逐项与本地一致。

ZIP `/workspace/mathphysics-3d-senior-point-charge-potential-difference-root-2026-12-31.zip` 含 **293** 个文件、未压缩 **5,456,351 B**，逐文件匹配 `dist`；压缩后 **2,222,270 B**，SHA-256 `c698cbc2b05c366efc381ae44519f8d708c946a3d864481ee375c09d05cae5ee`。ZIP 仅作归档，发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `c5da4e9454cb3df00fc6f0cf3a451b5e966fdee46b23a8a4f865be04e6673fc4` |
| `assets/index-CywFyS-3.js` | 610,027 B | `93c8ce1084616a14afed891a15ab7bd7da1aaddbc97382efbe695ebb14c959db` |
| `assets/index-CTDT3aXM.css` | 199,490 B | `2604e45d4942bcb5ba1fc1d747295f2744a06f36962c1f6d92733200e7876b2c` |
| `assets/TopicPage-mRCFkfme.js` | 93,088 B | `367e4df2e4b702e264f5d5a8b9faa1c8da25fe054a2a05efbf198dd8002434e6` |
| `assets/SeniorPointChargePotentialDifferenceAnimation-D-TVXh42.js` | 6,047 B | `050fbec412abec0c21fdb02cd13cd76743ae4e5b01c07063fc6de9ac599c2408` |

## 小学数学：长度单位换算（2026-12-31）

新增独立草稿专题 `primary-length-unit-conversion`，只讨论同一长度在 mm、cm、m、km 间的等值表示：`10 mm=1 cm`、`100 cm=1 m`、`1000 m=1 km`。默认 `123 mm=12.3 cm=0.123 m=0.000123 km`；输入仅演示 1–1000 的整数，计算以整数微米为基准输出精确十进制。四步 SVG 可切换输入值与单位；不涉及地图比例尺、面积、体积、速度、误差或混合单位。单位进率参考 [NIST 长度单位](https://www.nist.gov/pml/owm/si-units-length) 与 [BIPM SI 前缀](https://www.bipm.org/en/measurement-units/si-prefixes)，不据此推定中国固定年级；主题保持 `draft`、`lastReviewed=null`。

本地验收：定向 Vitest **34/34**，完整 Vitest **414 文件、2,503/2,503**；专题开发预览 Chromium **3/3**；严格 TypeScript、**213** 条主题索引检查和 `git diff --check` 通过。显式 `VITE_BASE_PATH=/` Production 构建并核对根路径资源引用通过，`dist` 共 **295** 个文件、**5,482,371 B**；专属动画块 `PrimaryLengthUnitConversionAnimation-DZV_PfSz.js` 为 **3,793 B**，SHA-256 `f5b9b450df256d9e97c78600af664d465e4666f9b70c983d4a19a88ddced8158`。

全站根路径 Production 预览 Playwright 首轮 **821/914**；对原失败集的 **48** 个规格文件（**149** 项）以 **2 workers** 复测，修正前 **56/149**，首轮测试定位器修正后 **146/149**，同步修正三处共享 helper 参数后最终 **149/149**。93 项初始失败均来自过时的 E2E 可访问名称；变更仅更新测试定位器，未改应用行为。

**Production 与归档**：源码提交 `03b4a1ae865d67e8e27856eb8fa36a90c9142d8f` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7454aae2-415d-43aa-98c0-e989051ad3fc` 为 Production/main、来源 `03b4a1a`；Wrangler 上传 **223** 个文件、复用 **72** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-length-unit-conversion)与[部署别名专题页](https://7454aae2.mathphysics-3d.pages.dev/#/topic/primary-length-unit-conversion)的 Chromium 各 **3/3**。正式域和部署别名全部 **295** 个构建文件共 **590/590** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项与本地一致。

ZIP `/workspace/mathphysics-3d-primary-length-unit-conversion-root-2026-12-31.zip` 含 **295** 个文件、未压缩 **5,482,371 B**，逐文件匹配 `dist`；压缩后 **2,247,312 B**，SHA-256 `46572327fd8fc471d36f7059a241c6fbcba710d259ac69e1918a94d2b5eb7f2b`。ZIP 仅作归档，实际发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `edd58108eb213dce8c160bdfec3c7bfc0040bbfbc81ce08e3c4ceffb2da52608` |
| `assets/index-CBV54KhM.js` | 612,754 B | `8f390e26529965cba45d96e4ed3cf071cd9565cf1b9733bc85991ab5e89de39a` |
| `assets/index-DZm126yq.css` | 202,648 B | `a7db0e677d9168c5da254e85d9227009a0367f0812c1a68d27cc4835094e4f5e` |
| `assets/TopicPage-BojM5Rrz.js` | 93,554 B | `2f1d53335b577b7c8142543294b74236eec6cd0848586c2c0c03d09f94ff5079` |
| `assets/PrimaryLengthUnitConversionAnimation-DZV_PfSz.js` | 3,793 B | `f5b9b450df256d9e97c78600af664d465e4666f9b70c983d4a19a88ddced8158` |

## 小学数学：三部分按比例分配（2026-12-31）

新增草稿主题 `primary-three-part-ratio-allocation`，与既有两部分 `p:q` 分配主题保持独立。令总份数 `n=p+q+r`，每份 `u=T/n`，再求 `A=pu、B=qu、C=ru`；默认 `T=120、p:q:r=2:3:5`，分成 `24、36、60`。模型只接受正整数 `p,q,r`、非负整数总量，并要求 `n|T`；不可整分时只提示商和余数，不舍入、不丢弃或另行分摊。`T=0` 时三份均为 0，但 `0:0:0` 未定义。范围不含小数份额或其他比例应用；主题保留 `draft`、`lastReviewed=null`。三部分方法参考 [Third Space Learning](https://thirdspacelearning.com/us/math-resources/topic-guides/ratio-and-proportion/dividing-ratios/)；教育部 2022 课标仅作课程范围背景，不据此推断中国年级映射或学科审核。

本地验收：相关 5 文件定向 Vitest **58/58**；完整 Vitest **412 文件、2,497/2,497**；专题 Chromium **2/2**。根路径 Production 预览全站 Playwright 首轮 **902/911**，9 个失败文件单 worker 复测 **28/28**，911 项均至少通过一次。严格 TypeScript、**212** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。最终根路径 `dist` 共 **294** 个文件、**5,470,842 B**；专属动画 chunk `ThreePartRatioAllocationAnimation-KveEabAD.js` 为 **6,293 B**，SHA-256 `4e0869527875810c3b6a58d39ba624d0beab0a8f6a92fde401f3a287c101f380`。首次部署时 `dist` 误用 `/MathPhysics-3D/` 子路径，线上无法启动；已显式以 `VITE_BASE_PATH=/` 重建并重新部署，重建后本地专题 Chromium **2/2**。

**Production 与归档**：源码提交 `e408f59b34a0a1a15d807f602b8f58f38701ceff` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。最终 Cloudflare Pages `mathphysics-3d` 部署 `96f4c73f-bbee-472a-bf31-389046eaab63` 为 Production/main、来源 `e408f59`，上传 **216** 个文件并复用 **78** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/primary-three-part-ratio-allocation)与[部署别名专题页](https://96f4c73f.mathphysics-3d.pages.dev/#/topic/primary-three-part-ratio-allocation)的 Chromium 各 **2/2**，覆盖目录、默认结果、阶段、余数、第三份联动、练习及 320px 深链刷新。两域全部 **294** 个 `dist` 文件共 **588/588** 次 GET 均 HTTP 200，字节数及 SHA-256 与本地逐项一致。

ZIP `/workspace/mathphysics-3d-primary-three-part-ratio-allocation-root-2026-12-31.zip` 含 **294** 个文件、未压缩 **5,470,842 B**，逐文件匹配 `dist`；压缩后 **2,226,236 B**，SHA-256 `f7ef9740927621d28a94b28151c0fa345bd9c262cf2b365d1c80220f3946c609`。ZIP 仅作归档，发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `071df632cca9843e1ea8662bbd5e6be556f12f7ed3349d83625d4830f4c84dd9` |
| `assets/index-CUHFMjdz.js` | 611,404 B | `f95a89e1f42bd7f58cdbb95bdf79f7d6579752a57525a8ff1b534a2ed3c22466` |
| `assets/index-CMvqGrML.css` | 200,557 B | `8cf63f696d8b029f56eae122eee20de249d0c97d7280d9ab53689b16cf49077f` |
| `assets/TopicPage-BTk-nqSR.js` | 93,313 B | `11975e997868ebd54879ab56af87c7bb26b4e3c19ac38ee5813b8b872fc52de7` |
| `assets/ThreePartRatioAllocationAnimation-KveEabAD.js` | 6,293 B | `4e0869527875810c3b6a58d39ba624d0beab0a8f6a92fde401f3a287c101f380` |

## 高中物理：同一直线上两个点电荷的标量电势叠加（2026-12-31）

新增草稿专题 `senior-two-point-charge-electric-potential-superposition`，只研究真空中同一直线上两个固定点电荷与严格位于其间的场点 P，取 `V(∞)=0`：`V₁=kₑq₁/r₁`、`V₂=kₑq₂/r₂`、`V=V₁+V₂=kₑ(q₁/r₁+q₂/r₂)`。电势为带符号标量；零总电势只表示代数抵消，不推定电场为零。默认 `q₁=+2 μC、q₂=−1 μC、r₁=20 cm、r₂=40 cm`，得 `V₁≈89875.52 V、V₂≈−22468.88 V、V≈67406.64 V`。范围不含电场矢量、连续电荷、介质、源外场点、试探电荷、电势能或运动；主题保持 `draft`、`lastReviewed=null`，课程映射与人工学科审核待完成。来源：[OpenStax《University Physics Volume 2》§7.3](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential) 和 [《College Physics 2e》第 19 章总结](https://openstax.org/books/college-physics-2e/pages/19-section-summary)。

本地验收：完整 Vitest **408 文件、2,462/2,462**；专题 Chromium **4/4**。全站根路径 Production 预览 Playwright 首轮 **867/905**（8 workers），38 个失败项单 worker 复测 **38/38**，累计 905 项均至少通过一次。严格 TypeScript、**210** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。`dist` 共 **292** 个文件、**5,443,355 B**。

**Production 与归档**：源码提交 `405f06afc083ae8e06830b26e257a56b0ec79ef7` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `9ac03269-d16f-48a4-b6e9-1ea35bbd7c1b` 确认为 Production/main、来源 `405f06a`；Wrangler 上传 **220** 个新文件、复用 **72** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/senior-two-point-charge-electric-potential-superposition)与[部署别名专题页](https://9ac03269.mathphysics-3d.pages.dev/#/topic/senior-two-point-charge-electric-potential-superposition)的专题 Chromium 各 **4/4**，覆盖默认读数、异号等量抵消、三阶段及 320px 键盘横向查看。两域全部 **292** 个构建文件共 **584/584** 次 GET 均 HTTP 200，响应字节数和 SHA-256 逐项与本地一致。

ZIP `/workspace/mathphysics-3d-two-point-charge-electric-potential-superposition-root-2026-12-31.zip` 含 **292** 个文件、未压缩 **5,443,355 B**，逐文件匹配 `dist`；压缩后 **2,218,321 B**，SHA-256 `765886f85cd943304ef12292aa603d7dd62b4d4d1af3189b77dca8e5defc368f`。ZIP 仅作归档，发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `05fde05a3b749a7349f91139a94fc6885b8cff292412c53fe12f26d5876b4025` |
| `assets/index-B5ZMEDeL.js` | 608,530 B | `1e60ebb2a7163a0927abd566a97109b09e17a88975bf9c972fff918ec2929b13` |
| `assets/index-CTDT3aXM.css` | 199,490 B | `2604e45d4942bcb5ba1fc1d747295f2744a06f36962c1f6d92733200e7876b2c` |
| `assets/TopicPage-BQVjogBa.js` | 92,855 B | `c8d11eb2ab3f1026f2153c48af74378936a80fc035edc1130a4eb37b44175556` |
| `assets/SeniorTwoPointChargeElectricPotentialSuperpositionAnimation-D_078Zn9.js` | 6,521 B | `52d65d04af9f3f5d615eeb81e29b759453f3968dcad3eb8a990fe846e5f99482` |

## 基础公式显示：算术平均数 x̄（2026-12-31）

将变量说明中的 `\bar{x}` 接入按需加载的行内 KaTeX 渲染，并调整窄屏变量说明列为可收缩、自动换行布局；主公式与定义符号均断言存在 KaTeX 上横线。本批仅修复符号显示与排版，不改均值计算逻辑。

本地验收：组件定向 Vitest **8/8**；完整 Vitest **396 文件、2372/2372**；根路径 Production 预览均值专题 Chromium **1/1**（320px）；严格 TypeScript、**204** 条主题索引检查及 `VITE_BASE_PATH=/` Production 构建通过。全站 Production 预览 Playwright 首轮 **875/881**；6 个失败项单 worker 复测 **6/6**；3 个既有测试文件在 Production 预览定向 **29/29**。构建保留既有 Zod 源码注释提示及约 **891.51 kB** Cuboid 分块警告。根路径 `dist` 共 **284** 个文件、**5,363,130 B**。首次部署入口仍指向 `/MathPhysics-3D/assets/` 子路径，导致 Pages 根目录下页面未能启动；已改用根路径基址重建并重新发布。

**Production 与归档**：源码提交 `38856653d9821e1faf26ce67a9d51514686107bf` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。最终 Cloudflare Pages `mathphysics-3d` 部署 `d0e4d953-162a-4ad6-90d9-c88e03a9bdc8` 确认为 Production/main、来源 `3885665`；Wrangler 上传 **208** 个新文件、复用 **76** 个。正式域 [均值专题页](https://mathphysics-3d.pages.dev/#/topic/primary-average-meaning) 与[部署别名专题页](https://d0e4d953.mathphysics-3d.pages.dev/#/topic/primary-average-meaning) 均通过 320px x̄ 浏览器验收：主公式与变量定义均有上横线，符号和说明分离，页面宽度不超过 320px，页面错误与失败请求均为 0。正式域与部署别名各对全部 **284** 个构建文件完成 HTTP 200 与字节数/SHA-256 逐项一致校验，共 **568/568** 次通过。

ZIP `/workspace/mathphysics-3d-primary-average-xbar-production-2026-12-31.zip` 含 **284** 个文件、**2,212,138 B**，逐文件匹配 `dist`，SHA-256 `e03b92e631a5ea7a02a84c7305163e76ec4ed51651502e1a4df09966e9fb7cbd`；ZIP 仅作归档，发布内容为 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `988d9f206e041700d82f8d9b774b937607c52486c64d572021dfa2e4cb30d284` |
| `assets/index-BIJ0nu54.js` | 599,958 B | `bb7ca51ea47da51a38ccbb684b9ccb07dfeb8467e6e8cef0bf755631630eb6f1` |
| `assets/index-CHZK67kQ.css` | 199,446 B | `da788d2704bd5856fb8df8fc2b7969abda7fa7bc832f64ffb12878a960e93c97` |
| `assets/TopicPage-OdJIdhQd.js` | 91,364 B | `cd04adf560e6de5b6c8337a29a715375c17f89bb1f6258a03425ed13ce7290d8` |

## 高中物理：点电荷的电势与电势能（2026-12-31）

新增草稿专题 `senior-point-charge-electric-potential-energy`，仅研究真空中一个固定源电荷 Q 与一个试探电荷 q，间距 `r>0`，并取 `V(∞)=U(∞)=0`：`V(r)=kₑQ/r`、`U=qV=kₑQq/r`。V 的符号由 Q 决定且不依赖 q；U 的符号由 Qq 决定，q=0 时 V 不变而 U=0。默认 `Q=+2 μC、q=+1 μC、r=30 cm` 得 `V≈59,917.011949 V、U≈0.059917012 J`；控件范围 `Q、q=−5…+5 μC、r=10…60 cm`。范围不含多源叠加、介质或运动过程；主题保持 `draft`、`lastReviewed=null`，课程模块映射与人工学科审核待完成。来源：[OpenStax《University Physics Volume 2》§7.3](https://openstax.org/books/university-physics-volume-2/pages/7-3-calculations-of-electric-potential)、[《College Physics 2e》§19.3](https://openstax.org/books/college-physics-2e/pages/19-3-electric-potential-due-to-a-point-charge) 和 [§19.1](https://openstax.org/books/college-physics-2e/pages/19-1-electric-potential-energy-potential-difference)。

本地验收：模型、主题与动画相关定向 Vitest **63/63**（5 个文件）；完整 Vitest **406 文件、2,446/2,446**；专题 Chromium **4/4**。根路径 Production 预览全站 Playwright 首轮 **900/901**；唯一失败的既有课程目录键盘用例独立复测 **1/1**，累计 **901 项均至少通过一次**。严格 TypeScript、**209** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。Production 构建保留既有约 **891.51 kB** 的 `CuboidVolumeAnimation` chunk 警告。`dist` 共 **291** 个文件、**5,428,820 B**；专属动画 chunk `SeniorPointChargePotentialEnergyAnimation-CIYfINQ0.js` 为 **5,911 B**，SHA-256 `534e0289d2d7f7fbea76c434e9c9c8f9f003dea92aeb3bf47e3a8a9c83d64160`。

**Production 与归档**：公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 已推送并核对源码提交 `bb63c700da353d82346291bae064be1cb53deffc`。Cloudflare Pages `mathphysics-3d` 部署 `17643a39-f3b9-4baf-b408-d58515c12925` 确认为 Production/main、来源 `bb63c70`；Wrangler 上传 **218** 个文件、复用 **73** 个。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-potential-energy)与[部署别名专题页](https://17643a39.mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-potential-energy)的专题 Chromium 各 **4/4**；两域全部 **291** 个构建文件共 **582/582** 次 HTTP 200，字节数和 SHA-256 逐项与本地一致，页面错误、失败请求及非 2xx 响应均为 **0**。

ZIP `/workspace/mathphysics-3d-senior-point-charge-electric-potential-energy-root-2026-12-31.zip` 含 **291** 个文件、未压缩 **5,428,820 B**，逐文件匹配 `dist`；压缩后 **2,214,037 B**，SHA-256 `5c90a6f9885d533a76ce6d72bf0b0dba43972a306dd61abfd6c27748af041b0b`。ZIP 仅作归档，实际发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `60ed1e46f4147e2242bcd2711649f960992f9316d6b45ef3d58b35f2c060d9d9` |
| `assets/index-gjxDlxzD.js` | 606,932 B | `cc344326ee73cd782df979046965ad6a084268d0278cefdbd82d5e147f5e4ebe` |
| `assets/index-CHZK67kQ.css` | 199,446 B | `da788d2704bd5856fb8df8fc2b7969abda7fa7bc832f64ffb12878a960e93c97` |
| `assets/TopicPage-DNh1gI6y.js` | 92,578 B | `1a3a8d6a3daaf4d91ef6698a3dfeb4a007e38f5e62520f1093f6f99b6986f959` |
| `assets/SeniorPointChargePotentialEnergyAnimation-CIYfINQ0.js` | 5,911 B | `534e0289d2d7f7fbea76c434e9c9c8f9f003dea92aeb3bf47e3a8a9c83d64160` |

## 高中物理：同一直线上两个点电荷的电场叠加（2026-12-31）

新增草稿专题 `senior-two-point-charge-electric-field-superposition`，仅研究真空中同一直线上的两静止点电荷，q₁ 在左、q₂ 在右，场点 P 严格位于两者之间；从 q₁ 指向 q₂ 取 +x。以 `E₁ₓ=kₑq₁/r₁²`、`E₂ₓ=−kₑq₂/r₂²` 和 `Eₓ=E₁ₓ+E₂ₓ` 进行带符号叠加，结果正向右、负向左、零合场方向无定义。默认 `+2 μC、+1 μC、20 cm、40 cm` 得 `Eₓ≈393205.39 N/C` 向右；等量同号且等距抵消，等量异号且等距两贡献同向。控件范围为电荷 `−5…+5 μC`（步长 1 μC）、距离 `10…60 cm`（步长 10 cm），先换算至 SI；不扩展到两源外场点、二维/三维分量、连续电荷、介质或运动电荷。参考 [OpenStax《University Physics Volume 2》§5.4](https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field) 与 [《College Physics 2e》§18.5](https://openstax.org/books/college-physics-2e/pages/18-5-electric-field-lines-multiple-charges)。主题保持 `draft`、`lastReviewed=null`，课程映射与人工学科审核待完成。

本地验收：模型/动画定向 Vitest **15/15**；完整 Vitest **404 文件、2,430/2,430**；专题 Chromium **4/4**。根路径 Production 预览全站 Playwright 首轮 **769/897**，修正共享主题计数基线后重跑失败子集 **128/128**，全项累计通过。严格 TypeScript、**208** 条主题索引一致性检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **290** 个文件、**5,415,544 B**；专属动画 chunk `SeniorTwoPointChargeElectricFieldSuperpositionAnimation-nj8WD31h.js` 为 **7,351 B**，SHA-256 `120d805f4e78b05d991426cbd2566f3b9cdebbdb55904b4c1a08384bc5d4f1a0`。

**Production 与归档**：源码提交 `898a0d3b7ed7dd93b433c3a260df72a74f8ace98` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `721f9f7b-768c-4955-a2b6-dec355c9d714` 确认为 Production/main、来源 `898a0d3`；Wrangler 上传 **217** 个新文件、复用 **73** 个缓存文件。正式域[专题页](https://mathphysics-3d.pages.dev/#/topic/senior-two-point-charge-electric-field-superposition) 与[部署别名专题页](https://721f9f7b.mathphysics-3d.pages.dev/#/topic/senior-two-point-charge-electric-field-superposition)均通过默认读数、等量相消、异号同向叠加、公式阶段与 320px 键盘横向查看验收；pageerror 与失败请求为 **0**。两域全部 **290** 个构建文件共 **580/580** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项与本地一致。Wrangler 提示工作树有未提交文件；仅 `.wrangler/` 与 pnpm 生成文件未纳入提交，部署记录来源仍为 `898a0d3`。Production 构建保留既有 Zod 注释位置提示及超过 500 kB 的 3D 分块警告。

ZIP `/workspace/mathphysics-3d-two-point-charge-electric-field-superposition-root-2026-12-31.zip` 含 **290** 个文件、**2,210,236 B**，逐项与 `dist` 一致；SHA-256 `0f2bbd8b379beee3c9c227a769dbe3386228afea88b46c1d20b17dd399455d42`。ZIP 仅作归档，实际发布内容为根路径 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `bf44400e255b8d5a3eb40f2efd773c78aad01533cf93f64308b9ff268d231e3b` |
| `assets/index-BQMElmEM.js` | 605,527 B | `a93f0341575aa6d627293196d4c5d079a0202b68588435149604789d8a395d88` |
| `assets/index-CHZK67kQ.css` | 199,446 B | `da788d2704bd5856fb8df8fc2b7969abda7fa7bc832f64ffb12878a960e93c97` |
| `assets/TopicPage-C5u_cdtR.js` | 92,348 B | `ac0472bab3da526945b7a92350c2e62212ec89efc087509dceecdcf23b62850c` |
| `assets/SeniorTwoPointChargeElectricFieldSuperpositionAnimation-nj8WD31h.js` | 7,351 B | `120d805f4e78b05d991426cbd2566f3b9cdebbdb55904b4c1a08384bc5d4f1a0` |

## 高中物理：单个静止点电荷的电场（2026-12-31）

新增 `senior-point-charge-electric-field` 草稿专题，只讨论单个静止点电荷在 `r>0` 处的电场：`E⃗=kₑ(Q/r²)r̂`、`E=kₑ|Q|/r²`，其中 `r̂` 从源电荷指向场点。方向按正试探电荷受力定义：`Q>0` 向外、`Q<0` 向内；`Q=0` 时场强为零且方向无定义，`r=0` 不属于定义域。SI 模型默认 `Q=+2 μC、r=30 cm`，得 `E≈199723.37 N/C`；距离加倍后场强为四分之一。范围不含多源叠加、连续电荷分布或运动电荷。来源：[OpenStax《College Physics 2e》§18.4](https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited) 与 [《University Physics Volume 2》§5.4](https://openstax.org/books/university-physics-volume-2/pages/5-4-electric-field)；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型/动画定向 Vitest **16/16**；完整 Vitest **402 文件、2,414/2,414**；点电荷专题 Chromium **4/4**、延迟加载布局专项 **3/3**，根路径 Production 预览全站 Chromium **893/893**。严格 TypeScript、**207** 条主题索引生成/一致性检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **289** 个文件、**5,400,774 B**；专属动画 chunk `SeniorPointChargeElectricFieldAnimation-DPW_hgpA.js` 为 **6,802 B**，SHA-256 `350cbf789d0623287412c91e76f0527453d8eef98a5a5822448d170843c28795`。

**Production 与归档**：源码提交 `7a6c337576544b922ac5199fafc20905b650be91` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `4045645a-d574-48fa-9fa1-79a816b88d6d` 确认为 Production/main、来源 `7a6c337`；Wrangler 上传 **217** 个文件、复用 **72** 个缓存文件。正式域 [点电荷专题页](https://mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-field) 与[部署别名专题页](https://4045645a.mathphysics-3d.pages.dev/#/topic/senior-point-charge-electric-field) 的点电荷与延迟加载布局 Chromium 各 **7/7**。两域全部 **289** 个 `dist` 文件共 **578/578** 次浏览器请求均 HTTP 200，响应字节数与 SHA-256 全部逐项匹配。

ZIP `/workspace/mathphysics-3d-senior-point-charge-electric-field-root-2026-12-31.zip` 含 **289** 个文件、**2,225,660 B**，逐文件匹配 `dist`，SHA-256 `a15b20f509cf1ca4286d815efa654d4959e945e299a5cdcd93dde5fc91d1cd6d`；ZIP 仅作归档，发布内容为 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `bf0442cafb9d108fed8a797012757d396085c489228cfb10d810cd9424ba2092` |
| `assets/index-DhUbcAHb.js` | 603,938 B | `574b8e4b987954e37e280457662d6d5eb88cb36923167b79d81a3dd9d5c82cc2` |
| `assets/index-CHZK67kQ.css` | 199,446 B | `da788d2704bd5856fb8df8fc2b7969abda7fa7bc832f64ffb12878a960e93c97` |
| `assets/SeniorPointChargeElectricFieldAnimation-DPW_hgpA.js` | 6,802 B | `350cbf789d0623287412c91e76f0527453d8eef98a5a5822448d170843c28795` |

## 高中物理：理想平行板间电场能量密度（2026-12-31）

新增独立草稿专题 `senior-parallel-plate-field-energy-density`，范围为真空理想平行板间均匀电场、忽略边缘效应；由 `E=V/d`、`u_E=½ε₀E²` 与 `U=u_EAd=½CV²` 串联电场强度、能量密度、板间体积和总场能。纯模型使用 SI 单位并以 `½CV²` 交叉核对；专属懒加载 SVG 随 `A、d、V` 控件同步显示数值，默认 `A=0.1 m²、d=1 mm、V=10 V`。不涵盖介质、边缘场、击穿、漏电或电路暂态。参考 [OpenStax College Physics 2e §19.5](https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics) 和 [OpenStax University Physics Volume 2 §8.3](https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor)；主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **398 文件、2,383/2,383**；全站根路径 Production 预览 Playwright **885/885**；严格 TypeScript、**205** 条主题索引检查、`git diff --check` 和 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **286** 个文件、**5,374,790 B**；专题动画 chunk `SeniorParallelPlateFieldEnergyDensityAnimation-B-hZ7tjs.js` 为 **5,884 B**，SHA-256 `abfa84aca877c06028a90a47695ba3e10d1ad12024708478dcc76a0b3a06ea68`。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：源码提交 `b9f3d498faaae0d86fc0b03eb66c27f8d6fa2fce` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `75a6b20f-0a3d-4f02-b880-929c5a246655` 确认为 Production/main、来源 `b9f3d49`。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/senior-parallel-plate-field-energy-density) 与[部署别名专题页](https://75a6b20f.mathphysics-3d.pages.dev/#/topic/senior-parallel-plate-field-energy-density) 的 Chromium 专题验收各 **4/4**；两域全部 **286** 个 `dist` 文件共 **572/572** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地，页面错误和失败请求均为 **0**。

ZIP `/workspace/mathphysics-3d-senior-parallel-plate-field-energy-density-root-2026-12-31.zip` 含 **286** 个文件、**2,199,251 B**，逐文件匹配 `dist`，SHA-256 `265e41ce49b5b5762c920094f3f396c58c5bb97664f5a2e2339c0a85cbe19d4a`；ZIP 仅作归档，发布内容为 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `4787daefb32f7b257245d95e3e2db4e1e45eda26ce9f8e4c7d043fe6a6d41c94` |
| `assets/index-GH2ubfcC.js` | 601,226 B | `882052efbc898664e3889cb9521dfb870e9c1f94bf4f3053faa5f0b9663a1ca2` |
| `assets/index-CHZK67kQ.css` | 199,446 B | `da788d2704bd5856fb8df8fc2b7969abda7fa7bc832f64ffb12878a960e93c97` |
| `assets/TopicPage-CsXDpe30.js` | 91,655 B | `6dc784cac6b4c8fc97cb9652556e0e302c520de6a3b3606dd717977cecadf604` |
| `assets/SeniorParallelPlateFieldEnergyDensityAnimation-B-hZ7tjs.js` | 5,884 B | `abfa84aca877c06028a90a47695ba3e10d1ad12024708478dcc76a0b3a06ea68` |

## 高中物理：库仑定律——同一直线上两个点电荷的作用力（2026-12-31）

新增专题 `senior-coulombs-law-point-charges`，只讨论真空中同一直线上两个静止点电荷：力的大小 `F=kₑ|q₁q₂|/r²`，`kₑ=8.9875517923×10⁹ N·m²/C²`；同号相斥、异号相吸，两个作用力等大反向。任一电荷为零时力为零且方向无定义。控件范围 `q₁、q₂∈[−5,+5] μC`（步长 1 μC）、`r∈[10,100] cm`（步长 10 cm），内部换算为 SI。默认 `+2 μC、−3 μC、30 cm`，得 `F≈0.5991701195 N`。不扩展到多电荷叠加、连续电荷分布、介质、运动电荷或辐射；主题保持 `draft`、`lastReviewed=null`。公式与作用力方向参照 [OpenStax《College Physics 2e》§18.3](https://openstax.org/books/college-physics-2e/pages/18-3-coulombs-law) 和 [《University Physics Volume 2》§5.3](https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law)。

本地验收：模型与动画 Vitest **13/13**、专题 Chromium **4/4**；完整 Vitest **400 文件、2,397/2,397**；根路径 Production 预览全站 Playwright **889/889**；严格 TypeScript、**206** 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **287** 个文件、**5,386,961 B**，专属动画 chunk **6,370 B**。构建保留既有 Zod 源码注释提示与约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：源码提交 `03a5ae09e1670a7ad9d4df7154fb9db9633805b8` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `2ea504de-f321-48d1-9c51-b650364f3e54` 确认为 Production/main、来源 `03a5ae0`。正式域 [专题页](https://mathphysics-3d.pages.dev/#/topic/senior-coulombs-law-point-charges) 与[本次部署别名专题页](https://2ea504de.mathphysics-3d.pages.dev/#/topic/senior-coulombs-law-point-charges) 的 Chromium 专项各 **4/4**；正式域和部署别名全部 **287** 个 `dist` 文件共 **574/574** 次 GET 均 HTTP 200，大小与 SHA-256 逐项匹配本地；两域 pageerror、失败请求和非 2xx 响应均为 **0**。ZIP `/workspace/mathphysics-3d-senior-coulombs-law-root-2026-12-31.zip` 含 **287** 个文件、**2,200,822 B**，逐文件匹配 `dist`，SHA-256 `14e2c1cdc798f307868c51fdae01178a880c671357a66936c33cf76741c7146b`；ZIP 仅作归档，发布内容为 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `154b5d6fea3436add8791b31821177da800dd8b813a70c8aff8b449b8769d695` |
| `assets/index-BOB2dXRk.js` | 602,462 B | `38cb8f08cc3c5690591f198e21406070760272846ed90589827349920218a737` |
| `assets/index-CHZK67kQ.css` | 199,446 B | `da788d2704bd5856fb8df8fc2b7969abda7fa7bc832f64ffb12878a960e93c97` |
| `assets/TopicPage-ChwWyz5o.js` | 91,825 B | `22ae3b75b6347a27b9018ddec0f7eef2e1e53f6e77ca7ff3a38fb7151e9e0abb` |
| `assets/SeniorCoulombsLawAnimation-DhXDcxaA.js` | 6,370 B | `f5ed2598f803b430856d1affffb6b700ee33d8f28e449097ba6b575ed9db967e` |


## 初中数学：平行四边形的对边相等：对角线与 ASA 全等证明（2026-12-28）

新增 `junior-parallelogram-opposite-sides`，仅实现平行四边形两组对边相等及其对角线 BD—内错角—公共边—ASA 证明。数据、纯几何模型和专属懒加载 SVG 已接入；交互范围只构造非退化平行四边形。明确排除逆命题、对角线/角性质、矩形/菱形判定、面积及其他四边形。概念参照 [K12 LibreTexts · Parallelograms](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/05%3A_Quadrilaterals_and_Polygons/5.09%3A_Parallelograms)，不据此推定中国教材年级或单元；主题为 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **395 文件、2370/2370**；全站根路径 Production 预览 Playwright **880/880**；平行四边形与骰子分布专项 **8/8**，其中骰子页 **320px** 无页面及推导卡横向溢出。严格 TypeScript、**204** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过；保留既有 Zod 源码注释提示与 **891.51 kB** Cuboid 分块警告。`dist` 共 **284** 个文件、**5,362,221 B**。

**Production 与归档**：源码提交 `c13eaa108285fa9d46e8c2a83e754cbe77186e5d` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `d6ca5a59-f898-4822-b6cb-916920c98ffe` 确认为 Production/main、来源 `c13eaa1`；Wrangler 上传 **214** 个新文件、复用 **70** 个。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/junior-parallelogram-opposite-sides) 与[部署别名专题页](https://d6ca5a59.mathphysics-3d.pages.dev/#/topic/junior-parallelogram-opposite-sides)的专题交互、320px 窄屏与骰子页检查均通过，页面错误 **0**。正式域和部署别名各对全部 **284** 个 `dist` 文件完成 **284/284** 次 HTTP 200 校验，共 **568/568** 次；响应字节数与 SHA-256 均逐项匹配本地。ZIP `/workspace/mathphysics-3d-junior-parallelogram-opposite-sides-root-2026-12-30.zip` 含 **284** 个文件、**2,192,239 B**，逐文件匹配 `dist`，SHA-256 `b647738eafe2e8154f4b8f692a0b368ea9e025bfc8a6dd7a1151cf97ad0fe55c`；ZIP 仅用于归档，发布内容为 `dist`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `3979de95494be317dfd5228fbfc696c0a16fb414df2237969e0215346dde49c4` |
| `assets/index-BdHKt7OU.js` | 599,958 B | `8fa15aead7af948e1de64c7404ca84aee01427b7798196c2b0dd9740602c274e` |
| `assets/index-Bt--UVzM.css` | 199,194 B | `7b99358c5e68690bb0d8e23fda18ece8f4a02dfa5c1515bdec183095effaf3e4` |
| `assets/TopicPage-zdj8E2XV.js` | 90,707 B | `7833d9f0d0c6feebe15f900f46c99df8605503727294ce349dadb050c6327e3c` |
| `assets/topic-ROW-Svc6.js` | 95,979 B | `f171e987b3e9e558ba9fb94f4765bc5bd904038a252ad578d768117ff3153ff6` |
| `assets/topics-CGPfMRQ8.js` | 86,745 B | `3e38e45da5a5053d94ae0066646f41038b15e14b8026a497d1e1ca3de1782671` |
| `assets/JuniorParallelogramOppositeSidesAnimation-nyf4Z24c.js` | 7,227 B | `7ae564e561ed77d77e211c7fa6cf1733be3b3545a292fc3ec20c963fc2aaa5b3` |

## 初中数学：圆的切线性质——切线在切点处垂直于半径（2026-12-21）

新增 `junior-circle-tangent-radius-perpendicular`，严格限定为圆 O 在 T 点的切线 ℓ 满足 `OT⊥ℓ`、夹角 90°。几何模型取 `T=(r cosθ,r sinθ)`、`uℓ=(−sinθ,cosθ)` 并检查 `OT·uℓ=0`；交互范围 `r∈[3,6] cm`、`θ∈[30°,150°]`，默认 `r=5 cm、θ=60°`。专属懒加载 SVG 三阶段展示取切点、过 T 作切线并连半径、显示垂直和 90°。不扩展逆命题、两条切线段关系或其他圆性质。概念参考 [K12 LibreTexts · Tangent Lines](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines) 与 [Texas Instruments Education · Geometry: Tangents to a Circle](https://education.ti.com/en/timathnspired/us/detail?id=781A8E99FD1843E19F448C7AF38667CA&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB)，仅用于概念核对，不代表已完成中国教材映射。主题保持 `draft`、`lastReviewed=null`，人工学科审核与教材映射待完成。

本地验收：专题定向 Vitest **5 文件、59/59**；完整 Vitest **391 文件、2341/2341**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **873/873**（4 workers）；严格 TypeScript、**202** 条主题索引生成/一致性检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **282** 个文件、**5,335,047 B**，专属动画块 **5,288 B**。构建保留项目已有 Zod 源码注释提示与约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：源码提交 `752550eb5257a2ba99f09e3dc4bccffd961690c0` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `2de22c8e-95b2-49ea-bd16-e62465f5dc9c` 确认为 Production/main、来源 `752550e`；Wrangler 上传 **212** 个新文件、复用 **70** 个。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/junior-circle-tangent-radius-perpendicular) 与[部署别名专题页](https://2de22c8e.mathphysics-3d.pages.dev/#/topic/junior-circle-tangent-radius-perpendicular) 的 Chromium 交互各 **3/3**；两域全部 **282** 个 `dist` 文件共 **564/564** 次浏览器请求均 HTTP 200，响应大小与 SHA-256 和本地逐项一致。ZIP `/workspace/mathphysics-3d-junior-circle-tangent-radius-perpendicular-root-2026-12-21.zip` 含 **282** 个文件、**2,183,039 B**，逐文件匹配 `dist`，SHA-256 `fbbe038595dcea68774d90225f08a4a5397756f4c94e1b18691c79294e6bb89b`；ZIP 仅供归档，发布内容为 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `4a3b1ff2f406b08d91d2b60826e73945130decb4ab01e8d65d36770d96a8c957` |
| `assets/index-CA66OMk3.js` | 597,203 B | `c41a936f1b7176f223aa74fdb94fcba61be3d43b38bd7ff233b5316444f41347` |
| `assets/index-CoQz8gR7.css` | 198,502 B | `14760fca6a4845019c01a93b6f5957da7b56fabc6b3c4912db009ef77071cf08` |
| `assets/TopicPage-C9Zsyl17.js` | 90,277 B | `93cee282543df7eca3665344296db0f39f886328b72c8ab7866940ec84bd3ae0` |
| `assets/topic-DVW7Qybd.js` | 95,902 B | `2e0d16a52be35f1564676f1cb51f022ef9988ffb39cb6fadb8684231d4e90805` |
| `assets/topics-CRWqzFA7.js` | 78,452 B | `e007e7c8c3d02588b4c02d5c196516819ae9da8aba6123765eca8c37da44cb6c` |
| `assets/JuniorCircleTangentRadiusPerpendicularAnimation-B4wo5440.js` | 5,288 B | `d87979bd3fa9db73a264e569282bed37d21e5dbd2d8a06c0f0c0f64b45c97387` |

## 初中数学：圆外一点引两条切线段相等（2026-12-26）

新增草稿主题 `junior-circle-tangent-segments-equal`，范围限定为同一圆外一点 P 引出的两条切线段 PA、PB。因 OA=OB=r、OA⊥PA、OB⊥PB，且 OP 是两个直角三角形的公共斜边，△OAP≅△OBP（HL/RHS），因此 PA=PB。长度 `PA=PB=√(OP²−r²)`。有限参数为 `r=2–6 cm`、`δ=OP−r=1–4 cm`；默认 `r=3、δ=2、OP=5`，两段切线各长 4 cm。专属三阶段 SVG 展示圆外点、两切线与垂直半径、HL/RHS 全等。不含逆命题、割线、圆幂或两圆公切线；保持 `draft`、`lastReviewed=null`，人工学科审核待完成。

概念来源：[K12 LibreTexts · Tangent Lines](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/06%3A_Circles/6.18%3A_Tangent_Lines)、[Mathematics LibreTexts · Tangents to the Circle §7.3](https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.03%3A_Tangents_to_the_Circle)、[CK-12 FlexBooks · Tangent Lines](https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/9.2/primary/lesson/tangent-lines-bsc-geom/)，仅用于数学关系与证明方法核对，不用于推定中国教材映射。

本地验收：本专题模型/动画/数据定向回归 **56/56**（模型与动画单测 **12/12**）；完整 Vitest **393 文件、2355/2355**；专题 Chromium **3/3**。根路径 Production 预览全站 Chromium **872/876**（4 workers）；另外 4 个非本专题失败用例在单 worker 下复测 **4/4**。严格 TypeScript、**203** 条主题索引生成/一致性检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。`dist` 共 **283** 个文件、**5,348,882 B**；专属动画块 **7,646 B**。保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：专题源码提交 `cd15de4` 随公式修复构建提交 `694ee777523bf3b328fe9f1c352c143b7da2b3c1` 一并发布。Cloudflare Pages 部署 `be982f02-9c1b-4450-8716-a4a0ddf9af07` 为 Production/main、来源 `694ee77`；正式域与[部署别名](https://be982f02.mathphysics-3d.pages.dev/#/topic/junior-circle-tangent-segments-equal)专题 Chromium 各 **3/3**。构建归档和逐项资源验证见下节；仍保留历史全站 E2E **872/876** 与四项复测 **4/4** 的原始结果。

## 基础公式显示修复与 Production 归档（2026-12-28）

长公式容器改为局部横向滚动，详情公式可键盘聚焦；修正混联电路、胡克定律、两骰点数和首次正面几何分布的 LaTeX 字符串转义，更新 **203** 条结构化主题索引。本地完整 Vitest **393 文件、2357/2357**；根路径生产预览公式专项 **1/1**，既有 `next-content.pw.ts` **9/9**；严格 TypeScript、根路径 Production 构建和主题索引检查通过。

源码提交 `694ee777523bf3b328fe9f1c352c143b7da2b3c1` 已推送公开 `main`；Cloudflare Pages 部署 `be982f02-9c1b-4450-8716-a4a0ddf9af07` 为 Production/main、来源 `694ee77`，上传 **213** 个新文件并复用 **70** 个。正式域 https://mathphysics-3d.pages.dev 与[部署别名](https://be982f02.mathphysics-3d.pages.dev)的公式 Chromium 专项各 **5/5 项检查通过**；两域各 **283/283** 个构建文件通过 Playwright API 请求校验，共 **566/566** 响应 HTTP 200，字节数和 SHA-256 与本地一致、无重试。

根路径 `dist` 含 **283** 文件、**5,349,352 B**。ZIP `/workspace/mathphysics-3d-formula-fix-root-694ee77.zip` 为 **2,187,636 B**，与 `dist` 逐文件一致，SHA-256 `6fa49bf8c1701afb1f335a19e92e72458777e3d47ae3949f20f91d2a3e2a3395`；ZIP 仅用于归档，发布内容是 `dist`。

| 关键资源 | SHA-256（本地及两域一致） |
| --- | --- |
| `index.html` | `5dcb02e4f47e5ed4b4b69674486fcb29ec7005f0c6c597a1b74b23ebf3552eed` |
| `assets/index-pR9D4zaP.js` | `8b159f87bd1566bc8c2ee6b811a5d16700489b280e76af3eeeca5d281b0e905e` |
| `assets/index-Bj8IQ6VO.css` | `dc91ca4e76032b8c2df23cb5ae1eb8ecbecc525c2a208db5602fae66e1a6df48` |
| `assets/TopicPage-Pc4b3x66.js` | `c799b395f88d22d927b6af7ab76c52b9b263300069ae093d33599ef1b9897450` |

## 初中数学：垂径定理——圆心垂线平分弦（2026-12-21）

新增 `junior-perpendicular-chord-bisector`：在同一圆 O 中，直径 OM 垂直弦 AB 于 M，则 `AM=MB`。令 `r=OA=OB`、`d=OM`、`h=AM=MB`，有 `h²+d²=r²`、`h=√(r²−d²)`、`AB=2h`。交互范围 `r∈[3,6] cm`、`ρ=d/r∈[0.1,0.8]`，默认 `r=5,d=3,h=4,AB=8`；练习 `r=5,d=4`，求得弦长 6 cm。专属三阶段 SVG 以两个直角三角形的斜边—直角边全等（RHS）说明垂径平分弦，并以勾股关系计算半弦长。不扩展到弧平分、逆命题、切线、割线、相交弦或圆周角；主题保持 `draft`、`lastReviewed=null`，不声称已完成教材映射或人工学科审核。概念依据 [LibreTexts · Elementary College Geometry §7.02](https://math.libretexts.org/Bookshelves/Geometry/Elementary_College_Geometry_(Africk)/07%3A_Regular_Polygons_and_Circles/7.02%3A_Circles) 与 [Texas Instruments Education · Geometry: Chords of a Circle](https://education.ti.com/en/timathnspired/us/detail?id=4A7753BDF5514E25A169AFA465EC1FBE&sa=71A40A9FD9E84937B8C6A8A4B4195B58&t=6BE0FB24FE4348FD912CB3ADC4A038FB)，仅用于概念核对。

本地验收：模型/动画/数据定向 **31/31**；完整 Vitest **389 个文件、2322/2322**；专题 Chromium **3/3**；全站根路径 Production 预览 Chromium **870/870**；严格 TypeScript、**201** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。构建保留既有 Cuboid **891.51 kB** 分块警告。`dist` 共 **281** 个文件、**5,323,509 B**。

**Production 与归档**：源码提交 `30189d4557f3f88321d5073e82db8180008b682e` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `92189afb-071d-4c1c-9e8e-28b678dd91c3` 为 Production/main、来源 `30189d4`；Wrangler 上传 **210** 个新文件、复用 **71** 个。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/junior-perpendicular-chord-bisector) 与[部署别名专题页](https://92189afb.mathphysics-3d.pages.dev/#/topic/junior-perpendicular-chord-bisector) 的交互核验均通过：默认定理与草稿/来源、参数联动与练习、320px 键盘横向滚动及深链刷新；无页面错误。两域对全部 **281** 个 `dist` 文件共 **562/562** 次浏览器请求均 HTTP 200，响应字节数及 SHA-256 与本地逐项一致。ZIP `/tmp/mathphysics-3d-junior-perpendicular-chord-bisector-root-2026-12-21.zip` 含 **281** 个文件、**2,179,297 B**，逐文件匹配 `dist`，SHA-256 `cb4f575c4fcc4b58e5f27bd9d7d23e1d8b7ada24ea45ec9ac8c73527823d8c95`；ZIP 仅作本地归档，发布内容为 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `02070c4d7a535f6672d0ca32b99e0e1fd898a6539359334dc15c3b65c4a95cdf` |
| `assets/index-xI6Iw0JG.js` | 595,817 B | `43c1622c37670c6060aae5fe7589ffaec96eda7504cd7407fca061a5bfbce514` |
| `assets/index-C6Jo3I1x.css` | 198,262 B | `e6730bb98828a33f665236548f44116c3bf63aac08d1c6e7f6c30f6082955779` |
| `assets/TopicPage-OLF5GBx_.js` | 89,215 B | `a1ec7c966c51c782a947c8318d058af00c7badea5a4768e3051998eaf00b1409` |
| `assets/topic-Xi0npHcX.js` | 95,857 B | `0cf7bc958a5964194bb1aca3d41ddedf84005596bb3239e0775508d025c8154f` |
| `assets/topics-D40A60ix.js` | 74,935 B | `0177676cb084f8dc34538da20fc2e5dc7483c8fb6209a216286193a7cf60ae4c` |
| `assets/JuniorPerpendicularChordBisectorAnimation-BN4jdkgM.js` | 6,069 B | `a238b52dea2ffe7fbe8c8aa6acee33d990f8f94cad1c1ea073827443eafee90b` |

## 初中数学：同圆中圆周角与圆心角的关系（2026-12-21）

新增 `junior-inscribed-central-angle`：仅讨论同圆 O 中圆心角 θ 与其所对小弧 AB，以及该小弧在 AB 优弧内所对的圆周角 C；A、B 关于过 O 的水平中心线对称，故 `∠ACB=θ/2=½∠AOB`。θ 控件范围 `40°–160°`，C 的圆周位置 `140°–220°`，步长均为 1°；默认 θ=80°、C=180°。专属三阶段懒加载 SVG 说明弧与角的关系。不涵盖 C 在小弧、直径/半圆特例、切线、圆内外角、内接四边形或一般证明。数学概念来源为 [K12 LibreTexts · Inscribed Angles in Circles](https://k12.libretexts.org/Bookshelves/Mathematics/Geometry/6%3A_Circles/6.14%3A_Inscribed_Angles_in_Circles)，不据此推定中国教材映射。主题保持 `draft`、`lastReviewed=null`，待人工学科审核和教材映射。

本地验收：圆周角模型、动画、覆盖索引定向 Vitest **24/24**；完整 Vitest **387 个文件、2310/2310**；严格 TypeScript、**200** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本地专题 Chromium **3/3**。保留既有 Zod 注释提示与 **891.51 kB** 3D 分块警告。

**Production 与归档**：源码提交 `ae02303649af2d2539b8ac79241a9de8f38f2760` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `eeb737b1-6fe5-4fe5-a6e2-54b560483c51`，Wrangler 确认为 Production/main、来源 `ae02303`，上传 **210** 个新文件、复用 **70** 个缓存文件。正式域 [专题页](https://mathphysics-3d.pages.dev/#/topic/junior-inscribed-central-angle) 与部署别名 [专题页](https://eeb737b1.mathphysics-3d.pages.dev/#/topic/junior-inscribed-central-angle) 的 Chromium 各 **3/3**；两域全部 **280** 个构建文件共 **560/560** 次请求均 HTTP 200，响应字节数和 SHA-256 与本地 `dist` 逐项一致。`dist` 共 **280** 个文件、**5,311,951 B**。ZIP `/tmp/mathphysics-3d-junior-inscribed-central-angle-root-2026-12-21.zip` 含 **280** 个文件、**2,191,441 B**，逐文件与 `dist` 一致，SHA-256 `7403801ed5c67d764216e8b2d9f04f8830148535dc9d4d3c0fb94cba2fff8831`；ZIP 仅作本地归档，发布内容为 `dist`。

## 初中数学：锐角三角函数——直角三角形中的边比（2026-12-21）

新增 `junior-acute-angle-trigonometry`，范围限定为直角三角形中选定锐角 `0°<θ<90°` 的 `sin θ=对边/斜边`、`cos θ=邻边/斜边`、`tan θ=对边/邻边`，并说明 `tan θ=sin θ/cos θ`。控件仅展示 `15°–75°`、斜边 `2–8 cm`；默认 `36.87°`、`5 cm`，近似 `3:4:5`。专属懒加载 SVG 展示固定角度同比缩放时边比不变；不把有限控件范围当作完整定义域。参考 [OpenStax Algebra and Trigonometry 2e §7.2](https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-2-right-triangle-trigonometry) 与 [OpenStax Contemporary Mathematics §10.8](https://openstax.org/books/contemporary-mathematics/pages/10-8-right-triangle-trigonometry)。专题保持 `draft`、`lastReviewed=null`，待教材版本映射与人工学科审核。

本地验收：模型/动画/主题数据定向 Vitest **44/44**；完整 Vitest **383 个文件、2282/2282**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **861/861**（4 workers）；严格 TypeScript、**198** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。预览器与构建均使用根路径配置。`dist` 共 **278** 个文件、**5,288,500 B**；专属动画块 **6,033 B**（gzip **2.32 kB**）。保留既有 Zod 注释提示与 **891.51 kB** 3D 分块警告。

**Production 与归档**：源码提交 `a15782863854a9197a1ea5a2409e6ab24b941040` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `093e3731-00ef-42b4-8088-4c251baec116`，Wrangler 确认为 Production/main、来源 `a157828`，上传 **208** 个新文件、复用 **70** 个。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/junior-acute-angle-trigonometry) 与[本次部署别名专题页](https://093e3731.mathphysics-3d.pages.dev/#/topic/junior-acute-angle-trigonometry)的专题 Chromium 各 **3/3**；两域全部 **278** 个构建文件共 **556/556** 次浏览器请求均 HTTP 200，响应大小和 SHA-256 与本地 `dist` 逐项一致。ZIP `/tmp/mathphysics-3d-junior-acute-angle-trigonometry-root-2026-12-21.zip` 含 **278** 个文件、**2,166,432 B**，逐文件与 `dist` 一致，SHA-256 `593df7a0fdc581244a0fd58c00b0bd06cf1ce4116cf3666b74b0142f9d69d299`；ZIP 仅作本地归档，发布内容为 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `e9ca8a7918fc649d7cfc2aed48503443344b05d5b88f52a29ac5408a5c92741b` |
| `assets/index-BpgcMro-.js` | 591,615 B | `43142d36718082de57e1f44b380dd46357d93164d257590280528eee5a527f46` |
| `assets/index-DiV5kM81.css` | 197,920 B | `2af3d5281119fa2001843678270e135e0c4a97cd4f7220e57d034f453fd314db` |
| `assets/TopicPage-DxSgHFEe.js` | 88,444 B | `f0a5ca9ce986fd4ff1935a9ae61401262953b845912f6d190ae4e505158d5f6f` |
| `assets/topic-DegR0eWA.js` | 95,743 B | `a00988e047854a8f631b2e70befeea11e41cbe4ea4db0e80d8c1b6d262800705` |
| `assets/topics-mgUMQwr9.js` | 64,593 B | `755a3060d41c642efa3e987826e18c3eb0953ad9047849336921f5c71aea3b86` |
| `assets/JuniorAcuteAngleTrigonometryAnimation-BQgU4FrK.js` | 6,033 B | `5fe4312ec4145512c9c34562ac7adb4b0364c8afc78911faa30b6866d8151bd1` |

## 初中数学：全等三角形的对应元素识别（2026-12-21）

新增 `junior-congruent-triangle-correspondence`：以已知 `△ABC≅△DEF` 为前提，按顶点书写位置识别对应顶点、对应边和对应角，并说明对应边长及角度相等；用 SVG 重叠轮廓示意刚体移动后重合。不扩展到全等判定、证明、相似比例或应用题。数学来源为 [CK-12 Triangle Congruence Study Guide](https://www.ck12.org/studyguides/geometry/triangle-congruence-study-guide.html) 与 [CK-12 Congruent Figures](https://flexbooks.ck12.org/cbook/ck-12-cbse-maths-class-7-as-per-nep-2020-ii/section/1.1/primary/lesson/congruent-figures-27447903/)；这些来源不构成中国教材映射。主题保持 `draft`、`lastReviewed=null`，待人工学科审核。

本地验收：专题定向 Vitest **28/28**，完整 Vitest **385 个文件、2,292/2,292**，根路径 Production 预览 Chromium **864/864**；严格 TypeScript、199 条主题索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 为 **279** 个文件、**5,300,811 B**；专题动画 chunk **6,818 B**（gzip **2.62 KB**）。构建仍提示既有大分块（Cuboid **891.51 kB**、主入口 **593.32 kB**），与本专题独立；自动化验收不替代人工学科审核。

**Production 与归档：**源码提交 `615e08a717eb7764e698fc380c0b940f321e6f14` 已推送公开 `main`。Cloudflare Pages `mathphysics-3d` 部署 `311e9b17-2c73-49ae-8999-721d6ff11ba9` 为 Production/main、来源 `615e08a`，上传 **209** 个文件、复用 **70** 个。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/junior-congruent-triangle-correspondence) 与[部署别名专题页](https://311e9b17.mathphysics-3d.pages.dev/#/topic/junior-congruent-triangle-correspondence) 的 Chromium 交互各 **3/3**；两域全部 **279** 个构建文件共 **558/558** 次浏览器请求均 HTTP 200，响应大小和 SHA-256 与本地 `dist` 逐项一致。ZIP `/tmp/mathphysics-3d-junior-congruent-triangle-correspondence-root-2026-12-21.zip` 含 **279** 个文件、**2,170,961 B**，逐文件匹配 `dist`，SHA-256 `bcd989126d25a4562ccf82669cb35a1ffdedd8204a08a4a771b064aa78b0bbef`；ZIP 只用于归档，实际发布的是 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `6773e6a86f64bb96c4cee969f796399466288ca6afb84ca082d43d2faf991dd3` |
| `assets/index-Du2DVcCN.js` | 593,319 B | `4ae4c007d0efb17313c040b5f3e29ef8f5a3ff4a23fea759540d56b9990b195a` |
| `assets/index-CPEzSzWw.css` | 198,142 B | `6fff6d641c51134b24487a41ffd9a417e8b114ff9d8c49920755c30b76de7639` |
| `assets/TopicPage-9Z0EXmvH.js` | 88,721 B | `69d79e5266e895448acc09bc2d314d481ab4ae2b584094d9746c225cca5f2b5a` |
| `assets/topic-BRVwqHiN.js` | 95,786 B | `e9f56000414eff9425e9cad477bab655ab9531949d47c1e279c4f829c09c4825` |
| `assets/JuniorCongruentTriangleCorrespondenceAnimation-CeYx9890.js` | 6,818 B | `373b634885d2c87e5fe3b30bf4a5a772a5b0c842b88a7d5a377df684e7ac7eec` |

## 初中数学：反比例函数 y=k/x 的图像与象限（2026-12-21）

新增 `junior-inverse-proportional-function`：专属懒加载 SVG 真实联动 `k`、非零 `x`、对应点、象限和两支图像；明确 `k>0` 对应第一/第三象限，`k<0` 对应第二/第四象限，坐标轴为渐近线且图形不相交。仅提供有限非零整数示例，不把控件范围当作数学定义域，不扩展一般有理函数或应用题解析器；参考 [OpenStax College Algebra 2e §5.8](https://openstax.org/books/college-algebra-2e/pages/5-8-modeling-using-variation) 的 inverse variation。专题保持 `draft`、`lastReviewed=null`。

本地验收：模型/动画定向 Vitest 9/9；全量 Vitest 379 个文件、2254/2254；根路径 Production 预览全站 Chromium 855/855；严格 TypeScript、196 条主题索引检查、`git diff --check` 与根路径 Production 构建通过。构建保留既有 Zod 注释提示及 891.51 kB 3D 分块警告。

公开 `main` 源码提交 `8fc3f7480ff33e9d9c3a0d9f22cc57d6ca328a27` 已 fetch 核对；Cloudflare Pages `mathphysics-3d` Production/main 部署 `041c5d8e-b207-497d-a0a7-ad1d5649f983`，来源 `8fc3f74`。正式站 [专题页](https://mathphysics-3d.pages.dev/#/topic/junior-inverse-proportional-function) 与[本次部署别名](https://041c5d8e.mathphysics-3d.pages.dev/#/topic/junior-inverse-proportional-function) 各完成 3/3 专题交互验收，320px 窄屏无页面横向溢出；两域全部 276 个 dist 文件共 552/552 次浏览器请求均为 HTTP 200，大小与 SHA-256 全部匹配。归档 ZIP `/tmp/mathphysics-3d-junior-inverse-proportional-function-root-2026-12-21.zip` 共 276 个文件、2,175,532 B，SHA-256 `4f57eb833295949f48eecef2a746cdac5fd862067982d895911fd759b1a71547`，归档内容逐文件与 dist 一致。

## 初中数学：相似三角形对应边比例求未知边（2026-12-21）

新增 `junior-similar-triangle-proportions`：仅在已知相似且顶点顺序明确时按 `A↔D、B↔E、C↔F` 对应边列比例并求未知边。固定 3:4:5 小三角形，缩放系数 `λ∈{1/2,1,3/2,2}`；默认 `λ=3/2`、`AB=4、BC=3、AC=5`，对应 `DE=6、EF=x=4.5、DF=7.5`，列 `4/6=3/x`、交叉相乘 `4x=18`。练习 `AB=5、DE=10、BC=3`，求 `EF=6`。不讲相似判定、面积/体积比或应用题；来源为 [OpenStax Contemporary Mathematics §10.3 · Triangles](https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles) 与 [OpenStax Elementary Algebra 2e §8.7](https://openstax.org/books/elementary-algebra-2e/pages/8-7-solve-proportion-and-similar-figure-applications)。主题保持 `draft`、`lastReviewed=null`，待教材映射与人工学科审核。

本地验收：模型/动画/数据定向 Vitest **44/44**；完整 Vitest **381 文件、2269/2269**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **858/858**（4 workers、无重试）；严格 TypeScript、**197** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` Production 构建通过。预览器启动需同时设置根路径 base，避免跳转到仓库子路径。`dist` **277** 个文件、**5,275,639 B**；专属动画块 **4,928 B**。保留既有 Zod 注释提示与 891.51 kB Cuboid 分块警告。

**Production 与归档**：源码提交 `94362aeeefdb5d3acaa634c7480c7bf01df778f0` 已推送并核对公开 `main`。Cloudflare Pages `mathphysics-3d` 部署 `72a213c6-dba9-4b7f-9717-4baa9934c412`，Wrangler 确认为 Production/main、来源 `94362ae`。[正式站专题页](https://mathphysics-3d.pages.dev/#/topic/junior-similar-triangle-proportions) 与[部署别名专题页](https://72a213c6.mathphysics-3d.pages.dev/#/topic/junior-similar-triangle-proportions) 的 Chromium 各 **3/3**；320px 窄屏无页面横向溢出。两域全部 **277** 个 `dist` 文件共 **554/554** 次浏览器请求均为 HTTP 200，响应大小与 SHA-256 全部逐项匹配。ZIP `/tmp/mathphysics-3d-junior-similar-triangle-proportions-root-2026-12-21.zip` 共 **277** 个文件、**2,179,203 B**，逐文件与 `dist` 一致，SHA-256 `07614bccf534abc007caf95f0155897145cbb9e74b25c43a1d3ecf39106a1d62`；ZIP 仅作本地归档，发布的是 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `678eb98d236049f4d1343df46c7b3358add3b901adb6e671645e36b656b4b1cf` |
| `assets/index-B_MX2ZUw.js` | 589,927 B | `a77d061c6afe4b69da8e9f9ea31855320baeeafb7921f07f0c7cd2024b07cf26` |
| `assets/index-D-DHuKdl.css` | 197,716 B | `b095563c053e7816e106d97e0a113929614968d1b38124de2ba399536a0c2006` |
| `assets/JuniorSimilarTriangleProportionsAnimation-Cp4LBLe6.js` | 4,928 B | `945078c22f8bfc06d90fa608dcafc3b5c3f281fed2231f0c2d9c0f9d99d123a5` |

## 初中数学：二元一次方程组的消元法（2026-12-21）

新增 `junior-linear-system-elimination`：对有限参数族 `ax+y=u`、`x−ky=v`，将第一式同乘 `k` 后相加消去 `y`，解出 `x=(ku+v)/(ak+1)`，再回代求 `y=(u−av)/(ak+1)` 并检验两式。`a,k∈{1,2,3,4}`，`u,v∈[−6,12]` 整数；`ak+1>0` 只保证该参数族唯一解。默认解 `(4,−1)`，练习 `(4,−2)`，支持精确分数。七步 SVG 讲解不扩展到其他解法或无解/多解分类；专题保持 `draft`、`lastReviewed=null`，待人工学科审核。方法依据 [OpenStax Elementary Algebra 2e §5.3](https://openstax.org/books/elementary-algebra-2e/pages/5-3-solve-systems-of-equations-by-elimination)。

本地验收：模型/动画/内容定向 Vitest **27/27**，完整 Vitest **377 文件、2244/2244**；专题 Chromium **3/3**，根路径 Production 预览全站 Chromium **852/852**；严格 TypeScript、**195** 条索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **275** 个文件、**5,255,396 B**，专属动画块 **4,861 B**。保留既有 Zod 注释提示和 Cuboid 分块警告。

**Production 与归档**：源码提交 `8c6b223fc8d901248223073dc2068ce83af34b29` 已推送并 fetch 核对公开 `main`。Cloudflare Pages `mathphysics-3d` 部署 `59c1c5bc-b9f6-4737-9d1e-14be841e2336`，Wrangler 确认为 Production/main、来源 `8c6b223`；上传 **205** 个新文件、复用 **70** 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://59c1c5bc.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**；两域全部 **275** 个构建文件共 **550/550** 次浏览器请求均 HTTP 200，大小与 SHA-256 和本地 `dist` 一致。本地 ZIP `/tmp/mathphysics-3d-junior-linear-system-elimination-root-2026-12-21.zip` 含 **275** 个文件、**2,155,589 B**，逐文件匹配 `dist`，SHA-256 `accff9c20008b4789ee9aae280e4dae3496d46607ed6e73349944752848c16e1`；ZIP 仅供本地归档，发布的是 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `409651a941264673510288e037a1476f10d3a450ebdc4ea7e7f07f773fd98e70` |
| `assets/index-DnZNzBnN.js` | 587,533 B | `90f6725f654017a7c41ee75110f342b96dd597915ac0b7f94d5d137977771649` |
| `assets/index-DvqmV2e-.css` | 197,408 B | `63a9e47ff56ce76f41dc81b86a2520fd90191b4ca0f1d78fa65adc33bb79981b` |
| `assets/JuniorLinearSystemEliminationAnimation-Ci79L4RU.js` | 4,861 B | `e77de2b05185188071991293356c8a6d81c86bd37286c3ac7819f23ccb2b5fef` |

## 初中数学：数字系数一元一次不等式与数轴解集（2026-12-21）

新增 `junior-linear-inequality`，范围限定为数字系数单个一元一次不等式 `ax+b⋈c`（`a≠0`）：同减常数项后同除系数，除数为负时反转关系符；严格/非严格关系分别用空心/实心端点，化简后的关系决定左/右射线。端点以约分有理数表示。默认 `−2x+2<6→x>−2`，练习 `3x−5≤7→x≤4`。控件仅作有限演示：`a∈{−3,−2,−1,1,2,3}`、`b,c∈[−6,6]` 整数；不含不等式组、绝对值、含参或应用题解析器。方法依据 [OpenStax Elementary Algebra 2e §2.7](https://openstax.org/books/elementary-algebra-2e/pages/2-7-solve-linear-inequalities)；教育部课标只作第四学段“方程与不等式”的宽泛背景，不推断教材具体年级或单元。专题保持 `draft`、`lastReviewed=null`，人工学科审核待完成。

本地验收：本专题模型/动画/数据定向回归 **4 文件、36/36**；完整 Vitest **375 文件、2234/2234**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **849/849**；严格 TypeScript、**194** 条主题索引检查、`git diff --check` 与根路径 Production 构建均通过。`dist` 共 **274** 个文件、**5,242,661 B**，专属动画块 **5,566 B**。保留既有 Zod 源码注释提示及约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：源码提交 `c3ffb62e2937f4ccb144bd2581a499fe873c804a` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `b9668860-619f-4a88-b7ca-1d5ce62dca54`，Wrangler 列表确认为 Production/main、来源 `c3ffb62`。正式域名 https://mathphysics-3d.pages.dev 与[部署别名](https://b9668860.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**；两域全部 **274** 个构建文件共 **548/548** 次 Chromium 请求均 HTTP 200，响应大小及 SHA-256 与本地 `dist` 逐项一致。本地 ZIP `/tmp/mathphysics-3d-junior-linear-inequality-root-2026-12-21.zip` 含 **274** 个文件、**2,167,361 B**，逐文件匹配 `dist`，SHA-256 `5fe8b47a5eb6c54dade2aa413317e7a290f8c149f2f07e538e51e8a8242af9c0`；ZIP 仅供本地归档，发布的是 `dist`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `c14f0cb57ac8b8c42a340ff979ab01aef973cf7ed4598a608e7e841ceaf54b8c` |
| `assets/index-DTdmgL2D.js` | 586,288 B | `e6a481b59c507e4304d02ad7e148bf002a05d62817a9d8f24dc7541c1cb8f984` |
| `assets/index-DInXBVbw.css` | 197,021 B | `5e159243299ed6aa0d3f2bc151d925c12890d4b06c43c42d196e91d3250d11f4` |
| `assets/JuniorLinearInequalityAnimation-ArImNfKx.js` | 5,566 B | `57a06503b5f51f45009f8721b65b4bfe3de52972e5a97bfac8c452df6aa97fff` |

## 提取公因式（两个正系数单项式）（2026-12-20）

新增初中数学专题 `junior-common-factor`，仅讲 `ax+bx²=gx((a/g)+(b/g)x)`：`a,b` 为控件选择的 1–12 正整数，`g=gcd(a,b)`；x¹ 与 x² 的最低指数为 1，变量部分为 `x¹=x`，公因式由 `g×x¹=gx` 构成，不是 g 与数字指数相乘。默认 `6x+9x²=3x(2+3x)`，动画循序识别、因子拆分、展开验证；逐项改写使用 `6x=3x×2`、`9x²=3x×(3x)`，不把 x=0 时无定义的数值除法当作普遍等式，恒等关系对所有实数 x（含 x=0）成立。不涵盖零或负系数、更多变量、公式法、分组法或解方程。依据 OpenStax Elementary Algebra 2e §7.1 的提公因式部分；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型/动画/内容定向 Vitest **3 文件、17/17**；完整 Vitest **365 文件、2187/2187**；专题 Chromium **3/3**，根路径 Production 预览全站 Chromium **830/830**；严格 TypeScript、**189** 项索引检查、`git diff --check` 和根路径 Production 构建通过。全量单测首次因主题计数仍为旧值而失败，更新总数与初中数学数量断言后全量重跑通过。构建保留既有 Zod 注释提示与约 891.51 kB Cuboid 分块警告。`dist` 共 **269** 个文件、**5,193,602 B**。

**Production 与归档**：源码提交 `652cb1739dc3f2e5ca0d3d5f2977fddc26f12966` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `0691b5a1-8379-41d3-8486-e0ed7bfae7f4`，来源 `652cb17`，上传 **198** 个新文件、复用 **71** 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://0691b5a1.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**；通过 Chromium 对两域全部 **269** 个构建文件的 **538/538** 次请求均为 HTTP 200，字节数和 SHA-256 与本地一致。本地 ZIP `/tmp/mathphysics-3d-junior-common-factor-root-2026-12-20.zip` 含 **269** 个文件、**2,134,837 B**，逐文件匹配 `dist`，SHA-256 `955abeaeaf08ac0e216e3de9f910b8701e0e0d60d71fb40a53025452f472e987`；ZIP 仅供归档，发布的是 `dist`。

| 资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `ce7ab904abc28abe0baf2db2fe8156e6651abbfc24167f210676edf93f4385ac` |
| `assets/index-zTzlhdUX.js` | 581,121 B | `07bdd35d844721bdbc5faf64d1fce2922fc512aad1bce935c9d195d7096e8c7c` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-CfvuHspL.js` | 81,085 B | `20abb100fe79438015139af9425118b8c41d16160da86e57198dc35deadf2d3c` |
| `assets/JuniorCommonFactorAnimation-D1H13gls.js` | 5,948 B | `f4e4e9493defcaa619088bbb16bd0d8dca98e3998984dcd5e5a1190d957ce0da` |

## 实数的分类与数轴表示（2026-12-20）

新增初中数学专题 `junior-real-number-classification`，演示实数由有理数与无理数组成、`ℕ⊂ℤ⊂ℚ⊂ℝ` 和实数与数轴点的一一对应。整数根号示例限 2–10，完全平方数如 `√4=2` 为有理数，非完全平方数如 `√2`、`√7` 的算术平方根为无理数。数轴示意使用有限小数近似；进度只切换讲解步骤。教材年级和单元映射待核对，主题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **363 文件、2180/2180**；本地专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **827/827**；严格 TypeScript、**188** 项结构化索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **268** 个文件、**5,182,770 B**，保留项目已有的 Zod 注释提示和约 **891.51 kB** Cuboid 分块警告。

**Production 与归档**：源码提交 `8e0bfdc5393de9040d0904c5f36655644ebe63f0` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `c0521891-b7ed-4765-9858-fc221d154d37`，来源 `8e0bfdc`，上传 **197** 个新文件、复用 **71** 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://c0521891.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**；通过 Chromium 对两域全部 **268** 个 `dist` 文件的 **536/536** 次请求均为 HTTP 200，字节数和 SHA-256 与本地一致。本地 ZIP `/tmp/mathphysics-3d-junior-real-number-classification-root-2026-12-20.zip` 含 **268** 个文件、**2,131,130 B**，逐文件匹配 `dist`，SHA-256 `3da936ea85245e99e47ce9514e221e7b70d8cb31d20d524e20fecd95e5af165e`；ZIP 仅供归档，发布的是 `dist`。

| 资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `0bb3001564d5e0a982da3bc82b938706a229ecf9cb2c67f51692743de5acaca7` |
| `assets/index-DGm8hiRJ.js` | 579,871 B | `433de97974795f23891ea12ba3f296ebdd70d0613c49ca46c908e93e49c57fbf` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-DTChclKN.js` | 80,912 B | `3f17f21eacbaa84ea449148b9f7f2c779f2afd9f2b654b3d14de46ed8c8c1367` |
| `assets/JuniorRealNumberLineAnimation-DDMF4f8C.js` | 6,098 B | `cfdfcd5b7aa3e286d8c35b2969f7961e39af8cb2121c716cbc64400d234bcb11` |

## 合并同类项（2026-12-20）

新增初中数学专题 `junior-combine-like-terms`：仅将字母部分与指数相同的项合并，系数相加并保留字母部分；常数彼此为同类项。默认 `−2x²+3x²+3x+2x−1+5=x²+5x+4`，交互系数 a、b、c 的范围为 −5 至 5、步长 0.5；分组动画依次显示识别、系数求和和整理结果，范围不延伸至多项式乘法、因式分解或解方程。来源与审核状态见 `FORMULA-REVIEW.md`。

本地验收：严格 TypeScript、186 项主题索引检查、完整 Vitest **359 文件、2154/2154**、全站 Chromium **821/821**、根路径 Production 构建和本地专题 Chromium **3/3** 通过。初次 Production 部署 `140b3fb9-6710-4705-9a42-46186fc95fbf` 错用 `/MathPhysics-3D/` 子路径构建，两个域名专题测试均失败，未算通过；以 `VITE_BASE_PATH=/` 重新构建并重新部署后，正式域和新别名的专题 Chromium 各 **3/3**。

**Production 与归档**：源码提交 `9dde41920dfa4d64e9a846853dc6b076085a9d17` 已推送公开 `main`；Wrangler 列表显示部署 `97cdb009-696a-4ba7-ac95-98767e872555` 为 Production/main、来源 `9dde419`，新上传 189 个文件、复用 77 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://97cdb009.mathphysics-3d.pages.dev)的全部 **266** 个构建文件共 **532/532** 次 Playwright 请求 HTTP 200，字节数和 SHA-256 均与本地一致。本地 ZIP `/tmp/mathphysics-3d-junior-combine-like-terms-root-2026-12-20.zip` 含 266 文件、2,123,540 B，逐文件匹配 `dist`，SHA-256 `45a903c34a82e9c0c9ce396d5e76cc0ddbbe30d70c8c4c3ef2c24ed0d65c093b`；ZIP 仅为归档，Wrangler 发布的是 `dist`。部署携带提交元数据，构建资源和公开源码分别核对。

| 资源 | 大小 | SHA-256（本地与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `629a1d96e4a745c8f2c9c63f942f2f2741401bf8e4992c7f7dc066040ad69cb0` |
| `assets/index-D6XBc6fR.js` | 577,487 B | `492359b10c086f2442896ccc21b73a1067cf9387e97d2b6f5adaa5f31f58448a` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-CCYcE8ju.js` | 80,553 B | `f2475b078228dfd3dea616586a2620c2f7b6f074015b780ebe2847dd71c16b5c` |
| `assets/JuniorCombineLikeTermsAnimation-BM2xxCTb.js` | 5,771 B | `9474e712af1b74ddf38b4fb0a4bf2abdf52b21b75aa7e1be0cc465678e8fdeb9` |

## 有理数乘法的符号法则（2026-12-20）
新增初中数学专题 `junior-rational-multiplication-sign`，以 `ab=(sgn(a)sgn(b))|a||b|` 说明同号积正、异号积负，任一因数为零时积为零。横纵坐标分别表示有向因数，矩形边长为 `|a|`、`|b|`；普通面积始终非负，象限/方向组合承载乘积符号。交互输入限 −4 至 4、步长 0.5，默认 `−2×−3=6`，练习 `−1.5×2=−3`；有限样例不代表有理数定义域。参考 [OpenStax §1.4](https://openstax.org/books/elementary-algebra-2e/pages/1-4-multiply-and-divide-integers) 与 [CK-12 有理数乘法](https://flexbooks.ck12.org/cbook/ck-12-basic-algebra-concepts/section/2.6/primary/lesson/multiplication-of-rational-numbers-bsc-alg/)。中国教材年级/单元映射未核对，专题保持 `draft`、`lastReviewed=null`。

本地验收：完整 Vitest **357 文件、2144/2144**；专题 Chromium **3/3**（同号/异号、半整数、零因数、面积进度、320px 模拟视口、练习提交与深链刷新）；根路径 Production 预览全站 Chromium **818/818**（4 workers、零失败）；严格 TypeScript、185 项结构化索引检查、`git diff --check` 与 Production 构建通过。`dist` 共 **265** 个文件，专属动画块 **5,767 B**。保留既有 Zod 注释提示及约 891.51 kB Cuboid 分块警告。

**Production 部署与线上归档**：源码提交 `ed9df0175bd76c0007ee7ff2e930b6faa57aa144` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `e7e0c877-d74a-47ba-a9d7-a5baea22e7b0` 成功，来源 `ed9df01`，别名 [部署地址](https://e7e0c877.mathphysics-3d.pages.dev)；Wrangler 上传 **194** 个新文件、复用 **71** 个。[正式域名](https://mathphysics-3d.pages.dev)与部署别名的专题 Chromium 各 **3/3**。通过 Chromium 对两域名全部 **265** 个 `dist` 文件逐项请求，共 **530/530** 次均 HTTP 200 且 SHA-256 与本地逐字节一致。本地 ZIP `/tmp/mathphysics-3d-junior-rational-multiplication-sign-2026-12-20.zip` 含 **265** 个文件、**2,119,357 B**，逐文件匹配 `dist`，SHA-256 `a65911c28b439e599af786fdf499fe81c489d0893b24f4c52190ea492200c34d`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域名一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `fb668573aac8a38f3d309f81ceaeaeca72a5c4d18ab043b3ece3f7281c6fd31f` |
| `assets/index-BelnRn-2.js` | 576,302 B | `c9d5bfcb7050da2ef8e4520b03cb101397fdc4e3c7a0f2c1b04876637de5efd0` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-C2hu3Dr3.js` | 80,370 B | `33c328576f3cff9f800670c1cd11511db3d90b73768dc26bece164159c9c5aa5` |
| `assets/topic-C-lL_ElG.js` | 95,336 B | `2516b34afd5c87197fef32f1a7d0e309488132962877330bf7b5b8d0f97f1430` |
| `assets/topics-BqdMWgrg.js` | 19,763 B | `f4924c7f2f3dc1d1744bf96feaf58e84c1ae462adc16e62b2484880cc7e1978d` |
| `assets/JuniorRationalMultiplicationSignAnimation-CinpH3_Q.js` | 5,767 B | `e78e5aaf3c29e8a50bbb4f42abb70f461778476bcbb82c86ca8a0f480f7d8ac1` |

## 有理数除法（2026-12-20）
新增初中数学专题 `junior-rational-division`：`a÷b=a×(1/b)`（`b≠0`），并说明同号商正、异号商负、零作被除数时商为零以及除数为零时未定义。默认 `−3÷1.5=−2`，练习 `4÷(−2)=−2`；控件范围 −5 至 5、步长 0.5，只是有限样例。专属懒加载 SVG 逐步确认除数、显示倒数并计算商；公式来源、状态和课程映射说明见 `CONTENT-COVERAGE.md` 与 `FORMULA-REVIEW.md`。

本地验收：完整 Vitest **361 文件、2169/2169**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **824/824**；严格 TypeScript、结构化索引 **187/187**、索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。`dist` 共 **267** 个文件、**5,170,304 B**；专属动画块 **6,239 B**。保留既有 Zod 注释提示与约 **891.51 kB** 的 3D 分块警告。

**Production 发布与线上核验**：源码提交 `0c830ae1cad4b76936333ca7f18c42a7248cfc68` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `34629ae9-fda3-410d-bae2-8dc1e1aaaa8e` 完成，来源 `0c830ae`，上传 **196** 个新文件、复用 **71** 个；[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://34629ae9.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**。两域全部 **267** 个构建文件共 **534/534** 次 HTTP 请求均为 200，字节数与 SHA-256 均和本地 `dist` 一致。本地 ZIP `/tmp/mathphysics-3d-junior-rational-division-root-2026-12-20.zip` 含 **267** 个文件、**2,127,057 B**，逐文件匹配 `dist`，SHA-256 `8b2a71d714506ff7bc05c2c1954236817d8294be8955595e87657b90de192282`。

| 资源 | 大小 | SHA-256（本地 `dist` 与两域名一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `921324c5f09c85931cf6b4492a848694a07e93e656d84a053a77d141ea925bb3` |
| `assets/index-3SqO8XkT.js` | 578,461 B | `b069562b5fbf65faf9f3643acc26ee223fcfc29ed14c1fb0f44e05b949f8a853` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/JuniorRationalDivisionAnimation-SZsqU8lh.js` | 6,239 B | `3dba08ad7a18f135f6b0903caad5f59f89e2f9372e3d1f21634bcf820a8f9901` |

## 数轴上的有理数减法（2026-12-20）
新增初中数学专题 `junior-number-line-subtraction`，以 `a−b=a+(−b)` 描述减数相反数对应的第二段有向移动。默认 `a=−2,b=3` 得 `−5`；练习 `−4−(−1.5)=−2.5`。专属懒加载 SVG 从 0 先到 a，再按 −b 的方向移动；进度 `current=a−b·clamp(progress,0,1)` 仅定位第二段当前点，不表示时间。交互范围 −10 至 10、步长 0.5，仅为有限演示例值。来源、状态及验收结果见 `CONTENT-COVERAGE.md`、`FORMULA-REVIEW.md` 与 `ANIMATION-COVERAGE.md`。

本地验收：完整 Vitest **355 文件、2130/2130**；减法模型 **10/10**、SVG 组件 **6/6**、相关定向回归 **33/33**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **815/815**（4 workers、零重试）；严格 TypeScript、184 项结构化索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **264** 个文件，专属动画块 **5,631 B**（Vite gzip **2.32 kB**）。构建出现项目既有的 Zod 注释提示和 891.51 kB Cuboid 分块警告。
**Production 部署与线上归档**：源码提交 `7f9a6032d4570feb2de23cc3e39bc65e8a1287ba` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `45e71c49-bb18-44bd-b525-02085f37f906` 成功，部署来源提交 `7f9a603`；Wrangler 上传 **194** 个新文件、复用 **70** 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://45e71c49.mathphysics-3d.pages.dev)的数轴减法专题 Chromium 各 **3/3**。通过 Chromium 浏览器会话逐项请求两域的全部 **264** 个 `dist` 文件，共 **528/528** 次请求均 HTTP 200 且 SHA-256 与本地逐字节一致。Production ZIP `/tmp/mathphysics-3d-junior-number-line-subtraction-2026-12-20.zip` 含 **264** 个文件、**2,115,798 B**，逐项匹配 `dist`，SHA-256 `cd6aba049162c921c9d1a5ca590b519a4019c124351e5efbcf0cd87086accef1`。

| 资源 | SHA-256（本地 `dist` 与两域名一致） |
| --- | --- |
| `index.html` | `5400effec2d3836558a7b5fabc8381f09beacd233be2f606ea8d39a8e92aa456` |
| `assets/index-2BGy23la.js`（575,194 B） | `6fec52b0212c375c13f410549beb21166f266fdf41960ae504ae60820e901a39` |
| `assets/index-BAYlv0XA.css` | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-g81tyV6v.js` | `0045499fe56a30f2d9949260344179b327caa668b04b6477b6b1d9a3293e3145` |
| `assets/topic-BYxf2Iq-.js` | `5da07a5642e302688c1b987316e83b146e6621c187fb73d74281056fc5748ffd` |
| `assets/topics-BTMOlnNp.js` | `91ed5689edc1bccebe72c5ec883490b661bc36e10ea0c641cbb24ef093dd9036` |
| `assets/topics-CKVtStR-.js` | `971f0a4e87d058690c0704a91a57cf7629ffe0b6d6f22fd51d337cc9eec8c108` |
| `assets/topics-CcNPNjkC.js` | `bed7da004762a28153d42b838dc8ffb374a0031a8469d6c21547c0da77190035` |
| `assets/topics-INR0aQ1n.js` | `43f61c0d85e26bf0f053b770a77b550c1636d06af8d005f1715e0b30db6ef1ed` |
| `assets/topics-TAgJu-Xt.js` | `509a1431b181de1238289523ee8918320ca262b52da2346e289a3fbb2a90216b` |
| `assets/JuniorNumberLineSubtractionAnimation-SnAkj3tf.js`（5,631 B） | `356cb26a50ddf676c01047b206470ceaefa069c0bad98b869bbf2383d22abc23` |

## 数轴上的有理数加法（2026-12-20）
新增初中数学专题 `junior-number-line-addition`，使用专属懒加载 SVG 呈现有向数轴路径：先从 0 移到 a，再按 b 的正负从 a 向右或向左移动到 a+b；b=0 时不位移。模型 `current=a+b·clamp(progress,0,1)`，进度只定位第二段上的当前点，并非时间或计算完成百分比。交互值限定 −10 至 10、步长 0.5，默认 −2+3=1；练习例 −4+1.5=−2.5。有限取值模型检查溢出并规范普通十进制浮点尾数。来源、有限演示范围和未完成的学科审核状态见 `CONTENT-COVERAGE.md` 与 `FORMULA-REVIEW.md`。
本地验收：完整 Vitest **353 文件、2113/2113**；数轴模型测试 **9/9**、动画组件测试 **9/9**；专题 Chromium **3/3**，根路径 Production 预览全站 Chromium **812/812**（4 workers、零重试）；严格 TypeScript、183 项结构化索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **262** 个文件，专属动画块 **5,953 B**（gzip **2,480 B**）。
**Production 发布与线上核验**：源码提交 `632bc64f4f2ea5b79ceedfb6142decb9dec2c38c` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `b635a2e0-b305-49a3-bfdd-0b040021fa69` 完成，上传 **192** 个文件、复用 **70** 个。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://b635a2e0.mathphysics-3d.pages.dev)的数轴专题 Chromium 各 **3/3**。两域名的 `dist` 全部 **262** 个文件合计 **524/524** 次 GET 均 HTTP 200 且与本地逐字节一致。本地 ZIP `/tmp/mathphysics-3d-junior-number-line-2026-12-20.zip` 共 **262** 个文件且逐项匹配 `dist`，SHA-256 `8386050dc83f17bb535d0e62ee9e0f125773b83e5dfce3582447b18b972e13da`。

| 资源 | SHA-256（本地 `dist` 与两域名一致） |
| --- | --- |
| `index.html` | `5b2881e8b5b97703ad69da4dd3aca0bfcbe0602c7d4ff1962247746ddfcaf810` |
| `assets/index-BKVoe-a5.js` | `a974084f61c9718e319f19d5f6bff3035f26cb4bae438fd9e95fe423880f660d` |
| `assets/index-BAYlv0XA.css` | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-BqPBeDSA.js` | `690d72bc7afc18aee2656af9e211a8e9d8a3fb07e717e9f50773d5290e18e280` |
| `assets/topic-CEuJdG6v.js` | `46167fcbf153186d0d5adfe3714e43f781bdb016c5634e22fed13793e4077070` |
| `assets/JuniorNumberLineAdditionAnimation-C9efsFae.js` | `d677a60f8304cff02347d31edfb9788fa49fe5a671489eca357ec92360cf3153` |

## 单原子理想气体等温过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-isothermal-first-law`，包含稳健数值模型、专属懒加载 SVG 和练习。模型限定封闭系统、n 不变、单原子理想气体、恒温准静态路径与仅边界功：`pV=nRT`、`W_by=nRT ln(V₂/V₁)`、`ΔU=0`、`Q=W_by`。默认 n=0.50 mol、T=300 K、V₁=10 L、V₂=15 L，p₁≈124716.93927 Pa、p₂≈83144.62618 Pa、W_by=Q≈505.683673 J；中途 V=12.5 L 的累计功≈278.297807 J，按对数路径计算。膨胀做功为正、压缩为负；准静态不自动等于可逆，进度表示路径位置而非真实时间。专题保持 `draft`、`lastReviewed=null`。
本地验收：完整 Vitest **349 文件、2083/2083**；关联定向回归 **61/61**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **806/806**（4 workers）；严格 TypeScript、结构化索引 **181 项（高中物理 52 项）**、索引检查、`git diff --check` 与根路径 Production 构建通过。`dist` 共 **260** 个文件；专属动画块 **10,834 B**（gzip **3,852 B**）。构建保留既有 Zod 注释提示与约 **891.51 kB** 的 Cuboid 3D 大分块警告。
**Production 与线上核验**：源码提交 `352f1b7` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `3f6c4231-9082-455b-a472-bab9b94424f5` 完成，上传 **260** 个文件（新上传 **190**、复用 **70**）。[正式域名](https://mathphysics-3d.pages.dev)与[部署别名](https://3f6c4231.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**。本地构建 ZIP 共 **260** 个文件且逐文件与 `dist` 一致，SHA-256 `679f9bd5cb1d7b23c948da859db2f61ef1f319d9a8b3be0213d04b2ea1e8b1f7`；ZIP 仅作本地归档。两域名的首页、入口 JS、CSS、详情页、主题数据/索引模块、专属动画、KaTeX 与字体共 **20/20** 次 GET 均 HTTP 200 且与 `dist` 逐字节一致。

| 资源 | SHA-256（本地 `dist` 与两域名一致） |
| --- | --- |
| `index.html` | `56e2aa90ac571412fb0644f9824fb602e94dc10602f7d6140c0c9bc57f52c7cb` |
| `assets/index-5PaX_tv0.js` | `fd63bf1c70080a88f99f509bdae1cc932f00588d8cd13d50ea729abf864c6664` |
| `assets/index-BAYlv0XA.css` | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-BaxCeHrF.js` | `c05d559b1649dd63ea6074ef7389e8cfaba380eadbad60c067180e6bd942fbb2` |
| `assets/topics-DYOspy6K.js` | `41599a4adb42c0bc0f2885446f39b676b61b646de19bdb766f241a2d973635e7` |
| `assets/topic-CsHryfe5.js` | `6773a12868735f473a0fac259c58b59cd41ea34e10cb94943b22ba84a56ce664` |
| `assets/SeniorIdealGasIsothermalFirstLawAnimation-DQO9tkrE.js` | `113034d433130237c125df3da29d18e1dc25a0d210b310f5bf46491f40500c92` |
| `assets/katex-DFbIS0RS.js` | `a5f4454e2930d91a57aa9dbddbb4b5974b0506fa2fe7f024aec7d4953aa1f07e` |
| `assets/KaTeX_Math-Italic-t53AETM-.woff2` | `7af58c5ec8f132a2ddde9027c6d7814decce4d3b822a11192a42a20e2e973264` |
| `assets/KaTeX_Main-Regular-B22Nviop.woff2` | `c2342cd8b869e01752a9321dc17213fc40d4d04c79688c1d43f2cf316abd7866` |

## 单原子理想气体准静态可逆绝热过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-adiabatic-first-law` 专题、稳健数值模型、练习和专属懒加载 SVG。限定封闭单原子理想气体、n 不变、准静态可逆绝热路径、仅有 p–V 边界功；`γ=5/3`，路径满足 `pV^γ=常量` 与 `TV^(γ−1)=常量`。采用 `ΔU=3nR(T₂−T₁)/2`、`Q=0` 和系统对外功为正的 `W_by=−ΔU`。默认 n=0.50 mol、T₁=600 K、V₁=10 L、V₂=15 L：T₂≈457.885697 K、p₁≈249433.879 Pa、p₂≈126902.450 Pa、W_by≈886.203045 J、ΔU≈−886.203045 J；V=12.5 L 时 T≈517.064326 K、累计 W_by≈517.174173 J。动画以隔热气缸和移动活塞呈现体积/温度/压强联动，p–V 曲线累计绘制并以阴影显示当前累计功绝对值，方向决定功符号；进度只代表路径位置，不是真实时间。绝热本身不保证可逆，自由膨胀不满足该准静态可逆路径关系；模型在对数域计算温度、压强与能量并保护零体积变化边界。专题保持 `draft`、`lastReviewed=null`；公式来源、假设和独立数值核算见 `FORMULA-REVIEW.md`。
本地验收：完整 Vitest **351 文件、2094/2094**；模型/动画/主题数据定向测试 **31/31**，绝热专题 Chromium **3/3**，根路径 Production 预览全站 Chromium **809/809**（4 workers）；严格 TypeScript、主题索引 **182 项（高中物理 53 项）**、索引检查、`git diff --check` 和根路径 Production 构建通过。`dist` 共 **261** 个文件；专属动画块 **10,642 B**（gzip **3,741 B**）。构建保留既有 Zod 注释提示与约 **891.51 kB** 的 Cuboid 3D 大分块警告。
**Production 与线上核验**：源码提交 `97da1e068c0167ca48ae1b3f4550cf57983d2a0b` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `8bf3fe4a-9775-4e4b-bee7-0d4cf45ec0fd` 完成，上传新文件 **191** 个、复用 **70** 个。[正式域名](https://mathphysics-3d.pages.dev)和[部署别名](https://8bf3fe4a.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**；两个域名各自全部 **261** 个构建文件共 **522/522** 次 GET 均 HTTP 200 且与本地 `dist` 逐字节一致。本地 Production ZIP 含 **261** 个文件且逐项与 `dist` 一致，SHA-256 `bd42c3b21f037dd80611a3182471e5a40b1c3619b174eb658963bf4a24365eb7`；ZIP 仅作本地归档。`index.html` SHA-256 `94efb5edf7ef7cd24c20d778bf1224269adfa844b9211406baba730a76634e03`；`assets/SeniorIdealGasAdiabaticFirstLawAnimation-u7F77KG7.js` SHA-256 `033b7fa5156280e9e287313140ae108e87e7dab50bb6abca9cebedbe26aeaeae`。

## 单原子理想气体准静态等压过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-isobaric-first-law`，采用专属懒加载 SVG、数值模型与练习。默认 n=0.50 mol、p=100 kPa、T₁=300 K、T₂=450 K：V₁=12.471694 L、V₂=18.707541 L、W_by=623.585 J、ΔU=935.377 J、Q=1558.962 J。参数真实驱动活塞方向、p–V 等压线和能量读数，覆盖升温/降温/零变化；图示以封闭横向气缸和竖直密封活塞呈现，p–V 图包含零压基线、带方向的状态点/箭头和功的绝对值阴影面积。限定封闭 n 不变、单原子理想气体、无摩擦无其他功、近机械平衡且 p外=p内；准静态不直接等同可逆，进度不是真实时间。数值模型避免端点体积相减的消去误差，并对不可表示的压力、体积和能量明确抛出范围错误。来源与公式见 `FORMULA-REVIEW.md`。主题保持 `draft`、`lastReviewed=null`。
本地验收：完整 Vitest **345 文件、2061/2061**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **800/800**（4 workers）；严格 TypeScript、结构化索引 **179/179**、索引检查与根路径 Production 构建通过。专属动画块 **9,436 B**（gzip **3,580 B**）。320px 键盘滚动为桌面 Chromium 视口模拟；方向键单次滚动、返回滚动及练习提交均由专题 E2E 覆盖。构建保留既有 Zod 注释提示与约 **891.51 kB** 的 Cuboid 3D 大分块警告。

**Production 与线上验收**：源码提交 `c1428ab4344fd82c05add1218ff81793e46b0083` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production/main 部署 `8b3e252b-281d-4ae1-a27a-59637071fff1` 控制台显示 `success`，共 **258** 个文件（新上传 **188**、复用 **70**）；[正式域名](https://mathphysics-3d.pages.dev) 与[部署地址](https://8b3e252b.mathphysics-3d.pages.dev)的专题 Chromium 各 **3/3**。Wrangler 直接发布已验收的 `dist`，本地归档 ZIP 包含 258 个文件并与 `dist` 逐文件一致，SHA-256 `85008f2c74932b76d39c1a3a5e69ee3a7c2a0dd8e0c5b92bb26a1915584e5b99`；ZIP 仅为本地归档而非上传包。

两域名的首页、入口 JS、CSS、专题索引、详情页、5 个主题数据块及专属动画共 **22/22** 次 GET 均 HTTP 200 且与本地构建逐字节一致。资源 SHA-256：

- `index.html`：`5737fe09200337f5914b7893502ae019281c794fc5dec4de549eb69f54cca486`
- `assets/index-DY_tj6RY.js`：`9e692357ac1eab2025fc99c3f696a10fad1ba6840a316ab700b16cfe4ed35803`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/SeniorIdealGasIsobaricFirstLawAnimation-DX7wkuw9.js`：`4ed62cde84d59706dee1210a73acaf789fd177b187f2c43414436c5c1f3ae5d9`
- `assets/TopicPage-DjtLBpwf.js`：`123b4d58a335a85861b4d5a4654cabc8a69ec248eab5642f50ced42745d0c1c5`
- `assets/topic-CJDpJ-7l.js`：`7322eda06572f9dd463a7833580b4c9a5251ce83788493c5fb2aaefaaa273b3b`
- `assets/topics-BDpNGwE-.js`：`75afa330037c54cc631042d6731ddcd9c1286010ab49147038e1030e00d08864`
- `assets/topics-Ds2kF1gn.js`：`b5b3d49ecf104b86d98358d92d032af9718f4a68b1331e6a4952d354f2572f5e`
- `assets/topics-Du7pxNTZ.js`：`2adfe679347fe4e690505d97adbea7afac3961fc32bcb5e91891b3b226ffbae3`
- `assets/topics-W0eDcfB3.js`：`6bf92683e39475ede7805cfad8f49f7e03c53550a395d4261e1e2ec739d8fa81`
- `assets/topics-ZmGJ-IbY.js`：`59a66ca91239ec9507b4c379e9730fcfe98a3be3e9162767ced6474a526a493d`

## 单原子理想气体等容过程与热力学第一定律（2026-12-20）
新增 `senior-ideal-gas-isochoric-first-law`，采用稳健数值模型、专属懒加载 SVG 与练习。封闭系统 n 不变、刚性密闭容器、单原子理想气体、无其他功：`pV=nRT`、`V=const`、`p/T=const`、`W_by=∫p dV=0`、`ΔU=Q=3nRΔT/2`。默认 n=0.50 mol、V=10.0 L、T₁=300 K、T₂=450 K，p₁≈124716.939 Pa、p₂≈187075.409 Pa、W_by=0 J、ΔU=Q≈935.377 J；覆盖升温、降温与零温差，进度仅为理想化状态插值。来源：[OpenStax §3.3](https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics)、[§3.4](https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes)、[§3.5](https://openstax.org/books/university-physics-volume-2/pages/3-5-heat-capacities-of-an-ideal-gas)。主题保持 `draft`、`lastReviewed=null`；教材映射和人工学科审核待完成。
本地验收：完整 Vitest **347 文件、2071/2071**；定向模型/组件与数据测试 **30/30**；专题 Chromium **3/3**、根路径 Production 预览全站 Chromium **803/803**（4 workers）；严格 TypeScript、索引 **180 项（高中物理 51 项）**、索引检查、`git diff --check` 与根路径 Production 构建通过。产物 **259** 个文件；专属动画块 **7,649 B**（gzip **2,805 B**）。保留既有 Zod 注释提示与约 **891.51 kB** 的 Cuboid 3D 分块警告。
**Production 发布与线上核验**：源码提交 `871d197f2e8b40e671f3c2e54cc28e8581fcadae` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `85a2307f-72e6-43c2-af0d-aec32bf8957a`，Wrangler 显示部署完成，列表确认为 Production/main、来源 `871d197`；[正式域名](https://mathphysics-3d.pages.dev) 与[部署地址](https://85a2307f.mathphysics-3d.pages.dev) 的专题 Chromium 各 **3/3**。Wrangler 直接发布已验收的 `dist`：共 **259** 个文件（新上传 **189**、复用 **70**）；本地 ZIP 归档 **259** 个文件且逐文件与 `dist` 一致，SHA-256 `1f532fd3fc06d1df4130ce92b6bca8ff376faccaebcf1780abe2dbee991cdfb0`，仅作本地归档而非上传包。
两域名的首页、入口 JS、CSS、KaTeX、详情页、5 个主题数据块及专属动画共 **24/24** 次 GET 均 HTTP 200 且与本地构建逐字节一致。资源 SHA-256：

| 资源 | SHA-256（本地 `dist` 与两域名一致） |
| --- | --- |
| `index.html` | `930881bb5ceff6d45072f605f9e160f15c34561316f13d8c50b6b8a165b68c44` |
| `assets/index-BBl7ZIVf.js` | `29255d58d675c21d054b98dc1717ae347d1e276befef289f863959af8d661023` |
| `assets/index-BAYlv0XA.css` | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/katex-DFbIS0RS.js` | `a5f4454e2930d91a57aa9dbddbb4b5974b0506fa2fe7f024aec7d4953aa1f07e` |
| `assets/TopicPage-hQACIYb-.js` | `da68e15fb3c4ec4ae3f556ac9536b4adf83cce5bc559a67a44bb731b4d764867` |
| `assets/topic-DK_99uTS.js` | `611d0812ddfe23396651a1c9efdd924a9179fbb041c8e6634d1df1c2def261ec` |
| `assets/SeniorIdealGasIsochoricFirstLawAnimation-CxThrMlk.js` | `7a08490e60043fd98ee63b80cacb82a297a30600c140de2919da4338005f48a0` |
| `assets/topics-Bsi-zDGc.js` | `d1a925fc523844560823abe94e6ba0c21124b3dd1fbb878342008ee2aec30a31` |
| `assets/topics-Bxis8NNz.js` | `e156faeff627cc39f515715fa1b90cf96c6de3b158e4419d5f98e91c91576377` |
| `assets/topics-DBOuvxXg.js` | `1e1a395d938ce3c97a2c287ddf4c7b3b856900f29d07f12f934930cdc534d20a` |
| `assets/topics-DQBgYtEB.js` | `1bfe99ef84ab1b6f3781e26e8d3beec0ccb072a00e98895411ce62abd8553158` |
| `assets/topics-DouSBoXR.js` | `869f1cf0a24ddba3a6c8588b527eb9ea07815561e5215495b8f45d9a3ccd3b1a` |

## Maxwell–Boltzmann 分子速率分布（2026-12-20）

新增高中物理专题 `senior-maxwell-boltzmann-speed-distribution` 与专属懒加载 SVG 曲线。经典非相对论、稀薄理想气体处于热平衡时，速率分布 `f(v)=4π(M/(2πRT))^(3/2)v²exp[−Mv²/(2RT)]`，`v≥0`、`M` 用 kg/mol；`∫₀∞f(v)dv=1`，密度单位 s/m。`vₚ=√(2RT/M)`、`v̄=√(8RT/(πM))`、`vᵣₘₛ=√(3RT/M)`，且 `vₚ<v̄<vᵣₘₛ`。默认 300 K、28 g/mol 的速率分别约 422.098396、476.287037、516.962846 m/s，峰值密度约 0.001966876 s/m。温度 200–1000 K、摩尔质量 2–200 g/mol；进度用于扫描曲线上的速率，不表示真实时间或单分子运动，绘图窗口外的尾部未重新归一化。依据 [OpenStax §2.4](https://openstax.org/books/university-physics-volume-2/pages/2-4-distribution-of-molecular-speeds) 和 [§2.2](https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed)。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **343 文件、2050/2050**；Maxwell 专题 Chromium **2/2**；根路径 Production 预览全站 Chromium **797/797**（4 workers）；严格 TypeScript、结构化索引 **178/178**、索引检查和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。Maxwell 专属动画块 **7,199 B**（gzip **3,020 B**）。320px 键盘滚动使用桌面 Chromium 视口模拟；真机与读屏验收待完成。

**Production 发布与线上核验**：源码提交 `7190aa5e8d36f995edd780c93b71ef44a9b8a285` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production/main 部署 `cae85946-93d8-431f-b1c8-d913cafb6cf3` 状态 `success`；[正式域名](https://mathphysics-3d.pages.dev) 与[本次部署地址](https://cae85946.mathphysics-3d.pages.dev) 的专题 Chromium 各 **2/2**。使用已授权 Wrangler 发布 257 个文件（新上传 187、复用 70）；本地归档 ZIP 共 257 个文件且与 `dist` 逐文件一致，SHA-256 `5a939257edf2045e49214a35e450f851daa40996198e6e568262bcadff43b62b`。Wrangler 直接发布 `dist`，ZIP 为本地验收归档而非上传包；发布元数据携带源码提交，源码和线上资源分别核对。

两域名的首页、入口 JS、CSS、专题索引、详情页、5 个主题数据块及专属动画共 **22/22** 次 GET 均为 HTTP 200，且与本地构建逐字节一致。资源 SHA-256：

- `index.html`：`4e3959ed52d2b0bed5b53709c61f023532c47f4f2c0579632cc44662e94e0415`
- `assets/index-DMzrD2Df.js`：`1925a44e1c43badbe7a34dfcb534021c67de1a4a320d757b059f030c927238e0`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/topic-DOpBVEhY.js`：`030463d0de27a5e6ad4171836730e0120c149c22a8e46ccf5db0d55f3928c237`
- `assets/TopicPage-CVv_th3i.js`：`1dc1596307bfe045933a97c509ea7be728e368aa5f56156bf1be544306ad3266`
- `assets/topics-BNldGVfu.js`：`ecd7ea395666fe65b990b3d5b61829e7bb10f4864ff19bb96663eb27de6ce297`
- `assets/topics-BbNM74kf.js`：`57fde5437532bdd9ee76c12028bd7c97318e02ac7d5048646e85780e8d3723da`
- `assets/topics-C6bAEGSf.js`：`36336e0def26b0defd36b7966c3658b8b7217ab8dd42db84a01b8c6fdc6bb0a9`
- `assets/topics-Cb2HF7tX.js`：`548d0a8e342cf8f20315c559d5de18db94c16fadc011c35c7b03110f0886a9ac`
- `assets/topics-DAZDhYsI.js`：`99be09796d8dcb44a6cb62b3587fefac8dfd189da22bab3d9e02679c91f0355b`
- `assets/SeniorMaxwellBoltzmannSpeedDistributionAnimation-DeolW50W.js`：`f4ebcd90d487bbd6e7a7e1359f1af2a9550e89e018e0da04ab95d9decbb783c9`

## 真空正弦平面电磁波传播（2026-12-20）

新增高中物理专题 `senior-vacuum-plane-wave` 与专属懒加载 SVG 动画。限定均匀真空、单色线偏振理想平面行波，传播符号 `s=±1`：`Eᵧ=E₀sin(kx−sωt)`、`B_z=sEᵧ/c`、`λ=c/f`、`k=2π/λ`、`ω=2πf`、`B₀=E₀/c`，其中 `c=299792458 m/s`。`s=−1` 时固定坐标分量反相；除数学精确节点外瞬时 `E×B` 沿传播方向，精确节点 `E=B=0` 时瞬时能流为零、无方向，平均能流沿传播方向。默认 `f=100 MHz、E₀=120 V/m`，`λ=2.99792458 m`、`B₀≈0.400 μT`、`T=10 ns`。进度映射 `t=p/f` 的一个周期，不表示真实波速或波的产生过程；不模拟天线/源、介质、边界激励、反射或驻波。相位距最近 `nπ` 不超过 `1e−12 rad` 时仅分类为显示分辨率内近似节点，瞬时能流按零显示；计算场值不钳位，容差内仍可能是非零。依据 [OpenStax §16.2](https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves) 与 [§16.3](https://openstax.org/books/university-physics-volume-2/pages/16-3-energy-carried-by-electromagnetic-waves)。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **335 文件、1994/1994**；电磁波专项 Chromium **3/3**；根路径 Production 预览全站 Chromium **786/786**（4 workers、无重试）；严格 TypeScript、结构化索引 **174/174**、索引检查及根路径 Production 构建通过。动画块约 **5.9 kB**（gzip **2.8 kB**）。窄屏为桌面 Chromium 视口模拟，真实设备和读屏验收待完成。

**Production 发布与线上核验**：源码提交 `3125946bd47bdc09d0f8df05aac7e52d2f3aa5df` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并经 fetch/API 核对。Cloudflare Pages `mathphysics-3d` Production/main 部署 `44ad1a00-8cab-4278-ac54-d2c72728ee82`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，本次部署地址 [44ad1a00.mathphysics-3d.pages.dev](https://44ad1a00.mathphysics-3d.pages.dev)；上传 **183** 个静态文件，复用 **70** 个。两个域名的电磁波专题 Chromium 专项各 **3/3**（单 worker、无重试）；首页、入口 JS、CSS 与动画 JS 共 **8/8** 次 GET 均 HTTP 200 且与本地构建逐字节一致。资源 SHA-256：

- `index.html`：`f1df4058e0ed90a6d2e796387546d180048ce171874e13fdb26eb9a5304b2010`
- `assets/index-6PR-OOi_.js`：`80096485afe6d4153bae5fa75a14fabca53aaad48e26b7f3c7d71f286bc5d103`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/SeniorVacuumPlaneWaveAnimation-Bh4txZWj.js`：`36843e923e188c8197e1fee1eb06d07c14aa73c32856d618ce2d63f029d2a153`

## 理想气体压强的微观解释与方均根速率（2026-12-20）

新增高中物理专题 `senior-ideal-gas-pressure-rms-speed`，关联既有理想气体状态方程主题，配独立懒加载分子碰壁 SVG 动画。依据各向同性统计平均展示 `pV=(1/3)Nm⟨v²⟩`、`p=(1/3)ρv_rms²`、`v_rms=√(3k_BT/m)=√(3RT/M)` 与单分子平均平动动能 `⟨K_trans⟩=(3/2)k_BT`。明确 `v_rms` 不等于平均速率或最概然速率；`M` 必须用 kg/mol，`T` 用 K、`V` 用 m³、`p` 为绝对压强。NIST 2022 CODATA 精确值 `k_B=1.380649×10⁻²³ J/K`、`N_A=6.02214076×10²³ mol⁻¹`，故 `R=N_Ak_B=8.31446261815324 J/(mol·K)`。

默认 `n=0.50 mol、T=300 K、M=28.0 g/mol、V=10.0 L`（氮气摩尔质量近似），`v_rms≈516.962846 m/s`、`ρ=1.400 kg/m³`；两种公式所得压强均为 `124.716939 kPa`，单分子平均平动动能 `6.2129205×10⁻²¹ J`。动画中的有限粒子、箭头、容器尺度及反射位置只用于讲解，不代表真实速度分布、碰撞频率或精确测压；播放进度不代表物理时间。来源：[OpenStax University Physics Volume 2 §2.2](https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed)、[OpenStax College Physics 2e §13.4](https://openstax.org/books/college-physics-2e/pages/13-4-kinetic-theory-atomic-and-molecular-explanation-of-pressure-and-temperature)、[NIST Boltzmann constant](https://physics.nist.gov/cgi-bin/cuu/Value?k)、[NIST Avogadro constant](https://physics.nist.gov/cgi-bin/cuu/Value?na)。专题保持 `draft`、`lastReviewed=null`，教材模块映射与人工学科审核待完成。

本地验收：完整 Vitest **341 文件、2026/2026**；专题 Chromium **3/3**；根路径 Production 预览全站 Chromium **795/795**（4 workers）；严格 TypeScript、结构化索引 **177/177**、索引检查及根路径 Production 构建全部通过。专属动画块 **7,921 B**（gzip **3,308 B**）。

**Production 发布与线上核验**：源码提交 `a0ddce3020b75e287e247c7f2f2c38fc512a85ab` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production/main 部署 `fdb92058-00fc-4aa2-bfe1-cdf93a2691b7` 状态 `success`，上传 **256** 个文件；正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署地址 [fdb92058.mathphysics-3d.pages.dev](https://fdb92058.mathphysics-3d.pages.dev)。上传 ZIP 为 256 个文件，与本地 `dist` 逐文件一致，ZIP SHA-256 `7f20364749c75162389acdc882fcedc691ed22f39c78b5fe0245aacf3d12cf1f`；直接上传元数据不独立证明源码提交，故另行核对源码与构建资源。

两个域名的专题 Chromium 各 **3/3**（单 worker、无重试）；两域名首页、入口 JS、CSS、专题索引、详情页、5 个主题数据块及专属动画共 **22/22** 次 GET 均为 HTTP 200，且与本地构建逐字节一致。首次 Python urllib 批量核验遇到 HTTP 403，改用 curl 对上述所有资源重新实测通过。两域名一致的资源 SHA-256：

- `index.html`：`7e1708b8cdd4506ab90bbef0c5da6fe93fffd53623f092088ffcdc51a5564408`
- `assets/index-2ysGkKc3.js`：`d5bffb196f46f98582aaf24694f97bb97f11d9ad067b8bc496150a2dbd659b07`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/topic-DXbAPQ4x.js`：`4e6a08a23f3498664bf4c435799d2d276848fc7acbabde121fe80202448773d5`
- `assets/TopicPage-DQc0zWEr.js`：`379662f809730096798532b51899d7672dce073f64234d3fa08f6eddff5efcd7`
- `assets/SeniorIdealGasPressureRmsSpeedAnimation-1uQaN1Oj.js`：`2f8e831eed7bff4fcbc395e0885661097dd9fe0ee0d13600b97e5c80bdf40af2`
- `assets/topics-BqII82fR.js`：`c8723d25e7a0094a04976ea05881f5ee1dc4aa2218818c9a3997a9528397e02b`
- `assets/topics-CV3ogQoZ.js`：`535ea39c932ef03a4a585d10221c0b4c85698b51a6a760add82e7e2e61c3cdf5`
- `assets/topics-Cj3mfm_i.js`：`6d566d569689cb79d3ea04b8763b5e72fa41d648b7ab81ad2ac66eb2787e7af3`
- `assets/topics-Dw6XxpsN.js`：`8a9c8ce421bc6becb76cd945b595518f506dce81e7f152e3b54c93a9dc8bd786`
- `assets/topics-fSUXiY_L.js`：`ffc70ff0df142b8b473765605e5cd4d2a14c195de45e589d020c4ae7a1b92bb2`

## 理想气体状态方程与状态变化（2026-12-20）

新增高中物理专题 `senior-ideal-gas-state-equation` 和专属懒加载双态活塞动画。限定封闭系统中物质的量不变的理想气体：`pV=Nk_B T=nRT`、`R=N_Ak_B`，比较两态时 `p₁V₁/T₁=p₂V₂/T₂`。压强用绝对压强，温度用 K，升数先换算为 m³；理想模型忽略分子自身体积和分子间作用，通常适用于低密度、远离液化条件的气体。默认 `n=0.50 mol`，参考态 `300 K、10 L`，目标态 `450 K、15 L`，两态 `p≈124.716939 kPa`、`pV/T=nR≈4.157231309 J/K`。播放进度只在两个状态参数间插值，不表示真实热力学过程或物理时间。公式与近似条件依据 [OpenStax College Physics 2e §13.3](https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law) 和 [University Physics Volume 2 §2.1](https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas)。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **339 文件、2015/2015**；理想气体专项 Chromium **3/3**，全站根路径 Production 预览 Chromium **792/792**（4 workers、无重试）；严格 TypeScript、主题索引 **176/176**、索引检查及根路径 Production 构建通过。动画块 **5,962 B**；窄屏用桌面 Chromium 视口模拟。构建保留既有 Zod 注释提示及 Cuboid 动画约 **891.51 kB** 大分块警告。

**Production 发布与线上核验**：源码提交 `d07bd1c85ab0718bc93dec777647c7ac8d89dfc4` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `117b6464-6716-4848-92f4-41fc305dc3b3`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [117b6464.mathphysics-3d.pages.dev](https://117b6464.mathphysics-3d.pages.dev)；共 **255** 个静态文件，本次上传 **185**、复用 **70**。两个域名的专题 Chromium 各 **3/3**；首页、入口 JS、CSS、专题索引数据、详情页、物理主题数据和动画 JS 共 **14/14** 项均 HTTP 200 且与本地构建逐字节一致。

线上关键资源 SHA-256：

- `index.html`：`f15857cd9466fb76fc817dddb179ec8f2a27fd0552d3620619be36364a7e5b3d`
- `assets/index-BMBGJvfG.js`：`ebb7e37b98c288cb5bc83d94c36affa9edfbe472a355c719988a489f32a94188`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/topic-BSTx59XM.js`：`0c0e5cdab7e7763a051f0d41b9c8555d9f5dd8212b5e7e2b47111d8118a627f9`
- `assets/TopicPage-X7oefuK1.js`：`877100a0ed810282313a068f69383fe5e1814b2d9175fb5c7b443fb6c2b9dce2`
- `assets/topics-BDVOlrC6.js`：`5be268b5f9d903ba099fc84dcb4cf26585a51a065974ba68d297e69f9d7d910b`
- `assets/SeniorIdealGasStateEquationAnimation-DLpgaNEw.js`：`c4487c1ba3c58930bf8c0367f24c540dc243440cf9202c5fc8399e1079887ddf`

## 衍射光栅：主极大、级次与角分散（2026-12-20）

新增高中物理专题 `senior-diffraction-grating` 和专属懒加载 SVG 动画。限定单色光法向入射理想透射光栅，`d=10⁻³/g`（g 单位条/mm）、`d sinθₘ=mλ`；`|m|λ=d` 对应 ±90° 掠射，不能与有限平面屏相交，大于则不传播，有限屏最高正级次为 `ceil(d/λ)−1`。归一化干涉因子 `[sin(Nα)/(N sinα)]²`、`α=πd sinθ/λ` 不包含单缝包络；局部角分散 `dθ/dλ=m/(d cosθ)` 不能单独视为仪器分辨率。默认 500 条/mm、550 nm、m=2 时 d=2 μm、θ≈33.367°、最高有限屏正级次 3、角分散约 0.068604°/nm；500 nm 时 m=4 为掠射、m=5 不传播。来源：[OpenStax §4.4](https://openstax.org/books/university-physics-volume-3/pages/4-4-diffraction-gratings)、[UC Davis §3.3](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9B__Waves_Sound_Optics_Thermodynamics_and_Fluids/03%3A_Physical_Optics/3.03%3A_Diffraction_Gratings)、[RIT 光栅讲义](https://www.cis.rit.edu/class/simg401/DiffractionGratingEquation.pdf)。专题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

本地验收：完整 Vitest **333 文件、1986/1986**；光栅 Chromium 专项 **6/6**；根路径 Production 预览全站 Chromium **783/783**（4 workers、无重试）；严格 TypeScript、结构化索引 **173/173**、索引检查及根路径 Production 构建通过。动画块 9.72 kB（gzip 3.90 kB）。窄屏测试是桌面 Chromium 视口模拟。

**Production 发布与线上核验**：源码提交 `71483e09acda59e4de05698c8120e08704726fe9` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并经 fetch 核对。Cloudflare Pages `mathphysics-3d` Production/main 部署 `f23b264a-5226-4e63-b44e-b13be82a3905`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，本次部署地址 [f23b264a.mathphysics-3d.pages.dev](https://f23b264a.mathphysics-3d.pages.dev)；共 252 个静态文件，新上传 182、复用 70。两个域名的光栅 Chromium 专项各 **6/6**（单 worker、无重试）；首页、入口 JS、CSS 与动画 JS 共 **8/8** curl GET 为 HTTP 200 且与本地构建逐字节一致。资源 SHA-256：

- `index.html`：`9bca7674b26960f31ee2bdd04696288a933c850c775fb44eada44977308c3e6d`
- `assets/index-C7Cl581q.js`：`d310d6abdd0988a99355826dc482575327db3388b1b2f585442aade23e361ee0`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/DiffractionGratingAnimation-mact0AT_.js`：`91652224144e63bbd0e6c82db5f226e4a40fc72ddb42c39118d8285a98b7bc1b`

## 布儒斯特角与反射偏振（2026-12-20）

新增高中物理专题 `senior-brewster-angle`。限定平面界面、非偏振入射、`n₁=1.00`、`n₂=1.10–2.00`（步长 0.01，默认 1.52）及入射角 `0–80°`（步长 0.001°，默认 56.659°）。由 `tanθB=n₂/n₁` 得布儒斯特角；反射角 `θᵣ=θᵢ`，折射角由 Snell 定律 `n₁sinθᵢ=n₂sinθₜ` 求得。精确 Brewster 条件下 `θB+θₜ=90°`；非偏振入射时反射光完全线偏振，折射光通常部分偏振。依据 [OpenStax University Physics Volume 3 §1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization)。

默认冠玻璃 `n₂=1.52` 的理论 `θB=56.659292653523°`；滑块输入 `56.659°` 与理论值差 `−0.000292653523°`，实际 Snell 折射角 `33.340580678175°`。仅当角差落在输入步长半值 `±0.0005°` 内时标为“角度分辨率内接近”；这只是显示分辨率阈值，不是物理容差，界面同时显示实际角差，不将近似角度说成精确条件。空气到水的模型理论算例 `n₂=1.333` 得 `θB≈53.123225760392°`，输入 `53.123°` 时折射角约 `36.876647185640°`；`n₂=1.333` 不符合网页 `0.01` 步长，不能由滑块精确选取。网页可选 `n₂=1.33` 时 `θB≈53.061237267710°`，输入 `53.061°` 的折射角约 `36.938628599125°`。模型不计算 Fresnel 振幅系数、反射率或偏振度，也不推断非 Brewster 条件下的偏振状态；全反射边界有保护。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：完整 Vitest **331 文件、1972/1972**；布儒斯特 Chromium 专项 **6/6**；根路径 Production 预览全站 Chromium **777/777**；严格 TypeScript、索引 **172/172**、索引检查及根路径 Production 构建通过。首轮全量单测因覆盖文档缺少索引行失败，补齐后全量通过；首轮专项浏览器测试使用了不符合 `0.01` 步长的折射率，改用有效值 `1.33` 后通过。

**Production 发布与线上核验**：源码提交 `db2d45161f38e08e75427730d0db3c3ba110c635` 已推送并 fetch 核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `cc85db05-ec91-408f-8644-0067113772f7`，部署别名 [cc85db05.mathphysics-3d.pages.dev](https://cc85db05.mathphysics-3d.pages.dev)，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。共 **251** 个静态文件（本次上传 **181**、复用 **70**）；归档 ZIP 共 251 个文件且与本地 `dist` 逐文件一致，SHA-256 `1a54b59668cc480c4723970cac0a648be5ca69d2959bed899283b9d530a39968`。两域名上的布儒斯特 Chromium 专项分别 **6/6**（单 worker、零重试）；两域名首页、入口 JS、CSS、动画 JS 共 **8/8** HTTP 200 且逐字节等于本地构建。资源 SHA-256：`index.html` `d7a9cb425152ebc7aa14d354b514bdac7921c2d9eb7e6a287f3591e89298918c`；`index-BWiOK0_G.js` `9f08cfc7964b9b41d35c700a79a33f732b23f950c6ff2702a22d3297249a759c`；`index-BAYlv0XA.css` `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`；`BrewsterAngleAnimation-BHEo7UNK.js` `a6baefde2c3752922d9f00c675f2649c6e4cf75a112cf3a5cd9ef538589d5fbc`。

## 单缝夫琅禾费衍射：强度、暗纹与中央亮纹（2026-12-20）

新增高中物理专题 `senior-single-slit-diffraction` 与专属懒加载 SVG，限定单色相干均匀照明、理想长直单缝的夫琅禾费远场。`β=πa sinθ/λ`，`I/I₀=(sinβ/β)²` 且 `β=0` 连续取 1；暗纹 `a sinθ=mλ`，小角中央宽度约 `2λD/a`。有限平面屏要求 `|mλ/a|<1`，等于 1 时对应 ±90°、无有限屏位置。默认 `λ=550 nm、a=20 μm、D=1 m`，中央宽度约 55 mm；滑块范围内 `a²/(λD)` 最大约 0.0112。进度扫描屏位而非时间；不模拟近场、多缝、有限缝长、偏振或绝对强度。依据 [OpenStax §4.1](https://openstax.org/books/university-physics-volume-3/pages/4-1-single-slit-diffraction) 与 [§4.2](https://openstax.org/books/university-physics-volume-3/pages/4-2-intensity-in-single-slit-diffraction)。专题为 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：专题 **169**、高中物理 **40**、结构化索引 **169/169**；完整 Vitest **325 文件、1938/1938**，单缝组件 **11/11**，专题 Chromium **7/7**，根路径 Production 预览全站 Chromium **758/758**；严格 TypeScript、索引检查及根路径构建通过。修复非法参数、不可达暗纹、有限屏边界、缝隙图示和窄屏键盘滚动。完整单测曾在并行高负载下出现一项 5 秒超时，单独运行并将该项超时设为 15 秒后完整重跑通过；窄屏为桌面浏览器视口模拟。

**Production 发布与线上核验**：源码提交 `8439e8a58ad66f0250b6de9e8d81c9ec8b82a87e` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production / main 部署 `67e1b6b5-dd3d-4194-a499-8bb5af129a06` 状态 `success`，上传 **248** 个文件。直接上传 ZIP SHA-256 为 `17423e21864f561ad5f4ac02d4a0fd53a4327fcaa3f48074e373c69bdb887ef1`，248 个文件与本地 `dist` 逐文件一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://67e1b6b5.mathphysics-3d.pages.dev 的单缝专题 Chromium 各 **7/7 通过**（单 worker、无重试、退出码 0）。两域名首页、入口 JS、样式及专题动画共八次 GET 均 HTTP 200、与本地构建逐字节一致；首次资源脚本请求 `/index.html` 未获预期 200，改用首页根路径后八项核验全部通过。SHA-256：

- `index.html`：`15db4dc4b8452ac0296747b00bec68e98bb01991cc17bdf17e6c1a84ad094f9d`
- `assets/index-mYhIzutu.js`：`8a64fda276ccb5fc66a249d94ab2c9d868f6160471f1368f90a3c0aaf8ae3f1f`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/SingleSlitDiffractionAnimation-BJ6mqNPV.js`：`b1af270d952199af824da9466880fe852316d73682e0fa337c58360d385fccb7`

## 单缝菲涅耳近场/过渡衍射：几何修复与 Production 归档（2026-12-20）

新增高中物理专题 `senior-fresnel-single-slit-diffraction` 与专属懒加载 SVG `fresnel-single-slit-diffraction-2d`，采用单色均匀平面波照射无限长缝的傍轴标量 Fresnel 模型：`U(x,D) ∝ ∫[-a/2,a/2] exp[iπ(x−ξ)²/(λD)]dξ`，`Iₙ(x)=|U(x,D)|²/|U(0,D)|²`，其中轴上强度仅作归一化基准、不保证为全局最大。菲涅耳数 `NF=a²/(λD)` 按全缝宽定义；默认 `λ=550 nm、a=0.20 mm、D=0.10 m`，`NF≈0.727273`。远场极限与近场模型的适用范围按 [NIST DLMF Fresnel 积分](https://dlmf.nist.gov/7.2.iii)、[应用](https://dlmf.nist.gov/7.21)、[多伦多光学讲义](https://www.physics.utoronto.ca/~phy485/LaserPhysics/dloads/ModOptNotes2010.pdf)、[Fresnel–Fraunhofer 过渡研究](https://arxiv.org/html/2110.06782v2) 与 [OpenStax 单缝远场强度](https://openstax.org/books/university-physics-volume-3/pages/4-2-intensity-in-single-slit-diffraction)核对。数值积分使用 1024 段复合 Simpson，SVG 屏上强度采样 401 点，并用独立 Gauss–Legendre oracle 测试交叉验证。进度扫描屏上位置，不表示时间；模型不涵盖非傍轴超近场、有限缝长、偏振或绝对强度。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

几何修复把缝隙中心、中心光线与屏幕光轴统一到 `y=183`；图例更正为“条带长度与明暗按采样最大值缩放”，条带高度调整为 `0.46` 以避免相邻重叠。完整 Vitest **327 文件、1953/1953**，严格 TypeScript、结构化索引 **170/170**、`VITE_BASE_PATH=/` 根路径生产构建通过；本专题本地 Chromium **7/7**、根路径生产预览全站 Chromium **765/765**。专题原先标为 `draft`，教材映射和人工学科审核待完成。

**Production 发布与线上核验**：几何修复源码提交 `fea5d57b4e193caa0d5b8eb2a97875f347253dd0` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核验远端一致。Cloudflare Pages `mathphysics-3d` Production / `main` 部署 `7476c6e8-62f8-4f57-ae6b-b82b84518b17` 成功，来源提交 `fea5d57`，上传 **249** 个文件；通过 Cloudflare 官方 Wrangler 发布，产物 ZIP `/tmp/mathphysics-fresnel-geometry-production.zip` 的 SHA-256 为 `c06ec5379a4f5bab6e1d5b704037bb72b95dbaad02f53cdb71e0dfe9c175c46e`，ZIP 与本地 `dist` 逐文件一致。正式域名 https://mathphysics-3d.pages.dev 与本次部署地址 https://7476c6e8.mathphysics-3d.pages.dev 的专题 Chromium 各 **7/7 通过**（单 worker、无重试、退出码 0）；两域名首页、入口 JS、样式和专题动画共八次 GET 均 HTTP 200，且与本地构建逐字节一致。更早的子路径部署 `dd09d172-fd1d-418b-bc33-062030d7594d` 因根域名下错误引用 `/MathPhysics-3D/assets/` 未通过功能验收；其后成功的根路径部署 `fc1246d9-f840-42be-9120-4c2c7f6ed460` 是几何修复前构建。网页 ZIP 上传多次只传完 76/249 个文件，均未对不完整包执行发布；随后改用 Wrangler 完成完整 Production 部署。

线上关键资源在两个域名均返回 HTTP 200，且内容与 `dist` 逐字节一致；SHA-256：

- `index.html`：`38b4bb3a28dc903a9d69162c0f4831e44315a342e67116cda41d58254e60c67e`
- `assets/index-DmyIdnTj.js`：`e06795f41261a81ee155e0ae74582fdac22a1f6620a6ed2edf3168c23f217ebe`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/FresnelSingleSlitDiffractionAnimation-DJJ_or0c.js`：`f838fba45c8a5a8ff6ea985114e9295e8275a28ff4db1765f92b31938a88244f`

## 理想线偏振通过检偏器的马吕斯定律（2026-12-20）

新增高中物理专题 `senior-malus-law` 与专属懒加载二维 SVG。限定到达检偏器前已线偏振的光和理想线性检偏器：电场投影 `E=E₀cosθ`、强度关系 `I=I₀cos²θ`，其中 `θ` 为偏振方向与透振轴夹角，范围 `0°–90°`。默认 `I₀=100、θ=45°`，透射率 50%、透射强度 50；`θ=0°` 全透，`θ=90°` 理想消光。演示不涵盖未偏振光首次通过偏振片的平均减半、真实偏振片有限消光比、吸收/反射/散射或波长效应。动画依次讲解入射方向、电场投影和强度平方，进度不是物理时间；90° 时精确显示零透射并隐藏透射线。依据 [OpenStax University Physics Volume 3 §1.7](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization) 与 [HyperPhysics Crossed Polarizers](https://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/polcross.html)。专题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

**本地验收**：运行时专题 **171**、高中物理 **42**、结构化索引 **171/171**；完整 Vitest **329 文件、1962/1962 通过**，严格 TypeScript、根路径 Production 构建通过。边界测试覆盖 89.9999°、90°精确归零和负入射强度；Malus 专项 Chromium **6/6**（1 worker、无重试），全站根路径 Production 预览 Chromium **771/771**（4 workers、无重试），均退出码 0。来源链接修正后的主题数据与索引定向测试 **27/27** 通过。

**Production 发布与线上核验**：合并提交 `7181d5aa6a854751ae6a7d6f4f63cd175628d555` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Wrangler 4.176.0 将 250 个根路径构建文件部署到 Cloudflare Pages `mathphysics-3d` Production/main，部署 `b56dd690-ae3d-41ba-bfc5-adf78c35881c` 完成；本次新上传 180 个、复用已存在 70 个。正式域名 https://mathphysics-3d.pages.dev 与部署别名 https://b56dd690.mathphysics-3d.pages.dev 的 Malus 专项 Chromium 各 **6/6**（1 worker、无重试）。两域名首页、入口 JS、CSS 与 Malus 动画共八次 GET 均 HTTP 200，并与本地构建逐字节一致；发布包 `/tmp/mathphysics-malus-production.zip` 的 250 个文件与 `dist` 一致，SHA-256 `e3b5ac8e45d7fb3a7f68b78afb292e8fe113e8fb0837819db6be3b836458d99e`。

- `index.html`：`e8db44cf3cc6553c18cd007ddad48d03c9d67012a75ac557a13769099b284376`
- `assets/index-ePOzzrS0.js`：`abe50984e0b96ac3ddcd1fb3da6948f3a794b1b3a8ea565e1a56cfccd15a57c0`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/MalusLawAnimation-CDy_a6jP.js`：`d0c5f1d2635005a49ca8dc52332bb62572f3ab4dce45827c648369b35874a700`

## 杨氏双缝干涉：路差、亮暗纹与小角条纹（2026-12-20）

新增高中物理专题 `senior-young-double-slit-interference` 与专属懒加载 SVG，限定单色、相干、等振幅、零初始相位差的理想窄缝模型。用 `r₁=√(D²+(y−d/2)²)`、`r₂=√(D²+(y+d/2)²)` 计算有限源点路差 `Δl=r₂−r₁`；远屏近似 `Δl≈d sinθ`、`θ=atan(y/D)`；归一化强度 `I/Imax=cos²(πΔl/λ)`，亮纹 `Δl=mλ`，暗纹 `Δl=(m+½)λ`，小角时 `y_m≈mλD/d`、`β≈λD/d`。默认 `λ=550 nm、d=0.50 mm、D=1 m`，`β≈1.10 mm`，屏上位置扫描 ±6.6 mm。参数范围 λ 450–650 nm、d 0.20–1.00 mm、D 0.5–2.0 m；不模拟有限缝宽包络、非相干光或近场菲涅耳衍射。依据 [OpenStax §3.1](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference) 与 [§3.2](https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference)。主题为 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

新增高中物理专题 `senior-young-double-slit-interference` 与专属懒加载 SVG，限定单色、相干、等振幅、零初始相位差的理想窄缝模型。用 `r₁=√(D²+(y−d/2)²)`、`r₂=√(D²+(y+d/2)²)` 计算有限源点路差 `Δl=r₂−r₁`；远屏近似 `Δl≈d sinθ`、`θ=atan(y/D)`；归一化强度 `I/Imax=cos²(πΔl/λ)`，亮纹 `Δl=mλ`，暗纹 `Δl=(m+½)λ`，小角时 `y_m≈mλD/d`、`β≈λD/d`。默认 `λ=550 nm、d=0.50 mm、D=1 m`，`β≈1.10 mm`，屏上位置扫描 ±6.6 mm。参数范围 λ 450–650 nm、d 0.20–1.00 mm、D 0.5–2.0 m；不模拟有限缝宽包络、非相干光或近场菲涅耳衍射。依据 [OpenStax §3.1](https://openstax.org/books/university-physics-volume-3/pages/3-1-youngs-double-slit-interference) 与 [§3.2](https://openstax.org/books/university-physics-volume-3/pages/3-2-mathematics-of-interference)。主题为 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

本地验收：运行时专题 **168** 条、高中物理 **39** 条，索引 **168/168**；完整 Vitest **324 文件、1927/1927**，严格 TypeScript、索引检查、根路径 Production 构建通过。双缝 Chromium 专项 **5/5**（单 worker、无重试）、根路径 Production 预览全站 **751/751**（4 workers、无重试），退出码均为 0。动画块 **6.00 kB**（gzip **2.44 kB**）；构建保留既有 Zod 注释提示与 **891.51 kB** 3D 分块警告。独立审查后修复窄屏方向键、非有限参数和无障碍相位不一致，采用 401 点采样以避免参数边界的条纹混叠；窄屏为桌面浏览器视口模拟。

**Production 发布与线上核验**：源码提交 `7e38096e11d7a22ff2768184ba918be1fbd02f1e` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production / main 部署 `1d0b143e-a7b3-43bc-8091-be169bf69198` 状态 `success`，上传 **247** 个文件。直接上传 ZIP SHA-256 为 `41ee084b72cf08bb360095c3a2154759530eb664d61953abbac93319254afa5d`，247 个文件与本地 `dist` 逐文件一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://1d0b143e.mathphysics-3d.pages.dev 的双缝专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）。两域名首页、入口 JS、样式及专题动画共八次 GET 均 HTTP 200，且与本地构建逐字节一致，SHA-256：

- `index.html`：`9ce38bb963ae3939ea7c96a28d05dec8327d27c8f8a3dec44767d6692149e86a`
- `assets/index-C6Iq5wAX.js`：`e54eda750ec3f56dc2c882f22d35d7af68707c653999426fbf4dccfb8420754b`
- `assets/index-BAYlv0XA.css`：`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`
- `assets/YoungDoubleSlitAnimation-BK8GZA9R.js`：`b92aae7b0af5912dc68570ff01de02028c5c15631d29375a9d550d322bafe8a5`

## 康普顿散射：光子波长位移与电子反冲（2026-12-20）

新增高中物理专题 `senior-compton-scattering` 与专属懒加载 SVG 交互动画。限定单个光子与初始静止、可近似视为自由或弱束缚的电子碰撞；以入射光子沿 +x、散射光子位于 +x 轴上方为坐标，`Δλ=λ′−λ=λC(1−cosθ)`、`λC=h/(mₑc)=2.42631023538 pm`、`Eγ=hc/λ`、`Kₑ=Eγ−Eγ′`、`p⃗ₑ=p⃗γ−p⃗γ′`。滑块为入射波长 60–100 pm 和光子散射角 0–180°。默认 `λ=71 pm、θ=90°`，得 `Δλ≈2.426310 pm、λ′≈73.426310 pm、Eγ≈17.462563 keV、Eγ′≈16.885528 keV、Kₑ≈577.036 eV、pₑ≈24.291195 keV/c、φₑ≈−44.03754°`；前向散射零位移/零反冲，背散射最大位移 `2λC≈4.85262047 pm`。箭头共用动量比例尺，讲解分步不表示真实碰撞时间。显著束缚效应、初始电子动量、原子整体反冲、多体效应及散射截面不在模型范围。公式与适用条件依据 [OpenStax §6.3 The Compton Effect](https://openstax.org/books/university-physics-volume-3/pages/6-3-the-compton-effect)，电子康普顿波长采用 [NIST CODATA 2022](https://physics.nist.gov/cgi-bin/cuu/Value?ecomwl)。主题保持 `draft`、`lastReviewed=null`；教材映射与人工学科审核待完成。

本地验收：运行时专题 **167** 条、高中物理 **38** 条，结构化索引 **167/167**；完整 Vitest **323 文件、1915/1915**；严格 TypeScript、索引检查和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。修正后的康普顿 Chromium 专项 **5/5**，根路径 Production 预览全站 Chromium **746/746**（4 workers、无重试、退出码 0）。新增动画块 **8.38 kB**（gzip **2.97 kB**）；保留既有 Zod 注释提示及 **891.51 kB** 3D 分块警告。窄屏为桌面 Chromium 视口模拟，人工学科审核与教材映射待完成。

**Production 发布与线上核验**：源码提交 `81f93a91431205e7888955c92af13ad183dc31b1` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production / main 部署 `6885f6ef-763d-4e08-b928-0eea42a7ccbb` 状态 `success`，上传 **246** 个文件。直接上传 ZIP SHA-256 为 `c389d6b278a5f89e81b61e88a04382fd58d4e96d49e4e8071bb9a24d7c77b5b7`，246 个文件与本地 `dist` 逐文件一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://6885f6ef.mathphysics-3d.pages.dev 的康普顿专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）。两域名首页、入口 JS、样式及专题动画共八次 GET 均 HTTP 200，且与本地构建逐字节一致，SHA-256：

- `index.html`：`6761d3e8d453931cb7a0a98db396fe166a7cc279c3ec26d9b7d78662f7a77fb6`
- `assets/index-JA4IogxB.js`：`6c495bd77849561014bba6573cbbf083721e7900eec47a16676e35d8922b351a`
- `assets/index-C6YzKejs.css`：`1c4a390d2bfc88402ebd44ca58799a078f1cd61cc9a546f049718badbaa17370`
- `assets/ComptonScatteringAnimation-W4XteKU0.js`：`575a1d15bfbe10f5e2d64f5783d879946cbe9a0e52a1f8bef6447cb5ca2d9d29`

## 静止介质中的一维声波多普勒效应（2026-12-20）

新增高中物理专题 `senior-doppler-effect` 和专属懒加载 SVG 动画。限定静止均匀介质、波沿 +x 传播且观察者位于声源前方，`vₛ`、`vₒ` 沿 +x 为带符号速度，限制 `|vₛ|<v`、`|vₒ|<v`。前方波长 `λ₊=(v−vₛ)/fₛ`，接收频率 `fₒ=fₛ(v−vₒ)/(v−vₛ)`；源速改变波峰间距，观察者速度改变遇波速度。默认 `v=343 m/s、fₛ=440 Hz、vₛ=+30 m/s、vₒ=−10 m/s`，得到 `λ₊≈0.711364 m、fₒ≈496.230 Hz`。声爆、冲击波、运动介质及反射不在模型范围。来源：[OpenStax §17.7](https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect)、[§17.8](https://openstax.org/books/university-physics-volume-1/pages/17-8-shock-waves)、[UC Davis LibreTexts §8.4](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_7C_-_General_Physics/8%3A_Waves/8.4%3A_Doppler_Effect)。主题为 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。

本地验收：运行时专题 **166**、高中物理 **37**、结构化索引 **166/166**；严格 TypeScript、索引检查、根路径 Production 构建通过；定向模型/组件/专题测试 **47/47**，完整 Vitest **321 文件、1905/1905**，多普勒 Chromium **4/4**，根路径 Production 预览全站 Chromium **741/741**。动画块 **7.04 kB**（gzip **2.48 kB**）；构建保留既有 Zod 注释及 **891.51 kB** 的 3D 分块警告。独立复核未发现公式或方向错误；窄屏讲解文字需要横向滚动，测试为桌面 Chromium 视口模拟。

**Production 发布与线上核验**：源码提交 `9215540270550ec6d72a490aa2fef332104b3121` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / main 部署 `816b7c43-237d-4d64-a475-ac88accd524a` 状态 `success`，上传 **245** 个文件。直接上传 ZIP SHA-256 为 `e6b593ab63e93fc408ffd5fec3252952d6cf3a22690d0315c81fa7158a4a6df5`，245 个文件与本地 `dist` 逐文件一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://816b7c43.mathphysics-3d.pages.dev 的多普勒专题 Chromium 各 **4/4 通过**（单 worker、无重试、退出码 0）。两域名首页、入口 JS、样式与动画块共八次 GET 均 HTTP 200、与本地构建逐字节一致，SHA-256：

- `index.html`：`bd61a7178361222f7be4ed52e1ef4cdd084c78c830fad4de13ede479fc99f4b5`
- `assets/index-BuU4BK5T.js`：`b7c423c3c1cde608017b4d08633417241fd5bbb328ae11662b21a889e8ccf4fe`
- `assets/index-BoJSv55a.css`：`9ab38b66bcc4ad05a33f2e8085a2f92c271d09ef2b0468303f7b94ac5d212349`
- `assets/DopplerEffectAnimation-g3DoDBen.js`：`32d2c86b3b27c3eae1ffdc708ff787b91cf40c76facf19d4002f00033dc960ea`

## 已完成代码批次：临界与过阻尼串联 RLC 电路的自由响应（2026-12-20）

新增高中物理专题 `senior-critical-overdamped-series-rlc-response` 与专属懒加载 SVG 动画，限定无外源理想串联 RLC 回路，并按流入正极板定义 `i=dq/dt`，初态 `q(0)=Q₀>0、i(0)=0`。展示 `Lq″+Rq′+q/C=0`、`γ=R/(2L)`、`ω₀=1/√(LC)`、`ζ=γ/ω₀`。临界 `ζ=1` 时 `q=Q₀(1+ω₀t)e^(−ω₀t)`、`i=−Q₀ω₀²t e^(−ω₀t)`；过阻尼 `ζ>1` 时 `α=√(γ²−ω₀²)`，`q=Q₀e^(−γt)[cosh(αt)+(γ/α)sinh(αt)]`、`i=−Q₀ω₀²/α·e^(−γt)sinh(αt)`。用 `R=2ζ√(L/C)` 让电阻与阻尼比联动。展示 `U_C=q²/(2C)`、`U_L=Li²/2`、`d(U_C+U_L)/dt=−Ri²` 及累计耗散 `E_R=U₀−U_C−U_L`。默认 `L=10 mH、C=100 μF、Q₀=5 mC、ζ=2`，得 `ω₀=1000 rad/s、R=40 Ω、α≈1732.051 rad/s、τslow≈0.00373205 s`；一个慢衰减时间常数处 `q≈1.981675 mC、i≈−0.530987 A`。进度 `0–100%` 映射 `0–5τslow`，有限终点保留正的电荷和储能尾项。公式依据 [OpenStax University Physics Volume 2 §14.6](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)；临界/过阻尼闭式解由章节中的二阶方程及给定初值推导，不声称教材逐式列出。主题保持 `draft`、`lastReviewed=null`，中国教材映射与人工学科审核待完成。

本地验收：索引 **164/164**、高中物理 **35** 项；严格 TypeScript 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；完整 Vitest **317 文件、1861/1861 通过**；本专题 Chromium **6/6**，根路径 Production 预览全站 Chromium **731/731**。新增动画块 **11.85 kB**（gzip **3.46 kB**）。构建仍有既有 Zod 注释位置提示及 **891.51 kB** 的 3D 大分块警告；窄屏为桌面 Chromium 视口模拟，不等同真机或真实读屏验收。Production 上传、线上核验与 Turnstile 状态另行记录。

**Production 发布与线上核验**：源码提交 `a233b1b5e92ced5ef33563bf93ad76c6b160eeec` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / main 部署 `f66dc921-7045-42ba-89a6-9aa607c80d48` 状态 `success`，上传 **243** 个文件。直接上传 ZIP SHA-256 为 `dc547f9aea9505b81dc577f6d030d453616019ade610f841987bf801078bc772`，其中 243 个文件与本地 `dist` 逐文件一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://f66dc921.mathphysics-3d.pages.dev 的本专题 Chromium 各 **6/6 通过**（单 worker、无重试、退出码 0）。两域名首页、入口 JS、样式和本专题动画块共八次 GET 均 HTTP 200，与本地构建哈希和字节数一致：

- `index.html`：`ca2fc9efb59443966e3de321bbd7e40a7335aca3fb01253b024c2dcd7fa73577`
- `assets/index-BJ_Uo8cC.js`：`3e74fee1f28c973d419b639acc1dd79abfb113e46566e577906fbbbb43c2ae2d`
- `assets/index-DzjlTSEo.css`：`77d96f79a8f1281c765ee8bbe7205a998bc15b82d39d1de1db11c207343ebf13`
- `assets/SeniorCriticalOverdampedSeriesRlcAnimation-ChtDvLSF.js`：`954da4b29f86ca4ceaa9ef92638c3f6e96f801f42054235bb8727d0a0f29aff7`

**Turnstile 检查（2026-12-20）**：此前已有登录会话直接进入账户主页，未触发挑战，不能据此确认验证通过。随后退出并重新登录，Cloudflare 登录页的 Turnstile 控件先显示 “Verifying…”，之后明确显示 **“Success!”**；提交登录后进入账户主页，确认安全验证成功且登录会话已恢复。

## 理想 RC 电容放电专题（2026-12-20）

新增高中物理专题 `senior-rc-discharging` 与专属懒加载 SVG 动画。模型限定电源断开后由理想电容、固定正电阻构成的闭合单回路，`τ=RC`，`q=Q₀e^(−t/τ)`、`V_C=V₀e^(−t/τ)`；把沿实际放电方向的电流定义为正，`I_d=−dq/dt=(V₀/R)e^(−t/τ)`，`V_R=I_dR=V_C`。电容储能 `U_C=U₀e^(−2t/τ)`，电阻功率 `P_R=I_d²R=V_CI_d`，满足 `dU_C/dt=−P_R`，累计耗散 `E_R=U₀−U_C`。动画进度映射 `0–5τ`，有限终点保留非零电荷和储能。默认 `R=1000 Ω、C=1 mF、V₀=10 V`，`τ=1 s、Q₀=10 mC、I₀=10 mA、U₀=50 mJ`；`1τ` 时 `U_C≈6.767 mJ、E_R≈43.233 mJ`，`5τ` 时电荷剩余约 `0.674%`、储能剩余约 `0.00454%`。依据 [OpenStax University Physics Volume 2 §10.5](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 和 [UC Davis Physics LibreTexts §3.5](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。专题保持 `draft`、`lastReviewed=null`；教材章节映射和人工学科审核待完成。

本地验收：运行时专题 **165** 条、高中物理 **36** 条，结构化索引 **165/165**；严格 TypeScript、索引检查及 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **319 文件、1886/1886 通过**；RC 放电专题 Chromium **5/5**，根路径 Production 预览全站 Chromium **737/737**（3 workers、无重试）。新动画块 **9.34 kB**（gzip **3.24 kB**）。构建仍有既有 Zod 注释位置提示及 **891.51 kB** 3D 大分块警告；窄屏为桌面 Chromium 视口模拟，不等同真机或真实读屏验收。主题保持 `draft`、`lastReviewed=null`，中国教材映射和人工学科审核待完成。

**Production 发布与线上核验**：源码提交 `e94d6c8bff0936db03506771b76ba09eb970a166` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / main 部署 `fc4a2e34-c412-44cb-a5be-7e9449ba8f20` 状态 `success`，上传 **244** 个文件。直接上传 ZIP SHA-256 为 `224cb02f5aba901a4fa590fd8d30c801f841bd2bfc0d9e392f38b9fe54ab9e44`，其中 244 个文件与本地 `dist` 逐文件一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://fc4a2e34.mathphysics-3d.pages.dev 的 RC 放电专题 Chromium 各 **5/5 通过**（单 worker、无重试、退出码 0）。两域名首页、入口 JS、样式与专题动画共八次 GET 均 HTTP 200，与本地构建逐字节一致，SHA-256：

- `index.html`：`7ae49e0a400e20cdf37ee40a03b95a02ee31e79210fe08b21d8991e7fb8b5f47`
- `assets/index-gaXaRGLD.js`：`5724d88f6ee7412029bc05aeecc4118e34691136ac734915f828c4fbf9daeac2`
- `assets/index-ByDPRCk1.css`：`f1be2a70f104f5fa9e5d4c0ba4ec2684e6806d3dbea5fd2c7cec7fdb7c699ecc`
- `assets/SeniorRcDischargingAnimation-CKJUldgK.js`：`9f955dabc9bc3f4b8d2658c686f7f4d5b1b58726878dd5f63a08a15201e3f3fa`

## 已完成代码批次：理想 LC 电路的电磁振荡（2026-12-19）

新增高中物理专题 `senior-ideal-lc-oscillation` 与专属懒加载 SVG 动画，限定无电阻、无外源的理想闭合串联 LC 回路，初态为电容带电且电流为零。按流入所选正极板定义电流，展示 `Lq''+q/C=0`、`ω₀=1/√(LC)`、`T=2π/ω₀`、`q(t)=q₀cos(ω₀t)`、`i(t)=dq/dt=−ω₀q₀sin(ω₀t)`、`V_C+V_L=0` 及 `U_C=q²/(2C)`、`U_L=Li²/2`、`U_C+U_L=U₀=q₀²/(2C)`。进度 `p∈[0,1]` 映射一个周期内物理时间 `t=pT`。默认 `L=2 H、C=0.005 F、q₀=0.02 C`，得 `ω₀=10 rad/s、T≈0.628319 s、电流峰值0.2 A、U₀=0.04 J`；按正极板流入约定，`i(T/4)=−0.2 A`。明确排除电阻、阻尼、外源驱动、寄生参数及损耗。

公式依据：[OpenStax University Physics Volume 2 §14.5](https://openstax.org/books/university-physics-volume-2/pages/14-5-oscillations-in-an-lc-circuit) 与 [OpenStax College Physics 2e §23.12](https://openstax.org/books/college-physics-2e/pages/23-12-rlc-series-ac-circuits)。运行时主题 **161** 条、高中物理 **32** 条，结构化索引 **161/161**；严格 TypeScript、索引检查与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **311 文件、1796/1796 通过**；LC 专项 Chromium **4/4**，根路径 Production 预览全站 Chromium **715/715**。首轮完整 Vitest 为 **1795/1796**，唯一失败是内容覆盖文档缺LC索引行，补齐并重跑全绿。独立审查发现播放期间实时读数每50ms更新且处于 `aria-live` 区域，已移除高频播报并增加组件断言；定向组件与覆盖测试 **9/9**。动画块 **9.73 kB**（gzip **3.04 kB**）；构建仍显示既有 Zod 注释提示及大于500 kB的3D分块警告。窄屏为桌面Chromium视口模拟，不等同真机/真实读屏；主题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。所有代码批次完成前不执行 Turnstile、Cloudflare Pages Production 发布或线上核验。

## 已完成代码批次：受迫串联 RLC 正弦稳态与共振（2026-12-19）

新增高中物理专题 `senior-series-rlc-resonance` 与专属懒加载 SVG 动画，限定理想串联 RLC 在外部正弦源下已达到稳定周期响应的频域模型。展示 `X_L=ωL`、`X_C=1/(ωC)`、`Z=√(R²+(X_L−X_C)²)`、`I_rms=V_rms/Z`、`φ=atan2(X_L−X_C,R)`、`cosφ=R/Z` 与平均有功功率 `P̄=I_rms²R`；共振时 `ω₀=1/√(LC)`、`f₀=1/(2π√(LC))`、`Z=R`、`I_rms=V_rms/R`。默认 `L=10 mH、C=100 μF、R=10 Ω、V_rms=12 V、f/f₀=1`，得 `f₀≈159.155 Hz、X_L=X_C=10 Ω、I_rms=1.2 A、P̄=14.4 W`。低于共振频率时 `X_C>X_L` 呈容性，高于共振频率时 `X_L>X_C` 呈感性；正相位为感性（源电压超前电流），负相位为容性（电流超前源电压）。动画相位 `θ=2πp` 只覆盖一个稳态周期，不模拟接通暂态。公式来源：[OpenStax College Physics 2e §23.12](https://openstax.org/books/college-physics-2e/pages/23-12-rlc-series-ac-circuits)；自由响应边界参照 [OpenStax University Physics Volume 2 §14.6](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)。

本地验收：运行时专题 **163** 条、高中物理 **34** 条，结构化索引 **163/163**；严格 TypeScript、索引检查和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **315 文件、1839/1839 通过**；专题 Chromium **5/5**，根路径 Production 预览全站 Chromium **725/725**。新动画块 **14.34 kB**（gzip **4.69 kB**）。构建仍有既有 Zod 注释位置提示和 **891.51 kB** 长方体 3D 分块警告。窄屏为桌面 Chromium 模拟，不等同真实手机触控或读屏验收；主题保持 `draft`、`lastReviewed=null`，教材映射与人工学科审核待完成。

**Production 发布与线上核验**：源码提交 `128937e71182a76736f4a11fcea7dc7dc53fd832` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / main 部署 `fe5ecea2-eb41-4c58-9e38-69921554ddb3` 状态 `success`，242 个文件上传成功。直接上传 ZIP 的 SHA-256 为 `fb1e05f84154254be1328ab92cb4acc61a2aa974f2cb3de179031552ffd7a1af`，文件集及内容逐个与该提交构建的 `dist` 一致；直接上传元数据不证明源码提交，源码和线上资源分别核验。

正式域名 https://mathphysics-3d.pages.dev 和本次部署地址 https://fe5ecea2.mathphysics-3d.pages.dev 的 RLC 共振专题 Chromium 测试各 **5/5 通过**（1 worker、无重试、退出码 0）。两域名各三个资源共六次 GET 均 HTTP 200，且与本地构建逐字节一致：`index.html` SHA-256 `6e7918faa19a64d1a8426c0f9ea85ee43417fcd59597cc47d5c40d84fbd56d6e`；`assets/index-DLdWeiZU.js` 为 `add706bf9ced5fdfed0e5192d01c0ee6f2b8d0bb163e901f4c77607f0bb00f23`；`assets/SeniorSeriesRlcResonanceAnimation-D43JbtZQ.js` 为 `39ec2f41a49813d5260b8f6950933976d5fc2ba9629e781f82522b2d2a6ed476`。Turnstile 安全验证按要求留到最后。

## 已完成代码批次：理想变压器的匝数比与电压、电流关系（2026-12-19）

新增高中物理专题 `senior-ideal-transformer` 与专属懒加载 SVG 动画。限定共享变化磁通的单相稳态正弦理想变压器和纯电阻负载，展示 `v_P=−N_P dΦ/dt`、`v_S=−N_S dΦ/dt`、`V_S,rms/V_P,rms=N_S/N_P`、`I_S,rms/I_P,rms=N_P/N_S`（RMS 电流大小比）以及理想条件下输入与负载平均有功功率相等。默认 `N_P=200、N_S=25、V_P=120 V RMS、R_L=12 Ω`，得 `V_S=15 V RMS、I_S=1.25 A RMS、I_P=0.15625 A RMS`，两侧平均有功功率均为 `18.75 W`。瞬时量按 `√2·RMS·sinφ` 显示，进度 `p` 映射 `φ=2πp` 而非物理时间、频率或周期；磁通箭头只示方向，示意线圈匝数不按参数比例。明确排除励磁、漏磁、绕组损耗、磁滞、涡流、饱和、相位差与其他非理想效应，模型电压不表示现实器件的安全等级或可实现性。

公式依据：[OpenStax University Physics Volume 2 §15.6 Transformers](https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers) 与 [OpenStax College Physics 2e §23.7 Transformers](https://openstax.org/books/college-physics-2e/pages/23-7-transformers)。运行时专题 **158** 条、高中物理 **29** 条，索引 **158/158**；严格 TypeScript、索引检查、根路径 Production 构建通过；完整 Vitest **305 文件、1738/1738 通过**；本专题 Chromium **4/4**，根路径 Production 预览全站 Chromium **703/703**。初轮回归暴露覆盖文档漏列和根路径预览配置不一致，补齐记录并显式统一Production根路径后全量复测通过。动画块 **10.67 kB**（gzip **3.74 kB**）。构建保留既有 Zod 注释提示和长方体 3D 块 **891.51 kB** 警告。窄屏为桌面视口模拟，不等同真机/读屏验收；主题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核待完成。Turnstile、Cloudflare Pages Production 发布与线上核验按要求留待全部代码批次完成后处理。

## 已完成代码批次：理想串联 RL 电路的直流通电暂态（2026-12-19）

新增高中物理专题 `senior-ideal-rl-energizing` 与专属懒加载 SVG 动画，限定恒定正直流源在 `t=0` 接入、固定 `R>0`、`L>0` 且 `I(0)=0` 的理想串联 RL 回路。展示 `ε−L dI/dt−IR=0`、`τ=L/R`、`I(t)=(ε/R)(1−e^{−t/τ})`、`V_R=RI`、被动符号约定下 `V_L=L dI/dt=εe^{−t/τ}`、反电动势 `ε_L=−L dI/dt`、`U_L=½LI²` 与能量关系 `εI=I²R+dU_L/dt`。默认 `R=4 Ω、L=2 H、ε=12 V`，`τ=0.5 s`、`I∞=3 A`；`t=τ` 时 `I≈1.896 A、V_R≈7.585 V、V_L≈4.415 V、U_L≈3.596 J`。动画进度 `p` 映射 `t=5τp`；在 `5τ` 时电流约达稳态的 99.326%、储能约达终值的 98.661%，均非精确终值。排除断电衰减、交流、其他拓扑、线圈电阻、磁芯损耗/饱和及寄生参数。

公式依据：[OpenStax University Physics Volume 2 §14.4 RL Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits) 与 [OpenStax College Physics 2e §23.10 RL Circuits](https://openstax.org/books/college-physics-2e/pages/23-10-rl-circuits)。运行时专题 **159** 条、高中物理 **30** 条，结构化索引 **159/159**；严格 TypeScript、索引检查和根路径 Production 构建通过。完整 Vitest **307 文件、1757/1757 通过**；RL 定向 Chromium **4/4**，根路径 Production 预览全站 Chromium **707/707**。RL 定向测试首次因预览未显式设置根路径 `VITE_BASE_PATH=/` 而跑入仓库子路径，统一环境后通过；首次全量 Vitest 暴露覆盖索引文档漏列，补记后全量复测通过。新动画块 **9.92 kB**（gzip **3.38 kB**）；构建仍提示既有 Zod 注释及 3D 大分块警告。自动化窄屏为桌面视口模拟，不等同真机/读屏验收；主题保持 `draft`、`lastReviewed=null`，课程映射和人工学科审核待完成。所有代码批次完成后再进行 Turnstile、Cloudflare Pages Production 发布及线上核验。

## 已完成代码批次：理想串联 RL 电路的直流断电暂态（2026-12-19）

新增高中物理专题 `senior-ideal-rl-discharging` 与专属懒加载 SVG 动画。限定电源在 `t=0` 切出后 R、L 仍组成闭合续流回路，`I(0+)=I₀>0` 并沿原方向取正：`L dI/dt+RI=0`、`τ=L/R`、`I(t)=I₀e^(−t/τ)`。被动参考电感端电压 `V_L=L dI/dt=−RI`，同向续流感应电动势 `ε_ind=−L dI/dt=+RI`；磁能 `U_L=½LI²=U₀e^(−2t/τ)` 由电阻功率 `P_R=RI²` 耗散，累计热量 `Q_R=U₀−U_L`，满足 `U_L+Q_R=U₀`。默认 `R=4 Ω、L=2 H、I₀=3 A`，`τ=0.5 s、U₀=9 J`；`1τ` 时 `I≈1.103638 A、V_L≈−4.414553 V、ε_ind≈+4.414553 V、U_L≈1.218018 J、Q_R≈7.781982 J`。进度映射 `t=5τp`，有限 `5τ` 时保留非零指数尾项。排除断路、开关电弧、交流、寄生参数、线圈电阻及非理想磁芯效应。

公式依据：[OpenStax University Physics Volume 2 §14.4 RL Circuits](https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits) 与 [OpenStax College Physics 2e §23.10 RL Circuits](https://openstax.org/books/college-physics-2e/pages/23-10-rl-circuits)。运行时主题 **160** 条、高中物理 **31** 条，结构化索引 **160/160**；严格 TypeScript、索引检查和 `VITE_BASE_PATH=/` 根路径 Production 构建通过。完整 Vitest **309 个文件、1776/1776 通过**；断电专题 Chromium **4/4**，根路径 Production 预览全站 Chromium **711/711**。曾因全站 Preview 未继承根路径环境变量导致无效失败，统一测试进程与 Preview 的 `VITE_BASE_PATH=/` 后全量复测通过。新动画块 **10.99 kB**（gzip **3.51 kB**）；构建保留既有 Zod 注释位置提示与 3D 大分块警告。窄屏为桌面视口模拟，不等同真实手机或读屏验收；主题保持 `draft`、`lastReviewed=null`，课程映射和人工学科审核待完成。所有代码批次完成后再处理 Turnstile、Cloudflare Pages Production 发布与线上核验。

## 欠阻尼串联 RLC 电路的自由振荡（2026-12-19）

新增高中物理专题 `senior-underdamped-series-rlc-oscillation` 与专属懒加载 SVG 动画，限定无外源的理想欠阻尼串联 RLC 闭合回路。按流入所选正极板取 `i=dq/dt`，从 `q(0)=Q₀>0、i(0)=0` 出发；展示 `Lq''+Rq'+q/C=0`、`γ=R/(2L)`、`ωd=√(1/(LC)−γ²)`，及正确满足初始零电流的解 `q=Q₀e^(−γt)[cos(ωdt)+(γ/ωd)sin(ωdt)]`、`i=−Q₀/(LCωd)e^(−γt)sin(ωdt)`。电容与电感储能分别为 `U_C=q²/(2C)`、`U_L=Li²/2`，满足 `d(U_C+U_L)/dt=−Ri²`；累计耗散 `E_R=U₀−U_C−U_L`，不是瞬时功率。默认 `L=10 mH、C=100 μF、R=2 Ω、Q₀=5 mC`，`γ=100 s⁻¹、ωd≈994.987 rad/s、Td≈0.00631484 s、U₀=0.125 J`。滑块范围 `L=10–100 mH、C=10–100 μF、R=0.1–5 Ω、Q₀=1–10 mC` 全域满足严格欠阻尼，最坏 `ζ=0.25`；进度映射 `0–5Td`，有限终点仍显示非零储能。排除临界/过阻尼、外源驱动、非理想器件和寄生损耗。公式来源：[OpenStax University Physics Volume 2 §14.6](https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits)。主题仍为 `draft`、`lastReviewed=null`，教材映射及人工学科审核待完成。所有代码批次完成前，不执行 Turnstile、Cloudflare Pages Production 发布或线上核验。

严格 TypeScript、结构化索引 **162/162** 和 `VITE_BASE_PATH=/` 根路径 Production 构建通过；完整 Vitest **313 文件、1817/1817 通过**；RLC 专项 Chromium **5/5**，根路径 Production 预览全站 Chromium **720/720**。新动画块 **11.24 kB**（gzip **3.28 kB**）。构建保留既有 Zod 注释位置提示与 **891.51 kB** 长方体 3D 分块警告；窄屏仅为桌面 Chromium 视口模拟。本地验证和归档不表示线上发布或核验。

## 已完成代码批次：理想旋转线圈交流发电机的磁通与感应电动势（2026-12-19）

新增高中物理专题 `senior-ac-generator` 与专属懒加载 SVG 动画。限定刚性 N 匝线圈在恒定均匀静磁场中以恒角速度转动，按法向初始与 B 同向及右手定则定义绕组正向，展示 `Φ=BA cosθ`、`θ=ωt`、`ε_C+=−N dΦ/dt=NBAω sinθ`、`ε₀=NBAω`、`f=ω/(2π)`、`T=2π/ω` 与纯电阻负载 `I=ε_C+/R`。默认 N=20、B=0.5 T、A=0.02 m²、ω=10 rad/s、R=5 Ω，得峰值电压 2 V、峰值电流 0.4 A、f≈1.59155 Hz、T≈0.62832 s。模型用理想滑环输出交流；不模拟分裂环脉动直流、线圈电阻、自感、负载电感或损耗。ω=0 时固定初始磁通 BA、ε=I=0，无周期也不把进度解释为时间。

最初专项暴露四分之三周期理论零磁通因浮点余数显示为 `−0.000000`；已按峰值容差钳为精确 0，并增加模型断言。高中物理计数由 27 增至 28，主题总数由 156 增至 157。严格 TypeScript、结构化索引检查（157/157）、根路径 Production 构建通过；完整 Vitest **304 文件、1726 项通过**；专题 Chromium **5/5**，根路径 Production 预览全站 Chromium **699/699**。新动画块 **8.73 kB**（gzip **3.54 kB**）；构建仍提示既有 Zod 注释位置与长方体 3D 分块警告。窄屏为桌面视口模拟，不等同真机或读屏验收；主题保持 `draft`、`lastReviewed=null`，课程映射和人工学科审核待完成。按用户要求，代码批次继续完成后再进行 Turnstile、Cloudflare Pages Production 发布及线上核验。

理想变压器、RL通电暂态、RL断电暂态、理想LC振荡与欠阻尼串联RLC自由振荡均已完成代码归档；本批只记录本地代码和测试，不表示Production发布或线上核验已完成。

## 已完成代码批次：滑动导体棒的动生电动势与楞次定律（2026-12-19）

新增高中物理专题 `senior-motional-emf` 与懒加载 SVG 动画，按出屏正磁通法向及逆时针正环向实现 `Φ=B_zℓx`、`ε=−B_zℓv`、`I=ε/R`、`|F_B|=|I|ℓB`，并展示恒速能量关系 `F_extv=I²R`。明确限定垂直匀强静磁场、直线恒速滑动棒与固定总电阻；不延伸至自感/互感、摩擦、加速度或时变/非均匀场。默认值在 t=0.5 s 得 `Φ=−0.30 Wb`、`ε=+0.40 V`、`I=+0.10 A`、磁力 `0.020 N`，输入功率与电阻耗散各 `0.040 W`。高中物理计数由 26 增至 27，主题总数由 155 增至 156。

严格 TypeScript、结构化索引检查、根路径 Production 构建通过；完整 Vitest **302 文件、1713 项通过**；本专题 Chromium **4/4**，根路径 Production 预览全站 Chromium **694/694**。首次完整单测发现内容覆盖文档缺少新主题索引行，补齐后全量重跑通过；生产预览专项与根路径环境统一后通过。新动画块 7.14 kB（gzip 2.78 kB）；构建仍有既有 Zod 注释提示与长方体 3D 分块警告。自动化窄屏为桌面视口模拟，不代表真机或读屏验收。主题保持 `draft`、`lastReviewed=null`，课程映射和学科审核待完成。按用户要求，先继续路线图代码批次，全部完成后再做 Turnstile、Cloudflare Pages Production 发布与线上核验。

## 阶段十一：三级目录中的当前课程定位（2026-12-19）

在专题详情页打开课程目录时，自动展开当前知识点所属的学段、学科与章节，并以文字、边框及 `aria-current` 标记当前项；必要时仅滚动目录面板以显示当前项，不强制滚动页面或打断手动浏览其他分支。重新打开目录时恢复当前路径；键盘激活专题并关闭目录后焦点回到目录入口。首页与未知专题不会误标。未更改课程内容、公式或动画。

索引检查、严格 TypeScript 与根路径生产构建通过；完整 Vitest **299 文件、1700 项通过**。生产预览 Chromium 目录及按需加载专项 **25 项通过**，全站 **687 项通过、0 失败**（3 workers、无重试，退出码 0）；独立审阅后收紧两处测试断言，最终目录专项 **24 项通过**。覆盖 320px 深浅主题下的面板定位、页面滚动位置、手动展开、课程切换与键盘焦点；窄屏测试为桌面浏览器模拟，不等同真实手机或读屏验收。

**Production 发布与线上核验**：构建源码提交 `273ee30a6a88c3d7c1e71e8e66069d2a00aac66c` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端；Cloudflare Pages `mathphysics-3d` Production / main 部署 `0dcc06a0-1e7c-43a9-812c-e87ccee4ea9a` 状态 `success`，234 个文件上传成功。直接上传 ZIP 的 SHA-256 为 `98b954ebd72298c5a977100bc3b013f230cfd1c6d94126c43e27355ec0d4ff33`，文件集及内容逐个与隔离工作树的生产 `dist` 一致；直接上传元数据不证明源码提交，构建提交与线上资源字节分别核验。

正式域名 https://mathphysics-3d.pages.dev 和实际部署别名 https://0dcc06a0.mathphysics-3d.pages.dev 的课程目录及按需加载 Chromium 专项各 **25 通过、0 失败**（1 worker、无重试、退出码 0）。两域名各五个资源共十次 GET 均 HTTP 200、与本地构建逐字节一致；首次资源核验脚本将多个数据块文件名拼接而导致 URL 格式错误（退出码 3），修正指定单个文件后重跑十项均通过。SHA-256：
- `index.html`：`dcc91ca91d753b8b5d1d6baba80574c288aea1072a0c2064517de439647e7390`
- `assets/index-gFGsx5kM.js`：`b3551c7e0654b1d1a55fd63818b1ec1e33e1056ca55e4d5566b6b114509bce45`
- `assets/index-DvgPoEXc.css`：`01dc64ce2482a1d1e5bd821731bda69c3094fdfad1d79c63529d8f8b9c13935e`
- `assets/TopicPage-DV94KKCH.js`：`1d098d15ae4a0c5f54bc1aa64050a2caf8317b32ff1e2a2570bdd087e991eced`
- `assets/topics-DVLPvBN1.js`：`2253ca4b59fe7a38c97020113e0eed3660bf60db48a93675f425ad53769df842`

## 阶段十：界面状态说明同步（2026-12-19）

首页首屏、课程范围提示、全局导航与页脚不再显示过时的阶段七进行中说明；首屏改为介绍按学段、学科与章节浏览、搜索、交互演示、收藏与学习进度，保留已有知识待学科审核的提示。没有更改课程目录结构、主题数据、公式或动画。

索引检查、严格 TypeScript 与根路径生产构建通过；完整 Vitest **299 文件、1698 项通过**；最终生产预览 Chromium 目录、加载与文案专项 **17 项通过**，全站 **679 项通过、0 失败**（3 workers、无重试，退出码 0）。新增 320 与 1280px 桌面浏览器视口下文案与横向溢出断言，不等同真实手机验收。独立只读审阅未发现具体问题。首次构建日志显示成功，但包装脚本读取退出码时出错而退出 2；随后单独重新构建并取得退出码 0。

**Production 发布与线上核验**：构建源码提交 `189d9a13620fd5616a568a6b0597439d929831f9` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端；Cloudflare Pages `mathphysics-3d` Production / main 部署 `f9f786e3-3138-41e7-a92b-9d108a081a55` 状态 `success`，234 个文件上传成功。直接上传 ZIP 的 SHA-256 为 `6a9a99bcb7df42b4c56a70b38f5eff7dfda4a8845a0f54444cb0ccfd9a220411`，文件集及内容逐个与本地 `dist` 一致；直接上传元数据不证明源码提交，构建提交与线上资源字节分别核验。

正式域名 https://mathphysics-3d.pages.dev 和实际部署别名 https://f9f786e3.mathphysics-3d.pages.dev 的课程目录、状态文案及按需加载 Chromium 专项最终各 **17 通过、0 失败**（1 worker、无重试、退出码 0）。部署别名首轮为 15 通过、2 超时：一项页面加载超时，另一项等待主题切换控件超时；随后单独重跑 17 项全部通过。两域名各五个资源共十次 GET 均 HTTP 200、与本地构建逐字节一致；SHA-256：
- `index.html`：`5a0d5b9304b7ee86154b39628a4a17c9bcc941fa8650734c5971146a6d56f4d4`
- `assets/index-2cfluI6f.js`：`78a11f3283a810e7f39077a35962276c0373af03096f3857db03ef8833c42617`
- `assets/index-DEG0LHPy.css`：`f71a29c158cba214ec884772f1fc6be779c97bc4c97c9d070d57e2aa609f2c8d`
- `assets/TopicPage-BrFqgcym.js`：`86c10d3fe4ddf5ce7cb516da11e75f696d4e30fadbdf9e7d06a3cbd8b64b8c7b`
- `assets/topics-DVLPvBN1.js`：`2253ca4b59fe7a38c97020113e0eed3660bf60db48a93675f425ad53769df842`

## 阶段九：三级课程目录可读性（2026-12-19）

在保留原有三级目录结构、链接及交互的前提下，增大章节和知识点文字至 13px，计数和说明文字至 12px，章节与知识点交互区最小高度为 44px；改善深浅主题下文字颜色，浅色主题的展开和悬停状态使用较深的强调色。长章节文字可换行，窄屏目录仍在面板内滚动。目录没有修改课程内容或动画。

索引检查、严格 TypeScript 和根路径生产构建通过；完整 Vitest **299 文件、1697 项通过**，随后将冲量专题异步 KaTeX 断言进一步限定到核心公式卡，`App.test.tsx` 单独 **17 项通过**。首次完整单测因该断言未等待异步公式而有 1 项失败，修正等待后重跑全过。最终生产预览 Chromium 目录与懒加载专项 **15 项通过**，全站 **677 项通过、0 失败**（3 workers、无重试，退出码 0）；覆盖 320、470、760、950、1280px 的深浅主题、章节文字尺寸、触控区域、目录滚动和键盘关闭。视口测试为桌面浏览器模拟，不等同真实手机或读屏验收。此前一次全站回归中，审阅时的另一次构建覆盖了正在测试的 `dist` 并更改资源基路径，该轮退出码 130，不作为验收；恢复根路径构建后重跑得到上述结果。

**Production 发布与线上核验**：构建源码提交 `0fa054a974eebcd31761326e2ede99f1da63385a` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端；Cloudflare Pages `mathphysics-3d` Production / main 部署 `3e0eea66-66e3-418f-b425-eec1ea18e379` 状态 `success`，234 个文件上传成功。直接上传 ZIP 的 SHA-256 为 `316aa47feefa5b890c13e58ec07f54821f72fa5d20d62cb5819360aa3e0334e4`，文件集及内容逐个与本地 `dist` 一致；直接上传元数据不证明源码提交，构建提交与线上资源字节分别核验。

正式域名 https://mathphysics-3d.pages.dev 和实际部署别名 https://3e0eea66.mathphysics-3d.pages.dev 的三级目录及数据分块 Chromium 专项最终各 **15 通过、0 失败**（1 worker、无重试、退出码 0）。部署别名首轮为 13 通过、2 超时：一项在页面加载时超时，另一项等待目录控件超时；随后单独重跑 15 项全部通过。两域名各五个资源共十次 GET 均 HTTP 200、与本地构建逐字节一致；SHA-256：
- `index.html`：`4983328fb6f089db3ba73a16c6815b458fd0e41e34eaa3aac29aad10ebad5196`
- `assets/index-BPPYUwiM.js`：`d6403c13212c1a411081b4dbe127368969e70b0f900720bcc3ee9e2e309cf3cd`
- `assets/index-DEG0LHPy.css`：`f71a29c158cba214ec884772f1fc6be779c97bc4c97c9d070d57e2aa609f2c8d`
- `assets/TopicPage-D0VY3Blt.js`：`572415fb73c8b510fe8f17eb67580015f9bfa521eab9213cfaf18bd1c64d637c`
- `assets/topics-DVLPvBN1.js`：`2253ca4b59fe7a38c97020113e0eed3660bf60db48a93675f425ad53769df842`

## 阶段七：首屏轻量主题索引（2026-12-19）

首页卡片、搜索筛选与全局三级课程目录改用由完整主题数据投影的 155 条轻量索引；完整主题数据继续随详情页按需加载。搜索文本保留原有标题、章节、年级、摘要、公式、学科、教材版本、变量和课程标签，自动化测试对照完整数据检查映射、唯一 ID、搜索命中及顺序。主题数据更新后运行 `npm run generate:topic-index`，并以 `npm run check:topic-index` 检查生成文件是否过期。

根路径生产构建入口 JS 从 **1,133,583 → 522,868 bytes**（约减少 54%）；手动压缩测量 gzip **316,201 → 140,887 bytes**，Brotli **260,293 → 118,880 bytes**。阶段七完成时详情页面块为 863,878 bytes；后续拆分结果见阶段八。

最终 `check:topic-index`、严格 TypeScript 和生产构建通过；完整 Vitest **298 文件、1696 项通过**，生产预览 Chromium 全站 **666 项通过、0 失败**（3 workers、无重试），包含首页未请求详情块、进入主题后才请求该块的专项。一次并行完整单元测试中，逐一展开全部目录的测试超过默认 5 秒而失败（其余 1695 项通过）；该测试单独设置 15 秒时限后，最终完整单测重跑通过，未改变应用运行时代码。

**Production 发布与线上核验**：源码提交 `bd098b09b8fa557a7ba0c323aed297c32d9a6940` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端；Cloudflare Pages `mathphysics-3d` Production / main 部署 `d19dc66f-116d-4aa7-88f6-9916a4db03b1` 状态 `success`、228 个文件上传成功。直接上传包 SHA-256 `a9092b59225c1402326673b4cc4f80ba1fe6a1a42edf860cb3e0b52acdaa38d9`，逐文件与本地构建一致；直接上传元数据不证明源码提交，构建提交与线上字节分别核验。

正式域名 https://mathphysics-3d.pages.dev 和实际部署别名 https://d19dc66f.mathphysics-3d.pages.dev 的三级目录及懒加载 Chromium 专项各 **4 通过、0 失败**（1 worker、无重试、退出码 0）。两域名的首页、入口 JS、详情页 JS 共六次 GET 全部 HTTP 200，且各自与本地构建逐字节一致；SHA-256：
- `index.html`：`f1ffc36995da06390e396c7f59d81b169d143d6d3a743d33a9d9bb2fea5c95fd`
- `assets/index-Diqpuofa.js`：`d6c98e32b82a0bb3f881addf4d491491773d2a076fc5cf42b1e2e998461de1ec`
- `assets/TopicPage-DsYh9vKZ.js`：`2d3b264ca843640ba6f3a2b2df28f3a8c72dc3895e5e1583feae87e2846033b9`

## 阶段八：详情数据按学段与学科分组懒加载（2026-12-19）

详情路由先用轻量索引定位主题，再只导入对应的学段/学科数据组（小学数学、初中数学、初中物理、高中数学、高中物理）。相关主题卡片改由索引提供名称和学段信息，不因显示推荐项而提前载入其他完整数据组。直接 Hash 深链、未知主题 404 和分类切换均保留；异步加载增加状态提示和失败重试。加载器单测逐项核对索引中的 **155** 个 ID 与完整记录。

详情页主 JS 从 **863,878 → 63,610 bytes**，减少 **800,268 bytes（92.64%）**。实测首页不加载专题详情数据块；打开“一次函数图像”时仅请求所需数据分块。生产构建仍提示大分块，其中 `CuboidVolumeAnimation` 为 **891,510 bytes**，留待独立小批优化。

索引生成检查、严格 TypeScript 与生产构建通过；完整 Vitest **299 文件、1697 项通过**；生产预览 Chromium 全站日志为 **666 项通过、0 失败**（3 workers、无重试）。原测试封装进程因环境暂停退出码为 130，其 Playwright 子进程恢复运行并输出最终 `666 passed (2.1h)`；未取得该子进程退出码。专项覆盖首页数据不加载、主题深链与按需加载；完整课程目录和移动窄屏回归包含在全站测试内。

**Production 发布与线上核验**：构建源码提交 `275943bf67ee4bba29450ec80e6ca10a65a68810` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main` 并核对远端；Cloudflare Pages `mathphysics-3d` Production / main 部署 `95ecc031-d9af-4c88-85f0-dd1dbae61d90` 状态 `success`，234 个文件上传成功。直接上传 ZIP 的 SHA-256 为 `2bf656daaa0a6eac2a3ac8171c87d0c254da1b3f99ddd91391ff85bdce7b53b4`，文件集及内容逐个与本地 `dist` 一致；直接上传元数据不证明源码提交，构建提交与线上资源字节分别核验。

正式域名 https://mathphysics-3d.pages.dev 和实际部署别名 https://95ecc031.mathphysics-3d.pages.dev 的三级课程目录及数据分块 Chromium 专项各 **4 通过、0 失败**（1 worker、无重试、退出码 0）。两域名各五个资源共十次 GET 均 HTTP 200，且与本地构建逐字节一致；SHA-256：
- `index.html`：`3c180fda82eeb74107e1a4a0ed9e864985aac07b77c4450a13bb7504000a0565`
- `assets/index-eMegqFur.js`：`d9e984b2afbc71721cb0edb00f48317ac5c6bc54f38553d7e7a4c914b3ee48aa`
- `assets/TopicPage-DcLTmOhj.js`：`acb89e4701fe83898126dfbb68eddf7ecd4279aeeeaca356956cd52aa5a34e41`
- `assets/topics-DVLPvBN1.js`：`2253ca4b59fe7a38c97020113e0eed3660bf60db48a93675f425ad53769df842`
- `assets/topic-Dmb8dfZP.js`：`79921aff4ae95179e262ffc0c69959874f179c30ab75da0c495ae8a303ffbbae`

## 质量维护：集中浏览器测试目录数量基准（2026-12-13）

将 87 个端到端测试文件中 99 处专题总数、高中物理数量断言改为引用 `e2e/test-baselines.ts` 的两个显式静态基准；今后新增专题时可集中更新，仍独立于运行时数据，避免由被测页面推导预期。逆向还原比对 87 个测试文件，除基准引用及等值替换外无其他差异；物理参数、公式和应用运行时代码未改动。旧 RC 发布阻塞记录标明为历史，保留其时证据。

严格 TypeScript 通过；完整 Vitest **297 文件、1694 项通过**；`VITE_BASE_PATH=/ npm run build` 通过，仍有大于 500 kB 的分块警告；最终生产预览 Chromium 全站 **665 项通过、0 失败**（3 workers、无重试、退出码 0）。本批仅修改测试与文档，重新构建的 228 个文件与已发布光电效应 Production 包逐文件一致，故既有正式部署及两域名线上核验仍对应本批应用字节，无需重复上传相同产物。

## 已发布 Production 草稿批次：单色光的光电效应（2026-12-13）
新增高中物理草稿 `senior-photoelectric-effect` 和专属 SVG 示意 `photoelectric-effect-2d`，限定单色光照射单一金属的单光子能量收支：`E=hf=hc/λ`、`f₀=φ/h`、`λ₀=hc/φ`、有发射时 `Kmax=E−φ`、`eVs=Kmax`。波长超阈值时不发射，最大初动能和截止电压均不适用；理想临界处均为零。参数为 φ=1.5…6.5 eV、λ=180…800 nm；默认 2.46 eV、400 nm，E≈3.0996 eV、λ₀≈504.0008 nm、Kmax≈0.6396 eV、Vs≈0.6396 V。图示进度是讲解步骤，不表示真实时间或尺度；不模拟光强、光电流、多光子过程或真实器件。来源：[OpenStax University Physics 3 §6.2](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect)、[IOP Spark Episode 502](https://spark.iop.org/episode-502-photoelectric-effect)。
保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、教材映射和真实手机触控及读屏验收尚未完成。新增后运行时专题 155 项、高中物理 26 项，结构化索引 155/155。独立审查收紧专项读数定位；严格 TypeScript 检查通过；完整 Vitest **297 文件、1694 项通过**；`VITE_BASE_PATH=/` 构建成功（保留大于 500 kB 的分块警告）；生产预览完整 Chromium **665 项通过**（3 workers、无重试、退出码 0），含 390px 桌面视口模拟、键盘、参数和练习。首轮完整 Vitest 因旧计数断言 2 失败；更新计数后重跑通过。首轮完整 Chromium 为 664 通过、1 失败，原因是单摆详情旧总数断言；修复后最终全量重跑通过。开发服务的外部依赖字体 allow-list 提示未用于生产构建验证。
**Production 发布与线上核验**：源码提交 `68bd0d2407702424feddbad8275b4d5ac0f6fb1d` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / main 部署 `824ed9a7-1e98-4d37-9d69-d0434c9d0c9e` 状态 success，228 个文件上传成功；ZIP SHA-256 `feef2c8ace3b52681782df12355d46a4527a6d5f536309e9ba2a68229f2567d6`，与本地 `dist` 逐文件比对一致。直接上传的部署元数据不证明源码提交；构建提交和线上字节分别记录。
正式域名 https://mathphysics-3d.pages.dev 及实际部署别名 https://824ed9a7.mathphysics-3d.pages.dev 的课程菜单、RC 和光电效应专项 Chromium 测试各 **9 通过、0 失败**，1 worker、无重试、退出码 0。每个域名的首页、入口 JS 和光电效应动画 JS 共六次 GET 均 HTTP 200、curl 退出码 0、SHA-256 与本地一致且逐字节相同：
- 首页：`0f56c318f5ba89b0b70307dc4a22de992ff3f551248ef3ff91f8158dcc6edd42`
- `assets/index-FcOPKvRO.js`：`559cb9bb7803af73dfa4028fc2ab2b818d086cf6652b4aa3178ac613a81783cf`
- `assets/PhotoelectricEffectAnimation-VKSBxoZv.js`：`1fbfb79bd3fe7fad6b37f44378db9d9a0bd0d1ec97005cc1d33478bd9aa50880`

## 已发布 Production：全局课程三级导航（2026-12-13）
全局导航新增“课程目录”，按学段与学科 → 完整课程章节路径 → 专题知识点组织当前 154 个专题。保留原首页课程入口；章节原有多段路径完整显示，不把不同子章节截短合并。支持按需渲染、键盘操作、Escape 关闭并恢复焦点、点击外部或打开专题后收起；收起学段时清除该学段的章节展开状态。首页高中物理计数改由数据动态生成，当前为 25 项。课程章节、年级和教材映射仍以各主题说明及人工审核为准。
最终严格 TypeScript 检查通过；完整 Vitest **295 文件、1687 项通过**；根路径 Production 构建成功，仍有超过 500 kB 的代码分块警告；最终根路径生产预览 Chromium 全站 **662 项通过、0 失败**（3 workers，无重试），包含 320 px 模拟窄屏、完整章节、键盘收起重开与 Escape 焦点恢复。320 px 为桌面视口模拟，不代表真实触控或读屏验收。开发服务器使用共享 node_modules 符号链接时曾出现 Vite 字体 allow-list 提示；Production 构建和生产预览不依赖该开发服务器。
**Production 发布与线上核验**：源码提交 `1d3d362f5c9b8d8cfb530b38adf45b1187d75da8` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production / main 部署 `0c09effa-ff9f-4064-a481-bbee7d7124d8` 状态 `success`，共 227 个文件上传成功；ZIP SHA-256 `23062d8061fce54262254bafcad4c77bad3bfc3a7dac33fcb27dfbb3c7d85669`，与本地 `dist` 逐文件一致。直接上传元数据不证明源代码提交，分别记录提交与资源字节核验。本次构建同时包含先前未确认发布的 RC 电路专题。
正式站 https://mathphysics-3d.pages.dev 与实际部署别名 https://0c09effa.mathphysics-3d.pages.dev 的菜单及 RC 专项 Chromium 测试各 **6 通过、0 失败**，1 worker、无重试、退出码 0；覆盖专题深链、320px 视口、完整章节、键盘交互、RC 默认数值及参数复位。两个域名各自首页、入口 JS 和 RC 动画 JS 共六次 GET 全部 HTTP 200、curl 退出码 0，SHA-256 与本地构建一致且逐字节匹配：
- 首页：`9a9ef9726d1cb0b8bb1c8b14a1e8d21d1013b5c8097bf1f58d32057befa6bc2b`
- `assets/index-C1LfkOQK.js`：`d1fa0614e224bcf4940dd401f16740e8309cd55622098b1dea9877cc5f53c8df`
- `assets/SeniorRcChargingAnimation-EO6R5sgM.js`：`90f68c7d35cbab05e54128e547fee300e40944e9e6570bcc909942023c9ad1a8`



## 历史记录：理想 RC 电路本地验证与当时的部署状态（2026-12-13）

**当前状态**：RC 专题随后随上述全局课程三级导航批次发布至 Production，光电效应批次的正式域名及实际部署别名专项测试也覆盖了 RC。下方“待部署”及续查为当时记录，保留以反映历史状态。

新增高中物理专题 `senior-rc-charging` 与动画 `senior-rc-charging-2d`。严格限于理想单电源、固定正电阻 R、固定正电容 C，从 `Vc(0)=q(0)=0` 开始的串联充电：`τ=RC`、`q=Cε(1−e^(−t/τ))`、`Vc=ε(1−e^(−t/τ))`、`I=(ε/R)e^(−t/τ)`、`Vr=εe^(−t/τ)`，满足 `Vc+Vr=ε`。进度 `p∈[0,1]` 映射 `t=5τp`，显示物理时间及 τ；5τ 仅达约 99.326%，不标为完全充满，初始电流为 `ε/R`。参数范围 R=100…10000 Ω、C=0.1…10 mF、电源 ε=1…24 V；默认 R=1000 Ω、C=1 mF、ε=10 V，τ=1 s。1τ 时 Vc≈6.321 V、I≈3.679 mA、Vr≈3.679 V；5τ 时 Vc≈9.933 V。模型排除放电、交流、非理想器件、内阻、漏电、寄生参数及其他网络拓扑。SVG 已修正为电源正端→电阻→电容→负端的单一串联路径，无旁路短接，充电填充限制在电容极板内。依据 [OpenStax University Physics Volume 2 §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 与 [UC Davis Physics 9C §3.5 RC Circuits](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化测试与独立代码审查不等同人工学科审核，中国教材章节映射尚待人工确认，320px 窄屏为桌面 Chromium 视口模拟。独立审查曾发现图示导线短接电容，已修复并添加拓扑和填充边界断言；无需将错误图示视为通过。

**本地验证**：运行时专题 **154** 项、高中物理 **25** 项，结构化索引 **154/154**。最终完整 Vitest **294 文件、1684 通过、0 失败**，退出码 0；严格 TypeScript 检查和 `VITE_BASE_PATH=/` 生产构建均退出码 0（仍有大于 500 kB 分块警告）。最终生产预览 RC 专题 Chromium **3 通过、0 失败、0 超时**（1 worker、无重试），全站 Chromium **659 通过、0 失败、0 超时**（4 workers、无重试），均由 Python 直接捕获退出码 0；本地预览首页 HTTP 200、curl 退出码 0，且与 `dist/index.html` 逐字节一致。首次完整 Vitest 因遗漏 RC 索引行及旧的 153/24 数量断言失败：294 文件中 292 通过、1680 通过、2 失败，退出码 1；更新索引和相关旧计数测试后重跑全过。

**Production 状态**：源码与本地验证归档提交 `ea92dfdefb9acb5ad17faeae6f39825af466b0a4` 已推送指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并经 fetch 验证一致。根路径上传包包含 227 个文件，ZIP SHA-256 为 `78c0dad84df486df3a75cd642c71e08ad967a15040d329b00544d2484b684ac9`，已与 `dist` 逐文件比对一致。访问 Cloudflare 项目概览时出现 Page not found，刷新后页面持续 Loading；尝试新开页面时浏览器返回 `ACTION_IN_DOUBT`，未获新部署状态。RC 版 Production 部署尚未确认完成；正式域名与本批部署别名的 Chromium、HTTP、SHA-256 和本地逐字节检查均待实测，不能把本地预览结果当作线上通过。


**2026-12-13 续查**：远端 `main` 与本地 `fe968ee1e70e57f3237d3d258c73638e557960cb` 一致；基于该提交重新执行 `VITE_BASE_PATH=/ npm run build` 成功，既有 RC 上传包与新构建的 227 个文件逐文件字节一致。新构建 SHA-256：`index.html` 为 `89795d1b747ef7df58e236ec50f14a5e1c3419b2f5a18ce41adfcdf1f020bcda`；`assets/index-DDWIPR3R.js` 为 `b7029ff38d3b2a23665f4f1c3a8578f832ea63361bc869e87217161f9428f1ab`；`assets/SeniorRcChargingAnimation-Bt1LxNn6.js` 为 `15d5dbaaeba018be8130cc61d292fa07d7d8073c6195340538c62f6c2df4215e`。已登录项目页重开仍停留 Loading；Wrangler 的过期认证令牌因认证服务不可达无法刷新，当前环境访问 Cloudflare API 和正式站连接超时。独立网页提取读取正式站首页显示旧版 153 个专题、高中物理 24 个；其不替代部署记录或浏览器专题核验。RC Production 仍未确认，部署 ID、正式域名和本批部署别名的线上 Chromium、HTTP 与资源字节核验仍待完成。
**2026-12-13 11:30 续查**：公开仓库仍为 `sincalaway/MathPhysics-3D`，默认分支 `main`，实查远端当时指向 `f8bf694e16a558f25406e3f2ef31851215f91d05`；对应 RC 本地构建的首页、入口 JS 和 RC 动画 JS SHA-256 与上一轮记录一致。当前环境直接请求正式站、Cloudflare API 与控制台均在 TLS 握手超时（curl 退出码 28）；项目页刷新仍未加载出部署列表。另一路独立网页提取显示正式首页仍为 153 个结构化专题、高中物理 24 个，不能当作本批部署记录或线上浏览器测试。尚未确认 RC Production 部署，正式域名与本批部署别名的 Chromium 专项及资源 HTTP/SHA-256/逐字节核验仍待完成。

当时的下一候选专题：光电效应，拟仅研究单色光照射单一金属的单光子能量收支、阈频/阈波长和反向截止电压，不延伸到光伏器件或多光子过程；此候选随后已实现并发布，见本文件顶部光电效应批次。参考候选来源：[OpenStax College Physics 2e §29.2](https://openstax.org/books/college-physics-2e/pages/29-2-the-photoelectric-effect) 与 [OpenStax University Physics Volume 3 §6.2](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect)。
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

路线去重核验：理想平行板电容器的电容与储能 `senior-parallel-plate-capacitor-energy` 已实现并发布，详情见本文件的历史批次记录及 `CONTENT-COVERAGE.md`；从待实施候选中移除，后续路线需重新对照结构化覆盖表。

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

下一有界批次：为此前已实现的 7 个概率历史主题补齐结构化索引行，仅核对现存运行时 ID、名称、学段和草稿状态，不改变题目模型或抛物线、椭圆原有限定；在本批发布及归档后自动开始。

## 已发布 Production 草稿批次：粗糙斜面做功（2026-12-06）

路线图中上一批指定的下一有界专题已实现为 `senior-rough-incline-work`，动画为 `rough-incline-work-2d`。最小模型固定斜面、沿坡向下正方向、正初速度、恒质量、恒倾角、恒 `μ_k` 和一维位移扫描；分别展示重力、支持力、动摩擦力、重力正功、摩擦负功、净功、动能和速率。净力为负且动能首次降至零时，按源码将可达位移截断在首停点，不延伸到停后反向或重新启动；后续路线不应把该专题误扩展为静摩擦平衡或完整时间动力学。

验收状态：`reviewStatus: 'draft'`、`lastReviewed: null` 保持不变。严格 TypeScript、根路径构建、Vitest **284 文件 1634/1634**、定向验证 **28/28** 和生产预览专题 E2E **5/5** 已记录；首次全站 Chromium E2E 634/638 通过、4 项失败（均为首页高中物理标题仍断言“十九项”）；已将断言更新为实际“二十项”：四个相关文件回归 15/15 通过；完整回归重测 **638/638 通过、0 失败**，退出码 0。当前运行时主题 **149**、高中物理 **20**；结构化索引为 **142/149**，仍缺 7 个历史 ID。

后续建议按有界范围推进：先补齐 7 个历史结构化 ID 的表格映射，再对粗糙斜面专题进行人工学科审核、中国教材版本映射、真实手机触控和真实读屏验收；若扩展物理范围，应另立专题并明确区分静摩擦、时间历程、停后重启、反向运动或倾角变化，不能修改本专题的现有限制。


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

下一有界专题候选：粗糙固定斜面上物体已有正向初速度时沿坡向下的重力与恒定动摩擦力做功及首停边界；仅限恒定倾角、恒定动摩擦系数和一维方向，不模拟停后静摩擦或重新启动。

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

路线图状态：本批完成后，下一有界专题为 **一维分段变力的 `F–s` 有符号面积与功—能关系**（建议 ID `senior-piecewise-force-work`）。最小模型固定为三段、节点共享、每段线性，允许带符号力；展示累计代数面积、净功、动能和首次停止边界。路线图后续实现应在该专题中显式处理动能首个降至零后的不可达位移，不虚构穿过停止点的反向运动。当前结构化索引计入本专题后为 **140/147**，仍缺上述 7 个历史 ID。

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

下一有界专题方向：一维分段变力的 `F–s` 图像有符号面积与功—能关系；仅在本批归档推送后继续开发，具体实现和验收另行记录。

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

## 已发布 Production 草稿批次：正四棱锥的体积、侧面积与总表面积（2026-12-06）

- 新增 `senior-square-pyramid-volume-surface-area` 与动画注册项 `square-pyramid-volume-surface-area-3d`。范围限定正方形底面的正四棱锥，`a>0、h>0`；不扩展斜四棱锥、一般四棱锥或棱台。`ℓ=√(h²+(a/2)²)`、`V=a²h/3`、`S侧=2aℓ`、`S全=a²+2aℓ`。默认 `a=6 cm、h=4 cm`，得 `ℓ=5 cm`、`V=48 cm³`、`S侧=60 cm²`、`S全=96 cm²`；控件范围 `a=1…10 cm、h=1…10 cm` 仅为演示范围。
- 动画是二维斜投影示意，不用于真实三维测量、折叠或物理运动；隐藏棱用虚线。进度 `p∈[0,1]` 表示从顶点沿四条侧棱截取的相似小棱锥线性比例，当前体积为 `V(p)=V·p³`；投影不用于真实测量。独立审查发现并修复隐藏棱错误、斜高实线/虚线问题和数值范围问题。
- 来源：[MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html)、[Mathwords · Square Pyramid](https://www.mathwords.com/s/square_pyramid.htm)、[OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)。仅作公式核对；主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，教材映射、人工学科审核、真机触控和读屏验收未完成。
- 验证记录：严格 TypeScript 通过；全量 Vitest **253 文件、1470 项通过**。初次 `pnpm` 被 esbuild ignored-builds 策略阻止；初测单测 **43/46 通过、3 失败**，已修复并完成单测回归。浏览器初版 **2/5 通过、3 失败**，失败原因是首页选择器不存在、面积误期望 `300`（实际 `323.61`）和 `p³` 位置断言错误，均已修正；源码推送、Production 部署和线上核验结果见下。
- 当前运行时主题 **133**，高中数学 **49**；结构化索引 **126/133**，仍缺 7 个历史主题 ID。发布与核验结果见下。


最终本地验证：修正后 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本地预览首页与 `dist/index.html` 的 SHA-256 一致且逐字节相同。专项 Chromium **5/5 通过、0 失败**，无重试；独立全量 Chromium **569/569 通过、0 失败**，3 worker、无重试。首次整合测试脚本在专项通过后退出码处理错误而终止，全量回归随后单独运行，未将该脚本错误记为通过。320/390px 是桌面视口模拟，不等于真机触控或读屏验收。构建保留 Zod 注释及大于 500 kB 分块警告。

正四棱锥源码构建提交 `69cabb12cc20793e00d8e7709d4a819f852d827f` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **207/207** 个文件至 **Production**；部署详情为 `success`，部署 ID `65e2472e-3c9f-4e40-980f-9148698a69b8`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://65e2472e.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `3b74443b16961fd12e3cf6c2b720b74cbff6c8dda4ea87fbb7a1c62dfd7f7f12` |
| `assets/index-BGBnikNH.js` | `c896c0f21a97b46b5f02b6d7e4ea7b2b9acc6dceb0fbe3d6d94f9995382b17f3` |
| `assets/SquarePyramidVolumeSurfaceAreaAnimation-BlkZiCgk.js` | `b4cde397d40db3a8e10c5dc081b7dfb8eaf0897905d38ab28751ffaa07b2cde0` |

## 已发布 Production 草稿专题：实心球体积与半径三次方关系

- 新增 `senior-sphere-volume`，限定实心球 `r>0`，只用 `V=4πr³/3=πd³/6`、`d=2r`。默认 `r=3 cm` 为 `36π cm³≈113.10 cm³`（约 `113.0973 cm³`）。球面是边界，体积含内部，单位为立方长度；排除半球、球冠、球壳、椭球、密度、非欧空间和表面积。进度 `p` 表示同心相似球的半径比，体积比为 `p³`；这是二维示意，不是高度线性填充，也不是颜色透明度代表体积。
- 来源：[NASA Glenn Research Center · Volume](https://www.grc.nasa.gov/www/k-12/airplane/volume.html) 与 [MathWorld · Sphere](https://mathworld.wolfram.com/Sphere.html)；教育部仅作课程背景。`reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射、人工学科审核、真机触控和读屏验收均未完成。
- 已实报：严格 TypeScript、`VITE_BASE_PATH=/` Production 构建、全量 Vitest **241 文件/1405 项通过**；构建保留 Zod 注释与 >500KB chunk 警告。专项 Chromium 初轮 **2/4**，因错误断言 `36π` 在读数区且零进度球仍可见；修正断言后 **4/4**。本地根路径 Production 预览全量 Chromium **550/550 通过**；线上部署与资源校验结果见下。


源码构建对应本地提交 `a06084da468ceb1966be9ec8fd9ce9235fc5617d`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **203** 个文件；部署 ID `a1cf525a-ee22-47dd-b01c-ec501b32d480`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a1cf525a.mathphysics-3d.pages.dev](https://a1cf525a.mathphysics-3d.pages.dev)；项目总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。
正式域名线上专题 Chromium **4/4 通过、0 失败**；部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `53bd74ab1c8ca5cf94783a6501dab182e0866d7eb2cb2cd5880f4164389fc744` |
| `assets/index-DJRD_swX.js` | `b15e85923e91ce4a4221f4605d4e3a66d813c34f8cf654a29c7824a7fd86a742` |
| `assets/SphereVolumeAnimation-TdGAjobB.js` | `c483f5ea41fb68d354195ea07490065bfe032a99578f957c8cc9de379b4f6a06` |

## 已发布 Production 草稿专题：直圆锥侧面积与表面积

- 新增 `senior-right-cone-surface-area`。限定封闭直圆锥 `r>0、h>0`，`l=√(r²+h²)`，`S侧=πrl`、`S底=πr²`、`S全=πrl+πr²`；侧面展开为半径 `l` 的扇形，外弧 `2πr`、圆心角 `2πr/l` 弧度（`360r/l` 度）。默认 `r=3、h=4` 得 `l=5`、`15π/9π/24π cm²` 和 `216°`。图形是静态等尺度展开示意，进度仅对应角/弧/侧面积比例，不模拟物理折叠。主题保持 `draft`、`lastReviewed=null`，学科人工审核、中国教材年级映射、真机触控和读屏验收未完成。
- 来源核对：[OpenStax Calculus Volume 1 §6.4](https://openstax.org/books/calculus-volume-1/pages/6-4-arc-length-of-a-curve-and-surface-area)、[Mathwords Right Circular Cone](https://www.mathwords.com/r/right_circular_cone.htm)；教育部通知仅作课程背景。严格 TypeScript、`VITE_BASE_PATH=/` Production 构建通过；保留 Zod 注释警告与 >500KB chunks 警告。全量 Vitest **238 文件/1399 项全通过**；专项 Chromium 初轮 **3/4**（SVG 底圆与标签边界重叠 0.08 单位），标签 y=425→432 后 **4/4**；全量根路径 Production 预览 **546/546**。registry **128 唯一 ID、44 条高中数学**；结构化索引 **121/128**，仍缺 7 个历史 ID。
- 源码构建对应本地提交 `cd70f0362e5f7826abf0c595da50da31e08c05b0`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **202** 个文件；部署 ID `a63814cd-73ec-42a3-bca2-7fa1fb210cbb`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a63814cd.mathphysics-3d.pages.dev](https://a63814cd.mathphysics-3d.pages.dev)；Cloudflare 总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。
- 正式域名线上专题 Chromium **4/4 通过、0 失败**，部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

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

验证结果：模型、专题数据、动画组件专项共 3 个 Vitest 文件/22 项；全量 Vitest **220 文件、1294/1294**；严格 TypeScript 检查通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；本专题 Chromium **5/5**；完整根路径 Production 预览 E2E **524/524**。此前全量 Vitest 首轮有 5 项旧主题计数、课程目录与练习答案断言失败，更新目录及相关断言后复测通过。构建仍有 Zod 注释位置提示和超过 500 kB 分块警告。真机触控、读屏及人工学科审核未完成。

当前注册表为 **122 个唯一主题 ID**，高中数学 **38 条**；内容覆盖结构化索引加入本专题后为 **115/122**，仍有 7 个既有 ID 未列入。

Cloudflare Pages `mathphysics-3d` **Production / main** 直接上传成功，部署详情 `success`、上传 **196/196** 文件；部署 ID `0e840c5c-2486-4279-9c4e-29d4b7eadd39`，正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/)，部署别名 [0e840c5c.mathphysics-3d.pages.dev](https://0e840c5c.mathphysics-3d.pages.dev/)。本地构建源码提交 `e02e86707d0c3c1381c6571b74af51fde91dcb80`；直接上传的部署元数据未显示源码提交，不将其冒称为 Cloudflare Source commit。

正式域名和部署别名线上专题 Chromium E2E 分别为 **5/5 通过、0 失败**。两端下列每项资源 HTTP **200**，各自 SHA-256 与本地构建逐字节匹配：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `88186fc302c5f9a341562a02967e0cb4ed31c5d2a0f586758bf37daf10c41bfe` |
| `assets/index-D0VKs1mQ.js` | `faa4c52c60750abf815a9a4e7899bf625ef65c153f2a30ea2e6f1e42e32cead6` |
| `assets/ParabolaNormalAnimation-zJQBtYkl.js` | `60ba3f3366fa0b70f18271e4590b687707fb9dbe31a2dca8f1d20d84e0166a74` |

## 已发布 Production 草稿专题：标准抛物线切线方程与切点参数

新增 `senior-parabola-tangent-equation`，范围仅限顶点在原点、坐标轴平行且 `p>0` 的标准抛物线：水平右开口 `y²=4px` 的切点为 `P=(pt²,2pt)`、切线为 `x−ty+pt²=0`；竖直上开口 `x²=4py` 的切点为 `P=(2pt,pt²)`、切线为 `y−tx+pt²=0`，其中 `t∈R`。代入分别得到 `(y−2pt)²=0` 和 `(x−2pt)²=0`；`t=0` 时分别为 `x=0` 和 `y=0`。不扩展平移、旋转、左/下开口、其他圆锥或一般焦点弦。

标准式与切线定义参考 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)；参数化、切线方程与二重根验证由项目推导。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，不声称完成学科人工审核或中国教材映射。

专属懒加载 SVG 支持方向及 `p=1…5` 交互；进度映射 `t=−1.5…1.5`，仅为演示范围，不限制公式的 `t∈R`。模型包含 20 项测试、组件 4 项测试；方向切换、切点/切线、顶点、控件、练习和窄屏键盘访问均有覆盖。严格 TypeScript、根路径 Production 构建、全量 Vitest **217 文件/1272 项（1272/1272）**、专题本地 Chromium **7/7**、最终构建完整 Production 预览 Chromium E2E **519/519** 均通过。既有 Zod 注释提示和 >500 kB 分块警告仍在；真机触控、读屏与人工学科审核未完成。

注册表 **121 个唯一主题 ID**、高中数学 **37 条**。内容覆盖索引核对为 **114/121**，尚缺 7 个历史 ID；此前若干历史条目仅有段落而未实际列入结构化表，本次一并补入并按实际表项统计。

源码构建提交 `1a8bff7f48601ab8e6b946a4ff0b8455e1786c68` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare 控制台选择 **Production**，直接上传根路径构建 195/195 文件；项目概览显示 **Production**、分支 `main`，部署 ID `29249fc2-d0a3-4ceb-8b02-a9703d1775d2`，详情状态 `success`。直接上传的部署元数据未显示源码提交，构建提交单独记录，不冒称部署元数据。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)；部署别名：[链接](https://29249fc2.mathphysics-3d.pages.dev/#/topic/senior-parabola-tangent-equation)。线上 Chromium 专项：正式域名 **7/7、0 失败**，部署别名 **7/7、0 失败**。两端以下三项 GET 分别均为 **HTTP 200**，每项 SHA-256 均与本地构建匹配：`index.html` `86eb1e835ab2909fcdb341948ab2d2dd6abda7d9c56a8e1865ce5d4bc7f24b75`；`assets/index-CrurM-06.js` `95d7aeb2e0cb5d1a0d764e436ca9cb6b4418001fb3c9dd93292b8505663c23f5`；`assets/ParabolaTangentAnimation-B2feXm1L.js` `5f56c63fafad01b42f716a4fe4884b5c0fd82e86b3a9875d20d1eb5b177b5213`。

## 最新已发布 Production 草稿专题：原点顶点标准抛物线通径长度

- 新增 `senior-parabola-latus-rectum`，限定 `y²=4px` 与 `x²=4py`、`p>0`。通径经过焦点且平行准线：右开口时令 `x=p`，得到端点 `(p,±2p)`；上开口时令 `y=p`，得到端点 `(±2p,p)`；两种情况下长度均为 `4p`。依据 [OpenStax College Algebra 2e §8.3](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola) 核对定义与标准位置；坐标代入和端点长度由项目推导。主题保持 `draft`、`lastReviewed=null`，不声称完成人工学科审核或中国教材映射，也不涉及平移/旋转、左/下开口和一般焦点弦。
- 验收：严格 TypeScript、全量 Vitest **215 文件/1247 项（1247/1247）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **512/512**、根路径 Production 构建均通过；既有 Zod 注释提示与 >500 kB 分块警告仍在。注册表 **120 个唯一 ID**、高中数学 **36 条**，内容覆盖 **113/120**，仍有 7 个既有 ID 未列入。
- 本批 Production 与线上验收结果见下。后续有界专题：原点标准抛物线给定参数点的切线方程，限定 `p>0`、右开口与上开口；具体推导与测试另行记录。

源码提交 `ef558f0dba9401b35a258ed4f148f4ee85cfd20b` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 已核对一致。Cloudflare 控制台选中 **Production** 直接上传根路径构建，194/194 文件上传成功；项目概览显示环境 **Production**、分支 `main`、部署 ID `b9ce8b0e-8197-42f8-9cea-33d2966552a3`。直接上传的部署元数据未显示源码提交，因此源码构建提交单独记录为 `ef558f0`，不将其冒充 Cloudflare 所列提交。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)；部署别名：[链接](https://b9ce8b0e.mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)。正式域名与部署别名线上 Chromium 专项分别 **6/6、0 失败**。两端 HTML、入口 JS、专题动画 JS 六次 GET 均 **HTTP 200**，SHA-256 与本地 Production 构建逐项匹配：`index.html` `3cf5feec6182f16ea0e5ef839b52e139c2d0206a214a09839fbe6511ef6543f3`；`assets/index-BteJIf36.js` `d363b7a52cc935d25d313de946544918356ab967d6d8bf91a6c10f9b16abe6f4`；`assets/ParabolaLatusRectumAnimation-obpPgYs1.js` `2722dde8accf899e59d058644f42ebb7287d8ecb9ef505a67b5acf3b1d3cb40b`。

## 最新已发布 Production 草稿专题：椭圆焦点—准线距离比与离心率

- 新增 `senior-ellipse-focus-directrix-eccentricity`，只讨论原点中心、坐标轴平行的非圆标准椭圆，`a>b>0`、`c²=a²−b²`、`e=c/a∈(0,1)`。水平椭圆焦点 `(±c,0)` 配对准线 `x=±a²/c=±a/e`；竖直椭圆交换坐标，准线为 `y=±a/e`。必须把每个焦点与同侧对应准线配对，垂足距离为 `PD`，并验证 `PF/PD=e`。圆因 `e=0` 而无有限 `a/e` 准线；平移/旋转、极坐标、其他圆锥曲线及轨道力学均排除。 水平右焦点 `F=(c,0)` 与准线 `x=a/e` 的证明：椭圆上 `x≤a`，且 `y²=(b²/a²)(a²−x²)`，故 `PF²=(x−c)²+y²=(ex−a)²`。由于 `0<e<1` 且 `x≤a`，`PF=a−ex=e(a/e−x)=e·PD`。左侧与竖直情形由对称和交换坐标得到。一般焦点—准线离心率定义及标准椭圆准线关系参考 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)；`PF/PD=e` 与椭圆范围参考 [OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)。具体坐标推导和算例由项目完成。
- 验证：严格 TypeScript、全量 Vitest **213 个文件/1235 项（1235/1235）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **506/506**、根路径 Production 构建均通过；既有 Zod 注释提示和 >500 kB 分块警告仍在。项目注册表 **119 个唯一主题 ID**，高中数学 **35 条**；结构化内容覆盖 **112/119**，仍有 7 个既有 ID 未列入索引。
- 源码提交 `ff5c103e4a278e056b46517800847faaecc39f36` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 部署为 **Production**、分支 `main`、Source `ff5c103`，部署 ID `2655719f-dd33-426d-ab2b-c67ec60f1d9f`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)；部署别名：[2655719f.mathphysics-3d.pages.dev](https://2655719f.mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)。正式域名与别名线上 Chromium 专项各 **6/6、0 失败**。两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：HTML `d62d3bcd925012f5a226d941fc17882bb3ae6968ebb6a93abdd88c4ae6cf2ea8`；入口 JS `ab688fad34cc3fc5c7938f0507a60f7727af57f3366dbd7857cba089209dffd1`；专题动画 JS `247e412688e97af70e2bb7774a7d3a5c8c304607939c05a06256c7384512ddc8`。
- 后续原点顶点标准抛物线通径专题已完成并发布，详见本页顶部。

## 前一已发布 Production 草稿专题：双曲线焦点—准线距离比与离心率

- 新增 `senior-hyperbola-focus-directrix-eccentricity`；范围限定原点中心、坐标轴平行的水平/竖直标准双曲线。对每个分支使用对应焦点和准线，`PF/PD=e=c/a>1`；准线为 `x=±a²/c=±a/e` 或 `y=±a²/c=±a/e`。由标准方程证明右支关系，其余情况用对称与交换坐标得到。来源：[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)、[OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)、[OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；不宣称学科审核或中国教材映射，也不纳入极坐标、平移/旋转、轨道力学。
- 验收：严格 TypeScript；Vitest 211 文件/1227 项（1227/1227）；本地专题 E2E 6/6；完整根路径 Production 预览 E2E 500/500；根路径 Production build 通过。保留既有 Zod 注释提示与 >500 kB 分块警告。注册表 118 个唯一 ID、高中数学 34 条，覆盖档案 111/118，仍有 7 个旧 ID 未列入。
- 源码提交 `ffe61bda8f2f0ad6a2fd2101fe026f9464313bc9` 已推送授权公开 `sincalaway/MathPhysics-3D` `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `ffe61bd`、部署 ID `3c1b4f39-baad-4bef-b784-6eb9a460adcd`。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)；部署别名：[链接](https://3c1b4f39.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)。线上 Chromium 专项两端各 6/6、0 失败；HTML、入口 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production build 一致：HTML `e0868a5e4eabd33b8a7e8ef0f762e5319209d619bb158442abb43c5a38f00d69`；入口 JS `9e5c91536993df9a25c2740a1867cdadbc5c3170ff6c78f166f8b4a0495eb15f`；动画 JS `42f33640417a30c32276388b7dd2a8d23f1a320244e23079ad138504ce90a482`。
- 当时列出的下一专题为非圆标准椭圆焦点—准线距离比；该专题已在本页最新记录中完成发布与线上核验。

## 最新已发布 Production 草稿专题：原点中心标准双曲线离心率与半轴比

- 新增 `senior-hyperbola-eccentricity`，限定水平或竖直、中心在原点的标准双曲线。由 `c²=a²+b²`、`e=c/a` 推出 `e=√(1+(b/a)²)>1`，反算 `b/a=√(e²−1)`；`b/a` 的数学定义域为任意正数且无有限上界，滑块只给示例。来源：[OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)、[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)。不扩展平移/旋转、准线或其他圆锥曲线；保持 `draft`、`lastReviewed=null`，不宣称教材映射或人工审核。
- 验收：严格 TypeScript；全量 Vitest 208 文件/1215 项（1215/1215）；本地双曲线专项 6/6；完整根路径 Production 预览 Chromium E2E 494/494；根路径 Production 构建通过。保留既有 Zod 注释提示与 >500 kB 分块警告。注册表 117 个唯一 ID；覆盖档案 110/117，仍缺 7 个既有 ID。
- 源码提交 `9ecd87fe94632a2c9d15b7c91a2b78ee8035aab0` 已推送授权公开 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `9ecd87f`，部署 ID `fa81c38e-39a9-481f-9f3b-fabf25c2a1b3`，上传 121、复用 70。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)；部署别名：[链接](https://fa81c38e.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)。正式域名和别名线上 Chromium 专项各 6/6、0 失败；两端 HTML、入口 JS、动画 JS 六次 GET 均 HTTP 200、哈希与本地 Production 构建匹配：HTML `eca36f3a42690a21c4d10811f58ffe97d5267242295cd1ec4595d244c0755a2d`；入口 JS `e63fc404d85156c8444975d943c726d5634844faa094640a57f1f97b34ce515c`；动画 JS `2d8a49c5ab5937f6dc1bc067a796d7708288fb50da072160b89365b24560c485`。
- 下一有界专题已核验无重复：标准双曲线的焦点—准线距离比与离心率关系。现有双曲线专题覆盖标准式、焦点/渐近线与离心率—半轴比，不覆盖准线；范围暂限原点中心、水平/竖直标准式，来源核对 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)（准线 `x=±a²/c` 或 `y=±a²/c`、`e=c/a`，故中心到准线距离 `a/e`）及 [OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)（焦点—准线定义 `PF/PD=e`）。按小批次继续，不引入极坐标或轨道力学。

## 最新已发布 Production 草稿专题：三次独立公平抛硬币正面次数的累积分布函数

- 新增 `senior-three-fair-coin-heads-cumulative`，固定 `n=3、p=1/2`。样本空间 8 个等可能有序结果；正面数 `X=0、1、2、3` 的 PMF 为 `1/8、3/8、3/8、1/8`。定义 `F_X(x)=P(X≤x)`，五段为 `x<0:0`、`0≤x<1:1/8`、`1≤x<2:1/2`、`2≤x<3:7/8`、`x≥3:1`，明确右连续及端点包含关系。来源：[Penn State STAT 414 §7.3](https://online.stat.psu.edu/stat414/Lesson07.html)、[OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review) 和 [§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)；数值由项目推导，不声称中国教材映射或人工审核。主题保持 `draft`、`lastReviewed=null`。
- 验收：严格 TypeScript、目标 Vitest 5 文件/65 项（65/65）、全量 Vitest 205 文件/1206 项（1206/1206）、本地 CDF 专项 5/5、完整根路径 Production 预览 Chromium E2E 488/488、根路径 Production 构建均通过；保留既有 Zod 注释警告与 >500 kB 分块警告。注册表 116 个唯一 ID、高中数学 32 条；覆盖归档 109/116，仍缺 7 个既有 ID。
- 源码提交 `d4bc255c873655054223f3d66a3d49ac560ffc2d` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、`main`、Source `d4bc255`，部署 ID `0cf00f32-56a8-4b2d-a7c5-0069c8f8eb1f`，上传 119、复用 70。正式页：[CDF 专题](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)；部署别名：[CDF 专题](https://0cf00f32.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)。正式域名与别名线上 Chromium 专项各 5/5、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `184ec2e6b146aa96d2f61cfd6b04028f9e38192d5cc26b3337ab3a0a272a1004`；主 JS `0049b9603593ea3c432cc3700463a571584ff3c213f7a19321e9040286541906`；动画 JS `06495dfdf96621d9bf9776f8f7e30e6cfb1de8e59d7495816790c092bbb170e3`。
- 本专题归档后，按后续路线“圆锥曲线其余内容与立体几何”继续下一个不重复的有界专题：原点中心、坐标轴平行标准双曲线的离心率与半轴比关系；先核来源，再按小批次验证、归档与发布。

## 最新已发布 Production 草稿专题：三次独立公平抛硬币正面次数的理论方差与标准差

- 新增 `senior-three-fair-coin-heads-variance`，固定 `n=3、p=1/2`。正面次数 `X=0、1、2、3` 的概率为 `1/8、3/8、3/8、1/8`，`E(X)=3/2`；四项平方离差贡献 `9/32、3/32、3/32、9/32` 相加得 `Var(X)=24/32=3/4`，`σ=√3/2≈0.8660`。二项公式 `np(1−p)=3/4` 只作交叉核验；不使用样本方差 `n−1` 分母，也不推广其他参数。理论均值和标准差不是单次结果。
- 来源：[OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 与 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。来源只支持一般定义和二项条件核对；固定算例为项目逐项推导，不声称中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。
- 验收：严格 TypeScript 通过；目标 Vitest 62/62；全量 Vitest 203 文件、1196/1196；本专题 Production 预览 Chromium E2E 最终 5/5，完整预览 E2E 483/483；根路径 Production 构建通过。专题 E2E 首轮 4/5，唯一失败为条件断言定位到摘要而非条件卡片；修正 locator 后复测 5/5。既有 Zod 注释提示及 >500 kB 分块警告仍在。注册表 115 个唯一 ID、高中数学 31 条；内容覆盖 108/115，仍有 7 个旧 ID 未列入。
- 源码提交 `5c8d75701d5935f3d4e336c255d68b74c6049d91` 已推送授权公开 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `5c8d757`，部署 ID `5990c19a-2588-4b06-9f5b-b4b78e40056d`，上传 118、复用 70。正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)；部署别名：[链接](https://5990c19a.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)。两端线上专项各 5/5、0 失败；HTML、主 JS、动画 JS 六次 GET 全 HTTP 200，SHA-256 与本地根路径 Production 构建匹配：HTML `be376dfb489800a56ed180e27dd8892bddb6b40894939e66e8e9f58f4c54c8cb`；主 JS `96a7b35d0305dd31fbd5670ab4aad2af09bc98d1563ec71b863d99c5bb2baaa0`；动画 JS `1dce50090cd4ff47d013df7bcb1111e01a816eaac886ff3dc39467d30a87a6ab`。
- 本专题归档推送后，继续下一个有界主题：固定三次独立公平抛硬币正面次数的累积分布函数；保持草稿状态、有限范围和逐项线上核验。

## 最新已发布 Production 草稿专题：三次独立公平抛硬币正面次数的理论期望值

- 新增 `senior-three-fair-coin-heads-expected-value`，固定 `n=3、p=1/2`，沿用 `X=0、1、2、3` 的概率 `1/8、3/8、3/8、1/8`；加权项 `0、3/8、3/4、3/8` 相加得 `E(X)=12/8=3/2=1.5`，并以 `μ=np=3×1/2=3/2` 交叉核对。1.5 是理论长期平均，不是单次正面次数；不扩展任意参数或方差。
- 一般离散期望参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，固定二项模型参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。数值由项目对固定分布推导，不声称中国教材映射或人工学科审核；主题保持 `draft`、`lastReviewed=null`。
- 验收：严格 TypeScript、目标 Vitest 59/59、全量 Vitest 201 文件/1188 项（1188/1188）、本专题 Chromium 4/4、完整根路径 Production 预览 E2E 478/478、根路径 Production 构建均通过；全量浏览器首轮 406 通过、72 失败，均为历史首页计数断言，更新后 478/478 通过。保留既有 Zod 注释位置及 >500kB 分块警告。注册表 114 个唯一 ID、高中数学 30 条；内容覆盖 107/114，仍缺 7 个旧 ID。
- 源码提交 `c12fd1ad6c7fbffe41f0ddde2b0336d0e3fdefab` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `c12fd1a`，部署 ID `e8a2c335-ef6c-4629-a4bc-3dbfcd15dc81`；正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)，部署别名 [e8a2c335.mathphysics-3d.pages.dev](https://e8a2c335.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)。正式域名与别名线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、专题动画 JS 六次 GET 均 HTTP 200、SHA-256 与本地根路径 Production 构建匹配：HTML `366504877eb61138850eb7349ee214a77a195e0a06df65680a9781a5b4386992`；主 JS `99dc97db9fba7624d39dafe961ecc04cbeaa6b753dc27aeaabbfa7e902109c4d`；动画 JS `397c5fe9b63d4a2da241d6234ba5c8f3e037eea83e33fa9706653dfe85f887a3`。
- 发布核验完成后，按既有授权继续下一个有界专题：固定三次独立公平抛硬币正面次数的理论方差与标准差；继续保持小批次、草稿状态和真实线上核验。

## 最新已部署 Production 草稿专题：两次独立公平抛硬币正面次数的方差与标准差

- 新增 `senior-two-fair-coin-heads-variance`，固定两次独立公平投掷 `n=2、p=1/2`。`Ω={HH,HT,TH,TT}`；正面数 `X=0,1,2` 的概率为 `1/4、1/2、1/4`，`E(X)=1`，三项 `(x−1)²P(X=x)` 为 `1/4、0、1/4`，故 `Var(X)=1/2`、`σ=√2/2≈0.7071`。方差和标准差是理论分布量，不是投掷实测值或单次结果；不推广其他 `n、p`。
- 概念来源：[OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 的离散方差/标准差定义，以及 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 的独立二项试验；来源不代表中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。
- 验收：严格 TypeScript、核心 Vitest 51/51、专题 Chromium 5/5、全量 Vitest 199 文件/1182 项（1182/1182、0 失败）、完整 Chromium E2E 474/474（0 失败）、根路径 Production 构建通过。旧首页目录断言曾使用 112/28，已更新为 113/29；保留既有 Zod 注释提示和 >500kB 分块警告。注册表 113 个唯一 ID、高中数学 29 条；覆盖 106/113，仍缺 7 个旧 ID。
- 源码提交 `865ef757ee5d38973f9ebb4978337b4bcdf2b8bc` 已推送授权公开 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` **Production**、`main`、Source `865ef75`，部署 ID `e5d495c2-210d-4fe7-a82b-258c34eda9db`。正式页：[专题](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)；部署别名：[专题](https://e5d495c2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)。两端线上 Chromium 专项各 5/5、0 失败；HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `5817fdb174c92c111afbfaad67eb44ba4f9616a64797655230c2dc82c0d43b31`；主 JS `7332eddfbfd619ba19d77b54172ce63e9719d14e6cbd5130afc9584f94a9004e`；动画 JS `1271d39a8e3802d913bcd19b9ff9d8c3cf1ee46fcc448df12c163d96e4d4d010`。
- 本批后按既有授权继续下一个有界专题，仍以小批次开发和验证；不因此将本专题草稿改为已审核。

## 前一已部署 Production 草稿专题：3 红 2 蓝无放回抽 2 球的红球数方差与标准差

- 新增 `senior-hypergeometric-urn-red-count-variance`，限定固定 3 红 2 蓝、均匀无放回抽 2 球。沿用 `P(X=0,1,2)=(1/10,6/10,3/10)` 与 `μ=6/5`；三项 `(x−μ)²P(X=x)` 贡献为 `36/250、6/250、48/250`，所以 `Var(X)=90/250=9/25=0.36`、`σ=3/5=0.6`。本条不改动先前期望值专题范围，也不推广总体或抽样参数。一般方差/标准差定义参考 [OpenStax §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；无放回抽样语义参考 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)。主题保持 `draft`、`lastReviewed=null`，中国教材映射与人工学科审核未完成。
- 验收：严格 TypeScript、目标测试 5 文件/60 项、全量 Vitest 197 文件/1174 项、根路径 Production 构建通过；本地专题 E2E 4/4，完整 Production 预览 Chromium E2E 469/469。首轮全量 E2E 有 16 项旧首页主题计数断言失败，更新断言后复测全绿。注册表 112 个唯一 ID、高中数学 28 条；覆盖表 105/112，仍有 7 个既有 ID 未列入；保留既有 Zod 注释提示与 >500kB 分块警告。
- 源码提交 `9cf4a9b16b5f5e01789a5d8fcd5851fb022e5b11` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` **Production**、分支 `main`、Source `9cf4a9b`，部署 ID `3fbea49c-5db7-49a9-a43b-56f24c96d27d`；正式主题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)，部署别名：[链接](https://3fbea49c.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)。正式域名和别名线上专项各 4/4、0 失败。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200 且 SHA-256 匹配本地 Production 构建：HTML `5d2a69acc00bc13374bcba73d93b8ec1aa11d0a63a7b6da3861dff947ff23fde`；主 JS `79deb3f0ed1a20d357e19209890dc312edb8c88912b6739e66a861a4cada725a`；动画 JS `8e41659994f2d54ac427a4d474f74f5d41348ca28384732a66fb72ab850c4e86`。
- 本批归档推送后，按既有授权继续下一个有界专题；仍按小批次开发、验证和归档，不扩大本专题范围。

## 前一已归档有界主题：3 红 2 蓝无放回抽 2 球的红球数期望值

- 新增 `senior-hypergeometric-urn-red-count-expected-value`，固定 3 红 2 蓝总体、均匀无放回抽 2 球。`X=0,1,2` 的概率为 `1/10、6/10、3/10`，`E(X)=ΣxP(X=x)=6/5=1.2`，并以超几何均值 `nK/N=2×3/5` 交叉核验。`1.2` 是理论长期平均，不是单次抽取可能的红球数；不扩展其他总体、方差或标准差。来源：[OpenStax §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 与 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)。主题保持 `draft`、`lastReviewed=null`；中国教材映射与人工学科审核未完成。
- 验收：严格 TypeScript、Vitest 195 文件/1165 项、根路径 Production 构建通过；完整 Production 预览 Chromium E2E 465/465，本专题 4/4。全量单测初轮 3 项失败为旧计数/进度断言，修正为 111 个主题、27 个高中数学主题后复测全绿。覆盖表为 104/111，仍有 7 个旧 ID 未列入；构建保留既有 Zod 注释及 >500kB 分块警告。
- 源码提交 `5eb7a2a79c09077a82a386b6005fbd8bcbd2f9e6` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `5eb7a2a`，部署 ID `b34a0bc5-3a45-41d1-b84c-f599d2e0492e`，上传 115 项、复用 66 项。正式页：[专题](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)；部署别名：[专题](https://b34a0bc5.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)。两端线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 与本地 Production 构建匹配：HTML `e4a26067d2427efabdb251052ee931ec9125ce5e561037b7b1b28762826c927d`；主 JS `b5fc923ec0da846efefb3fcb46b97c948fbde00601e2cfaf99e8dfb0e2492aa9`；动画 JS `19f9a485d2e2b4fff0ca9241bf6c2fe654db7f3a310f4578eac7d009b07660f5`。

## 最新已发布有界主题：椭圆离心率与扁圆程度

- 新增 `senior-ellipse-eccentricity`，限定中心原点、长轴水平的标准椭圆。由 `c²=a²−b²`、`e=c/a` 推得 `e=√(1−(b/a)²)`，`0≤e<1`；圆对应 `b/a=1、e=0`，轴比减小时 `e` 增大。动画从圆过渡到所选 `b/a`，联动显示焦点、焦距与离心率，不扩展其他圆锥曲线或轨道力学。
- 来源：[OpenStax College Algebra 2e §8.1](https://openstax.org/books/college-algebra-2e/pages/8-1-the-ellipse) 与 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)；公式结合两轴焦距关系由项目推导。主题保持 `draft`、`lastReviewed=null`，教材映射和人工学科审核未完成。
- 验收：严格 TypeScript 通过；Vitest 193 文件/1,157 项；根路径 Production 构建通过；本地专题 4/4、完整 Production 预览 Chromium E2E 461/461 通过。保留既有 Zod 注释位置和 >500kB 分块警告。注册表 110 个唯一 ID、高中数学 26 条；内容覆盖表 103/110，仍缺 7 个既有 ID。
- 提交 `0e47da622199bb6e2514e2fa43ecf8a7d6c14c07` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`，部署 ID `b7bfe462-5413-43de-8326-ffc9914079b9`、Source `0e47da6`，上传 114、复用 65。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)，部署别名：[b7bfe462.mathphysics-3d.pages.dev](https://b7bfe462.mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)。正式域名与别名线上专项各 4/4、0 失败；两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200 且 SHA-256 匹配本地：HTML `5d30d1686a18712820027e09d265047f202bca0ed274aa98175668a9add1ab1f`；主 JS `7f3833467a103d894e7bc8370a866a7c76042c9248446dcfbc4228a5779e0b25`；动画 JS `b0ef5c620f4a581880e1a05e0bc5b2056998d2662e035521d6079cf651f9bf71`。

## 最新已发布有界主题：3 红 2 蓝无放回抽 2 球的红球数超几何分布

- 新增 `senior-hypergeometric-urn-red-count`。固定 3 个可区分红球、2 个可区分蓝球，均匀无放回抽 2 球；10 个等可能无序球对按红球数 `X=0,1,2` 分为 `1、6、3` 项，`P(X=x)=C(3,x)C(2,2−x)/C(5,2)`，概率为 `1/10、6/10、3/10`。这是随机变量的概率质量分布，与已有 3 红 2 蓝有序条件概率主题的问题定义不同。
- 来源：[OpenStax Introductory Statistics 2e §4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)、[Penn State STAT 414 Lesson 7 §7.4](https://online.stat.psu.edu/stat414/Lesson07.html)，核对无放回抽样、关注类别个数与组合计数思路。网页文本抽取未保留通用 PMF 公式；本例公式由项目对固定样本空间独立推导，不作中国教材映射。主题保持 `draft`、`lastReviewed=null`；人工学科审核待核。
- 验收：严格 TypeScript、Vitest 191 文件/1148 项、根路径 Production 构建、本地专题 E2E 4/4、完整 Production 预览 Chromium E2E 457/457 均通过。注册表 109 个唯一 ID、高中数学 25 项；覆盖表 102/109，仍缺 7 个既有 ID，详见内容覆盖归档。构建保留既有 Zod 注释位置与 >500kB 分块警告。
- 源码提交 `962a0764fd0a14aeb3b3e709f508a5e8a900f5b1` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`，部署 ID `f0a54434-12fb-458d-9470-12d5a8130716`、Source `962a076`，上传 112、复用 65。正式页与[部署别名](https://f0a54434.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count)线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 全 HTTP 200、哈希匹配本地：HTML `c51a1450d30d3b33a288094c436d371d59a0a246935389bbd1ca06b2bd5c2452`；主 JS `249bb880bd318b969d40b680245e2664a88a5ee6dc57f9d211da930de4b90bb1`；动画 JS `3ed7f55d1f624a87b53dc5e7a29a97dd73f3bd4b6f3446bda1d851126ff78cc8`。
- 本批发布后按既有授权继续高中数学概率统计路线中的下一项有界主题；不将草稿标记改为已审核，也不扩成完整单元。

## 前一已归档批次：高中数学公平硬币第二次出现正面的负二项等待分布

- 新增 `senior-negative-binomial-second-head`，固定独立公平硬币 `r=2、p=1/2`；令 `N` 为第二次正面所在试验编号，`P(N=n)=(n−1)/2^n`（`n≥2`），`P(N>m)=(m+1)/2^m`（整数 `m≥0`）。显示 `n=2…7` 的六项概率 `15/16` 并保留尾部 `N>7=1/16`；明确不与“失败次数”版本混淆，也不推广任意参数。
- 来源：[Penn State STAT 414 Lesson 11 §11.4](https://online.stat.psu.edu/stat414/Lesson11.html) 与 [Siegrist / LibreTexts §11.4](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)/11%3A_Bernoulli_Trials/11.04%3A_The_Negative_Binomial_Distribution)，用于核对独立 Bernoulli 前提、PMF、组合计数与参数约定，不声称中国教材映射。主题仍为 `draft`、`lastReviewed=null`。
- 验证：严格 TypeScript、目标 Vitest 38/38、全量 Vitest 189 文件/1141 项、根路径 Production 构建及完整 Production 预览 Chromium E2E 453/453 均通过；专题浏览器专项 5/5。首轮全量 Vitest 的两个旧主题总数断言已由 107 更新至 108 后复测全绿。构建保留既有 Zod 注释位置和 >500kB 分块警告。
- 注册表 108 个唯一 ID、高中数学 24 项；内容覆盖表为 101/108，仍有 7 个既有 ID 未列入表，详见下方覆盖核验。源码提交 `ba246c9c94db25702239d70e9c088684e8fb228a` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 已部署为 Production、分支 `main`、Source `ba246c9`，部署 ID `76c6d84e-2858-441e-bb8c-e3894df1d2a2`，本次直接上传 112 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)，部署别名主题页：[76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)。正式域名与部署别名线上 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、负二项动画 JS 共六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建匹配：`index.html` `91bd95e6b61793b6a923f716be99a9789c6a8804eb9608dc7fc93bb30593ca46`；`assets/index-DvPNBDWM.js` `110ac1413b268e34b855af44c9dbf1ee9e3ffa5a9e00b54ab1f1c8f22064c5eb`；`assets/NegativeBinomialSecondHeadAnimation-DEZfLofu.js` `aca5f1ec63e7858244d209e83056158f84e58fb63481b01cb4e74390208a6df7`。

## 前一已归档草稿批次：高中数学公平硬币首次出现正面的几何分布

- 新增 `senior-geometric-first-head`：`T` 表示公平硬币首次出现正面的抛掷编号，`P(T=k)=2^{-k}`（`k≥1`），`P(T>m)=2^{-m}`，`P(T≤m)=1−2^{-m}`。专属 SVG 展示前六条路径累计 `63/64` 与窗口外 `1/64` 尾部；不混淆试验编号和失败次数，也不把无限支持集截断为有限分布。
- 来源：[OpenStax Introductory Statistics 2e §4.4](https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution)、[Penn State STAT 414 Lesson 11](https://online.stat.psu.edu/stat414/Lesson11.html)。来源只核对几何分布定义、独立试验前提与首次成功编号；具体公平硬币展示为项目推导，不声称教材映射。主题保持 `draft`、`lastReviewed=null`，教材映射、人工审核、真机触控与读屏待完成。
- 验证：严格 TypeScript 与根路径 Production 构建通过；Vitest 187/187 文件、1134/1134 项通过（首轮唯一的旧总数断言失败已修正）；完整 Production 预览 Chromium E2E 448/448 通过；注册表 107 个唯一 ID、高中数学 23 项。内容覆盖明细当前 100/107，明确仍缺 7 项。构建保留既有 Zod 注释位置和 >500kB 分块警告。
- 提交 `b1d110e4b99e922bf47f0a308293f06ffe7ef719` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`，部署 ID `3427c8d2-8f2b-4364-af5f-71fee646f9ab`、Source `b1d110e`、上传 111/复用 64；正式主题页与[部署别名主题页](https://3427c8d2.mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head)线上专项各 5/5、0 失败。两端 HTML、主 JS、几何动画 JS 的六次 GET 均 HTTP 200，SHA-256 完全匹配本地 Production 构建：HTML `77e092a3b377522c9493134360738cf758a8804eb16c567bf66f56b35d08b71b`；主 JS `8b52bd8a1146b5f66ad5e63b87f1f9674e34b0dae28c33e45f5b0085bb068327`；动画 JS `48b46ac710c705d520af3d506d60b4b7e96ed93569bb2a79d3ee7875a948da3e`。

## 前一已归档草稿批次：高中数学三次独立公平抛硬币正面次数的二项分布
- 新增 `senior-three-fair-coin-heads-binomial`：固定 `n=3、p=1/2`，8 个等可能有序结果 `HHH、HHT、HTH、THH、HTT、THT、TTH、TTT` 各为 `1/8`；按正面次数 `X` 聚合后，`X=0,1,2,3` 的计数为 `1,3,3,1`，概率为 `1/8、3/8、3/8、1/8`，并用 `P(X=k)=C(3,k)(1/2)^3` 表示。该专题只研究正面次数分布，不扩展参数化，也不复述 A/B 独立事件判据。
- [OpenStax Introductory Statistics 2e §4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 与 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 仅用于一般二项分布定义和独立 Bernoulli 前提核对；本例的 8 项枚举、计数、概率与动画为项目自建，不声称教材映射。主题保持 `draft`、`lastReviewed=null`；教材映射、真实触控、读屏和学科审核待核。
- 专属动画展示四组概率柱、8 项组合、进度与分组高亮，并支持键盘、播放、暂停和重置。专题 E2E 4/4、目标单测 34/34、严格 TypeScript（tsc）和根路径 Production 构建通过；最终 Vitest 185 个文件、1127/1127 通过；完整 Production 预览 Chromium E2E 443/443 通过（该全量运行先于后加的标签布局断言），随后加入真实文本框不重叠断言并以专题复测 4/4 通过。项目当前总数 106、高中数学 22；人工课程映射、真机触控和读屏仍待核。
- 源码构建提交 `4bbc40ed082cb6e13f5daeb6a110f5878e8bf494` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 为 Production、分支 `main`，部署 ID `6017cb35-f15c-483e-9429-77054b86144e`、Source `4bbc40e`，直接上传 110 项、复用 64 项；[部署别名](https://6017cb35.mathphysics-3d.pages.dev)。正式域名线上专项首轮 3/4（1 次 `page.goto` 30 秒超时），完整串行复测 4/4；别名 4/4。两端 `index.html`、主 JS、三次硬币动画 JS 的 6 次 GET 全部 HTTP 200，SHA-256 均匹配本地：HTML `f3003bff7af4cfbd64a422893c46a95ffcfa0d47b61e58d1d8b539648870cd71`；主 JS `9864b49846e8dfc3badb1d9f5b673c05d2ea324567053caf45b539c24cdd256a`；动画 JS `d1450549354e0fd5098f394488cbcd3a958a2be3a379f89aab74510b94bd0e6a`。

## 最新草稿批次：高中数学两次独立公平抛硬币正面次数的二项分布
- 新增 `senior-two-fair-coin-heads-binomial`：固定两次独立公平抛硬币 `n=2、p=1/2`，保留顺序的 `Ω={HH,HT,TH,TT}` 四项各为 `1/4`；按正面次数 `X` 聚合后，`X=0,1,2` 的计数为 `1,2,1`，概率为 `1/4、1/2、1/4`，并用 `P(X=k)=C(2,k)(1/2)^2` 表示。它不同于已有独立事件主题：本批研究随机变量 `X` 的离散概率质量，不研究 A/B 交集、条件概率或独立判据。
- 仅以 [OpenStax Introductory Statistics 2e §4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 与 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 核对二项分布定义和独立性前提；四结果、计数和动画为项目自建，不声称教材映射。主题保持 `draft`、`lastReviewed=null`；教材映射、真实触控、读屏和学科审核待核。
- 专属 `TwoFairCoinHeadsDistributionAnimation` SVG 展示四有序结果分组、概率柱、进度分组高亮，并支持可访问键盘窄屏、播放/暂停/重置。严格 TypeScript、Production 构建通过；Vitest 初轮 180 个文件通过、2 个文件失败；1115 项测试通过、3 项测试失败（历史全局计数断言旧 104/20），修正后最终 183 文件、1122/1122 通过；开发模式单项 E2E 4/4。完整生产预览 E2E 439/439 通过、0 失败（含本专题 4/4）；线上专项和资源哈希尚未验证。
- 项目当前总数 105、高中数学 21；源码主题 ID 与内容覆盖索引实际核对 105/105。线上专项和资源哈希尚未验证。
- 部署与线上证据：本地构建源提交 `57e6dff6efe02bdf1c2ba7107fda7afabdec305b` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 按 `main` 执行直接上传，前两次在项目 GET 阶段因网络失败、未创建新部署；第三次 CLI 报告上传 109 项、复用 64 项并返回[部署别名](https://c2f5cb51.mathphysics-3d.pages.dev)。完整部署 ID、管理界面的 Production 状态和提交元数据尚未独立核实：部署列表查询及浏览器刷新因网络失败。独立网页提取（正式站加缓存避让查询参数及部署别名）均显示 105 个知识点和硬币分布目录项；这只是首页内容证据，不等于专题交互测试通过，也不等于逐文件哈希核验。线上 Chromium 专项：正式域名 0 通过、4 失败，别名 0 通过、4 失败；均在 `page.goto` 30 秒加载超时，故功能状态未验证。对两端各 `index.html`、`assets/index-Bz1jDfZl.js`、`assets/TwoFairCoinHeadsDistributionAnimation-C-iC9cZJ.js` 共六次 curl 检查均连接超时，HTTP `000`（非服务器 HTTP 状态），curl 退出码 28，线上 SHA-256 未获得、无法比较；待网络恢复后重测。用于比较的本地 Production SHA-256：HTML `1836db1d0c92dc77cd4e3c14ecb2ac06558ea8b408e84a7df7cecd6241a22625`；主 JS `a5413ea758ff196887a9c08865916880d38ed3fb08ba515042c246c32e3c0e28`；硬币动画 JS `6dbe61f2ace9ee74bfe2c78c237d64b9e63580eb9cd83cad44a192200e41e54e`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的理论方差与标准差
- 新增主题 `senior-two-fair-dice-sum-variance`，复用两枚独立公平六面骰的 36 个等可能有序结果及 11 个和的精确分布；以均值 `μ=7` 逐项计算 `(s−7)²P(S=s)`。11 项加权平方差分子为 `25,32,27,16,5,0,5,16,27,32,25`，合计 `210`，故 `Var(S)=210/36=35/6`、`SD(S)=√(35/6)≈2.415`。模型来自项目对既有两骰和分布的推导，不声称教材映射或教材原例；不扩展偏骰、更多骰子或抽样推断。
- 一般方差/标准差公式参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 与 [Penn State STAT 414 Lesson 24](https://online.stat.psu.edu/stat414/Lesson24.html)。主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控和读屏未完成。动画贡献进度按 11 项推进。
- 检查覆盖索引增加该 ID，并核对 104/104；高中数学 20 条。严格 TypeScript、Vitest 181 文件/1115/1115、根路径构建、本专题 E2E 5/5 均通过。完整 E2E 首轮 376 通过、59 失败，系旧首页总数 103 断言；修正后 435/435 通过。早期本专题 E2E 首次 1 通过、4 失败，系动画未完成即断言；修正测试等待进度到 100 后 5/5 通过。
- 源码构建提交 `55103ce194787922276529676065fc9f34512700` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 `dist`，Production、`main`，部署 ID `608abd91-4374-42bd-a58a-9b373a783c01`；上传 108、复用 64。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance) 与[部署别名](https://608abd91.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance)线上专项各 5/5、0 失败。六次 GET（两端各 HTML、主 JS、动画 JS）均 HTTP 200，SHA-256 完全匹配本地：`index.html` `64aca0ff746202f2dc1a792b812640a083b5bafa2f190066e6f608b92045d397`；`assets/index-DrgpHwdq.js` `66c686f132840f06fe8dce73706786c411098a349f4c68881a07e490ff0317d4`；`assets/FairTwoDiceSumVarianceAnimation-mGp790Y6.js` `06bc7714b6bfc637d0a0eb0686b716d62b82ce50c307072bb096055869f4135d`。部署元数据 Source `55103ce`；该构建源提交独立由本地建立，不仅据元数据推断。
- 下一有限主题建议：**两次公平抛硬币正面次数的概率分布**，对应 `n=2、p=1/2` 的二项分布；不扩展参数化，区别已完成独立事件专题。开始前先检查是否已有相同主题；若已有则改选其他自然的有限概率主题并报告。

## 已完成 Production 发布与线上验证：两枚公平六面骰点数和的期望值
- 新增主题 `senior-two-fair-dice-sum-expected-value`，以 `P(S=s)=N_s/36` 计算 `E(S)=ΣₛsP(S=s)=252/36=7`，并实现 36 项有序结果矩阵、11 项加权贡献的专属进度动画。与先前单骰期望 `3.5` 区分；结果从既有两骰和分布推导，不声称教材原例或中国教材映射。主题保持 `draft`、`lastReviewed=null`。
- 严格 TypeScript、全量 Vitest 179 文件/1104 项、根路径 Production 构建、本专题专项 5/5、完整 Production 预览 Chromium E2E 430/430 通过。Production 已发布：Cloudflare Pages 项目 `mathphysics-3d`，环境 Production、分支 `main`，部署 ID `43a97093-4f4a-44a7-a66e-9239402e1f19`，正式域名 https://mathphysics-3d.pages.dev ，部署别名 https://43a97093.mathphysics-3d.pages.dev 。本次为直接上传，构建源提交单独记录为 `65c7427eee6ddb488129efa7d00a4ec56c286e6a`，不以部署元数据推断源提交。正式域名和部署别名的两骰期望专项 Chromium E2E 各 5 通过、0 失败；两域名上的 HTML、主 JS 和专属动画 JS 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：`index.html` `85c0470aada2604b18c0726eb49648ffbe33a74f5dd6dd2aa9cae658bbd9b347`；`assets/index-DF-f-DiM.js` `270f97ec44d2ad731f2302e8cff150414bc47ac8679b85f6978e177ccbebf437`；`assets/FairTwoDiceSumExpectedValueAnimation-D2atGrVm.js` `744a186c718fcbf99b1246b1b3b9346a29a970f354362e2cb398af913127b30a`。
- 下一有界主题：**两枚公平六面骰点数和的理论方差与标准差**，复用同一离散分布，逐项计算 `(s−7)²P(S=s)` 并报告 `Var(S)=35/6` 与 `σ=√(35/6)`；不扩展至偏骰、更多骰子或样本估计。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的累积分布函数
- 新增 `senior-two-fair-dice-sum-cumulative` 与专属 `FairTwoDiceSumCumulativeAnimation`：令两枚独立公平六面骰点数为 `D₁,D₂`，`S=D₁+D₂`，`F_S(x)=P(S≤x)`。整数阈值 2–12 的累计计数为 `1,3,6,10,15,21,26,30,33,35,36`，对应精确概率 `1/36,1/12,1/6,5/18,5/12,7/12,13/18,5/6,11/12,35/36,1`。右连续阶梯在 `x<2` 为 0、`x≥12` 为 1；以 6×6 有序样本空间构成专属动画。来源：[OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)核对 CDF 定义、[§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)核对离散分布条件、[OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)核对两骰有序结果语境；具体计数为项目推导，不声称教材原例或中国教材映射。
- 主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控与读屏未完成。当前 102 条结构化记录、高中数学 18 条。严格 TypeScript、Vitest 177 文件/1095 项、根路径 Production 构建、CDF 专项 5/5、完整生产预览 Chromium E2E 425/425 均通过；保留既有 Zod 注释位置与大分块警告。
- 功能提交 `56a5204a7dc7b90ec718f00b5d1354b2d7c5befe` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `d0f3f3e2-9c60-4a46-8ebf-477ef889adb0`，环境 Production、分支 `main`、源提交 `56a5204`，上传 106、复用 64 个资源。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative) 与[部署别名](https://d0f3f3e2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative)线上专项各 5/5、0 失败；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `e44b7eb26927b1a9bcd435d8dc79f16a3e1a59512716df7f04e038dafd4421bc`；主 JS `e4dfead1992bf1310b940adb57b43d70caa81b8d77261ef11018eed61c3d99e0`；动画 JS `bc6616057e96dc1f720794a63c4e7837de48af89077ee8029205136711af47bb`。
- 下一有界主题：基于两骰点数和的精确概率分布，逐项展示期望值 `E(S)=ΣsP(S=s)=252/36=7`，并以专属动画解释加权贡献；不扩展到方差、更多骰子或抽样推断。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的离散概率分布
- 新增 `senior-two-fair-dice-sum-distribution` 与专属 `FairTwoDiceSumDistributionAnimation`：在两枚独立公平六面骰的前提下，显式枚举 36 个等可能有序结果；和 `S=2,…,12` 的计数为 `1,2,3,4,5,6,5,4,3,2,1`，`P(S=s)=N_s/36`，概率总和为 1。动画以 6×6 结果矩阵和 11 项概率柱展示确定性理论枚举，不模拟实际掷骰。来源：[OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)、[OpenStax Introductory Business Statistics 2e 第 4 章导言](https://openstax.org/books/introductory-business-statistics-2e/pages/4-introduction)、[OpenStax Introductory Statistics 2e §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。完整算例为项目自建，不声称中国教材映射。
- 主题为 `draft`、`lastReviewed=null`；课程/学科人工审核、真机触控与读屏未完成。当前全项目 101 条结构化记录，高中数学 17 条。严格 TypeScript、Vitest 175 文件/1085 项、根路径 Production 构建、完整预览 Chromium E2E 420/420 均通过；正式域名与部署别名专项各 5/5、0 失败。保留既有 Zod 注释位置与大分块警告。
- 提交 `31556f1d8cc5e1e69216aa3f0ce39fb1b1259936` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5832e32a-bdc5-428b-a174-506fc29ddf3e`，环境 Production、分支 `main`、源提交 `31556f1`，上传 104、复用 64 个资源。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution) 与[部署别名](https://5832e32a.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution)专项各 5/5。两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 与本地 Production 构建匹配：HTML `2a9e31f1b055acae2795dc617f56d43e2a5988e9bd77edfe21747f5dfa2ec7c5`；主 JS `157ea3483b50921defe5537bae4a6bbb9178be5c13a4d953474d29c86ef391f7`；动画 JS `a324ae634c040538a26c2e6ed532b055072599137e0fc1513daeafd4128aab48`。
- 此点数分布的累积分布函数扩展已完成，详见本文件顶部最新 CDF 批次。

## 已完成 Production 发布与线上验证：高中数学公平六面骰离散随机变量方差与标准差
- 新增 `senior-die-variance-standard-deviation` 与专属 `FairDieVarianceStandardDeviationAnimation` SVG：固定一次公平六面骰分布，均值 `μ=3.5`；六项平方偏差贡献 `25/24、9/24、1/24、1/24、9/24、25/24` 相加为 `Var(X)=70/24=35/12≈2.9167`（点数²），开方得 `σ=√(35/12)≈1.7078`（点数）。来源 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 支持一般定义；骰子例子为项目自建，不据此声称教材映射。主题不声称实测或样本估计，也不扩展正态分布与 68% 规则。
- 主题保持 `draft`、`lastReviewed=null`；教材/学科人工审核、真机触控及读屏未完成。当前全项目 100 条结构化记录、高中数学 16 条。严格 TypeScript、Vitest 173 文件/1075 项、根路径 Production 构建及完整生产预览 E2E 415/415 全部通过；正式域名和别名专项各 5/5、0 失败。构建保留既有 Zod 注释和大分块警告。
- 提交 `15466f75819985091421e36079f85f849e316543` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `161bbb51-38f4-40ea-8085-8d867b768595`，分支 `main`、源提交 `15466f7`，上传 104、复用 63 个文件。正式页 [主题链接](https://mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation) 与[部署别名](https://161bbb51.mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)线上专项各 5/5；两端 HTML、主 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 均匹配本地 Production 构建：HTML `18da2ea2e659a0114036595ed8775821f090e1a390f8e73d7b2b5ffdc0aee57e`；主 JS `69e20f0c9e06dda7672a072b87fd703169921447fc8befe652df2196e00e0b1e`；动画 JS `c1b4ded8e0cff5c0646fef65867ebec7f8293c5eac2cfcffd49e0c67fae2af40`。
- 下一有界主题：展示**两枚相互独立的公平六面骰点数和的离散概率分布**，限于 36 个等可能有序结果聚合成 2–12 点的概率质量表/柱形图，不扩展到偏骰、更多骰子或抽样推断。

## 已完成 Production 发布与线上验证：高中数学公平六面骰离散随机变量期望值
- 新增 `senior-die-expected-value` 与专属 `FairDieExpectedValueAnimation` SVG：六种等可能结果 `1,2,3,4,5,6`，`P(X=x)=1/6`，逐项累加 `E(X)=Σ xP(X=x)=21/6=3.5`。`3.5` 是长期理论平均，不是单掷结果；有限次不保证平均值恰为 `3.5`。动画逐项累加理论期望，不模拟随机投掷或实测频率。定义和解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；公平骰为项目自建示例，不据此声称中国教材映射。
- 主题为 `draft`、`lastReviewed=null`；教材/学科审核、真机触控和读屏均未完成。当前全项目 99 条结构化记录，其中高中数学 15 条。严格 TypeScript、Vitest 172 文件/1072 项、根路径 Production 构建及完整预览 Chromium E2E 410/410 均通过；正式域名和部署别名专项各 5/5、0 失败。构建保留既有 Zod 注释和大分块警告。
- 提交 `66274a6f55b2dd736f62cc37da883cb805a0fa0b` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `ba0f4e95-8243-4463-9674-83fe5e823dbf`，分支 `main`、源提交 `66274a6`，上传 0、复用 166 个资源；正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-die-expected-value) 与[部署别名](https://ba0f4e95.mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)。首个部署 `32fb2854-8744-42c2-a347-b91d14198fac` 为 Failure（Unknown internal error，别名 HTTP 404）；核实失败部署未替换正式站后重试成功。两端线上专项各 5/5，HTML、主 JS、动画 JS 六次 GET 均 HTTP 200 且哈希匹配本地 Production 构建：HTML `95592bee34a8b748051d3fd39e0bdddd66b5d61baa3e0391c3c1ba06678c1b0b`；主 JS `43d6239aba67283ec976e68d6c2122a60799a91cc77bb9cf444f58fd75cdc45d`；动画 JS `8f649614d6d76b0d0233e6ecd7434dab061a1f1c13d4dc6ec7e86a36b81e863b`。
- 本期望值专题之后的方差与标准差扩展已完成，详见本文件顶部最新批次记录；此处保留为历史发布档案。

## 已发布并完成线上验证：两次公平硬币投掷中的独立事件
- 新增 `senior-independent-events-coin-tosses`、四结果精确概率模型和专属 SVG。假设两次公平投掷相互独立，Ω={HH,HT,TH,TT}，A=首掷正面、B=次掷正面；P(A)=P(B)=1/2、P(A∩B)=1/4=P(A)P(B)，P(B|A)=1/2。播放进度仅逐项高亮既有结果，不模拟投掷。补充有限对照：3 红 2 蓝无放回例中首红 A、次蓝 B 的 P(B|A)=1/2、P(B)=2/5，因此依赖。数学依据：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)、[§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) 与 [§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability)。来源用于核对样本空间、独立判据与乘法规则，不证明中国教材年级映射；A/B 组合为项目自建例子。
- 主题为 `draft`、`lastReviewed=null`；教材版本/年级映射、教师或学科人工审核、真机触控及读屏检查未完成。全项目 98 条结构化记录，其中高中数学 14 条。后续键盘/窄屏回归维护新增 4 项并通过，覆盖 320、360、375、414px 以及方向键与播放控制；最终严格 TypeScript、Vitest 171 文件/1069 项和完整根路径生产预览 Chromium E2E 405/405 均通过。构建保留既有 Zod 注释和大分块警告；维护批次未改应用代码和公式。
- 功能提交 `df08684ad0982b6abf935e019bac332eb3cb70a3` 与键盘/窄屏回归提交 `7b55bff09b6b0a1c923f9cfd628a06d421eacf28` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。最终严格 TypeScript、Vitest 171 文件/1069 项、根路径 Production 构建、完整预览 E2E 405/405 均通过；本专题本地回归 4/4、最新线上专项两端各 10/10。
- 最新 Cloudflare Pages Production 部署 ID `3e109613-c443-4b3d-987e-9de4e5d91176`，分支 `main`、部署标记提交 `7b55bff`；测试/档案提交未修改应用 bundle，本次上传 0 项、复用 165 项。正式主题页 [链接](https://mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses) 与[最新部署别名](https://3e109613.mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses)基础加键盘/窄屏专项各 10/10、0 失败；三项资源两端均 HTTP 200 且哈希匹配本地：HTML `521a98e8c07e7fadd2a01c5f4e64d6d5232266dd801d35d4fc2134182d3eeb15`；主 JS `7b689ffdf07dc87f9a3c4016ad23ff31d24685c6d9d10455c00e3a4e34ad999d`；动画 JS `9f9f39316092f0d37efa1e17a5dde07c567469476d855663f9ed6b78ea14ccf5`。
- 独立事件主题的键盘与窄屏回归增强已完成；未改变内容或主题数量。

## 最新已发布批次：高中数学无放回抽球条件概率（Production 已验证）
- 新增 `senior-conditional-probability-urn`、有序结果枚举模型及专属 SVG 动画。模型固定 3 个可区分红球、2 个可区分蓝球，随机、不放回、依次抽 2 球；20 个等可能结果中，首红条件空间 12 项、首红次蓝 6 项，`P(B|A)=P(A∩B)/P(A)=6/12=1/2`。首蓝条件下有 8 项，其中 2 项满足次球蓝，故为 `1/4`。教材年级映射、人工学科审核待核，主题保持 `draft`、`lastReviewed=null`。
- 来源：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology) 的条件概率定义及缩小后的条件样本空间；[§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 的乘法规则。3 红 2 蓝是本项目独立构造的可数样本空间例子；随机且每一步从剩余球中等概率抽取是等可能计数前提，不将本例当作教材原例，不推广到其他抽取机制。
- 本地验收：严格 TypeScript、Vitest 169 文件/1064 项、根路径 Production 构建、新专题预览专项 5/5、完整根路径 Production 预览 Chromium E2E 395/395 全部通过；保留既有 Zod 注释与大分块警告。全项目 97 条结构化记录，其中高中数学 13 条。提交 `cf86b05eb5a04449f963fa308a42ed3840dbd87a` 已推送至指定公开 `main`。Cloudflare Pages Production 部署 ID `2313cb7b-1ddd-4d65-b678-1813a2155ad5`，分支 `main`、源提交 `cf86b05`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)与[部署别名主题页](https://2313cb7b.mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、条件概率动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地构建一致：HTML `d192677d363819ebf17a25a5cf33a7dc940db9a7601d21a651278842cefb0f56`；主 JS `82e22f397be5d2d23c67642caf53ba559af0d1d948f5ef6d0fd9aa21f700c02c`；动画 JS `63304bd5c3ffaad005af1fcae0ecdb74367a1374a2964983c03d6af407adea0f`。
- 本批 Production 发布完成后，下一有界专题拟为**独立事件**：仅用两次独立公平硬币投掷的四个有序结果，展示 `P(A∩B)=P(A)P(B)` 并与本次无放回抽球的依赖情形作有限对照；独立试验数量及定义保持明确，不扩展完整概率统计单元。

## 最新已发布批次：高中数学两事件的并与概率加法
- 新增 `senior-die-union-probability`：限定一枚公平六面骰的一次投掷，四组 A/B 预设覆盖互斥非互补、互补、交集 `{4,6}` 与空 A。统一展示 `P(A∪B)=P(A)+P(B)−P(A∩B)`；互斥仅是交集为 0 的简化条件，互斥不等于互补。个数除以 6 只适用于公平等可能结果，动画为理论枚举而非频率；不扩展偏骰、条件概率、独立性或多次投掷。来源：[OpenStax Introductory Statistics 2e §3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 与 [§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)，不用于中国教材映射。
- 主题仍为 `draft`、`lastReviewed=null`；中国教材映射、学科人工审核、真机触屏和读屏未完成。当前共 96 条结构化记录，其中高中数学 12 条。严格 TypeScript 检查、Vitest 168 文件/1060 项、根路径 Production 构建、新专题开发预览 Chromium E2E 6/6、完整生产预览 E2E 386/386 均通过；构建仍有 Zod 注释和大分块警告。
- 功能提交 `2f47402fa7f39e25e29f8b692dd4db84d3b46021` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages **Production** 部署 ID `f5460449-cf01-4b0d-9994-508719df39b1`，分支 `main`、源提交 `2f47402`，共 163 项资源：上传 99 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)；[部署别名主题页](https://f5460449.mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)。正式域名和别名的线上 Chromium 专项各 6/6 通过、0 失败；两端 HTML、主 JS、并事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `fdcd16e6d72e1ba7fba28fb0a50b92ee4e64c97f45367ff1b4c54348c8f90e8e`；主 JS `ebcc95f67cbcd454264ca9b847e5d48e323ff96f42d7c5b04a6829037f301318`；动画 JS `f29bdfe6e0a50de116de63ad8517231d6d864ac4a7e5e1e6f0981ae9b82c0613`。
- 下一有界批次：为该并事件专题补充键盘操作与窄屏回归测试；不增加新主题。
## 最新已发布批次：高中数学互补事件主题键盘与窄屏回归（已完成提交、推送、Production 发布及线上验证）
仅新增 `e2e/senior-complementary-events-die-keyboard.pw.ts`，共 4 项：320px 页面无横向溢出、动画区键盘双向滚动与 Tab 顺序；用 Home/ArrowRight/End 验证阈值 1/2/6、补事件概率及六结果互斥覆盖；360px 进度键盘与图形当前结果；Enter/Space 播放暂停、速度修改及键盘重置。未修改应用实现、数学内容、公式、课程映射或审核字段；主题仍为 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控与读屏仍待核。
- 此前专题生产预览专项 4/4 通过；本批严格 TypeScript、Vitest 166 文件/1043 项通过，根路径构建通过。一次全量生产预览 Chromium 运行报告 377 项通过、3 个旧固体压强测试失败，原因不明/可能为运行时与构建并行干扰；构建结束后不与构建并行的完整生产预览复测为 380/380 通过、0 失败，均为真实记录。项目当前 95 条结构化记录，其中高中数学 11 条；仍保留构建警告。
- 功能测试提交 `b74b4982d4d049d93d581cfb159d38ca6e2015f3` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production（`main`）部署 ID `e7e41d80-1951-4a6e-a87b-4ef6316da012`，源提交 `b74b498`，162 个资源上传 0 个、复用 162 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://e7e41d80.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址线上 Chromium 键盘/窄屏专项各 4/4 通过、0 失败；两端 HTML、主 JS、补事件动画 JS 六次 GET 均 HTTP 200，原始 SHA-256 与本地一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。
## 最新批次：高中数学互补事件与补事件概率（已发布并完成 Production 线上验证）
- 新增 `senior-complementary-events-die` 与专属 `ClassicalProbabilityComplementAnimation`：一次公平六面骰投掷 Ω={1…6}，k∈{1,…,6}，A={x≥k}、Aᶜ={x<k}，A∩Aᶜ=∅ 且 A∪Aᶜ=Ω；P(A)=(7−k)/6、P(Aᶜ)=(k−1)/6=1−P(A)，默认 k=5，k=1 为空补事件。等可能计数仅用于公平骰，补事件恒等式一般概率模型也适用；不扩展偏骰、条件概率、多次投掷、独立性或复合试验。来源：[OpenStax College Algebra 2e §9.7](https://openstax.org/books/college-algebra-2e/pages/9-7-probability)（文字支撑补事件与总概率，标准式据文字推导）及 [OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)（公平骰与等可能计数）；不用于中国教材年级映射。主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科人工审核、真机触控与读屏检查待完成。
- 当前全项目 95 条结构化记录、高中数学 11 条。严格 TypeScript 通过；Vitest 166 个文件、1043/1043 项通过；根路径构建通过；补事件 Chromium E2E 6/6、完整根路径生产预览 Chromium E2E 376/376 通过。前轮 6 项旧测试失败系错误数值替换（小数乘法、压强、电能、声强、液体压强练习），校对公式后恢复正确测试值，未改旧实现。构建保留 Zod 注释位置警告及 >500kB 分块警告。
- 功能提交 `27d31f70686a9a116232a3815dd5cdb1e5a06db2` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 正式 Production（`main`）部署 ID `77cfa8af-e9e5-4da6-a7c0-a14aabf0883a`，源提交 `27d31f7`，162 个资源中上传 99 个、复用 63 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://77cfa8af.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址 Chromium 专项各 6/6、0 失败；两端 HTML、主 JS、补事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均与最终本地构建一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。
- 下一批为补事件主题的键盘、窄屏专项增强；不额外生成新主题。

## 已发布并完成 Production 线上验证：高中数学等可能有限样本空间概率
- 新增 `senior-classical-probability-die` 草稿主题与公平六面骰 SVG 动画：Ω={1,2,3,4,5,6}，事件 A={x∈Ω:x≥k}，k 为 1–6 的整数；仅在六个结果等可能时使用 P(A)=|A|/|Ω|。主题说明有利结果数与样本空间总数、最简分数，并明确理论枚举不是实测频率。来源：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)，用于核对概率概念，不证明中国教材模块/年级映射；主题保持 `draft`、`lastReviewed=null`。
- 全项目 94 条结构化记录、高中数学 10 条；源码 ID 与覆盖索引核对 94/94。严格 TypeScript 通过；Vitest 165 个文件、1033/1033 项通过；根路径 Production 构建通过；本地专项 6/6、完整生产预览 E2E 370/370 通过。构建仍提示依赖注释位置及超过 500 kB 的分块警告。教材映射、教师/学科审核、真机触控与屏幕阅读器检查待完成。
- 功能提交 `c4995c58391d2e97b81a1d2b98033bd982ef36d5` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并部署至 Cloudflare Pages Production（分支 `main`）。部署 ID `aab8d913-9cf2-4410-ae00-545aca111d7e`，源提交 `c4995c5`，部署别名 `https://aab8d913.mathphysics-3d.pages.dev`；本次部署资源 97 个，其中复用 63 个、实际传输 34 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die](https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)；[部署别名主题页](https://aab8d913.mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)。正式域名和部署别名的线上 Chromium 概率专项各 6/6 通过、0 失败。两端 HTML、主 JS、概率动画 JS 的六次 GET 全部 HTTP 200，SHA-256 均与本地 Production 构建一致：HTML `5dc275393e00f85dfb0816cad2160203726385a7d8d73a66914bc385f7722861`；主 JS `6f7d2ae6d62477ce3f0871aa6e65dc0629f0caac8672917267c77cced1a6a14d`；概率动画 JS `507883d4cc44b2a99a78c1bfb5a15aa2275b3a91168f4d72b51a6b6e454adc31`。
- 下一有界候选：同一公平六面骰事件的互补事件与补事件概率关系；仍限定单次投掷和等可能样本空间，不扩展到条件概率或复合试验。

## 已发布并完成 Production 线上验证：二次函数导数专题键盘回归
仅新增 `e2e/senior-quadratic-secant-tangent-derivative-keyboard.pw.ts` 三项测试：核对真实 Tab 次序、步长从负侧跨过 0 至正侧时的差商、割线与 Q 点及 SVG 可访问说明联动；检查 360px 窄屏横向查看、播放暂停、速度、进度与重置。未改应用实现、数学内容、公式、课程映射或审核字段；主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控及读屏仍待完成。

严格 TypeScript 检查通过；Vitest 163 文件、1022/1022 项通过；根路径 Production 构建通过；本地键盘专项 3/3、完整根路径生产预览 Chromium E2E 364/364 通过。构建保留既有 Zod 注释及大分块警告。已推送至 `main`，并部署至 Cloudflare Pages Production（`main`）：部署 ID `6e5582df-e744-4f6d-98b8-7e6e9219d74d`，别名 `https://6e5582df.mathphysics-3d.pages.dev`，源提交 `5686f67`；本次上传 0 个文件、复用 159 个。正式域名 `https://mathphysics-3d.pages.dev` 与部署别名各运行键盘专项 3/3 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次浏览器 GET 均 HTTP 200，且与本地 Production 构建 SHA-256 一致：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；导数动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：二次函数割线、切线与导数
- 新增 `senior-quadratic-secant-tangent-derivative`，固定 f(x)=x²，专属 SVG 展示差商和切线；h=0 是极限目标，不计算差商。来源：[OpenStax Calculus Volume 1 §2.1](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) 与 [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)；教材版本、年级映射与教师/学科审核待核，主题保持 `draft`、`lastReviewed=null`。
- 全项目 93 条、高中数学 9 条。本地验证：严格 TypeScript 检查通过；Vitest 163 个文件、1022/1022 项通过；根路径 Production 构建通过；导数专题专项 5/5、完整根路径生产预览 Chromium E2E 361/361 通过。构建保留既有 Zod 注释及大分块警告。功能提交 `9a66c8feeb62c326e426228285817f9fd4c17ed1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5d54b7f5-981d-4adc-a70a-906c75453d8b`，分支 `main`，源提交 `9a66c8f`；上传 96 个文件、复用 63 个。 [正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)和[部署别名主题页](https://5d54b7f5.mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)的线上 Chromium 专项各 5 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次 GET 均为 HTTP 200，且 SHA-256 与本地构建匹配：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

- 下一有界批次拟选既有导数专题的窄屏与键盘交互补充回归，保持数学内容和审核字段不变；待本批正式部署与核验完成后开始。

## 已发布：高中数学抛物线标准方程与焦点
- 新增 `senior-parabola-standard-form` 草稿主题：限定顶点在原点、`p>0` 的标准位置，演示水平向右式 `y²=4px`（焦点 `(p,0)`、准线 `x=-p`）和竖直向上式 `x²=4py`（焦点 `(0,p)`、准线 `y=-p`），并展示点到焦点与准线等距的定义。
- 示教范围仅覆盖上述两种方向、有限参数和图窗，不代表一般定义；不覆盖平移、旋转、其他开口方向或一般二次曲线。数学来源为 [OpenStax College Algebra 2e §8.3 The Parabola](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)，不用于中国教材年级映射。主题仍为 `draft`、`lastReviewed=null`；教材映射/教师学科人工审核待完成，自动测试不能替代真机触控及读屏。
- 当前全项目 92 条结构化记录、高中数学 8 条；源码主题 ID 与覆盖档案已核对 92/92。模型组件专题 17/17。严格 TypeScript 检查、Vitest 161 个文件/1012 项、根路径 Production 构建、抛物线本地专项 6/6 及完整根路径生产预览 E2E 356/356 均通过。主题仍为 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控和读屏仍待完成。
- Cloudflare Pages **Production** 部署 ID `2c25f822-1339-4e77-b489-4c942e222149`，分支 `main`、源提交 `206ccb7`，上传 96 个文件、复用 62 个。正式主题页与[部署别名](https://2c25f822.mathphysics-3d.pages.dev/#/topic/senior-parabola-standard-form)线上专项各 6/6、0 失败；两端 HTML、主 JS、抛物线动画 JS 六次 GET 均 HTTP 200，SHA-256 均匹配本地构建（HTML `ce7ccd498f5ce1b68753ef145c6b3e7fcba67bef865dc73607d24d2ecf9fc73f`；主 JS `2d5c7919a5b438ba4399bd63cf87035c126aecc62aec6df6919589c754bc06d1`；动画 JS `988979b6e48b0f51e472aeaabfbcd6ae2cb3854c8b7b6c30c8b1c7b236de47d3`）。
- 下一有界专题：二次函数 `y=x²` 在 `x=a` 处的割线趋于切线并引出导数，仅覆盖该固定函数和差商极限，不扩展到一般求导规则、积分或物理应用。数学来源为 [OpenStax Calculus Volume 1 §2.1](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) 与 [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)；不声称中国教材年级映射。

## 已发布：高中数学双曲线标准方程与焦点
- 新增 `senior-hyperbola-standard-form` 草稿主题，源码为 `src/data/senior-math/hyperbola.topic.ts`：覆盖中心在原点、轴与坐标轴平行的水平/竖直标准位置，独立调节 a、b，展示分支、渐近线、焦点及 `|PF₁−PF₂|=2a`。交互参数范围只是可视化取值，不限制一般定义；主题仍为 `draft`、`lastReviewed=null`。
- 数学来源为 [OpenStax Precalculus 2e §10.2 The Hyperbola](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)，不用于中国教材年级映射；教材模块/年级映射与教师、学科人工审核待核，自动测试不代替人工学科审核。
- 当前全项目 91 条结构化记录、高中数学 7 条。源码主题 ID 与覆盖归档已核对 91/91。Vitest 159 个文件/1000 项全部通过，根路径 Production 构建通过；完整根路径生产预览 E2E 350/350、双曲线本地专项 6/6 通过。
- 下一小批次：**抛物线标准方程与焦点**；继续按小批次开发，不一次补齐圆锥曲线板块。

Cloudflare Pages **Production** 部署 `af784a89-51ca-4de4-aa92-25511fda83bb`，分支 `main`，本地构建源提交 `410e99c942b04cf09f3d2db56fd3a0c0b0c7a30a`，推送至公开仓库 `sincalaway/MathPhysics-3D`。正式域名 [主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)与[部署别名主题页](https://af784a89.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)各 6/6 项线上 Chromium 专项通过（0 失败）。两端 HTML、主 JS、双曲线动画 JS 共六次 GET 均 HTTP 200，且 SHA-256 与本地根路径构建一致：HTML `30c5d18ac6371ae51bc43cb38383a1fabf6167bea03099a2afe202cb522bbbcf`；主 JS `f41e8054fdb967ba0df925d3845b01fa95812d8e2e73dee27f06056c9894fd41`；动画 JS `24744723fee823b639c97e115f9298a3bf7c50d09abb03f59c66b4ead83ea44e`。上述自动化不替代真机触控、屏幕阅读器或教师/学科人工审核。

# 开发路线图
## 已发布：高中数学椭圆标准方程与焦点
- 新增 `senior-ellipse-standard-form` 专属 SVG 交互，以原点为中心、轴平行坐标轴的标准位置椭圆为范围；固定 a=5，调节 b=1…5，显示水平/竖直方程、顶点、焦点与 PF₁+PF₂=2a。b=a 明确作为圆处理；演示范围不限制一般定义。参考 [OpenStax Precalculus 2e §10.2 The Ellipse（LibreTexts 镜像）](https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.02%3A_The_Ellipse)。教材版本、模块/年级映射及教师/学科审核待核。
- 修正竖直方向短轴标签锚点，并移除播放时高频变化读数的 `aria-live` 播报；组件、边界与数据审核测试通过。严格 TypeScript、Vitest 157 文件/990 项、根路径 Production 构建、完整生产预览 Chromium E2E 344/344 均通过；椭圆本地专项及两端线上专项均 6/6。
- 功能提交 `d4bc557e189b2b48fcec4657c35ad07c60c54b8a` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `a89f6991-926f-41d4-bb9d-70c7ce719d5f`，源提交 `d4bc557`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-standard-form)、[部署别名主题页](https://a89f6991.mathphysics-3d.pages.dev/#/topic/senior-ellipse-standard-form)）。两端 HTML、主 JS、椭圆动画 JS 共六次 GET 均 HTTP 200，且 SHA-256 与本地构建一致：HTML `325af97b3e486ff6d2650b6f9dff3288bf05db3aff97f51dca6591fc41286329`；主 JS `bdcaa8c4dd64e70e39a3da8765e8d668854d377055cec94caedac849d86f78c6`；动画 JS `ab1cd12929539b53ba7a4903f286f82e164f1ef474579520995a1799224d7aa3`。该主题仍为 `draft`、`lastReviewed=null`；自动化不替代真机、屏幕阅读器或人工学科审核。
- 椭圆批次当时为 90 条结构化记录、高中数学 6 条；圆锥曲线板块当时下一项继续“**双曲线标准方程与焦点**”，仍逐批开发，不一次补齐。

## 已发布：高中数学复数的代数形式与复平面
- 新增 `senior-complex-plane` 专属二维 SVG 交互：以 `z=a+bi` 映射 `(a,b)`，显示实部 `a`、虚部系数 `b`、共轭 `a−bi`、模长 `√(a²+b²)`，并区分零、纯实、纯虚和一般复数。滑块整数范围 −5 至 5 仅为演示范围；非整数模长标“≈”。默认 `3+4i` 对应 `(3,4)`、共轭 `3−4i`、模长 5。
- 关系参考 [OpenStax College Algebra 2e §2.4](https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers) 与 [OpenStax Precalculus 2e §8.5](https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers)；教育部普通高中课程标准通知只作课程背景引用。主题保留 `draft`、`lastReviewed=null`，教材版本、模块、年级映射与教师/学科审核待核。
- 严格 TypeScript、Vitest 155 文件/978 项、根路径 Production 构建和完整根路径生产预览 Chromium E2E 338/338 通过；复数专项本地 4/4，正式域名及部署别名线上专项各 4/4。
- 功能提交 `80731a973e735ac7224b92bdabf79bfab787103f` 已推送公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 部署 ID `3e4351f7-e0be-4693-8e90-adef189ef9b5`，Production、分支 `main`、源提交 `80731a9`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-complex-plane)及[部署别名主题页](https://3e4351f7.mathphysics-3d.pages.dev/#/topic/senior-complex-plane)。两端 HTML、主 JS、复数动画 JS 共六次 GET 均 HTTP 200，三项文件 SHA-256 均与根路径构建一致（HTML `ce775a95bbb6cf2602caccd67360e682049a3eef7f6003863ab640d33674361f`；主 JS `bae962abdd1528dcf1b3c21ed37a1feb501e4841e8d171800f3f4e6384aa58eb`；动画 JS `0d942cf08cde945f210de2c8984d82c82454142d0f60136b1f459030b9264696`）。
- 椭圆批次当时高中数学已实现 6 项；椭圆之后在 `laterAreas` 的“圆锥曲线与立体几何”板块继续双曲线，仍逐批开发、不一次补齐。自动测试不代替学科审核、真机或屏幕阅读器检查。

## 已发布：高中数学平面向量坐标与数量积
- 新增 `senior-plane-vector-dot-product` 专属交互：调节 u、v 的四个整数分量（各限 −5 至 5），同步观察向量图、u·v、长度、非零向量夹角及垂直关系。该分量范围和 SVG 图窗仅是演示约束；零向量点积仍可算，但角度未定义、不能据此称垂直；共线特殊角用整数行列式精确识别，浮点 arccos 输入裁剪至 [−1,1]，近似值标“≈”。
- 数学参考为 [OpenStax Precalculus 2e §8.8](https://openstax.org/books/precalculus-2e/pages/8-8-vectors) 和 [OpenStax Calculus Volume 3 §2.3](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product)；教育部课程标准通知只作高中课程背景引用，不声称完成中国教材模块/年级映射。内容保留 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 153 文件/965 项、根路径 Production 构建及完整生产预览 Chromium E2E 334/334 均已通过（向量专项 4/4）。
- 本向量批次之后按路线图规划的复数专题已完成，见本文顶部最新批次记录；课程映射和学科审核仍需人工核验。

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

## 当前目录进度：已完成初中物理主题目录末项
- 按 `src/data/junior-physics/junior-physics.test.ts` 当前顺序，`junior-vertical-upward-descent`（竖直上抛：最高点返回抛出高度）是本组列表的最后一项；当前目录顺序中没有更后的初中物理主题可继续。

## 已完成阶段十一小批次：初中物理竖直上抛下降阶段主题键盘回归
- 仅新增 `e2e/junior-vertical-upward-descent-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；用键盘推进至下降中点和返回抛出高度端点，检查下降时间与总时间、位移、有符号负速度、向下速度箭头及 SVG 可访问描述，并以 Home/End 覆盖初速度和重力加速度边界；另一流程覆盖 Enter/Space 播放暂停、键盘调速和恢复默认参数。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 319/319 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b8a815b02fa8256d1acab3e3a887a90492358a49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3f9f0db1-de3e-4ab4-86cb-0bb9b2913a61`，环境 Production、分支 `main`、源提交 `b8a815b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)、[部署别名主题页](https://3f9f0db1.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段十小批次：初中物理竖直上抛主题键盘回归
- 按 `src/data/junior-physics/junior-physics.test.ts` 当前主题顺序，竖直上抛之后为既有 `junior-vertical-upward-descent`（竖直上抛：最高点返回抛出高度）。下一批仅新增有界 Playwright 键盘 E2E，核对现有控件与读数联动；不改物理模型、公式、课程内容或审核字段。

## 已完成阶段十小批次：初中物理竖直上抛主题键盘回归
- 仅新增 `e2e/junior-vertical-upward-throw-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、速度、进度、初速度及重力滑块的 Tab 顺序；以键盘操作两参数并覆盖低/高边界，检查最高点时间、高度、零速度、仍向下的加速度、速度箭头消失、重力箭头方向及 SVG 可访问描述；另一流程覆盖 Enter/Space 播放暂停、键盘调速、最高点讲解进度及参数重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 317/317 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `dfca5c89e5ab6b57fe5b822e4f8e41cb7e305c82` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9de3e532-0bd1-4c7c-b855-5b1f6025cf43`，环境 Production、分支 `main`、源提交 `dfca5c8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)、[部署别名主题页](https://9de3e532.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段九小批次：初中物理竖直自由落体主题键盘回归
- 按 `src/data/junior-physics/junior-physics.test.ts` 当前主题顺序，竖直自由落体之后为既有 `junior-vertical-upward-throw`（竖直上抛：速度变化与最大高度）。下一批仅新增有界 Playwright 键盘 E2E，核对现有控件与读数联动；不改物理模型、公式、课程内容或审核字段。

## 已完成阶段九小批次：初中物理竖直自由落体主题键盘回归
- 仅新增 `e2e/junior-free-fall-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和播放、重置、讲解速度、进度、目标下落时间滑块的 Tab 顺序；用方向键及 Home/End 操作时间和进度，验证从 2.1 s 到 4 s、讲解 4/4、当前下落距离 78.4 m、速度 39.2 m/s、SVG 可访问描述与向下箭头/位置同步，并覆盖 0 s 时零距离、零速度及速度箭头不存在；另一流程覆盖 Enter/Space 播放暂停、键盘调速和回到 2 s 默认值。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 315/315 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8ecba69210faf16143bda14195f144547a7d0d49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d5c4a22c-230a-4c6a-8224-23ac3b376634`，环境 Production、分支 `main`、源提交 `8ecba69`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-free-fall)、[部署别名主题页](https://d5c4a22c.mathphysics-3d.pages.dev/#/topic/junior-free-fall)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段八小批次：初中物理重力与质量主题键盘回归
- 按 `src/data/junior-physics/junior-physics.test.ts` 当前主题顺序，重力与质量之后为既有 `junior-free-fall`（竖直自由落体：下落距离与速度）。下一批仅新增有界 Playwright 键盘 E2E，核对现有控件与读数联动；不改物理模型、公式、课程内容或审核字段。

## 已完成阶段八小批次：初中物理重力与质量主题键盘回归
- 仅新增 `e2e/junior-gravity-weight-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出和现有播放、重置、速度、进度、质量滑块的 Tab 顺序；以方向键和 Home/End 操作质量滑块，检查同一物体在地球与月球上的质量保持一致、两处重力读数随质量同步变化、SVG 可访问描述和重力条形比例，覆盖 1 kg 与 10 kg 端点；另一流程覆盖 Enter/Space 播放暂停、键盘调速、4/4 讲解进度和默认值重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 313/313 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `71c137e25e15e275c529c5078caacc6e702fa99c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e6e58572-a9d8-44d6-9b41-66f004a2d9a4`，环境 Production、分支 `main`、源提交 `71c137e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)、[部署别名主题页](https://e6e58572.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理牛顿第三定律主题键盘回归
- 按 `src/data/junior-physics/junior-physics.test.ts` 当前主题顺序，牛顿第三定律之后为既有 `junior-gravity-weight`（重力与质量：地球和月球上的重量对比）。下一批仅新增有界 Playwright 键盘 E2E，核对现有控件与读数联动；不改物理模型、公式、课程内容或审核字段。

## 已完成阶段七小批次：初中物理牛顿第三定律主题键盘回归
- 仅新增 `e2e/junior-newtons-third-law-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无页面横向溢出、受力图可用方向键横移以及播放、重置、讲解速度、进度和力值滑块的 Tab 顺序；键盘将相互作用力从默认 20 N 调至 21 N、50 N 和 0 N，检查两力分别作用于 A、B、等大反向的读数与箭头、零力时箭头消失及 SVG 可访问名称；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和默认值重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 311/311 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8db6161a1670f5a60b009c5225ad88bf09212a13` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `75ff6286-fad1-4172-919b-832d97178781`，环境 Production、分支 `main`、源提交 `8db6161`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)、[部署别名主题页](https://75ff6286.mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理静摩擦力主题键盘回归
- 按 `src/data/junior-physics/junior-physics.test.ts` 当前主题顺序，静摩擦力之后为既有 `junior-newtons-third-law`。下一批仅新增有界 Playwright 键盘 E2E，核对现有控件与读数联动；不改物理模型、公式、课程内容或审核字段。

## 已完成阶段七小批次：初中物理静摩擦力主题键盘回归
- 仅新增 `e2e/junior-static-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验无横向溢出及质量、静摩擦因数、水平外力和方向控件的 Tab 顺序；用键盘调至最大参数，检查支持力 49 N、静摩擦上限 58.8 N、外力超限时不显示响应箭头、回到 58.8 N 的临界状态及 58.7 N 的静止平衡，验证力方向和 SVG 可访问名称同步；另一流程覆盖 4/4 讲解进度、Enter/Space 播放暂停、速度调节和参数重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 309/309 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `03d383d81a83f0cdf5085a385138809ba8e0857d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b4f82ffd-9b97-42e3-a1b8-0904c22cc9bd`，环境 Production、分支 `main`、源提交 `03d383d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)、[部署别名主题页](https://b4f82ffd.mathphysics-3d.pages.dev/#/topic/junior-static-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理动摩擦力主题键盘回归
- 仅新增 `e2e/junior-kinetic-friction-keyboard.pw.ts` 两项有界键盘回归：在 320px 窄屏核验页面无横向溢出及质量、动摩擦因数和滑动方向控件的 Tab 顺序；键盘调参并反转方向，检查支持力、摩擦力大小/方向、力箭头和 SVG 可访问名称同步，覆盖零摩擦无箭头边界；另一流程覆盖讲解进度端点、Enter/Space 播放暂停、速度控制和参数重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 307/307 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `02d1c1e0ead738fa58bf3845533f78c315d954c8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ccc87266-2580-4777-a96e-09fe0af4fdf1`，环境 Production、分支 `main`、源提交 `02d1c1e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)、[部署别名主题页](https://ccc87266.mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理滑轮组主题键盘回归
- 仅新增 `e2e/junior-pulley-system-keyboard.pw.ts` 两项有界键盘回归：核对 320px 窄屏示意区的键盘横移和控件 Tab 顺序；键盘选择奇数/偶数承重绳段、重力与高度边界，验证拉力、拉绳方向和距离、机械优势、功、效率及 SVG 可访问名称；另一流程覆盖进度端点、播放暂停与默认值重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 305/305 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `543ffde5ad97cde5069717aa1ef86eacfefd95c1` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b35886c6-898b-4739-aa6f-92d462cc3506`，环境 Production、分支 `main`、源提交 `543ffde`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-pulley-system)、[部署别名主题页](https://b35886c6.mathphysics-3d.pages.dev/#/topic/junior-pulley-system)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理定滑轮主题键盘回归
- 仅新增 `e2e/junior-fixed-pulley-keyboard.pw.ts` 两项有界键盘回归：核对窄屏示意区和控件的实际 Tab 顺序、方向键横向查看，以及进度、质量和高度端点对定滑轮用力、绳长、功读数与 SVG 可访问名称的联动；另一流程覆盖播放、暂停、讲解速度和重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 303/303 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `7830ccc6a5a7d1bca26e3bee7b192f70a473b10b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `71ac276b-18b1-469e-9e8e-3ff64e047072`，环境 Production、分支 `main`、源提交 `7830ccc`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)、[部署别名主题页](https://71ac276b.mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理大气压与托里拆利主题键盘回归
- 仅新增 `e2e/junior-atmospheric-pressure-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、大气压强滑块和水银/等效水柱选项；键盘将压强调到 110 kPa 并切换液体，验证水银柱与等效水柱高度、读数和 SVG 可访问名称同步；另一流程以 Home/End 控制压强和讲解步骤，使用 Enter/Space 切换液体、播放暂停和恢复默认值。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 301/301 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `8e88cb648c580b67ea04bc855ae9b01996006e32` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `688f2d05-f6d0-4aff-b82a-c3f279f58699`，环境 Production、分支 `main`、源提交 `8e88cb6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)、[部署别名主题页](https://688f2d05.mathphysics-3d.pages.dev/#/topic/junior-atmospheric-pressure)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理声音强度与分贝主题键盘回归
- 仅新增 `e2e/junior-sound-intensity-level-keyboard.pw.ts` 两项有界键盘回归：按实际 Tab 顺序核对播放、重置、讲解速度、进度、参考声强级和观察距离；键盘调整参考级与距离端点，验证声强、分贝、波前半径及 SVG 可访问名称同步；在默认参考级下将距离加倍，核对声强变为四分之一及声强级读数，并检查讲解端点、Enter/Space 播放暂停和重置。未改应用实现、物理内容、公式/模型、课程字段、分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 299/299 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `12fab4f7810d3dbc7bb8ee78bbd424dc0c5f3e43` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c5bbfb-198c-41e4-b433-78fbc86cfd6e`，环境 Production、分支 `main`、源提交 `12fab4f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)、[部署别名主题页](https://76c5bbfb.mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)），复用 152 个既有文件、上传 0 个。既有 Zod 注释和大分块构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理声波关系主题键盘回归
- 仅新增 `e2e/junior-sound-wave-relation-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、讲解速度、进度、介质选择和声源频率的实际 Tab 顺序；键盘切换空气/淡水并调整频率端点，验证波速、频率、波长及 SVG 可访问名称同步；检查讲解步骤端点、Enter/Space 播放暂停和重置恢复默认介质及参数。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 297/297 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `2c9db7e8b5ba126f6d139d8552c541a5d49d399e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a0bee728-bf50-4abf-b38e-c835da20eb96`，环境 Production、分支 `main`、源提交 `2c9db7e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)、[部署别名主题页](https://a0bee728.mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理回声距离主题键盘回归
- 仅新增 `e2e/junior-echo-distance-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、声音速度和回声往返时间的实际 Tab 顺序；用方向键调整参数并验证单程距离、往返总路程及 SVG 可访问名称同步；检查声脉冲去程/回程的进度位置、Home/End、Enter/Space 播放暂停和重置恢复默认参数。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 295/295 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `97876d0406c86830c6f5f29234c80bdd24be0c5b` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f5b3c4c0-cac7-4d7c-8d6e-5ba546c4257d`，环境 Production、分支 `main`、源提交 `97876d0`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)、[部署别名主题页](https://f5b3c4c0.mathphysics-3d.pages.dev/#/topic/junior-echo-distance)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理弹簧弹性势能主题键盘回归
- 仅新增 `e2e/junior-spring-elastic-potential-energy-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、劲度系数和形变量的实际 Tab 顺序；方向键调参后验证弹性势能、准静态外力功、弹簧力做功及 SVG 可访问名称；覆盖进度端点、Enter/Space 播放暂停和默认参数重置。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 293/293 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `66b1b250d5e259705a4e36979c535e2ee05c5bb5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3ff831c6-56e7-470d-867f-2dae8546a18e`，环境 Production、分支 `main`、源提交 `66b1b25`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)、[部署别名主题页](https://3ff831c6.mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)），复用 152 个既有文件、上传 0 个。既有大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理胡克定律主题键盘回归
- 仅新增 `e2e/junior-hookes-law-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、劲度系数和目标位移；用方向键调参并验证弹簧恢复力读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置默认参数。 未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 291/291 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `a0e7e70816504f2321ef6c00b50343ba0de6f577` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `348c48cf-0413-4b69-baff-200a7a4f92a4`，环境 Production、分支 `main`、源提交 `a0e7e70`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-hookes-law)、[部署别名主题页](https://348c48cf.mathphysics-3d.pages.dev/#/topic/junior-hookes-law)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。


## 已完成阶段七小批次：初中物理固体线膨胀主题键盘回归
- 仅新增 `e2e/junior-linear-thermal-expansion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度、材料选择、初始长度和温度变化；用方向键调参后验证线膨胀量、末长读数及 SVG 可访问名称同步；覆盖进度端点、Enter/Space 播放暂停和重置恢复。 未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 289/289 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `fa1623106cd06624b662a9733c9de05cd515722f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c9977923-dcfb-4eaa-8a18-bb36f6318aa8`，环境 Production、分支 `main`、源提交 `fa16231`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)、[部署别名主题页](https://c9977923.mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。


## 已完成阶段七小批次：初中物理熔化潜热主题键盘回归
- 仅新增 `e2e/junior-latent-heat-of-fusion-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度和初始冰质量；方向键调节速度、进度和质量后验证潜热读数、推导步骤及 SVG 可访问名称；覆盖 Home/End 进度端点、Enter/Space 播放暂停和重置恢复。 未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 287/287 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `39da61b077965a0a375968c90a98558c2cdd9891` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `8014e96e-25ed-4ce5-9dd9-f48a12c78b81`，环境 Production、分支 `main`、源提交 `39da61b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)、[部署别名主题页](https://8014e96e.mathphysics-3d.pages.dev/#/topic/junior-latent-heat-of-fusion)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。


## 已完成阶段七小批次：初中物理热平衡与混合主题键盘回归
- 仅新增 `e2e/junior-thermal-equilibrium-mixing-keyboard.pw.ts` 两项有界键盘回归：按真实 Tab 顺序核对播放、重置、速度、进度及四个热平衡参数控件；方向键调节质量和温度后验证共同温度、热量读数及 SVG 可访问名称；覆盖进度端点、推导步骤与公式、Enter/Space 播放暂停和重置恢复。 未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 285/285 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b989bd18d99a927becaa8b3d0c3bad6afaf09352` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c26f51f1-d000-4ba0-b507-df2c2218e2d3`，环境 Production、分支 `main`、源提交 `b989bd1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)、[部署别名主题页](https://c26f51f1.mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。


## 已完成阶段七小批次：初中物理比热容与温度变化键盘回归
- 仅新增 `e2e/junior-specific-heat-temperature-change-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、材料按钮、质量与升温参数的 Tab 顺序；键盘切换材料及调参后验证传入能量读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 283/283 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `9faf19b22148acaa40f6abc00741d38e6aeecf10` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `156d0702-3084-4dee-b839-490540ece075`，分支 `main`、源提交 `9faf19b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)、[部署别名主题页](https://156d0702.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理焦耳热键盘回归
- 仅新增 `e2e/junior-joule-heating-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电流、电阻与持续时间的 Tab 顺序；方向键调参后验证电阻耗散功率、热量与 Wh 读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 281/281 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `910b5fd777a77bc5ccd5c76d86f3e4d68d546e49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `2e6e7bbf-01f3-422a-bce3-43a8189004fa`，分支 `main`、源提交 `910b5fd`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-joule-heating)、[部署别名主题页](https://2e6e7bbf.mathphysics-3d.pages.dev/#/topic/junior-joule-heating)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理混联电路键盘回归
- 仅新增 `e2e/junior-mixed-series-parallel-circuit-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、电压与三只电阻的 Tab 顺序；方向键调参后验证并联等效电阻、总电阻、电流读数及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 279/279 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `ffcfd2fae09c30de014306ab7b408cffa751be85` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ea04fcc0-b633-43cd-8b79-213040a32c83`，分支 `main`、源提交 `ffcfd2f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)、[部署别名主题页](https://ea04fcc0.mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理凹透镜成虚像键盘回归
- 仅新增 `e2e/junior-diverging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、有符号焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证有符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 277/277 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `13238a58b87ce839725be08bd6d61d0dce1f71de` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `32281258-3b31-447f-9b19-97f062db1b3d`，分支 `main`、源提交 `13238a5`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)、[部署别名主题页](https://32281258.mathphysics-3d.pages.dev/#/topic/junior-diverging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理凸透镜成虚像键盘回归
- 仅新增 `e2e/junior-converging-lens-virtual-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证带符号像距、像高、放大率读数、成像分类及图示可访问名称；覆盖进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 275/275 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `0dd8ab9993a5c57b21c1538e6cec554ed9d3e95c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8ccb4dd-8bcf-45ef-95f4-784e5b5d811c`，分支 `main`、源提交 `0dd8ab9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)、[部署别名主题页](https://e8ccb4dd.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-virtual-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理凸透镜成实像键盘回归
- 仅新增 `e2e/junior-converging-lens-real-image-keyboard.pw.ts` 两项有界键盘回归：核对播放、重置、速度、进度、焦距、物距、物高的 Tab 顺序和焦距滑块可见焦点；方向键调参后验证像距、带符号像高和放大率读数、成像分类及图示可访问名称；覆盖讲解进度端点、Enter/Space 播放暂停和重置恢复。未改应用实现、物理内容、公式、模型、课程或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 273/273 通过；本地专项、正式域名和部署别名线上专项各 2/2，两个地址均 HTTP 200。测试提交 `b69671b647ca40bce16c0ffde06f66acdb86efc5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `dae05ef0-0a63-438c-8c3f-6638c2d7fe5c`，分支 `main`、源提交 `b69671b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)、[部署别名主题页](https://dae05ef0.mathphysics-3d.pages.dev/#/topic/junior-converging-lens-real-image)），复用 152 个既有文件、上传 0 个。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理平面镜成像主题键盘回归
- 仅新增两项有界键盘回归，覆盖控件 Tab 顺序、物距/物高方向键调整与物像读数/SVG 名称、讲解端点、播放暂停及重置；未改物理内容、公式、模型、课程或审核字段，记录仍为草稿。
- 严格 TypeScript、Vitest 151/954、根路径 Production 构建及完整生产预览 E2E 271/271 通过；本地、正式域名及部署别名键盘专项各 2/2。提交 `f31d7600430271cb2e1a0e6fccfbe1c2755825e1` 已推送公开 `main`；Cloudflare Pages Production 部署 `87899ae8-4174-48a0-896d-ea1cfe0648ce`，源提交 `f31d760`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)、[部署别名](https://87899ae8.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image)），复用 152 个文件、上传 0 个。

## 已完成阶段七小批次：初中物理折射主题键盘回归
- 仅新增两项有界键盘回归，覆盖折射控件顺序、折射率/入射角方向键与读数联动、全反射和法线入射边界，以及讲解进度、播放暂停和重置；未改物理内容、公式、模型、课程或审核字段，记录仍为草稿。
- 严格 TypeScript、Vitest 151/954、根路径 Production 构建及完整生产预览 E2E 269/269 通过；本地、正式域名及部署别名键盘专项各 2/2。提交 `38854abb0068bcf9405ae364bebf05b589a1bb87` 已推送公开 `main`；Cloudflare Pages Production 部署 `a61e5a7f-7ebd-4dd0-acbd-e6932245c6ee`，源提交 `38854ab`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-refraction)、[部署别名](https://a61e5a7f.mathphysics-3d.pages.dev/#/topic/junior-refraction)），复用 152 个文件、上传 0 个。

## 已完成阶段七小批次：初中物理连通器中的液面平衡主题键盘回归
- 仅新增 `e2e/junior-communicating-vessels-keyboard.pw.ts` 两项回归：检查 320 CSS px 窄屏图示区 Tab 聚焦、左右键横移、共享控件与液体密度/深度滑块顺序和焦点可见性；用方向键调参核对表压读数及图示名称；覆盖键盘播放/暂停、速度、推导进度、端点步骤和参数重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 265/265 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `f47359d7feb63585dda9164eef31e93db7d4cacd` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ab51d1a1-424d-47af-9e9e-fe386f4cd0eb`，环境 Production、分支 `main`、源提交 `f47359d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)、[部署别名](https://ab51d1a1.mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)），复用 152 个既有文件、本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成批次：初中物理直流电路中的电功率与电能主题键盘回归
- 本批已完成并发布；测试范围、完整验证与 Production 部署记录见本路线图顶部。

## 已完成阶段七小批次：初中物理物体漂浮与悬浮平衡条件主题键盘回归
- 仅新增 `e2e/junior-floating-equilibrium-keyboard.pw.ts` 两项回归：检查 320 CSS px 窄屏图形区 Tab 聚焦、左右键横移、共享控件与密度/体积滑块顺序及焦点可见性；用键盘调参核对浸没比例、排液量、浮力和物重读数，覆盖等密度悬浮、无自由漂浮平衡边界，以及播放/暂停、速度、进度和重置。未改应用实现、物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 263/263 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `60b081634fec418b8a2657c8a995263e67e9f6f8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c2d2eb97-937a-41c2-be36-f09c289de3f7`，环境 Production、分支 `main`、源提交 `60b0816`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)、[部署别名](https://c2d2eb97.mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)），复用 152 个既有文件、本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成批次：初中物理连通器中的液面平衡主题键盘回归
- 本批已完成并发布；验证记录、测试范围与 Production 部署信息见本路线图顶部。主题顺序中的下一项现为 `junior-refraction`（光的折射）。

## 已完成阶段七小批次：初中物理物体浮沉条件主题键盘回归
- 仅新增 `e2e/junior-object-buoyancy-condition-keyboard.pw.ts` 两项回归：检查 320 CSS px 窄屏受力图 Tab 聚焦、左右键横移、共享控件与三个参数滑块的焦点顺序/可见性；用方向键调参并核对浮力、物重、合力及等密度中性状态；覆盖播放/暂停、讲解速度、进度和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 261/261 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `05585aeb8c900774b26b16052cee5eed6b6ff3e8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ddf18fc9-306d-49a2-b2a2-c7cafa9a5ae7`，环境 Production、分支 `main`、源提交 `05585ae`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)、[部署别名](https://ddf18fc9.mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理固体压强主题键盘回归
- 仅新增 `e2e/junior-solid-pressure-keyboard.pw.ts` 两项回归：验证 320 CSS px 窄屏示意区 Tab 聚焦、左右键横移、控件顺序及可见焦点；键盘调整垂直压力和接触面积并检查压强读数联动；覆盖播放/暂停、速度、进度和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 259/259 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `963299ac33246827c6f985bf0ad17151b75247e6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e325c3e5-4059-4ce4-9239-1083340e3bb3`，环境 Production、分支 `main`、源提交 `963299a`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)、[部署别名](https://e325c3e5.mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理动滑轮主题键盘回归
- 仅新增 `e2e/junior-movable-pulley-keyboard.pw.ts` 两项回归：核验 320 CSS px 窄屏下示意区 Tab 聚焦、左右方向键横移、焦点可见和控件顺序；方向键调整负载重力与上升高度后检查拉力/距离/功/效率读数，以及 Enter/Space 播放暂停、速度选择、进度 End 和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 257/257 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `92f288913cd76628cf0e6950564f7a877670aad2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9f14172f-59a5-403f-8cb9-5a6ae5379b64`，环境 Production、分支 `main`、源提交 `92f2889`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)、[部署别名](https://9f14172f.mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)），复用 152 个既有文件，本次上传 0 个文件。既有构建警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理机械效率主题键盘回归
- 仅新增 `e2e/junior-mechanical-efficiency-keyboard.pw.ts` 两项回归：验证 320 CSS px 窄屏示意图可访问性、真实 Tab 顺序和焦点轮廓、四个参数滑块方向键与能量/效率读数联动、进度 End、Enter/Space 播放/暂停和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 255/255 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `94ae032a12c860dec3951a3b53809be2352e3a2d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `72bfd909-b450-41fd-975b-162babf6732b`，环境 Production、分支 `main`、源提交 `94ae032`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)、[部署别名](https://72bfd909.mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)），复用 152 个既有文件，本次上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理牛顿第二定律主题键盘回归
- 仅新增 `e2e/junior-newtons-second-law-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 窄屏示意区键盘横移、实际 Tab 顺序与可见焦点、质量及左右外力滑块方向键联动读数、讲解进度 End、播放/暂停与重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 253/253 通过；本地专项、正式域名和部署别名线上专项各 2/2，两处 HTTP 200。测试提交 `3b402f17dabcf89cb8e2b1857fef062566f22781` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c859a4-800d-4471-a8aa-2435278c8795`，源提交 `3b402f1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)、[部署别名主题页](https://76c859a4.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)），复用 152 个既有文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成批次：高中物理——完全非弹性碰撞的动能损失关系
- 仅扩展既有高中物理碰撞主题，不新增记录。由一维动量守恒的共同速度 `v_f=(m₁u₁+m₂u₂)/(m₁+m₂)` 代入 `Kᵢ=½(m₁u₁²+m₂u₂²)` 与 `K_f=½(m₁+m₂)v_f²`，推出 `ΔK=Kᵢ−K_f=½μ(u₁−u₂)²`，`μ=m₁m₂/(m₁+m₂)>0`。正质量下损失非负；`u₁=u₂` 时为零，且同速动画始终显示无相对运动的分离小车，不暗示实际碰撞。
- 默认 `m₁=2 kg、m₂=3 kg、u₁=+6 m/s、u₂=+1 m/s` 得 `Kᵢ=37.5 J、K_f=22.5 J、ΔK=15 J`。OpenStax §8.5 用于完全非弹性碰撞粘连与动能比较的背景，约化质量恒等式由本课程从共同速度和动能定义代数推导，并不声称来源原文直接给出。仍限定一维、碰后粘连、系统净外冲量可忽略；不模拟形变、热声分配或总能量去向。
- 保持高中物理 `draft`、`lastReviewed=null`，课程模块、教材版本与人工审核待核。严格 TypeScript 检查通过；Vitest 151 个文件/953 项、根路径 Production 构建及完整生产预览 Chromium E2E 200/200 通过；侧栏公式与动能关系卡在 320/390/1280 CSS px 均无内容溢出。代码提交 `17b6fd52221d7ddba3cd9afffab91c1c7cec4616` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ffbdd2be-914d-46a6-b73c-85bceb1c66d9`，源提交一致。正式域名和[部署别名](https://ffbdd2be.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)碰撞专项各 3/3 通过，覆盖 15 J 默认损失、窄屏公式/能量卡和同速零损失/分离状态；自动化不等同真机、读屏或学科审核。


## 已部署热修复：一维理想弹性碰撞公式窄屏裁切
- 发布后实测发现上一版主公式在 320 CSS px 视口被 `.formula` 隐藏裁切；此前只测页面宽度，未测公式内容。主公式缩为两行 `Δp₁+Δp₂=0`、`ΔEₖ=0`，完整个体动量变化式保留在推导和读数；主题数据与审核状态不变。
- 严格 TypeScript、Vitest 151/948、根路径构建、完整生产预览 E2E 199/199 通过；新增 320/390/1280 px 实际 KaTeX 边界回归。代码提交 `43cca49` 已推送；Cloudflare Pages Production 部署 ID `b311e906-8bd9-4706-8406-a9c4288d2684`，源提交 `43cca49`。正式域名和部署别名弹性碰撞/冲量专项各 7/7 通过；桌面模拟视口不替代真机、读屏或学科审核。

## 已完成批次：完全非弹性碰撞读数的可访问性回归
- 只为既有碰撞主题补充公式卡具名 `group`、动量/动能读数 `aria-live="polite"` 更新合同测试，并覆盖同速边界 SVG 可访问说明；不改物理模型或课程内容。主题继续为高中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 201/201 通过。代码提交 `bc13be6c266e26e9f66e50625a1bddfd340299c4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `447eb4cd-6dd8-4aac-ac88-81d2d61f9f8e`，源提交 `bc13be6`。正式域名与[部署别名](https://447eb4cd.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)碰撞专项各 4/4 通过。自动 DOM/Chromium 检查不代表真实屏幕阅读器审核。

## 已完成阶段七小批次：碰撞主题键盘操作与焦点可见性回归
- 限定既有完全非弹性碰撞页：为范围滑块补充 `:focus-visible` 可见轮廓，并以 Playwright 逐项断言动画区之后播放、重置、速度、进度、两物体质量和两物体速度控件的 Tab 顺序；验证质量/速度/进度键盘调节、播放/重置按钮 Enter/Space 激活，以及窄屏动画区左右方向键横向查看。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 204/204 通过。提交 `bb30e5b04e96e5171d2cd85bc3cc63820b23c812` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d708c842-6a84-4f87-8d46-aa70c99f6b65`，源提交 `bb30e5b`。正式域名与[部署别名](https://d708c842.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上专项各 1/1 通过，覆盖八控件 Tab 顺序、可见焦点轮廓、方向键、Enter/Space 与窄屏动画区横移；构建保留既有 Zod 注释和长方体 3D 大分块警告。
- 未改变物理模型、公式、课程内容、分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。自动化不替代真实键盘设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已完成阶段七小批次：一维冲量主题键盘焦点回归
- 仅为既有高中物理 `senior-impulse-momentum-1d` 增加 Playwright 回归：覆盖动画区之后共享播放、重置、速度、进度和四个参数滑块的 Tab 顺序；验证质量、速度、平均合外力、作用时间与进度方向键，以及播放/重置按钮 Enter/Space；窄屏冲量示意图可 Tab 聚焦并用左右键横向查看。未改应用模型、公式、动画代码、课程分类或审核状态；主题保持 `draft`、`lastReviewed=null`。
- 严格 TypeScript 检查与根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 207/207 通过。测试提交 `16f0d10fee9fba90e880b49022b5a671b4d8fd1e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e68e98bb-a4f1-408d-bd90-4685f0b0bec8`，源提交 `16f0d10`。正式域名与[部署别名](https://e68e98bb.mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)线上专项各 3/3 通过；两处 HTTP 200、主题加载成功且无页面运行时错误。自动化不等同真实键盘设备、辅助技术/屏幕阅读器或人工学科审核。

## 已完成阶段七小批次：一维理想弹性碰撞主题键盘焦点回归
- 仅为既有高中物理 `senior-elastic-collision-1d` 新增三项 Playwright 键盘测试：图形区之后播放、重置、速度、进度和四个参数滑块的 Tab 顺序/焦点可见性，滑块方向键与进度 End，播放/重置按钮 Enter/Space，以及 390 CSS px 下示意图的键盘横移。未改动画、物理公式与模型、课程内容/分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 210/210 通过。测试提交 `49899a2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `0e400435-0e43-4592-90b4-b2c4afff346d`，源提交 `49899a2`。正式域名与[部署别名](https://0e400435.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)线上键盘专项各 3/3 通过、HTTP 200。自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已完成阶段七小批次：高中物理机械能守恒主题键盘焦点回归
- 仅为既有 `senior-mechanical-energy-conservation` 增加三项 Playwright 键盘测试：检查具名能量示意图、播放/重置、速度、进度、质量和初始高度控件 Tab 顺序及焦点可见性；验证质量/高度滑块方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 下示意图聚焦和左右键横移。未改动画、公式/模型、课程内容/分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 213/213 通过。测试提交 `c432080` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `125106af-a6e3-4ae7-be33-e5d28ed422ae`，源提交 `c432080`。正式域名与[部署别名](https://125106af.mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)线上键盘专项各 3/3、HTTP 200。自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核；构建保留既有 Zod 注释和大分块警告。

## 已完成阶段七小批次：高中物理牛顿第二定律主题键盘焦点回归
- 仅新增 `e2e/senior-newton-second-law-keyboard.pw.ts` 三项回归：核验具名可聚焦运动图及其后的播放、重置、速度、进度、质量、合力、终点时间控件 Tab 顺序；检查质量、合力、终点时间和进度的键盘调节、播放/重置按钮 Enter/Space，以及 390 CSS px 下示意图聚焦与左右键横移。未改动画实现、物理公式/模型、课程内容/分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 216/216 通过。测试提交 `222cd7243669ab506a5493875656a2e07cd80651` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `5bc4b977-af6b-4d0a-a4e7-51a2abd50794`，源提交 `222cd72`。正式域名与[部署别名](https://5bc4b977.mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)线上专项各 3/3、HTTP 200。构建保留既有 Zod 注释提示与超过 500 kB 的分块警告；自动化不等同真实设备键盘、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已完成阶段七小批次：高中物理匀速圆周运动主题键盘焦点回归
- 仅新增 `e2e/senior-uniform-circular-motion-keyboard.pw.ts` 三项回归：核验具名可聚焦圆周运动图及播放、重置、速度、进度、质量、轨道半径、恒定速率控件的 Tab 顺序/焦点可见性；验证三个参数方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 下图形聚焦和左右键横移。未改动画、向心运动公式或物理模型、课程内容/分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 219/219 通过；圆周运动专项本地、正式域名及部署别名各 3/3，线上两处 HTTP 200。提交 `5806a57795e04e92c2f0230a34324a55b5fd0f24` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7aec2c9e-3224-442e-887d-4a78db492fdc`，源提交 `5806a57`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)、[部署别名](https://7aec2c9e.mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)）。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已完成阶段七小批次：高中物理匀强电场带电粒子主题键盘焦点回归
- 仅新增 `e2e/senior-uniform-electric-field-keyboard.pw.ts` 三项 Playwright 键盘 E2E：检查图形区与共享控件 Tab 顺序/焦点可见性，质量、带符号电荷、电场强度、水平初速度滑块的方向键操作，进度 End、播放/重置 Enter/Space，以及窄屏图形左右键横移。未改动画、公式与物理模型、课程内容/分类或审核状态；主题保持高中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 222/222 通过；电场专项本地、正式域名和部署别名各 3/3。提交 `8107c5f175114b9a16c2ba8ca6df7da24bf7008d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4ae91372-e63d-443a-8bae-a8540d283a7c`，源提交 `8107c5f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)、[部署别名](https://4ae91372.mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)）。两处线上均 HTTP 200、专项各 3/3。保留既有 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已完成阶段七小批次：高中物理平抛主题键盘焦点回归
- 仅新增 `e2e/senior-horizontal-projectile-keyboard.pw.ts` 三项 Playwright 键盘 E2E：核验图形区和共享控件 Tab 顺序/焦点可见性、水平初速度/初始高度滑块方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 窄屏图形区左右键横移。未改动画、平抛公式或物理模型、课程内容/分类或审核状态；主题保持高中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 225/225 通过；平抛专项本地、正式域名、部署别名各 3/3。提交 `8cc8c19af7a86010113f93d1d267df3da550a4d6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4e43623f-6b07-4943-9f1b-84664565a325`，源提交 `8cc8c19`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)、[部署别名](https://4e43623f.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)）。两处线上 HTTP 200；保留既有 Zod 注释提示及超过 500 kB 的分块警告。自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 已完成阶段七小批次：初中物理密度主题键盘焦点回归
- 仅新增 `e2e/junior-density-keyboard.pw.ts` 三项 Playwright 回归：覆盖共享播放/重置/速度/进度及质量、体积滑块的 Tab 顺序和键盘操作，方向键、进度 End、播放/暂停/重置 Enter/Space，以及 320 CSS px 窄屏无页面横向溢出和末端控件可达。密度 SVG 随容器缩放，不为静态图形增加 Tab 停靠点。
- 未新增结构化知识记录；总数仍为 86，其中初中物理 44。未改 `ρ=m/V`、排水法测体积关系、动画/物理模型、课程分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 228/228 通过；专项本地、正式域名及部署别名各 3/3。提交 `930c85c6efc7230744dae9c061a369a4141e1ab2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8309503-3881-4e31-b322-b9972a3325cf`，源提交 `930c85c`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-density)、[部署别名](https://e8309503.mathphysics-3d.pages.dev/#/topic/junior-density)），两处 HTTP 200。此批仅测试/文档改动，部署沿用已上传的 152 个文件、无新文件；既有 Zod 注释提示及超过 500 kB 的分块警告保留。自动化不等同真机、辅助技术/屏幕阅读器或人工学科审核。

## 已完成阶段七小批次：初中物理平面镜反射主题键盘焦点回归
- 仅新增 `e2e/junior-plane-mirror-reflection-keyboard.pw.ts` 三项键盘回归：验证播放/重置/速度/进度和入射角的 Tab 顺序、焦点轮廓、方向键调节及角度同步、进度 End、播放/暂停/重置 Enter/Space；检查 320 CSS px 页面无横向溢出，SVG 不增加 Tab 停靠点。未修改动画、反射公式/模型、课程内容/分类或审核状态；`junior-plane-mirror-reflection` 保持 `draft`、`lastReviewed=null`，与 `junior-plane-mirror-image` 是不同主题。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 231/231 通过；专项本地、正式域名和部署别名各 3/3。提交 `bad3ce44dc6240a15a621782d2d120391158662d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `bedef53f-80c3-40c9-bf3e-2e291cbd653a`，源提交 `bad3ce4`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)、[部署别名](https://bedef53f.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)），两处 HTTP 200；部署沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理欧姆定律主题键盘焦点回归
- 仅新增 `e2e/junior-ohms-law-keyboard.pw.ts` 三项键盘回归：验证播放/重置/速度/进度、电压与电阻控件的 Tab 顺序、键盘调整、电流读数及 SVG 可访问名称联动；覆盖播放/暂停/重置 Enter/Space 和 320 CSS px 下无页面横向溢出、SVG 不增加 Tab 停靠点。未修改欧姆定律 `I=U/R`、动画/物理模型、课程内容/分类或审核字段；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 234/234 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `c6b53a61d4adf624680484dfaeeab4c576c4a470` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6da5fef8-eef1-4c9a-80f4-2f42e078ef22`，源提交 `c6b53a6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-ohms-law)、[部署别名](https://6da5fef8.mathphysics-3d.pages.dev/#/topic/junior-ohms-law)），沿用 152 个既有文件。部署时存在未跟踪的下一批测试和临时线上配置，构建在该测试创建之前完成，应用产物未改。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理串并联电路主题键盘焦点回归
- 仅新增 `e2e/junior-series-parallel-circuit-keyboard.pw.ts` 三项键盘回归：覆盖播放、重置、速度、进度、串并联切换、电压和两个电阻的 Tab 顺序、按键操作与读数同步；Enter/Space 播放暂停与重置；320 CSS px 无页面横向溢出、SVG 不增加 Tab 停靠点。未改公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 237/237 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `2fb0423f7f3c70529aa84182db2fd4f23b84c813` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `058e7b80-ba19-42eb-b0cc-0848b067cfef`，源提交 `2fb0423`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)、[部署别名](https://058e7b80.mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)），沿用 152 个既有文件。既有 Zod 注释及大分块警告保留；自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理阿基米德原理主题键盘焦点回归
- 仅新增 `e2e/junior-archimedes-buoyancy-keyboard.pw.ts` 三项键盘回归：覆盖共享播放/重置/速度/进度、液体密度和完全浸没体积的 Tab 顺序及键盘调节、浮力读数和 SVG 名称联动，播放/暂停/重置 Enter/Space，以及 320 CSS px 无页面横向溢出且 SVG 不增加 Tab 停靠点。未修改浮力公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 240/240 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `5fbaabf495a93aae8d402c6518b9f85fae4bb3ff` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `677143fc-021a-402d-857b-4f116fdca67e`，源提交 `5fbaabf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)、[部署别名](https://677143fc.mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理液体压强主题键盘焦点回归
- 仅新增 `e2e/junior-liquid-pressure-keyboard.pw.ts` 三项键盘回归：验证共享播放/重置/速度/进度、液体密度和目标深度的 Tab 顺序、焦点、键盘调节和压强读数同步，以及播放/暂停/重置 Enter/Space、320 CSS px 窄屏图形与页面布局。未修改液体压强公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 243/243 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `6d57abf609b63ddd5e35e36092f838353ff7d50c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6f52c6fb-4d2a-4496-aad5-39b9d54914dd`，源提交 `6d57abf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)、[部署别名](https://6f52c6fb.mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理杠杆平衡主题键盘焦点回归
- 仅新增 `e2e/junior-lever-balance-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 下具名杠杆图可聚焦、焦点可见并可左右键横移；核对播放、重置、速度、进度与四个力/力臂滑块的实际 Tab 顺序、键盘调节和力矩读数联动；覆盖播放/暂停/重置 Enter/Space 操作及参数恢复。未改公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 245/245 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `eac429e9add98da9bf9f7820caece16787b221b4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `fcf53771-3db4-45c4-9fc8-f66c768caf46`，源提交 `eac429e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-lever-balance)、[部署别名](https://fcf53771.mathphysics-3d.pages.dev/#/topic/junior-lever-balance)），复用 152 个既有文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理机械功主题键盘操作与焦点回归
- 仅新增 `e2e/junior-mechanical-work-keyboard.pw.ts` 两项键盘回归：验证共享播放/重置/速度/进度及同向恒力、目标位移滑块的实际 Tab 顺序、焦点可见性、方向键调节和累计功读数联动；按钮 Enter/Space 播放/暂停/重置；320 CSS px 无页面横向溢出且静态 SVG 不增加 Tab 停靠点。未改 `W=Fs`、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 247/247 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `da2e54d6c324eaaa5fa09374e4544095e1a9b293` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b3a2f566-1bd1-45ba-a013-210b4a39f194`，源提交 `da2e54d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)、[部署别名](https://b3a2f566.mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)），复用 152 个既有文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理机械功率主题键盘操作与焦点回归
- 仅新增 `e2e/junior-mechanical-power-keyboard.pw.ts` 两项回归：覆盖播放/重置/讲解速度/讲解进度、恒力/位移/时间间隔控件的 Tab 顺序、键盘调节与功/区间平均功率读数联动，Enter/Space 播放暂停和重置，以及 320 CSS px 页面布局；静态 SVG 不增加 Tab 停靠点。未改公式、动画/物理模型、课程内容/分类或审核字段，主题仍为初中物理 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 249/249 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `06e4fb953491ca85fe01dc196b7af9e5b7d3431d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f41bd4df-1f4c-4991-a1a2-ed423c0cbe97`，源提交 `06e4fb9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)、[部署别名](https://f41bd4df.mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)），复用 152 个既有文件。既有 Zod 注释提示与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 已完成阶段七小批次：初中物理牛顿第一定律主题键盘焦点回归
- 仅新增 `e2e/junior-newtons-first-law-keyboard.pw.ts` 两项回归：验证 320 CSS px 可聚焦示意图左右键横移，图形、共享控制器和左右水平力/初速度控件 Tab 顺序与键盘调节、合力及状态读数联动、播放暂停和重置。未改模型、课程内容或审核字段，主题仍为 `draft`、`lastReviewed=null`。
- 严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建和完整生产预览 Chromium E2E 251/251 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `b18e28340090dcd40cfede1954cfea57518a4ff4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7613a3e3-d941-471a-9c69-1cf4fed39a7e`，源提交 `b18e283`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)、[部署别名](https://7613a3e3.mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)），复用 152 个既有文件。既有构建警告保留；自动化不等同真机、读屏或人工学科审核。

## 已完成批次：初中物理物体漂浮与悬浮的平衡条件主题键盘回归
- 本批已完成并发布；验证记录、测试范围与 Production 部署信息见本路线图顶部。后续连通器键盘回归也已按序完成；当前下一项为 `junior-electric-power-energy`（直流电路中的电功率与电能）。

## 上一批：高中物理——一维冲量与动量变化（已部署）
- 新增高中物理主题 `senior-impulse-momentum-1d`。限定单个恒质量物体的一维带符号平均合外力与非负作用时间，使用 `J=F_avgΔt=Δp=m(v_f−v_i)`、`p=mv`、`v_f=v_i+J/m`；默认 `m=2 kg、v_i=−3 m/s、F_avg=+10 N、Δt=0.8 s` 得 `J=+8 N·s、p_i=−6 kg·m/s、p_f=+2 kg·m/s、v_f=+1 m/s`。零时长平均合力不定义；零合力不代表静止。主题仍为 `draft`、`lastReviewed=null`，课程映射与学科审核待核。来源：[OpenStax §8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)。
- 本地严格 TypeScript、Vitest 150 个文件/946 项、根路径 Production 构建与完整生产预览 Chromium E2E 198/198 通过；代码提交 `e8ba78a` 已推送公开 `main`；Cloudflare Pages Production 部署 `d8101387-0591-4c3e-955f-ed93eabe58b8`，源提交 `e8ba78a`。正式域名及部署别名线上冲量专项各 3/3 通过：默认读数、负冲量、停下、零时长和零力边界，以及四道练习。自动化不等于真机、触控、读屏、课程映射或学科审核。

## 上一批：高中物理——一维理想弹性碰撞
- 新增高中物理主题 `senior-elastic-collision-1d`。限一维、正质量、碰撞期间系统净外部冲量可忽略且总平动动能守恒，按动量与动能两式计算两物体碰后速度，并展示相对速度反向；默认 `m₁=2 kg、m₂=3 kg、u₁=+5 m/s、u₂=−1 m/s` 得 `v₁′=−2.2 m/s、v₂′=+3.8 m/s`，碰前后动量均 `7 kg·m/s`、动能均 `26.5 J`。动画只对照给定碰前/碰后状态，不判断接触/追及、不模拟碰撞过程；含三道练习。来源：[OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 与 [§8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension)。分类保留高中物理，主题状态为 `draft`、`lastReviewed=null`；课程映射和学科审核待核。
- 本地严格 TypeScript、Vitest 148 个文件/938 项、根路径 Production 构建和完整生产预览 Chromium E2E 195/195 通过；新动画懒加载块 7.47 kB（gzip 2.80 kB）。提交 `fc87979` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `de28cba7-e37a-4252-adcb-6a415232858a`，源提交 `fc87979`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名主题页](https://de28cba7.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。正式域名与部署别名线上专项各 2/2 通过：首页 85 条结构化记录/7 条高中物理、草稿标记、碰后速度 `−2.2/+3.8 m/s`、前后动量 `7 kg·m/s` 与总平动动能 `26.5 J`、相对速度 `+6→−6 m/s`，且无页面错误。既有 Zod 注释及超过 500 kB 的长方体 3D 分块警告保留；自动化不等同真机、触控、读屏、课程映射或学科审核。

## 原下一批候选范围：高中物理——一维冲量与动量变化（本批已完成）
- 已核对 [OpenStax《College Physics 2e》§8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)：冲量等于动量变化；一维平均合外力作用于一段时间时，`J=F_avgΔt=Δp`；力—时间图下的面积表示冲量。
- 小批次限定为单一恒质量物体的一维带符号平均合外力与非负作用时间，联动 `J=F_avgΔt=m(v_f−v_i)`、动量变化及末速度；专属图只画平均合力对应的矩形，不扩展任意时变力曲线、完整碰撞过程或多维矢量。候选 ID：`senior-impulse-momentum-1d`。课程映射与学科审核仍待核；实现前再次对照本路线图与内容覆盖清单。

## 上一批：高中动量——零动量与反向碰撞边界（已部署）
- 既有高中草稿 `senior-momentum-conservation-inelastic-collision` 将第二物体碰前速度范围从 −2–2 扩展至 −10–2 m/s，在一维、碰后粘连且外力冲量可忽略的模型内，展示总动量为零时静止、为负时共同速度反向；新增相向碰撞练习。`v_f=(m₁u₁+m₂u₂)/(m₁+m₂)`。不新增主题；高中分类、`draft`、`lastReviewed=null` 保持不变，课程映射与学科审核待核。物理方法参考 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 和 [§8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)。
- 严格 TypeScript、Vitest 147 文件/932 项、根路径构建、生产预览 Chromium E2E 192/192 通过。代码提交 `3dabbbd64d0ad154929e24d1e2ab781cc063da47` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `dcfa351b-175c-44be-87bc-278047129d20`，源提交 `3dabbbd`。动量[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)与[部署别名](https://dcfa351b.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)线上专项各 2/2，通过零速度、反向和练习；平抛专项回归各 3/3 通过。


## 更早批次：既有高中平抛主题的可视化小改进（已部署）
- 不新增知识记录，也不创建“初中平抛”主题；仅改进 `senior-horizontal-projectile`。分类仍为高中物理，`reviewStatus='draft'`、`lastReviewed=null`，课程模块/教材映射与学科审核仍待核。
- 完善 `vₓ` 读数及分量练习；统一图形比例尺并标注图例，明确从抛出点作位移分解辅助线且不是额外轨迹；`v₀=0` 时不显示向右速度箭头。高中必修2第 2.2.2 节参考材料来自[华东师范大学托管 PDF](https://bksy.ecnu.edu.cn/_upload/article/files/51/eb/3c1adf774e569c6143b4e852b26a/f56bcf1e-17b8-45e8-9d07-420a9c7db99a.pdf)，仅供课程映射待核，不表示已审核。
- 严格 TypeScript、Vitest 147 文件/929 项、根路径 Production 构建及完整生产预览 Chromium E2E 190/190 通过；其中平抛专项 3/3，覆盖 320 px、零水平速度和三道练习提交。代码提交 `29b6e8f33ed9d0eecca8b0aae29e30592a02a8a8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `8aac9102-0ef2-44fa-a86f-d97132de779c`，源提交 `29b6e8f`。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)与[部署别名](https://8aac9102.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)的线上专项各 3/3 通过；浏览器核对高中分类、草稿提示与默认参数下中途读数 `t=1.00 s、x=10.00 m、y=14.70 m、vₓ=10.00 m/s、vᵧ=−9.80 m/s`。构建保留 Zod 注释和大分块警告；自动化不等同真机触控、读屏、课程映射或学科审核。

## 上一批：竖直上抛——最高点返回抛出高度（已部署）
- 新增独立初中物理草稿 `junior-vertical-upward-descent`；当前代码共 85 条结构化记录，其中初中物理 44 条、高中物理 7 条。取竖直向上为正，`a=−g`、`h=h_max−½gτ²`、`v=−gτ`，仅计算从最高点到返回抛出高度的 `0≤τ≤v₀/g`，不模拟地面、碰撞、反弹或空气阻力。默认 `v₀=20 m/s、g=9.8 m/s²`，返回抛出高度的总时间约 `4.08 s`、速度 `−20 m/s`。记录仍为 `draft`、`lastReviewed=null`，年级/教材映射与学科审核待核。
- 参考 [OpenStax College Physics 2e §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension) 和 [§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)。实现 `0284949` 及修正精确端点断言 `5bfb0b0` 已推送公开 `main`。严格 TypeScript、Vitest 147 文件/927 项、根路径构建及修正后 Production 预览 Chromium E2E 187/187 通过；已有 Zod 注释与大分块警告仍在。自动化不代替真实设备、触控、读屏或学科审核。
- 2026-12-04 核对原 Production 为上一批 `57846b7b-fc6f-4270-b14c-f164073b3af8`。Dashboard 直接上传曾遇 `ERR_HTTP2_PROTOCOL_ERROR`，重试后 87/150 文件失败，包括入口和新动画；未提交该残缺上传。已授权的 Wrangler 首次上传 87 个文件（其余 63 个已存在）后网络请求失败，核对无新部署后重试，确认 150 个文件均已上传并部署成功。Cloudflare Pages Production 新部署 ID `ce553227-8884-4802-b9e7-135dd7becb9b`，`main`，标记源提交 `0284949`；发布内容为与验收归档逐文件 SHA-256 一致的根路径构建。
- [正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)及[新部署别名](https://ce553227.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)经浏览器抽查：主题、草稿提示、公式与动画已加载；两处进度滑至终点均显示 `h=0 m、v=−20 m/s、t≈4.08 s`。旧版单页应用标签仅切换 Hash 可能仍是旧代码，重新加载后可获得新版本。线上抽查不等于完整线上 E2E，也不等同真机、触控、读屏、教材映射或学科审核。

## 上一批：初中物理竖直上抛——上升至最高点
- 新增初中物理草稿 `junior-vertical-upward-throw`；阶段五现有 43 个代表性主题、全项目 83 条结构化记录：小学数学 28、初中数学 4、高中数学 2、初中物理 43、高中物理 6，工程演示 0。记录保持 `reviewStatus='draft'`、`lastReviewed=null`；具体年级、教材映射与学科审核待核。
- `src/lib/verticalUpwardThrow.ts` 取竖直向上为正，计算 `a=−g`、`v=v₀−gt`、`h=v₀t−½gt²`，并给出 `t_apex=v₀/g`、`h_max=v₀²/(2g)`；定义域仅为上升阶段 `0≤t≤v₀/g`。默认 `v₀=20 m/s、g=9.8 m/s²`，最高点约 `2.04 s、20.41 m`。独立懒加载 SVG 显示向上速度与始终向下的重力加速度；图形不按比例，进度不是实验计时，不模拟下降、地面或碰撞。
- 来源：[OpenStax College Physics 2e §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension)核对一维恒加速度关系，[§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)核对最高点速度为零而加速度仍向下；教育部课程标准仅作课程范围参照，不表示具体教材映射或学科审核已完成。
- 严格 TypeScript 检查、Vitest 145 个文件/917 项、根路径 Production 构建和 Production 预览 Chromium E2E 184/184 通过。实现提交 `21297a97e197444f74a59a21b3bc402e5c6ab404` 已推送公开 `main`。构建保留既有 Zod 注释提示与超过 500 kB 的 Three.js 分块警告。
- Cloudflare Pages Production 部署 ID `57846b7b-fc6f-4270-b14c-f164073b3af8`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)与[部署别名主题页](https://57846b7b.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)线上 Chromium 检查通过，覆盖首页 83/43 计数、草稿、最高点读数、三道练习、320 px 布局、Hash 深链及无页面错误。桌面自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：初中物理竖直自由落体
- 新增初中物理草稿 `junior-free-fall`；该批完成时阶段五有 42 个代表性主题、全项目 82 条结构化记录：小学数学 28、初中数学 4、高中数学 2、初中物理 42、高中物理 6，工程演示 0。主题、年级教材课程映射与学科审核仍待核，保持 `reviewStatus='draft'`、`lastReviewed=null`。
- `src/lib/freeFall.ts` 实现 `h=½gt²`、`v=gt` 的从静止释放模型，校验有限非负 `timeS`、有限正 `gravityMPerS2` 及有限结果；默认 `g=9.8 m/s²`，主题参数为 `t=0–4 s`、默认 `2 s`。
- `src/animations/FreeFallAnimation.tsx` 通过 `free-fall-2d` 按需加载，展示下落物体、当前距离/速度和向下重力箭头；进度只映射计算用时刻，不是实验计时，图形高度不按真实比例，不模拟地面、碰撞、反弹或空气阻力。
- 课程范围参考[教育部《义务教育课程方案和课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)，物理关系参考[OpenStax《College Physics 2e》§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)；均不替代中国教材映射或教师/学科专家审核。
- 本轮严格 TypeScript、Vitest 143 个文件/909 项、根路径 Production 构建及完整 Production 预览 Chromium E2E 181/181 通过。实现提交 `91a95bd` 已推送公开 `main`。
- 从 `91a95bd` 构建的根路径产物经 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `53da82a3-f0f8-456f-afe1-1e70870bbcf3`；Dashboard 显示 `main`，未记录源提交，构建来源由本地确定。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-free-fall)与[部署别名](https://53da82a3.mathphysics-3d.pages.dev/#/topic/junior-free-fall)的 Chromium 专项各 3/3 通过，覆盖首页计数、草稿标记、公式、读数与方向、参数边界、三道练习、320 px 无页面溢出及深链刷新。自动化检查不等于真机、触控、读屏、课程映射或学科审核。

## 最近完成：小数乘整数的十分位输入模式
- 已在既有百分位模式上增加十分位输入选择：缺位百分位补 0，隐藏滑块并于切回时恢复；动态显示当前输入及补零值，新增 `1.3×4=5.20` 示例与练习。保留 `draft` 与课程/学科待审核状态。
- 实现提交 `12dc396a85a1912ffdac3cf9671f1dfe2625066b` 已推送公开 `main`。严格 TypeScript、Vitest 140 文件/900 项、根路径 Production 构建和 Production 预览 Chromium 178/178 通过，含 320/390/1265 px 的 SVG 说明文本边界与页面宽度检查。既有构建警告仍在。
- 从 `12dc396` 构建的根路径产物经 Cloudflare Dashboard Direct Upload 部署至 Pages Production，部署 ID `30342b6e-777b-432e-b185-007a398a9e43`；Dashboard 显示 `main` 但未记录源提交，构建来源由本地确定。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-integer)与[部署别名](https://30342b6e.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-integer)线上 Chromium 专项各 2/2 通过，覆盖精度切换与参数恢复、补零、最大值、练习、刷新及响应式布局。自动化不等同真机、触控、读屏或学科审核。

## 最近完成：小数加法双十分位模式
- 保留已有三种精度，新增 A、B 都到十分位的模式，分别补 0 并隐藏两个百分位滑块，切回恢复原值；新增示例和第六题 `6.6+5.5=12.10`。主题仍为 `draft`、`lastReviewed=null`。
- 代码提交 `001fbcc137ed009046a38c423e917ceebe85b1a3` 已推送公开 `main`；以该代码构建的根路径产物经 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `dd7b057c-0836-494d-b25d-0f87fe279df9`。Dashboard 显示 `main`，未记录源提交；构建来源由本地确定。[正式加法主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://dd7b057c.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。严格 TypeScript、Vitest 140 文件/896 项、根路径构建和完整 Production 预览 Chromium E2E 178/178 通过。正式域名与别名的加减法专项各 4/4 通过：四种精度、双补零、滑块隐藏与恢复、算例、第六题、刷新、320/390/1265 px 与无页面错误。既有 Zod 注释及大分块警告保留；自动化不等于真机、触控、读屏、课程或学科审核。

## 已完成：小数减法双十分位模式
- 新增双十分位精度，分别补零并隐藏两个百分位滑块，切回恢复原值；保留非负差约束。示例和第六题 `5.1−2.8=2.30`，主题仍为 `draft`、`lastReviewed=null`。
- 代码提交 `d0e5ed0` 已推送公开 `main`；从该代码构建的根路径文件通过 Cloudflare Dashboard Direct Upload 发布至 Pages Production，部署 ID `d65d1a46-1085-4860-b384-ebf540cd7547`。Dashboard 标识 `main`，未记录源提交；代码来源由本地构建确定。正式[主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)和[部署别名](https://d65d1a46.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)线上 Chromium 专项各 2/2 通过：四种精度、双补零、隐藏滑块与值恢复、`5.1−2.8=2.30`、A<B 防护、第六题、Hash 刷新、320/390/1265 px 布局及无页面错误。自动化不代表真机触控、读屏或课程/学科审核。

## 最近完成批次：小数减法 B 十分位混合模式
- 扩展既有草稿 `primary-decimal-subtraction`：保留双百分位与 A 到十分位/B 到百分位模式，新增 A 到百分位/B 到十分位模式；两个输入仍为 `1.00–9.99`，固定保留两位小数，并继续要求被减数 A≥减数 B。
- 新模式把 B 的百分位按 0 计算（`2.8=2.80`），仅在此模式隐藏 B 百分位滑块并于切回后恢复其值；以 `5.13−2.8=2.33` 展示十分位向个位借位，新增示例与练习。总体差值范围仍为 `0.00–8.99`；A 到十分位/B 到百分位混合模式最大为 `8.90`，新 A 到百分位/B 到十分位模式最大可达 `8.99`。一般减法公式未变，不含负差、负数或千分位以上精度。
- 本批仅扩展既有交互，不增加主题数量；`reviewStatus='draft'`、`lastReviewed=null`，年级/教材映射与教师/学科审核仍待核。
- 代码提交 `3177ee7ce8ccc0e960af641e2011f93719ef09ef` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `95ddf4f0-c7d8-4c62-ab62-9d7c9be70cce`，源提交 `3177ee7`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)、[部署别名](https://95ddf4f0.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)）。严格类型检查、Vitest 140 文件/893 项、根路径 Production 构建、完整 Production 预览 Chromium E2E 178/178 通过；正式域名与部署别名线上专项各 2/2 通过，覆盖两级借位、B 补零与滑块切换恢复、A≥B 保护、练习和响应式布局。构建保留既有依赖注释与大分块警告；桌面自动化不等同真机、触控、读屏或学科审核。

## 已完成批次：小数加法的 B 十分位混合模式
- 扩展既有草稿 `primary-decimal-addition`：保留双百分位与 A 到十分位/B 到百分位两种模式，新增 A 到百分位、B 到十分位的模式；输入范围仍为两个加数各 `1.00–9.99`，结果保留两位小数。
- 新模式令 B 的百分位缺位为 0（例如 `5.5=5.50`），按现有整数百分之一竖式算法求和；B 百分位滑块仅在新模式隐藏，切回时恢复其原值。拟新增示例与练习 `6.68+5.5=12.18`，覆盖十分位向个位进位。模式切换不改变一般加法公式；负数和千分位以上仍不在本动画范围。
- 本批仅改变既有主题交互，不新增知识点；状态维持 `draft`、`lastReviewed=null`，课程年级、教材版本与学科审核仍待核。
- 代码提交 `d5046b1b4884770e7d3cce29e8949c079d0ff313` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `aa28e0a1-2110-44d7-a8b8-d5cb4b026eee`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)、[部署别名](https://aa28e0a1.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)）。严格类型检查、Vitest 140 文件/890 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177 通过；正式域名与部署别名线上专项各 2/2，通过三种模式、补零、隐藏滑块与值恢复、进位、练习、Hash 刷新和 320/390/1265 px 布局检查。既有大分块警告仍在；桌面自动化不等同真机、触控、读屏或学科审核。

## 最近完成批次：小数乘小数的双十分位模式
- 在双百分位、A 十分位/B 百分位及 A 百分位/B 十分位三种模式上，新增第四种“双十分位”模式。输入十分位整数 `T_A,T_B=0–10` 分别归一化为百分位 `A=10T_A`、`B=10T_B`；显示 `0.6=0.60`、`0.3=0.30`，并在该模式隐藏两个百分位滑块，切换回其他模式时保留隐藏值。
- 新增第七道示例和第六道练习 `0.6×0.3=1800/10000=0.1800`；乘积继续固定显示四位小数。两条补零说明分行显示并加入 SVG 文本边界断言。因数 `0–1` 与 100×100 面积格仍只是图示范围；一般公式保持 `x=A/100`、`y=B/100`、`P=AB/10000`。主题数量不变，仍为草稿、`lastReviewed=null`。
- 验收通过：严格类型检查、完整 Vitest 889 项、根路径 Production 构建、开发与 Production 预览 Chromium E2E 各 177/177；本地目标用例 3/3。正式域名与本次部署别名线上目标测试各 3/3，覆盖四种精度模式、隐藏控件值恢复、补零、零/满格、六道练习、320/390/1265 px 视口与 Hash 刷新。自动化不等同真机、触控、读屏、课程映射或学科审核。
- 代码提交 `4c2dd346666f38d5b8fbabbb041e060c5aa5564c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f9965cec-897f-4381-988c-589a3c7586aa`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://f9965cec.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。


## 上一批：小数乘小数的 B 十分位混合模式
- 扩展既有草稿 `primary-decimal-times-decimal`，主题数量不变。保留 A、B 均为百分位，新增 A 到十分位、B 到百分位的单一模式；将 A 的十分位整数 `T=0–10` 归一化为 `A=10T` 个百分之一，B 仍为 `0–100` 个百分之一。混合模式显示 `0.6=0.60`，隐藏不适用的 A 百分位滑块；切回时恢复其原值。
- `0.6×0.36=2160/10000=0.2160`；新增第五道示例和第四道练习；结果保留四位和末尾零，仍使用 100×100 概念面积格。因数 `0–1` 是动画选择范围，不限制一般小数乘法；不含负数、更高精度或 B 的十分位模式。记录仍为 `draft`、`lastReviewed=null`，年级、教材与学科审核待核。
- 严格类型检查通过；Vitest 140 个文件/884 项；开发服务器及根路径生产预览 Chromium E2E 各 176/176；`VITE_BASE_PATH=/ npm run build` 通过，保留既有依赖注释和大分块警告。正式域名和别名各 2/2 项线上 Chromium 专项通过，覆盖首页计数 81/28、草稿、公式、两种模式、补零与切回恢复、零/满格边界、四道练习、320/390/1265 px 布局和 Hash 深链刷新。桌面自动化及模拟视口不等于真机、触控、读屏、课程映射或学科审核。
- 代码提交 `a6d7596d29cdb631742496001dec16705f50c259` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e9ea638a-4e5f-441a-91bd-4b919a1f6640`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[部署别名](https://e9ea638a.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。


状态说明：`完成` 表示该阶段所列工程任务已实现并通过相应的自动化验证；不代表学科内容已审核或项目已线上发布。

| 阶段 | 范围 | 状态 |
|---|---|---|
| 1 | 工程基础、主题与路由、数据 Schema、公式渲染与搜索、动画注册与统一控制器、少量代表性动画 | **完成** |
| 2 | 小学数学一至六年级参考目录、核心公式、专属动画和基础练习 | **进行中：28 个知识点已有实现，系统覆盖待续** |
| 3 | 初中数学分类与核心动画 | **进行中：参考目录已建立，首批 4 个知识点和专属演示已实现** |
| 4 | 高中数学模块 | **进行中：有限主题路线已建立，首批 2 个知识点与专属交互已实现** |
| 5 | 初中物理模块 | **进行中：44 个边界清晰的代表性知识点与专属动画已实现，其他模块待续** |
| 6 | 高中物理模块 | **进行中：27 个代表主题与专属动画已实现，课程映射、人工审核及后续内容待续** |
| 7 | 全面质量与体验完善、完整内容审核、移动端与性能优化 | **进行中：第一批加载优化、学习状态和键盘可达性已实现；完整审核与真实移动端验收待续** |
| 8 | 发布材料整理、远程仓库与部署 | **进行中：代码已推送公开 GitHub 仓库 `main`，Cloudflare Pages 正式站点已部署；许可证与 GitHub Pages 设置仍待确认** |

## 阶段一交付内容

- React + TypeScript + Vite 工程，TypeScript 严格模式；使用 Hash 路由兼容 GitHub Pages 静态托管和详情链接刷新。
- 亮色/暗色主题和版本化本地主题偏好。
- 首页、知识点搜索、数学/物理筛选、详情页与目录导航。
- Zod 知识点 Schema、KaTeX 公式渲染、动画按需加载注册表和统一播放/参数控制器。
- 初始包含长方体体积 3D、一次函数图像、匀速直线运动三条工程演示；一次函数图像已整理为初中数学课程内容并保留原组件。
- 未完成线上 GitHub Pages 发布核验。

## 阶段二：小学数学首批交付

- 建立一至六年级参考目录骨架，并将年级放入课程标准对应学段导航。
- 当前已有 41 条结构化小学数学记录，覆盖数的组成、分数、面积与体积、小数、比与比例、百分数、统计图、长度换算及匀速运动等主题。全部为草稿并配有专属交互与练习，逐条清单见[内容覆盖](CONTENT-COVERAGE.md)。
- 每条记录包含变量、适用条件、推导、计算示例、至少一道可提交练习、知识关联和教育部义务教育数学课程标准来源。
- 41 条小学数学记录均有专属按需加载动画；20 以内数的组成仅展示整体整数拆为完整的十和剩下的个位，并可由十和个位合成；比主题以同单位计数展示比的顺序、约分与比值；同分母分数减法动画按 n 等分表示从起始份数中取走相同大小的份数并保留原分母；等值分数动画演示同一整体的每一份再等分 k 份、选中份数同步扩大，说明 `a/n=(ka)/(kn)`；异分母分数加法先以最小公分母通分，再相加同样大小的份数并保留该分母、不约分；小数加减法以竖式呈现位值对齐、进位与退位，小数加法支持双百分位、两种单边十分位及双十分位四种模式并演示补零；比例方程动画分步展示交叉乘积；比例尺联动图上距离、`1:n` 分母和实地平面直线距离。两部分按比例分配仍独立限定于两项 `p:q`；三部分专题另以“总份数→每份→分别求三份→回算核对”讲解，默认 `120` 按 `2:3:5` 分成 `24、36、60`。长度单位换算独立展示 mm、cm、m、km 之间的等值关系；小数除法动画按百分之一份数逐步演示整数除法、余数补零与近似舍入。所有交互范围均为演示示例，不能当作公式一般范围。
- 小数乘整数批次已扩展因数的整数部分：把 `x=0.00–9.99` 写成整数个百分之一，逐组展示 `n=0–9` 的重复乘法，再将每 100 个百分之一重组为整体；默认 `0.24×3=0.72`，新增 `1.38×4=5.52`，最大端点为 `9.99×9=89.91`。两位数整单位采用最多 8 个单块加精确总数/余量摘要，避免画布溢出；含零乘数和三道练习。演示端点不限制公式；课程年级映射待核，记录保留草稿。
- 较早批次“小数乘小数”初版以两个十分位因数和 10×10 单位正方形说明 `P=ab/100`；默认 `0.4×0.6=0.24`。该段为初版历史记录；现行范围已扩展为百分位因数，见下方批次记录。记录继续保持草稿，年级与教材映射待核。
- 上一批小数乘小数已推送公开 `main` 提交 `a26575bbc019b8f5c489cc93551698774bb768c9`，并部署 Cloudflare Pages Production（ID `17a08f95-1c7e-4a1b-a0f7-b3e25059cac6`；[正式站](https://mathphysics-3d.pages.dev)；[部署别名](https://17a08f95.mathphysics-3d.pages.dev)）。全套生产预览 Chromium E2E 167/167 通过；新主题在线上正式域名与别名各 2/2 通过，覆盖首页统计、草稿、面积格/参数联动、练习、320 px 窄屏与 Hash 深链刷新。主题仍待教材映射和学科审核，自动化只证明软件行为。
- 数轴模型仅展示 0–2 范围内的一位小数，以十分位刻度（每格 `0.1=1/10`）定位；圆面积动画说明有限分割边界仍有波纹，扇形数趋于无穷时底边趋近 `πr`、顶点间高度趋近 `r`。圆周长条目明确区分理想圆精确关系、`π` 的近似值与模拟/实测读数误差。百分数意义用 100 格解释 `p%=p/100`；“求一个数量的百分之几”以每 10% 一档演示 0–100% 部分量；历史百分率条目演示 `p%=A/N×100%`，在同单位非负数量且 `N>0` 时允许 `A>N`、结果超过 100%，交互刻度范围为 0–400%；历史百分比增减条目按原量 O 计算 `|N−O|/O×100%`，范围为 `O=20–100、N=0–200`；历史批次基准量条目按 `N=100A/p` 求解；历史批次新增连续两次百分比变化条目按两次乘法变化求解，动画范围为 `O=20–100、r1=-90–100、r2=-100–100`。所有小学条目均为 `draft`；其他待补主题留待后续逐项推进。
- 历史批次条形图仅使用分类整数计数，以从 0 起的统一纵轴和等宽分开的条形比较数量；零计数类别保留标签和位置。动画范围为四类水果各 0–20 个，不代表真实调查，不推断固定年级或教材映射。
- 历史批次折线图只记录一个量在周一至周五的变化；横轴等间隔、纵轴从 0°C 起并每格 5°C，五个 0–30°C 整数读数均为虚构示例。点按时间顺序连接；连线不表示中间时点实测、连续线性变化或未来预测，具体课程年级映射待核。
- 所有小学记录仍为 `draft`；年级仅作常见教材编排参考，不代表课标规定的固定年级。教材版本映射与教师/学科专家审核待完成。
- 阶段二仍有未完成主题。小数加法限两个 1.00–9.99 的加数，当前支持双百分位、两种单边十分位及双十分位四种模式；结果为 2.00–19.98，较短精度缺位补 0。小数减法支持双百分位、两种单边十分位及双十分位四种模式；相应百分位缺位按 0 计算并隐藏不适用滑块，切回后保留原值。输入为 1.00–9.99 且 A≥B，总体结果为 0.00–8.99；两种混合模式的最大差分别为 8.90（9.9−1.00）和 8.99（9.99−1.0）。例题 `5.1−2.87=2.23` 展示连续借位，新增 `5.13−2.8=2.33` 展示从个位向十分位借位。两种运算均不含负数或千分位及更高精度。小数乘整数支持两位小数因数 0.00–9.99 与非负整数乘数 0–9，最大积 89.91；小数乘小数支持双百分位、单边任一因数到十分位、或两个因数都到十分位四种组合；以 100×100 概念面积格表示万分位积，结果固定显示四位小数。以上交互范围均不限制公式一般定义。比例方程、地图比例尺和两部分正整数比的精确分配已逐项实现；该两部分主题只处理 `p:q`，原边界仍不含三部分。现已作为独立小专题实现三部分正整数比 `p:q:r`，且只接受能被 `p+q+r` 整除的非负整数总量，不涵盖余数再分配、舍入或小数份额。后续小批次仍须逐项核对，不把路线选择误写成固定年级或教材顺序。更广的小数运算、比例应用和比例方程范围仍待开发。连续两次百分比变化已作为历史主题实现，但连续更多次变化仍不在范围内。长方体与正方体体积作为历史批次小学数学草稿保留；教材版本、年级和单元顺序仍待核验。


### 小学数学上一批：小数乘整数扩展

- 仅扩展既有草稿 `primary-decimal-times-integer` 的小数因数整数部分：`m,a,b=0–9`，`H=100m+10a+b`，`x=H/100`；非负整数乘数 `n=0–9`，结果保持两位小数，最大端点 `9.99×9=89.91`。不扩展混合精度、负数、非整数乘数或小数乘小数；草稿状态和年级映射待核保持不变。
- 默认例 `0.24×3=0.72` 保持原样；新增 `1.38×4=5.52` 与 `2.38×4=9.52` 的位值重组示例。最多绘出 8 个 `1.00` 方块，超过的整单位数以精确摘要呈现，余下百分之一格仍单独显示。
- 本地验收通过：严格 TypeScript 检查；Vitest 138 个文件/860 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 全量 Chromium E2E 173/173。入口 JS 769.45 kB（gzip 229.62 kB），动画懒加载块 6.29 kB（gzip 2.26 kB）；构建仍有 Zod 依赖源码注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）的既有警告。
- 提交 `2683b269872d1f03a9d207c2668446078a77a68e` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `3fa40894-8b48-40e4-94b0-93249feaa625`，源提交 `2683b26`（[部署别名主题页](https://3fa40894.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-integer)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-integer)）。正式域名与部署别名线上 Chromium 专项验收通过，覆盖草稿与公式、默认例、最大端点 `9.99×9=89.91` 和 81 个额外整单位摘要、窄屏无横向溢出、Hash 深链刷新与无页面错误；自动化不等同真机、触控、读屏或学科审核。

### 小学数学上一批：小数乘小数的百分位因数扩展

- 仅扩展既有草稿 `primary-decimal-times-decimal`：整数百分位份数 `A,B=0–100`，`x=A/100`、`y=B/100`，所以 `P=AB/10,000`。因数限 `0.00–1.00`、步长 `0.01` 是单位正方形面积图的演示范围，不是一般乘法定义域限制；乘积固定显示四位小数。
- 默认 `0.24×0.36=864/10,000=0.0864`；包括 `0.05×0.20=0.0100`、`0.75×0.80=0.6000` 与 `1.00×1.00=1.0000`。动画用 100×100 概念面积格和十分位主线表示万分之一面积，不创建 10,000 个独立格子节点；含零因数边界和三道练习。
- 本地验收通过：严格 TypeScript 检查；Vitest 138 个文件/862 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 完整 Chromium E2E 173/173。入口 JS 769.69 kB（gzip 229.67 kB），小数乘小数懒加载块 5.35 kB（gzip 1.94 kB）；构建仍有 Zod 依赖源码注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）的既有警告。
- 代码提交 `f7d5670ade60f1031d30e9142b424b3c8e99535f` 已推送公开 `main` 并部署 Cloudflare Pages Production（ID `e9b16ffd-efbf-497e-9bba-6459377ee6b6`，源提交 `f7d5670`；[部署别名主题页](https://e9b16ffd.mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-times-decimal)）。正式域名和部署别名均通过线上 Chromium 验收：首页 80/27 统计、深链、草稿与公式、默认及零/满格边界、三道练习、320/390/1265 px 无横向溢出、Hash 刷新恢复默认值，页面异常数为 0。
- 记录继续为 `draft`、`lastReviewed=null`；中国课程中的年级、教材版本和单元顺序映射以及教师/学科专家审核待核。自动化验证只说明软件与算例行为，不替代课程或学科审查。

## 阶段三：初中数学首批交付
- 建立七至九年级目录参考，统一标注为义务教育课程标准第四学段；逐年内容仅为常见教材编排参考，不声称全国教材有统一年级或册次顺序。
- 当前 18 条初中数学结构化记录，覆盖一次函数、一元一次方程与不等式、二元一次方程组的有限范围消元法、反比例函数、勾股定理、二次函数、有理数与数轴运算、实数分类，以及多个整式运算和因式分解专题；具体范围、来源与交互见各批次记录和内容覆盖表。
- 记录包含公式、变量、适用条件、推导、数值示例、可提交练习、课程标准来源和 `draft` 审核状态。
- 有理数运算、实数及整式仍仅覆盖上述有限专题；更广泛的整式运算与因式分解、方程组的其他解法及无解/多解分类、不等式的更多情形、反比例函数、全等与相似、四边形、圆、锐角三角函数、统计与概率等仍待逐项补充。
- 初中数学仍按知识点逐项推进；高中数学进入阶段四，初中物理首批由阶段五另行建设。

## 阶段四：高中数学首批交付

- 建立有限范围的高中数学主题路线，不绑定全国统一年级、册次或教学顺序；后续方向只作规划提示，不计入已覆盖知识点。
- 首批新增 2 条结构化记录：**单位圆上的三角函数**与**等差数列通项和前 n 项和**。两条记录均有专属 SVG 交互、参数驱动读数、推导、数值示例、可提交练习及教育部普通高中课程标准印发通知来源。
- 三角函数演示联动单位圆坐标投影与正弦曲线；等差数列演示由首项、公差、项数生成数列并展示对称项配对求和。
- 阶段四首批两条及后续实现的指数增长/衰减、平面向量、复数主题仍为 `draft`；教材版本、模块映射与教师/学科专家审核尚未完成。圆锥曲线、立体几何、概率统计、导数与积分基础仍是后续方向。
- 阶段四首批交付当时未扩展物理课程、未批量生成所有高中公式或动画，也未远程发布；其后续主题按路线图另行分批交付。
- 官方来源：[教育部关于印发普通高中课程方案和学科课程标准（2017年版2020年修订）的通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。该通知确认课程标准版本；具体知识点与教材模块的对应仍需单独核验。

## 阶段五：初中物理首批交付

- 阶段五首批实现 3 个代表性知识点：密度与排水法测体积、平面镜反射定律、欧姆定律与简单电路；后续按小批次扩展至当前代码中的 44 个代表性知识点。首批主题分别配备天平/量筒、光路/法线、电路/电流读数专属 SVG 动画，按需加载。
- 新增 3 条初中物理结构化记录、参数控制、推导、示例、练习及来源。课程标准仅作义务教育范围参照；年级与教材册次仍待逐项核对，不能据此声称完成课程映射。
- 重点边界：密度模型区分 g/cm³ 与 kg/m³，体积用排水前后量筒读数差且要求物体可完整浸没；反射角从法线量起；欧姆模型明确电阻条件不变、理想单回路假设，并显示外电路常规电流从正极到负极。
- 自动测试覆盖数值函数、Schema/覆盖、动画读数和详情/练习流程。所有记录仍为 `draft`；自动检查不等于教师或学科专家审核。
- 概念关系参考 OpenStax《College Physics 2e》的[密度](https://openstax.org/books/college-physics-2e/pages/11-2-density)、[反射定律](https://openstax.org/books/college-physics-2e/pages/25-2-the-law-of-reflection)与[欧姆定律和简单电路](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)；课程范围参考[教育部《义务教育课程方案和课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)。
- 线膨胀主题新增专属计算模型与 SVG 动画，使用小温差近似 `ΔL=αL₀ΔT`，材料系数标为代表值；明确限定自由、均匀、近似各向同性固体，不模拟受约束热应力或体积膨胀。主题保持 `draft`、`lastReviewed=null`，年级/教材映射和学科审核待核；方法来源为 OpenStax《University Physics Volume 2》§1.3，并用 HyperPhysics 表交叉检查数值差异。
- 线膨胀批次已通过严格 TypeScript 检查、Vitest 96 个文件/592 项、Chromium 开发服务器与根路径生产预览各 122 项；正式域名与部署别名各 3 项线上 E2E 通过。2026-11-29，提交 `2b8fa672d1da59f9e29c234de0ec4fc4a8da2206` 已推送公开 `main`，并部署 Cloudflare Pages Production（ID `2667b8f4-5369-4df4-bca0-f02f65cd6e3a`；[部署别名](https://2667b8f4.mathphysics-3d.pages.dev)；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-linear-thermal-expansion)）。记录继续为 `draft`，教材映射与学科审核未完成。

## 阶段六：高中物理代表主题分批交付

- 首批实现 8 个结构化主题：**平抛运动（水平抛出）**、**牛顿第二定律（一维恒力）**、**机械能守恒（重力势能与动能转化）**、**动量守恒（一维完全非弹性碰撞）**、**一维冲量与动量变化**、**一维理想弹性碰撞**、**匀速圆周运动与向心加速度**、**匀强电场中的带电粒子运动**；此后按小批次持续扩展，不声称覆盖完整高中物理目录。
- 八项均有独立懒加载 SVG 动画、带参数边界检查的数值模型、公式变量与 SI 单位、适用条件、推导、数值示例、可提交练习、来源及自动测试。所有记录继续为 `draft`，`lastReviewed` 为空。
- 平抛限定 `0≤t≤T` 且忽略空气阻力，向上为正、竖直速度为负；牛顿模型为惯性系中的恒质量/恒合力一维运动、初速度为零，带符号合力决定方向；机械能演示从静止释放、以地面为势能零点，忽略空气阻力/摩擦/转动能且不模拟碰撞。
- 动量主题限定一维、碰后粘连；+x 向右，速度保留正负号，碰撞期系统净外冲量需可忽略。显示总动量、个体动量变化、系统动量变化及动能；明确每个物体净冲量等于其动量变化，只有该物体其他外力冲量也可忽略时才近似视为碰撞相互作用冲量；完全非弹性碰撞中动量守恒而动能通常不守恒。
- 新增弹性碰撞主题限理想一维前后状态；同时要求动量与总平动动能守恒，推出 `v₁′−v₂′=−(u₁−u₂)`。对相同初速度显式保持速度不变；不以图形位置判定接触，不模拟碰撞时长、形变、旋转、摩擦或声热损失。
- 新增圆周运动主题限定半径固定、速率恒定；动画以逆时针为正、速度沿切线、向心加速度指向圆心。`F_c=ma_c` 指合径向力而非额外的一种力；`v=0` 时显示静止边界且周期未定义。
- 新增匀强电场主题限定粒子由中线沿 +x 水平进入，电场沿 +y；输入单位为 mg/nC/N·C⁻¹ 并换算至 SI，方向由带符号 q 决定。场区固定长 0.40 m、板间距 0.080 m，只计算至首次碰板或右端出场；角点同时到达按碰板处理，不模拟反弹和场外运动；忽略重力、磁场、阻力及板端边缘效应。
- 课程模块和教材版本映射尚未逐条核验。基础关系参考 OpenStax《College Physics 2e》：[平抛运动 §3.4](https://openstax.org/books/college-physics-2e/pages/3-4-projectile-motion)、[牛顿第二定律 §4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system)、[恒加速度 §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension)、[重力势能 §7.3](https://openstax.org/books/college-physics-2e/pages/7-3-gravitational-potential-energy)、[能量守恒 §7.6](https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy)、[动量守恒 §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum)、[一维弹性碰撞 §8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension)、[一维非弹性碰撞 §8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)、[向心加速度 §6.2](https://openstax.org/books/college-physics-2e/pages/6-2-centripetal-acceleration)、[向心力 §6.3](https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force)、[电场概念 §18.4](https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited)、[导体与静电平衡中的电场 §18.7](https://openstax.org/books/college-physics-2e/pages/18-7-conductors-and-electric-fields-in-static-equilibrium)和[匀强电场中的电势 §19.2](https://openstax.org/books/college-physics-2e/pages/19-2-electric-potential-in-a-uniform-electric-field)。华南师范大学课程教材研究所的 2025 年修订版信息页仅作版本提示，并非课程标准原文；教育部 2020 年通知对应 2017 版 2020 年修订，不能当作 2025 版的官方印发文件。
- 阶段六交付时未进入阶段七/八，未批量补齐所有高中物理主题，未初始化 Git、提交、推送或远程发布。

### 本批：均匀弦上的横向正弦行波（2026-12-20）

- 新增 `senior-transverse-string-traveling-wave`；本批后高中物理共 **46** 项，全站结构化主题 **175** 项。限定均匀绷紧理想弦上的小振幅、小斜率正弦横波：`y=A sin(kx−sωt)`、`v_ph=sω/k`、`vᵧ|ₓ=−sAωcosθ`、`aᵧ=−ω²y`、`∂y/∂x=kAcosθ`、`|v_ph|=λf=√(T/μ)`；明确区分波形相速与弦质点横向速度。
- 懒加载 SVG 显示三波长弦形及固定空间点 `x=λ` 处质点的横向运动；参数范围 `A=0–0.010 m、λ=0.80–1.20 m、f=1–4 Hz、μ=0.001–0.020 kg/m`，默认 `A=0.010 m、λ=1.00 m、f=2.00 Hz、μ=0.005 kg/m`，得波速 `2.00 m/s`、张力 `0.020 N`。`x=λ` 不是固定端；进度映射 `t=p/f` 的一个周期而非真实时间尺度；参数范围内最大斜率约 `0.0786`。排除阻尼、驱动、反射、色散、波包和纵向运动。
- 来源为 [OpenStax University Physics Volume 1 §16.2](https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves) 与 [§16.3](https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string)。主题保持 `draft`、`lastReviewed=null`；教材映射与人工学科审核待完成。
- 本地验收：严格 TypeScript、索引 **175/175**、完整 Vitest **337 文件/2004 项**、行波专项 Chromium **3/3**、根路径 Production 预览全站 Chromium **789/789**、`VITE_BASE_PATH=/ npm run build` 均通过。根路径产物 **254** 个文件；行波动画块 **7,406 B**（gzip **3,135 B**）。构建仍有既有 Zod 注释提示与 **891.51 kB** 3D 分块警告。
- 发布验收：源码提交 `78ea6c21f970d40b62d6b47122a556894b7ab83e` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `c3e7fa40-9c6d-4cef-94ae-603ff807e771`；正式域名 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名 [c3e7fa40.mathphysics-3d.pages.dev](https://c3e7fa40.mathphysics-3d.pages.dev)。本地上传 **184** 文件、复用 **70** 文件，总计 254；两域名的行波专项 Chromium 各 **3/3**，首页、入口 JS、CSS、动画 JS 共 **8/8** 次 GET 均 HTTP 200 且与 `dist` 逐字节一致。

| 资源 | SHA-256（本地 `dist` 与两域名一致） |
| --- | --- |
| `index.html` | `5a4206d33667352942cb1885e22108054cf19cd83f5dfb476a00c6532dedce33` |
| `assets/index-CqofMPDL.js` | `1002e71e352abb6cea031ecfc95d2d4c2ecd6f848a2e336d509ad8ca37b6b570` |
| `assets/index-BAYlv0XA.css` | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TransverseStringTravelingWaveAnimation-C2b9ypf_.js` | `c3827680bb94f497d0b93acab03a6d43dcf2586eae021e609e8022da46278da6` |

## 阶段七：质量与体验完善（进行中）

- 第一批聚焦高优先级体验缺口：知识详情路由改为按需加载；KaTeX JavaScript 延迟加载；首页列表公式预览在接近可视区后才挂载公式渲染；保留不支持 `IntersectionObserver` 时的直接显示回退。
- 新增版本化浏览器本地学习状态（收藏、已学完），详情页提供可访问的切换按钮；首页支持收藏/已学完筛选、汇总进度条，并为搜索结果数量提供礼貌播报。没有新增账号或服务器依赖。
- 多个宽幅阶段四至六 SVG 图形区为具名、可键盘聚焦的横向查看区域；聚焦后可用左右方向键滚动，并在可访问名称中提示操作。修正应用阶段状态文案与高中物理主题数量描述。
- 此前对照线上与本地时，线上首页显示 20 条，线上 JS/CSS 与当时本地 `dist` 哈希一致；Hash 详情路由和卡片可用，但普通 `/topic/<id>` 路径回到首页。随后增加普通详情路径归一化，并按阶段二逐步新增数轴定位、圆面积、圆周长、小数位值，以及范围明确的小数加法和小数减法草稿。
- Playwright 用例覆盖 Chromium 的 320、360、375、390、430、768、1024 CSS px 视口、详情页、键盘交互以及数轴、圆面积、圆周长、小数位值、小数加法和小数减法内容；小数加法检查数位对齐、连续进位、参数端点和保留末尾零；当前小数减法批次检查百分位/十分位两级借位、参数边界、负差提示、练习、公式窄屏完整度及深链刷新。桌面浏览器视口模拟不等同真实手机或触控验收。
- 自动化复现并修复两项键盘问题：Skip link 原先会让 HashRouter 把 `#main-content` 解析成 404 路由，现改为原地聚焦主要内容；宽图原先虽可聚焦但方向键不滚动，现可左右滚动。
- 历史批次“求一个数量的百分之几”验证（2026-11-28）：严格类型检查通过；Vitest 30 个文件、176 项通过；Playwright Chromium 开发服务器 21 项、根路径生产预览 21 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 为 489.89 kB（gzip 151.33 kB），该批新增动画块为 4.26 kB（gzip 1.87 kB）。构建仍有 Zod 依赖源码注释提示，以及长方体 3D 分块 891.07 kB（gzip 239.29 kB）的体积警告。以上自动检查不代表课程或学科审核。
- 历史性能快照（非当前统计）：上一轮入口 454.99 KB（gzip 141.59 KB），相比阶段七修改前的入口构建基线 726.93 KB（gzip 222.82 KB），少 271.94 KB（37.41%），gzip 少 81.23 KB（36.46%）；这组比较不是当前入口大小。该历史尝试还记录了长方体 3D 分块警告、Zod 依赖源码注释提示，以及未保留的 3D vendor 拆分结果。
- 尚未完成全量课程/公式人工审核、屏幕阅读器专项测试、真实移动设备触控与视觉验收、低性能设备和 GPU 帧率验证；阶段七整体尚未完成。
- 阶段八已有 Git `origin` 配置和 Cloudflare Pages 线上站点；圆周长、小数位值、二次函数和小数加法代码已推送至公开仓库 `main`（对应提交 `d23da11`、`4ec3f57`、`8e6625d`、`bd57d48`）。历史线上抽查（非当前统计）曾确认首页 26 条、9 条小学数学和小数加法入口；详情公式显示五个分数，默认 0.68+0.57=1.25，进度末端显示两次进位，调整加数 A 的十分位至 9 后更新为 0.98+0.57=1.55，输入练习答案 0.80 获得正确反馈。这是浏览器抽查，不等于真机、读屏或学科审核。

## 阶段八：发布材料与部署（进行中）

- 弹性碰撞批次时 README 已记录 85 条草稿（小学数学 28、初中数学 4、高中数学 2、初中物理 44、高中物理 7），工程演示 0 条，并明确未宣称完成学科审核；弹性碰撞提交 `fc87979` 已推送公开 `main` 并部署 Cloudflare Pages Production（ID `de28cba7-e37a-4252-adcb-6a415232858a`，源提交 `fc87979`）。许可证与 GitHub Pages 设置仍待确认。
- 新增中英双语贡献指南、双语问题反馈与 PR 模板；CI 工作流准备运行类型检查、Vitest、Chromium Playwright 与生产构建。
- 新增仅由 `workflow_dispatch` 手动触发的 Pages workflow，生产构建按实际仓库名设置 `VITE_BASE_PATH`；启用前还需在仓库 Settings 中选择 GitHub Actions 作为 Pages 发布源。
- 应用使用 Hash 路由，深层链接为 `/#/topic/<id>`；刷新只请求项目根路径下的 `index.html`，不依赖服务器重写。默认 GitHub Pages 生产基路径仍为 `/MathPhysics-3D/`；Cloudflare Pages 自定义域根路径构建需设置 `VITE_BASE_PATH=/`。
- 许可证尚未添加：开发说明建议 MIT，但要求先确认代码、教育内容、引用资料和新增素材的授权。当前未找到项目 Logo、截图或演示 GIF，仍需决定是否在公开 README 中加入及其来源。
- 当前工作副本配置了 Git `origin`：`https://github.com/sincalaway/MathPhysics-3D.git`，仓库保持公开。历史批次比主题根路径生产构建曾直接上传至现有 Cloudflare Pages 正式站点 `https://mathphysics-3d.pages.dev`；GitHub Pages 尚未启用或验证。
- 历史批次线上浏览器抽查：主页显示 28 条、11 条小学数学及比主题入口；详情显示草稿标记与公式，进度末端展示 `6:4=3:2` 和 `6÷4=3/2=1.5`；零前项展示 `0:4=0:1`、比值 0，`1÷3=1/3≈0.333333` 的动画及步骤摘要均标明近似；练习输入 `6：4` 返回“答对了”。这只是浏览器抽查，不等于真实移动设备、读屏或学科审核。
- 上一批线上浏览器抽查（历史快照，非当前批）：首页显示 27 条记录、10 条小学数学与小数减法入口；详情保留“草稿 · 尚未学科审核”，动画末端展示 `0.42−0.18=0.24` 的借位计算；将被减数百分位调至 9 后显示 `0.49−0.18=0.31` 且无需退位；输入练习答案 `0.24` 得到正确反馈。该抽查不等于真机、读屏或学科审核。

## 当前质量验证与边界

- 上一批自动化验证历史快照（2026-11-28，非当前批结果）：`npm test` 为 24 个 Vitest 文件、115 项通过；Playwright Chromium 在开发服务器和根路径生产预览上分别运行，均 17 项通过；`VITE_BASE_PATH=/ npm run build` 成功。这里的通过仅表示相应自动化检查完成，不代表课程或学科审核。
- 当前文档登记共 85 条结构化知识记录：28 条小学数学、4 条初中数学、2 条高中数学、44 条初中物理、7 条高中物理；工程演示 0 条（原匀速直线运动示例已迁入小学数学）；全部为 `draft`，`lastReviewed` 均为 `null`。
- 上一批根路径生产构建历史快照：入口 JS 476.95 KB（gzip 147.72 KB），上一批新增动画分块 7.95 KB（gzip 2.78 KB）；各小学动画为独立懒加载模块。构建仍提示 Zod 依赖源码注释位置问题，并对长方体 3D 分块 891.07 KB（gzip 239.29 KB）发出警告；该场景保留懒加载，不进入首页初始 JS。移动设备视觉与触控、低性能模式和真实 GPU 帧率仍需后续验证。比主题历史自动化验证：类型检查通过；Vitest 26 个文件、139 项通过；Playwright 开发服务器和根路径生产预览各 18 项通过；根路径生产构建成功。
- 已测仅为桌面 Chromium 的 CSS 视口模拟：首页 320–1024 px 无页面级横向溢出，375 px 详情宽图保持在页内并可内部横滚；不代表真机、触屏手势或读屏验收。
- 上一批理想定滑轮（2026-11-30）通过严格 TypeScript 检查、Vitest 110 个文件/694 项、根路径 Production 构建和生产预览 Chromium E2E 144/144；公开 `main` 提交 `a5ad479100999746ac26f1fe5f8d0d271308dc08` 已部署到 Cloudflare Pages Production（ID `49fd35c2-38f9-4d3f-8935-322ce37a2462`，[别名](https://49fd35c2.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)）。正式域名与部署别名各 3 项线上 Chromium 验收通过，覆盖首页 69/34 计数、草稿、默认/调整读数、练习、Hash 深链、320 px 窄屏与刷新恢复；线上自动化不等于真机、触控、读屏或学科审核。

- 上一批滑轮组（2026-11-30）：`junior-pulley-system` 保持 `draft`/`lastReviewed=null`；`N=2–6`，默认 `N=4、G=120 N、h=0.50 m` 得 `F=T=30 N`、绳端距离 `2.0 m`、理想输入/有用功 `60 J`。严格类型检查、Vitest 113 个文件/701 项、根路径生产构建和 Chromium E2E 147/147 已通过。提交 `759bebd13d6c8da1af7e74c2a9ddc0c888f64516` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a3819dff-7166-47c0-83d7-f8bf6c651e42`，源提交 `759bebd`（[部署别名](https://a3819dff.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-pulley-system)）。正式域名与部署别名线上 Chromium 专项验收各 3/3 通过，覆盖首页 70/35 计数、草稿、默认/调整读数、三道练习、320 px 窄屏、图形键盘横移及 Hash 深链刷新；自动化不等于真机、触控、读屏或学科审核。

## 上一批：水平面上滑动物体的动摩擦力

- 新增 `junior-kinetic-friction` 初中物理草稿，将阶段五扩展至 36 项、全项目 71 条结构化记录；课程年级、教材映射与学科审核仍待核实，`reviewStatus` 保持 `draft`、`lastReviewed=null`。
- 主题仅研究物体已相对静止水平面发生滑动的阶段；仅在竖直方向无加速度且只有重力与支持力时应用 `N=mg`。摩擦大小按接触面组合相关的经验近似 `fₖ≈μₖN` 估算，方向与相对滑动相反；不把近似写成普适精确规律，也不要求 `μₖ<1`。默认 `m=2 kg、g=9.8 m/s²、μₖ=0.30`，得 `N=19.6 N、fₖ≈5.88 N`。
- 配有独立懒加载 SVG、有限输入/输出检查的纯计算模型、方向选择、零摩擦状态及三道练习；不模拟静摩擦、起滑条件、完整减速过程、斜面、润滑或速度依赖。来源为 [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) 与 [OpenStax College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)，仅作概念/关系核对。
- 本批严格 TypeScript 检查通过；Vitest 116 个文件/718 项、根路径 Production 构建、根路径生产预览 Chromium E2E 150/150 均通过。入口 JS 719.26 kB（gzip 216.46 kB），动摩擦懒加载块 7.04 kB（gzip 2.59 kB）；保留 Zod 注释位置提示及超过 500 kB 的 Three.js 分块警告。提交 `b02dde64262b370210b49ad47dfc7f787e688f71` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `73ecb44b-f866-41c0-9b38-993d7cc27051`，源提交 `b02dde6`（[别名](https://73ecb44b.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)）。正式域名和部署别名线上 Chromium 均通过：71/36 首页计数、HTTP 200、草稿、默认读数、摩擦方向反转、三道练习、320 px 无横向溢出、Hash 深链刷新恢复默认参数；未见页面异常。

## 上一批：水平面上静止物体的静摩擦力

- 新增 `junior-static-friction` 初中物理草稿，阶段五扩展为 37 项、全项目 72 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 37、高中物理 6）；课程年级、教材映射和学科审核仍待核对，`reviewStatus='draft'`、`lastReviewed=null`。
- 仅限物体相对静止水平面保持静止、受到一个水平外力的模型；仅在竖直方向无加速度且只有重力与支持力时用 `N=mg`。静摩擦按平衡需要变化，`0≤fₛ≤fₛ,max=μₛN`，`μₛN` 是接触面相关经验上限；默认 `m=2 kg、μₛ=0.50、F∥=4 N`，得到 `N=19.6 N、fₛ,max=9.8 N、实际 fₛ=4 N`。外力可调 `0–60 N`、步长 `0.1 N`，因此可到达 `9.8 N` 临界状态；超过上限不输出虚构的实际摩擦力，也不模拟起滑后过程。
- 包含独立懒加载 SVG、输入/溢出检查模型、方向选择、临界与超限反馈和三道练习；来源 [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) 与 [OpenStax College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)，仅作概念/关系参考，不代表课程或教材映射。
- 本地验证通过：`npm run typecheck`；Vitest 118 个文件/736 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 153/153。入口 JS 726.07 kB（gzip 217.87 kB），静摩擦懒加载块 8.25 kB（gzip 2.83 kB）；构建保留 Zod 注释位置提示与超过 500 kB 的长方体 3D 分块警告。提交 `53b85b5` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `cf60252f-8559-4180-96b0-571b83e8d781`，源提交 `53b85b5`（[部署别名](https://cf60252f.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)）。正式域名与部署别名线上 Chromium 专项验收各 3/3 通过，覆盖首页 72/37 计数、草稿、默认/方向/临界 9.8 N/超限 10 N 状态、三道练习、320 px 无横向溢出及 Hash 深链刷新恢复。桌面自动化不等同真机触控、读屏、教材映射或学科审核。

## 上一批：牛顿第三定律——相互作用中的一对力

- 新增初中物理草稿 `junior-newtons-third-law`；阶段五增至 38 项、项目共 73 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 38、高中物理 6），`reviewStatus='draft'`、`lastReviewed=null`。具体课程内容层级、教材版本、年级/单元映射及教师或学科专家审核待核实。
- 使用明确施力者/受力者的向量关系 `F⃗_A→B=−F⃗_B→A`。力对等大反向、同时产生且分别作用于不同物体；不能当作同一物体上的平衡力，也不能据此推出两物体加速度相同。单体受力图分别绘制，A+B 合系统受力图不把这对内力列为外力。
- 独立懒加载 SVG 和纯计算模型演示 `F=0–50 N`、默认 20 N；进度只推进讲解步骤，不模拟运动、碰撞、形变或时间过程；含三道练习。概念参考 [OpenStax University Physics Volume 1 §5.5](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 与 [University of Tennessee](https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html)；教育部义务教育课程标准只作范围参照，不据此宣称教材映射。
- 本地验证通过：严格 TypeScript 检查；Vitest 121 个文件/746 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 Chromium E2E 156/156。入口 JS 731.47 kB（gzip 219.48 kB），第三定律懒加载块 7.36 kB（gzip 2.36 kB）。构建保留 Zod 依赖源码注释提示与超过 500 kB 的长方体 3D 分块警告；桌面 Chromium 自动化不等同真机、触控或读屏验收。
- 提交 `27ceed6` 已推送公开 `main`，并部署 Cloudflare Pages Production，部署 ID `127a2305-f4d3-45ac-b03d-ce415bb34e15`（[部署别名](https://127a2305.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-third-law)）。正式域名与部署别名各 3/3 项线上 Chromium 验收通过：首页 73/38 统计、草稿、默认及 0–50 N 端点力值/矢量、三道练习、320 px 无横向溢出、Hash 深链和刷新恢复 20 N 默认值。

## 上一批：牛顿第一定律——合外力为零与惯性

- 新增初中物理草稿 `junior-newtons-first-law`；阶段五增至 39 项、项目共 74 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 39、高中物理 6），`reviewStatus='draft'`、`lastReviewed=null`。课程内容层级、教材版本、年级/单元映射及教师或学科专家审核待核实。
- 仅在惯性参考系中说明合外力为零时速度矢量保持不变；静止是零速度特例，惯性不是一种力。模型限定同一物体受到两个水平外力，向右为正，`F_net=F_R−F_L`。默认左右力各 20 N、初速度向右 2 m/s；非零合力时只报告零合力条件不成立，不计算加速度或后续速度。
- 配有独立懒加载 SVG、输入边界检查模型与三道练习。概念参考 [OpenStax University Physics Volume 1 §5.2](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/) 与 [Yale Open Courses Lecture 3](https://oyc.yale.edu/physics/phys-200/lecture-3)。教育部课程标准仅作范围参照，不据此宣称教材映射。
- 本地验证通过：严格 TypeScript 检查、Vitest 124 个文件/762 项、`VITE_BASE_PATH=/ npm run build` 根路径生产构建、根路径生产预览 Chromium E2E 159/159。入口 JS 737.34 kB（gzip 220.98 kB），第一定律懒加载块 6.33 kB（gzip 2.39 kB）；构建仍有 Zod 注释位置提示及超过 500 kB 的长方体 3D 分块警告。自动化不等同真机、触控、读屏、教材映射或学科审核。
- 已推送公开 `main` 提交 `7157a68`，部署 Cloudflare Pages Production（ID `6f2f1d01-3ce4-4988-85fd-51ccafa79fde`，源提交 `7157a68`；[部署别名主题页](https://6f2f1d01.mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)）。正式域名与部署别名各 3/3 项线上 Chromium 验收通过，覆盖首页 74/39 计数、草稿、默认力值与 50 N 非零合力边界、三道练习、320 px 窄屏及 Hash 深链刷新恢复。

## 上一批：比例的基本性质与解比例

- 新增小学数学草稿 `primary-proportion-solving`；阶段二增至 25 项、全项目共 78 条结构化记录，`reviewStatus='draft'`、`lastReviewed=null`。年级、教材版本、单元顺序与学科审核仍待核。
- 在后项非零时，比例 `a:b=c:d` 等价于外项积 `ad` 等于内项积 `bc`；模型进一步限定 `a,b,c=1–99` 正整数，求解 `a:b=c:x`，由 `a×x=b×c` 得 `x=bc/a`。独立懒加载 SVG 展示分步讲解；解优先显示约分后的精确整数/分数，循环小数保留分数并带 `≈` 六位近似。三道练习含整数、有限小数分数和循环小数分数示例。输入范围仅是演示边界，不代表一般比例性质限制。
- 方法参考 [OpenStax Prealgebra 2e §6.5](https://openstax.org/books/prealgebra-2e/pages/6-5-solve-proportions)，仅作交叉乘积法与求未知项步骤参考，不代表中国课程映射或学科审核。
- 本地验证通过：严格 TypeScript 检查；Vitest 134 个文件/809 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 生产预览 Chromium E2E 169/169。入口 JS 757.20 kB（gzip 225.96 kB），比例动画懒加载块 4.45 kB（gzip 1.99 kB）；保留 Zod 依赖注释位置提示与超过 500 kB 的长方体 3D 分块警告。
- 源代码提交 `31415ce` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `2c115ba2-ccd9-461a-890e-42f53998d74f`，源提交 `31415ce`（[部署别名](https://2c115ba2.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-proportion-solving)）。正式域名与部署别名各通过 Chromium 专项验收：HTTP 200、首页 78/25 统计、草稿标记、KaTeX 公式、参数更新、三道练习、320 px 无横向溢出与 Hash 深链刷新恢复。自动化不等同真机、触控、读屏、教材映射或学科审核。

## 上一批：小数加法的非零整数部分与连续进位

- 扩展现有小学数学草稿 `primary-decimal-addition`，不新增知识记录；主题仍为 `draft`、`lastReviewed=null`，教材版本、年级映射与学科审核待核。
- 本批仅支持两个 `1.00–9.99`、精确到百分位的加数，和为 `2.00–19.98`；以整数百分之一计算，默认 `6.68+5.57=12.25` 逐列显示百分位→十分位→个位→十位的三级连续进位，另覆盖不进位、单次进位、边界与固定保留两位小数。混合精度、减法、负数及千分位或更高精度留待后续批次。
- 方法参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)：小数点对齐，必要时以零作占位，再按整数逐列计算；仅作为算法参考，不代表中国课程年级映射。
- 本地验证通过：`npm run typecheck`；Vitest 138 个文件/856 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` Chromium E2E 173/173。入口 JS 767.91 kB（gzip 229.29 kB），加法动画懒加载块 8.67 kB（gzip 2.81 kB）；构建仍有 Zod 依赖源码注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）的既有体积警告。窄屏视口专测覆盖 320、390、1265 px；自动化不等同真机、触控、读屏、教材映射或学科审核。
- 源代码提交 `1f0aa6d17bcb54c762189c274a8171a1baa4d31c` 已推送公开仓库 `main`，并部署 Cloudflare Pages Production，部署 ID `1222b75e-a2f9-4092-a1bc-a4f3c211d36a`（源提交 `1f0aa6d`；[部署别名](https://1222b75e.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)）。正式域名与部署别名各通过 Chromium 专项验收：HTTP 200、草稿和公式渲染、三级进位、整数位参数端点、练习反馈、Hash 深链刷新恢复，以及 320/390/1265 px 视口无公式裁切或页面横向溢出；自动化不等同真机触控、学科审核或教材映射。

## 已完成批次：混合精度小数减法

- 扩展现有小学数学草稿 `primary-decimal-subtraction`，不新增知识记录；主题保持 `draft`、`lastReviewed=null`，年级/教材映射和学科审核待核。
- 保留既有两个两位小数模式，并新增 A 到十分位、B 到百分位这一种混合模式；混合模式将 A 补写为百分位 0 并隐藏 A 百分位滑块。所有输入为非负的 `1.00–9.99` 范围，要求被减数 `A≥B`，总体结果为 `0.00–8.99`；混合模式最大为 `8.90`（`9.9−1.00`）。默认 `5.1−2.87=2.23`，逐列演示百分位从十分位借 1、十分位再从个位借 1 的连续借位；负差只提示调整参数。四道练习；不含其他精度、负数或千分位及更高精度。
- 方法参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations) 的小数点对齐、补零与逐列计算，以及 [Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7) 的百分位位值策略；仅作算法/教学方法参考，不代表中国课程年级映射或学科审核。
- 本地验收通过：`npm run typecheck`；Vitest 140 个文件/879 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；开发与生产预览 Chromium E2E 各 176/176。新增检查覆盖混合模式补零、隐藏滑块、双重借位、A<B 时不显示负差、切回双百分位，以及练习。构建仍有既有大型块警告；自动化不替代真机、触控、读屏或课程/学科审核。
- 已推送公开仓库 `main`：提交 `9191e09a495085423c27c7cbdbe119075e2389e6`；Cloudflare Pages Production 部署 ID `204cbcff-6a3d-4c42-8399-13a9d1681ec0`，源提交 `9191e09`；[部署别名主题页](https://204cbcff.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction) 与[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)。两 URL 均通过浏览器专项验收：HTTP 200、混合模式示例与补零、双借位、A<B 边界提示且不显示负差、切回双百分位后滑块恢复、第四题提交、深链刷新恢复默认值、320/390/1265 px 布局和无页面错误。主题继续保持草稿，课程与学科审核边界不变。

## 已完成批次：小数除以整数扩展

- 扩展小学数学草稿 `primary-decimal-integer-division`；阶段二仍为 28 项、全项目仍为 81 条结构化记录。主题保持 `reviewStatus='draft'`、`lastReviewed=null`；年级、教材版本、单元顺序与学科审核待核。
- 保留默认百分位输入 `H=0–999`（默认 `6.48÷3`），新增 `precisionMode`：百分位模式，或“十分位并补零”模式。十分位模式用 `T=0–99` 表示 `T` 个十分之一，归一化为 `H=10T`；界面显示原始 `6.4` 与补零后的 `6.40`，隐藏百分位滑块并显示十分位滑块。切回百分位模式时恢复 H 滑块及其既有值。除数仍为 `1–9` 正整数。
- 示例包括精确的 `6.4÷2=3.20` 与近似的 `6.4÷3≈2.13`；练习共 4 道并保留此前 3 道。负数、负除数、分数除数及超过两位小数的被除数仍不在范围内。
- 方法参考 [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations) 的小数点对齐与余数补零，以及 [Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7) 的位值模型和书面算法联系；仅作算法/位值方法参考，不表示中国课程映射或学科审核。
- 本地验收通过：`npm run typecheck`；Vitest 140 个文件/882 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；开发与生产预览 Chromium E2E 各 176/176。覆盖十分位输入补零、H/T 滑块显隐与值恢复、精确及近似商、四道练习、320 px 窄屏与 Hash 深链刷新。构建仍有既有大块警告；自动化不替代真机、触控、读屏、课程或学科审核。
- 已推送公开 `main`：代码提交 `d4d2cc90248072a696f015a6463b5f027d18f5d3`；Cloudflare Pages Production 部署 ID `913a4a28-9099-4160-a4f9-f97ee0bd90f0`，源提交 `d4d2cc9`；[部署别名主题页](https://913a4a28.mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division) 与[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division)。两 URL 均通过线上专项：HTTP 200、百分位/十分位模式、`6.4→6.40` 补零、精确 `3.20` 与近似 `≈2.13`、滑块隐藏/值恢复、第四题提交、深链刷新、320/390/1265 px 无页面横向溢出及无页面错误。主题保持 `draft`、`lastReviewed=null`，课程映射与学科审核仍待核。

## 已完成发布：混合精度小数减法

- `primary-decimal-subtraction` 的代码提交 `9191e09a495085423c27c7cbdbe119075e2389e6` 已完成发布；Cloudflare Pages Production ID 为 `204cbcff-6a3d-4c42-8399-13a9d1681ec0`。主题页为[部署别名](https://204cbcff.mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)和[正式站](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-subtraction)。随后 docs-only 提交 `e30dce2` 已推送 `main`。
- 该已完成减法阶段与已完成除法扩展分开记录：减法主题仍为草稿，课程映射与学科审核未完成；除法扩展已完成部署并通过线上专项核验；其主题仍待课程映射与学科审核。
## 已完成发布：混合精度小数加法
- 扩展既有 `primary-decimal-addition`，保留双百分位模式和默认值，并新增 A 到十分位、B 到百分位这一种混合模式；以 `6.6+5.57=12.17` 展示对齐、补零与进位。A 的百分位滑块在混合模式隐藏，切回时恢复原值；控制器参数显隐由 `visibleWhen` 及 Schema 校验约束。
- 限两个非负、最多两位小数的 1.00–9.99 加数；不扩展其他混合模式、减法、负数或千分位。主题仍为 `draft`、`lastReviewed=null`，年级/教材映射及学科审核待核；方法来源沿用主题现有的 OpenStax 和 Illustrative Mathematics 参考。
- 本地验收通过：严格 TypeScript 检查、Vitest 全量测试、`VITE_BASE_PATH=/ npm run build` 生产构建；Chromium 开发服务器和根路径生产预览各 175/175 项通过，覆盖模式切换、补零、滑块隐藏和恢复、进位、练习、深链刷新及窄屏。构建仍有 Zod 注释和大于 500 kB 代码块提示。自动化不等同真机触控、读屏、教材或学科审核。
- Addition 已发布到 Cloudflare Pages Production：公开 `main` 提交 `db5295b00ed41fd16607730fa42a9bd95cf135ef`，部署 ID `6e610b79-f7a0-40a7-ac40-d8fbede77084`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)与[部署别名](https://6e610b79.mathphysics-3d.pages.dev/#/topic/primary-decimal-addition)。此前完整套件为 876 项测试；加法开发/预览 Chromium E2E 为 175/175，新的选择器布局另在开发、预览及 Production 的 320/390/1265 px 视口测试。修复内容包括范围说明和响应式选择器；自动化不等同教材映射或学科审核。
- 早期下一步准备提示（扩展十分位被除数的小数除法）已由上述批次完成并部署；后续范围仍按小批次逐项确定，不提前作课程映射结论。

## 上一批：按比例分配

- 新增小学数学草稿 `primary-ratio-allocation`；阶段二增至 27 项、全项目共 80 条结构化记录。年级、教材版本、单元顺序与学科审核仍待核，`reviewStatus='draft'`、`lastReviewed=null`。
- 两部分正整数份数比为 `p:q`、非负整数总量为 `T`；先求总份数 `n=p+q` 和每份 `u=T/n`，再求 `A=pu、B=qu` 并回算核对。仅当 `n` 整除 `T` 时输出整数份额；例如 `75` 按 `2:3` 分成 `30` 和 `45`。若如 `76÷5=15 余 1` 不能整分，明确显示商与余数，不舍入、不吞余数，也不臆定余数归属。`T=0` 时两部分均为 0，但 `0:0` 未定义；模型不涵盖三部分、非整数总量或余数分摊。
- 独立懒加载分步 SVG 展示“总份数→每份→两部分份额→合计核对”，含参数更新、零总量与不能整分提示和三道练习。控件 `T=0–150、p,q=1–6` 仅为演示范围，不代表公式的一般限制。
- 方法参考：[OpenStax Contemporary Mathematics §5.4](https://openstax.org/books/contemporary-mathematics/pages/5-4-ratios-and-proportions)、[OpenStax Prealgebra 2e §5.6](https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate)与[Illustrative Mathematics 6.RP.A.3](https://tasks.illustrativemathematics.org/content-standards/6/RP/A/3)；教育部《义务教育数学课程标准（2022年版）》仅作课程范围背景。以上不代表中国年级或教材映射，也不替代学科审核。
- 本批本地验收通过：严格 TypeScript 检查；Vitest 138 个文件/851 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 全量 Chromium E2E 173/173。入口 JS 767.11 kB（gzip 228.99 kB），按比例分配懒加载动画块 5.53 kB（gzip 2.13 kB）；构建仍有 Zod 依赖源码注释提示和长方体 3D 分块 891.51 kB（gzip 239.44 kB）超过 500 kB 的既有警告。自动化覆盖目录入口、草稿、公式、分步动画、参数联动、余数提示、三道练习、320 px 窄屏与 Hash 深链刷新；不等同真机、触控、读屏、教材映射或学科审核。
- 提交 `f90caaa9267cc8e10e929300086e1cecb4c5c792` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3e0e1a67-5071-44da-8f26-041726ef9d45`，源提交 `f90caaa`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-ratio-allocation)，[部署别名主题页](https://3e0e1a67.mathphysics-3d.pages.dev/#/topic/primary-ratio-allocation)）。正式域名和别名均通过线上 Chromium 专项验收：首页 80/27 统计、草稿、公式、默认 `75→30/45`、`76÷5=15 余 1` 提示、2:1 参数更新、三道练习、320 px 无横向溢出及 Hash 深链刷新恢复默认参数；自动化不替代真机、教材映射或学科审核。

## 上一批：比例尺——地图距离与实际距离

- 新增小学数学草稿 `primary-map-scale`；阶段二增至 26 项、全项目共 79 条结构化记录，`reviewStatus='draft'`、`lastReviewed=null`。不依据导航目录推定固定年级或教材单元；课程映射与学科审核待核。
- 比例尺 `1:n` 表示同一长度单位下图上距离与实地对应距离的比；模型按 `d实地(cm)=d图上(cm)×n`，再将厘米换算成米/千米。默认 `3 cm、1:50,000` 得 `150,000 cm=1,500 m=1.5 km`。图上距离参数为 1–10 cm、步长 0.5 cm；分母为 10,000–100,000、步长 10,000。主题限定地图两点之间的实地平面直线距离，不等同道路路线长度，不模拟地形起伏、投影变形、拼图幅或测量误差。
- 来源：[教育部《义务教育数学课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)仅作课程范围背景；[USGS Map Scale Help](https://ngmdb.usgs.gov/ngmdb/ngmdb_help_comp.html)与[Open Up Resources Grade 7 Lesson 11](https://access.openupresources.org/curricula/our6-8math-tn/en/tn/grade-7/unit-1/section-b/lesson-11/student.html)仅作地图比例尺概念、比例关系与单位换算方法参考，不代表中国教材映射或学科审核。
- 本地验证通过：严格 TypeScript 检查；Vitest 136 个文件/828 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 生产预览 Chromium E2E 171/171。入口 JS 761.66 kB（gzip 227.26 kB），比例尺懒加载动画块 6.30 kB（gzip 2.39 kB）；构建保留 Zod 依赖注释位置提示与超过 500 kB 的长方体 3D 分块警告。自动化覆盖主题入口、草稿、公式、参数联动、三道练习、320 px 窄屏与 Hash 深链刷新，不替代真实设备/读屏或学科审核。
- 代码提交 `e303116fb0035a35c5be96231ebe2c7df9fcbecd` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `a4e6940e-0430-4f0d-abcb-ddbdf509fc0e`，源提交 `e303116`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-map-scale)，[部署别名](https://a4e6940e.mathphysics-3d.pages.dev/#/topic/primary-map-scale)）。正式域名与别名均通过线上 Chromium 验收：HTTP 200、草稿状态、公式无 KaTeX 错误、默认和联动读数、三道练习、320 px 无横向溢出及 Hash 深链刷新后恢复默认参数；自动化不代替教材映射或学科审核。

## 较早批次：小数乘小数——用 10×10 面积格理解乘法

- 新增小学数学草稿 `primary-decimal-times-decimal`；阶段二增至 24 项、全项目共 77 条结构化记录，`reviewStatus='draft'`、`lastReviewed=null`。具体年级、教材版本、单元顺序和学科审核仍待核。
- 模型把两个十分位因数写为 `x=a/10、y=b/10`，用单位正方形交叠区域表示 `P=xy=ab/100`。默认 `0.4×0.6` 对应 `4×6=24` 个百分之一面积格，得到 `0.24`；零因数与 `1.0×1.0=1.00` 为边界用例。控件只取 0.0–1.0 的十分位因数，是面积格演示范围而非一般小数乘法公式限制。
- 配有独立懒加载 10×10 SVG、整数刻度纯模型、边界测试、四道示例和三道练习；OpenStax §5.1/§5.2 与 Illustrative Mathematics 5.NBT.B.7、5.NF.B.4 仅作位值、计算与面积图示方法参考，不代表中国课程映射或学科审核。
- 上一批本地验证通过：严格 TypeScript 检查；Vitest 132 个文件/791 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 生产预览 Chromium E2E 167/167。入口 JS 753.12 kB（gzip 224.80 kB），面积格动画懒加载块 5.13 kB（gzip 2.01 kB）；构建保留 Zod 依赖注释位置提示及超过 500 kB 的长方体 3D 分块警告。公开 `main` 提交 `a26575b` 已部署 Cloudflare Pages Production（ID `17a08f95-1c7e-4a1b-a0f7-b3e25059cac6`；[部署别名](https://17a08f95.mathphysics-3d.pages.dev)）；正式域名与别名线上主题验收均通过。自动化不等同教材映射或学科审核。

## 上一批：重力与质量——地球和月球上的重量对比

- 新增初中物理草稿 `junior-gravity-weight`；阶段五增至 41 项、项目共 76 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 41、高中物理 6），`reviewStatus='draft'`、`lastReviewed=null`。课程内容层级、教材版本、年级/单元映射及教师或学科专家审核待核实。
- 主题区分质量与重力：同一物体的质量不随地点改变；在天体表面附近，重力大小 `F_g=mg`，地球、月球分别采用代表值 `g_E=9.80 m/s²`、`g_M=1.62 m/s²`。默认 `m=5 kg` 得地球 `49.0 N`、月球 `8.10 N`；方向指向相应天体中心。
- 配有独立懒加载 SVG 和有限输入/输出检查的纯模型，并提供三道练习；不模拟秤的表观读数、其他作用力或运动。来源：[OpenStax University Physics Volume 1 §5.4](https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight) 与 [NASA/NSSDC Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)，仅核对物理关系和表面重力代表值，不代表中国教材映射或学科审核。
- 本地验证通过：严格 TypeScript 检查、Vitest 130 个文件/783 项、`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建、`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 Chromium E2E 165/165。入口 JS 747.25 kB（gzip 223.40 kB），重力懒加载块 6.48 kB（gzip 2.29 kB）；仍有 Zod 依赖注释位置提示和超过 500 kB 的长方体 3D 分块警告。自动化不等同真机、触控、读屏、教材映射或学科审核。
- 已推送公开 `main` 提交 `a334de1db8b6b5e1cfcaaed20139700f743c166b`，并部署 Cloudflare Pages Production（ID `b314923f-e207-4703-b3c6-b3333bbc5a14`；[部署别名主题页](https://b314923f.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)）。正式域名和别名各 3/3 项线上 Chromium 验收通过：首页 76/41 计数与草稿、默认/修改后读数和比例、四步动画、三道练习、320 px 无横向溢出、Hash 深链刷新与默认值恢复。自动化不等同真机、触控、读屏、教材映射或学科审核。

## 上一批：牛顿第二定律——合力、质量与加速度

- 新增初中物理草稿 `junior-newtons-second-law`；阶段五增至 40 项、项目共 75 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 40、高中物理 6），`reviewStatus='draft'`、`lastReviewed=null`。课程内容层级、教材版本、年级/单元映射及教师或学科专家审核待核实。
- 限定惯性参考系中的一维水平、恒质量平动；向右为正，`F_net=F_R−F_L`、`a=F_net/m`。`F_R/F_L` 分别汇总同一物体受到的向右/向左水平外力分量，其他方向不展开；合力为零时 `a=0`，但物体不一定静止。默认 `m=2 kg、F_R=20 N、F_L=10 N`，读数为 `F_net=+10 N、a=+5 m/s²`。
- 配有独立懒加载 SVG、有限输入检查模型、方向切换与三道练习；不计算速度、位移、时间过程、变质量或非惯性参考系。概念参考 [OpenStax University Physics Volume 1 §5.3](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law) 与 [OpenStax College Physics 2e §4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system)，仅核对物理关系，不代表中国教材映射。
- 本地验证通过：严格 TypeScript 检查；Vitest 127 个文件/774 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 Chromium E2E 162/162。入口 JS 742.65 kB（gzip 222.13 kB），牛顿第二定律懒加载块 6.25 kB（gzip 2.34 kB）；构建仍有 Zod 注释位置提示及超过 500 kB 的长方体 3D 分块警告。自动化不等同真机、触控、读屏、教材映射或学科审核。
- 已推送公开 `main` 提交 `7949e6e29dcef91f6121726241612e5fa57e88ff`，部署 Cloudflare Pages Production（ID `84d0a38d-3816-4963-af26-fc1a939f99a7`；[部署别名主题页](https://84d0a38d.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)）。正式域名与部署别名均通过线上 Chromium 验收：首页 75/40 统计、草稿、默认与修改后读数、零合力边界、三题、320 px 窄屏、Hash 深链刷新恢复和无页面错误。

## 历史批次：求一个数量的百分之几

- 新增 `primary-percent-of-quantity`“求一个数量的百分之几”：公式为 `A=N×p%=N×p/100`，其中 `N` 为整体量、`p` 为百分数的数值、`A` 为部分量；独立 SVG 将整体均分 10 组，整体量 10–100（步长 10），p 为 0–100%（步长 10），默认 60×30%=18，进度逐步选择部分。动画范围仅为举例，不限制百分数或公式；80×25%=20 仅作范围外计算例。练习为 60×30%=18、80×25%=20、70×0%=0。
- 来源以教育部既有课程标准作范围参考，并以 [OpenStax Prealgebra 2e 6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent) 作数学方法参考，不代表教材映射；记录继续为 `draft`，`lastReviewed` 为 `null`。本批不覆盖比例方程、倒求整体及百分率等更广内容。
- 本批自动化与构建结果：严格类型检查通过；Vitest 30 个文件、176 项通过；Playwright Chromium 开发服务器 21 项、根路径生产预览 21 项通过；`VITE_BASE_PATH=/ npm run build` 成功。构建入口 JS 为 489.89 kB（gzip 151.33 kB），本批动画懒加载块为 4.26 kB（gzip 1.87 kB）；仍有 Zod 依赖源码注释提示及长方体 3D 分块 891.07 kB（gzip 239.29 kB）的体积警告。Cloudflare 正式站 `https://mathphysics-3d.pages.dev` 已成功部署，deployment ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`；线上首页实际 30 条记录、其中 13 条小学数学，默认 `60×30%=18`、0% 和 100% 端点及动画终点已核验。以上不代表课程/学科审核、真实移动设备触控或读屏测试。
- 本批已成功部署至 Cloudflare Pages 正式站 `https://mathphysics-3d.pages.dev`，deployment ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。线上实际首页为 30 条记录、其中 13 条小学数学；已核验默认 `60×30%=18`、0% 和 100% 端点及动画终点。之前的 `8f5978e7-90f7-40a3-9434-386f7ab03fb6` 是上一批“百分数的意义”的历史部署 ID，不是本批部署。

## 历史批次：一个数是另一个数的百分之几

- 新增 `primary-percent-rate`：同单位比较量 `A≥0` 与基准量 `N>0`，计算 `p%=A/N×100%`。专属 SVG 分步动画使用 N=50–100、A=0–200（步长 10），可显示 0–400%；默认 `40/60=2/3≈66.67%`，允许超过 100%。另有三道练习，动画取值范围不限制公式。参考 [OpenStax Prealgebra 2e 6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)；记录仍为 `draft`，`lastReviewed` 为 `null`。
- 本地验证：类型检查通过；Vitest 32 个文件、187 项通过；Playwright Chromium 开发环境和根路径生产预览各 23 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 为 493.98 kB（gzip 152.31 kB），新增动画块 5.72 kB（gzip 2.39 kB）；仍有 Zod 依赖源码注释提示和长方体 3D 分块 891.07 kB（gzip 239.29 kB）警告。自动化结果不等同学科审核或真实设备验收。
- 上述百分率部署与线上抽查属于历史批次记录；百分比增减的历史批次记录见下方。
## 历史批次：百分比增加与减少

新增 `primary-percent-change`：已知同类同单位原量 `O>0`、新量 `N≥0`，变化量 `|N−O|`、变化率 `|N−O|/O×100%`，以原量为基准；增加可超过 100%，减少至 0 为 100%，不变为 0%，O=0 不适用。动画 O=20–100、N=0–200（步长 10），默认 `60→90` 增加 50%，四阶段为原量、新量、变化量、变化率；端点 `20→200` 增加 900%、`100→0` 减少 100%、`60→60` 不变 0%。仅处理已知两量，不处理已知变化率求新量、倒求原量或连续变化。教育部标准仅作范围参考；方法参考 [OpenStax §6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，不作中国教材映射。`draft`，`lastReviewed=null`；该历史批次的类型检查、测试、构建、部署与线上抽查结果均为历史快照，不代表本批结果。自动化验收不代表真机、触屏、读屏或学科审核。

## 历史批次：已知百分率与比较量求基准量

- 新增 `primary-whole-from-percent`：同单位连续量 A>0、p>0，基准量 `N=100A/p`；允许 p>100%，但比较量不必是严格子集。零百分率和零比较量边界在条目中说明，保留 `draft`、`lastReviewed=null`；来源为 [OpenStax Prealgebra 2e §6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent)，课程标准只用于范围参考。
- 类型检查通过；Vitest 36 个文件、222 项通过；Playwright Chromium 开发环境和根路径生产预览各 29 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 502.28 kB（gzip 154.10 kB）、新动画分块 4.33 kB（gzip 1.77 kB）；仍有 Zod 注释提示和大于 500 kB 分块警告。
- Cloudflare Pages Production 部署 ID 为 `485a2f26-a6e9-453d-87b6-b8cb3b8a99f0`；正式站首页历史实测 33 条记录、16 条小学数学。在线 3 项 Chromium 测试检查草稿、默认值、进度、两端点、循环小数、练习和深链刷新，均通过；320/390 px 为桌面模拟，不等于真实手机、触屏或读屏验证，更不代表学科审核。该批现作为历史记录保留。


## 上一批：连续两次百分比变化

- 新增 `primary-successive-percent-change`“连续两次百分比变化”：同单位原量 `O>0`，第一次变化率数值 `r1>-100`，第二次变化率数值 `r2≥-100`；`M=O(1+r1/100)`，`N=M(1+r2/100)`；百分数数值满足 `((N−O)/O)×100 = r1+r2+r1*r2/100`，实际总体变化率写作 `(r1+r2+r1*r2/100)%`，其中 `r` 是百分数数值，20 表示 20%，第二次变化以 `M` 为基准。
- 动画范围为 `O=20–100、r1=-90–100、r2=-100–100`，步长均为 10；默认 `100→120→96`，总体变化率 `-4%`。三道练习答案为 `96、96、121`。范围仅处理两次变化，不含连续更多次、倒求或真实利税；记录为 `draft`，`lastReviewed=null`，具体年级教材未映射，尚未人工审核。
- OpenStax Prealgebra 2e [§6.2](https://openstax.org/books/prealgebra-2e/pages/6-2-solve-general-applications-of-percent) 仅作单次百分数方法参考，不作为连续变化证明或中国教材映射。
- 上一批测试、发布和部署验证：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器 32 项、根路径生产预览 32 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 为 507.04 kB（gzip 155.23 kB），新动画块为 6.16 kB（gzip 2.25 kB）；存在 Zod 依赖源码注释提示和超过 500 kB 代码块警告。Cloudflare Pages Production 发布成功，deployment ID 为 `53453f50-345c-4d87-97aa-111de476702d`，正式站为 https://mathphysics-3d.pages.dev；3 项正式站 Playwright Chromium 验收通过，覆盖首页 34/17、草稿、公式、默认值与端点、三道练习、Hash 深链刷新和 320/390 px 桌面模拟。以上不表示真机触屏、读屏或学科审核；记录仍为 `draft`，`lastReviewed=null`。

## 历史批次：长方体与正方体的体积

- 将既有 `cuboid-volume` 从阶段一工程演示迁入小学数学目录，保留 ID、`cuboidVolume` 数值模型和按需加载的 Three.js 场景；该历史批次记录总数仍为 34，当时为 1 条工程演示、18 条小学数学。
- 补充长方体公式 `V=lwh=Bh`，并由 `l=w=h=a` 得到正方体特例 `V=a³`；读数区显示底面积、累积高度、目标体积与正方体特例。参数为 1–6 cm、步长 0.5 cm；含 3 个示例和 3 道练习。
- [OpenStax Prealgebra 2e §9.6](https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area) 与 [Open Up Resources Grade 7 Lesson 14](https://access.openupresources.org/curricula/our6-8math-v3/en/acc/grade-7/unit-6/section-d/lesson-14/student.html) 仅用于核对数学方法和分层解释，不用于中国课程年级映射；具体教材、年级与单元顺序仍待核验。
- 记录保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化验证不等于教材映射或学科审核。

- 本批验证：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 35 项通过。`VITE_BASE_PATH=/ npm run build` 成功；入口 JS 509.91 kB（gzip 156.02 kB），按需加载的 3D 分块 891.51 kB（gzip 239.44 kB）。构建仍有 Zod 依赖源码注释提示和超过 500 kB 分块警告。
- Cloudflare Pages Production 直接上传成功，部署 ID `eaf9edfc-6d88-407c-bf09-8ff978c420ef`；正式站 https://mathphysics-3d.pages.dev 的 3 项 Chromium 测试通过，覆盖首页 34/18/1、草稿、公式和单位、尺寸及进度联动、正方体 `V=a³=27 cm³`、三道练习、Hash 深链刷新及 320/390 px 桌面视口模拟。这不等同真实手机触屏、读屏或学科审核。


## 历史批次：小学平均数

- 新增 `primary-average-meaning`“平均数的意义与求平均数”，总记录为 35 条，小学数学为 19 条。公式为 `平均数=总和/数据个数`，适用于非空、同单位数据；记录为 `draft`，`lastReviewed=null`。
- 动画参数为 4 个整数 `0–20`，默认 `2、4、6、8`，逐渐均分数据；练习答案为 `5、6、7.5`。
- 方法核对来源为 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability) 与 [TI Mean as Fair Share](https://education.ti.com/en/building-concepts/activities/statistics/sequence1/mean-as-fair-share)。教育部 PDF 仅作课程背景，未核定年级映射。
- 本批严格类型检查通过；Vitest 40 个文件、241 项通过；Playwright Chromium 开发服务器 38 项、根路径生产预览 38 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 514.94 kB（gzip 157.58 kB），平均数懒加载块 3.59 kB（gzip 1.65 kB），3D 块 891.51 kB（gzip 239.44 kB）；保留 Zod 源码注释提示和超过 500 kB 分块警告。Cloudflare Pages Production 直接上传成功，部署 ID 为 `d5914c07-df3f-4a8b-acc2-b3226e0b8bc7`，正式站为 https://mathphysics-3d.pages.dev。线上 Playwright 验收已确认 3 项通过：390px 桌面模拟首页与交互，320px 桌面模拟无横向溢出、三道练习和 Hash 刷新；覆盖草稿提示、四柱进度、默认 `20÷4=5`、参数改至 `24÷4=6` 以及播放/暂停/重置。以上为桌面 Chromium CSS 视口模拟，不等同真机/触屏/读屏验收；学科审核仍未完成。

## 历史批次：简单条形统计图

- 新增 `primary-simple-bar-chart`，以四类水果的 0–20 个整数计数演示从零起点、统一刻度、等宽分离条形、保留零数量类别与最大值比较；默认数据为 6、4、8、2。三道练习答案为 8、橙子、6。
- 类型检查通过；Vitest 42 个文件、248 项通过；Playwright Chromium 开发服务及根路径生产预览各 41 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 519.77 kB（gzip 159.01 kB），新增动画懒加载块 3.95 kB（gzip 1.82 kB）；Zod 注释及超 500 kB 分块警告仍在。
- Cloudflare Pages Production 成功部署至 https://mathphysics-3d.pages.dev，部署 ID `1933d2e9-495b-41f4-ba13-338d8c628043`；正式站 Chromium 3 项验收通过，覆盖首页 36/20、草稿、公式、读数和参数端点、动画播放暂停重置、三道练习、Hash 刷新和 320/390 px 桌面视口模拟。桌面模拟不等同真实设备触屏或读屏验收。
- 记录仍为 `draft`，`lastReviewed=null`；数据为教学示例，不代表调查，具体中国教材、年级与学科审核待核验。

## 历史批次：简单折线统计图

- 新增 `primary-simple-line-chart`，以虚构的周一至周五气温数据 `12、16、14、22、20°C` 演示按时间标点、连接相邻记录、读数与比较首末变化。公式为 `P_i=(t_i,y_i)`、`Δ_i=y_{i+1}-y_i`；动画参数各为 0–30°C 的整数，纵轴从 0°C 起、每格 5°C；三道练习答案为 22、8、8。
- [OpenStax Introductory Statistics 2e §2.2](https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs) 仅作时间序列图方法参考，不推断中国教材年级映射。示例不是实测，连线不证明中间时点实测或线性变化，也不能据此预测未来。记录保持 `draft`、`lastReviewed=null`，学科审核待完成。
- 本地类型检查通过；Vitest 44 个文件、254 项通过；Chromium 开发服务器和根路径生产预览各 44 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 525.41 kB（gzip 160.70 kB），折线图懒加载块 4.78 kB（gzip 2.15 kB）；仍有 Zod 注释和超过 500 kB 分块警告。Cloudflare Pages Production 部署 ID `f6b12691-67b7-40cf-9b13-bc1a16aa883b`，正式站 https://mathphysics-3d.pages.dev 的 3 项 Chromium 验收通过，覆盖首页 37/21、草稿、公式、默认读数、参数端点、动画控制、三道练习和 Hash 刷新；320/390 px 为桌面视口模拟，不等于真机、触屏、读屏或学科审核。

## 历史批次：路程、速度与时间：匀速直线运动

- 将既有 `uniform-motion` 工程示例迁入小学数学目录，保留原 ID；当前总数仍为 38 条，小学数学由 22 条变为 23 条，工程演示由 1 条变为 0 条，其他学段不变。
- 标题为“路程、速度与时间：匀速直线运动”。仅覆盖同方向匀速直线运动：`s=vt`；`t>0` 时 `v=s/t`；`v>0` 时 `t=s/v`。速度为零时路程为 0；`s=0、v=0` 的 `0/0` 不能唯一反求时间；零时间的 `0/0` 不能反求速率。示例使用 m/s、s、m 且要求同单位，练习分别求路程、速度、时间；具体数值以实现为准。若 v 表示总路程/总时间的平均速率，该关系可用于总路程，但演示限恒速，不含变速/转弯。
- OpenStax [§2.2 Speed and Velocity](https://openstax.org/books/physics/pages/2-2-speed-and-velocity) 已核对平均速率定义，仅作数学方法参考；教育部课程 PDF 作背景，不作中国教材映射。记录为 `draft`、`lastReviewed=null`；学科审核、真实移动端和读屏验收待做。
- 类型检查通过；Vitest 48 个文件、271 项通过；Playwright Chromium 开发服务器和根路径生产预览各 49 项通过。`VITE_BASE_PATH=/ npm run build` 成功；入口 JS 533.65 kB（gzip 163.01 kB）、匀速动画块 2.87 kB（gzip 1.21 kB）、3D 块 891.51 kB（gzip 239.44 kB）；Zod 依赖注释提示及超过 500 kB 分块警告仍在。
- Cloudflare Pages Production 部署 ID `0fb84f20-ae6c-4bd9-b0d0-57792481dfc7`；正式站 https://mathphysics-3d.pages.dev 的 3 项 Chromium 验收通过，覆盖首页 38/23/0、草稿、公式、参数、零速边界、播放/暂停/重置、三题及错答反馈和 Hash 深链刷新。320/390 px 为桌面视口模拟，不等于真机触屏、读屏或学科审核。


## 上一批：串联与并联电路中的电流、电压关系

- 新增初中物理草稿 `junior-series-parallel-circuit`，阶段五由 3 项增至 4 项；当时结构化记录总数为 39（小学数学 23、初中数学 4、高中数学 2、初中物理 4、高中物理 6），工程演示 0 项。
- 只研究理想直流电源与两只条件不变的欧姆电阻，且仅能选纯串联或纯并联。串联使用 `Rₛ=R₁+R₂`、`I=I₁=I₂`、`U=U₁+U₂`；并联使用 `1/Rₚ=1/R₁+1/R₂`、`U=U₁=U₂`、`I=I₁+I₂`。动画可切换连接方式并调节电源电压及两个电阻，显示等效电阻、总电流、支路电压和电流；不含混联、非欧姆元件或电源/导线内阻。
- 默认 6 V、20 Ω 与 30 Ω：串联为 50 Ω、0.12 A、2.4 V 与 3.6 V；并联为 12 Ω、0.50 A，两支路各 6 V，电流分别为 0.30 A 和 0.20 A。含三道练习，全部记录仍为 `draft`、`lastReviewed=null`。
- 方法参考 [OpenStax College Physics 2e §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) 与 [§21.3](https://openstax.org/books/college-physics-2e/pages/21-3-kirchhoffs-rules)；义务教育课程标准仅作范围背景，未据此声称已核定教材年级或完成学科审核。
- 本批验收：`npm run typecheck` 通过；Vitest 50 个文件、282 项通过；Chromium 开发服务器及根路径生产预览各 52 项通过；`VITE_BASE_PATH=/ npm run build` 成功。构建入口 JS 539.49 kB（gzip 164.85 kB），串并联懒加载块 6.78 kB（gzip 1.98 kB）；3D 分块 891.51 kB（gzip 239.44 kB），仍有 Zod 源码注释提示和超过 500 kB 分块警告。
- 已部署 Cloudflare Pages Production 正式站 https://mathphysics-3d.pages.dev，deployment ID `071f1320-925d-4fe7-ae6e-8ad4912f2bfd`。线上 Playwright Chromium 3 项通过：首页 39/23、初中物理四项及新主题入口；草稿提示、公式、串并联切换、参数联动和计算读数；三道练习、320 px 桌面视口模拟及 Hash 深链刷新。CSS 视口模拟不代表真机触控或读屏；内容仍为 `draft`、`lastReviewed=null`，未完成人工学科审核。

## 上一批：浮力与阿基米德原理

- 新增初中物理草稿 `junior-archimedes-buoyancy`，本批阶段五由 4 项增至 5 项；该批验收时结构化记录总数为 40（小学数学 23、初中数学 4、高中数学 2、初中物理 5、高中物理 6），工程演示 0 项。
- 公式为 `F浮=G排=m排g=ρ液gV排`；记录使用 SI 单位，动画体积控件以 L 输入并换算为 m³，固定 `g=9.8 m/s²`。动画只展示随浸入比例变化的排开液体体积和浮力，不模拟自由落体、不判断浮沉平衡、不扩展液体压强整章。
- 动画参数为液体密度 `500–1500 kg/m³`（步长 100，初值 1000）和完全浸没体积 `0.5–5 L`（步长 0.5，初值 2）；示例为 `ρ液=1000 kg/m³、V排=2.0 L=0.0020 m³`，得到 `F浮=19.6 N`。三道练习答案为 `29.4 N、19.6 N、5.88 N`。记录保持 `reviewStatus: draft`、`lastReviewed: null`，尚未完成学科审核。
- 方法依据 [OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)，仅作概念/方法参考，不代表中国教材年级映射或专家审签。
- 本批本地验收：`npm run typecheck` 通过；Vitest 50 个文件、284 项通过；Chromium 开发服务器及根路径生产预览各 55 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 544.01 kB（gzip 166.30 kB），浮力懒加载块 4.93 kB（gzip 1.86 kB）；仍有 Zod 注释及大分块警告。随后该主题已随前序批次部署至 Cloudflare Pages 正式站并推送到公开 `main`，线上 55 项浏览器验收通过；本地自动化和桌面窄屏模拟不替代真机触控、读屏或学科审核。

## 上一批：液体内部压强与深度关系

- 新增初中物理草稿 `junior-liquid-pressure`，阶段五增至 6 项；当前共 41 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 6、高中物理 6），工程演示 0 项。
- 明确区分 `Δp=ρgh`（相对自由液面由液柱产生的压强增量/表压）与 `p=p₀+ρgh`（含液面处外部压强的总压强）；仅适用于静止、密度均匀液体和恒定近地重力。深度从自由液面竖直向下量取；同种静止液体同一水平深度压强相同，与容器形状无关。
- 专属懒加载 SVG 参数：密度 `500–1500 kg/m³`（步长 100，默认 1000）、深度 `0–10 m`（步长 0.5，默认 5），固定 `g=9.8 m/s²`。默认液柱压强增量为 `49,000 Pa`；三道练习答案为 `39,200 Pa、23,520 Pa、29,400 Pa`。示意容器和压力条不表示实际容器尺寸或绝对压强比例。
- 方法来源：[OpenStax College Physics 2e §11.4](https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid) 与 [University Physics Volume 1 §14.1](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure)，仅作物理关系参考，不代表中国教材映射或学科专家审签；记录保持 `reviewStatus: draft`、`lastReviewed: null`。
- 本地验收：严格类型检查通过；Vitest 51 个文件、290 项通过；Chromium 开发服务器与根路径生产预览各 58 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 548.82 kB（gzip 167.59 kB），压强动画懒加载块 5.35 kB（gzip 1.89 kB）；仍有 Zod 依赖注释提示和长方体 3D 分块 891.51 kB（gzip 239.44 kB）的体积警告。生产预览命令亦显式设置 `VITE_BASE_PATH=/`，以避免仓库子路径重定向导致的资源 404。Cloudflare Pages 正式部署 ID `4fcdf514-3e9d-4670-adf0-4a8d88cd961c`，正式域名 Chromium 浏览器验收 58 项通过；桌面 Chromium 视口模拟不等同真机触屏、读屏或学科审核。

## 历史批次：小数乘整数

- 首版新增小学数学草稿 `primary-decimal-times-integer`，将 `x=(10a+b)/100` 化为整数个百分之一，计算 `P=nx=n(10a+b)/100` 后按位值重组；首版动画当时仅选择 `x=0.00–0.99`、`n=0–9`，默认 `0.24×3=0.72`，端点 `0.99×9=8.91`，含零乘数与保留末尾零示例。三道练习答案为 `0.72、1.52、0.45`。这些是初版历史范围，后续带整数部分扩展见本阶段二续批；一般公式不受动画端点限制。
- [OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations) 与 [Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7) 仅供运算与位值图示方法参考；中国年级、教材映射待核。记录 `reviewStatus=draft`，`lastReviewed=null`，尚未学科审核。
- 本地验证：严格类型检查通过；Vitest 46 个文件、263 项通过；Chromium 开发服务器及根路径生产预览各 46 项通过。新增浏览器检查涵盖首页 38/22、草稿、公式渲染、默认值、最大值、零乘数、进度、播放/暂停/重置、三道练习和 Hash 刷新；320/390 px 是桌面视口模拟，并非真机触屏或读屏验收。根路径 `VITE_BASE_PATH=/ npm run build` 成功，入口 JS 531.48 kB（gzip 162.35 kB），动画懒加载块 5.96 kB（gzip 2.13 kB）；仍有 Zod 注释与超过 500 kB 分块警告。
- 本批原记录“正式部署与线上核验待完成，尚未推送”已过时：该历史批次已正式部署并已推送，提交 `fd9b83c`；线上通过，部署 ID 未记录。匀速直线运动批次的部署结果见其历史记录。

## 上一批：杠杆平衡条件与力臂

- 新增初中物理草稿 `junior-lever-balance`；阶段五由 6 项增至 7 项，结构化记录总数由 41 增至 42：小学数学 23、初中数学 4、高中数学 2、初中物理 7、高中物理 6；工程演示 0 项。
- 范围限定为水平刚性无质量杠杆、固定支点和支点两侧竖直向下的力。力臂是支点到力作用线的最短垂直距离；逆时针取正，`τ净=F₁l₁−F₂l₂`，转动平衡时 `τ净=0`，即 `F₁l₁=F₂l₂`。理想支点支持力 `R=F₁+F₂`；不模拟杠杆质量、摩擦、斜向力或真实转动动力学，非平衡只显示趋势。
- 独立懒加载 SVG 使用左右力 0–50 N（步长 5 N）及力臂 0.5–2.5 m（步长 0.5 m）；默认两侧力矩均为 30 N·m、净力矩为 0，支点支持力为 50 N。配有公式推导、一个示例和三道练习，所有记录继续保持 `draft`、`lastReviewed=null`。
- 公式方法参考 [OpenStax College Physics 2e §9.2](https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium)；仅作力矩和转动平衡关系核对，不代表中国教材映射或学科专家审核。
- 本批本地验证：严格类型检查通过；Vitest 51 个文件、295 项通过；Chromium 开发服务器及根路径生产预览各 61 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 554.39 kB（gzip 169.39 kB），杠杆动画懒加载块 6.88 kB（gzip 2.44 kB）；Zod 源码注释提示和长方体 3D 懒加载分块 891.51 kB（gzip 239.44 kB）警告仍存在。已部署至 Cloudflare Pages Production（项目总览显示 Production `08f5e775`），提交 `f6a8df1` 已推送 `main`；本地/线上自动化验收状态与学科审核仍分别按记录保留。


## 历史批次：恒力与直线位移同向时的机械功

- 历史批次新增初中物理草稿 `junior-mechanical-work`；阶段五由 7 项增至 8 项，结构化记录总数由 42 增至 43：小学数学 23、初中数学 4、高中数学 2、初中物理 8、高中物理 6；工程演示 0 项。
- 范围限定为单个恒力，`F≥0`、`s≥0`；二者非零时力与直线位移同向，使用 `W=Fs`。`0 N` 或 `0 m` 时均得 `0 J`；该力的功不一定等于净功或动能变化。`1 J=1 N·m`，但力矩也使用 `N·m`，不能将两者混同。
- 专属 SVG 参数为 `F=0–50 N`（步长 5）和目标位移 `0–10 m`（步长 1），默认 `20 N`、`5 m`，总功 `100 J`。进度表示位移百分比，不表示时间或动力学；零目标位移时起终点重合；图示按总位移归一化，不是统一比例尺。三道练习答案为 `48、0、500`。
- 不扩展非同向力、变力、功率或净功。方法参考 [OpenStax College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)，仅作通用方法核对，不代表中国课程年级、教材映射或学科审核。
- 该历史批次的自动化检查、构建、部署与线上验收结果仅属于历史快照，不代表当前批次。


## 历史批次：恒力与直线位移同向时的区间平均机械功率

- 新增初中物理草稿 `junior-mechanical-power`；阶段五由 8 项增至 9 项，结构化记录总数由 43 增至 44：小学数学 23、初中数学 4、高中数学 2、初中物理 9、高中物理 6；工程演示 0 项。
- 研究单个恒力在一段直线位移中的区间平均机械功率：`W=Fs`，`P_avg=W/Δt=Fs/Δt`。非零 `F`、`s` 平行且同向，`Δt>0`；`F=0` 或 `s=0` 时功及功率为 0，方向未定义。所选力的平均功率不自动等于净功率或动能变化率。
- 专属懒加载 SVG 与计算模型参数为 `F=0–50 N`、`s=0–10 m`、`Δt=1–10 s`；默认 `20 N、5 m、10 s` 得 `100 J、10 W`。进度表示讲解步骤，不表示物理时间。练习答案为 `6、40、250 W`。
- 方法来源为 [OpenStax College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition)、[§7.7](https://openstax.org/books/college-physics-2e/pages/7-7-power) 与 [University Physics Volume 1 §7.4](https://openstax.org/books/university-physics-volume-1/pages/7-4-power)，仅作通用关系核验；课程教材与学科尚未审核。
- 本批本地类型检查、55 个测试文件的 314 项单测、根路径生产构建，以及开发版和生产预览各 67 项 Chromium 浏览器验收已通过。构建仍有依赖注释及大分块提示（入口 JS 562.94 kB、三维块 891.51 kB，新动画块 4.65 kB，均为压缩前体积）。自动化结果不代表真机触屏、读屏或学科审核；仍为 `draft`、`lastReviewed=null`。
- 该批已部署正式站并通过 67 项线上浏览器验收，代码已推送公开 `main`（提交 `86cbc27`）；部署 ID 未记录。

## 上一批：斜面提升中的机械效率

- 新增初中物理草稿 `junior-mechanical-efficiency`；初中物理增至 10 项，结构化记录共 45 项。限定固定直斜面上的匀速提升：`F=Gh/s+R`、`W_in=Fs`、`W_useful=Gh`、`W_loss=Rs`、`η=W_useful/W_in×100%`；`R` 是恒定等效沿斜面阻力，而非摩擦系数，不将损耗归因于单一能量形式。`R=0` 的 100% 是理想无损边界。
- 独立懒加载 SVG 的默认 `G=30 N、h=2 m、s=5 m、R=5 N` 得 `F=17 N、W_in=85 J、W_useful=60 J、W_loss=25 J、η≈70.59%`；练习答案 `80、100、66.67`。播放进度为讲解步骤而非物理时间；参数范围和来源见内容覆盖文档。记录保持 `draft`、`lastReviewed=null`，教材映射与学科审核待完成。
- 本地验收：严格类型检查通过；Vitest 57 个文件、321 项通过；Chromium 开发服务器及根路径生产预览各 70 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 569.42 kB（gzip 173.90 kB），新动画块 7.50 kB（gzip 3.02 kB）；仍有 Zod 注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）警告。自动化不等同真机触控、读屏或学科审核。
- 已部署 Cloudflare Pages Production 正式站 https://mathphysics-3d.pages.dev，部署 ID `8679ef0b-a7e6-466f-bae3-face113059c9`；正式域名 Chromium 浏览器验收 70 项通过，包括首页 45 条、初中物理十项、草稿标记、公式、默认读数、参数边界、讲解进度和三道练习。320/390 px 是桌面视口模拟，不代表真机触控或读屏验收。

## 上一批：动滑轮的省力与距离关系

- 上一批新增初中物理草稿 `junior-movable-pulley`；初中物理增至 11 项，结构化记录共 46 项（小学数学 23、初中数学 4、高中数学 2、初中物理 11、高中物理 6），工程演示 0 项。记录保持 `reviewStatus: 'draft'`、`lastReviewed: null`。
- 范围限定为一个理想动滑轮由两段近似竖直、平行的绳支撑负载；示意中的定滑轮只改变自由端方向。假设轻且不可伸长的绳、无质量无摩擦滑轮、负载匀速提升，不含起停过程、滑轮自重和真实损耗。由 `2T=G` 得 `F=T=G/2`；绳长不变给出 `s_rope=2h`；`W_in=F(2h)=Gh=W_useful`，所以理想效率为 100%。
- 专属懒加载 SVG 与独立边界检查模型实时联动负载重力和提升高度；默认 `G=40 N、h=0.6 m`，读数 `F=20 N、s_rope=1.2 m、W_in=W_useful=24 J、η=100%`。播放进度仅表示讲解/目标提升比例，不代表物理时间或实测轨迹；力箭头仅示方向。三道练习覆盖拉力、绳端距离和理想效率。
- OpenStax [Physics §9.3 Simple Machines](https://openstax.org/books/physics/pages/9-3-simple-machines) 与 [College Physics 2e §9.5 Simple Machines](https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines) 仅作支撑绳段数、理想机械优势和力—距离交换的通用方法参考；不作中国教材映射或学科审核。
- 上一批本地验收：严格类型检查通过；Vitest 60 个文件、330 项通过；Chromium 开发服务器及根路径生产预览各 73 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 575.32 kB（gzip 175.43 kB），动滑轮懒加载块 7.97 kB（gzip 2.98 kB）。构建仍有 Zod 依赖注释提示及 3D 分块 891.51 kB 的体积警告。Cloudflare Pages Production 部署 ID `6f46fc41-ae4d-4fb6-b867-67a3b650e1c0`；正式域名全部 73 项 Chromium 浏览器验收通过，涵盖首页计数、新主题交互、参数边界、公式、三道练习、键盘横向查看与 Hash 刷新。自动化及桌面视口模拟不等同真机触控、读屏或学科审核。

## 上一批：固体压强与受力面积

- 上一批新增初中物理草稿 `junior-solid-pressure`；初中物理增至 12 项，结构化记录共 47 项（小学数学 23、初中数学 4、高中数学 2、初中物理 12、高中物理 6），工程演示 0 项。记录为 `reviewStatus: 'draft'`、`lastReviewed: null`。
- 范围限定平均压强 `p=F⊥/S`，其中 `F⊥` 为接触面法向合压力大小、`S` 为实际接触面积；`1 cm²=10⁻⁴ m²`，`1 Pa=1 N/m²`。仅在静止水平支承且无其他竖直外力/加速度时，支持力大小等于重力；不推广为一般受力等式，也不模拟局部压强分布。
- 专属懒加载 SVG 与 `src/lib/solidPressure.ts` 纯计算模型联动；参数 `F⊥=20–100 N`、`S=10–100 cm²`，默认 `60 N、20 cm²→30,000 Pa`，并比较同力下面积加倍时压强减半。含推导、示例、三道练习及固体压强/液体压强关联。
- 公式方法来源已核对：[OpenStax College Physics 2e §11.3](https://openstax.org/books/college-physics-2e/pages/11-3-pressure) 与 [University Physics Volume 1 §14.1](https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure)；教育部课程标准仅作范围背景。来源不代表中国教材映射或学科审核。
- 上一批本地验收：`npm run typecheck` 通过；Vitest 62 个文件、337 项通过；Chromium 开发服务器和根路径生产预览各 76 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 580.10 kB（gzip 176.66 kB），固体压强懒加载块 6.10 kB（gzip 2.35 kB）；构建仍提示 Zod 依赖注释及 3D 分块 891.51 kB 的体积警告。已部署至 Cloudflare Pages Production（`262fadb1`），正式站 Chromium 线上验收 76 项通过；自动化不等同真机触控、读屏或学科审核。正式发布后发现公式卡片单位排版异常，已将卡片精简为核心公式，补充精确公式与 MathML 分数回归断言，重新完成本地和线上完整验收并发布修正版。

## 上一批：物体的浮沉条件

- 新增初中物理草稿 `junior-object-buoyancy-condition`；阶段五由 12 项增至 13 项，结构化记录总数由 47 增至 48（小学数学 23、初中数学 4、高中数学 2、初中物理 13、高中物理 6），工程演示 0 项。记录保持 `reviewStatus: 'draft'`、`lastReviewed: null`。
- 范围限定为均匀、不可渗液实体完全浸没于均匀静止液体、不接触容器且从静止释放；只判断释放瞬间的浮力、物重、合力和初始加速度方向，不模拟后续运动、阻力、漂浮体积或最终平衡。向上取正，`V排=V`、`F浮=ρ液gV`、`G=ρ物gV`、`F合=(ρ液−ρ物)gV`，固定 `g=9.8 m/s²`。
- 默认 `ρ液=1000 kg/m³、ρ物=800 kg/m³、V=2 L=0.002 m³`，得 `F浮=19.60 N、G=15.68 N、F合=+3.92 N`，只表示释放瞬间向上的初始加速度。动画参数密度各为 `500–1500 kg/m³`（步长 100），体积 `0.5–5 L`（步长 0.5），均为示例范围；含推导、例题、三道练习及独立懒加载 SVG。
- 方法交叉核对来源：[OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [OpenStax University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)。教育部课程标准仅作课程范围背景；来源不代表中国教材年级映射或学科审核。
- 本批本地验收：`npm run typecheck` 通过；Vitest 64 个文件、356 项通过；Chromium 开发服务器及根路径生产预览各 79 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 586.48 kB（gzip 178.18 kB），浮沉动画懒加载块 6.80 kB（gzip 2.53 kB）；仍有 Zod 依赖源码注释提示及 3D 分块 891.51 kB（gzip 239.44 kB）的体积警告。
- 首次上线后发现核心公式卡片裁切，已精简卡片公式、保留完整推导，并补充 320、390、1024 px 本地浏览器防裁切断言；修正版重新通过上述本地验收并发布至 Cloudflare Pages Production，部署 ID `064848b9-7807-4f74-91ac-76173780a451`。正式站浏览器实际抽查已确认修正后的公式卡、草稿提示、默认读数、参数联动、三道练习与 Hash 深链重新载入；终端访问正式域名间歇超时，不能认定全量线上 79 项通过。桌面视口模拟不等同真机触控、读屏或学科审核。


## 上一批：物体漂浮与悬浮的平衡条件

- 新增初中物理草稿 `junior-floating-equilibrium`，阶段五增至 14 项，结构化记录共 49 项（小学数学 23、初中数学 4、高中数学 2、初中物理 14、高中物理 6），工程演示 0 项。记录保持 `reviewStatus: 'draft'`、`lastReviewed: null`。
- 主题限均匀静止液体中无其他支撑的静态竖直受力；较轻物体展示部分浸没漂浮，等密度展示完全浸没中性浮力，物体更密时只作完全浸没受力比较，不模拟下沉、沉底或稳定性。使用 `F浮=G` 与 `V排/V物=ρ物/ρ液`。默认密度 `1000/600 kg/m³`、总体积 `2 L`，浸没 `60%`、排液 `1.20 L`、浮力和物重均为 `11.76 N`。含独立懒加载 SVG、纯计算模型、推导、示例与三道练习。
- 方法交叉核对来源：[OpenStax College Physics 2e §11.7](https://openstax.org/books/college-physics-2e/pages/11-7-archimedes-principle) 与 [OpenStax University Physics Volume 1 §14.4](https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy)。教育部课程标准只作范围背景；来源不代表具体教材映射或学科审核。
- 本批验收：`npm run typecheck` 通过；Vitest 66 个文件、365 项通过；Chromium 开发服务器与根路径生产预览各 82 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 592.37 kB（gzip 179.40 kB），漂浮平衡动画懒加载块 7.91 kB（gzip 2.90 kB）；构建仍提示 Zod 依赖注释及 3D 分块 891.51 kB（gzip 239.44 kB）的体积警告。
- 已部署 Cloudflare Pages Production（`c7023749-6a93-471d-a542-8cbca572e7b2`）；正式域名浏览器抽查确认 Hash 深链、公式、草稿提示、默认值及密度变化下漂浮、中性悬浮、无自由漂浮平衡三种状态。未执行全量线上测试；自动化不等同真机触控、读屏或学科审核。


## 上一批：连通器中的液面平衡

- 新增初中物理草稿 `junior-communicating-vessels`；阶段五增至 15 项，当前结构化记录共 50 项（小学数学 23、初中数学 4、高中数学 2、初中物理 15、高中物理 6），工程演示 0 项。记录为 `draft`，`lastReviewed=null`。
- 限定底部连通、同种静止均匀液体，且各自由面承受相同外压。使用 `Δp=ρgh`、`p=p₀+ρgh`；同一水平面 `pA=pB` 且相同 `p₀、ρ、g` 时推出 `hA=hB`。不模拟液体流动、毛细效应、不同液体或不同外压。
- 默认 `ρ=1000 kg/m³、h=2 m、g=9.8 m/s²`，表压增量 `19,600 Pa`；动画参数 `ρ=500–1500 kg/m³、h=0.5–4 m`。三道练习答案为 `1.5、23520、不能`。本批确切本地验收：`npm run typecheck` 通过；Vitest 68 个文件、378 项测试通过；Chromium 开发版及根路径生产预览各 85 项通过；`VITE_BASE_PATH=/ npm run build` 成功。构建入口 JS 为 597.94 kB（gzip 180.80 kB），连通器动画懒加载块为 6.94 kB（gzip 2.50 kB），3D 分块为 891.51 kB（gzip 239.44 kB）；仍有 Zod 源注释提示及大分块警告。Cloudflare Pages 项目 `mathphysics-3d` 已在 `main` 的 Production 环境部署，deployment ID `be571124-8c6c-4ab1-9f52-7bb0377f9217`，正式站地址为 https://mathphysics-3d.pages.dev。正式域名 3 项 Chromium Playwright 验收通过：首页显示 50 条总记录与 15 条初中物理，检查新主题草稿和公式、密度/深度参数联动、320 px 桌面视口模拟、三题练习以及 Hash 深链刷新。在线验收不等同真机触控、读屏或学科审核。
- 物理关系参考 [OpenStax §11.4](https://openstax.org/books/college-physics-2e/pages/11-4-variation-of-pressure-with-depth-in-a-fluid)、[Chapter 11 Conceptual Questions Q25](https://openstax.org/books/college-physics-2e/pages/11-conceptual-questions) 和 [UCSC Equilibrium Tubes](https://ucscphysicsdemo.sites.ucsc.edu/physics-5b6b-demos/equilibrium-tubes/)，不代表中国教材映射或学科审核。

## 上一批：直流电路中的电功率与电能

- 新增初中物理草稿 `junior-electric-power-energy`；阶段五增至 16 项，结构化记录共 51 项（小学数学 23、初中数学 4、高中数学 2、初中物理 16、高中物理 6），工程演示 0 项。记录为 `draft`，`lastReviewed=null`。
- 范围限定理想直流电源驱动一个稳态、阻值恒定的欧姆电阻：`I=U/R`、`P=UI`；只有在该欧姆电阻条件下，才可改写为 `P=I²R=U²/R`。恒定功率持续 `Δt` 时 `E=PΔt`；若功率随时间变化需积分，本演示不处理。时间滑块以分钟输入并换算为秒；`1 W=1 J/s`、`1 Wh=3600 J`、`1 kWh=3,600,000 J`。忽略导线/电源内阻、瞬态和温升，不把电阻发热结论推广到电动机等负载。
- 默认 `U=6 V、R=20 Ω、Δt=1 min=60 s`，得 `I=0.30 A、P=1.80 W、E=108 J=0.0300 Wh=0.0000300 kWh`。交互范围为 `U=1–12 V、R=10–60 Ω`（步长 5 Ω）、`Δt=1–10 min`；三道练习结果为 `0.40 A；4.80 W；576 J；0.160 Wh`、`7200 J；2.00 Wh；0.00200 kWh`、`0.30 A；1.80 W；1080 J；0.300 Wh；不能`。
- 关系参考 [OpenStax《College Physics 2e》§20.2 欧姆定律](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)、[§20.3 电阻与电阻率](https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity)、[§20.4 电功率与电能](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) 和 [《University Physics Volume 2》§9.5](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power)。教育部课标仅作范围背景，不据此确定固定年级/教材单元，也不代表学科审核。
- 本地验收：类型检查通过；Vitest 70 个文件、393 项通过；Playwright Chromium 开发服务器及根路径生产预览各 88 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 604.53 kB（gzip 182.72 kB），电功率动画懒加载块 5.66 kB（gzip 2.25 kB）；仍有 Zod 注释提示及 Three.js 3D 分块 891.51 kB（gzip 239.44 kB）体积警告。所有知识记录继续为草稿；自动化检查不等同真机触控、读屏或学科审核。
- Cloudflare Pages `mathphysics-3d` 正式生产环境（`main`）部署 ID `d7a7993f-e485-40df-a036-b9545d5320e6`；部署上传时工作区未提交，显示的旧提交号是上传元数据而非构建内容版本。正式域名 3 项 Chromium Playwright 验收通过：覆盖首页 51/16 计数、草稿及公式、默认值与参数联动、320 px 视口、三道练习和 Hash 深链刷新。自动化不等同真实设备、读屏或学科审核。

## 上一批：光的折射

- 新增初中物理草稿 `junior-refraction`“光的折射”；该批完成时结构化记录共 52 条：小学数学 23、初中数学 4、高中数学 2、初中物理 17、高中物理 6，工程演示 0。记录为 `draft`，`lastReviewed=null`；Cloudflare Pages Production 部署 ID `033178a0-ab9c-425c-911f-18402719eb28`。正式域名 `https://mathphysics-3d.pages.dev` 3 项 Chromium 测试通过，覆盖当时的首页 52/17 计数、草稿、公式、默认计算、参数更新、全反射边界、320 px 窄屏与三道练习。
- 范围限定为单平面、二维介质界面；折射率 `n1、n2=1–1.7`、步长 `0.001`，入射角交互范围 `0–89°`。角度均从法线量起，遵循 `n1 sinθ1=n2 sinθ2`。默认 `n1=1、n2=1.333、θ1=45°`，折射角约 `32.04°`。非零入射时高折射率介质靠近法线、低折射率介质远离法线。
- 从高折射率侧 `n1` 射向低折射率侧 `n2` 时，`sinθc=n2/n1`，即 `θc=arcsin(n2/n1)`；临界时是折射角 `θ2=90°`，不是临界角 `θc=90°`。玻璃 `1.5` 射向空气 `1.0` 的临界角约 `41.81°`。仅在 `n1 sinθ1/n2` 严格大于 1 时全反射；二维示意不画反射光，浮点判断使用小容差。模型不模拟透镜、色散或反射强度；进度表示讲解步骤，不表示真实时间。三道练习答案为 `22.03、48.59、0`，前两题按两位小数精确输入。
- 验收通过：严格类型检查；Vitest 72 个文件、403 项；完整 Playwright Chromium 开发版 91 项及根路径生产预览 91 项；折射主题线上定向测试 3 项。根路径构建入口 JS 608.94 kB（gzip 184.40 kB)，折射 SVG 懒加载块 5.21 kB（gzip 2.01 kB）；保留既有 Zod 注释提示及 3D 大分块警告。

## 上一批：平面镜成像的物像关系

- 上一批新增初中物理草稿 `junior-plane-mirror-image`，当时共 53 条结构化记录：小学数学 23、初中数学 4、高中数学 2、初中物理 18、高中物理 6，工程演示 0。记录保持 `reviewStatus: 'draft'`、`lastReviewed: null`；教材映射与学科审核仍未完成。
- 范围限定为理想平面镜前的直立物体，物距和像距沿垂直镜面方向测量。由镜面对称得到 `dᵢ=dₒ`、`hᵢ=hₒ`；像位于镜后，为正立、等大、不能投射到屏幕的虚像。真实反射光线始终留在镜前，镜后只画反向延长线；不模拟曲面镜、透镜、光强、视野、镜面误差或三维观察者位置，也不把“左右颠倒”作为物理结论。默认 `dₒ=1.5 m、hₒ=1.0 m`，像距/像高相同；三道练习答案为 `2、1.2、0.75`。
- 方法交叉核对：[OpenStax College Physics 2e §25.7](https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors) 与 [OpenStax Physics §16.1](https://openstax.org/books/physics/pages/16-1-reflection)。教育部课程标准仅作课程范围参照，不表示教材年级、版本映射或学科审核已完成。
- 本地验收通过：`npm run typecheck`；Vitest 74 个文件、421 项；完整 Chromium 开发版和根路径生产预览各 94 项；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 612.95 kB（gzip 185.63 kB），平面镜动画懒加载块 5.44 kB（gzip 1.96 kB）；保留 Zod 源码注释提示及 3D 大分块体积警告。自动化不等同真实手机触控、读屏或学科审核。
- Cloudflare Pages Production deployment ID `33f70a37-cb32-46b0-aae3-bb4fb7d4d78e`，正式站为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。正式站与本次部署别名 Chromium 实测通过：主页主题 Hash 路由与草稿提示、默认读数、参数端点反射光线、三道练习；两处均返回 HTTP 200，实际加载的入口 JS 与本地生产构建一致。


## 上一批：理想凸透镜成像——物体位于焦距内

- 新增初中物理草稿 `junior-converging-lens-virtual-image`；阶段五由 19 项增至 20 项，结构化记录总数由 54 项增至 55 项（小学数学 23、初中数学 4、高中数学 2、初中物理 20、高中物理 6），工程演示 0 项。记录保持 `draft`、`lastReviewed=null`。
- 仅研究空气中的理想薄凸透镜，且 `0<dₒ<f`。薄透镜公式 `1/f=1/dₒ+1/dᵢ`，放大率 `m=−dᵢ/dₒ`，像高 `hᵢ=mhₒ`；负像距代表物体同侧虚像，`m>1`、像高为正表示正立放大。默认 `f=1 m、dₒ=0.20 m、hₒ=1 m`，得 `dᵢ=−0.25 m、m=1.25、hᵢ=1.25 m`。焦点位置 `dₒ=f` 不属于有限像距解；发散透镜、厚透镜及像差不在模型范围。
- 新增独立懒加载 SVG，将透镜后的真实发散光线与在物体同侧汇交的反向延长线分开；交互范围 `f=0.5–1.0 m、dₒ=0.1–0.3 m、hₒ=0.5–2.0 m` 保证所有组合都位于焦距内。三道练习答案为 `−10、1.5、4`。参考 OpenStax《College Physics 2e》§25.6、《Physics》§16.3 和《University Physics Volume 3》§2.4，仅作物理方法核对，不作中国教材映射或专家审核。
- 本批验收：严格类型检查通过；Vitest 78 个文件、468 项通过；Chromium Playwright 开发服务器和根路径生产预览各 100 项通过；根路径构建入口 625.20 kB（gzip 188.57 kB），新增虚像动画块 7.63 kB（gzip 2.46 kB）。构建仍有 Zod 源码注释提示和 Three.js 大分块警告。
- Cloudflare Pages Production 已发布至 `https://mathphysics-3d.pages.dev`，部署 ID `96f30075-1509-4795-85e7-7739ad095a61`，分支 `main`。正式域名及部署别名的主题定向 Chromium 验收均通过，检查初中物理 20 项入口、草稿、焦内默认读数、真实光线/延长线几何、参数联动、320 px 布局及三道练习。自动化不代表真实设备、触控、读屏或学科审核。

## 上一批：理想凹透镜成虚像

- 新增初中物理草稿 `junior-diverging-lens-virtual-image`，阶段五由 20 项增至 21 项；结构化记录由 55 条增至 56 条：小学数学 23、初中数学 4、高中数学 2、初中物理 21、高中物理 6，工程演示 0。记录保持 `draft`、`lastReviewed=null`，课程年级映射与学科审核待完成。
- 只处理空气中的理想薄凹透镜：`f<0、dₒ>0、hₒ>0`；`dᵢ=fdₒ/(dₒ−f)<0`、`m=−dᵢ/dₒ=|f|/(dₒ+|f|)` 且 `0<m<1`，`hᵢ=mhₒ>0`。像位于物体同侧、透镜与物侧焦点之间，正立、缩小且不能直接投屏。有限正物距不可能满足 `dₒ=f`，因此没有该奇点。默认 `f=−1 m、dₒ=2 m、hₒ=1 m` 得 `dᵢ≈−0.67 m、m≈0.33、hᵢ≈0.33 m`；练习答案 `−5、0.5、1.5`。
- 独立懒加载 SVG 把透镜后真实发散光线与虚线反向延长线区分；控制范围 `f=−1.0…−0.5 m、dₒ=0.8…4.0 m、hₒ=0.5…2.0 m`，每组输入保持物理条件。方法与符号来源为 [OpenStax College Physics 2e §25.6](https://openstax.org/books/college-physics-2e/pages/25-6-image-formation-by-lenses)、[University Physics Volume 3 §2.4](https://openstax.org/books/university-physics-volume-3/pages/2-4-thin-lenses) 和 [UT Austin 薄透镜讲义](https://farside.ph.utexas.edu/teaching/316/lectures/node141.html)，仅作物理关系参考，不作中国教材映射或专家审签。
- 本批验收：严格类型检查通过；Vitest 80 个文件、478 项通过；Chromium Playwright 开发服务器与根路径生产预览各 103 项通过；根路径构建入口 JS 631.96 kB（gzip 190.21 kB），凹透镜懒加载块 7.23 kB（gzip 2.56 kB）。Zod 依赖注释和 Three.js 大分块警告仍在。Cloudflare Pages Production 已部署，deployment ID `08c44af1-3827-4cc4-94ba-867258a975e0`；正式域名浏览器抽检确认首页 56/21、主题入口、草稿、默认读数和 320 px 无横向溢出。代码随后推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；测试与来源核对不等同真机、读屏或学科审核。


## 上一批：串联与并联组合的混联电路

- 新增初中物理草稿 `junior-mixed-series-parallel-circuit`；阶段五由 21 项增至 22 项，结构化记录由 56 条增至 57 条：小学数学 23、初中数学 4、高中数学 2、初中物理 22、高中物理 6，工程演示 0。记录保持 `draft`、`lastReviewed=null`，教材版本、年级映射及学科审核待完成。
- 范围严格限定为理想稳态直流 `R₁+(R₂∥R₃)`：`R₂、R₃` 共用一对节点，`R₁` 与该并联组合串联。先求 `R₂₃=(1/R₂+1/R₃)⁻¹`，再求 `R_eq=R₁+R₂₃` 和 `I=U/R_eq`；`I=I₁=I₂+I₃`、`U=U₁+U₂₃`。默认 `12 V、20 Ω、30 Ω、60 Ω` 得 `20 Ω、40 Ω、0.30 A、6 V、0.20 A、0.10 A`。不扩展到任意网状/桥式网络、非欧姆元件、内阻、温升或开关暂态。参考 [OpenStax College Physics 2e §21.1](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) 与[第 21 章总结](https://openstax.org/books/college-physics-2e/pages/21-section-summary)，仅作通用关系与方法核对。
- 本地验收通过：严格 TypeScript 检查；Vitest 83 个文件、493 项；Chromium Playwright 开发服务器与根路径生产预览各 107 项；根路径构建入口 JS 639.18 kB（gzip 192.27 kB），混联动画懒加载块 6.58 kB（gzip 2.30 kB）。构建仍有 Three.js 3D 分块 891.51 kB 的体积警告。
- Cloudflare Pages Production 已部署，deployment ID `9d613b3f-52fa-487d-aa7d-0366c74615e4`，Source `6da3dc5`、branch `main`；实现提交 `6da3dc5` 已推送并核验于公开仓库 `sincalaway/MathPhysics-3D` 的 `main`；[部署别名](https://9d613b3f.mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit)；[混联电路主题](https://mathphysics-3d.pages.dev/#/topic/junior-mixed-series-parallel-circuit) 已上线。正式域名和部署别名各 4 项主题定向 Chromium 检查通过，覆盖首页 57/22、入口、草稿、默认读数、参数联动、320 px、三道练习和 Hash 深链刷新。自动化不等于真机触控、读屏或学科审核。

## 上一批：焦耳定律与电流的热效应

- 新增初中物理草稿 `junior-joule-heating`；阶段五由 22 项增至 23 项，结构化记录由 57 条增至 58 条：小学数学 23、初中数学 4、高中数学 2、初中物理 23、高中物理 6，工程演示 0。记录保持 `draft`、`lastReviewed=null`，教材版本、年级映射及学科审核待完成。
- 模型只处理理想稳态直流通过一只恒定欧姆电阻。`P=I²R` 适用于该电阻；当 `I、R` 在区间内恒定时，由 `Q=PΔt` 得 `Q=I²RΔt`。若电流或电阻随时间变化，一般关系为 `Q=∫I(t)²R(t)dt`，但时变情形不在动画范围。默认 `I=0.50 A、R=20 Ω、Δt=60 s` 得 `P=5.00 W、Q=300 J=0.0833 Wh`。温升、热容量、散热、交流、开关暂态及一般电器均不模拟。
- 方法来源为 [OpenStax College Physics 2e §20.4](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy)、[§20.3](https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity) 与[第 20 章总结](https://openstax.org/books/college-physics-2e/pages/20-section-summary)。§20.4 的电阻功率和恒功率能量关系用于推导本模型公式；不把 `Q=I²RΔt` 扩展到任意负载。
- 本地验收通过：严格 TypeScript 检查；Vitest 86 个文件、508 项；Chromium Playwright 开发服务器和根路径生产预览各 110 项；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 644.34 kB（gzip 193.90 kB），焦耳热动画懒加载块 5.75 kB（gzip 2.31 kB）。仍有 Three.js 3D 分块 891.51 kB 的体积警告。
- Cloudflare Pages `mathphysics-3d` Production 已部署，deployment ID `6a050d42-da24-40cc-861c-a7a602eb3388`，分支 `main`；正式域名为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，部署别名为 [6a050d42.mathphysics-3d.pages.dev](https://6a050d42.mathphysics-3d.pages.dev)。正式域名与部署别名各 3 项主题定向 Chromium 验收通过，涵盖首页 58/23 计数、草稿入口、默认与联动读数、320 px 窄屏、零值、三道练习及 Hash 深链刷新。自动化不代表真实设备触控、读屏、教材映射或学科审核。

## 上一批：比热容与温度变化

- 新增初中物理草稿 `junior-specific-heat-temperature-change`；阶段五由 23 项增至 24 项，结构化记录由 58 条增至 59 条：小学数学 23、初中数学 4、高中数学 2、初中物理 24、高中物理 6，工程演示 0。记录保持 `draft`、`lastReviewed=null`；具体年级、教材版本和学科审核待核。
- 模型采用 `Q=mcΔT`，仅讨论单一均匀物质、固定物态、`c` 在所选范围内近似恒定、吸热升温 (`ΔT≥0`) 且无其他能量交换；`Q` 表示传入物体的能量。默认 `0.50 kg` 水升高 `50°C`，取 `c≈4184 J/(kg·°C)`，得 `104,600 J=104.6 kJ`；铜示例取 `c≈385 J/(kg·°C)`。不模拟相变/潜热、做功、混合与量热、散热或温度分布。
- 方法与近似物性值来源为 [USGS：Specific Heat Capacity and Water](https://www.usgs.gov/water-science-school/science/specific-heat-capacity-and-water) 和 [SUNY Physics §14.2：Temperature Change and Heat Capacity](https://courses.lumenlearning.com/suny-physics/chapter/14-2-temperature-change-and-heat-capacity/)。来源仅作方法与材料数值核对，不证明中国教材年级映射或学科审核。
- 本地验收通过：严格 TypeScript 检查；Vitest 88 个文件、525 项；Chromium Playwright 开发服务器与根路径生产预览各 113 项；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 649.48 kB（gzip 195.64 kB），比热容动画懒加载块 5.80 kB（gzip 2.20 kB）。Three.js 3D 分块 891.51 kB 警告仍在。Cloudflare Pages `mathphysics-3d` Production deployment ID `7d848235-3a8f-41c8-9fcf-1e33c2aa473e`（branch `main`，Source `6434614`）；正式域名 [比热容主题](https://mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change) 与[部署别名](https://7d848235.mathphysics-3d.pages.dev/#/topic/junior-specific-heat-temperature-change)各 3 项 Chromium E2E 通过，两处 HTTP 200。覆盖首页 59/24、草稿提示、水/铜默认读数及联动、零温差、三道练习、320px 桌面视口模拟和 Hash 深链刷新。实现提交 `64346145fe2752230b3891a96fa33c2bd8427756` 已推送并核验于公开 `sincalaway/MathPhysics-3D` 的 `main`。自动化不等同真机触控、读屏、教材映射或学科审核。

## 历史批次：同种液体混合后的热平衡温度

- 新增初中物理草稿 `junior-thermal-equilibrium-mixing`；阶段五由 24 项增至 25 项，结构化记录由 59 条增至 60 条：小学数学 23、初中数学 4、高中数学 2、初中物理 25、高中物理 6，工程演示 0。记录保持 `draft`、`lastReviewed=null`；具体年级、教材版本和学科审核待核。
- 模型限定两份同种液态水在理想绝热条件下混合，比热容相同且近似恒定。由 `Q_h=Q_c` 和 `m_hc(T_h−T_f)=m_cc(T_f−T_c)` 得 `T_f=(m_hT_h+m_cT_c)/(m_h+m_c)`。默认 `m_h=0.20 kg、T_h=80°C、m_c=0.40 kg、T_c=20°C`，得 `T_f=40°C`，两侧热量各为 `33,472 J`。忽略杯壁热容量、环境散热、蒸发、相变及显著温变物性；模型与动画不模拟温度分布或真实传热时间。
- 方法与理想量热边界参考 [OpenStax University Physics Volume 2 §1.4](https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry) 和 [OpenStax Chemistry 2e §5.2](https://openstax.org/books/chemistry-2e/pages/5-2-calorimetry)，仅作物理方法核对，不代表中国教材年级映射或学科审核。
- 本地验收通过：严格 TypeScript 检查；Vitest 91 个文件、550 项通过；Chromium Playwright 开发服务器和根路径生产预览各 116 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 655.34 kB（gzip 197.24 kB），热平衡动画懒加载块 6.96 kB（gzip 2.48 kB）；Three.js 3D 大分块 891.51 kB 警告仍在。桌面 Chromium 视口模拟不等同真机触控、读屏或学科审核。
- Cloudflare Pages `mathphysics-3d` Production 已部署，deployment ID `23cb732c-8a10-4aa6-b4a8-c2f2536ba5dc`，branch `main`、Source `2977e4e`；实现提交 `2977e4e75bf4ee2ac282349dada3ecfe7a90e317` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。正式域名 [热平衡主题](https://mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing) 与[部署别名](https://23cb732c.mathphysics-3d.pages.dev/#/topic/junior-thermal-equilibrium-mixing)均返回 HTTP 200，入口 JS 与本地生产构建一致；两处各 3 项 Chromium 专项测试通过，覆盖首页 60/25、草稿、公式、默认值、质量联动、320 px 桌面视口、三道练习和 Hash 深链刷新。上述自动化不等同真机触控、读屏、教材映射或学科审核。


## 上一批：冰在熔点熔化时的潜热

新增初中物理草稿 `junior-latent-heat-of-fusion`，阶段五由 25 项增至 26 项；该批完成时共有 61 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 26、高中物理 6），工程演示 0 项。模型仅描述标准大气压下初始 0°C 纯冰熔化：`Q=m_melt L_f`、`L_f=334000 J/kg`，默认 `m=0.50 kg`，全熔 167,000 J；冰水共存与刚好全熔时温度均为 0°C。播放进度表示熔化分数而非时间，不覆盖低温升温、全熔后升温、混合、热损耗或真实熔化速率。来源：[OpenStax Physics §11.3](https://openstax.org/books/physics/pages/11-3-phase-change-and-latent-heat)、[University Physics Volume 2 §1.5](https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes)、[College Physics 2e §14.3](https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat)。教材映射和学科审核待核，记录继续为 `draft`、`lastReviewed=null`。

验收：严格类型检查通过；Vitest 94 个文件/571 项通过；Chromium 开发服务器和根路径生产预览各 119 项通过；根路径构建入口 JS 659.74 kB（gzip 198.50 kB），潜热动画块 4.84 kB（gzip 1.75 kB）。仍有 Zod 依赖注释提示及 Three.js 大分块警告。Cloudflare Pages Production 部署 ID `6b4bd867-be00-4705-9f8d-6bffb01cf0ef`，正式站与部署别名各 3 项主题 Chromium E2E 通过，首页与入口 JS 均为 HTTP 200；部署别名为 https://6b4bd867.mathphysics-3d.pages.dev。实现提交 `ed29e2d78af8788a51ce2ac461aa4099e8ca004b` 已推送公开 `main`。


## 上一批：固体的线膨胀与温度变化

- 新增初中物理草稿 `junior-linear-thermal-expansion`，阶段五由 26 项增至 27 项，结构化记录由 61 条增至 62 条；初中物理 27 项。记录保持 `draft`、`lastReviewed=null`，年级/教材映射与学科审核待完成。
- 使用小温差近似 `ΔL=αL₀ΔT` 和 `L=L₀+ΔL`，仅覆盖均匀、近似各向同性、未受约束的固体一维自由伸缩。铁、铜、铝系数 12、17、25 ×10⁻⁶/°C 标为代表值；默认 2.000 m 铝杆升温 40°C，伸长约 2.000 mm。动画夸大长度变化并说明不按比例，进度不代表真实时间；不模拟约束热应力、非均匀温度、相变、永久形变或体积膨胀。方法来源：[OpenStax University Physics Volume 2 §1.3](https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion)、[UCF 可读表格镜像](https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/thermal-expansion/)和[HyperPhysics 系数表](https://hyperphysics.phy-astr.gsu.edu/hbase/Tables/thexp.html)。
- 本批验收：严格 TypeScript 检查通过；Vitest 96 个文件、592 项通过；Chromium 开发服务器与根路径生产预览各 122 项通过。根路径构建入口 JS 665.19 kB（gzip 200.40 kB），线膨胀动画懒加载块 5.30 kB（gzip 2.02 kB）；仍有 Zod 依赖源码注释提示与 Three.js 大分块警告。自动化和桌面视口模拟不替代真机触控、读屏或学科审核。

## 上一批：弹簧弹力与伸长量——胡克定律

- 上一批新增初中物理草稿 `junior-hookes-law`，阶段五由 27 项增至 28 项，结构化记录由 62 条增至 63 条；初中物理共 28 项。记录保持 `draft`、`lastReviewed=null`，年级/教材映射和学科审核待核。
- 使用 `Fₛ=−kx`，向右为正；仅研究单根理想弹簧的一维静态恢复力及小形变线性弹性区。默认 `k=40 N/m、x=+0.050 m`，恢复力 `−2.0 N`。进度只逐步显示位移，不代表振荡时间；不模拟速度、加速度、阻尼、弹性势能、非线性响应或永久形变。
- 方法来源：[OpenStax《College Physics 2e》§5.3](https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain) 用于线性弹性范围，[OpenStax《Physics》§5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion) 用于弹簧恢复力符号 `F=−kx`。来源只作概念核对，不表示中国教材映射或学科审核。
- 上一批本地验收通过：严格 TypeScript 检查，Vitest 97 个文件/606 项，根路径生产预览 Chromium E2E 125/125；根路径构建入口 670.06 kB（gzip 201.92 kB），胡克定律懒加载块 6.19 kB（gzip 2.31 kB）。构建仅有 Zod 注释位置及超过 500 kB 分块警告；实现提交 `a5f52d39787bd8fd4934a5963d9d6521df585537` 已推送至公开 main；Cloudflare Pages Production 部署 ID `5f05fe81-3a5a-4b4a-9e04-7d7723565265`（分支 main）。正式域名与部署别名上的专属 Chromium E2E 各 3/3 通过。新主题仍为草稿。

## 上一批：弹簧弹性势能

- 新增初中物理草稿 `junior-spring-elastic-potential-energy`；阶段五由 28 项增至 29 项，结构化记录由 63 条增至 64 条：小学数学 23、初中数学 4、高中数学 2、初中物理 29、高中物理 6，工程演示 0 项。记录保持 `draft`、`lastReviewed=null`，教材年级映射和学科审核待核。
- 主题边界为弹簧弹性势能 `Uₛ=½kx²`，以及 `ΔUₛ=½k(x_f²−x_i²)=−Wₛ`；未形变处为势能零点。默认 `k=40 N/m、x=+0.050 m` 时 `Uₛ=0.050 J`；`x=−0.050 m` 时同样为 `0.050 J`。外力功等于势能增加仅在准静态、无耗散且动能变化可忽略时成立，不扩展到振荡动力学、阻尼、非线性弹簧或永久形变。
- 配有专属懒加载 SVG、公式推导、数值示例和三道练习。一般关系参考 [OpenStax《College Physics 2e》§7.4](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy) 与 [《University Physics Volume 1》§8.1](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system)，仅作物理关系核对，不代表中国教材年级映射或学科审核。
- 本批本地验收通过：`npm run typecheck`；Vitest 99 个文件/623 项；根路径生产预览 Chromium E2E 128/128。构建入口 676.33 kB（gzip 203.59 kB），动画块 6.72 kB（gzip 2.47 kB）；保留 Zod/Three.js 既有警告。提交 `ca70388b79223b438a7463ea34f79ec858981eb7` 已推送公开 `main` 并部署 Cloudflare Pages Production（ID `c8f60edb-2a25-4b95-8cc7-421131f1a5ce`；[部署别名](https://c8f60edb.mathphysics-3d.pages.dev)；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)）。正式域名和部署别名均通过线上 Chromium 专项验收，覆盖首页 64 条计数、草稿状态、默认功/势能读数、三道练习和 320 px 无横向溢出。

## 上一批：声音的波速、频率与波长

- 新增初中物理草稿 `junior-sound-wave-speed-frequency-wavelength`；阶段五由 30 项增至 31 项，结构化记录由 65 条增至 66 条：小学数学 23、初中数学 4、高中数学 2、初中物理 31、高中物理 6，工程演示 0 项。记录保持 `draft`、`lastReviewed=null`，年级与教材映射、学科审核待核。
- 用一个周期传播一个波长 `v=λ/T`，结合 `f=1/T` 推导 `v=fλ`，并可反求 `λ=v/f`、`f=v/λ`。空气约 20°C 代表速度 `343 m/s` 与默认声源频率 `500 Hz` 得 `0.686 m`；约 20°C 淡水代表速度 `1480 m/s`、相同频率得 `2.960 m`。固定介质模型中把波速近似视为常量；`200–1000 Hz` 仅为交互范围，未模拟频散、声强、衰减、反射或完整介质边界过程。来源：[OpenStax College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength)、[§16.9](https://openstax.org/books/college-physics-2e/pages/16-9-waves) 与 [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)，只核对波动关系与定义，不代表中国教材映射或学科审核。
- 独立懒加载纵波 SVG 以点阵疏密和相邻压缩区表示波长，不画成上下振动曲线；进度切换讲解步骤而非实际传播时间。三道练习答案 `1.715 m、700 Hz、1.480 m`。
- 本批本地验收通过：严格 TypeScript 检查；Vitest 103 个文件/658 项；根路径生产预览 Chromium 专项 E2E 3/3，覆盖介质和频率联动、三道练习、320 px 无横向溢出和 Hash 深链刷新。根路径构建入口 JS 686.64 kB（gzip 206.92 kB），动画懒加载块 4.92 kB（gzip 2.03 kB）；保留 Zod 注释提示及 Three.js 大分块警告。Cloudflare Pages Production 已部署至 `main`，部署 ID `48384af3-61c6-427d-8600-69c452c871e2`，源提交 `63a4729142c885f2ca42b4bf6c4fc8bc63b21772`（[部署别名](https://48384af3.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)）。正式域名和部署别名的线上 Chromium 专项验收各 3/3 通过，覆盖首页 66/31 计数、草稿状态、默认 `343 m/s / 500 Hz / 0.686 m` 读数、三道练习、320 px 无横向溢出及 Hash 深链刷新；两处首页均返回 HTTP 200。

## 上一批：声音强度与分贝——距离平方反比

- 新增初中物理草稿 `junior-sound-intensity-level`；阶段五由 31 项增至 32 项，结构化记录由 66 条增至 67 条：小学数学 23、初中数学 4、高中数学 2、初中物理 32、高中物理 6，工程演示 0 项。主题保持 `draft`、`lastReviewed=null`，年级与教材映射、学科审核待核。
- 在稳定、恒功率、各向同性理想点声源自由场的假设下，使用 `I=P/(4πr²)` 和 `β=10log₁₀(I/I₀)`，其中 `I₀=1.0×10⁻¹² W/m²`。默认 1.00 m 处 60.0 dB 对应 `1.00×10⁻⁶ W/m²`；距离加倍后为 `2.50×10⁻⁷ W/m²`、53.98 dB，声强级下降约 6.02 dB。声强级不等同声压级或主观响度。
- 独立懒加载 SVG 展示理想球面扩散和联动读数，纯计算模型有边界与非法输入检查；三道练习答案与 OpenStax 来源、明确的非模拟范围记在[内容覆盖](docs/CONTENT-COVERAGE.md)及[公式审查](docs/FORMULA-REVIEW.md)。

- 本地验收通过：TypeScript 构建检查、Vitest 105 个文件/674 项、根路径 Vite Production 构建和根路径生产预览 Chromium E2E 3/3；首页 67/32 计数、默认读数、距离加倍关系、三道练习、Hash 深链和 320 px 无溢出均通过。入口 JS 692.92 kB（gzip 208.92 kB），声强动画块 5.26 kB（gzip 2.25 kB）；仍有依赖注释和 Three.js 大分块警告。Cloudflare Pages Production 部署 ID `5b641eb7-54f6-4330-a516-f4f9a5b0bf85`，源提交 `7f47d358`；[部署别名](https://5b641eb7.mathphysics-3d.pages.dev)与[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)线上 Chromium 专项验收各 3/3。
## 上一批：回声测距——声音往返时间与距离

- 新增初中物理草稿 `junior-echo-distance`；阶段五由 29 项增至 30 项，结构化记录由 64 条增至 65 条：小学数学 23、初中数学 4、高中数学 2、初中物理 30、高中物理 6，工程演示 0 项。记录保持 `draft`、`lastReviewed=null`，年级与教材映射、学科审核待核。
- 使用 `vtₑ=2d`、`d=vtₑ/2`、`tₑ=2d/v`；`d` 为声源至固定反射面的单程距离，`tₑ` 是去回往返时间。默认约 20°C 空气近似 `v=343 m/s、tₑ=0.40 s`，得 `d=68.6 m`、总声程 `137.2 m`。假设声源静止、反射面固定、同介质已知恒定声速，并忽略反射/接收延迟；343 m/s 非普适常数。交互声速范围 `331–343 m/s`、往返时间 `0.10–0.60 s` 仅为示例。
- 专属懒加载 SVG 显示脉冲出发、到达固定反射面并返回；播放进度是解释步骤，不表示真实时间。三道练习答案 `85.75 m、0.30 s、343 m/s`。来源：[OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)、[College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength) 与 [University Physics Volume 1 §17.2](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound)，只作声速和回声测距关系核对，不代表中国教材年级映射或学科审核。
- 本批本地验收通过：严格 TypeScript 检查；Vitest 101 个文件、639 项；根路径生产预览 Chromium E2E 131/131，包括 320 px 无横向溢出。根路径构建入口 JS 681.34 kB（gzip 205.28 kB），回声动画懒加载块 4.74 kB（gzip 1.89 kB）；保留 Zod 注释提示及 Three.js 大分块警告。Cloudflare Pages Production 已部署到 `main`，部署 ID `14fe3863-724e-4f6b-916f-404c487cb798`，源提交 `fcf78f8a8b0147996ce419581f66cffbb3a008ec`（[部署别名](https://14fe3863.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)）。正式域名和部署别名的线上 Chromium 专项验收各 3/3 通过，覆盖首页 65/30 计数、草稿状态、默认 68.6 m/137.2 m 读数、三道练习、320 px 无横向溢出及 Hash 深链刷新。


## 上一批：大气压与托里拆利水银气压计

- 新增初中物理草稿 `junior-atmospheric-pressure`；阶段五由 32 项增至 33 项，结构化记录总数由 67 条增至 68 条：小学数学 23、初中数学 4、高中数学 2、初中物理 33、高中物理 6，工程演示 0。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；具体年级、教材映射和学科审核待核。
- 本地验收与发布通过：严格 TypeScript 检查；Vitest 107 个文件、687 项；根路径 Production 构建；Chromium 根路径生产预览 E2E 141/141，包括 320 px 窄屏和 Hash 深链。提交 `076473ec02cad4e6badcffae933a9328cddaceed` 已推送公开 `main`，Cloudflare Pages Production 部署 ID `b00d8178-70c4-4e47-bd61-3b3f50256bf3`，部署别名为 https://b00d8178.mathphysics-3d.pages.dev；正式域名与部署别名的专项 Chromium 核验均通过，覆盖 Hash 深链、草稿、标准及联动读数、水银/水柱选择、320 px 窄屏和刷新恢复。构建保留 Zod 注释位置提示及超过 500 kB 的分块警告；桌面视口模拟不等于真机、触控或读屏，自动化也不等同学科审核。
- 仅描述液体静止、密度均匀、管竖直且管顶压强近似为零的理想托里拆利气压计：`p_atm=p_top+ρgh≈ρgh`，`h≈p_atm/(ρg)`。`h` 是槽内自由液面与管内液面的垂直高度差；明确区分大气绝对压强与表压，并说明实际仪器的汞蒸气压、毛细效应、温度和读数误差未建模。
- 取 `p_atm=101325 Pa、ρ_Hg=13600 kg/m³、ρ_water=1000 kg/m³、g=9.81 m/s²`，得到理想水银柱 `0.75947 m≈759.47 mm`（常说约 760 mm），等效水柱 `10.32875 m≈10.33 m`。参数范围 80–110 kPa 只是交互示例，不表示天气或海拔模拟；水柱图形不按实际高度比例绘制。
- 方法与一般概念来源：[OpenStax College Physics 2e §11.6](https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement)、[University Physics Volume 1 §14.2 Measuring Pressure](https://openstax.org/books/university-physics-volume-1/pages/14-2-measuring-pressure) 与 [Chemistry 2e §9.1](https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure)；仅作物理关系核对，不声称中国教材年级映射或学科审核完成。


## 历史批次：理想定滑轮改变施力方向

- 新增初中物理草稿 `junior-fixed-pulley`；阶段五达到 34 项，结构化记录共 69 条：小学数学 23、初中数学 4、高中数学 2、初中物理 34、高中物理 6，工程演示 0 项。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；具体年级、教材映射和学科审核待核。
- 固定轴理想滑轮仅改变施力方向：`F=T=G=mg`、`s_rope=h`、机械优势为 1、`W_in=Fh=mgh=W_useful`。默认 `m=5 kg、g=9.8 m/s²、h=0.50 m`，得 `F=49 N`、绳端移动 `0.50 m`、输入/有用功均为 `24.5 J`。假设绳轻且不可伸长、滑轮无质量无摩擦、无打滑且匀速/准静态提升；不模拟实际摩擦、转动惯量、起停或加速度。
- 配有专属懒加载 SVG、纯计算边界检查和三道练习。来源：[OpenStax Physics §9.3](https://openstax.org/books/physics/pages/9-3-simple-machines) 关于支撑负载绳段数和理想输入/输出功，[Oregon State §5.4](https://lipa.physics.oregonstate.edu/sec_ideal-pulleys.html) 关于无质量无摩擦理想滑轮，以及 [UCSB Pulleys](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html) 对固定滑轮 1:1 力、等距离和改向的说明；只作物理关系核对，不表示中国教材映射或学科审核。
- 本批本地验收通过：严格 TypeScript 检查；Vitest 110 个文件、694 项；根路径 Production 构建；根路径生产预览 Chromium E2E 144/144。入口 JS 705.70 kB（gzip 212.66 kB），定滑轮懒加载块 7.94 kB（gzip 3.09 kB）；保留 Zod 注释位置及超过 500 kB 的 Three.js 分块警告。提交 `a5ad479100999746ac26f1fe5f8d0d271308dc08` 已推送公开 `main`，并部署 Cloudflare Pages Production（ID `49fd35c2-38f9-4d3f-8935-322ce37a2462`；[部署别名](https://49fd35c2.mathphysics-3d.pages.dev)；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)）。正式域名和部署别名的线上 Chromium 专项验收各 3/3 通过，覆盖首页 69/34 计数、草稿、默认/调整读数、三道练习、Hash 深链、320 px 窄屏和刷新恢复。自动化不等同真机、触控、读屏或学科审核。


## 已发布批次：正三棱柱的体积、侧面积与表面积（2026-12-06）
新增 `senior-regular-triangular-prism` 与动画注册项 `regular-triangular-prism-3d`。范围限定为两个全等正三角形底面、侧棱垂直底面的正三棱柱，`s>0、h>0`；`B=√3s²/4`、`V=Bh`、`S侧=3sh`、`S全=2B+3sh`。默认 `s=4 cm、h=6 cm` 时，`B=4√3 cm²`、`V=24√3 cm³`、`S侧=72 cm²`、`S全=(72+8√3) cm²`。

动画几何已统一前后底面与柱高向量；进度 `p` 表示从底面沿柱高方向截取的高度比例，截取子棱柱体积为 `pV`，不是时间。`p=0` 时不显示子棱柱；图形为二维 SVG 标注示意，不代表真实折叠、三维测量或物理运动，也不以透明度冒充体积/面积。

主题固定为 `reviewStatus: 'draft'`、`lastReviewed: null`。参考链接：[OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area)、[OpenStax Formula Review](https://openstax.org/books/contemporary-mathematics/pages/10-formula-review)；教育部课程背景：[教育部通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。这些链接仅作公式与课程背景参考，不声称教材映射或人工学科审核；真机触控与读屏验收仍待完成。

验证历史保留如下：全量 Vitest 初轮 **1408/1413**，另轮 **1410/1413**，随后 **1413/1413**；最终修正几何后 **244 文件、1416/1416**。严格 `typecheck` 与根路径 Production 构建通过；专项最初旧版 **2/2**，修正后独立端口现版 **4/4**。全量 Playwright 曾误连旧预览，结果 **0/552**，因测试环境错误不能称为通过；其后一次重跑卡住并中止，未得到完整结果；随后在独立 **4187** 端口全量运行时发现 22 条旧首页高中数学数量断言仍为 45（当前真实为 46），主动中止，实报 **168 通过、4 中断、382 未运行、0 失败**，不计作全量通过；该轮后已仅精确修正这 22 条断言，完整回归在独立端口重跑 **554/554 通过、0 失败**。额外桌面 Chromium 320px 视口检查：页面无横向溢出，动画区域可聚焦并用方向键横向滚动；这不是触控或读屏验收。
正式发布及线上核验见下方记录。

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
新增初中数学专题 `junior-monomial-multiply-polynomial`，仅讲 `kx(a+bx)=kax+kbx²`。`k,a,b` 取 1–6 正整数；默认 `3x(2+3x)=6x+9x²`，练习 `4x(2+3x)=8x+12x²`。动画独立展示逐项分配、`x·x=x²` 与汇总，参数改变实时更新，进度只切换讲解阶段；恒等式对所有实数 `x`（含 0）成立。范围不扩展至负系数、多个括号、公式法、分组、方程或一般多项式乘法解析器。来源采用 OpenStax Elementary Algebra 2e §6.3 的 “Multiply a Polynomial by a Monomial” 小节；主题保持 `draft`、`lastReviewed=null`。

发布归档：全量 Vitest 367 个文件、2193 项通过；专题 Chromium 在正式域与部署别名各 4/4 通过；全站根路径 Production 预览 Chromium 834/834 通过；严格 TypeScript、主题索引检查 190 条、`VITE_BASE_PATH=/` 根路径 Production 构建通过。公开 `main` 源码提交 `baf9a5cd8ba265431905768d41aacf20c6d5cc17` 已推送并核对；Cloudflare Pages `mathphysics-3d` Production/main 部署 `2ee2bbb5-192d-4a97-81e3-61a9b509bea4`，上传 199 个文件、复用 71 个缓存文件。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-monomial-multiply-polynomial) 与[部署别名主题页](https://2ee2bbb5.mathphysics-3d.pages.dev/#/topic/junior-monomial-multiply-polynomial)均通过浏览器交互测试。双域全部 270 个 dist 文件合计 540/540 次浏览器请求均为 HTTP 200，字节数与 SHA-256 均匹配本地构建。

根路径 `dist` 共 270 个文件、5,202,551 B。关键 SHA-256：`index.html`=`90952768fdfe9aa034496ae19fe019f698f6e5511d60094ef673a6dbedfe9636`；`assets/index-CZLwmKgf.js`=`c267c269e352a5fdecc18bcd03f7d57305f9933e2ee83847544896f72877bd19`；`assets/index-BAYlv0XA.css`=`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`；`assets/TopicPage-BmU4qj8S.js`=`c65a1da6b8a67ba8654f42189c33e8d07f299761f421c89eea745c6f1f8207e6`；`assets/JuniorMonomialMultiplyPolynomialAnimation-DgIv-Zc2.js`=`ad3da30c3fc8091cb9ff73eb5f7f28fda595d7e8704f87c27041c8a8d8cff8ee`。逐文件核对过的 ZIP 构建归档为 2,137,736 B，SHA-256 `836fa1e281ceb93a05fb49c0490298f6ea2e404d1e70637c85f1f29a6dbb2302`。主题仍为 `draft`、`lastReviewed=null`；教材年级/单元映射、学科审核、真机触控及人工读屏待人工核实。

## 两个二项式相乘（正系数）（2026-12-20）
新增初中数学专题 `junior-binomial-multiply-binomial`，限定 `(ax+b)(cx+d)=acx²+(ad+bc)x+bd`，控件系数 `a,b,c,d` 均为 1–6 正整数。默认 `(2x+3)(x+4)=2x²+8x+3x+12=2x²+11x+12`，练习 `(3x+2)(2x+1)=6x²+7x+2`。动画按顺序呈现四次分配，并在第五步合并两个一次项；进度只控制讲解阶段。来源为 OpenStax Elementary Algebra 2e §6.3 “Multiply a Binomial by a Binomial” 的分配律方法；教材映射待核，主题保持 `draft`、`lastReviewed=null`。


发布归档：源码提交 `86e7e7d6974d2fc3ace5d7c9034a2939144b3ddf` 已推送公开 `main`；Cloudflare Pages `mathphysics-3d` Production/main 部署 `001fd7f1-2420-4671-b922-a3e097193b49`，上传 200 个新文件、复用 71 个缓存文件。全量 Vitest 369 个文件、2200/2200 通过；严格 TypeScript、191 条主题索引检查、根路径 Production 构建通过；全站 Chromium 838/838 通过。正式主题页与[部署别名主题页](https://001fd7f1.mathphysics-3d.pages.dev/#/topic/junior-binomial-multiply-binomial)专项 Chromium 各 4/4 通过。两域 271 个 dist 文件共 542/542 次 HTTP 请求全部成功，资源字节数与 SHA-256 均匹配本地构建。

根路径 `dist` 共 271 个文件、5,211,870 B；ZIP 归档 2,140,454 B，SHA-256 `bb7cadd1213d09a39fd1435e24432e70e213fc726a9208106432d67672a70078`。关键 SHA-256：`index.html`=`70e57959aa660089c78778f93a0257ba75a45a8c53a443f6f464b87644507cfe`；`assets/index-RecouFAE.js`=`d246885a8d454f093f4daa98da5e07be756cdf12a52218b6af6694a7075351cd`；`assets/index-BAYlv0XA.css`=`064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd`；`assets/TopicPage-Cb1S2oYS.js`=`2bcac99a02f99ae46821facebca8a6f284e0ce9cae3243c0b7d93a7687135088`；`assets/JuniorBinomialMultiplyBinomialAnimation-CH94RANv.js`=`bbea6c6a5222c603654d31f0dc866aab1ec89fe994e18ca53d279bd2a004c5cf`。主题仍为 `draft`、`lastReviewed=null`；教材映射、学科审核、真机触控及人工读屏仍待人工核实。

## 平方差公式（共轭二项式）（2026-12-20）
新增初中数学专题 `junior-difference-of-squares`，限定 `x∈ℝ`，控件参数 `a∈{1,…,6}` 仅为正整数示例范围；演示 `(x+a)(x−a)=x²−ax+ax−a²=x²−a²`。默认 `a=4`，即 `(x+4)(x−4)=x²−4x+4x−16=x²−16`；练习使用 `a=5`，得 `x²−25`。专属五阶段 SVG 依次呈现四次分配并在第五步显示相反中项相消。参考 [OpenStax Elementary Algebra 2e §6.4](https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products) 与 [OpenStax College Algebra 2e §1.4](https://openstax.org/books/college-algebra-2e/pages/1-4-polynomials)；不据此推定中国教材年级或单元。主题保持 `draft`、`lastReviewed=null`，教材映射及人工学科审核待核。

本地验收：严格 TypeScript、主题索引 192 项、Vitest 371 个文件/2206 项、平方差 Chromium 4/4、全站根路径 Production 预览 Chromium 842/842 均通过；根路径 `dist` 为 272 个文件、5,220,312 B。源码提交 `a27305a0ad50007111b52364211787b22ac0d309` 已推送公开 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 `5b0f0ffd-c0d6-4e12-8606-90839f57f886`，来源 `a27305a`，上传 201 个新文件并复用 71 个缓存文件；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares) 与[部署别名主题页](https://5b0f0ffd.mathphysics-3d.pages.dev/#/topic/junior-difference-of-squares)线上 Chromium 各 4/4 通过。两域全部 272 个文件均 HTTP 200，544/544 次响应的字节数和 SHA-256 与本地构建完全一致。根路径 ZIP 为 2,143,588 B，SHA-256 `3f53bb42f635756dc60d2ba03dbaa1532123bbc6ac611039b1ac328d69de8923`。

| 关键资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `7d619db09209032357c8fe8e97a193ca1ddae0804ce3924162a7a230ce5b0386` |
| `assets/index-BjYQR6pR.js` | 584,196 B | `277120cbda94030333c6acdd7e78ce52fc127becee5d77a2dcbf4f54693f9217` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-DjOFACdF.js` | 81,697 B | `afc516320bfe65198598b668a91e0dc9447083811046fac9e53dbff76cea7c37` |
| `assets/JuniorDifferenceOfSquaresAnimation-utxjbVPE.js` | 4,613 B | `25139e5f79004f5485ee18376c37f61a9cfd81560330a542bed64fb3437aff6e` |

## 完全平方公式（平方二项式）（2026-12-20）
新增初中数学专题 `junior-binomial-square`，范围为 `(x+a)²=x²+2ax+a²` 与 `(x−a)²=x²−2ax+a²`，其中 `x,a∈ℝ`；控件 `a=1–6` 只用于交互示例。默认 `(x+4)²=x²+8x+16`，减号示例与练习用 `a=5`，结果为 `x²−10x+25`。专属五阶段 SVG 展示两个同号交叉项相加为 `±2ax`；这与共轭乘积中间项相消不同。依据 [OpenStax Elementary Algebra 2e §6.4](https://openstax.org/books/elementary-algebra-2e/pages/6-4-special-products) 的 binomial squares pattern；不据此推定中国教材年级或单元。主题保持 `draft`、`lastReviewed=null`，课程映射和人工学科审核待核。

本地验收：严格 TypeScript 与根路径 `VITE_BASE_PATH=/` Production 构建通过，主题索引 193 条；全量 Vitest 373 个文件、2,214/2,214 通过；本地根路径预览与专题专项均通过。公开 `main` 源码提交 `b75fc4ca7e9d867c10e7617fc50d0df8afe83100` 已推送。首次 Production 上传仍引用 GitHub Pages 子路径，已用根路径构建重新部署并确认交互可用；最终 Cloudflare Pages `mathphysics-3d` 部署 ID `f2a9c65d-aa78-4e7c-bd8a-fed511314221`，Production/main，来源 `b75fc4c`，上传 196 个新文件并复用 77 个。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-binomial-square) 与[最终部署别名主题页](https://f2a9c65d.mathphysics-3d.pages.dev/#/topic/junior-binomial-square)线上 Chromium 各 4/4 通过。根路径 `dist` 共 273 个文件、5,229,444 B；两域全部 273 个文件合计 546/546 次请求均为 HTTP 200，字节数与 SHA-256 全部匹配本地构建。

| 关键资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `bd93b179c0687c8b6a86c58469694ee0f4dff42c651fad0eeae8649034e12ef8` |
| `assets/index-DrqbHODi.js` | 585,173 B | `6c2f37746de56686222ac5883017e726f708ea5ab432b7dcdc3a5e264ac0bc0a` |
| `assets/index-BAYlv0XA.css` | 196,843 B | `064058c843fb8782c21195cceced52816eb3eff432fd9af0ee46e55f3355fabd` |
| `assets/TopicPage-DagFSCtu.js` | 81,873 B | `645ef31595b3fe87619819bbe5390a82ccc84e97471d19825f93e2fe203f9193` |
| `assets/JuniorBinomialSquareAnimation-fbiI5j3X.js` | 5,101 B | `f551775b295bee0fea7684d9f9f524d33103f46700cb41e7df06d4d69c5a1522` |
## 小学数学：同分母分数加法：合并相同大小的份数（2026-12-31）
新增草稿专题 `primary-fraction-addition-same-denominator`，动画类型为 `fraction-addition-same-denominator-2d`。仅处理 `n=2..12`、`a,b=0..12` 且 `a+b≤n` 的 `a/n+b/n=(a+b)/n`；默认 `n=8、a=3、b=2`，显示 `3/8+2/8=5/8`。练习按不约分的同分母 `a/n` 格式作答；当 `a+b=n` 时保留 `n/n`。不含异分母、约分或大于一整体。理论概念参考 [OpenStax Prealgebra 2e §4.4](https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators)，不据此声明中国教材年级映射；主题保持 `draft`、`lastReviewed=null`。



本地验收：模型、动画、主题集成、覆盖登记与索引定向 Vitest **5 文件、78/78**；专题 Production preview Chromium **4/4**。严格 TypeScript、**222** 条主题索引检查、`git diff --check` 与根路径 `VITE_BASE_PATH=/` 构建通过，`dist` 共 **304** 个文件；构建保留 Zod 注释位置提示与约 **891.51 kB** Cuboid 分块警告。全量 Vitest 首轮 **434 文件、2,625/2,627**，两个通用 UI 超时（App 搜索/详情交互、课程目录三级全主题渲染）隔离单 worker 复跑 **23/23**，累计 2,627 项均至少通过一次。全站根路径 Production preview Playwright **934/941**，新专题 **4/4**；7 项范围外失败单 worker 隔离复现 **7/7**，均为课程目录四项窄屏横向溢出、混联电路公式 320px 溢出一项、阶段七首页 320px/768px 溢出两项。全站 E2E 不记为通过。


线上发布与归档：源码提交 `3d4720c225aa29581d68696295e4c92654f03878` 已 fast-forward 推送公开 `sincalaway/MathPhysics-3D` 的 `main`；Cloudflare Pages `mathphysics-3d` 部署 `27548f1e-a84e-43bf-993b-60da9f096b1c` 为 Production/main，来源提交前缀 `3d4720c`。正式域与[部署别名](https://27548f1e.mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-same-denominator)专题 Chromium 各 **4/4**；两域全部 **304** 个 dist 文件均 HTTP 200，大小与 SHA-256 逐项同本地一致，共 **608/608**。全站根路径 Production preview Playwright **934/941**，7 项范围外窄屏溢出失败隔离复现 **7/7**，全站不记为通过。ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-addition-same-denominator.zip` 含 **304** 个文件、未压缩 **5,614,427 B**、压缩后 **2,267,366 B**，SHA-256 `cfa64d18986ecbd732201ddcdb5dacc299f3cba269cd228689f691c3e9a646ad`。

关键资源（本地 dist 与两线上域逐字节一致）：

| 文件 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `ca2a7e87c2b051dee214b6dcfcd7289b127e06b5c912be53690581ff9c36cd9b` |
| `assets/index-BynIEp3U.js` | 625,899 B | `425fa999212465a892f0c5bc4cb0efbe073d6f392389b6f37429ba9ea54cf38f` |
| `assets/index-CQUuEXDH.css` | 208,597 B | `980b5e4c44cbd220463e0673cd20ba474b1ce54df0d9dd3cf7c94168a9f277d3` |
| `assets/FractionAdditionSameDenominatorAnimation-C4SccgkB.js` | 4,521 B | `383be50a4cb0db82898c20d92c3673d333273f23b521663b6157897bf51d4264` |


## 小学数学：20 以内数的组成：十和个位（2027-01-01）

新增独立草稿专题 `primary-number-composition`，仅处理整数 `0≤n≤20` 的十位和个位表示：`t=floor(n/10)`、`u=n−10t`、`n=10t+u`，并可由十和个位合成整体数；20 表示 2 个十和 0 个一。三步懒加载 SVG 展示整体数、十格条与个位块。本专题不涉及其他拆分方法、加减策略或应用题。

本地验收：专题模型 Vitest **37/37**、动画及集成定向测试 **51/51**、覆盖文档与搜索定向测试 **36/36**；完整 Vitest **436 个文件、2,668/2,668**。严格 TypeScript、**223** 条主题索引检查、`VITE_BASE_PATH=/` 根路径 Production 构建通过；专题浏览器测试 **3/3**。全站根路径 Production preview E2E **938/944**；6 项失败均在未改动范围（课程导航 320px 溢出 4 项、混联电路公式 1 项、阶段七首页 1 项），本专题全站运行专项仍 **3/3**，因此全站 E2E 不记为通过。`dist` 共 **305** 个文件、**5,622,845 B**。

Production 与归档：源码提交 `96f5b831153358fcd829d5c137a7427366a8755c` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `53de59ef-3685-4d22-8adb-9f717aef68b2` 为 Production/main、来源提交 `96f5b83`，别名为 [53de59ef.mathphysics-3d.pages.dev](https://53de59ef.mathphysics-3d.pages.dev)。正式域与部署别名专题 Chromium 各 **3/3**，覆盖首页入口与草稿标记、分步拆分和 0/20 边界、320px 练习无横向溢出；页面错误和失败请求均为 **0**。两域全部 305 个 `dist` 文件共 **610/610** 次 GET 均 HTTP 200，响应大小和 SHA-256 逐项匹配本地构建。

ZIP `/workspace/MathPhysics-3D/dist-primary-number-composition.zip` 仅含 **305** 个 `dist` 文件，未压缩 **5,622,845 B**、压缩后 **2,270,426 B**，SHA-256 `43de8681c45b4cd761ea520cf7e7971e0914122e3f2ebb33b5bd0d822ac543b4`。

关键资源（本地 `dist` 与两线上域逐字节一致）：

| 文件 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `44c5bddf43fca62e0ede25bb3badd9e332f1ea3e841d438fac867587506c345c` |
| `assets/index-DYbKZXDd.js` | 627,206 B | `6955e8bda676adc072ac63add65fa11a81a62211abdbe8509a14b03d1ee58850` |
| `assets/index-CQUuEXDH.css` | 208,597 B | `980b5e4c44cbd220463e0673cd20ba474b1ce54df0d9dd3cf7c94168a9f277d3` |
| `assets/TopicPage-CnGJcrNK.js` | 97,781 B | `5104c4b28c0b7bec31fb83aedb09fcfbec62d6be3ef2640f7dc056d2a4f169af` |
| `assets/PrimaryNumberCompositionAnimation-RB7fgBD_.js` | 4,019 B | `bbb99325e43eb0b0ec444de51b1f7a31ed7e135af805c30f1c9fdd638af0d419` |


## 小学数学：同分母分数减法：从相同大小的份数中取走（2027-01-01）

- 排重确认课程覆盖表与现有源码没有同分母减法专题；同分母加法条目明确排除减法。本批新增 `primary-fraction-subtraction-same-denominator`，保持小学数学草稿，不推断固定年级、教材版本或单元顺序。
- 仅处理 `b/n−a/n=(b−a)/n`，`n=2–12`、`0≤a≤b≤n`；`a/n` 为要取走的部分，`b/n` 为起始部分，结果以同一分母表示并保留未约分形式。默认 `7/8−2/8=5/8`。不含异分母、负结果、约分或应用题。
- 配独立懒加载三步 SVG、纯模型边界校验、3 个例题和 3 道练习。数学关系参考 [OpenStax Prealgebra 2e §4.4](https://openstax.org/books/prealgebra-2e/pages/4-4-add-and-subtract-fractions-with-common-denominators)，仅核对共同分母不变且分子相减的概念，不代表中国课程映射或学科审核。
- 本地验收：模型与动画定向 Vitest **29/29**；专题及主题/覆盖相关 **5 个文件、81/81**；完整 Vitest **438 个文件、2,699/2,699**。严格 TypeScript、**224** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Production preview Chromium **4/4**。全站根路径 Production preview Chromium **941/948**；7 项范围外失败为课程目录 320px 横向溢出 4 项、混联电路公式窄屏 1 项、阶段七首页 320px/768px 横向溢出 2 项，因此全站 E2E 不记为通过。`dist` 共 **306** 个文件、**5,635,038 B**；专属动画块 `FractionSubtractionSameDenominatorAnimation-DzK53ddT.js` **4,693 B**，SHA-256 `3ec47434f5b5255254177b8a7b06fbb53834c0f2d947865fd445b13f6918f6a4`。保留既有 Zod 注释位置提示与约 **891.51 kB** Cuboid 分块警告。

- Production：源码提交 `c05d8353cc15c81323b9bd81fad37a36e93f907b` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7ece5517-8862-4cb7-8a74-1b96d4e1795a` 为 Production/main、来源元数据 `c05d835`，部署别名为 [7ece5517.mathphysics-3d.pages.dev](https://7ece5517.mathphysics-3d.pages.dev)。正式域专题页与部署别名专题 Chromium 各 **4/4**；两域全部 **306** 个 `dist` 文件共 **612/612** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建。来源字段是直接上传的提交元数据，资源内容另经逐字节核验。
- ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-subtraction-same-denominator.zip` 仅含 **306** 个 `dist` 文件、未压缩 **5,635,038 B**、压缩后 **2,273,528 B**；归档内全部文件逐字节匹配 `dist`，SHA-256 `364f450dae6e55ca000b1cc7a3e4759bd36b0ace4dec8c5194fd1cd824adaf3d`。关键资源：`index.html` **628 B** / `933ec0d7d4c5d698742f6c21eb8b799a115d7602d67a01078aacf47a2368f07c`；`assets/index-BgFLmVRW.js` **628,435 B** / `8a05fb753e90519bc18a06d94f229bc1d40fa5e470e99de51ab124242898f1fc`；`assets/index-BBDGUkTk.css` **210,170 B** / `35d726eed76d72ce557dd7f0e40e0776441616cf1841fe1ee9822963f7fdcbc8`；`assets/TopicPage-DrJX4gu2.js` **98,666 B** / `d53e319cdd628aad24d94e16d7a8081b215917524c4c4fde6c1920a4218f6a58`；动画块 **4,693 B** / `3ec47434f5b5255254177b8a7b06fbb53834c0f2d947865fd445b13f6918f6a4`。
## 小学数学：等值分数——同乘分子和分母（2027-01-01）

新增草稿专题 `primary-equivalent-fractions`，只演示同一整体内 `a/n=(ka)/(kn)`：每个原份再平均分成 `k` 份，原来选中的 `a` 份变为 `ak` 个小份，整体总份数从 `n` 变为 `kn`，表示的部分不变。交互范围为整数 `n=2–10、0≤a≤n、k=2–6`，默认 `1/2=2/4`；不含约分、通分、分数运算、比较算法或应用题。数学依据核对自 [OpenStax Prealgebra 2e §4.1](https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions)，只作等值分数性质参考，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：模型、动画及主题注册定向 Vitest **64/64**；完整 Vitest **440 个文件、2,721/2,721**。严格 TypeScript、**225** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；等值分数专题 Production preview Chromium **4/4**。全站根路径 Production preview Playwright **946/952**；6 项失败均为既有范围外窄屏问题（课程导航 4 项、混联电路公式 1 项、阶段七首页 320px 溢出 1 项）。对相关规格以单 worker 复测共 **8** 项，其中 **2** 项通过、上述 **6** 项重现；全站 E2E 不记为通过，这些失败不涉及本专题。

Production 与双域验收：源码提交 `6ed649ab8ec75a9c24c5caf5f95b10dc47e98d0b` 已推送并核对公开 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `6f8d87ba-643b-4421-8fa0-1b59a1c9ddf3` 为 Production/main、提交元数据 `6ed649a`，别名为 [6f8d87ba.mathphysics-3d.pages.dev](https://6f8d87ba.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-equivalent-fractions)与部署别名专题 Chromium 各 **4/4**；两域全部 **307** 个 `dist` 文件共 **614/614** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建。

ZIP `/workspace/MathPhysics-3D/dist-primary-equivalent-fractions.zip` 含 **307** 个文件、未压缩 **5,646,623 B**、压缩后 **2,295,060 B**，逐文件匹配 `dist`；SHA-256 `2804fb378ce097d2168941aa08bd6694c6986d4c0392b2f84aa5ff184dcb9f14`。

关键资源（本地 `dist` 与两线上域逐字节一致）：

| 文件 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `8c9dd89ff461717f4163886b703f1c059777748c6ed6cb800cac69dd05db665f` |
| `assets/index-CUwXet42.js` | 629,779 B | `73a657a3a0a08f93daafa2cb74207d8df825343cef88ec5042558cdf65c52846` |
| `assets/index-aeGfrvGZ.css` | 211,228 B | `d5373a136f485a5a7cb0bbfe4d53606e00f286745d2d86acb7293153f207e719` |
| `assets/TopicPage-HQz0EcjK.js` | 98,898 B | `6732e3b297353a52d251414671129f4116f1ba796235d2af4ac3814c14a03c4e` |
| `assets/EquivalentFractionsAnimation-DgDlmmOr.js` | 5,029 B | `dac2555442f2678ee8ecab2d395319c87d3d74a9f2fb481de4c11cc84ed39fcf` |

## 小学数学：简单可能性——必然、可能与不可能（2026-12-31）

新增草稿专题 `primary-simple-likelihood`，固定等分四格红、蓝、黄、绿转盘，固定三类事件：转到红色=可能、转到紫色=不可能、转到任意颜色=必然。动画用四步说明逐格观察、对照事件、判断是否有机会发生和说出分类；明确“可能但非必然”。选项仅在这三种事件间切换，练习要求回答可能/不可能/必然；不做随机模拟、数值概率、分数百分数、开放编辑或其他课题。概念参考 [MathsLinks ACMSP047](https://mathslinks.net/browse/2_ACMSP047) 对 chance、certain、possible、impossible 的区分，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript、`npm run check:topic-index`、`git diff --check` 与根路径 Production 构建通过；主题索引 **219** 项。定向 Vitest **41/41**；完整 Vitest 首轮 **2,564/2,566**，两项超时分别在隔离运行中通过（`CourseNavigation` **5/5**、`MagneticWireForceAnimation` **9/9**），累计 **2,566** 项均至少通过一次。专题 Chromium **3/3**。全站根路径 Production 预览首轮 **906/931**；18 处旧 34 条小学主题基线断言修正后，受影响的 19 个规格 **48/48** 通过；完整复跑 **924/931**。余下 7 项既有溢出失败经三份规格单 worker 隔离复测仍失败（课程目录 320px 4 项、混联电路公式 1 项、阶段七首页 320px 与 768px 各 1 项）；因此全站 E2E 不能记为通过，且这些失败不在本专题改动范围。教材映射、教师/学科人工审核、真机触控与屏幕阅读器检查仍未完成。

## 小学数学：异分母分数加法：先通分再合并相同大小的份数（2027-01-01）

新增草稿专题 `primary-fraction-addition-different-denominators`，仅处理两个非负真分数且分母不同、均为 2–10；先以 `L=lcm(b,d)` 通分，再合并同样大小的份数。默认 `1/3+1/4=4/12+3/12=7/12`，和超过一个整体时不显示结果，保留通分后的最小公分母且不约分；不扩展到减法、乘除或超过一个整体。方法参考 [OpenStax Prealgebra 2e §4.5](https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators)，只作运算规则核对，不据此推定中国教材年级或版本；主题保持 `draft`、`lastReviewed=null`。

本地验收：严格 TypeScript、主题索引 **226** 项及 `npm run check:topic-index`、`git diff --check`、`VITE_BASE_PATH=/` 根路径 Production 构建通过；完整 Vitest **442 个文件、2,744/2,744**，专题 Chromium **4/4**。全站根路径 Production 预览 Playwright **949/956**；7 项失败与此前记录的范围外基线相同（课程导航 4 项、混联电路公式窄屏 1 项、阶段七首页 320px/768px 各 1 项），不涉及本专题，全站 E2E 不记为通过。`dist` 共 **308** 个文件、**5,660,950 B**；专题动画块 `FractionAdditionDifferentDenominatorsAnimation-D6V7nm0Z.js` **6,095 B**，SHA-256 `87323d356924bef469e34432d687cd5c162f81b88f9138883c7071114200371b`。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。


**Production 与归档**：源码提交 `1de7313f151f68d1cbc5d6ae98bb1672cc7dbae7` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `7967924c-54dd-4143-9b59-4e37c4762f50` 为 Production/main、来源 `1de7313`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-different-denominators)与[部署别名专题页](https://7967924c.mathphysics-3d.pages.dev/#/topic/primary-fraction-addition-different-denominators)的 Chromium 各 **4/4**。两域全部 **308** 个 `dist` 文件共 **616/616** 次 GET 均 HTTP 200，响应字节数和 SHA-256 逐项匹配本地构建；实际发布内容为根路径 `dist`。

归档 ZIP `/workspace/MathPhysics-3D/dist-primary-fraction-addition-different-denominators.zip` 含 **308** 个文件、未压缩 **5,660,950 B**、压缩后 **2,280,903 B**，逐文件匹配 `dist`；SHA-256 `5164e4c08e4664d7b343abc693e35502b33c4bade4d1d51c2f761713793691dd`。ZIP 仅作归档，不是 Cloudflare 上传包。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `f1859a5fd6d831c1873225f81d4dfc1f17a786f683061e13b5e26e3660aa2393` |
| `assets/index-DUlpbCSl.js` | 631,291 B | `8cb2b9a7906b06846b6856b25260a53c25dea2f046f86fbad303827797f141a2` |
| `assets/index-BgB1qOC0.css` | 212,444 B | `dd08f83134154b5973d610997864a9b3bebe28bd2bc43db2edc4ce99472b0d0c` |
| `assets/TopicPage-EUk-NA7X.js` | 100,107 B | `ac5afb7b5ad7805e97531b3472a145654f2993fae240374b06b2d5b4b5f95c09` |
| `assets/FractionAdditionDifferentDenominatorsAnimation-D6V7nm0Z.js` | 6,095 B | `87323d356924bef469e34432d687cd5c162f81b88f9138883c7071114200371b` |

## 小学数学：异分母分数减法：先通分再相减（2027-01-01）

新增草稿专题 `primary-fraction-subtraction-different-denominators`，仅处理两个非负真分数 `a/b−c/d`，分母 `b,d=2..10` 且不同、`0≤a<b`、`0≤c<d`，只在 `a/b≥c/d` 时显示非负差。先取最小公分母 `L=lcm(b,d)`，分别通分，再相减分子并保留通分后的公分母形式；默认 `3/4−1/3=9/12−4/12=5/12`，不约分、不交换顺序、不显示负差。数学步骤参考 [OpenStax Prealgebra 2e §4.5](https://openstax.org/books/prealgebra-2e/pages/4-5-add-and-subtract-fractions-with-different-denominators)，仅用于规则核对，不推断中国教材映射；主题保持 `draft`、`lastReviewed=null`。

本地验收：模型 Vitest **18/18**；主题、注册与覆盖定向测试 **75/75**；完整 Vitest **443 个文件、2,764/2,764**；严格 TypeScript、**227** 条主题索引检查、`git diff --check`、`VITE_BASE_PATH=/` 根路径 Production 构建与专题 Chromium **4/4** 均通过。全站根路径 Production 预览 Playwright **952/960**：电功率/电能与反比例函数的 6 项在单 worker 复测 **6/6**；课程导航、混联电路公式与阶段七范围外规格共 **29/36**，仍有 7 项失败（课程导航 5 项：320px 溢出 4 项、详情目录键盘收起 1 项；混联电路窄屏 1 项；阶段七首页 320px 溢出 1 项），不在本专题改动范围，全站 E2E 不记为通过。`dist` 共 **309** 个文件、**5,676,090 B**；懒加载动画块 **6,441 B**。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告。

**Production 与双域验收**：源码提交 `027b2ed31ba36cd576d469a9bfbf9831f3d5ca63` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `3d7274a3-58e6-4ffd-b37a-18827a7e8b27` 为 Production/main、来源 `027b2ed`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-fraction-subtraction-different-denominators)与[部署别名专题页](https://3d7274a3.mathphysics-3d.pages.dev/#/topic/primary-fraction-subtraction-different-denominators)的 Chromium 各 **4/4**。两域全部 **309** 个 `dist` 文件共 **618/618** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建；实际上传的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-fraction-subtraction-different-denominators.zip` 含 **309** 个文件、未压缩 **5,676,090 B**、压缩后 **2,284,387 B**，逐文件匹配 `dist`；SHA-256 `d5ee5d65bd45f542e939834d9783c76efd606810787f27a366172959b236dde0`。ZIP 仅作本地归档，不是 Cloudflare 上传包。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `b62549dcee0b31a1c92a319f48ccae89ee1b864bd4dc127052218a95ab1637b3` |
| `assets/index-MhWfZtTD.js` | 632,817 B | `9e0f4539c300a1907fad43711fb601f042b415ba4a13d6ead3b3444adedd30ce` |
| `assets/index-46LuYI_G.css` | 214,010 B | `e00efcb8433433dcbd4e0b8f2b52fb4726b110e8afdd4d3b3830861d0dc2af80` |
| `assets/TopicPage-CoTTG53Q.js` | 101,357 B | `11f49041698f575f60bf9e96ca2d722c9ca845b6059ff26c4d0db51e80ad098d` |
| `assets/FractionSubtractionDifferentDenominatorsAnimation-Czi4-I1o.js` | 6,441 B | `383607ef32d0dca98390637209797605af33df25545dabf4f10662f0cb960656` |

## 小学数学：假分数与带分数互化（2027-01-01）

新增草稿专题 `primary-improper-fraction-mixed-number-conversion`，只覆盖正假分数与整数部分为正的带分数双向互化：分母 `2≤q≤12`、假分子 `q≤p<5q`，按 `p=kq+r` 分成 `k` 个完整整体和 `r/q`；反向以整数部分 `1..4`、分子余数 `0≤r<q` 及原分母构成 `(kq+r)/q`。余数为 0 时只显示整数，不写 `0/q`；保留原分母且不约分。默认 `8/5=1 3/5`，整除边界 `12/4=3`，反向示例 `2 2/7=16/7`。不扩展到负数、约分教学或其他分数运算。概念及推导参考 [OpenStax Prealgebra 2e §4.1](https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions)；[Common Core 4.NF.B.3/4](https://corestandards.org/wp-content/uploads/2023/09/ADA-Compliant-Math-Standards.pdf) 仅作单位分数组合与大于 1 的分数模型背景，不据此推断中国教材年级或版本。主题保持 `draft`、`lastReviewed=null`。覆盖登记总数 **234**，小学数学 **49**。

本地验收：定向 Vitest **96/96**；完整 Vitest **457 个文件、2,928/2,928**；严格 TypeScript、主题索引 **234** 项、索引检查、`git diff --check`、`VITE_BASE_PATH=/` 根路径 Production 构建通过；本专题 Chromium **6/6**。全站根路径 Production-preview E2E **982/989**，7 项范围外失败为课程导航 320px 首页、目录面板、dark 与 light 主题各横溢 1 项；混联电路公式窄屏页面宽 **327px**（1 项）；阶段七首页 320px 宽 **327px**、768px 宽 **786px**（2 项）。这些失败不在本专题范围，全站 E2E 不记为通过。构建保留既有 Zod 注释提示及 Cuboid 分块警告。

**Production 与双域验收**：源码提交 `e3233a87ebbe1cbebe0fe97b2b6b86fc70a70f6b` 已推送并核对公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 部署 `aa87d9f4-e257-4085-9632-81d61d383799` 为 Production/main、来源 `e3233a8`；[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/primary-improper-fraction-mixed-number-conversion)与[部署别名专题页](https://aa87d9f4.mathphysics-3d.pages.dev/#/topic/primary-improper-fraction-mixed-number-conversion)的 Chromium 各 **6/6**。两域全部 **316** 个 `dist` 文件共 **632/632** 次 GET 均 HTTP 200，响应字节数及 SHA-256 逐项匹配本地构建；实际上传的是根路径 `dist`。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-improper-fraction-mixed-number-conversion.zip` 含 **316** 个构建文件、未压缩 **5,769,651 B**、压缩后 **2,313,398 B**，逐文件与 `dist` 一致；SHA-256 `454dba28723daa5968139ad42fd2363e666fcbcc05e9f68e1f1dd9bb08b68d7e`。

| 关键资源 | 大小 | SHA-256（本地 `dist` 与两域一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `0ef4225c0643ec43199f5e7232773e579f77be8be5f52537db68d5650858f79b` |
| `assets/index-hG9P1S62.js` | 642,413 B | `48034c39e2aa71a40ea55ccd9f697d97f226ced5d4c5ef238ada71bb1219deb9` |
| `assets/index-BPoSTj0Q.css` | 221,017 B | `6187ff2da173de1393bf57bb56186b5b682437d71477542209fff708e997469a` |
| `assets/TopicPage-WiRdgpM1.js` | 104,239 B | `a25497f0f73068bdfde97577f0755b2ae4d7386991cd0ba6d6771fadb94e8af3` |
| `assets/ImproperFractionMixedNumberAnimation-D2K1wYDD.js` | 6,638 B | `9267bbae3c121b3100bd0889e5d9c157df539bd7215bea89016eb7959f493cdc` |


## 小学数学：固定整数茎叶图专题发布归档（2027-01-01）

**范围**：`primary-stem-and-leaf-fixed-integer-data`，固定 20 条虚构两位整数，以十位为茎、个位为叶；升序排列并保留重复记录，键 `2 | 3 = 23`。提供分组、构图与读取步骤；不含开放输入、并列茎叶图、异常值规则或总体推断。方法参考 [OpenStax Introductory Statistics 2e §2.1](https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs)。

**本地验证**：茎叶图专项 Vitest **75/75**；全量 Vitest **467 个文件、2,980/2,980 项**通过。严格 TypeScript 检查、**239** 项主题索引检查、`git diff --check` 与根路径 `VITE_BASE_PATH=/` Production 构建通过。茎叶图专项 Playwright **3/3**。全站根路径 Production-preview E2E **998/1,004**，余下 6 项均在本专题范围外：课程导航首页/目录面板/dark/light 主题的 320px 检查 4 项，混联电路公式页面宽 327px 检查 1 项，阶段七首页 320px 检查（测得页面宽 327px）1 项；不记为全站通过。构建保留既存 Zod 注释提示及 Cuboid 分块约 891.51 kB 警告。

**公开仓库与 Production**：源码提交 `dbca431721bd5157da3ca17a2cd40588e022c9dc` 推送到授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 后与远端一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `89a75263-8bec-4c5e-a045-221bb8933022`，别名 `https://89a75263.mathphysics-3d.pages.dev`，来源提交 `dbca431`；部署入口为[茎叶图专题](https://89a75263.mathphysics-3d.pages.dev/#/topic/primary-stem-and-leaf-fixed-integer-data)。正式域 `https://mathphysics-3d.pages.dev/#/topic/primary-stem-and-leaf-fixed-integer-data` 与部署别名专题 Chromium 各 **3/3**，无 console/pageerror。两域全部 **321** 个 `dist` 文件各 **321/321** 次 HTTP GET 全部 200，长度及 SHA-256 逐项匹配，共 **642/642**。

Wrangler 提示工作树有既存未跟踪文件；部署的 `dist` 是从上述已推送源码重新构建的根路径产物，并完成两域逐文件校验。ZIP `/workspace/mathphysics-fraction-next/dist-primary-stem-and-leaf-fixed-integer-data.zip` 含 **321** 个文件、未压缩 **5,830,416 B**、ZIP **2,334,478 B**，SHA-256 `a53f643d480f08557ff0d793bca017736eb35b1a38c2cf64ecf4cb506df75d64`。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `68236bb756310df1aa212df9c4cf4785b47f528ae4c4935eceff7ca7d2287fe2` |
| `assets/index-BR7ykQOA.js` | 649,633 B | `72e1b06f73e18470b3d535d702275ac94699a1e169a19e2936861cd5a9ec891f` |
| `assets/index-BlrgU7Eq.css` | 225,742 B | `39b02e78f36880649138db3f1191cb8e4c3625f42de4230e5ce60c3e216b62e6` |
| `assets/TopicPage-rUXG1YhX.js` | 105,065 B | `28d3ac229e76ef361064c8e105532f354cd0e4861f40ec75fe422a462f355abe` |
| `assets/PrimaryStemAndLeafAnimation-Bgb98D0n.js` | 4,948 B | `cd96dc9ee26cc24c09226449435c9c8c913ca7597eba8134410ae5e0af9d610c` |

## 小学数学：中位数专题发布归档（2027-01-01）

**范围**：`primary-median-fixed-integer-data`，只对两组固定整数记录排序并讲解奇数条取唯一中央值、偶数条取两个中央值的算术平均；示例结果分别为 `M=8`、`M=6.5`。重复记录保留；不含众数、异常值、四分位数/箱线图、分组数据、总体推断或开放输入。方法参考 [OpenStax Introductory Statistics 2e §2.5](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data) 与 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability)。

**本地验证**：中位数模型、动画、登记与覆盖定向 Vitest **76/76**；完整 Vitest **469 个测试文件、2,991/2,991 项**通过。严格 TypeScript、**240** 项主题索引检查、`git diff --check` 与根路径 `VITE_BASE_PATH=/` Production 构建通过。专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **999/1,007**；8 项范围外失败为课程导航 5 项（首页、详情页目录键盘收起、320px目录面板、dark/light 320px各1项），混联电路公式窄屏 1 项，阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。`dist` 共 **322** 个文件、**5,841,494 B**；构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与Production**：源码提交 `52db3692d5fb814a4ce8fd61767a8988bfc59e79` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 后与远端一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `f5950ca9-6d40-4e23-8fa5-cc370c605bd1`，来源提交 `52db369`，别名 `https://f5950ca9.mathphysics-3d.pages.dev`。正式域 `https://mathphysics-3d.pages.dev/#/topic/primary-median-fixed-integer-data` 与部署别名专题 Chromium 各 **3/3**，未见 console/pageerror。两域各 **322/322** 个 `dist` 文件 HTTP 200，响应长度与 SHA-256 逐项匹配，共 **644/644**；ZIP 与本地构建逐文件一致。

归档 ZIP `/workspace/mathphysics-fraction-next/dist-primary-median-fixed-integer-data.zip` 含 **322** 个文件、未压缩 **5,841,494 B**、ZIP **2,337,954 B**，SHA-256 `5ba79cef3c83c141940708eb4db07d9ef35f36ef5a8bdbc054bc277a474317c8`。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `e97509b472d1ca0851dfbd1f559d4a972b58dbc5202e9ac3d7a512b29b3e7503` |
| `assets/index-bZdcGKit.js` | 650,989 B | `f5bee5d554986d228b1db10c8305e675bc1efb40d7d33f9c0019ca4b7d849323` |
| `assets/index-DaVTuGV6.css` | 226,654 B | `2ddf7b5cfb8415f02cdfe27c870dfa056a07b248d3c88f2d3b4d94c7e4a8c216` |
| `assets/TopicPage-BlWAv6p2.js` | 105,222 B | `7e8cdcf83923be493118be232c34ae64d54c11660fd7157706d91a63c7c35259` |
| `assets/PrimaryMedianAnimation-C7ORU0im.js` | 4,516 B | `adad5696e9f7807eea7d709187f6cc865d8e56a74135adff0efff464476efee2` |


## 小学数学：固定整数记录的众数专题发布归档（2027-01-01）

**范围**：`primary-mode-fixed-integer-data`，仅对固定整数记录逐值计数并判定众数。唯一众数示例 `[4,6,3,6,5,6,3]` 排序后为 `[3,3,4,5,6,6,6]`，频数为 `2、1、1、3`，众数为 6；`[1,1,2,2,3,4]` 中 1 与 2 并列达到最高频数 2；`[2,5,7,9]` 四个值各出现一次，按本专题约定无众数。重复记录保留；不含开放输入、分组数据、异常值或总体推断。定义参考 [OpenStax Introductory Statistics 2e §2.5](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)，频数读取与无众数说明参考 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability)；不据此推断中国课程年级映射。

**本地验证**：众数模型、动画、主题登记与覆盖定向 Vitest **90/90**；全量 Vitest **471 个测试文件、3,004/3,004 项**通过。严格 TypeScript、**241** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,003/1,010**；7 项失败均在本专题范围外：课程导航 5 项（首页 320px、目录键盘收起、320px 目录面板、dark/light 主题 320px 各 1 项），混联电路公式窄屏 1 项，阶段七首页 320px 横溢 1 项；因此全站 E2E 不记为通过。`dist` 共 **323** 个文件、未压缩 **5,853,590 B**；专属动画块 `assets/PrimaryModeAnimation-DiRTg3My.js` **5,457 B**。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与Production**：源码提交 `a04d7710d0d4b6378970e422d9f8a0d044bd8f9d` 已推送到获授权的公开仓库 `sincalaway/MathPhysics-3D` `main`，并用远端分支 SHA 核对一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `7fb77e6b-1ab5-4b1b-8fa6-6ef397af936d`，来源提交 `a04d771`，别名 [7fb77e6b.mathphysics-3d.pages.dev](https://7fb77e6b.mathphysics-3d.pages.dev)。正式域专题 Chromium **3/3**；部署别名首轮 **2/3**，唯一失败是“草稿”标记等待超时，针对该用例复测 **1/1** 通过；各专题用例均无 console/pageerror。两域全部 **323** 个 `dist` 文件共 **646/646** 次 GET 最终均 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建；首轮并发核验有两项响应截断，重取后均逐字节匹配。Wrangler 提示工作树有既存未跟踪文件；部署来源明确标记为上述提交，双域全资源核验确认上传内容与 `dist` 一致。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-mode-fixed-integer-data.zip` 含且仅含 **323** 个构建文件、未压缩 **5,853,590 B**、压缩 **2,341,881 B**，SHA-256 `ba13fd28c84209a9c877b0058585d73bee8137dfdda349b9c1932ba14b8dbb47`；文件清单和逐文件字节与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `8c01f1b7bceb61a505279870979e185ba7aa7a9eced565366849819b5836600c` |
| `assets/index-B_V-fm4L.js` | 652,377 B | `d1bae84681c09a02f141a203e1c52e6b54d92090e8d16e0c537c9d5797bb4547` |
| `assets/index-DaZ98rFV.css` | 227,630 B | `5a45c116d254940edaa38967f6c2e2eee31cf70879b40554fa1326b5db390452` |
| `assets/TopicPage--0oA980A.js` | 105,378 B | `9c90e0cc2404f23b213aeb3c12a4e1a3fe3b8ed0cb7d9ab3962a736f96fbefbd` |
| `assets/PrimaryModeAnimation-DiRTg3My.js` | 5,457 B | `76dbd5dcc55103550b8e3a30c416c534c48ea9a4436e7773db66fa458a6120ae` |


## 小学数学：固定整数记录的极差专题发布归档（2027-01-01）

**范围**：`primary-range-fixed-integer-data`，仅讲固定非空整数记录的极差，公式 `R=x_max−x_min`。虚构记录 A `[9,4,16,7,12]` 得 `16−4=12`；记录 B `[4,4,5,15,16,16]` 与 A 具有相同端点、极差也为 12，但中间记录不同；记录 C `[6,11,8,9]` 得 `11−6=5`。重复记录保留；极差只由最大值和最小值决定，不能描述中间数据的分散情况。范围不扩展到其他离散程度指标、异常值、分组数据、总体推断或开放输入。定义及局限参考 [NIST/SEMATECH e-Handbook §1.3.5.6](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm)；不据此推断中国课程年级映射，主题保持 `draft`、`lastReviewed=null`。

**本地验证**：极差模型、动画、主题登记与覆盖定向 Vitest **92/92**；全量 Vitest **473 个测试文件、3,018/3,018**。严格 TypeScript、**242** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,006/1,013**，7 项范围外失败为课程导航 4 项（320px 首页、窄屏课程目录面板、dark/light 主题各 1 项）、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。`dist` 共 **324** 个文件、未压缩 **5,865,132 B**；专属动画块 `assets/PrimaryRangeAnimation-CsZ6x7vK.js` **5,554 B**。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `90f961402b95278f8c814ddadd4e1c0d7dba0ffa` 已推送并 fetch 核对至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `02e4c6fe-4324-4442-a4bf-775168a5186d`，来源提交 `90f9614`，别名 [https://02e4c6fe.mathphysics-3d.pages.dev](https://02e4c6fe.mathphysics-3d.pages.dev)。正式域专题页 [https://mathphysics-3d.pages.dev/#/topic/primary-range-fixed-integer-data](https://mathphysics-3d.pages.dev/#/topic/primary-range-fixed-integer-data) 与[本次部署别名专题页](https://02e4c6fe.mathphysics-3d.pages.dev/#/topic/primary-range-fixed-integer-data) Chromium 各 **3/3**。两域全部 **324** 个构建文件各自均 HTTP 200，响应长度与 SHA-256 逐项匹配，共 **648/648**。Wrangler 提示工作区有既存未跟踪文件；部署记录明确标记来源为 `90f9614`，资源逐项核验与本地 `dist` 一致。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-range-fixed-integer-data.zip` 含且仅含 **324** 个构建文件、未压缩 **5,865,132 B**、ZIP **2,345,574 B**，SHA-256 `f2143f2c5b22d0e1907bc876d9d0cf65252c85b6f2a949968c034e803868b929`；文件清单及逐文件字节均与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `66711e0a9d420603c36895fe231bcd7448b44cd4f23750ff4c55d13b32260c81` |
| `assets/index-DzEcVnWF.js` | 653,410 B | `fcc15a929515aa0844fb73f5e4d5bcabb5059d17e23bd9742df4f1bb56a864c0` |
| `assets/index-BHksL5e8.css` | 228,815 B | `52990b9d469bc5267036b023a15292645564797c04b8c782b3765b00cce1f17d` |
| `assets/TopicPage-D84BRXvl.js` | 105,532 B | `0192de30c46f24565c7f99a71268139c3449b06f7e9fe538c4ee91f497b267a2` |
| `assets/PrimaryRangeAnimation-CsZ6x7vK.js` | 5,554 B | `ee959b12cdcb4b3f6379eed2b25a81e3a5091b000c045dd9ae51d1cc1d26156e` |


## 小学数学：固定整数记录的四分位距专题发布归档（2027-01-01）

**范围**：`primary-interquartile-range-fixed-integer-data`，只用两组固定虚构整数展示四分位距 `IQR=Q₃−Q₁`。7 条记录 `[3,5,6,9,12,14,18]` 排除总体中位数 9 后，`Q₁=5、Q₃=14、IQR=9`；8 条记录 `[2,4,6,7,9,10,12,14]` 分成两半后，`Q₁=5、Q₃=11、IQR=6`。本专题采用与现有箱线图相同的上下半组各取中位数约定，并说明四分位数存在不同计算约定，不称该算法为唯一规则。仅解释 Q₁ 到 Q₃ 之间中间 50% 数据的跨度；不含异常值围栏、其他离散程度指标、分组数据、总体推断或开放输入。定义与解释参考 [NIST Dataplot IQR](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/iqrange.htm)、[OpenStax Introductory Statistics 2e §2.3](https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data) 与 [NIST Box Plot](https://www.itl.nist.gov/div898/handbook/eda/section3/boxplot.htm)；不据此推断中国课程年级映射。

**本地验证**：IQR 模型、专属四阶段动画、主题登记与覆盖定向 Vitest **88/88**；完整 Vitest **475 个测试文件、3,026/3,026 项**通过。严格 TypeScript、**243** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。本专题 Chromium **3/3**。全站根路径 Production-preview E2E 共 **1,016** 项，**1,010** 项通过、**6** 项范围外失败：课程导航 320px 首页、目录面板、dark/light 各 1 项，混联电路公式 320px 横溢 1 项，阶段七首页 320px 横溢 1 项；全站 E2E 不记为通过。`dist` 共 **326** 个文件、**5,878,964 B**；专属动画块 `assets/PrimaryInterquartileRangeAnimation-y_QgIF_k.js` **5,898 B**。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `fa57ffc4d642255335db4638e9ad841e959500a7` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 后与远端一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `9cdb34ae-763d-4416-87a1-55e594847ca4`，来源提交 `fa57ffc`，别名 [9cdb34ae.mathphysics-3d.pages.dev](https://9cdb34ae.mathphysics-3d.pages.dev)。正式域专题页与部署别名专题 Chromium 各 **3/3**；正式域与别名全部 **326** 个 `dist` 文件各 **326/326** 次 HTTP 200、共 **652/652**，响应长度与 SHA-256 逐项匹配本地构建。Production 上传的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-interquartile-range-fixed-integer-data.zip` 仅含 **326** 个构建文件，未压缩 **5,878,964 B**、ZIP **2,349,935 B**，SHA-256 `9de6b727a1efc83595d369cf67cc660e239347126b4918b39908c58933742b51`；文件集与每个文件字节均和 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `2b484445595ebb1d3257f1bfbb266acd2e10f3a8a0766235acc72e83a125b0ba` |
| `assets/index-B4iYORfl.js` | 654,783 B | `d8909bda61cffdd5266fa4a01c52624f3687fa9628066ce48a845e04e105a97a` |
| `assets/index-Bn_rwxoJ.css` | 229,922 B | `9352c11707633506a8f1833a008d71689064295eebacfcdb261c6eec1d0e40f4` |
| `assets/PrimaryInterquartileRangeAnimation-y_QgIF_k.js` | 5,898 B | `7d87255c9047c1973390961deb2bb4c89ee8020c9dbc9004a217cbb28355e4c0` |


## 小学数学：固定整数记录的平均绝对偏差专题发布归档（2027-01-01）

**范围**：`primary-mean-absolute-deviation-fixed-integer-data`，仅以算术平均数为中心计算固定整数记录的平均绝对偏差：`MAD=(1/n)Σ|xᵢ−x̄|`。示例 `[2,4,4,6]` 的 `x̄=4`、绝对偏差 `[2,0,0,2]`、MAD 为 1；`[1,3,5,7]` 的 `x̄=4`、绝对偏差 `[3,1,1,3]`、MAD 为 2。明确区别以中位数为中心的中位绝对偏差，不扩展到其他离散程度指标、分组数据、总体推断或开放输入。计算步骤参考 [Khan Academy 的 MAD review](https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/other-measures-of-spread/a/mean-absolute-deviation-mad-review)；原数据单位和术语区别参考 [Statistics by Jim 的 MAD 说明](https://statisticsbyjim.com/basics/mean-absolute-deviation/)。主题保持 `draft`、`lastReviewed=null`。

**本地验收**：模型、专属四阶段动画、主题登记与覆盖定向 Vitest **92/92**；完整 Vitest **477 个测试文件、3,036/3,036 项**通过。严格 TypeScript、**244** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。MAD 专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,012/1,019**；7 项范围外失败为课程导航 320px 首页、目录面板、dark/light 场景各 1 项，混联电路公式窄屏 1 项，阶段七首页 320px 与 768px 各 1 项；全站 E2E 不记为通过。`dist` 共 **327** 个文件、**5,891,196 B**；专属动画块 `assets/PrimaryMeanAbsoluteDeviationAnimation-Dnf_08_h.js` **5,329 B**。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `2dd3dd1efc18903bae3914b9e46367999e538be7` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 与 GitHub API 均核对远端一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `c812ab63-a102-45e5-bd19-a6d8bad77f88`，来源提交 `2dd3dd1`，部署别名 [c812ab63.mathphysics-3d.pages.dev](https://c812ab63.mathphysics-3d.pages.dev)。正式域专题页与部署别名专题 Chromium 各 **3/3**；两域全部 **327** 个 `dist` 文件共 **654/654** 次 GET 均 HTTP 200，响应体长度与 SHA-256 逐文件匹配本地构建。Production 上传的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-mean-absolute-deviation-fixed-integer-data.zip` 仅含 **327** 个构建文件，未压缩 **5,891,196 B**、ZIP **2,353,939 B**，SHA-256 `438cd4c91e2ce72bd36161a0c535ab74c2545623e884bd653fc2fdccfc481c81`；文件集与逐文件字节均和 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `e1822c4f7cb7b575180eab6198537f1401477ac41c7c079714526312c453bd75` |
| `assets/index-CSzY6hkk.js` | 656,418 B | `9e145158a128e177dd2f53ab0e62716e019a31ca769335d0a1e5374813c0bf36` |
| `assets/index-7Ms0n9No.css` | 230,767 B | `27b7774f8dd1524e74cf509b3dac3e511a276bcdbd427ecf094e9250a547fcd5` |
| `assets/TopicPage-DGvz7Qh8.js` | 105,972 B | `8ba98621348cd777864368129aadb38205f2e46d0dcee1463ee2a3a668c9c327` |
| `assets/PrimaryMeanAbsoluteDeviationAnimation-Dnf_08_h.js` | 5,329 B | `9266e0041884e0e52009f7053b4cd070a93b05df7cc3fe5a90362395adb248bd` |

Turnstile 仍延后至所有内容批次完成后。


## 小学数学：固定整数记录的方差与标准差专题发布归档（2027-01-01）

**范围**：`primary-variance-standard-deviation-fixed-integer-data`，只针对固定整数记录整体计算总体方差与标准差，分母为 `N`：`σ²=(1/N)Σ(xᵢ−μ)²`、`σ=√σ²`。三组固定记录 `[1,1,3,3]`、`[0,0,4,4]`、`[2,2,2,2]` 的均值均为 2，方差依次为 1、4、0，标准差依次为 1、2、0。明确不使用样本 `n−1` 分母、不做总体推断、不扩展到随机变量分布或样本估计；方差单位为原记录单位的平方，标准差回到原记录单位。公式分母与标准差定义参考 [OpenStax Introductory Statistics 2e §2.7](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data)，单位关系参考 [NIST/SEMATECH e-Handbook：Measures of Scale](https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm)。主题保持 `draft`、`lastReviewed=null`。

**本地验收**：模型、五阶段专属动画、主题登记与覆盖/基线定向 Vitest **92/92**；完整 Vitest **479 个测试文件、3,044/3,044 项**通过。严格 TypeScript、**245** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过。专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,015/1,022**；7 项范围外失败为课程导航 320px 首页、目录面板、dark 与 light 各 1 项，混联电路公式窄屏 1 项，阶段七首页 320px 1 项，以及简谐能量动画重播进度断言 1 项；最后一项单独复测 **1/1** 通过。全站 E2E 不记为通过。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `ea5763e7702fd989a35e6dffcba130a73eddd108` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 与 GitHub API 均核对远端一致。Cloudflare Pages `mathphysics-3d` Production/main 部署 ID `55c8a60a-c317-4c03-8104-990c21cc23bf`，来源提交 `ea5763e`，部署别名 [55c8a60a.mathphysics-3d.pages.dev](https://55c8a60a.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名专题 Chromium 各 **3/3**；两域全部 **328** 个 `dist` 文件共 **656/656** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐文件匹配本地构建。Production 上传的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-variance-standard-deviation-fixed-integer-data.zip` 仅含 **328** 个构建文件，未压缩 **5,905,477 B**、ZIP **2,357,535 B**，SHA-256 `0a9e56cf89660ab040b8808cdd2e86e3432831b41f5503970da4dba1abcf73f9`；文件集与逐文件字节均和 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `676d66098cd27e572308318c18c11bc1ed93df9c1e614b309c9322c555f3ec57` |
| `assets/index-BHEomNil.js` | 658,112 B | `372a85fb508c3cd70c2570b76596552662565357e7d04de312d0738ef42f9941` |
| `assets/index-DKyU0Buy.css` | 231,745 B | `37c1856eed36ff408d6def9af0ce5b60fa0111ef8f3d334cbc44310fca9d3f7f` |
| `assets/TopicPage-GEnuIDtl.js` | 106,188 B | `0f25b2bc20c886e39db13e1be40d0dea221b4cd34b2a0bb3177f32877bc493a6` |
| `assets/PrimaryVarianceStandardDeviationAnimation-DqFa1abd.js` | 6,409 B | `f84c0a13da32ffa69c54a646a530d9b4dd0dad5a537a19c0d6c6c73f0113c04c` |

Turnstile 仍延后至所有内容批次完成后。


## 高中数学：固定整数样本的样本方差与样本标准差专题发布归档（2027-01-01）

**范围**：`senior-sample-variance-standard-deviation-fixed-integer-data`，固定整数样本 `[2,4,6]`：`n=3`、`x̄=4`、平方离差和 `8`、`n−1=2`、`s²=4 u²`、`s=2 u`。五阶段专属 SVG 动画与练习仅覆盖均值、平方离差、`n−1` 分母、样本方差和样本标准差；不扩展到总体方差重讲、随机变量分布、随机抽样/模拟、标准误、置信区间或推断检验。公式与定义参考 [OpenStax Introductory Statistics 2e §2.7](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data)；[教育部高中课程方案通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html) 仅作课程框架背景，不用于断言具体教材、模块或年级映射。专题保持 `draft`、`lastReviewed=null`。

**本地验收**：源码提交 `d9214592f27f99e86021b57a0192f2fcb8f51adc` 已推送至授权公开 `sincalaway/MathPhysics-3D` 的 `main`，GitHub API 核对远端一致。完整 Vitest **482 个文件、3,051/3,051 项通过**；严格 TypeScript、**246** 条主题索引、`git diff --check` 和根路径 Production 构建通过。专题 Chromium 本地 **3/3**。全站根路径 Production-preview E2E **993/1,025**，32 项失败：课程导航 5 项、混联电路公式 1 项、阶段七首页窄屏 1 项、既有高中专题首页计数断言 25 项；如实保留失败数，不记为全站通过。构建保留既有 Zod 注释提示与约 **891.51 kB** Cuboid 分块警告；`dist` 为 **329** 个文件、**5,916,368 B**。

**公开仓库与 Production**：Cloudflare Pages `mathphysics-3d` 环境 **Production**、分支 `main`、来源提交 `d921459`，部署 ID `14b4d0f8-5194-4274-a9f3-0245cce9645c`，别名 [14b4d0f8.mathphysics-3d.pages.dev](https://14b4d0f8.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 和部署别名专题 Chromium 各 **3/3**；两域的全部 **329** 个资源逐项 HTTP 200、响应长度与 SHA-256 均匹配 `dist`，共 **658/658** 项。部署上传 255 个文件、复用 74 个缓存文件。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-senior-sample-variance-standard-deviation-fixed-integer-data.zip` 含 **329** 个构建文件，未压缩 **5,916,368 B**、ZIP **2,361,228 B**，SHA-256 `ed3b7c141d07f4eafdabf664c2183298d368d0bbe9712fab13bdd414713a9d07`；文件集与逐文件字节均和 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `b962e6eaa845ceb4bc0f5dff0aaed528ff14081296782f3da9c0e12b5193c690` |
| `assets/index-Bg17hjos.js` | 659,832 B | `374f4de24c72bd75904fc03c282ecb5c10d7b199e001c23d53385ec6dee4c8f0` |
| `assets/index-DKyU0Buy.css` | 231,745 B | `37c1856eed36ff408d6def9af0ce5b60fa0111ef8f3d334cbc44310fca9d3f7f` |
| `assets/TopicPage-DOQ9I6nq.js` | 106,420 B | `77b5bacb0217247fd07c50ec44722b4c0f91382be6214c104ec0ea0498b8db7d` |
| `assets/SeniorSampleVarianceStandardDeviationAnimation-BdxHT3YZ.js` | 4,714 B | `b287e058bccfa971b41827e6407fabe3d9b21b2831c3da2fc9733c032e843984` |

Turnstile 仍延后至所有内容批次完成后。


## 高中数学：固定整数样本的样本均值标准误估计专题发布归档（2027-01-01）

**范围**：`senior-standard-error-fixed-integer-sample`，仅以固定样本 `[2,4,6]` 示范 `n=3`、`x̄=4`、既有样本标准差 `s=2 u`，并估计 `SÊ(x̄)=s/√n=2/√3 u≈1.1547 u`。公式依赖独立同分布抽样模型；固定记录不能证明模型成立，也不提供重复抽样波动证据。滑条 `n=2…12` 仅在固定 `s=2 u` 下展示公式值，不生成新样本。只引用样本均值抽样标准差 `σ/√n` 与未知 `σ` 时 `s/√n` 的估计公式，不扩展至抽样分布形状、中心极限定理、t 分布教学、置信区间、检验、p 值或其他推断。公式参考 [OpenStax Introductory Statistics 2e §7.1](https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages) 与 [§8.2](https://openstax.org/books/introductory-statistics-2e/pages/8-2-a-single-population-mean-using-the-student-t-distribution)；教育部高中课程方案通知仅作框架背景，不推断具体教材、模块或年级映射。专题保持 `draft`、`lastReviewed=null`。

**本地验收**：模型、专题登记和专属五阶段动画定向 Vitest **93/93**；完整 Vitest **485 个测试文件、3,059/3,059 项通过**。严格 TypeScript、**247** 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,022/1,028**；6 项范围外失败为课程导航 320px 首页、目录面板、dark/light 各 1 项，混联电路公式 320px 页面溢出 1 项，阶段七首页 320px 溢出 1 项；全站 E2E 不记为通过。`dist` 共 **331** 个文件、**5,928,705 B**；专属动画块 `assets/SeniorSampleMeanStandardErrorAnimation-DVrDaf70.js` **4,713 B**。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `da5010ea1adde85f76d74fc9e363de5715feceab` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 为 **Production/main**、来源提交 `da5010e`，部署 ID `ad8c1d3f-2c95-4eff-8b57-495de6ef0b45`，别名 [ad8c1d3f.mathphysics-3d.pages.dev](https://ad8c1d3f.mathphysics-3d.pages.dev)。[正式域专题页](https://mathphysics-3d.pages.dev/#/topic/senior-standard-error-fixed-integer-sample)与[本次部署别名专题页](https://ad8c1d3f.mathphysics-3d.pages.dev/#/topic/senior-standard-error-fixed-integer-sample) Chromium 各 **3/3**。正式域与别名全部 **331** 个 `dist` 文件各 **331/331**、共 **662/662** 次 GET 均 HTTP 200，响应长度和 SHA-256 逐项匹配本地构建；部署上传 258 个文件、复用 73 个缓存文件。Production 发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-senior-standard-error-fixed-integer-sample.zip` 含且仅含 **331** 个 `dist` 文件，未压缩 **5,928,705 B**、压缩 **2,366,284 B**，SHA-256 `a15d657c42b7603b3bb6555d001b148bac8af2be7f02be409b0ced159785ee2b`；ZIP 文件集和逐文件内容均与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `bdef1e37755b92858aee1f5b17d04bb93c66369f37c95ee4a0248ff35ecb72e5` |
| `assets/index-DznT_8HH.js` | 661,863 B | `3138a7705dfc5e09a30192d35a7c06638b5282aab99be6a038ee4439581a4fba` |
| `assets/index-Cqjt5jxA.css` | 231,845 B | `39bfbf88f8e895bd1a9f689898c8577d539bf5f14707391e3d86491a8c2d58e8` |
| `assets/TopicPage-DMACN8K7.js` | 106,695 B | `fe75d81e9bcb77d1b326e0f23c4e2d298c45b9d0296c61edc284da954e2df532` |
| `assets/SeniorSampleMeanStandardErrorAnimation-DVrDaf70.js` | 4,713 B | `482723eaa95a654aa1fedf558b44fdb08466514f647b5837715b17b3d9003519` |

Turnstile 继续留到所有内容批次完成后。


## 高中数学：定积分入门——用左右矩形和逼近 y=x 在 [0,2] 上的面积专题发布归档（2027-01-02）

**范围**：`senior-riemann-sums-linear-area`，仅以 `f(x)=x`、区间 `[0,2]` 演示定积分入门。将区间等分为 `n=1…16` 段，`Δx=2/n`、`xᵢ=2i/n`；左和 `Lₙ=2−2/n`、右和 `Rₙ=2+2/n`，差为 `4/n`。两和在 `n→∞` 时趋于 2，曲边区域面积为 `∫₀²x dx=2`；有限 `n` 的矩形和只是近似。使用专属五阶段 SVG 展示与可调分割数，不扩展到一般函数积分算法。公式参考 [OpenStax Calculus Volume 1 §5.1 Approximating Areas](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas) 与 [§5.2 The Definite Integral](https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral)；本例通项由定义针对 `y=x` 推导，不称作教材原例公式，也不推断具体教材年级映射。专题保持 `draft`、`lastReviewed=null`。

**本地验收**：模型、主题和专属动画定向 Vitest **109/109**；完整 Vitest **487 个测试文件、3,072/3,072 项通过**。严格 TypeScript、**248** 条主题索引、`git diff --check`、`VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,023/1,031**；6 项范围外失败为课程导航的首页 320px 溢出、目录面板 320px 溢出及 dark/light 窄屏目录各 1 项，初中混联电路公式 320px 溢出 1 项，阶段七首页 320px 溢出 1 项；另有 RC 放电标题与初中同类项首页入口两项经隔离复核 **2/2**。全站 E2E 不记为通过。根路径 `dist` 共 **332** 个文件、**5,940,591 B**；保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `bdaea6dd32434aad47510b276e8b62f27ad45871` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 为 **Production/main**、来源提交 `bdaea6d`，最终部署 ID `c55956da-4ba5-4d10-a914-b87ec43ee245`，别名 [c55956da.mathphysics-3d.pages.dev](https://c55956da.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与本次部署别名的专题 Chromium 各 **3/3**；两域全部 **332** 个 `dist` 文件各 **332/332**、共 **664/664** 次 GET 均 HTTP 200 且 SHA-256 与本地构建逐项一致；最终部署上传 251 个文件、复用 81 个缓存文件。首次使用默认 GitHub Pages 前缀的部署别名 `be27c088.mathphysics-3d.pages.dev` 未通过线上检查，随后以 `VITE_BASE_PATH=/` 重建并由上述最终 Production 部署取代。最终发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-senior-riemann-sums-linear-area.zip` 含且仅含 **332** 个构建文件，未压缩 **5,940,591 B**、压缩 **2,370,563 B**，SHA-256 `5fd5d4e911d916b38ace3d4846aa6430b05395fc4a9e1e73cd3e49f551f57716`；已逐文件核对 ZIP 文件集及内容与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `a2b3ef16cba230085e0d20ffbb2c4c8ddddcc3d84b73d1e2a284b8362f5bc75c` |
| `assets/index-BqeyXVD8.js` | 663,596 B | `652b0738384f6de857b4ec1b3342aef3a4bbee1044a92b4cb44abbff116dceb0` |
| `assets/index-Cqjt5jxA.css` | 231,845 B | `39bfbf88f8e895bd1a9f689898c8577d539bf5f14707391e3d86491a8c2d58e8` |
| `assets/TopicPage-BoLXKCbs.js` | 106,897 B | `14090f2ec436e0855724231c48e1fc5046366acbbc8c15dcd9fa048cf8d8749c` |
| `assets/SeniorRiemannSumsLinearAreaAnimation-SVxEuh6j.js` | 5,083 B | `30f0243912f7ade557f9053b1ffaf698dff1c999aae4c03fae5e3fdf37b3fe5d` |

Turnstile 仍延后至所有内容批次完成后。


## 小学数学：固定整数数据的频数表——逐值计数与总数核验专题发布归档（2027-01-02）

**范围**：`primary-frequency-table-fixed-integer-data`，仅展示固定 15 条虚构整数记录 `[2,1,3,2,4,1,5,3,2,4,1,2,5,3,4]`，升序列出不同值 `1、2、3、4、5`，频数为 `3、4、3、3、2`，合计 15 并与记录条数核对。专属四阶段 SVG 依次展示记录、升序不同值、逐值计数和总数核验；不重复众数判断，也不扩展到相对频数、百分率、概率、其他统计量或开放输入。频数定义及合计关系参考 [OpenStax Introductory Statistics 2e §1.3](https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement)；逐值整数频数表方法参考 [NIST Integer Frequency Table](https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/intfreq.htm)，不采用该页面针对卡方检验的低频合并建议。主题保持 `draft`、`lastReviewed=null`，不推断具体中国教材年级映射。

**本地验收**：模型、主题登记与覆盖定向 Vitest **87/87**；主题总量汇总断言 **10/10**；完整 Vitest **488 个测试文件、3,081/3,081**。严格 TypeScript、**249** 条主题索引检查、`git diff --check` 与根路径 `VITE_BASE_PATH=/` Production 构建通过。专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,027/1,034**；7 项范围外失败为课程导航窄屏 4 项、混联电路公式窄屏 1 项、阶段七首页 320px 与 768px 横溢各 1 项，因此全站 E2E 不记为通过。`dist` 共 **333** 个文件、**5,952,428 B**；专属动画块 `PrimaryFrequencyTableAnimation-B9j4q2yS.js` **5,472 B**。构建保留既有 Zod 注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `e6b2d1c17847409fae8eb0ed77f74c0eaf58a5e5` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 部署 `9103db5a-b4bd-44bf-a68e-e36986003755` 为 **Production/main**、来源提交 `e6b2d1c`，别名为 [9103db5a.mathphysics-3d.pages.dev](https://9103db5a.mathphysics-3d.pages.dev)；Wrangler 上传 **259** 个新文件、复用 **74** 个缓存文件。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与本次部署别名的专题 Chromium 各 **3/3**。两域全部 **333** 个 `dist` 文件各 **333/333**、共 **666/666** 次 GET 均 HTTP 200，响应长度和 SHA-256 逐项匹配本地构建。Production 发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-frequency-table-fixed-integer-data.zip` 含且仅含 **333** 个构建文件，未压缩 **5,952,428 B**、压缩 **2,373,835 B**，SHA-256 `3c2c1573e9b36951871b6dd6ba3f323de82dc117d583381a0409e06a97c7c343`；已核对文件集及每个文件内容与 `dist` 一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `50be0e9fadd6f66f652f2f7cbbcc7905e44236f9a94eb6d266b351a62d77ee97` |
| `assets/index-BNFb2t8C.js` | 664,868 B | `7d91fdf172f0d03aa4d3dbcab0651cf44e8def05873c93d86377347d29751f12` |
| `assets/index-iSI1PxpL.css` | 232,911 B | `04aa9026a96dab2b58879eefb987f30217c5809f8f99e0cc1d21faea24fb5876` |
| `assets/TopicPage-_bUgSHp4.js` | 107,079 B | `f4e0b21688ea429c12f08988636172f397cf5ffc69adc5b1696078dae09fa546` |
| `assets/PrimaryFrequencyTableAnimation-B9j4q2yS.js` | 5,472 B | `246e69795b06f7b2d027eb7df1e77fedde13ed239ae8941bca56b208401391df` |

## 小学数学：用量角器测量和画整度角专题发布归档（2027-01-02）

**范围**：`primary-angle-measurement-protractor`，只处理 0°–180°整度角及每 1°一格的半圆量角器。测量时把量角器中心对准顶点、0°基线对齐起始射线，并从起始射线所在的正确 0°端读取另一射线；作图时按指定刻度定位第二条射线。只讲测量与按角度作图，不延伸到角分类、角相加、余角/补角、三角函数或综合几何。Common Core [4.MD.C.6](https://www.thecorestandards.org/Math/Content/4/MD/C/6/) 与 [4.MD.C.5(a)](https://www.thecorestandards.org/Math/Content/4/MD/C/5/a/) 仅作量角器测量/作图和角度单位理解的方法参考，不用于推断中国教材年级。主题保持 `draft`、`lastReviewed=null`。

**本地验收**：模型、专题登记和专属动画定向 Vitest **86/86**；总数基线更新为主题 **250**、小学数学 **62** 后，完整 Vitest **490 个测试文件、3,088/3,088 项通过**。严格 TypeScript、**250** 条主题索引、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Chromium **3/3**。全站根路径 Production-preview E2E **1,030/1,037**；7 项范围外失败为课程导航 5 项（320px 首页溢出、目录键盘收起/Escape 焦点、窄屏目录面板及 dark/light 各 1 项）、混联电路公式窄屏 1 项、阶段七首页 320px 横溢 1 项，因此全站 E2E 不记为通过。根路径 `dist` 共 **334** 个文件、**5,964,295 B**；专属动画块 `assets/PrimaryAngleMeasurementAnimation-B4tsIWlm.js` **5,118 B**。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `f438882b2ef076c70e30a90ad3945fdf6e83b30e` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 为 **Production/main**、来源提交 `f438882`，部署 ID `7791afd0-a485-40ba-98c7-6af12fc396c2`，别名 [7791afd0.mathphysics-3d.pages.dev](https://7791afd0.mathphysics-3d.pages.dev)。正式域专题页与本次部署别名专题页 Chromium 各 **3/3**。两域全部 **334** 个 `dist` 文件各 **334/334**、共 **668/668** 次 GET 均 HTTP 200，响应大小与 SHA-256 逐项匹配本地构建；Wrangler 上传 **260** 个新文件、复用 **74** 个缓存文件。Production 发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-primary-angle-measurement-protractor.zip` 含且仅含 **334** 个 `dist` 文件，未压缩 **5,964,295 B**、压缩 **2,382,017 B**，SHA-256 `0c48b368483afae14c9e97a0f65b171f2835f27f093c85f1a7cd8c5270ff7dc3`；已逐文件核对 ZIP 清单和内容与 `dist` 完全一致。

| `dist` 资源 | 大小 | SHA-256 |
| --- | ---: | --- |
| `index.html` | 628 B | `c1c78a9b2518b4fca8b17fcfa0b21fd9eaba82d4f5512f4b796818b7d3673b88` |
| `assets/index-CuzWQ024.js` | 666,157 B | `8542ce021e7341eeff3ac32e38f9d87229b5cb4abb02eaec7aeba0d9e664be3c` |
| `assets/index-DuiTjlrU.css` | 234,748 B | `5fb5f8030b6cdf0321530f2f883de9dfc6cb5545129e77f6ec26a999acc71d9d` |
| `assets/TopicPage-DCRhwYe8.js` | 107,278 B | `4303b4320c327e1353009782f9bda0bebd7f619bf2d8148a76ab6f88e5030289` |
| `assets/PrimaryAngleMeasurementAnimation-B4tsIWlm.js` | 5,118 B | `a1e247102264672690b1e7ec049f357e6d58fa8bf2fa5cade146d8524d45a82f` |

Turnstile 仍延后至所有内容批次完成后。

## 初中数学：对顶角相等专题发布归档（2027-01-02）

**范围**：新增 `junior-vertical-angles-equal`，仅讨论两条直线 AC、BD 相交于 O 所成的两组对顶角。以两组平角各等于 180°并消去共同邻角证明 `m(∠AOB)=m(∠COD)` 与 `m(∠BOC)=m(∠DOA)`；滑块 `θ=m(∠BOC)` 的 30°–150°只是演示范围。概念参考 [OpenStax Contemporary Mathematics §10.2](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，证明思路参考 [Khan Academy](https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-geometry/cc-7th-angles/v/proof-vertical-angles-are-equal)。不扩展到平行线/截线或综合角追踪；主题保持 `draft`、`lastReviewed=null`。

**本地验收**：专题模型、动画、覆盖和登记定向 Vitest **104/104**；完整 Vitest **495 个文件、3,119/3,119**。严格 TypeScript、**253** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,018/1,046**，28 项范围外失败涉及课程导航窄屏溢出、混联电路公式窄屏、其他专题入口/状态断言和简谐能量动画时序，因此全站 E2E 不记为通过。全站中失败的旧专题线性不等式与消元法，各自单 worker 定向复测 **3/3** 通过（合计 **6/6**）。`dist` 共 **338** 个文件、**6,001,493 B**；专属动画块 `assets/JuniorVerticalAnglesEqualAnimation-DNZorbwq.js` **5,635 B**。

**公开仓库与 Production**：源码提交 `a11bb11ad77bca291a0bbdd2a80eed2ff8f32877` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 部署 ID `10a445bc-0242-40f6-8c93-524104e43aa8` 为 **Production/main**、来源提交 `a11bb11`，部署别名 [10a445bc.mathphysics-3d.pages.dev](https://10a445bc.mathphysics-3d.pages.dev)。正式域与部署别名专题 Chromium 各 **3/3**；两域全部 **338** 个 `dist` 文件各 **338/338**、合计 **676/676** 次 GET 均 HTTP 200，响应大小及 SHA-256 逐项匹配本地构建；Wrangler 上传 **262** 个文件、复用 **76** 个缓存文件。Production 发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-junior-vertical-angles-equal.zip` 含且仅含 **338** 个 `dist` 文件，未压缩 **6,001,493 B**、压缩 **2,389,064 B**，SHA-256 `542736e9920a246304dd3c12a473938a7aabbe8cf6f2743eb590bc8877bc637d`；清单与逐文件字节 **338/338** 一致。

| `dist` 资源 | 大小 | SHA-256（本地与正式域、部署别名一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `a9236ec38b2c0af296f5fedaab57e8bea7335b4d88bb1fc9a0e38728992c4b9d` |
| `assets/index-D6xq4R87.js` | 670,203 B | `d3ec3e322cc599888a4b1d81017ad8a293403c7402392d67abab880885be336c` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-B95oBwmR.js` | 107,956 B | `1b3bcd847301b17dc842de3ba4855b7b639100104685c1ff46c9281956d44c97` |
| `assets/JuniorVerticalAnglesEqualAnimation-DNZorbwq.js` | 5,635 B | `e1de4b12c4c40f3db1ac437b3b3bb695790bbabdf60648c11b3c410bb8df8c12` |

Turnstile 仍延后至所有内容批次完成后。


## 初中数学：平行线被截线所截——内错角相等专题发布归档（2027-01-02）

**范围**：新增 `junior-alternate-interior-angles-equal`，只研究两条不同的平行线 ℓ₁、ℓ₂ 被截线 t 所截于 P、Q；内错角 `∠APQ` 与 `∠PQR` 满足 `m(∠APQ)=m(∠PQR)`。滑块 θ=30°–150°只是数值示例，不扩展到逆命题、同位角、外错角、同旁内角互补或综合角追踪。来源为 [OpenStax Contemporary Mathematics §10.2 Angles](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，不据此推断中国教材年级或版本映射；专题保持 `draft`、`lastReviewed=null`。

**本地验收**：专题模型、动画及覆盖登记定向 Vitest **93/93**；完整 Vitest **3,129/3,129**。严格 TypeScript、**254** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本专题 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,033/1,049**（16 项失败），不记为全站通过；10 个旧专题失败规格单 worker 复核 **29/29**。课程导航、混联电路公式及阶段七首页的 36 项聚焦复测为 **29/36**；6 项范围外窄屏溢出可复现：课程导航 4 项（320px 首页、目录面板、dark/light）、混联电路公式 1 项（页面宽 327px）、阶段七首页 1 项（320px 页面宽 327px）。聚焦组另有一次课程目录键盘收起失败，单项复跑 **1/1** 通过，属于间歇现象。`dist` 共 **339** 个文件、**6,012,350 B**；专属动画块 `assets/JuniorAlternateInteriorAnglesEqualAnimation-DN5OfnqS.js` 为 **5,640 B**。

**公开仓库与 Production**：源码提交 `6aa349044e173cbeeb5de6f0e5f00ab2a4730d16` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 部署 `02bbe051-319d-4ae7-839d-fdcf99d31d50` 为 **Production/main**、来源提交 `6aa3490`，部署别名为 [02bbe051.mathphysics-3d.pages.dev](https://02bbe051.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与本次部署别名专题 Chromium 各 **3/3**。两域全部 **339** 个 `dist` 文件各 **339/339**、共 **678/678** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地构建；Wrangler 上传 **263** 个新文件、复用 **76** 个缓存文件。Production 发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-junior-alternate-interior-angles-equal.zip` 含且仅含 **339** 个构建文件，未压缩 **6,012,350 B**、压缩 **2,396,835 B**，SHA-256 `d83c1fa8f58b268fabc9c1e7c31968d042c04ec73697a06c6ced01f7261dd996`；已逐文件核对 ZIP 与 `dist` 内容完全一致。

| `dist` 资源 | 大小 | SHA-256（本地与正式域、部署别名一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `ab7e73b362017403a48d153d7b562729a9c174e35a025a051bf543527d3b753c` |
| `assets/index-mXs8I5HQ.js` | 671,647 B | `099ee7fb8adc6e8cde8e5b5e4107b0a2bbb3e1a5a94387854b51273fa0deb8d6` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-0Od7NFSZ.js` | 108,176 B | `669e79ba9c3538cc43c791093cb136539124f39c54e2c7a0404a3c244c2254e0` |
| `assets/JuniorAlternateInteriorAnglesEqualAnimation-DN5OfnqS.js` | 5,640 B | `58da1d4ccf21b3c3794d19e49862f960d86cefd644ed4c9319621831d84ad190` |

Turnstile 仍延后至所有内容批次完成后。

## 初中数学：平行线被截线所截——同位角相等专题发布归档（2027-01-02）

**范围**：专题 `junior-corresponding-angles-equal` 只演示两条平行线 ℓ₁、ℓ₂ 被一条截线 t 所截时，标记的同位角 `∠BPR` 与 `∠DQP` 相等。默认 θ=60°，30°–150°为交互示例范围；不扩展到逆命题、其他截线角关系或综合角追踪。数学概念参考 [OpenStax Contemporary Mathematics §10.2 Angles](https://openstax.org/books/contemporary-mathematics/pages/10-2-angles)，不据此推断中国教材年级或版本；专题保持 `draft`、`lastReviewed=null`。

**本地验收**：完整 Vitest **497 个测试文件、3,139/3,139**；严格 TypeScript、**255** 条主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,030/1,052**，故不记为全站通过。首轮 22 项失败中，16 项旧专题入口/状态用例隔离后 **16/16** 通过（其中遗漏匹配的固定整数直方图首页用例另行 **1/1**）；6 项范围外窄屏溢出仍可复现：课程导航 4 项、混联电路公式 1 项、阶段七首页 1 项。`dist` 共 **340** 个文件、**6,023,430 B**；专属动画资源 `assets/JuniorCorrespondingAnglesEqualAnimation-8fPiQ6Rm.js` 为 **5,907 B**。构建保留既有 Zod 第三方注释提示及约 **891.51 kB** Cuboid 分块警告。

**公开仓库与 Production**：源码提交 `5f9383717dbbe7098a751df6914c8b89d51556e1` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 部署 `e57ded5d-9781-4e2e-a1d1-3ded2f1c55cb` 为 **Production/main**、来源提交 `5f93837`，部署别名为 [e57ded5d.mathphysics-3d.pages.dev](https://e57ded5d.mathphysics-3d.pages.dev)。正式域 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev) 与部署别名的本专题交互均通过：主题入口、角度滑块至 150°、练习正确反馈、320px 横向键盘滚动及深链刷新。两域全部 **340** 个 `dist` 文件共 **680/680** 次 GET 均 HTTP 200，响应长度与 SHA-256 逐项匹配本地构建。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-junior-corresponding-angles-equal.zip` 含且仅含 **340** 个 `dist` 文件，未压缩 **6,023,430 B**、压缩 **2,395,971 B**，SHA-256 `075fa21fc01fa42f4821c72100f48b6e6ac31bc7290825f498605b5c96cb9bf4`；ZIP 文件集与每个文件的字节内容逐项一致。

| `dist` 关键资源 | 大小 | SHA-256（本地与正式域、部署别名一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `2da7e4460985bf9a6b94f87b9d6f762e26d4c6c5d992527375c612995f426d40` |
| `assets/index-6TGkWGLT.js` | 673,054 B | `a82a6c81becbbb766ec6f4f5c034cfdf249d8325967561967ff79eefab872391` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-CMDtMzv0.js` | 108,383 B | `4d124edaaf7ac4f578a20be99769c448624302d17322f13adcdaa13c59a9b22d` |
| `assets/JuniorCorrespondingAnglesEqualAnimation-8fPiQ6Rm.js` | 5,907 B | `72ea943d04767220cba43fe26b30e06d83303260c72be102660a9b2769d685ec` |

Turnstile 仍延后至所有内容批次完成后。


## 初中数学：平行线被截线所截——同旁内角互补专题发布归档（2027-01-02）

**范围**：新增草稿专题 `junior-same-side-interior-angles-supplementary`，仅讨论两条不同平行线 ℓ₁、ℓ₂ 被同一截线 t 所截时，同侧且位于两平行线之间的 `∠APQ` 与 `∠BQP` 满足 `m(∠APQ)+m(∠BQP)=180°`。证明先由反向射线得到平角，再把辅助角 `∠APD` 与 `∠BQP` 作为对应角相等代入；对应角只作证明辅助，不扩展成独立教学。动画 θ=30°–150°、默认 60°，另一角为 `180°−θ`；示例 64°→116°、练习 128°→52°。不扩展到逆命题、其他截线角关系或综合角追踪。参考 [CK-12 Basic Geometry Concepts §3.6 · Same Side Interior Angles](https://flexbooks.ck12.org/cbook/ck-12-basic-geometry-concepts/section/3.6/primary/lesson/same-side-interior-angles-bsc-geom/)；教育部《义务教育数学课程标准（2022年版）》只作第四学段范围背景，不据此声称具体教材映射已核实。专题保持 `draft`、`lastReviewed=null`。

**本地验收**：专题定向 Vitest **108/108**；完整 Vitest **498 个测试文件、3,149/3,149**。严格 TypeScript、**256** 项主题索引检查、`git diff --check` 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本专题根路径 Production-preview Chromium **3/3**。全站根路径 Production-preview E2E **1,049/1,055**，不记为全站通过；6 项范围外失败为课程导航窄屏 **4** 项、混联电路公式窄屏 **1** 项（页面实测宽 327px）、阶段七首页窄屏 **1** 项（页面实测宽 327px）。`dist` 共 **341** 个文件、未压缩 **6,035,454 B**；专属动画块 `assets/JuniorSameSideInteriorAnglesSupplementaryAnimation-BLqHV7SP.js` 为 **6,359 B**。

**公开仓库与 Production**：源码提交 `fc0cbf7db722d9f236316da39e768cca3f022f86` 已推送至授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，fetch 核对远端 SHA 一致。Cloudflare Pages `mathphysics-3d` 部署 `d28d88b0-e08b-40d4-aba5-070a6a77ed14` 为 **Production/main**、来源提交 `fc0cbf7`，部署别名为 [d28d88b0.mathphysics-3d.pages.dev](https://d28d88b0.mathphysics-3d.pages.dev)。正式域与该部署别名的专题 Chromium 各 **3/3**；两域全部 **341** 个 `dist` 文件各 **341/341**、共 **682/682** 次 GET 均 HTTP 200，响应字节数与 SHA-256 逐项匹配本地构建。Production 发布的是根路径 `dist`。

**归档 ZIP**：`/workspace/mathphysics-fraction-next/dist-junior-same-side-interior-angles-supplementary.zip` 含且仅含 **341** 个构建文件，未压缩 **6,035,454 B**、压缩 **2,399,216 B**，SHA-256 `b5cef26fbb04bfc323953b010bc49c1c45d71b1aa5850ebf36cbab4479051dfd`；ZIP 文件集与每个文件的字节内容逐项一致。

| `dist` 关键资源 | 大小 | SHA-256（本地与正式域、部署别名一致） |
| --- | ---: | --- |
| `index.html` | 628 B | `a9237e61637f5dbff4cdf4cec62e0e5ed99e8c5d42d6456393b58d9ec11a38db` |
| `assets/index-Bqkd5yY-.js` | 674,563 B | `322bc8e3085496de158726f35509cdecfe4177c9b08f20964dd79f460c26e984` |
| `assets/index-BF6SPO2s.css` | 238,953 B | `2910841ef09226459f98ccf795525c8706a676f61cd0f4e8ddf0960702aa1f5e` |
| `assets/TopicPage-ChzIc-AR.js` | 108,625 B | `99715b0beda6cd4dd27202ea745511eeef15672f4319624b1e82aa86fa581000` |
| `assets/JuniorSameSideInteriorAnglesSupplementaryAnimation-BLqHV7SP.js` | 6,359 B | `9514dca51c7eec5d98b4c58eee8a77c89231534f4bcca86a27d48ad746c9df0c` |

Turnstile 仍延后至所有内容批次之后。
