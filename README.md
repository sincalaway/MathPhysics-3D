## 本地验证完成、Production 待部署：理想 RC 电路的电容充电（2026-12-13）

新增高中物理专题 `senior-rc-charging` 与动画 `senior-rc-charging-2d`。严格限于理想单电源、固定正电阻 R、固定正电容 C，从 `Vc(0)=q(0)=0` 开始的串联充电：`τ=RC`、`q=Cε(1−e^(−t/τ))`、`Vc=ε(1−e^(−t/τ))`、`I=(ε/R)e^(−t/τ)`、`Vr=εe^(−t/τ)`，满足 `Vc+Vr=ε`。进度 `p∈[0,1]` 映射 `t=5τp`，显示物理时间及 τ；5τ 仅达约 99.326%，不标为完全充满，初始电流为 `ε/R`。参数范围 R=100…10000 Ω、C=0.1…10 mF、电源 ε=1…24 V；默认 R=1000 Ω、C=1 mF、ε=10 V，τ=1 s。1τ 时 Vc≈6.321 V、I≈3.679 mA、Vr≈3.679 V；5τ 时 Vc≈9.933 V。模型排除放电、交流、非理想器件、内阻、漏电、寄生参数及其他网络拓扑。SVG 已修正为电源正端→电阻→电容→负端的单一串联路径，无旁路短接，充电填充限制在电容极板内。依据 [OpenStax University Physics Volume 2 §10.5 RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits) 与 [UC Davis Physics 9C §3.5 RC Circuits](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Physics_9C__Electricity_and_Magnetism/3%3A_Direct_Current_Circuits/3.5%3A_RC_Circuits)。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；自动化测试与独立代码审查不等同人工学科审核，中国教材章节映射尚待人工确认，320px 窄屏为桌面 Chromium 视口模拟。独立审查曾发现图示导线短接电容，已修复并添加拓扑和填充边界断言；无需将错误图示视为通过。

**本地验证**：运行时专题 **154** 项、高中物理 **25** 项，结构化索引 **154/154**。最终完整 Vitest **294 文件、1684 通过、0 失败**，退出码 0；严格 TypeScript 检查和 `VITE_BASE_PATH=/` 生产构建均退出码 0（仍有大于 500 kB 分块警告）。最终生产预览 RC 专题 Chromium **3 通过、0 失败、0 超时**（1 worker、无重试），全站 Chromium **659 通过、0 失败、0 超时**（4 workers、无重试），均由 Python 直接捕获退出码 0；本地预览首页 HTTP 200、curl 退出码 0，且与 `dist/index.html` 逐字节一致。首次完整 Vitest 因遗漏 RC 索引行及旧的 153/24 数量断言失败：294 文件中 292 通过、1680 通过、2 失败，退出码 1；更新索引和相关旧计数测试后重跑全过。

**Production 状态**：源码与本地验证归档提交 `ea92dfdefb9acb5ad17faeae6f39825af466b0a4` 已推送指定公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并经 fetch 验证一致。根路径上传包包含 227 个文件，ZIP SHA-256 为 `78c0dad84df486df3a75cd642c71e08ad967a15040d329b00544d2484b684ac9`，已与 `dist` 逐文件比对一致。访问 Cloudflare 项目概览时出现 Page not found，刷新后页面持续 Loading；尝试新开页面时浏览器返回 `ACTION_IN_DOUBT`，未获新部署状态。RC 版 Production 部署尚未确认完成；正式域名与本批部署别名的 Chromium、HTTP、SHA-256 和本地逐字节检查均待实测，不能把本地预览结果当作线上通过。


**2026-12-13 续查**：远端 `main` 与本地 `fe968ee1e70e57f3237d3d258c73638e557960cb` 一致；基于该提交重新执行 `VITE_BASE_PATH=/ npm run build` 成功，既有 RC 上传包与新构建的 227 个文件逐文件字节一致。新构建 SHA-256：`index.html` 为 `89795d1b747ef7df58e236ec50f14a5e1c3419b2f5a18ce41adfcdf1f020bcda`；`assets/index-DDWIPR3R.js` 为 `b7029ff38d3b2a23665f4f1c3a8578f832ea63361bc869e87217161f9428f1ab`；`assets/SeniorRcChargingAnimation-Bt1LxNn6.js` 为 `15d5dbaaeba018be8130cc61d292fa07d7d8073c6195340538c62f6c2df4215e`。已登录项目页重开仍停留 Loading；Wrangler 的过期认证令牌因认证服务不可达无法刷新，当前环境访问 Cloudflare API 和正式站连接超时。独立网页提取读取正式站首页显示旧版 153 个专题、高中物理 24 个；其不替代部署记录或浏览器专题核验。RC Production 仍未确认，部署 ID、正式域名和本批部署别名的线上 Chromium、HTTP 与资源字节核验仍待完成。
**2026-12-13 11:30 续查**：公开仓库仍为 `sincalaway/MathPhysics-3D`，默认分支 `main`，实查远端当时指向 `f8bf694e16a558f25406e3f2ef31851215f91d05`；对应 RC 本地构建的首页、入口 JS 和 RC 动画 JS SHA-256 与上一轮记录一致。当前环境直接请求正式站、Cloudflare API 与控制台均在 TLS 握手超时（curl 退出码 28）；项目页刷新仍未加载出部署列表。另一路独立网页提取显示正式首页仍为 153 个结构化专题、高中物理 24 个，不能当作本批部署记录或线上浏览器测试。尚未确认 RC Production 部署，正式域名与本批部署别名的 Chromium 专项及资源 HTTP/SHA-256/逐字节核验仍待完成。

下一候选专题：光电效应，拟仅研究单色光照射单一金属的单光子能量收支、阈频/阈波长和反向截止电压，不延伸到光伏器件或多光子过程；此为待检索分阶段实现候选，并非已经实现。参考候选来源：[OpenStax College Physics 2e §29.2](https://openstax.org/books/college-physics-2e/pages/29-2-the-photoelectric-effect) 与 [OpenStax University Physics Volume 3 §6.2](https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect)。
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

下一候选路线已改为光电效应，范围与来源列于本文件最新 RC 批次记录；尚未开始实现。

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

新增高中物理专题 `senior-rough-incline-work` 与二维 SVG 动画 `rough-incline-work-2d`。源码模型取沿固定斜面向下为正，物体以沿坡向下的正初速度运动；`g=9.8 m/s²`，质量、倾角、动摩擦因数和请求总位移在一次扫描中保持不变。`F_g=mg sinθ`、`N=mg cosθ`、`f_k=μ_kN`，支持力垂直位移且不做功，`W_g=F_gs`、`W_f=−f_ks`、`W_net=ΔK`，`K_i=mv_i²/2`、`K=K_i+W_net`、`v=√(2K/m)`。进度是请求位移比例而非时间；若净功使动能首次降至零，实际位移、功、动能和速率在首停位置截断，不模拟停后静摩擦、重新启动或反向运动。参数窗口为 `m=1…10 kg`、`v_i=1…8 m/s`、`θ=0…80°`、`μ_k=0…1.5`、`L=1…10 m`；默认 `m=2 kg、v_i=3 m/s、θ=30°、μ_k=0.8、L=6 m`。默认请求 1 m 时 `W_g=9.80 J`、`W_f≈−13.58 J`、`W_net≈−3.78 J`、`K≈5.22 J`；请求 3 m 时首停约 `2.381 m`。

专题保持 `reviewStatus: 'draft'`、`lastReviewed: null`。OpenStax [College Physics 2e §5.1 Friction](https://openstax.org/books/college-physics-2e/pages/5-1-friction) 与 [§7.2 Kinetic Energy and the Work-Energy Theorem](https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem) 已作为源码来源记录；这不等于人工学科审核或中国教材映射。严格 TypeScript、`VITE_BASE_PATH=/` 根路径生产构建已成功；Vitest **284 文件、1634/1634 通过**；定向专题验证 **28/28 通过**；生产预览专题 E2E **5/5 通过**。首次全站 Chromium E2E 634/638 通过、4 项失败（均为首页高中物理标题仍断言“十九项”）；已将断言更新为实际“二十项”：四个相关文件回归 15/15 通过；完整回归重测 **638/638 通过、0 失败**，退出码 0。当前运行时主题 **149**，其中高中物理 **20**；结构化内容索引计入本专题后 **142/149**，仍缺 7 个历史 ID。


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

下一有界专题候选：一维粗糙固定斜面沿坡向下运动的功—能关系；仅在本批完成发布归档后进入。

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

结构化内容索引新增 `senior-linear-force-work` 后为 **140/147**；仍缺 7 个历史 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-variance`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-expected-value`。下一有界专题为一维分段变力的 `F–s` 有符号面积与功—能关系；按路线图推进，固定小范围后再实现与验收。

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

新增 `senior-square-pyramid-volume-surface-area` 与动画注册项 `square-pyramid-volume-surface-area-3d`。范围限定正四棱锥：正方形底面边长 `a>0`、底面垂直高 `h>0`，不扩展到斜四棱锥、一般四棱锥或棱台。侧面斜高 `ℓ=√(h²+(a/2)²)`，体积 `V=a²h/3`，侧面积 `S侧=2aℓ`，总表面积 `S全=a²+2aℓ`。默认 `a=6 cm、h=4 cm`，得 `ℓ=5 cm`、`V=48 cm³`、`S侧=60 cm²`、`S全=96 cm²`；控件演示范围为 `a=1…10 cm、h=1…10 cm`，不限制公式定义域。

动画为二维斜投影示意，不用于真实三维测量、折叠或物理运动；隐藏棱使用虚线。进度 `p∈[0,1]` 表示从顶点沿四条侧棱截取的相似小棱锥线性比例，当前体积为 `V(p)=V·p³`，不是 `pV`；投影像素、线段长度和颜色/透明度不用于真实测量。独立审查发现并修复隐藏棱错误、斜高实线/虚线问题及数值范围问题。

来源：[MathWorld · Square Pyramid](https://mathworld.wolfram.com/SquarePyramid.html)、[Mathwords · Square Pyramid](https://www.mathwords.com/s/square_pyramid.htm)、[OpenStax Calculus Volume 1 §6.2](https://openstax.org/books/calculus-volume-1/pages/6-2-determining-volumes-by-slicing)。来源仅作公式核对，主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；未完成教材映射、人工学科审核、真机触控和读屏验收。

验证记录：严格 TypeScript 检查通过；全量 Vitest **253 个文件、1470 项通过**。初次 `pnpm` 命令被 esbuild ignored-builds 策略阻止，初测单测 **43/46 通过、3 失败**，已修复并完成单测回归。浏览器初版 **5 项中 2 通过、3 失败**，原因分别为首页选择器不存在、面积误期望 `300` 而实际为 `323.61`、以及 `p³` 位置断言错误，均已修正；源码推送、Production 部署和线上核验结果见下。

当前运行时主题总数 **133**，高中数学 **49**；结构化内容索引确认覆盖 **126/133**，仍缺此前列明的 7 个历史主题 ID。发布与核验结果见下。


最终本地验证：修正后 `VITE_BASE_PATH=/` 根路径 Production 构建通过；本地预览首页与 `dist/index.html` 的 SHA-256 一致且逐字节相同。专项 Chromium **5/5 通过、0 失败**，无重试；独立全量 Chromium **569/569 通过、0 失败**，3 worker、无重试。首次整合测试脚本在专项通过后退出码处理错误而终止，全量回归随后单独运行，未将该脚本错误记为通过。320/390px 是桌面视口模拟，不等于真机触控或读屏验收。构建保留 Zod 注释及大于 500 kB 分块警告。

正四棱锥源码构建提交 `69cabb12cc20793e00d8e7709d4a819f852d827f` 已推送授权公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 **207/207** 个文件至 **Production**；部署详情为 `success`，部署 ID `65e2472e-3c9f-4e40-980f-9148698a69b8`，部署列表标示 Production / main。直接上传元数据不证明源码提交，构建提交是单独的本地记录。

[正式域名](https://mathphysics-3d.pages.dev)线上专项 Chromium **5 通过、0 失败**；[实际部署别名](https://65e2472e.mathphysics-3d.pages.dev)线上专项 **5 通过、0 失败**，均为单 worker、无重试。两域名下以下三项 GET 均为 **HTTP 200**（共六次），其 SHA-256 均与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `3b74443b16961fd12e3cf6c2b720b74cbff6c8dda4ea87fbb7a1c62dfd7f7f12` |
| `assets/index-BGBnikNH.js` | `c896c0f21a97b46b5f02b6d7e4ea7b2b9acc6dceb0fbe3d6d94f9995382b17f3` |
| `assets/SquarePyramidVolumeSurfaceAreaAnimation-BlkZiCgk.js` | `b4cde397d40db3a8e10c5dc081b7dfb8eaf0897905d38ab28751ffaa07b2cde0` |

## 已发布 Production 草稿专题：实心球体积与半径三次方关系

新增 `senior-sphere-volume`，仅讨论半径 `r>0` 的实心球：`V=4πr³/3=πd³/6`、`d=2r`。默认 `r=3 cm` 得 `V=36π cm³≈113.10 cm³`（精确数值约 `113.0973 cm³`）。球面只是边界，体积包含内部，单位为立方长度；不扩展半球、球冠、球壳、椭球、密度、非欧空间或球面面积。专属 `SphereVolumeAnimation` 是二维 SVG 对三维球的示意，不是真实三维测量、折叠或切割；进度 `p∈[0,1]` 表示同心相似球的半径比，当前体积为 `V(p)=V·p³`，不是高度线性填充，也不以颜色透明度冒充体积。滑块 `r=1…6 cm` 仅为演示范围。

来源核对：[NASA Glenn Research Center · Volume](https://www.grc.nasa.gov/www/k-12/airplane/volume.html) 与 [MathWorld · Sphere](https://mathworld.wolfram.com/Sphere.html)；教育部通知仅作课程背景，不作中国教材、年级或模块映射。保持 `reviewStatus: 'draft'`、`lastReviewed: null`；中国教材映射与人工学科审核未完成，不宣称真机触控或读屏验收。

本批已实报：全量 Vitest **241 个文件/1405 项通过**；严格 TypeScript 检查通过；`VITE_BASE_PATH=/` Production 构建通过，保留 Zod 注释与 >500KB chunk 警告。专项 Chromium 初轮 **2/4**，失败因测试错误断言 `36π` 在读数显示区以及零进度球仍可见；修正断言后复测 **4/4**。本地根路径 Production 预览全量 Chromium **550/550 通过**。线上部署与资源校验结果见下。


源码构建对应本地提交 `a06084da468ceb1966be9ec8fd9ce9235fc5617d`，已推送 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 直接上传 Production，状态 `success`，上传 **203** 个文件；部署 ID `a1cf525a-ee22-47dd-b01c-ec501b32d480`。正式域名 [https://mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，实际部署别名 [https://a1cf525a.mathphysics-3d.pages.dev](https://a1cf525a.mathphysics-3d.pages.dev)；项目总览标示 **Production / main**。直接上传元数据不证明源码 commit，源码提交以上述本地构建记录为准。
正式域名线上专题 Chromium **4/4 通过、0 失败**；部署别名 **4/4 通过、0 失败**。两域名下以下三个 GET 均为 HTTP **200**，并与本地 `dist` 对应文件逐字节一致：

| 资源 | SHA-256 |
| --- | --- |
| `index.html` | `53bd74ab1c8ca5cf94783a6501dab182e0866d7eb2cb2cd5880f4164389fc744` |
| `assets/index-DJRD_swX.js` | `b15e85923e91ce4a4221f4605d4e3a66d813c34f8cf654a29c7824a7fd86a742` |
| `assets/SphereVolumeAnimation-TdGAjobB.js` | `c483f5ea41fb68d354195ea07490065bfe032a99578f957c8cc9de379b4f6a06` |

## 已发布 Production 草稿专题：直圆锥侧面积与表面积

新增 `senior-right-cone-surface-area`，范围限定封闭直圆锥 `r>0、h>0`，母线 `l=√(r²+h²)`；`S侧=πrl`、`S底=πr²`、`S全=πrl+πr²`。侧面展开为半径 `l` 的扇形，外弧长为 `2πr`，圆心角为 `2πr/l` 弧度（`360r/l` 度）。默认 `r=3 cm、h=4 cm` 得 `l=5 cm`、`S侧=15π cm²`、`S底=9π cm²`、`S全=24π cm²`、扇形角 `216°`。动画为静态等尺度展开示意；进度对应圆心角、弧长和侧面积比例，不表示物理折叠或真实运动。不扩展斜圆锥、圆台、材料厚度或开放容器。

参考 [OpenStax Calculus Volume 1 §6.4](https://openstax.org/books/calculus-volume-1/pages/6-4-arc-length-of-a-curve-and-surface-area) 与 [Mathwords Right Circular Cone](https://www.mathwords.com/r/right_circular_cone.htm)；教育部通知仅作普通高中课程背景，不作中国教材年级映射证据。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；人工学科审核、中国教材年级映射、真机触控和读屏验收均未完成。

本批最终严格 TypeScript 与 `VITE_BASE_PATH=/` 根路径 Production 构建通过；保留 Zod 注释警告与 >500KB chunks 警告。全量 Vitest **238 个文件、1399/1399 通过**；专项本地 Chromium 初轮 **3/4**（1 项失败：SVG 底圆与标签边界重叠 0.08 单位），将标签 y 从 425 调整为 432 后复测 **4/4**；全量本地根路径 Production 预览 **546/546** 通过。源码 registry 核验为 **128 个唯一 ID、高中数学 44 条**；`docs/CONTENT-COVERAGE.md` 结构化索引实际 **121/128**，仍缺 7 个历史 ID。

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

新增 `senior-parabola-latus-rectum`，范围仅限顶点在原点、坐标轴平行、正向开口且 `p>0` 的两种形式。右开口 `y²=4px` 的焦点为 `(p,0)`、准线为 `x=−p`；通径在 `x=p`，代入得到端点 `(p,±2p)` 与长度 `L=4p`。上开口 `x²=4py` 的焦点为 `(0,p)`、准线为 `y=−p`；通径在 `y=p`，端点 `(±2p,p)`，长度同为 `4p`。不扩展平移、旋转、左/下开口或一般焦点弦。

[OpenStax College Algebra 2e §8.3 The Parabola](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola) 用于核对标准位置、焦点/准线及通径定义；本专题端点坐标与 `4p` 长度由项目将通径直线代入方程自行推导，不将其误称为来源逐字原式。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`，不声称完成教师学科审核或中国教材映射。

专属懒加载 SVG 对比水平右开口与竖直上开口，调节 `p` 和讲解进度，联动显示方程、焦点、通径端点及 `4p` 长度；还覆盖播放/暂停/重置、窄屏舞台键盘横移与练习。验收：严格 TypeScript、全量 Vitest **215 个文件/1247 项（1247/1247）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **512/512**、根路径 Production 构建均通过；保留既有 Zod 注释提示与 >500 kB 分块警告。注册表 **120 个唯一主题 ID**，高中数学 **36 条**；覆盖归档 **113/120**，仍有 7 个既有 ID 未列入。

源码提交 `ef558f0dba9401b35a258ed4f148f4ee85cfd20b` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 已核对一致。Cloudflare 控制台选中 **Production** 直接上传根路径构建，194/194 文件上传成功；项目概览显示环境 **Production**、分支 `main`、部署 ID `b9ce8b0e-8197-42f8-9cea-33d2966552a3`。直接上传的部署元数据未显示源码提交，因此源码构建提交单独记录为 `ef558f0`，不将其冒充 Cloudflare 所列提交。正式专题页：[链接](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)；部署别名：[链接](https://b9ce8b0e.mathphysics-3d.pages.dev/#/topic/senior-parabola-latus-rectum)。正式域名与部署别名线上 Chromium 专项分别 **6/6、0 失败**。两端 HTML、入口 JS、专题动画 JS 六次 GET 均 **HTTP 200**，SHA-256 与本地 Production 构建逐项匹配：`index.html` `3cf5feec6182f16ea0e5ef839b52e139c2d0206a214a09839fbe6511ef6543f3`；`assets/index-BteJIf36.js` `d363b7a52cc935d25d313de946544918356ab967d6d8bf91a6c10f9b16abe6f4`；`assets/ParabolaLatusRectumAnimation-obpPgYs1.js` `2722dde8accf899e59d058644f42ebb7287d8ecb9ef505a67b5acf3b1d3cb40b`。

## 最新已发布 Production 草稿专题：椭圆焦点—准线距离比与离心率

新增 `senior-ellipse-focus-directrix-eccentricity`，只讨论原点中心、坐标轴平行的非圆标准椭圆，`a>b>0`、`c²=a²−b²`、`e=c/a∈(0,1)`。水平椭圆焦点 `(±c,0)` 配对准线 `x=±a²/c=±a/e`；竖直椭圆交换坐标，准线为 `y=±a/e`。必须把每个焦点与同侧对应准线配对，垂足距离为 `PD`，并验证 `PF/PD=e`。圆因 `e=0` 而无有限 `a/e` 准线；平移/旋转、极坐标、其他圆锥曲线及轨道力学均排除。

水平右焦点 `F=(c,0)` 与准线 `x=a/e` 的证明：椭圆上 `x≤a`，且 `y²=(b²/a²)(a²−x²)`，故 `PF²=(x−c)²+y²=(ex−a)²`。由于 `0<e<1` 且 `x≤a`，`PF=a−ex=e(a/e−x)=e·PD`。左侧与竖直情形由对称和交换坐标得到。一般焦点—准线离心率定义及标准椭圆准线关系参考 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)；`PF/PD=e` 与椭圆范围参考 [OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates)。具体坐标推导和算例由项目完成。

专属懒加载 SVG `EllipseFocusDirectrixAnimation` 可切换水平/竖直长轴及配对焦点侧，调节离心率、半长轴和动画进度，绘出焦点、准线及垂足，并同步显示 `PF`、`PD` 与距离比。交互覆盖参数变化、播放/暂停/重置、练习、键盘控制、320px 窄屏和舞台横向键盘浏览。本批主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；不宣称完成人工学科审核或中国教材映射。

验证：严格 TypeScript、全量 Vitest **213 个文件/1235 项（1235/1235）**、本地专题 Chromium **6/6**、完整根路径 Production 预览 E2E **506/506**、根路径 Production 构建均通过；既有 Zod 注释提示和 >500 kB 分块警告仍在。项目注册表 **119 个唯一主题 ID**，高中数学 **35 条**；结构化内容覆盖 **112/119**，仍有 7 个既有 ID 未列入索引。

源码提交 `ff5c103e4a278e056b46517800847faaecc39f36` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 部署为 **Production**、分支 `main`、Source `ff5c103`，部署 ID `2655719f-dd33-426d-ab2b-c67ec60f1d9f`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)；部署别名：[2655719f.mathphysics-3d.pages.dev](https://2655719f.mathphysics-3d.pages.dev/#/topic/senior-ellipse-focus-directrix-eccentricity)。正式域名与别名线上 Chromium 专项各 **6/6、0 失败**。两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：HTML `d62d3bcd925012f5a226d941fc17882bb3ae6968ebb6a93abdd88c4ae6cf2ea8`；入口 JS `ab688fad34cc3fc5c7938f0507a60f7727af57f3366dbd7857cba089209dffd1`；专题动画 JS `247e412688e97af70e2bb7774a7d3a5c8c304607939c05a06256c7384512ddc8`。
## 前一已发布 Production 草稿专题：双曲线焦点—准线距离比与离心率

新增 `senior-hyperbola-focus-directrix-eccentricity`，只讨论中心在原点、坐标轴平行的水平或竖直标准双曲线。每个分支都与对应焦点和准线配对：`PF/PD=e=c/a>1`；水平准线 `x=±a²/c=±a/e`，竖直准线 `y=±a²/c=±a/e`。由 `c²=a²+b²` 与标准方程推出右支的 `PF=e·PD`，其余分支由对称或交换坐标得到；不扩展极坐标、平移/旋转、其他圆锥曲线或轨道力学。来源：[OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)、[OpenStax College Algebra 2e §8.5](https://openstax.org/books/college-algebra-2e/pages/8-5-conic-sections-in-polar-coordinates) 与 [OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)。主题保持 `reviewStatus: 'draft'`、`lastReviewed: null`；不声称完成学科审核或中国教材映射。

严格 TypeScript、全量 Vitest **211 个文件/1227 项（1227/1227）**、专题本地 Chromium **6/6**、完整根路径 Production 预览 E2E **500/500** 和根路径 Production 构建通过；保留既有 Zod 注释提示及 >500 kB 分块警告。注册表 **118 个唯一 ID**，高中数学 **34 条**；内容覆盖归档 **111/118**，仍未列入 7 个既有 ID：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。

源码提交 `ffe61bda8f2f0ad6a2fd2101fe026f9464313bc9` 已推送到授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `ffe61bd`，部署 ID `3c1b4f39-baad-4bef-b784-6eb9a460adcd`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)；部署别名：[3c1b4f39.mathphysics-3d.pages.dev](https://3c1b4f39.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-focus-directrix-eccentricity)。线上 Chromium 专项正式域名和别名各 **6/6、0 失败**。两端 `index.html`、入口 JS、专题动画 JS 共六次 GET 均 **HTTP 200**，SHA-256 与本地根路径 Production 构建匹配：HTML `e0868a5e4eabd33b8a7e8ef0f762e5319209d619bb158442abb43c5a38f00d69`；入口 JS `9e5c91536993df9a25c2740a1867cdadbc5c3170ff6c78f166f8b4a0495eb15f`；动画 JS `42f33640417a30c32276388b7dd2a8d23f1a320244e23079ad138504ce90a482`。

## 最新已发布 Production 草稿专题：双曲线离心率与半轴比关系

新增 `senior-hyperbola-eccentricity`，限定原点为中心、实轴和共轭轴分别平行坐标轴的水平/竖直标准双曲线。令半实轴 `a>0`、半共轭轴 `b>0`、焦距参数 `c>0`，由 `c²=a²+b²` 与定义 `e=c/a` 得 `e=√(1+(b/a)²)>1`，反算为 `b/a=√(e²−1)`。公式定义域为任意 `b/a>0`，没有有限上界；动画滑块范围仅为示例。教材核对来源：[OpenStax Precalculus 2e §10.2](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola) 与 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)。主题保持 `draft`、`lastReviewed=null`，不声称中国教材映射或人工学科审核。

专属懒加载 SVG 可切换水平/竖直实轴、改变 `b/a` 和 `a`，展示焦点、标准方程、`c` 与 `e`；支持播放、暂停、重置、键盘进度、练习及 320px 窄屏键盘浏览。严格 TypeScript、Vitest 208 个文件/1215 项（1215/1215）、本地专题 E2E 6/6、完整根路径 Production 预览 E2E 494/494、根路径 Production 构建均通过；保留既有 Zod 注释提示及 >500 kB 分块警告。注册表 117 个唯一主题 ID，覆盖归档 110/117，仍有 7 个既有 ID 未列入：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。

源码提交 `9ecd87fe94632a2c9d15b7c91a2b78ee8035aab0` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `9ecd87f`，部署 ID `fa81c38e-39a9-481f-9f3b-fabf25c2a1b3`；本次上传 121 个文件、复用 70 个。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)；部署别名：[fa81c38e.mathphysics-3d.pages.dev](https://fa81c38e.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-eccentricity)。两端线上 Chromium 专项各 6/6、0 失败。两端 HTML、入口 JS、双曲线动画 JS 共六次 GET 全部 HTTP 200，SHA-256 均匹配本地根路径 Production 构建：`index.html` `eca36f3a42690a21c4d10811f58ffe97d5267242295cd1ec4595d244c0755a2d`；`assets/index-DFxCay23.js` `e63fc404d85156c8444975d943c726d5634844faa094640a57f1f97b34ce515c`；`assets/HyperbolaEccentricityAnimation-BcrfNvDk.js` `2d8a49c5ab5937f6dc1bc067a796d7708288fb50da072160b89365b24560c485`。

## 最新已发布 Production 草稿专题：高中数学三次独立公平抛硬币正面次数的累积分布函数

新增 `senior-three-fair-coin-heads-cumulative`，固定三次相互独立的公平抛掷（`n=3、p=1/2`）。八个等可能有序结果 `HHH、HHT、HTH、THH、HTT、THT、TTH、TTT` 按正面数 `X=0、1、2、3` 分组，概率为 `1/8、3/8、3/8、1/8`。定义 `F_X(x)=P(X≤x)`，则 `x<0` 时为 0，`0≤x<1` 时为 `1/8`，`1≤x<2` 时为 `1/2`，`2≤x<3` 时为 `7/8`，`x≥3` 时为 1；这是右连续阶梯，整数端点取到该点的概率质量，不把 `≤` 写成 `<`。

CDF 定义参考 [Penn State STAT 414 §7.3](https://online.stat.psu.edu/stat414/Lesson07.html) 与 [OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)；离散概率质量条件参考 [OpenStax §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。固定样本空间与 CDF 数值由项目从既有 PMF 推导，不声称教材原例、中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

专属懒加载 SVG 展示 8 个有序结果、4 次累计跳跃及 5 个实数分段；进度键盘操作、播放/暂停/重置、≤/严格小于练习和 320px 窄屏舞台键盘浏览均有专项覆盖。严格 TypeScript 通过；目标 Vitest 5 个文件/65 项（65/65），全量 Vitest 205 个文件/1206 项（1206/1206）；本地 CDF Chromium E2E 5/5，完整根路径 Production 预览 E2E 488/488；根路径 Production 构建通过。保留既有 Zod 注释警告与 >500 kB 分块警告。注册表 116 个唯一 ID、高中数学 32 条；覆盖档案为 109/116，仍有 7 个既有 ID 未列入，见[内容覆盖归档](docs/CONTENT-COVERAGE.md)。

源码提交 `d4bc255c873655054223f3d66a3d49ac560ffc2d` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `d4bc255`，部署 ID `0cf00f32-56a8-4b2d-a7c5-0069c8f8eb1f`，上传 119、复用 70。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)；部署别名：[0cf00f32.mathphysics-3d.pages.dev](https://0cf00f32.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-cumulative)。两端线上 Chromium 专项各 5/5、0 失败；两端 `index.html`、入口 JS、CDF 动画 JS 六次 GET 均 HTTP 200、SHA-256 匹配本地根路径 Production 构建：HTML `184ec2e6b146aa96d2f61cfd6b04028f9e38192d5cc26b3337ab3a0a272a1004`；`assets/index-SIyBUWB0.js` `0049b9603593ea3c432cc3700463a571584ff3c213f7a19321e9040286541906`；`assets/ThreeFairCoinHeadsCumulativeAnimation-BzJuWJhz.js` `06495dfdf96621d9bf9776f8f7e30e6cfb1de8e59d7495816790c092bbb170e3`。

## 最新已发布 Production 草稿专题：高中数学三次独立公平抛硬币正面次数的理论方差与标准差

新增 `senior-three-fair-coin-heads-variance`，固定三次相互独立的公平抛掷（`n=3、p=1/2`）。正面次数 `X=0、1、2、3` 的理论概率为 `1/8、3/8、3/8、1/8`，理论均值 `E(X)=3/2`；平方离差加权贡献依次是 `9/32、3/32、3/32、9/32`，合计 `Var(X)=24/32=3/4=0.75`，故 `σ=√3/2≈0.8660`。二项公式 `np(1−p)=3/4` 仅作交叉核对；不使用样本方差的 `n−1` 分母，不推广其他 `n、p`。均值与标准差是理论量，单次正面数只能是 0、1、2 或 3。

方差定义与标准差开方关系参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，二项分布条件与 `σ²=np(1−p)` 参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。来源用于一般概念核对，固定算例由项目逐项推导；不声称中国教材映射或人工学科审核，主题保持 `draft`、`lastReviewed=null`。

专属懒加载 SVG 展示八个有序结果及四组概率，并逐项累加平方离差贡献；支持进度键盘操作、播放/暂停/重置、练习和 320px 窄屏舞台键盘浏览。严格 TypeScript 检查通过；目标 Vitest 62/62、全量 Vitest 203 个文件/1196 项（1196/1196、0 失败）；专题 Production 预览 E2E 终测 5/5、完整 Production 预览 Chromium E2E 483/483。专题 E2E 首轮 4/5，唯一失败因条件文本断言匹配到摘要而非条件卡片；修正定位后复测 5/5。根路径 Production 构建通过，保留既有 Zod 注释提示与 >500 kB 分块警告。注册表 115 个唯一 ID、高中数学 31 条；结构化覆盖 108/115，仍有 7 个既有 ID 未列入[内容覆盖归档](docs/CONTENT-COVERAGE.md)。

源码提交 `5c8d75701d5935f3d4e336c255d68b74c6049d91` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 一致。Cloudflare Pages 项目 `mathphysics-3d` 为 **Production**、分支 `main`、Source `5c8d757`，部署 ID `5990c19a-2588-4b06-9f5b-b4b78e40056d`；部署上传 118 个文件、复用 70 个。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)；部署别名主题页：[5990c19a.mathphysics-3d.pages.dev](https://5990c19a.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-variance)。两端线上 Chromium 专项均 5/5、0 失败；两端 HTML、入口 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 全部匹配本地根路径 Production 构建：HTML `be376dfb489800a56ed180e27dd8892bddb6b40894939e66e8e9f58f4c54c8cb`；`assets/index-BtU5XVSZ.js` `96a7b35d0305dd31fbd5670ab4aad2af09bc98d1563ec71b863d99c5bb2baaa0`；`assets/ThreeFairCoinHeadsVarianceAnimation-CpOV2aFA.js` `1dce50090cd4ff47d013df7bcb1111e01a816eaac886ff3dc39467d30a87a6ab`.

## 最新已发布 Production 草稿批次：高中数学三次独立公平抛硬币正面次数的理论期望值

新增 `senior-three-fair-coin-heads-expected-value`。固定三次相互独立且公平的抛掷（`n=3、p=1/2`），沿用正面次数 `X=0、1、2、3` 的概率 `1/8、3/8、3/8、1/8`。四项加权贡献为 `0、3/8、3/4、3/8`，总和 `12/8=3/2=1.5`；并以二项模型 `μ=np=3×1/2=3/2` 交叉核对。1.5 是理论长期平均，不是单次可能的正面次数；不推广其他 `n、p`，也不扩展方差或标准差。

离散期望的加权求和与长期平均解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，固定次数二项模型与 `μ=np` 参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。概念来源用于一般定义核对；本固定算例由项目对既有分布逐项推导，不声称来源原例、中国教材映射或人工学科审核。主题保持 `draft`、`lastReviewed=null`。

专属懒加载 SVG 动画逐项显示四种正面次数、概率及加权贡献，支持 Home/End 进度、播放/暂停/重置、期望值练习和 320px 窄屏舞台横向浏览。严格 TypeScript、目标 Vitest 59/59、全量 Vitest 201 文件/1188 项（1188/1188、0 失败）、本专题 Chromium E2E 4/4、完整根路径 Production 预览 E2E 478/478（0 失败）及根路径 Production 构建均通过。全量 E2E 首轮 406 通过、72 失败，均为历史首页计数断言；修正后 478/478 通过。构建保留既有 Zod 注释提示与 >500kB 分块警告。注册表现有 114 个唯一主题 ID、高中数学 30 条；覆盖索引 107/114，仍有 7 个旧 ID 未列入，见[内容覆盖归档](docs/CONTENT-COVERAGE.md)。

源码提交 `c12fd1ad6c7fbffe41f0ddde2b0336d0e3fdefab` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 与本地一致。Cloudflare Pages 项目 `mathphysics-3d` 为 **Production**、分支 `main`、Source `c12fd1a`，部署 ID `e8a2c335-ef6c-4629-a4bc-3dbfcd15dc81`。正式专题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)；部署别名：[e8a2c335.mathphysics-3d.pages.dev](https://e8a2c335.mathphysics-3d.pages.dev/#/topic/senior-three-fair-coin-heads-expected-value)。两端线上 Chromium 专项各 4/4、0 失败；两端 HTML、主 JS、专题动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地根路径 Production 构建完全匹配：`index.html` `366504877eb61138850eb7349ee214a77a195e0a06df65680a9781a5b4386992`；`assets/index-kfZ_8Nok.js` `99dc97db9fba7624d39dafe961ecc04cbeaa6b753dc27aeaabbfa7e902109c4d`；`assets/ThreeFairCoinHeadsExpectedValueAnimation-B6PgmVc1.js` `397c5fe9b63d4a2da241d6234ba5c8f3e037eea83e33fa9706653dfe85f887a3`。

## 最新已部署 Production 草稿专题：高中数学两次独立公平抛硬币正面次数的方差与标准差

新增 `senior-two-fair-coin-heads-variance`。范围固定为两次相互独立、各自公平的抛掷（`n=2、p=1/2`）：`Ω={HH,HT,TH,TT}`，正面数 `X=0,1,2` 的概率为 `1/4、1/2、1/4`，均值 `E(X)=1`；平方离差贡献为 `1/4、0、1/4`，故 `Var(X)=1/2`、`σ=√2/2≈0.7071`。这是理论分布量，不是实测投掷或单次可能结果；本专题不推广任意 `n` 或 `p`。

离散方差与标准差定义参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；独立二项试验及 `μ=np、σ²=npq` 参考 [§4.3](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution)。来源用于一般概念核对，固定算例为项目逐项推导；不声称中国教材映射或人工学科审核，主题保持 `draft`、`lastReviewed=null`。

专属懒加载 SVG 逐步列出 4 个有序结果、三组概率和平方离差贡献，支持进度、播放/暂停/重置、键盘控制、练习及 320px 窄屏舞台浏览。严格 TypeScript 检查、核心专项 Vitest 51/51、专题 Chromium E2E 5/5、全量 Vitest 199 文件/1182 项（1182/1182、0 失败）、完整 Chromium E2E 474/474（0 失败）及根路径 Production 构建均通过。旧首页目录断言曾使用 112/28，已更新为 113/29；最终完整 Chromium E2E 474/474、0 失败。构建保留既有 Zod 注释提示与 >500kB 分块警告。

源码提交 `865ef757ee5d38973f9ebb4978337b4bcdf2b8bc` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`，远端 HEAD 与本地一致。Cloudflare Pages `mathphysics-3d` 为 **Production**、分支 `main`、Source `865ef75`，部署 ID `e5d495c2-210d-4fe7-a82b-258c34eda9db`。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)；部署别名：[e5d495c2.mathphysics-3d.pages.dev](https://e5d495c2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-coin-heads-variance)。正式域名与别名线上 Chromium 专项各 5/5、0 失败；两端 HTML、主 JS、专题动画 JS 六次 GET 全 HTTP 200，SHA-256 均匹配本地根路径 Production 构建：`index.html` `5817fdb174c92c111afbfaad67eb44ba4f9616a64797655230c2dc82c0d43b31`；`assets/index-BvCB7FQy.js` `7332eddfbfd619ba19d77b54172ce63e9719d14e6cbd5130afc9584f94a9004e`；`assets/TwoFairCoinHeadsVarianceAnimation-C7NcS17-.js` `1271d39a8e3802d913bcd19b9ff9d8c3cf1ee46fcc448df12c163d96e4d4d010`。

注册表共 113 个唯一主题 ID，其中高中数学 29 条；结构化覆盖为 106/113，仍有 7 个旧 ID 未列入，详见[内容覆盖归档](docs/CONTENT-COVERAGE.md)。

## 前一已归档 Production 草稿批次：高中数学 3 红 2 蓝无放回抽 2 球的红球数方差与标准差

新增 `senior-hypergeometric-urn-red-count-variance`。范围固定为 3 个红球、2 个蓝球、均匀无放回抽 2 球；沿用红球数 `X=0,1,2` 的概率 `1/10、6/10、3/10` 与均值 `μ=6/5`。按 `Σ(x−μ)²P(X=x)`，三项平方离差贡献为 `36/250、6/250、48/250`，故 `Var(X)=90/250=9/25=0.36`、`σ=3/5=0.6`。不扩展其他总体、抽样量或推断；单次红球数仍只可能为 0、1、2。

一般定义参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，无放回超几何抽样语义参考 [§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution)。本例按固定分布推导，不声称中国教材映射或人工学科审核；主题保持 `draft`、`lastReviewed=null`。

专属懒加载 SVG 逐步累加 3 项贡献，并提供播放、暂停、重置、练习、键盘控制和窄屏舞台浏览。严格 TypeScript 检查、目标测试 5 个文件/60 项、全量 Vitest 197 文件/1174 项、根路径 Production 构建、本地专题 E2E 4/4 与完整 Production 预览 E2E 469/469 均通过。全量浏览器测试首轮因 16 项旧首页统计断言失败；更新旧断言后复测 469/469 通过。构建保留既有 Zod 注释提示和 >500kB 分块警告。

源码提交 `9cf4a9b16b5f5e01789a5d8fcd5851fb022e5b11` 已推送授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 部署于 **Production**、分支 `main`，Source `9cf4a9b`，部署 ID `3fbea49c-5db7-49a9-a43b-56f24c96d27d`，别名 `https://3fbea49c.mathphysics-3d.pages.dev`。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)；[部署别名主题页](https://3fbea49c.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-variance)。正式域名和部署别名线上 Chromium 专项各 4/4 通过、0 失败。两端 HTML、主 JS、方差动画 JS 六次 GET 全为 HTTP 200，SHA-256 均与本地根路径 Production 构建匹配：HTML `5d2a69acc00bc13374bcba73d93b8ec1aa11d0a63a7b6da3861dff947ff23fde`；主 JS `79deb3f0ed1a20d357e19209890dc312edb8c88912b6739e66a861a4cada725a`；动画 JS `8e41659994f2d54ac427a4d474f74f5d41348ca28384732a66fb72ab850c4e86`。注册表现有 112 个唯一主题 ID，其中高中数学 28 条；结构化内容覆盖 105/112，仍有 7 个既有 ID 未列入，详见[内容覆盖归档](docs/CONTENT-COVERAGE.md)。

## 前一已归档 Production 草稿批次：高中数学 3 红 2 蓝无放回抽 2 球的红球数期望值

新增 `senior-hypergeometric-urn-red-count-expected-value`。固定 3 个可区分红球、2 个可区分蓝球，均匀无放回抽 2 球；红球数 `X=0,1,2` 的概率分别为 `1/10、6/10、3/10`，故 `E(X)=0×1/10+1×6/10+2×3/10=12/10=6/5=1.2`。以超几何均值 `nK/N=2×3/5` 交叉核验。`1.2` 是长期理论平均，不是单次抽球可出现的红球数；单次只能为 0、1 或 2。范围不推广其他球数，也不扩展方差或标准差。

概念来源：[OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 核对离散期望的加权求和与长期平均；[§4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution) 核对无放回两组抽样及超几何均值公式。本专题公式由固定分布计算并交叉核验，不声称中国教材映射或人工学科审核完成；主题保持 `draft`、`lastReviewed=null`。

专属懒加载 `SeniorHypergeometricUrnRedCountExpectedValueAnimation` SVG 逐项展示 10 个等可能无序球对、三组概率及加权贡献，支持进度、播放/暂停/重置、练习和 320px 键盘横向浏览。最终验收：严格 TypeScript、Vitest 195 个文件/1165 项、根路径 Production 构建通过；完整 Production 预览 Chromium E2E 465/465，其中本专题 4/4。首轮全量 Vitest 的 3 项失败是旧主题总数/进度断言，更新至 111/27 后全绿。构建保留既有 Zod 注释位置和 >500kB 分块警告。

源码提交 `5eb7a2a79c09077a82a386b6005fbd8bcbd2f9e6` 已推送至授权公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` Production、分支 `main`、Source `5eb7a2a`，部署 ID `b34a0bc5-3a45-41d1-b84c-f599d2e0492e`，上传 115 项、66 项复用。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)；部署别名：[b34a0bc5.mathphysics-3d.pages.dev](https://b34a0bc5.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count-expected-value)。两端线上 Chromium 专项各 4/4、0 失败；HTML、入口 JS、动画 JS 六次 GET 均 HTTP 200、SHA-256 全部匹配本地 Production 构建：HTML `e4a26067d2427efabdb251052ee931ec9125ce5e561037b7b1b28762826c927d`；主 JS `b5fc923ec0da846efefb3fcb46b97c948fbde00601e2cfaf99e8dfb0e2492aa9`；动画 JS `19f9a485d2e2b4fff0ca9241bf6c2fe654db7f3a310f4578eac7d009b07660f5`。注册表 111 个唯一 ID、高中数学 27 条；覆盖明细 104/111，仍有 7 个旧 ID 未列入，见内容覆盖归档。

## 最新已发布草稿：高中数学椭圆离心率与扁圆程度

新增 `senior-ellipse-eccentricity`。限定中心在原点、长轴水平的标准椭圆 `x²/a²+y²/b²=1`，`0<b≤a`、焦点 `(±c,0)`；由 `c²=a²−b²` 与 `e=c/a` 得 `e=√(1−(b/a)²)`、`0≤e<1`。圆 `b=a` 时两个焦点重合且 `e=0`；轴比越小，椭圆越扁、离心率越接近 1。专属 SVG 动画从圆逐步过渡到所选轴比，同步呈现半轴、焦点、焦距和离心率；缩放整体尺寸不会改变 `e`。不扩展其他圆锥曲线或轨道力学。

公式核对参考 [OpenStax College Algebra 2e §8.1](https://openstax.org/books/college-algebra-2e/pages/8-1-the-ellipse) 与 [OpenStax Calculus Volume 2 §7.5](https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections)；离心率轴比形式由项目结合 `c²=a²−b²` 推导。教材版本、年级映射和人工学科审核未完成，主题保持 `draft`、`lastReviewed=null`。

验收：严格 TypeScript 通过；Vitest 193 个文件、1,157/1,157 项通过；根路径 Production 构建通过；椭圆专题本地 Chromium 4/4，完整根路径 Production 预览 Chromium E2E 461/461 通过。构建保留既有 Zod 注释位置与 >500kB 分块警告。注册表现为 110 个唯一 ID、高中数学 26 条；内容覆盖表为 103/110，仍有 7 个旧 ID 未列入，详见覆盖归档。

源码提交 `0e47da622199bb6e2514e2fa43ecf8a7d6c14c07` 已推送公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 已部署 Production、分支 `main`、Source `0e47da6`，部署 ID `b7bfe462-5413-43de-8326-ffc9914079b9`，本次上传 114 项、复用 65 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)，部署别名主题页：[b7bfe462.mathphysics-3d.pages.dev](https://b7bfe462.mathphysics-3d.pages.dev/#/topic/senior-ellipse-eccentricity)。正式域名和部署别名线上 Chromium 专项各 4/4 通过、0 失败；两端 HTML、入口 JS、椭圆动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建完全匹配：`index.html` `5d30d1686a18712820027e09d265047f202bca0ed274aa98175668a9add1ab1f`；`assets/index-GRAVYDGh.js` `7f3833467a103d894e7bc8370a866a7c76042c9248446dcfbc4228a5779e0b25`；`assets/EllipseEccentricityAnimation-C8FJgqeh.js` `b0ef5c620f4a581880e1a05e0bc5b2056998d2662e035521d6079cf651f9bf71`。

## 最新发布草稿：高中数学 3 红 2 蓝无放回抽 2 球的红球数超几何分布

新增 `senior-hypergeometric-urn-red-count`。袋中有 3 个可区分红球和 2 个可区分蓝球，均匀无放回抽取 2 球；按无序球对计有 `C(5,2)=10` 个等可能结果。令 `X` 为红球数，则 `P(X=x)=C(3,x)C(2,2−x)/C(5,2)`（`x=0,1,2`），计数为 `1、6、3`，概率为 `1/10、6/10、3/10`，总和为 1。此处按随机变量的无放回抽样分布聚合，不重复既有主题所研究的有序条件概率；条件概率公式不变，只有模型和问题不同。

一般超几何抽样概念参考 [OpenStax Introductory Statistics 2e §4.5](https://openstax.org/books/introductory-statistics-2e/pages/4-5-hypergeometric-distribution) 与 [Penn State STAT 414 Lesson 7 §7.4](https://online.stat.psu.edu/stat414/Lesson07.html)。来源网页的文本抽取未保留通用 PMF 公式；本主题固定样本空间的组合计数公式由项目独立推导，不将其误引为来源原文，也不声称中国教材映射。主题保持 `draft`、`lastReviewed=null`，人工学科审核与教材映射待核。

专属 `SeniorHypergeometricUrnRedCountAnimation` SVG 列出 10 个无序球对，并按 `X=0/1/2` 分组，逐步联动当前结果、概率质量、播放/暂停/重置与 1 道练习；320px 下检验页面无横向溢出、动画舞台可键盘横移。严格 TypeScript 通过；Vitest 191 个文件、1148/1148 项通过；根路径 Production 构建通过；本地专题 Chromium 4/4、完整 Production 预览 E2E 457/457 通过。保留既有 Zod 注释位置及大于 500kB 分块警告。注册表为 109 个唯一 ID、高中数学 25 条；“当前结构化记录”表为 102/109，仍有 7 个旧 ID 未列入，清单见内容覆盖归档。

源码提交 `962a0764fd0a14aeb3b3e709f508a5e8a900f5b1` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 已部署至 Production、分支 `main`，部署 ID `f0a54434-12fb-458d-9470-12d5a8130716`、Source `962a076`，本次上传 112 项、复用 65 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count)；[部署别名主题页](https://f0a54434.mathphysics-3d.pages.dev/#/topic/senior-hypergeometric-urn-red-count)。正式域名与部署别名线上 Chromium 专项各 4/4 通过、0 失败；两端 HTML、主 JS、超几何动画 JS 六次 GET 均 HTTP 200 且 SHA-256 与本地 Production 构建完全一致：`index.html` `c51a1450d30d3b33a288094c436d371d59a0a246935389bbd1ca06b2bd5c2452`；`assets/index-Cyr1I6Yf.js` `249bb880bd318b969d40b680245e2664a88a5ee6dc57f9d211da930de4b90bb1`；`assets/SeniorHypergeometricUrnRedCountAnimation-tyZJzbbd.js` `3ed7f55d1f624a87b53dc5e7a29a97dd73f3bd4b6f3446bda1d851126ff78cc8`。

## 前一已归档草稿：高中数学公平硬币第二次出现正面的负二项等待分布

新增 `senior-negative-binomial-second-head`，固定相互独立的公平硬币 `r=2、p=1/2`。令 `N` 为第二次正面所在的抛掷编号，则 `P(N=n)=C(n−1,1)(1/2)^2(1/2)^(n−2)=(n−1)/2^n`（`n≥2`）；对整数 `m≥0`，`P(N>m)=[C(m,0)+C(m,1)]/2^m=(m+1)/2^m`，`P(N≤m)=1−(m+1)/2^m`。动画展示 `n=2…7` 六项概率质量，合计 `15/16`，并保留 `N>7` 无限尾部 `1/16`。`N` 是试验编号，不是第二次正面前的反面次数；不提供通用 `r,p` 计算器。

定义、独立 Bernoulli 条件与试验编号 PMF 参考 [Penn State STAT 414 Lesson 11 §11.4](https://online.stat.psu.edu/stat414/Lesson11.html)；组合计数证明及两种负二项变量参数化的差异交叉参考 [Siegrist / LibreTexts §11.4](https://stats.libretexts.org/Bookshelves/Probability_Theory/Probability_Mathematical_Statistics_and_Stochastic_Processes_(Siegrist)/11%3A_Bernoulli_Trials/11.04%3A_The_Negative_Binomial_Distribution)。来源用于数学定义核对，不表示中国教材映射或学科审核。主题保持 `draft`、`lastReviewed=null`。

专属 `NegativeBinomialSecondHeadAnimation` SVG 展示各 `n` 的全部 `n−1` 条符合条件的路径、概率柱、当前点概率/累计概率/尾概率，并把 `N>7` 单列。支持键盘舞台浏览、播放、暂停、重置与练习。严格 TypeScript 通过；目标模型/动画/注册及路线 Vitest 38/38；全量 Vitest 189 个文件、1141/1141 通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；完整 Production 预览 Chromium E2E 453/453 通过，专题专项 5/5。构建保留既有 Zod 注释位置及 >500kB 分块警告。

Vite 实际注册表为 108 个唯一 ID、高中数学 24 条；本文件“当前结构化记录”表新增本主题后为 101/108，仍未列出 7 条既有 ID（详见内容覆盖归档）。源码提交 `ba246c9c94db25702239d70e9c088684e8fb228a` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 已部署为 Production、分支 `main`、Source `ba246c9`，部署 ID `76c6d84e-2858-441e-bb8c-e3894df1d2a2`，本次直接上传 112 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)，部署别名主题页：[76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head](https://76c6d84e.mathphysics-3d.pages.dev/#/topic/senior-negative-binomial-second-head)。正式域名与部署别名线上 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、负二项动画 JS 共六次 GET 均 HTTP 200，SHA-256 均与本地根路径 Production 构建匹配：`index.html` `91bd95e6b61793b6a923f716be99a9789c6a8804eb9608dc7fc93bb30593ca46`；`assets/index-DvPNBDWM.js` `110ac1413b268e34b855af44c9dbf1ee9e3ffa5a9e00b54ab1f1c8f22064c5eb`；`assets/NegativeBinomialSecondHeadAnimation-DEZfLofu.js` `aca5f1ec63e7858244d209e83056158f84e58fb63481b01cb4e74390208a6df7`。

## 前一已归档草稿：高中数学公平硬币首次出现正面的几何分布

新增 `senior-geometric-first-head`。令 `T` 为独立公平硬币首次出现正面的抛掷编号（从 1 起），则 `P(T=k)=2^{-k}`（`k≥1`），`P(T≤m)=1−2^{-m}`、`P(T>m)=2^{-m}`（`m≥0`）。动画有限展示 `k=1…6` 的六条路径，前六项累计为 `63/64`，并显式保留 `T>6` 的尾部 `1/64`；不把有限窗口误说成完整有限分布，也不与“失败次数从 0 起算”的另一几何变量约定混淆。此等待时间分布不同于固定试验次数下的二项分布。

定义与索引约定参考 [OpenStax Introductory Statistics 2e §4.4](https://openstax.org/books/introductory-statistics-2e/pages/4-4-geometric-distribution) 和 [Penn State STAT 414 Lesson 11](https://online.stat.psu.edu/stat414/Lesson11.html)。两来源用于核对独立 Bernoulli 前提、首次成功试验编号和几何分布公式；公平硬币六项枚举为项目自建，不声称中国教材模块/年级映射。主题保持 `draft`、`lastReviewed=null`；教材映射、教师/学科人工审核、真机触控和读屏未完成。

专属 `GeometricFirstHeadAnimation` SVG 展示六条首正面路径、概率质量、累计概率及未显示尾部，支持键盘进度浏览、播放、暂停、重置和 320px 窄屏舞台横向查看。严格 TypeScript 通过；Vitest 最终 187 文件、1134/1134 通过；最终根路径 Production 构建通过；完整 Production 预览 Chromium E2E 448/448 通过。全量单测首轮 186 文件通过、1 文件失败（1133/1134），唯一失败是全局主题数仍断言 106；更新为 107 后复测全绿。构建保留既有 Zod 注释位置和大于 500kB 分块警告。实际 Vite 注册表为 107 个唯一 ID、高中数学 23 项；内容覆盖表 100/107，尚缺 7 项：`senior-two-fair-coin-heads-binomial`、`senior-die-expected-value`、`senior-die-variance-standard-deviation`、`senior-two-fair-dice-sum-distribution`、`senior-two-fair-dice-sum-cumulative`、`senior-two-fair-dice-sum-expected-value`、`senior-two-fair-dice-sum-variance`。

源码提交 `b1d110e4b99e922bf47f0a308293f06ffe7ef719` 已推送至公开仓库 [`sincalaway/MathPhysics-3D`](https://github.com/sincalaway/MathPhysics-3D) 的 `main`。Cloudflare Pages `mathphysics-3d` 已部署为 Production、分支 `main`、Source `b1d110e`，部署 ID `3427c8d2-8f2b-4364-af5f-71fee646f9ab`；本次上传 111 个文件、复用 64 个。正式主题页：[mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head](https://mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head)，部署别名主题页：[3427c8d2.mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head](https://3427c8d2.mathphysics-3d.pages.dev/#/topic/senior-geometric-first-head)。正式域名和部署别名在线 Chromium 专项各 5/5 通过、0 失败。两端 HTML、主 JS、几何动画 JS 共六次 GET 均 HTTP 200，SHA-256 均匹配最终本地 Production 构建：`index.html` `77e092a3b377522c9493134360738cf758a8804eb16c567bf66f56b35d08b71b`；`assets/index-DEpLjvbd.js` `8b52bd8a1146b5f66ad5e63b87f1f9674e34b0dae28c33e45f5b0085bb068327`；`assets/GeometricFirstHeadAnimation-DhcsBAGn.js` `48b46ac710c705d520af3d506d60b4b7e96ed93569bb2a79d3ee7875a948da3e`。

## 前一已归档草稿归档：高中数学三次独立公平抛硬币正面次数的二项分布
新增主题 `senior-three-fair-coin-heads-binomial`，固定三次独立公平抛硬币 `n=3、p=1/2`。保留顺序的样本空间有 8 个等可能结果：`HHH、HHT、HTH、THH、HTT、THT、TTH、TTT`，每项概率均为 `1/8`。令 `X` 为正面次数，按 `X=0,1,2,3` 分组后的有序结果计数为 `1,3,3,1`，概率为 `1/8、3/8、3/8、1/8`，并满足 `P(X=k)=C(3,k)(1/2)^3`。本主题研究正面次数随机变量的二项分布，不复述已有独立事件主题的 A/B 交集、条件概率或独立判据。

定义与独立 Bernoulli 试验前提仅以 [OpenStax Introductory Statistics 2e §4.3 Binomial Distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 和 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 交叉核对；8 项结果、分组计数、概率表和动画为项目自建，不声称教材映射。主题保持 `draft`、`lastReviewed=null`；教材映射、教师/学科人工审核、真实触控和读屏待完成。

专属动画展示 `X=0/1/2/3` 四组精确概率柱、8 项有序组合、逐步进度与分组高亮，并支持可聚焦键盘、播放、暂停和重置。严格 TypeScript（tsc）通过；全量 Vitest 185 个文件、1127/1127 通过；根路径 Production 构建通过；完整 Production 预览 E2E 443/443 通过（先于后加的标签布局断言）；随后加入真实文本框不重叠断言，专题复测 4/4 通过，目标单测 34/34。项目当前共 106 条结构化记录，其中高中数学 22 条。

源码构建提交 `4bbc40ed082cb6e13f5daeb6a110f5878e8bf494` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages `mathphysics-3d` 已部署至 Production、分支 `main`，源提交 `4bbc40e`，部署 ID `6017cb35-f15c-483e-9429-77054b86144e`，上传 110 个文件、复用 64 个；部署别名为 [6017cb35.mathphysics-3d.pages.dev](https://6017cb35.mathphysics-3d.pages.dev)。正式域名线上 Chromium 专项首轮 3/4，第三项在 `page.goto` 30 秒超时；完整串行复测 4/4。部署别名专项 4/4。两端 `index.html`、主 JS、三次硬币动画 JS 六次 GET 均 HTTP 200，SHA-256 全部匹配本地 Production 构建：HTML `f3003bff7af4cfbd64a422893c46a95ffcfa0d47b61e58d1d8b539648870cd71`；主 JS `9864b49846e8dfc3badb1d9f5b673c05d2ea324567053caf45b539c24cdd256a`；动画 JS `d1450549354e0fd5098f394488cbcd3a958a2be3a379f89aab74510b94bd0e6a`。自动化未替代真机触控、读屏或教师/学科审核。

## 最新草稿归档：高中数学两次独立公平抛硬币正面次数的二项分布
新增主题 `senior-two-fair-coin-heads-binomial`，研究两次独立公平抛硬币中正面次数 `X` 的离散分布。保留顺序的样本空间为 `Ω={HH,HT,TH,TT}`，四个结果各有概率 `1/4`；按 `X` 分组，`X=0,1,2` 的有序结果计数为 `1,2,1`，概率为 `1/4、1/2、1/4`，总和为 1。固定 `n=2、p=1/2`，二项公式为 `P(X=k)=C(2,k)(1/2)^2`（`k=0,1,2`）。本主题与已有“独立事件”主题区分：不研究事件 A/B 的交集、条件概率或独立判据，而是把二次独立试验的结果按正面次数这个随机变量聚合为概率质量分布。具体样本空间、分组计数、动画与练习均为项目自建，不声称教材已映射。

定义与独立 Bernoulli 试验前提仅用 [OpenStax Introductory Statistics 2e §4.3 Binomial Distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution) 和 [Penn State STAT 414 Lesson 10](https://online.stat.psu.edu/stat414/Lesson10.html) 交叉核对；来源不构成本主题教材、年级或学科审核依据。主题保持 `draft`、`lastReviewed=null`；真实触控、读屏、教材映射和教师/学科人工审核待完成。

专属懒加载 `TwoFairCoinHeadsDistributionAnimation` SVG 展示四个有序结果、按 `X=0/1/2` 的分组计数与概率柱，并提供进度分组高亮、可聚焦键盘窄屏横向查看、播放、暂停和重置。严格 TypeScript 通过；Vitest 初轮为 180 个文件通过、2 个文件失败；1115 项测试通过、3 项测试失败，失败为历史全局计数断言仍使用旧的 104/20；修正后最终为 183 个文件、1122/1122 通过。开发模式单项 E2E 4/4 通过；Production 构建通过；完整 Production 预览 E2E 439/439 通过、0 失败（含本专题 4/4）；线上专项和资源哈希尚未验证。当前项目共 105 条结构化记录，其中高中数学 21 条；源码主题 ID 与内容覆盖索引实际核对 105/105。线上专项和资源哈希尚未验证。
部署与线上证据：本地构建源提交 `57e6dff6efe02bdf1c2ba7107fda7afabdec305b` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 按 `main` 执行直接上传，前两次在项目 GET 阶段因网络失败、未创建新部署；第三次 CLI 报告上传 109 项、复用 64 项并返回[部署别名](https://c2f5cb51.mathphysics-3d.pages.dev)。完整部署 ID、管理界面的 Production 状态和提交元数据尚未独立核实：部署列表查询及浏览器刷新因网络失败。独立网页提取（正式站加缓存避让查询参数及部署别名）均显示 105 个知识点和硬币分布目录项；这只是首页内容证据，不等于专题交互测试通过，也不等于逐文件哈希核验。线上 Chromium 专项：正式域名 0 通过、4 失败，别名 0 通过、4 失败；均在 `page.goto` 30 秒加载超时，故功能状态未验证。对两端各 `index.html`、`assets/index-Bz1jDfZl.js`、`assets/TwoFairCoinHeadsDistributionAnimation-C-iC9cZJ.js` 共六次 curl 检查均连接超时，HTTP `000`（非服务器 HTTP 状态），curl 退出码 28，线上 SHA-256 未获得、无法比较；待网络恢复后重测。用于比较的本地 Production SHA-256：HTML `1836db1d0c92dc77cd4e3c14ecb2ac06558ea8b408e84a7df7cecd6241a22625`；主 JS `a5413ea758ff196887a9c08865916880d38ed3fb08ba515042c246c32e3c0e28`；硬币动画 JS `6dbe61f2ace9ee74bfe2c78c237d64b9e63580eb9cd83cad44a192200e41e54e`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的理论方差与标准差
新增主题 `senior-two-fair-dice-sum-variance`，沿用两枚相互独立且公平的六面骰的 36 个等可能有序结果与和 `S=2,…,12` 的计数 `N_s=(1,2,3,4,5,6,5,4,3,2,1)`。以既有项目分布推导 `E(S)=7`，逐项计算 `(s−7)²P(S=s)`；11 项加权平方差分子为 `25,32,27,16,5,0,5,16,27,32,25`，合计 `210`，所以 `Var(S)=210/36=35/6`（点数²），`SD(S)=√(35/6)≈2.415`（点数）。这是理论分布量，不是样本方差、实测频率或单次投掷预测；不扩展偏骰、更多骰子或抽样推断。一般方差与标准差公式参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 及 [Penn State STAT 414 Lesson 24](https://online.stat.psu.edu/stat414/Lesson24.html)；两骰完整数值和模型来自项目推导，不声称教材原例或中国教材映射。

主题保持 `draft`、`lastReviewed=null`；教材映射、人工学科审核、真机触控和读屏未完成。动画贡献进度按 11 项推进。严格 TypeScript 通过；Vitest 181 个文件、1115/1115 通过；根路径 Production 构建通过；本专题 E2E 5/5 通过。完整 E2E 首轮为 376 通过、59 失败，原因是旧首页总数 103 的断言；修正该断言后复测为 435/435 通过。早期本专题 E2E 首次为 1 通过、4 失败，原因是测试在动画完成前断言；修正测试等待进度到 100 后为 5/5 通过。构建保留既有 Zod 注释位置和大分块警告。

源码构建提交 `55103ce194787922276529676065fc9f34512700` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 项目 `mathphysics-3d` 直接上传 `dist`，Production、`main`，部署 ID `608abd91-4374-42bd-a58a-9b373a783c01`；上传 108、复用 64。正式主题页 [https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance)，部署别名 [https://608abd91.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance](https://608abd91.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-variance)。域名和别名线上专项 Chromium E2E 均 5/5 通过、0 失败。六次 GET（两端各 HTML、主 JS、动画 JS）均 HTTP 200，SHA-256 完全匹配本地：`index.html` `64aca0ff746202f2dc1a792b812640a083b5bafa2f190066e6f608b92045d397`；`assets/index-DrgpHwdq.js` `66c686f132840f06fe8dce73706786c411098a349f4c68881a07e490ff0317d4`；`assets/FairTwoDiceSumVarianceAnimation-mGp790Y6.js` `06bc7714b6bfc637d0a0eb0686b716d62b82ce50c307072bb096055869f4135d`。部署元数据记录 Source `55103ce`；该构建源提交独立由本地建立，不仅据元数据推断。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的期望值
新增 `senior-two-fair-dice-sum-expected-value`、精确模型与专属 `FairTwoDiceSumExpectedValueAnimation`：复用两骰和的 36 个有序结果及 11 种和，逐项累加 `sP(S=s)=sN_s/36`，得到 `E(S)=252/36=7`。这不同于先前单枚公平骰的期望 `E(X)=3.5`；7 是理论加权平均且本身也是可能点数和，不表示每次都掷出 7。一般期望定义参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)，骰子有序样本空间参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)；完整加权表为项目基于既有分布推导，不声称教材原例或中国教材映射。
主题保持 `draft`、`lastReviewed=null`；教材版本映射、人工学科审核、真机触控和读屏待完成。项目现有 103 条结构化记录，其中高中数学 19 条。严格 TypeScript 检查通过；Vitest 179 个文件、1104/1104 项通过；根路径 Production 构建通过；本专题 Playwright 5/5、完整 Production 预览 Chromium E2E 430/430 通过。构建保留既有 Zod 注释位置和大分块警告。
Production 已发布：Cloudflare Pages 项目 `mathphysics-3d`，环境 Production、分支 `main`，部署 ID `43a97093-4f4a-44a7-a66e-9239402e1f19`，正式域名 https://mathphysics-3d.pages.dev ，部署别名 https://43a97093.mathphysics-3d.pages.dev 。本次为直接上传，构建源提交单独记录为 `65c7427eee6ddb488129efa7d00a4ec56c286e6a`，不以部署元数据推断源提交。正式域名和部署别名的两骰期望专项 Chromium E2E 各 5 通过、0 失败；两域名上的 HTML、主 JS 和专属动画 JS 均 HTTP 200，SHA-256 均与本地根路径 Production 构建一致：`index.html` `85c0470aada2604b18c0726eb49648ffbe33a74f5dd6dd2aa9cae658bbd9b347`；`assets/index-DF-f-DiM.js` `270f97ec44d2ad731f2302e8cff150414bc47ac8679b85f6978e177ccbebf437`；`assets/FairTwoDiceSumExpectedValueAnimation-D2atGrVm.js` `744a186c718fcbf99b1246b1b3b9346a29a970f354362e2cb398af913127b30a`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的累积分布函数
新增 `senior-two-fair-dice-sum-cumulative` 与专属 `FairTwoDiceSumCumulativeAnimation` SVG。设两枚相互独立且各自公平的六面骰点数为 `D₁,D₂`，`S=D₁+D₂`，定义 `F_S(x)=P(S≤x)`。阈值 2–12 的累计结果数依次为 `1,3,6,10,15,21,26,30,33,35,36`，CDF 值依次为 `1/36,1/12,1/6,5/18,5/12,7/12,13/18,5/6,11/12,35/36,1`；`x<2` 时为 0，`x≥12` 时为 1，非整数阈值按 `S≤x` 的右连续阶梯解释。动画展示 6×6 有序结果和 CDF 阶梯，不是实物投掷或实测频率。一般 CDF 定义参考 [OpenStax Introductory Statistics 2e 第 5 章复习](https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review)，离散分布条件参考 [§4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)，两骰有序样本空间参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)。累计数值由项目枚举推导，不声称教材原例或中国教材映射。
主题保持 `draft`、`lastReviewed=null`；教材映射、学科人工审核、真机触控与读屏未完成。项目当前 102 条结构化记录，其中高中数学 18 条。严格 TypeScript 检查通过；Vitest 177 个文件、1095/1095 项通过；根路径 Production 构建通过；CDF 本地专项 5/5、完整生产预览 Chromium E2E 425/425 通过。保留既有 Zod 注释位置与大分块警告。
功能提交 `56a5204a7dc7b90ec718f00b5d1354b2d7c5befe` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `d0f3f3e2-9c60-4a46-8ebf-477ef889adb0`，环境 Production、分支 `main`、源提交 `56a5204`，上传 106、复用 64 个资源。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative) 与[部署别名](https://d0f3f3e2.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-cumulative)线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、CDF 动画 JS 六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `e44b7eb26927b1a9bcd435d8dc79f16a3e1a59512716df7f04e038dafd4421bc`；主 JS `e4dfead1992bf1310b940adb57b43d70caa81b8d77261ef11018eed61c3d99e0`；动画 JS `bc6616057e96dc1f720794a63c4e7837de48af89077ee8029205136711af47bb`。

## 已完成 Production 发布与线上验证：高中数学两枚公平六面骰点数和的离散概率分布
新增 `senior-two-fair-dice-sum-distribution` 与专属 `FairTwoDiceSumDistributionAnimation` SVG。令两枚独立公平六面骰点数为 `D₁,D₂`，`S=D₁+D₂`；枚举 36 个等可能有序结果 `(D₁,D₂)`，点数和 2–12 的有序结果个数依次为 `1,2,3,4,5,6,5,4,3,2,1`，故 `P(S=s)=N_s/36`，全部概率和为 1。动画并列显示 6×6 有序结果矩阵与 11 项精确概率柱，不模拟掷骰或实测频率。数学核对参考 [OpenStax Contemporary Mathematics §7.9](https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule)、[OpenStax Introductory Business Statistics 2e 第 4 章导言](https://openstax.org/books/introductory-business-statistics-2e/pages/4-introduction) 与 [OpenStax Introductory Statistics 2e §4.1](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)。来源用于核对骰子样本空间、离散随机变量与概率分布条件；本主题的完整计数与算例为项目自建，不声称中国教材映射。
主题保持 `draft`、`lastReviewed=null`；课程/学科人工审核、真机触控和读屏测试尚未完成。全项目共 101 条结构化记录，高中数学 17 条。严格 TypeScript 通过；Vitest 175 个文件、1085/1085 通过；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建通过；完整生产预览 Chromium E2E 420/420 通过；正式域名与部署别名线上专项分别 5/5、0 失败。保留既有 Zod 注释位置和大分块警告。
功能提交 `31556f1d8cc5e1e69216aa3f0ce39fb1b1259936` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5832e32a-bdc5-428b-a174-506fc29ddf3e`，环境 Production、分支 `main`、源提交 `31556f1`，上传 104、复用 64 个文件。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution) 与[部署别名](https://5832e32a.mathphysics-3d.pages.dev/#/topic/senior-two-fair-dice-sum-distribution)线上 Chromium 专项均 5/5。两端 HTML、主 JS、两骰分布动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建完全匹配：HTML `2a9e31f1b055acae2795dc617f56d43e2a5988e9bd77edfe21747f5dfa2ec7c5`；主 JS `157ea3483b50921defe5537bae4a6bbb9178be5c13a4d953474d29c86ef391f7`；动画 JS `a324ae634c040538a26c2e6ed532b055072599137e0fc1513daeafd4128aab48`。

## 已完成 Production 发布与线上验证：高中数学公平六面骰离散随机变量方差与标准差
新增 `senior-die-variance-standard-deviation` 与专属 `FairDieVarianceStandardDeviationAnimation` SVG。对一次公平六面骰结果 `X∈{1,2,3,4,5,6}`，`P(X=x)=1/6` 且 `μ=3.5`，逐项计算 `(x−μ)²P(X=x)`，贡献为 `25/24、9/24、1/24、1/24、9/24、25/24`，故 `Var(X)=70/24=35/12≈2.9167`（点数²），`σ=√(35/12)≈1.7078`（点数）。来源 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation) 用于一般定义；公平骰计算为项目自建示例，不声称来源原例或中国教材映射。仅为理论分布量，不是实测频率或有限样本估计；不声称正态分布或 68% 规则。
主题为 `draft`、`lastReviewed=null`；教材/学科人工审核、真机触控和读屏均未完成。当前全项目 100 条结构化记录，其中高中数学 16 条。严格 TypeScript 通过；Vitest 173 文件/1075 项全部通过；根路径 Production 构建成功；完整生产预览 Chromium E2E 415/415、0 失败；正式域名与部署别名线上专项各 5/5、0 失败。构建保留既有 Zod 注释位置和大分块警告。
功能提交 `15466f75819985091421e36079f85f849e316543` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `161bbb51-38f4-40ea-8085-8d867b768595`，环境 Production、分支 `main`、源提交 `15466f7`，上传 104、复用 63 个文件；正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation) 与[部署别名](https://161bbb51.mathphysics-3d.pages.dev/#/topic/senior-die-variance-standard-deviation)。两端线上 Chromium 专项各 5/5，0 失败；HTML、主 JS、方差标准差动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地 Production 构建匹配：HTML `18da2ea2e659a0114036595ed8775821f090e1a390f8e73d7b2b5ffdc0aee57e`；主 JS `69e20f0c9e06dda7672a072b87fd703169921447fc8befe652df2196e00e0b1e`；动画 JS `c1b4ded8e0cff5c0646fef65867ebec7f8293c5eac2cfcffd49e0c67fae2af40`。

## 已完成 Production 发布与线上验证：高中数学公平六面骰离散随机变量期望值
新增主题 `senior-die-expected-value` 与专属 `FairDieExpectedValueAnimation` SVG：六种等可能结果 `1,2,3,4,5,6`，离散随机变量 `X` 满足 `P(X=x)=1/6`，并逐项累加 `E(X)=Σ xP(X=x)=21/6=3.5`。`3.5` 只是长期理论平均，不是任何一次掷骰的结果；有限次试验不保证平均值恰为 `3.5`。动画逐项累加理论期望，不模拟随机投掷或实测频率。定义和解释参考 [OpenStax Introductory Statistics 2e §4.2](https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation)；公平骰与主题示例由项目自建，不据此声称中国教材映射。
主题为 `draft`、`lastReviewed=null`；教材/学科审核、真机触控和读屏均未完成。当前全项目 99 条结构化记录，其中高中数学 15 条。严格 TypeScript 通过；Vitest 172 文件、1072/1072 通过；完整根路径生产预览 Chromium E2E 410/410 通过、0 失败；正式域名和部署别名线上专项分别 5/5、0 失败。首轮 Vitest 1069 通过、3 失败，修正旧总数断言后复测通过；开发版专项前两轮各 4/5（断言问题），修复后 5/5。Production 根路径构建成功，保留既有 Zod 注释及大分块警告。
功能提交 `66274a6f55b2dd736f62cc37da883cb805a0fa0b` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `ba0f4e95-8243-4463-9674-83fe5e823dbf`，环境 Production、分支 `main`、源提交 `66274a6`；成功部署上传 0、复用 166 个文件，别名 [ba0f4e95.mathphysics-3d.pages.dev](https://ba0f4e95.mathphysics-3d.pages.dev/#/topic/senior-die-expected-value)。首次尝试部署 ID `32fb2854-8744-42c2-a347-b91d14198fac` 状态为 Failure（Cloudflare 返回 Unknown internal error；该失败别名 HTTP 404），检查确认未替换正式站后重试成功。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-expected-value) 与新别名线上 Chromium 专项各 5/5、0 失败。两端 HTML、主 JS、骰子期望值动画 JS 六次 GET 均 HTTP 200，SHA-256 全部匹配本地 Production 构建：HTML `95592bee34a8b748051d3fd39e0bdddd66b5d61baa3e0391c3c1ba06678c1b0b`；主 JS `43d6239aba67283ec976e68d6c2122a60799a91cc77bb9cf444f58fd75cdc45d`；动画 JS `8f649614d6d76b0d0233e6ecd7434dab061a1f1c13d4dc6ec7e86a36b81e863b`。

## 已发布并完成线上验证：两次公平硬币投掷中的独立事件
新增 `senior-independent-events-coin-tosses` 与专属 SVG：假设两次投掷公平且独立，枚举 Ω={HH, HT, TH, TT}；A 为首掷正面、B 为次掷正面，P(A)=P(B)=1/2，P(A∩B)=1/4=P(A)P(B)，P(B|A)=1/2。播放只浏览并高亮四个既有结果，不是实际投掷或实测频率。有限对照上一批 3 红 2 蓝不放回抽球：首红 A、次蓝 B 时 P(B|A)=1/2 而 P(B)=2/5，二者依赖。数学依据：[OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)、[§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) 与 [§3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability)。来源用于核对样本空间、独立判据与乘法规则，不证明中国教材年级映射；A/B 组合为项目自建例子。
主题为 `draft`、`lastReviewed=null`；教材版本/年级映射、教师或学科人工审核、真机触控及读屏检查未完成。全项目 98 条结构化记录，其中高中数学 14 条。
最终验收：严格 TypeScript 通过；Vitest 171 文件、1069/1069 通过；`VITE_BASE_PATH=/ npm run build` 成功；完整根路径生产预览 Chromium E2E 405/405 通过。本专题基础专项 6/6，新增键盘/窄屏维护专项 4/4（320–414px 页面溢出、动画舞台滚动、进度键盘操作及播放暂停重置）；维护批次未改应用逻辑或公式。构建保留既有 Zod 注释和大分块警告。
功能提交 `df08684ad0982b6abf935e019bac332eb3cb70a3` 与回归提交 `7b55bff09b6b0a1c923f9cfd628a06d421eacf28` 均已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。最新 Cloudflare Pages **Production** 部署 ID `3e109613-c443-4b3d-987e-9de4e5d91176`，环境 Production、分支 `main`、部署标记提交 `7b55bff`；这是测试/档案批次，应用 bundle 与 `df08684` 构建一致，本次上传 0 个、复用 165 个资源。正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses)，[最新部署别名主题页](https://3e109613.mathphysics-3d.pages.dev/#/topic/senior-independent-events-coin-tosses)。两端基础及键盘/窄屏 Chromium 专项各 10/10 通过、0 失败；两端 HTML、主 JS、独立事件动画 JS 六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `521a98e8c07e7fadd2a01c5f4e64d6d5232266dd801d35d4fc2134182d3eeb15`；主 JS `7b689ffdf07dc87f9a3c4016ad23ff31d24685c6d9d10455c00e3a4e34ad999d`；动画 JS `9f9f39316092f0d37efa1e17a5dde07c567469476d855663f9ed6b78ea14ccf5`。
该独立事件主题的键盘和窄屏回归增强已完成；未增加主题或变更数学模型。

## 已发布：高中数学无放回抽球条件概率（Production 已验证）
新增 `senior-conditional-probability-urn` 与专属 SVG 动画：3 个可区分红球、2 个可区分蓝球，随机依次不放回抽两球；20 个等可能有序结果中，首红条件空间有 12 项，首红次蓝有 6 项，故 `P(B|A)=P(A∩B)/P(A)=6/12=1/2`。切换为首蓝条件时动态呈现 `2/8=1/4`。OpenStax Introductory Statistics 2e §§3.1、3.3 用于核对条件概率定义与乘法规则；3 红 2 蓝枚举为项目自行构造的例子，不声称来自教材。主题仍为 `draft`、`lastReviewed=null`，教材映射与学科人工审核未完成。
当前全项目 97 条结构化记录，其中高中数学 13 条。严格 TypeScript 检查、Vitest 169 文件/1064 项、根路径 Production 构建和完整根路径预览 Chromium E2E 395/395 均通过（新专题专项 5/5）；既有 Zod 注释和大分块警告保留。
功能提交 `cf86b05eb5a04449f963fa308a42ed3840dbd87a` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `2313cb7b-1ddd-4d65-b678-1813a2155ad5`，环境 Production、分支 `main`、源提交 `cf86b05`；正式主题页 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)，部署别名[主题页](https://2313cb7b.mathphysics-3d.pages.dev/#/topic/senior-conditional-probability-urn)。正式域名和别名线上 Chromium 专项各 5/5 通过、0 失败；两端 HTML、主 JS、条件概率动画 JS 六次 GET 均 HTTP 200，SHA-256 与本地构建一致：HTML `d192677d363819ebf17a25a5cf33a7dc940db9a7601d21a651278842cefb0f56`；主 JS `82e22f397be5d2d23c67642caf53ba559af0d1d948f5ef6d0fd9aa21f700c02c`；条件概率动画 JS `63304bd5c3ffaad005af1fcae0ecdb74367a1374a2964983c03d6af407adea0f`。
发布后下一有界候选：高中数学独立事件，用两次独立公平硬币投掷的四个有序结果对照无放回抽球的依赖情形；仍逐批开展，不扩展为完整概率统计单元。

## 已发布：高中数学两事件的并与概率加法
新增 `senior-die-union-probability`：仅研究一枚公平六面骰的一次投掷，提供四组 A/B 预设——互斥非互补、互补、交集为 `{4,6}`、空 A——并用逐结果枚举说明 `P(A∪B)=P(A)+P(B)−P(A∩B)`；互斥只是在交集为零时的简化条件，互斥不等于互补。只有公平且六个结果等可能时才可用个数除以 6，动画展示理论枚举而非频率实验。参考：[OpenStax Introductory Statistics 2e §3.3](https://openstax.org/books/introductory-statistics-2e/pages/3-3-two-basic-rules-of-probability) 与 [§3.2](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events)，仅作概念核对，不用于中国教材映射。
主题仍为 `draft`、`lastReviewed=null`；中国教材映射、学科人工审核、真机触屏和读屏未完成。当前共 96 条结构化记录，其中高中数学 12 条。严格 TypeScript 检查、Vitest 168 文件/1060 项、根路径 Production 构建、新专题开发预览 Chromium E2E 6/6、完整生产预览 E2E 386/386 均通过；构建仍有 Zod 注释和大分块警告。
功能提交 `2f47402fa7f39e25e29f8b692dd4db84d3b46021` 已推送至公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages **Production** 部署 ID `f5460449-cf01-4b0d-9994-508719df39b1`，分支 `main`、源提交 `2f47402`，共 163 项资源：上传 99 项、复用 64 项。正式主题页：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)；[部署别名主题页](https://f5460449.mathphysics-3d.pages.dev/#/topic/senior-die-union-probability)。正式域名和别名的线上 Chromium 专项各 6/6 通过、0 失败；两端 HTML、主 JS、并事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均匹配本地 Production 构建：HTML `fdcd16e6d72e1ba7fba28fb0a50b92ee4e64c97f45367ff1b4c54348c8f90e8e`；主 JS `ebcc95f67cbcd454264ca9b847e5d48e323ff96f42d7c5b04a6829037f301318`；动画 JS `f29bdfe6e0a50de116de63ad8517231d6d864ac4a7e5e1e6f0981ae9b82c0613`。
## 本批：高中数学互补事件主题键盘与窄屏回归（已提交、已推送、已部署并完成 Production 线上验证）
仅新增 `e2e/senior-complementary-events-die-keyboard.pw.ts`，共 4 项：320px 页面无横向溢出、动画区键盘双向滚动与 Tab 顺序；用 Home/ArrowRight/End 验证阈值 1/2/6、补事件概率及六结果互斥覆盖；360px 进度键盘与图形当前结果；Enter/Space 播放暂停、速度修改及键盘重置。未修改应用实现、数学内容、公式、课程映射或审核字段；主题仍为 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控与读屏仍待核。
此前专题生产预览专项 4/4 通过；本批严格 TypeScript、Vitest 166 文件/1043 项通过，根路径构建通过。一次全量生产预览 Chromium 运行报告 377 项通过、3 个旧固体压强测试失败，原因不明/可能为运行时与构建并行干扰；构建结束后不与构建并行的完整生产预览复测为 380/380 通过、0 失败，均为真实记录。项目当前 95 条结构化记录，其中高中数学 11 条；仍保留构建警告。功能测试提交 `b74b4982d4d049d93d581cfb159d38ca6e2015f3` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production（`main`）部署 ID `e7e41d80-1951-4a6e-a87b-4ef6316da012`，源提交 `b74b498`，162 个资源上传 0 个、复用 162 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://e7e41d80.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址线上 Chromium 键盘/窄屏专项各 4/4 通过、0 失败；两端 HTML、主 JS、补事件动画 JS 六次 GET 均 HTTP 200，原始 SHA-256 与本地一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证。
## 最新主题：互补事件与补事件概率
新增 `senior-complementary-events-die` 与专属 `ClassicalProbabilityComplementAnimation`：以一枚公平六面骰的一次投掷为范围，Ω={1…6}，k∈{1,…,6}，A={x≥k}、Aᶜ={x<k}，二者不交且并集为 Ω；P(A)=(7−k)/6，P(Aᶜ)=(k−1)/6=1−P(A)，默认 k=5，k=1 时为空补事件。等可能计数仅适用于公平骰，补事件恒等式适用于一般概率模型；不扩展偏骰、条件概率、多次投掷、独立性或复合试验。来源：[OpenStax College Algebra 2e §9.7](https://openstax.org/books/college-algebra-2e/pages/9-7-probability)（文字支撑补事件与总概率，文本提取不显示公式，标准式据文字推导）及 [OpenStax Introductory Statistics 2e §3.1](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)（公平骰与等可能计数）；均不用于中国教材年级映射。主题保留 `draft`、`lastReviewed=null`，教材映射、教师/学科人工审核、真机触控及读屏检查待完成。

当前全项目 95 条结构化记录，其中高中数学 11 条。最终修正文案后严格 TypeScript 通过；Vitest 166 个文件、1043/1043 项通过；根路径构建、完整生产预览 Chromium E2E 376/376、新专题 6/6 均通过。功能提交 `27d31f70686a9a116232a3815dd5cdb1e5a06db2` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 正式 Production（`main`）部署 ID `77cfa8af-e9e5-4da6-a7c0-a14aabf0883a`，源提交 `27d31f7`，共 162 个资源，上传 99 个、复用 63 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die](https://mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)；[部署别名主题页](https://77cfa8af.mathphysics-3d.pages.dev/#/topic/senior-complementary-events-die)。两个地址 Chromium 专项各 6/6、0 失败；两端 HTML、主 JS、补事件动画 JS 的六次 GET 均 HTTP 200，SHA-256 均与最终本地构建一致：HTML `8c21dc7158d0fd54b493ed52150be3dc81d95edba77e8535034c464d89c6eacc`；主 JS `05ccb219ae2e299149367de2fdd242aecfd2eb4c9453a002a21b61371098afc3`；补事件动画 JS `3bd6842bb88e6ef955ce4fef214fad4c309e0838c54f856a86dbaf4310a2df12`。主题仍为 `draft`、`lastReviewed=null`，教材映射、学科审核、真实触屏及读屏未验证；下一批为补事件主题的键盘、窄屏专项增强。

本地验收：严格 TypeScript 检查通过；Vitest 165 个文件、1033/1033 项通过；根路径 Production 构建通过；本地概率 Chromium E2E 6/6、完整生产预览 E2E 370/370 通过。功能提交 `c4995c58391d2e97b81a1d2b98033bd982ef36d5` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`，并部署至 Cloudflare Pages Production（分支 `main`）。部署 ID `aab8d913-9cf2-4410-ae00-545aca111d7e`，源提交 `c4995c5`，部署别名 `https://aab8d913.mathphysics-3d.pages.dev`；本次部署资源 97 个，其中复用 63 个、实际传输 34 个。正式主题页：[https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die](https://mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)；[部署别名主题页](https://aab8d913.mathphysics-3d.pages.dev/#/topic/senior-classical-probability-die)。正式域名和部署别名的线上 Chromium 概率专项各 6/6 通过、0 失败。两端 HTML、主 JS、概率动画 JS 的六次 GET 全部 HTTP 200，SHA-256 均与本地 Production 构建一致：HTML `5dc275393e00f85dfb0816cad2160203726385a7d8d73a66914bc385f7722861`；主 JS `6f7d2ae6d62477ce3f0871aa6e65dc0629f0caac8672917267c77cced1a6a14d`；概率动画 JS `507883d4cc44b2a99a78c1bfb5a15aa2275b3a91168f4d72b51a6b6e454adc31`。

## 已发布并完成 Production 线上验证：二次函数导数专题键盘回归
仅新增 `e2e/senior-quadratic-secant-tangent-derivative-keyboard.pw.ts` 三项测试：核对真实 Tab 次序、步长从负侧跨过 0 至正侧时的差商、割线与 Q 点及 SVG 可访问说明联动；检查 360px 窄屏横向查看、播放暂停、速度、进度与重置。未改应用实现、数学内容、公式、课程映射或审核字段；主题保持 `draft`、`lastReviewed=null`，教材映射、教师/学科审核、真机触控及读屏仍待完成。

严格 TypeScript 检查通过；Vitest 163 文件、1022/1022 项通过；根路径 Production 构建通过；本地键盘专项 3/3、完整根路径生产预览 Chromium E2E 364/364 通过。构建保留既有 Zod 注释及大分块警告。已推送至 `main`，并部署至 Cloudflare Pages Production（`main`）：部署 ID `6e5582df-e744-4f6d-98b8-7e6e9219d74d`，别名 `https://6e5582df.mathphysics-3d.pages.dev`，源提交 `5686f67`；本次上传 0 个文件、复用 159 个。正式域名 `https://mathphysics-3d.pages.dev` 与部署别名各运行键盘专项 3/3 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次浏览器 GET 均 HTTP 200，且与本地 Production 构建 SHA-256 一致：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；导数动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：高中数学二次函数割线、切线与导数
新增 `senior-quadratic-secant-tangent-derivative` 草稿与专属二维 SVG，固定 f(x)=x²，调节切点 a 和割线步长 h，观察割线趋近切线。h≠0 的差商为 2a+h，h=0 仅表示极限目标而不计算差商，f′(a)=2a，切线 y=2a(x−a)+a²。数学依据：[OpenStax Calculus Volume 1 §2.1](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus) 与 [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)；不据此声称中国教材年级映射。主题为 `draft`、`lastReviewed=null`，教材版本/年级映射、教师和学科审核仍待完成；自动测试不替代真机触控及读屏检查。全项目 93 条结构化记录、高中数学 9 条。

本地验证：严格 TypeScript 检查通过；Vitest 163 个文件、1022/1022 项通过；根路径 Production 构建通过；导数专题专项 5/5、完整根路径生产预览 Chromium E2E 361/361 通过。构建保留既有 Zod 注释及大分块警告。功能提交 `9a66c8feeb62c326e426228285817f9fd4c17ed1` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `5d54b7f5-981d-4adc-a70a-906c75453d8b`，分支 `main`，源提交 `9a66c8f`；上传 96 个文件、复用 63 个。 [正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)和[部署别名主题页](https://5d54b7f5.mathphysics-3d.pages.dev/#/topic/senior-quadratic-secant-tangent-derivative)的线上 Chromium 专项各 5 通过、0 失败。两端 HTML、主 JS、导数动画 JS 六次 GET 均为 HTTP 200，且 SHA-256 与本地构建匹配：HTML `001febfbc8225a2ecd78b3f2134ca2876699d15919083995ad46bf5c47faa458`；主 JS `48705598131e2838ad6c8c63a755a8bf8f674b36543dd9f6d575894f82099af0`；动画 JS `44177ad1530e1d6d7d70c7418c8d5b0f48c9f9f431fbbf3a95df9086e8d17a30`。

## 已发布：高中数学抛物线标准方程与焦点
新增 `senior-parabola-standard-form` 草稿主题及专属二维 SVG 交互：限定顶点在原点、`p>0` 的标准位置，仅演示水平向右与竖直向上开口。水平式 `y²=4px` 的焦点为 `(p,0)`、准线为 `x=-p`；竖直式 `x²=4py` 的焦点为 `(0,p)`、准线为 `y=-p`。抛物线按到焦点与准线等距定义，动画参数范围和图窗仅为示教范围，不代表一般定义；不覆盖平移、旋转、其他开口方向或一般二次曲线。数学来源为 [OpenStax College Algebra 2e §8.3 The Parabola](https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola)，不用于中国教材年级映射。主题仍为 `draft`、`lastReviewed=null`；教材映射与教师、学科人工审核待完成，自动测试不能替代真机触控及读屏检查。
当前全项目 92 条结构化记录，其中高中数学 8 条；源码主题 ID 与覆盖档案已核对为 92/92，无缺项或额外项。模型组件专题 17/17。严格 TypeScript 检查、Vitest 161 个文件/1012 项、根路径 Production 构建、抛物线本地专项 6/6、完整根路径生产预览 E2E 356/356 均通过。Cloudflare Pages Production 部署 ID `2c25f822-1339-4e77-b489-4c942e222149`，`main` 分支、源提交 `206ccb7`，上传 96 个文件、复用 62 个；正式主题页与[部署别名主题页](https://2c25f822.mathphysics-3d.pages.dev/#/topic/senior-parabola-standard-form)线上专项各 6/6、0 失败。两端 HTML、主 JS、抛物线动画 JS 六次 GET 均 HTTP 200，SHA-256 均与本地构建匹配：HTML `ce7ccd498f5ce1b68753ef145c6b3e7fcba67bef865dc73607d24d2ecf9fc73f`；主 JS `2d5c7919a5b438ba4399bd63cf87035c126aecc62aec6df6919589c754bc06d1`；动画 JS `988979b6e48b0f51e472aeaabfbcd6ae2cb3854c8b7b6c30c8b1c7b236de47d3`。[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-parabola-standard-form)。构建保留既有大分块体积警告；主题仍为 `draft`、`lastReviewed=null`，不声称完成教材/年级映射；真机触控、读屏和教师/学科审核仍待完成。下一有界专题为“二次函数 y=x² 的割线、切线与导数”。

## 已发布：高中数学双曲线标准方程与焦点
新增 `senior-hyperbola-standard-form` 草稿主题及专属二维 SVG 交互：独立调节半实轴 a、半共轭轴 b，在水平/竖直标准位置间切换，观察双曲线分支、渐近线、焦点与焦点距离差。主题源码为 `src/data/senior-math/hyperbola.topic.ts`；数学关系参考 [OpenStax Precalculus 2e §10.2 The Hyperbola](https://openstax.org/books/precalculus-2e/pages/10-2-the-hyperbola)，该来源不用于中国教材年级映射。教材模块/年级映射及教师、学科人工审核仍待核，自动测试不代替人工学科审核。

当前全项目 91 条结构化记录，其中高中数学 7 条。源码主题 ID 与覆盖归档已核对为 91/91，无缺项或额外项。Vitest 159 个文件/1000 项全部通过，根路径 Production 构建通过；完整根路径生产预览 E2E 350/350 和双曲线本地专项 6/6 通过。下一小批次为“抛物线标准方程与焦点”。

## 项目状态
## 已发布：高中数学椭圆标准方程与焦点
新增 `senior-ellipse-standard-form` 草稿主题及专属 SVG 交互：固定 a=5，调节 b=1…5 并切换水平/竖直长轴，联动标准方程、顶点、焦点与椭圆定义 PF₁+PF₂=2a。只讨论中心在原点、轴与坐标轴平行的标准位置；b=a 显式按圆处理，有限滑块不是数学定义域。关系参考 [OpenStax Precalculus 2e §10.2 The Ellipse（LibreTexts 镜像）](https://math.libretexts.org/Bookshelves/Precalculus/Precalculus_2e_(OpenStax)/10%3A_Analytic_Geometry/10.02%3A_The_Ellipse)，课程年级映射及教师/学科审核仍待核。

严格 TypeScript 通过；Vitest 157 文件/990 项通过；根路径 Production 构建通过；完整根路径生产预览 Chromium E2E 344/344 通过。椭圆本地专项 6/6，正式域名和部署别名线上专项各 6/6。全项目 90 条结构化记录，其中高中数学 6 条。

功能提交 `d4bc557e189b2b48fcec4657c35ad07c60c54b8a` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages Production 部署 ID `a89f6991-926f-41d4-bb9d-70c7ce719d5f`，源提交 `d4bc557`，上传 93 个文件、复用 63 个；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-ellipse-standard-form)及[部署别名主题页](https://a89f6991.mathphysics-3d.pages.dev/#/topic/senior-ellipse-standard-form)。两端 HTML、主 JS、椭圆动画 JS 共六次 GET 均 HTTP 200，SHA-256 与本地根路径构建一致（HTML `325af97b3e486ff6d2650b6f9dff3288bf05db3aff97f51dca6591fc41286329`；主 JS `bdcaa8c4dd64e70e39a3da8765e8d668854d377055cec94caedac849d86f78c6`；动画 JS `ab1cd12929539b53ba7a4903f286f82e164f1ef474579520995a1799224d7aa3`）。

## 已发布：高中数学复数的代数形式与复平面
新增 `senior-complex-plane` 草稿主题：默认 `z=3+4i` 映射到复平面点 `(3,4)`，显示共轭 `3−4i` 与模长 `5`，并联动分类零、纯实、纯虚及一般复数。明确虚部是系数 `b`（不是 `bi`）；实部/虚部整数滑块 −5 至 5 仅为演示范围。数学关系参考 [OpenStax College Algebra 2e §2.4 Complex Numbers](https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers) 与 [OpenStax Precalculus 2e §8.5](https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers)；教育部通知仅作高中课程背景，不代表教材模块或年级映射已核。主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript 检查、Vitest 155 文件/978 项、根路径 Production 构建及完整根路径生产预览 Chromium E2E 338/338 通过；复数专项本地 4/4，正式域名和部署别名线上专项各 4/4。新增后全项目 89 条记录，其中高中数学 5 条。

功能提交 `80731a973e735ac7224b92bdabf79bfab787103f` 已推送公开仓库 `sincalaway/MathPhysics-3D` 的 `main`。Cloudflare Pages 部署 ID `3e4351f7-e0be-4693-8e90-adef189ef9b5`，Production、分支 `main`、源提交 `80731a9`；部署别名为 [3e4351f7.mathphysics-3d.pages.dev](https://3e4351f7.mathphysics-3d.pages.dev/#/topic/senior-complex-plane)，正式主题页为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev/#/topic/senior-complex-plane)。两端 HTML、主 JS 与复数动画 JS 共六个 GET 均为 HTTP 200，且 SHA-256 均匹配本次根路径构建：HTML `ce775a95bbb6cf2602caccd67360e682049a3eef7f6003863ab640d33674361f`；主 JS `bae962abdd1528dcf1b3c21ed37a1feb501e4841e8d171800f3f4e6384aa58eb`；动画 JS `0d942cf08cde945f210de2c8984d82c82454142d0f60136b1f459030b9264696`。课程映射与教师/学科审核待完成。

## 已发布：高中数学平面向量坐标与数量积
新增 `senior-plane-vector-dot-product` 草稿主题：使用专属二维向量图，联动显示分量、数量积、模长、非零向量夹角和垂直判定；四个整数分量的交互范围均为 −5 至 5，仅作演示。明确零向量可参与分量点积，但夹角未定义且不据此判定垂直；浮点夹角作区间裁剪，近似读数标“≈”。公式与数学关系参考 [OpenStax Vectors](https://openstax.org/books/precalculus-2e/pages/8-8-vectors) 和 [OpenStax The Dot Product](https://openstax.org/books/calculus-volume-3/pages/2-3-the-dot-product)；教育部通知仅记录高中课程标准背景，不代表年级或教材映射已核。

严格 TypeScript 通过；Vitest 153 文件/965 项通过；根路径 Production 构建通过；完整生产预览 Chromium E2E 334/334 通过，向量专项 4/4。全项目 88 条记录，其中高中数学 4 条。主题仍为 `draft`、`lastReviewed=null`，教材映射及教师/学科审核待完成。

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

仅新增 `e2e/junior-communicating-vessels-keyboard.pw.ts` 两项键盘回归：检查 320 CSS px 窄屏图示区 Tab 聚焦与左右键横移、控件顺序和可见焦点；用方向键调整液体密度和深度并核对表压增量及图示读数；覆盖键盘播放/暂停、速度选择、推导进度端点与参数重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 265/265 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名与别名均 HTTP 200。测试提交 `f47359d7feb63585dda9164eef31e93db7d4cacd` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ab51d1a1-424d-47af-9e9e-fe386f4cd0eb`，环境 Production、分支 `main`、源提交 `f47359d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)、[部署别名主题页](https://ab51d1a1.mathphysics-3d.pages.dev/#/topic/junior-communicating-vessels)），复用 152 个既有文件，本次上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理物体漂浮与悬浮平衡条件键盘回归

仅新增 `e2e/junior-floating-equilibrium-keyboard.pw.ts` 两项键盘回归：检查 320 CSS px 窄屏图形区 Tab 聚焦与左右键横移、控件顺序和可见焦点；用键盘调整液体密度、物体密度和体积，核对浸没比例、排液量、浮力与物重读数；覆盖等密度悬浮、无自由漂浮平衡边界、播放/暂停、速度、进度和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 263/263 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名与别名均 HTTP 200。测试提交 `60b081634fec418b8a2657c8a995263e67e9f6f8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `c2d2eb97-937a-41c2-be36-f09c289de3f7`，环境 Production、分支 `main`、源提交 `60b0816`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)、[部署别名主题页](https://c2d2eb97.mathphysics-3d.pages.dev/#/topic/junior-floating-equilibrium)），复用 152 个既有文件，本次上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理物体浮沉条件键盘回归

仅新增 `e2e/junior-object-buoyancy-condition-keyboard.pw.ts` 两项键盘回归：检查 320 CSS px 窄屏受力示意区 Tab 聚焦与左右键横移、真实控件顺序和可见焦点；用键盘调整液体密度、物体密度与完全浸没体积并核对浮力、物重和合力读数；覆盖中性边界、播放/暂停、讲解速度、进度与重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 261/261 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名和别名均 HTTP 200。测试提交 `05585aeb8c900774b26b16052cee5eed6b6ff3e8` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ddf18fc9-306d-49a2-b2a2-c7cafa9a5ae7`，环境 Production、分支 `main`、源提交 `05585ae`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)、[部署别名主题页](https://ddf18fc9.mathphysics-3d.pages.dev/#/topic/junior-object-buoyancy-condition)），复用 152 个既有文件，本次上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理固体压强键盘回归

仅新增 `e2e/junior-solid-pressure-keyboard.pw.ts` 两项键盘回归：检查 320 CSS px 窄屏下示意区可 Tab 聚焦并用左右键横移、控件 Tab 顺序和可见焦点；用方向键调整垂直压力与接触面积并验证压强及面积加倍读数；检查播放/暂停、速度、进度和重置。未改应用实现、公式/物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 259/259 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名和别名均 HTTP 200。测试提交 `963299ac33246827c6f985bf0ad17151b75247e6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e325c3e5-4059-4ce4-9239-1083340e3bb3`，环境 Production、分支 `main`、源提交 `963299a`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)、[部署别名主题页](https://e325c3e5.mathphysics-3d.pages.dev/#/topic/junior-solid-pressure)），复用 152 个既有文件，本次上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理动滑轮键盘回归

仅新增 `e2e/junior-movable-pulley-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 窄屏下示意区可由 Tab 到达并用左右方向键横移、之后各控件的 Tab 顺序与可见焦点；用方向键调整负载重力和上升高度并核对拉力、拉绳距离、功和效率读数；还验证讲解播放/暂停、速度选择、进度 End 与重置。未改应用实现、公式、物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 257/257 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名和别名均 HTTP 200。测试提交 `92f288913cd76628cf0e6950564f7a877670aad2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `9f14172f-59a5-403f-8cb9-5a6ae5379b64`，环境 Production、分支 `main`、源提交 `92f2889`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)、[部署别名主题页](https://9f14172f.mathphysics-3d.pages.dev/#/topic/junior-movable-pulley)），复用 152 个既有文件，本次上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、读屏或人工学科审核。

## 上一批：初中物理机械效率键盘回归

仅新增 `e2e/junior-mechanical-efficiency-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 窄屏示意图作为可访问图片且不额外进入 Tab 顺序、播放/重置/速度/进度及四个参数滑块的实际 Tab 顺序和可见焦点；用方向键调整负载重力、竖直高度、斜面长度和等效阻力，并核对推力、输入功、有用功、损耗功和效率读数（含理想 100% 边界）；还验证进度 End、Enter/Space 播放/暂停与默认状态重置。未改应用实现、公式、物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 255/255 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名和别名均 HTTP 200。测试提交 `94ae032a12c860dec3951a3b53809be2352e3a2d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `72bfd909-b450-41fd-975b-162babf6732b`，环境 Production、分支 `main`、源提交 `94ae032`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)、[部署别名主题页](https://72bfd909.mathphysics-3d.pages.dev/#/topic/junior-mechanical-efficiency)），复用 152 个既有文件，本次新上传 0 个文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、读屏或人工学科审核。

## 上一批：初中物理牛顿第二定律键盘焦点回归

仅新增 `e2e/junior-newtons-second-law-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 窄屏示意区可由键盘横移、实际 Tab 顺序与可见焦点、质量及左右外力滑块的方向键调节和读数联动，以及讲解进度 End、Enter/Space 播放/暂停和重置。未改应用实现、公式、物理模型、课程内容/分类或审核字段；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 253/253 通过；本地专项、正式域名和部署别名线上专项各 2/2，正式域名和别名均 HTTP 200。测试提交 `3b402f17dabcf89cb8e2b1857fef062566f22781` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `76c859a4-800d-4471-a8aa-2435278c8795`，源提交 `3b402f1`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)、[部署别名主题页](https://76c859a4.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)），复用 152 个既有文件。既有 Zod 注释提示和超过 500 kB 的分块警告保留；自动化不等同真机、读屏或人工学科审核。

## 上一批：初中物理牛顿第一定律键盘焦点回归

仅新增 `e2e/junior-newtons-first-law-keyboard.pw.ts` 两项键盘测试：验证 320 CSS px 可聚焦示意图的左右键横移，图形、播放、重置、讲解速度/进度及左右水平力、初速度控件的 Tab 顺序，键盘调参及合力与运动状态读数联动，Enter/Space 播放、暂停和重置。未改公式、动画/物理模型、课程内容/分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 251/251 通过；专项本地、正式域名和部署别名各 2/2，两处 HTTP 200。测试提交 `b18e28340090dcd40cfede1954cfea57518a4ff4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7613a3e3-d941-471a-9c69-1cf4fed39a7e`，源提交 `b18e283`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)、[部署别名](https://7613a3e3.mathphysics-3d.pages.dev/#/topic/junior-newtons-first-law)），复用 152 个既有文件。保留 Zod 注释提示及大分块警告；自动化不等同真机、读屏或人工学科审核。

## 上一批：初中物理机械功率主题键盘操作与焦点回归

仅新增 `e2e/junior-mechanical-power-keyboard.pw.ts` 两项键盘回归：验证播放、重置、讲解速度、讲解进度及力、位移、时间间隔滑块的 Tab 顺序与键盘调节，功与区间平均功率读数联动，以及 Enter/Space 播放、暂停、重置和 320 CSS px 窄屏布局；静态 SVG 不增加 Tab 停靠点。未改 `W=Fs`、`P_avg=Fs/Δt`、模型、课程内容或审核状态，主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径生产构建及完整生产预览 Chromium E2E 249/249 通过；专项本地、正式域名和部署别名各 2/2，两处线上 HTTP 200。测试提交 `06e4fb953491ca85fe01dc196b7af9e5b7d3431d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `f41bd4df-1f4c-4991-a1a2-ed423c0cbe97`，源提交 `06e4fb9`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)、[部署别名](https://f41bd4df.mathphysics-3d.pages.dev/#/topic/junior-mechanical-power)），复用 152 个既有静态文件。保留既有 Zod 注释提示与超过 500 kB 的分块警告；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理机械功主题键盘操作与焦点回归

仅新增 `e2e/junior-mechanical-work-keyboard.pw.ts` 两项键盘回归：验证播放、重置、速度、进度及力/位移滑块的实际 Tab 顺序和焦点可见性，键盘调整后累计功读数联动，Enter/Space 播放/暂停/重置，以及 320 CSS px 窄屏无页面横向溢出；静态 SVG 不增加 Tab 停靠点。未改 `W=Fs`、动画/物理模型、课程内容/分类或审核状态；结构化记录仍为 86 条、初中物理 44 条，主题保持 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 247/247 通过；机械功专项本地、正式域名和部署别名各 2/2，两处线上 HTTP 200。测试提交 `da2e54d6c324eaaa5fa09374e4544095e1a9b293` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b3a2f566-1bd1-45ba-a013-210b4a39f194`，源提交 `da2e54d`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)、[部署别名](https://b3a2f566.mathphysics-3d.pages.dev/#/topic/junior-mechanical-work)），复用 152 个既有静态文件。保留既有 Zod 注释提示和超过 500 kB 的分块警告；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理杠杆平衡主题键盘焦点回归

仅新增 `e2e/junior-lever-balance-keyboard.pw.ts` 两项键盘回归：验证 320 CSS px 窄屏下杠杆图可聚焦、焦点可见并可用左右键横向查看；核对播放、重置、速度、进度及四个力/力臂滑块的实际 Tab 顺序、键盘操作和力矩读数联动；另测播放/暂停/重置的 Enter/Space 操作及默认参数恢复。未改力矩公式、动画/物理模型、课程内容/分类或审核状态；结构化记录仍为 86 条、初中物理 44 条，主题保持 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 245/245 通过；杠杆专项本地、正式域名和部署别名各 2/2，两处线上 HTTP 200。测试提交 `eac429e9add98da9bf9f7820caece16787b221b4` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `fcf53771-3db4-45c4-9fc8-f66c768caf46`，源提交 `eac429e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-lever-balance)、[部署别名](https://fcf53771.mathphysics-3d.pages.dev/#/topic/junior-lever-balance)），复用 152 个既有静态文件。保留既有 Zod 注释提示和超过 500 kB 的分块警告；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理液体压强主题键盘焦点回归

仅新增 `e2e/junior-liquid-pressure-keyboard.pw.ts` 三项键盘回归：验证共享播放/重置/速度/进度、液体密度和目标深度的 Tab 顺序、焦点、键盘调节和压强读数同步，以及播放/暂停/重置 Enter/Space、320 CSS px 窄屏图形与页面布局。未修改液体压强公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 243/243 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `6d57abf609b63ddd5e35e36092f838353ff7d50c` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6f52c6fb-4d2a-4496-aad5-39b9d54914dd`，源提交 `6d57abf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)、[部署别名](https://6f52c6fb.mathphysics-3d.pages.dev/#/topic/junior-liquid-pressure)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理阿基米德原理主题键盘焦点回归

仅新增 `e2e/junior-archimedes-buoyancy-keyboard.pw.ts` 三项键盘回归：覆盖共享播放/重置/速度/进度、液体密度和完全浸没体积的 Tab 顺序及键盘调节、浮力读数和 SVG 名称联动，播放/暂停/重置 Enter/Space，以及 320 CSS px 无页面横向溢出且 SVG 不增加 Tab 停靠点。未修改浮力公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 240/240 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `5fbaabf495a93aae8d402c6518b9f85fae4bb3ff` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `677143fc-021a-402d-857b-4f116fdca67e`，源提交 `5fbaabf`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)、[部署别名](https://677143fc.mathphysics-3d.pages.dev/#/topic/junior-archimedes-buoyancy)），沿用 152 个既有文件。既有 Zod 注释与大分块警告保留；自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理串并联电路主题键盘焦点回归

仅新增 `e2e/junior-series-parallel-circuit-keyboard.pw.ts` 三项键盘回归：覆盖播放、重置、速度、进度、串并联切换、电压和两个电阻的 Tab 顺序、按键操作与读数同步；Enter/Space 播放暂停与重置；320 CSS px 无页面横向溢出、SVG 不增加 Tab 停靠点。未改公式、动画/物理模型、课程内容/分类或审核状态；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 237/237 通过；专项本地、正式域名和部署别名各 3/3，两处 HTTP 200。测试提交 `2fb0423f7f3c70529aa84182db2fd4f23b84c813` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `058e7b80-ba19-42eb-b0cc-0848b067cfef`，源提交 `2fb0423`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)、[部署别名](https://058e7b80.mathphysics-3d.pages.dev/#/topic/junior-series-parallel-circuit)），沿用 152 个既有文件。既有 Zod 注释及大分块警告保留；自动化不等同真实设备、辅助技术/读屏或人工学科审核。

## 上一批：初中物理欧姆定律主题键盘焦点回归

仅新增 `e2e/junior-ohms-law-keyboard.pw.ts` 三项键盘回归：验证播放/重置/速度/进度、电压与电阻控件的 Tab 顺序、键盘调整、电流读数及 SVG 可访问名称联动；覆盖播放/暂停/重置 Enter/Space 和 320 CSS px 下无页面横向溢出、SVG 不增加 Tab 停靠点。未修改欧姆定律 `I=U/R`、动画/物理模型、课程内容/分类或审核字段；主题保持初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 234/234 通过；专项本地、正式域名及部署别名各 3/3，两处 HTTP 200。提交 `c6b53a61d4adf624680484dfaeeab4c576c4a470` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `6da5fef8-eef1-4c9a-80f4-2f42e078ef22`，源提交 `c6b53a6`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-ohms-law)、[部署别名](https://6da5fef8.mathphysics-3d.pages.dev/#/topic/junior-ohms-law)），沿用 152 个既有文件。部署时存在未跟踪的下一批测试和临时线上配置，构建在该测试创建之前完成，应用产物未改。自动化不等同真机、辅助技术/读屏或人工学科审核。

## 上一批：初中物理平面镜反射主题键盘焦点回归

仅新增 `e2e/junior-plane-mirror-reflection-keyboard.pw.ts` 三项 Playwright 回归：验证播放/重置/速度/进度及入射角控件的 Tab 顺序、焦点轮廓和键盘操作，方向键调节入射角及反射角同步、进度 End、播放/暂停/重置 Enter/Space；320 CSS px 下检查页面无横向溢出且可缩放 SVG 不增加 Tab 停靠点。未改反射公式、动画/物理模型、课程内容/分类或审核状态；主题仍为初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 231/231 通过；专项本地、正式域名和部署别名各 3/3。测试提交 `bad3ce44dc6240a15a621782d2d120391158662d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `bedef53f-80c3-40c9-bf3e-2e291cbd653a`，源提交 `bad3ce4`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)、[部署别名](https://bedef53f.mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-reflection)），两处 HTTP 200。该批仅新增测试，部署沿用已上传的 152 个文件；保留既有 Zod 注释提示及超过 500 kB 的分块警告。自动化不等同真实设备、辅助技术/屏幕阅读器或人工学科审核。

## 上一批：初中物理密度主题键盘焦点回归

仅新增 `e2e/junior-density-keyboard.pw.ts` 三项 Playwright 键盘回归：检查共享播放、重置、速度、进度与质量/体积滑块的 Tab 顺序和键盘操作，方向键调节参数、进度 End、播放/暂停/重置 Enter/Space，以及 320 CSS px 窄屏无页面横向溢出且末端控件可键盘到达。密度 SVG 随容器缩放，不额外为静态图形增加 Tab 停靠点。未改 `ρ=m/V` 或排水法测体积关系、动画/物理模型、课程内容/分类或审核状态；未新增记录或公式审核结论，主题仍为初中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 228/228 通过；密度专项本地、正式域名和部署别名各 3/3。提交 `930c85c6efc7230744dae9c061a369a4141e1ab2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e8309503-3881-4e31-b322-b9972a3325cf`，源提交 `930c85c`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-density)、[部署别名](https://e8309503.mathphysics-3d.pages.dev/#/topic/junior-density)），两处 HTTP 200。此批仅改测试与文档，部署沿用已上传的 152 个文件、没有新文件；既有 Zod 注释提示及超过 500 kB 的分块警告保留。自动化不等同真实设备、辅助技术/屏幕阅读器或人工学科审核。

## 上一批：高中物理平抛主题键盘焦点回归

仅新增 `e2e/senior-horizontal-projectile-keyboard.pw.ts` 三项 Playwright 键盘回归：检查图形区和共享控件 Tab 顺序/焦点可见性，水平初速度与初始高度滑块方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 窄屏图形区左右键横移。未改平抛动画、公式或物理模型、课程内容/分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 225/225 通过；平抛专项本地、正式域名和部署别名各 3/3。提交 `8cc8c19af7a86010113f93d1d267df3da550a4d6` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4e43623f-6b07-4943-9f1b-84664565a325`，源提交 `8cc8c19`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)、[部署别名主题页](https://4e43623f.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)）。两处线上均 HTTP 200，专项各 3/3 通过。保留既有 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上一批：高中物理匀强电场带电粒子主题键盘焦点回归

仅新增 `e2e/senior-uniform-electric-field-keyboard.pw.ts` 三项 Playwright 键盘回归：检查图形区与共享控件的 Tab 顺序/焦点可见性，质量、带符号电荷、电场强度和水平初速度滑块的方向键操作、进度 End、播放/重置 Enter/Space，以及窄屏图形区左右键横移。未改动画实现、公式与物理模型、课程内容/分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 222/222 通过；电场专项本地、正式域名和部署别名各 3/3。提交 `8107c5f175114b9a16c2ba8ca6df7da24bf7008d` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `4ae91372-e63d-443a-8bae-a8540d283a7c`，源提交 `8107c5f`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)、[部署别名主题页](https://4ae91372.mathphysics-3d.pages.dev/#/topic/senior-uniform-electric-field-particle-motion)）。两处线上均 HTTP 200，专项各 3/3 通过。构建保留既有 Zod 注释提示及超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 较早批次：高中物理——完全非弹性碰撞的动能损失关系

仅扩展既有高中物理草稿、不新增主题：由动量守恒得到共同速度，再比较初末系统总平动动能，推出 `ΔK=Kᵢ−K_f=½μ(u₁−u₂)²`，其中 `μ=m₁m₂/(m₁+m₂)>0`。因此正质量下 `ΔK≥0`；同速 `u₁=u₂` 时损失为零。默认 `m₁=2 kg、m₂=3 kg、u₁=+6 m/s、u₂=+1 m/s`，`Kᵢ=37.5 J、K_f=22.5 J、ΔK=15 J`。同速分支明确是无相对运动的代数边界，不暗示真实碰撞；不模拟形变或热声能量分配。OpenStax §8.5 支持粘连与能量比较的物理背景；约化质量恒等式在课程推导中从共同速度与动能定义导出，而不冒称该节原文给出此式。主题仍为高中物理 `draft`、`lastReviewed=null`，课程模块、教材版本与人工审核待核。

严格 TypeScript 检查通过；Vitest 151 个文件/953 项、根路径 Production 构建和完整生产预览 Chromium E2E 200/200 通过。动能关系卡与侧栏公式在 320、390、1280 CSS px 通过实际边界检查；自动化不等同真机、读屏、课程映射或学科审核。代码提交 `17b6fd52221d7ddba3cd9afffab91c1c7cec4616` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `ffbdd2be-914d-46a6-b73c-85bceb1c66d9`，源提交一致（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)、[部署别名主题页](https://ffbdd2be.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)）。正式域名和部署别名上的碰撞专项均 3/3 通过，覆盖默认 15 J、窄屏公式/动能卡边界以及同速零损失与分离小车；自动化不代表真机、读屏或学科审核。

## 更早批次：一维冲量主题键盘操作与焦点可见性回归

仅为既有高中物理 `senior-impulse-momentum-1d` 增加 Playwright 键盘回归：覆盖动画区之后共享播放、重置、速度、进度及四个参数滑块的 Tab 顺序，方向键调整参数/进度，Enter/Space 激活播放与重置，以及窄屏示意图区左右键横移。未改物理模型、冲量公式、动画实现、课程分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript 与根路径 Production 构建通过；Vitest 151 个文件/954 项、完整生产预览 Chromium E2E 207/207 通过。键盘回归代码提交 `16f0d10fee9fba90e880b49022b5a671b4d8fd1e` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `e68e98bb-a4f1-408d-bd90-4685f0b0bec8`，源提交 `16f0d10`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)、[部署别名主题页](https://e68e98bb.mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)）。正式域名与部署别名线上专项各 3/3 通过；两处 HTTP 200、主题正常加载且无浏览器运行时错误。自动化不等同真实设备、辅助技术/屏幕阅读器或学科审核。

## 上一批：一维理想弹性碰撞主题键盘操作与焦点可见性回归

仅为既有高中物理 `senior-elastic-collision-1d` 增加三项 Playwright 键盘回归：检查图形区之后播放、重置、速度、进度和四个参数滑块的 Tab 顺序、焦点可见性与方向键调节，播放/重置按钮 Enter/Space，以及 390 CSS px 下示意图的键盘横移。未修改碰撞公式、物理模型、课程分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 210/210 通过。回归提交 `49899a2` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `0e400435-0e43-4592-90b4-b2c4afff346d`，源提交 `49899a2`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名主题页](https://0e400435.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。两处线上键盘专项各 3/3 通过、HTTP 200。自动化不等同真实设备键盘、辅助技术/屏幕阅读器或人工学科审核。

## 上一批：高中物理匀速圆周运动主题键盘焦点回归

仅为既有 `senior-uniform-circular-motion` 新增三项 Playwright 键盘回归：检查具名圆周运动图、共享播放/重置/速度/进度控件和质量、轨道半径、恒定速率滑块的 Tab 顺序与焦点可见性；验证参数方向键、进度 End、播放/重置 Enter/Space，以及 390 CSS px 下示意图左右键横移。未改动画实现、公式或物理模型、课程内容/分类或审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 219/219 通过；圆周运动专项本地、正式域名与部署别名各 3/3，线上两处 HTTP 200。键盘回归提交 `5806a57795e04e92c2f0230a34324a55b5fd0f24` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `7aec2c9e-3224-442e-887d-4a78db492fdc`，源提交 `5806a57`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)、[部署别名主题页](https://7aec2c9e.mathphysics-3d.pages.dev/#/topic/senior-uniform-circular-motion)）。构建保留既有 Zod 注释提示和超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上一批：高中物理牛顿第二定律主题键盘焦点回归

仅为既有高中物理 `senior-newton-second-law` 新增三项 Playwright 键盘回归：检查具名可聚焦运动图与播放、重置、速度、进度、质量、合力、终点时间控件的 Tab 顺序；验证质量、合力、终点时间和进度的键盘调节、播放/重置 Enter/Space，以及 390 CSS px 下示意图聚焦与左右键横移。未改动画实现、公式/模型、课程内容/分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建及完整生产预览 Chromium E2E 216/216 通过，Newton 键盘专项本地、正式域名与部署别名各 3/3。测试提交 `222cd7243669ab506a5493875656a2e07cd80651` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `5bc4b977-af6b-4d0a-a4e7-51a2abd50794`，源提交 `222cd72`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)、[部署别名主题页](https://5bc4b977.mathphysics-3d.pages.dev/#/topic/senior-newton-second-law)）。两个线上地址均 HTTP 200。构建保留既有 Zod 注释提示和超过 500 kB 的分块警告；自动化不等同真实设备、辅助技术/屏幕阅读器、课程映射或人工学科审核。

## 上一批：高中物理机械能守恒主题键盘焦点回归

仅为既有高中物理 `senior-mechanical-energy-conservation` 新增三项 Playwright 键盘回归：核验具名能量示意图与共享播放、重置、速度、进度、质量和初始高度控件的 Tab 顺序；质量/高度滑块方向键与进度 End；播放/重置 Enter/Space；390 CSS px 下示意图聚焦及左右键横移。未改机械能公式、物理模型、课程分类或审核状态；主题仍为 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和完整生产预览 Chromium E2E 213/213 通过；机械能键盘专项本地 3/3。测试提交 `c432080` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `125106af-a6e3-4ae7-be33-e5d28ed422ae`，源提交 `c432080`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)、[部署别名主题页](https://125106af.mathphysics-3d.pages.dev/#/topic/senior-mechanical-energy-conservation)）。正式域名与部署别名专项各 3/3、HTTP 200。自动化不等同真实设备键盘、辅助技术/屏幕阅读器、课程映射或人工学科审核；构建保留既有 Zod 注释及大分块警告。

## 更早批次：碰撞主题键盘操作与焦点可见性回归

仅为既有高中物理完全非弹性碰撞页的范围滑块补上 `:focus-visible` 焦点轮廓，并新增键盘回归：Tab 顺序逐项核对动画区之后的播放、重置、速度、进度和四个参数控件；滑块用方向键操作，按钮用 Enter/Space 激活，窄屏动画区用左右方向键横向查看。没有新增知识点或修改物理模型、课程内容、分类与审核状态；主题仍为高中物理 `draft`、`lastReviewed=null`。

严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建、完整生产预览 Chromium E2E 204/204 通过。代码提交 `bb30e5b04e96e5171d2cd85bc3cc63820b23c812` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `d708c842-6a84-4f87-8d46-aa70c99f6b65`，源提交 `bb30e5b`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)、[部署别名主题页](https://d708c842.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)）。两处线上专项各 1/1 通过：HTTP 200、八控件 Tab 顺序、2px 焦点轮廓、滑块方向键、Enter/Space、窄屏图横移且无页面错误。构建保留既有 Zod 注释及长方体 3D 大分块警告；自动化不等同真实设备键盘、辅助技术/读屏或学科审核。

## 上一批：完全非弹性碰撞读数的可访问性合同

既有碰撞主题的核心公式卡有具名 `group`，动量/动能读数以 `aria-live="polite"` 暴露参数变化；自动化覆盖读数更新和同速边界 SVG 的可访问说明。该批未修改物理模型、课程内容或审核状态，主题仍为高中物理 `draft`、`lastReviewed=null`。严格 TypeScript、Vitest 151 个文件/954 项、根路径 Production 构建和生产预览 Chromium E2E 201/201 通过；提交 `bc13be6c266e26e9f66e50625a1bddfd340299c4` 已推送公开 `main`，Cloudflare Pages Production 部署 `447eb4cd-6dd8-4aac-ac88-81d2d61f9f8e`。自动化不等同真实屏幕阅读器审核。

## 历史计划：初中物理折射主题键盘回归（已完成）

折射批次已按主题顺序完成并正式发布；测试范围和验证、部署记录见本页上方。其后的凸透镜、凹透镜、混联电路、焦耳热及比热容批次亦已完成；当前下一项为 `junior-thermal-equilibrium-mixing`（热平衡与混合）。

## 修复批次：一维理想弹性碰撞主公式窄屏裁切

上一版详情页在 320 CSS px 窄屏中，过长主公式超出公式框并被隐藏裁切；此前 E2E 只检查页面宽度，没有测公式内容边界。现将主公式卡改为两行核心关系 `Δp₁+Δp₂=0`、`ΔEₖ=0`，完整动量变化定义仍保留在条件、推导和动画读数中。新增 320、390、1280 px 下 KaTeX 实际内容边界与容器溢出断言；主题分类、记录数和草稿审核状态均未改变。

严格 TypeScript、Vitest 151 个文件/948 项、根路径 Production 构建、完整生产预览 Chromium E2E 199/199 通过。修复提交 `43cca49` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `b311e906-8bd9-4706-8406-a9c4288d2684`，源提交 `43cca49`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名主题页](https://b311e906.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。正式域名和部署别名上的弹性碰撞/冲量专项各 7/7 通过。自动化视口不是实机验收，也不代表读屏、课程映射或学科审核。

阶段一工程基础已完成；阶段二至七持续分批推进。当前有 89 条结构化知识记录：小学数学 28、初中数学 4、高中数学 5、初中物理 44、高中物理 8；工程演示 0 条。所有主题均保持草稿，课程映射与学科审核待核。详见[内容覆盖](docs/CONTENT-COVERAGE.md)和[公式审核](docs/FORMULA-REVIEW.md)。

## 上一批：高中物理——一维冲量与动量变化

新增高中物理草稿 `senior-impulse-momentum-1d`，限定单个恒质量物体的一维带符号运动：`J=F_avg Δt=Δp`、`p=mv`，并由 `v_f=v_i+J/m` 更新末速度。默认 `m=2 kg、v_i=−3 m/s、F_avg=+10 N、Δt=0.8 s`，得到 `J=+8 N·s、p_i=−6 kg·m/s、p_f=+2 kg·m/s、v_f=+1 m/s`。零时长时平均合力未定义，只记录 `J=0` 和动量不变；零合力不代表物体静止。主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射与学科审核待核。物理关系参考 [OpenStax §8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse)。

本地验证通过：严格 TypeScript 检查、Vitest 150 个文件/946 项、根路径 Production 构建和完整生产预览 Chromium E2E 198/198。代码提交 `e8ba78a` 已推送公开 `main`；Cloudflare Pages Production 部署 `d8101387-0591-4c3e-955f-ed93eabe58b8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)，[部署别名](https://d8101387.mathphysics-3d.pages.dev/#/topic/senior-impulse-momentum-1d)），两处线上专项各 3/3 通过；自动化不等同真机、触控、读屏、课程映射或学科审核。下一批建议先做本主题与既有一维碰撞主题的公式/课程人工复核，再决定是否扩展多体或时变力模型。

## 上一批：高中物理——一维理想弹性碰撞

新增主题 `senior-elastic-collision-1d`，以碰前/碰后状态对照演示一维理想弹性碰撞：总动量与总平动动能守恒，并由两式推出相对速度反向。默认 `2 kg、3 kg、+5/−1 m/s` 得 `−2.2/+3.8 m/s`，碰前后动量均为 `7 kg·m/s`、动能均为 `26.5 J`。本模型不模拟接触、碰撞时长或形变；主题仍为高中物理 `draft`、`lastReviewed=null`，课程映射和学科审核待核。关系参考 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 与 [§8.4](https://openstax.org/books/college-physics-2e/pages/8-4-elastic-collisions-in-one-dimension)。

本地验证通过：严格 TypeScript 检查、Vitest 148 个文件/938 项、根路径 Production 构建和完整生产预览 Chromium E2E 195/195。代码提交 `fc87979` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `de28cba7-e37a-4252-adcb-6a415232858a`，源提交 `fc87979`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)、[部署别名主题页](https://de28cba7.mathphysics-3d.pages.dev/#/topic/senior-elastic-collision-1d)）。正式域名与部署别名线上专项各 2/2 通过：首页 85 条结构化记录/7 条高中物理、草稿标记、碰后速度 `−2.2/+3.8 m/s`、前后总动量 `7 kg·m/s` 与总平动动能 `26.5 J`、相对速度 `+6→−6 m/s`，且无页面错误。构建仍有既有 Zod 注释和长方体 3D 大分块提示；自动化不等同真机、触控、读屏、课程映射或学科审核。

## 上一批：高中动量——零动量与反向碰撞边界（已部署）

仅扩展既有高中草稿 `senior-momentum-conservation-inelastic-collision` 的物体 2 碰前速度范围为 −10–2 m/s，以展示完全非弹性碰撞中总动量为零时共同体静止和总动量为负时共同速度反向；新增相向碰撞练习。模型仍为一维、碰后粘连、外力冲量可忽略，动画进度并非真实碰撞时间。物理边界参考 [OpenStax §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum) 和 [§8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)。

代码提交 `3dabbbd` 已推送公开 `main`；Cloudflare Pages Production 部署 `dcfa351b-175c-44be-87bc-278047129d20`，源提交 `3dabbbd`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)、[部署别名](https://dcfa351b.mathphysics-3d.pages.dev/#/topic/senior-momentum-conservation-inelastic-collision)）。严格 TypeScript、Vitest 147 文件/932 项、根路径构建和完整 Production 预览 Chromium E2E 192/192 通过；正式域名与部署别名各 2/2 动量专项通过，平抛专项各 3/3 回归通过。

## 更早批次：高中物理平抛——分量与位移图示小改进

仅更新既有高中主题 `senior-horizontal-projectile`：不新增“初中平抛”或其他知识记录；分类保持高中物理，审核状态保持 `draft`、`lastReviewed=null`。明确显示水平速度分量 `vₓ`，以统一比例尺和图例区分理想轨迹、位移分解辅助线及速度分量；辅助线从抛出点起算且不冒充运动轨迹，`v₀=0` 时不绘制向右速度箭头，并补充速度分量和零水平速度练习。课程材料参考[华东师范大学托管的普通高中物理标准材料](https://bksy.ecnu.edu.cn/_upload/article/files/51/eb/3c1adf774e569c6143b4e852b26a/f56bcf1e-17b8-45e8-9d07-420a9c7db99a.pdf)中高中必修2第 2.2.2 节；具体现行标准、教材版本与学科审核仍待核。

本批严格 TypeScript 检查、Vitest 147 个文件/929 项、根路径 Production 构建与完整生产预览 Chromium E2E 190/190 通过；含平抛专项 3/3、320 px 窄屏、零水平速度边界和三道练习提交。代码提交 `29b6e8f` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `8aac9102-0ef2-44fa-a86f-d97132de779c`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)、[部署别名](https://8aac9102.mathphysics-3d.pages.dev/#/topic/senior-horizontal-projectile)）。正式域名和别名线上平抛专项各 3/3 通过，浏览器核对高中分类、草稿提示与中途读数 `t=1.00 s、x=10.00 m、y=14.70 m、vₓ=10.00 m/s、vᵧ=−9.80 m/s`。构建保留既有 Zod 注释和大分块警告；自动化不等同真机触控、读屏、课程映射或学科审核。

## 上一批：竖直上抛——最高点返回抛出高度

新增独立草稿 `junior-vertical-upward-descent`。向上为正、近地重力恒定且忽略空气阻力，下降时间记为 `τ`：`a=−g`、`h=h_max−½gτ²`、`v=−gτ`，仅覆盖 `0≤τ≤v₀/g`；不模拟地面、碰撞或反弹。默认 `v₀=20 m/s、g=9.8 m/s²`，返回抛出高度时总时间约 `4.08 s`，速度 `−20 m/s`。动画进度不是实验计时，图形不按比例。[OpenStax §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension) 与 [§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects) 作为物理方法参考，课程/教材映射及学科审核待核。

代码 `0284949` 和精确断言修正 `5bfb0b0` 已推送公开 `main`。严格 TypeScript、Vitest 147 文件/927 项、根路径构建和修正后的 Production 预览 Chromium E2E 187/187 通过。Cloudflare Pages Production 部署 ID `ce553227-8884-4802-b9e7-135dd7becb9b`，部署标记源提交 `0284949`；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)和[部署别名](https://ce553227.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-descent)的浏览器检查均看到主题、草稿提示、公式与动画，并验证进度终点 `h=0 m、v=−20 m/s、t≈4.08 s`。正式站先前已打开的旧版单页应用标签需重新加载以获取新版本。构建仍有 Zod 注释提示与超过 500 kB 的 Three.js 分块警告；上述线上抽查及本地自动化不等同真机、触控、读屏或学科审核。

## 上一批：竖直上抛——上升至最高点

新增初中物理草稿 `junior-vertical-upward-throw`。取竖直向上为正，恒定近地重力且忽略空气阻力：`a=−g`、`v=v₀−gt`、`h=v₀t−½gt²`；本主题只覆盖 `0≤t≤v₀/g` 的上升阶段，最高点 `t_apex=v₀/g`、`h_max=v₀²/(2g)`。默认 `v₀=20 m/s、g=9.8 m/s²`，约 `2.04 s` 到达 `20.41 m`；最高点速度为零，但加速度仍向下。动画参数范围为 `v₀=4–30 m/s、g=9.0–10.6 m/s²`，是演示选择而非公式限制；进度不是实验计时，图形不按比例，不表示地面，也不模拟下降、碰撞或反弹。

来源：[OpenStax《College Physics 2e》§2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension)用于核对一维恒加速度关系，[§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects)用于核对最高点速度为零、加速度仍向下；[教育部《义务教育课程方案和课程标准（2022年版）》物理课程标准](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)仅作课程范围参照，不表示具体教材映射。记录保持 `draft`、`lastReviewed=null`，年级、教材/单元映射及教师/学科审核待核。

严格 TypeScript 检查、Vitest 145 个文件/917 项、根路径 Production 构建及生产预览 Chromium E2E 184/184 通过。实现提交 `21297a97e197444f74a59a21b3bc402e5c6ab404` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `57846b7b-fc6f-4270-b14c-f164073b3af8`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)，[部署别名](https://57846b7b.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw)）。正式域名和部署别名线上 Chromium 专项检查通过。构建保留既有 Zod 注释提示及超过 500 kB 的 Three.js 分块警告；自动化不等同真机、触控、读屏、教材映射或学科审核。

## 上一批：竖直自由落体——下落距离与速度

上一批新增初中物理草稿 `junior-free-fall`，模型 `h=½gt²`、`v=gt` 仅适用于从静止释放且忽略空气阻力、取竖直向下为正的条件；默认 `g=9.8 m/s²、t=2 s` 得 `h=19.6 m、v=19.6 m/s`。来源和课程/审核边界见[阶段五内容覆盖](docs/CONTENT-COVERAGE.md)与[路线图记录](docs/ROADMAP.md)。

该批严格 TypeScript、Vitest 143 个文件/909 项、Production 预览 Chromium E2E 181/181 通过；提交 `91a95bd` 已推送公开 `main`，Cloudflare Pages Production 部署 ID `53da82a3-f0f8-456f-afe1-1e70870bbcf3`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-free-fall)，[部署别名](https://53da82a3.mathphysics-3d.pages.dev/#/topic/junior-free-fall)）。自动化不等同真机、触控、读屏、教材映射或学科审核。

## 历史批次：小数除以整数

新增小学数学草稿 `primary-decimal-integer-division`。本模型把精确到百分位的被除数写成 `x=H/100`（`H=0–999` 个百分之一），除以正整数 `n=1–9`；默认 `6.48÷3=2.16`。若整数份数整除，显示精确到百分位的商；若有余数，则补零继续除，读取第三位后按百分位四舍五入，并用 `≈` 标注近似值，例如 `3.99÷8≈0.50`。近似显示为 `0.00` 时明确说明正商可能因舍入显示为零。负数、除数为小数及三位或更高被除数精度留待后续；年级、教材版本和学科审核待核，记录保持 `draft`、`lastReviewed=null`。

方法参考：[OpenStax Prealgebra 2e §5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)的小数点对齐与余数补零，以及[Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7)的位值模型和书面算法联系；仅作方法参考，不代表中国课程或教材映射，也不替代学科审核。

本批本地验收通过：严格 TypeScript 检查；Vitest 140 个文件、873 项；根路径 Production 构建；Chromium 生产预览 E2E 175/175。入口 JS 775.64 kB（gzip 231.16 kB），新动画懒加载块 5.92 kB（gzip 2.11 kB）。构建仍提示长方体 3D 分块为 891.51 kB；这不影响本批小数除法动画的独立按需加载。

提交 `0540bb09afc3c88d1d42a9bb47973b7c45d4b24d` 已推送至公开 `main`。Cloudflare Pages Production 部署 ID `bd91769b-6a73-460a-8d84-b003dae7f8fa`，源提交 `0540bb0`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division)，[部署别名主题页](https://bd91769b.mathphysics-3d.pages.dev/#/topic/primary-decimal-integer-division)）。正式域名和别名均通过线上 Chromium 验收：首页 81/28 统计、草稿和公式、精确及近似商、正商舍入为 `≈0.00` 与半入边界、三道练习、320/390/1265 px 无横向溢出、Hash 深链刷新恢复默认值及无页面错误。自动化不等同真机、触控、读屏、教材映射或学科审核。

## 上一批：按比例分配

新增小学数学草稿 `primary-ratio-allocation`，仅处理两部分正整数份数比与非负整数总量，并要求总量可以被总份数整除。按“总份数 `p+q`→每份 `u=T/(p+q)`→两部分 `A=pu、B=qu`→核对”分步展示；默认 `75` 按 `2:3` 分成 `30` 与 `45`。例如 `76÷5=15 余 1` 时明确提示不能按本模型整分，不四舍五入、不吞余数、不决定余数分给谁；总量为 0 时两部分均为 0，但 `0:0` 比值未定义。动画参数 `T=0–150、p,q=1–6` 仅为示例范围。具体年级、教材版本与单元映射待核，主题保持 `draft`、`lastReviewed=null`。

方法参考：[OpenStax Contemporary Mathematics §5.4](https://openstax.org/books/contemporary-mathematics/pages/5-4-ratios-and-proportions)、[OpenStax Prealgebra 2e §5.6](https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate)与[Illustrative Mathematics 6.RP.A.3](https://tasks.illustrativemathematics.org/content-standards/6/RP/A/3)；这些资料仅作比与比例推理的方法参考，不代表中国年级或教材映射，也不替代学科审核。

本批本地验证通过：严格 TypeScript 检查；Vitest 138 个文件、851 项；根路径 Production 构建；生产预览 Chromium E2E 173/173。入口 JS 为 767.11 kB（gzip 228.99 kB），按比例分配动画懒加载块为 5.53 kB（gzip 2.13 kB）。构建仍提示 Zod 依赖注释位置问题，并警告长方体 3D 分块 891.51 kB 超过 500 kB。自动化覆盖 320 px 窄屏和 Hash 深链刷新，但不等同真机触控、读屏、教材映射或学科审核。

提交 `f90caaa9267cc8e10e929300086e1cecb4c5c792` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `3e0e1a67-5071-44da-8f26-041726ef9d45`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-ratio-allocation)，[部署别名主题页](https://3e0e1a67.mathphysics-3d.pages.dev/#/topic/primary-ratio-allocation)）。正式域名与别名均通过线上 Chromium 专项验收：首页 80/27 计数、草稿、公式、默认 `75→30/45`、不能整分余数提示、2:1 参数更新、三道练习、320 px 无横向溢出及 Hash 深链刷新恢复默认值。自动化不等同真实设备、触控、读屏、教材映射或学科审核。

## 上一批：比例尺——地图距离与实际距离

新增小学数学草稿 `primary-map-scale`。比例尺 `1:n` 表示图上距离与对应实地距离用同一单位表示的比；模型用 `d实地(cm)=d图上(cm)×n`，再换算为米或千米。默认图上 3 cm、比例尺 1:50,000，得 150,000 cm=1,500 m=1.5 km；交互图上距离为 1–10 cm、步长 0.5 cm，分母为 10,000–100,000、步长 10,000。范围仅服务于示例。模型限地图上两点之间的实地平面直线距离，不代表道路路线长度，也不模拟地形、投影变形或测量误差。主题保持 `draft`、`lastReviewed=null`，年级、教材版本、单元映射与学科审核待核。方法与范围参考：[教育部《义务教育数学课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)、[USGS 地图比例尺说明](https://ngmdb.usgs.gov/ngmdb/ngmdb_help_comp.html)和[Open Up Resources Grade 7 Lesson 11](https://access.openupresources.org/curricula/our6-8math-tn/en/tn/grade-7/unit-1/section-b/lesson-11/student.html)；外部资料仅作概念/方法参考，不代表中国教材映射或学科审核。

本地验证通过：严格 TypeScript 检查；Vitest 136 个文件/828 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 生产预览 Chromium E2E 171/171。入口 JS 761.66 kB（gzip 227.26 kB），比例尺懒加载动画块 6.30 kB（gzip 2.39 kB）；构建保留 Zod 依赖注释位置提示及超过 500 kB 的长方体 3D 分块警告。Chromium 自动化覆盖目录入口、草稿标记、公式、阶段读数与参数联动、练习、320 px 窄屏和 Hash 深链刷新；不等同真实设备、触控、读屏、教材映射或学科审核。

已将代码提交 `e303116fb0035a35c5be96231ebe2c7df9fcbecd` 推送至公开 `main`，并部署 Cloudflare Pages Production，部署 ID `a4e6940e-0430-4f0d-abcb-ddbdf509fc0e`（[正式主题页](https://mathphysics-3d.pages.dev/#/topic/primary-map-scale)，[部署别名主题页](https://a4e6940e.mathphysics-3d.pages.dev/#/topic/primary-map-scale)）。正式域名和别名均通过 Chromium 线上验收：HTTP 200、草稿状态、公式无渲染错误、默认及参数联动读数、三道练习、320 px 无横向溢出、Hash 深链刷新并恢复默认参数。自动化不等同教材映射或学科审核。

## 上一批：比例的基本性质与解比例

小学数学草稿 `primary-proportion-solving` 以正整数 `a,b,c=1–99` 求解 `a:b=c:x`：比例 `a:b=c:d` 在后项非零时等价于 `ad=bc`，所以 `x=bc/a`。独立懒加载 SVG 分步展示交叉乘积和求解，结果优先保留约分后的精确整数/分数，循环小数以 `≈` 标示六位近似。年级、教材版本、单元映射与学科审核待核，主题保持 `draft`、`lastReviewed=null`。方法参考：[OpenStax Prealgebra 2e §6.5](https://openstax.org/books/prealgebra-2e/pages/6-5-solve-proportions)，仅作数学方法参考。

该批通过严格 TypeScript 检查、Vitest 134 个文件/809 项、根路径 Production 构建与 Chromium 生产预览 E2E 169/169；入口 JS 757.20 kB（gzip 225.96 kB），比例动画块 4.45 kB（gzip 1.99 kB）。源提交 `31415ce` 已推送公开 `main`，Cloudflare Pages Production 部署 ID `2c115ba2-ccd9-461a-890e-42f53998d74f`（[正式站](https://mathphysics-3d.pages.dev)，[部署别名](https://2c115ba2.mathphysics-3d.pages.dev)）。两处线上均通过首页 78/25 统计、草稿、公式、参数、练习、320 px 与 Hash 深链验收；自动化不等同教材映射或学科审核。

## 较早批次：小数乘小数——用 10×10 面积格理解乘法

新增小学数学草稿 `primary-decimal-times-decimal`。模型把两个十分位因数写为 `x=a/10、y=b/10`，用 10×10 单位正方形中的交叠面积表示乘积：`P=xy=ab/100`。默认 `0.4×0.6` 覆盖 `4×6=24` 个百分之一小格，得到 `24/100=0.24`；包含零因数和 `1.0×1.0=1.00` 边界。滑块只展示 0.0–1.0 的十分位因数，不代表一般小数乘法的公式范围。具体年级、教材版本与单元顺序待核，主题保持 `draft`、`lastReviewed=null`。来源：[OpenStax Prealgebra 2e §5.1](https://openstax.org/books/prealgebra-2e/pages/5-1-decimals)、[§5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations)、[Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7) 和 [5.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4)，仅作位值、运算和面积图示方法参考，不代表中国课程映射或学科审核。

本地验证通过：严格 TypeScript 检查；Vitest 132 个文件/791 项；`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 生产预览 Chromium E2E 167/167。入口 JS 753.12 kB（gzip 224.80 kB），面积格动画懒加载块 5.13 kB（gzip 2.01 kB）；构建仍有 Zod 依赖注释位置提示及超过 500 kB 的长方体 3D 分块警告。源代码提交 `a26575bbc019b8f5c489cc93551698774bb768c9` 已推送公开 `main`，Cloudflare Pages Production 部署 ID `17a08f95-1c7e-4a1b-a0f7-b3e25059cac6`，正式域名为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，[部署别名](https://17a08f95.mathphysics-3d.pages.dev)。线上 Chromium E2E 在正式域名与部署别名各 2/2 通过，覆盖首页统计、草稿标记、面积格与参数联动、练习、320 px 窄屏及 Hash 深链刷新；自动化不等同教材映射或学科审核。

## 上一批：重力与质量——地球和月球上的重量对比

新增初中物理草稿 `junior-gravity-weight`，阶段五达到 41 项、全项目共 76 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 41、高中物理 6；工程演示 0）。主题区分不随地点改变的质量与当地引力造成的重力：天体表面附近以 `F_g=mg` 计算重力大小，地球和月球表面分别采用代表值 `g_E=9.80 m/s²`、`g_M=1.62 m/s²`。默认同一物体质量为 5 kg，重力分别为 49.0 N 与 8.10 N。专属模型和懒加载 SVG 不模拟秤的表观读数、其他作用力或运动；配有三道练习。主题保持 `draft`、`lastReviewed=null`，年级、教材映射和学科审核待核。来源：[OpenStax《University Physics Volume 1》§5.4](https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight)与[NASA/NSSDC Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)，仅用于物理关系和表面重力代表值核对。

本地验证通过：严格 TypeScript 检查、Vitest 130 个文件/783 项、`VITE_BASE_PATH=/ npm run build` 根路径 Production 构建、`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 Chromium E2E 165/165。入口 JS 747.25 kB（gzip 223.40 kB），重力对比懒加载块 6.48 kB（gzip 2.29 kB）；构建仍有 Zod 依赖注释位置提示及超过 500 kB 的长方体 3D 分块警告。桌面 Chromium 自动化不替代真实设备、触控、读屏、课程映射或学科审核。

已推送公开 `main` 提交 `a334de1db8b6b5e1cfcaaed20139700f743c166b`，并部署 Cloudflare Pages Production（部署 ID `b314923f-e207-4703-b3c6-b3333bbc5a14`；[部署别名主题页](https://b314923f.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)）。正式域名与部署别名各 3/3 项线上 Chromium 验收通过：首页 76/41 统计和草稿标记、默认及修改后读数/比例、四步动画、三道练习、320 px 无横向溢出、Hash 深链刷新及默认值恢复。自动化验收不替代真实设备、触控、读屏、课程映射或学科审核。

## 上一批：牛顿第二定律——合力、质量与加速度

新增初中物理草稿 `junior-newtons-second-law`，阶段五达到 40 项、全项目共 75 条结构化记录（小学数学 23、初中数学 4、高中数学 2、初中物理 40、高中物理 6；工程演示 0）。主题限定惯性参考系中的一维水平恒质量模型，向右为正，`F_net=F_R−F_L`、`a=F_net/m`；默认 `m=2 kg、F_R=20 N、F_L=10 N`，得到 `F_net=+10 N、a=+5 m/s²`。合力为零时加速度为零，但不表示物体一定静止。专属模型与懒加载 SVG 不计算速度、位移或时间过程；配有三道练习。主题保持 `draft`、`lastReviewed=null`，年级、教材映射和学科审核待核。概念来源：[OpenStax《University Physics Volume 1》§5.3](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law)与[OpenStax《College Physics 2e》§4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system)，仅用于物理关系核对。

本地验证通过：严格 TypeScript 检查；Vitest 127 个文件、774 项；根路径 Production 构建；根路径生产预览 Chromium E2E 162/162。入口 JS 742.65 kB（gzip 222.13 kB），牛顿第二定律懒加载块 6.25 kB（gzip 2.34 kB）；构建仍提示 Zod 依赖注释位置及超过 500 kB 的长方体 3D 分块警告。桌面 Chromium 自动化不替代真实设备、触控、读屏、课程映射或学科审核。已推送公开 `main` 提交 `7949e6e`（源提交 `7949e6e29dcef91f6121726241612e5fa57e88ff`），并部署 Cloudflare Pages Production（ID `84d0a38d-3816-4963-af26-fc1a939f99a7`；[部署别名主题页](https://84d0a38d.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)）。正式域名与部署别名均通过线上 Chromium 验收：首页 75/40 统计、草稿标记、默认与修改后读数、零合力边界、三道练习、320 px 窄屏、Hash 深链刷新/默认值恢复及无页面错误。

## 上一批：牛顿第一定律——合外力为零与惯性

上一批新增初中物理草稿 `junior-newtons-first-law`，阶段五达到 39 项、全项目共 74 条结构化记录。主题在惯性参考系中说明合外力为零时速度矢量保持不变，静止只是零速度特例，惯性不是一种力。模型只讨论同一物体受到的两个水平力，向右为正，`F_net=F_R−F_L`；默认左右各 20 N、初速度向右 2 m/s。非零合力时只提示零合力条件不成立，不推算加速度或之后速度；含三道练习，仍为 `draft`、`lastReviewed=null`。概念来源：[OpenStax《University Physics Volume 1》§5.2](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/)与 [Yale Open Courses Lecture 3](https://oyc.yale.edu/physics/phys-200/lecture-3)。

该批本地验证为严格 TypeScript 检查、Vitest 124 个文件/762 项、根路径构建和 159/159 生产预览 Chromium E2E；提交 `7157a68` 曾部署 Cloudflare Pages Production（ID `6f2f1d01-3ce4-4988-85fd-51ccafa79fde`）。当时正式域名与部署别名各 3/3 项线上 Chromium 验收通过，覆盖 74/39 首页统计、草稿、默认力值与 50 N 非零合力边界、练习、320 px 窄屏和 Hash 深链刷新恢复。

## 上一批：牛顿第三定律——相互作用中的一对力
上一批新增 `junior-newtons-third-law` 草稿，阶段五达到 38 项、项目共有 73 条结构化记录。A 对 B 的力和 B 对 A 的力等大反向、作用于不同物体；单体受力图不将其相消，合并系统时这对力是内力。主题含独立懒加载 SVG、带符号力模型及三道练习，演示范围 0–50 N，不模拟运动、碰撞或时间过程；来源见[OpenStax §5.5](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law)、[NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/)与 [University of Tennessee](https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html)。

该批本地验证为严格 TypeScript 检查、Vitest 121 个文件/746 项、根路径构建和 156/156 生产预览 Chromium E2E。提交 `27ceed6` 已推送公开 `main` 并部署 Cloudflare Pages Production（ID `127a2305-f4d3-45ac-b03d-ce415bb34e15`）。正式域名与部署别名各 3/3 线上 Chromium 检查通过，覆盖首页 73/38 统计、草稿、端点读数、练习、320 px 布局和深链刷新。

## 上一批：水平面上静止物体的静摩擦力

上一批新增初中物理草稿 `junior-static-friction`，当时阶段五为 37 项、全项目 72 条结构化记录。主题限于相对静止的水平面上、受一个水平外力且仍保持静止的物体；仅在竖直方向无加速度且只有重力与支持力时使用 `N=mg`。实际静摩擦力按平衡需要变化，`0≤fₛ≤fₛ,max=μₛN`，其中 `μₛN` 是接触面相关的经验上限。默认 `m=2 kg、μₛ=0.50、F∥=4 N` 得 `N=19.6 N、fₛ,max=9.8 N、实际 fₛ=4 N`；临界值 9.8 N 可达，超过上限不虚构实际摩擦值，也不模拟起滑后的过程。主题仍为草稿。来源：[OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction)与[College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)。

该批严格 TypeScript 检查通过；Vitest 118 个文件/736 项；根路径 Production 构建与 Chromium 生产预览 153/153 通过。提交 `53b85b5` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `cf60252f-8559-4180-96b0-571b83e8d781`（[部署别名](https://cf60252f.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)）。正式域名与别名线上 Chromium 专项检查各 3/3 通过，覆盖 72/37 首页计数、草稿、方向/临界/超限、三道练习、320 px 窄屏和 Hash 深链刷新。

## 上一批：水平面上滑动物体的动摩擦力

上一批新增初中物理草稿 `junior-kinetic-friction`，当时阶段五达到 36 项、全项目 71 条结构化记录。主题仅研究物体已相对静止水平面滑动的阶段；只有竖直方向无加速度且只有重力与支持力时才用 `N=mg`。动摩擦大小按接触面相关经验近似 `fₖ≈μₖN`，方向与相对滑动相反；默认 `m=2 kg、g=9.8 m/s²、μₖ=0.30` 得 `N=19.6 N、fₖ≈5.88 N`。不模拟静摩擦、起滑条件、完整减速、斜面、润滑或速度依赖；`μₖ` 不要求小于 1。主题有独立懒加载 SVG、边界检查模型、方向切换和三道练习，保持 `draft`、`lastReviewed=null`。来源：[OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction)与 [OpenStax College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction)。

动摩擦批次此前记录的本地验收为严格 TypeScript 检查、Vitest 116 个文件/718 项、根路径生产构建和 Chromium 生产预览 150/150；入口 JS 719.26 kB（gzip 216.46 kB），动摩擦懒加载块 7.04 kB（gzip 2.59 kB）。提交 `b02dde64262b370210b49ad47dfc7f787e688f71` 已推送公开 `main`。Cloudflare Pages Production 部署 ID `73ecb44b-f866-41c0-9b38-993d7cc27051`，源提交 `b02dde6`（[部署别名](https://73ecb44b.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)）。正式域名与别名上的线上 Chromium 检查均通过：首页 71/36 计数、草稿、默认读数、摩擦方向反转、三道练习、320 px 无横向溢出、Hash 深链刷新恢复默认参数；未见页面异常。

## 上一批：理想定滑轮改变施力方向

上一批新增初中物理草稿 `junior-fixed-pulley`，阶段五达到 34 项，结构化知识记录达到 69 条（小学数学 23、初中数学 4、高中数学 2、初中物理 34、高中物理 6；工程演示 0）。理想定滑轮只改变施力方向，不改变力的大小：`F=T=G=mg`、绳端位移 `s_rope=h`、理想机械优势为 1，且 `W_in=Fh=mgh=W_useful`。默认 `m=5 kg、g=9.8 m/s²、h=0.50 m`，得到 `F=49 N`、绳端移动 `0.50 m`、功 `24.5 J`。模型假设固定轴、轻且不可伸长的绳、无质量无摩擦滑轮，以及匀速/准静态提升；不模拟实际摩擦、转动惯量、起停或加速度。主题有独立懒加载 SVG、边界检查计算模型和三道练习，仍为 `draft`、`lastReviewed=null`，年级教材映射与学科审核待核。来源：[OpenStax Physics §9.3](https://openstax.org/books/physics/pages/9-3-simple-machines)、[Oregon State §5.4](https://lipa.physics.oregonstate.edu/sec_ideal-pulleys.html) 和 [UCSB Pulleys](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html)。

上一批本地验收通过：`npm run typecheck`；Vitest 110 个文件、694 项；`VITE_BASE_PATH=/ npm run build`；`PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e` 根路径生产预览 144/144。入口 JS 705.70 kB（gzip 212.66 kB），定滑轮懒加载块 7.94 kB（gzip 3.09 kB）。提交 `a5ad479100999746ac26f1fe5f8d0d271308dc08` 已推送公开 `main`；Cloudflare Pages Production 部署 ID `49fd35c2-38f9-4d3f-8935-322ce37a2462`，源提交 `a5ad479`（[部署别名](https://49fd35c2.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)）。正式域名和部署别名上的线上 Chromium 专项验收各 3/3 通过，覆盖首页 69/34 计数、草稿标记、默认与调整后读数、三道练习、Hash 深链、320 px 窄屏及刷新恢复。构建仍提示 Zod 依赖注释位置以及超过 500 kB 的 Three.js 分块；自动化不等同真机、触控、读屏或学科审核。

## 上一批：大气压与托里拆利水银气压计

理想气压计采用 `p_atm=p_top+ρgh≈ρgh`，其中 `h` 是槽内自由液面与管内液面的垂直高度差；管顶压强近似为零时，测得的是大气绝对压强，而不是把 `ρgh` 当作大气压表压。标准大气压 `101325 Pa`、代表水银密度 `13600 kg/m³`、`g=9.81 m/s²` 对应约 `759.47 mm` 水银柱和 `10.33 m` 等效水柱。专属懒加载 SVG 联动压强和液体选择，并明确理想化边界；不模拟天气、海拔、汞蒸气压、毛细效应或读数误差。来源：[OpenStax College Physics 2e §11.6](https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement)、[University Physics Volume 1 §14.2](https://openstax.org/books/university-physics-volume-1/pages/14-2-measuring-pressure)与[Chemistry 2e §9.1](https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure)。记录保持草稿，年级教材映射和学科审核待核。

本地验收与发布均通过：严格 TypeScript 检查；Vitest 107 个文件、687 项；根路径 Production 构建；Chromium 根路径生产预览 E2E 141/141。提交 `076473ec02cad4e6badcffae933a9328cddaceed` 已推送公开 `main`，并部署 Cloudflare Pages Production（ID `b00d8178-70c4-4e47-bd61-3b3f50256bf3`，[部署别名](https://b00d8178.mathphysics-3d.pages.dev)）。正式域名和部署别名均通过专项 Chromium 核验，覆盖 Hash 深链、草稿提示、默认与调整后读数、水银/水柱选择、320 px 窄屏和刷新恢复。构建保留 Zod 注释位置提示及超过 500 kB 的分块警告；自动化不等同真实设备、触控、读屏、教材映射或学科审核。

较早批次线膨胀主题验收：严格 TypeScript 检查通过；Vitest 96 个文件、592 项通过；Chromium 开发服务器与根路径生产预览各 122 项通过。该批已推送公开 `main` 并部署 Cloudflare Pages Production（ID `2667b8f4-5369-4df4-bca0-f02f65cd6e3a`，提交 `2b8fa672d1da59f9e29c234de0ec4fc4a8da2206`）。自动化不等同真实设备触控、读屏、教材映射或学科审核。

## 上一批：弹簧弹力与伸长量——胡克定律

## 上一批：弹簧的弹性势能与形变量

`junior-spring-elastic-potential-energy` 仅研究理想单根线性弹簧的小形变弹性势能，以未形变位置为零点：`Uₛ=½kx²`，且 `ΔUₛ=½k(x_f²−x_i²)=−Wₛ`。默认 `k=40 N/m、x=±0.050 m` 均得 `0.050 J`；无耗散、准静态且动能变化可忽略时，从未形变位置到目标形变的外力功等于势能增加。不外推至非线性、振动、阻尼或永久形变。来源：[OpenStax《College Physics 2e》§7.4](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy)与[OpenStax《University Physics Volume 1》§8.1](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system)。具体年级、教材映射和学科审核待核，主题保持草稿。

本批本地验收通过：严格 TypeScript 检查；Vitest 99 个文件、623 项；根路径生产预览 Chromium E2E 128/128 项全部通过，含本主题压缩/伸长对称性、功与势能符号关系、三道练习和 320 px 无横向溢出检查。构建入口 JS 为 676.33 kB（gzip 203.59 kB），弹簧势能懒加载块为 6.72 kB（gzip 2.47 kB）；构建仍有 Zod 注释及超过 500 kB 的 Three.js 分块警告。已推送公开 `main`（提交 `ca70388b79223b438a7463ea34f79ec858981eb7`）并部署 Cloudflare Pages Production（ID `c8f60edb-2a25-4b95-8cc7-421131f1a5ce`；[部署别名](https://c8f60edb.mathphysics-3d.pages.dev)；[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)）。正式域名与部署别名均通过线上 Chromium 专项验收：64 条首页计数、草稿状态、默认功/势能读数、三道练习及 320 px 无横向溢出。

## 上一批：回声测距——声音往返时间与距离

`junior-echo-distance` 用固定反射面回声的往返时间计算单程距离：`vtₑ=2d`、`d=vtₑ/2`、`tₑ=2d/v`。默认取空气中约 20°C 的近似声速 `343 m/s`、往返 `0.40 s`，得到单程 `68.6 m`、总路程 `137.2 m`。假设声源静止、反射面固定、声速已知且恒定，并忽略反射/接收延迟；动画进度只是教学步骤，不是真实时间。声速随介质和温度变化，343 m/s 不是普适常数。来源：[OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)、[College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength) 与 [University Physics Volume 1 §17.2](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound)。记录保持 `draft`、`lastReviewed=null`，年级、教材映射和学科审核待核。

本批本地验收通过：严格 TypeScript 检查；Vitest 101 个文件、639 项；根路径生产预览 Chromium E2E 131/131 项通过，含往返路径/单程距离联动、三道练习、Hash 深链刷新及 320 px 无横向溢出检查。根入口 JS 为 681.34 kB（gzip 205.28 kB），回声动画懒加载块为 4.74 kB（gzip 1.89 kB）；构建仍有 Zod 注释及超过 500 kB 的 Three.js 分块警告。Cloudflare Pages Production 已部署至 `main`，部署 ID `14fe3863-724e-4f6b-916f-404c487cb798`，源提交 `fcf78f8a8b0147996ce419581f66cffbb3a008ec`（[部署别名](https://14fe3863.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)）。正式域名与部署别名的线上 Chromium 专项验收各 3/3 通过，覆盖首页 65/30 计数、草稿状态、默认 68.6 m/137.2 m 读数、三道练习、320 px 无横向溢出及 Hash 深链刷新。

## 上一批：声音的波速、频率与波长

`junior-sound-wave-speed-frequency-wavelength` 用 `v=fλ` 联结波速、声源频率与波长，并由 `v=λ/T`、`f=1/T` 推导。空气约 20°C 取示例波速 `343 m/s`，默认 `f=500 Hz` 得 `λ=0.686 m`；在约 20°C 淡水代表值 `1480 m/s` 下，同一频率对应 `λ=2.960 m`。动画以疏密点阵表示纵波压缩与疏松，不画成上下振动曲线；进度是讲解步骤，不是实际传播时间。频率范围 `200–1000 Hz` 仅为交互示例；未模拟频散、声强、衰减、反射或完整介质边界过程。来源：[OpenStax College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength)、[§16.9](https://openstax.org/books/college-physics-2e/pages/16-9-waves) 与 [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength)。年级、教材映射和学科审核待核，记录保持 `draft`、`lastReviewed=null`。

本批本地验收通过：严格 TypeScript 检查；Vitest 103 个文件、658 项；根路径生产预览 Chromium 专项 E2E 3/3 通过，覆盖两种介质和频率联动、三道练习、320 px 无横向溢出及 Hash 深链刷新。根入口 JS 为 686.64 kB（gzip 206.92 kB），声波动画懒加载块为 4.92 kB（gzip 2.03 kB）；构建仍有 Zod 注释及超过 500 kB 的 Three.js 分块警告。


## 上一批：声音强度与分贝——距离平方反比

`junior-sound-intensity-level` 在稳定、恒功率、各向同性理想点声源的自由场条件下，结合 `I=P/(4πr²)` 与 `β=10log₁₀(I/I₀)` 说明距离平方反比和分贝变化。默认 1 m 处 60.0 dB、强度 `1.00×10⁻⁶ W/m²`；距离加倍后强度为 `2.50×10⁻⁷ W/m²`、声强级为 53.98 dB（下降约 6.02 dB）。声强级不等同声压级或主观响度；反射、吸收、混响、噪声和多声源不在本模型内。来源：[OpenStax College Physics 2e §17.3](https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level)、[章节总结](https://openstax.org/books/college-physics/pages/17-section-summary)和[练习](https://openstax.org/books/college-physics/pages/17-problems-exercises)。记录保持 `draft`、`lastReviewed=null`，课程映射与学科审核待核。


本地验收通过：`tsc -b --pretty false`；全套 Vitest 105 个文件、674 项；`VITE_BASE_PATH=/ ./node_modules/.bin/vite build` 根路径 Production 构建；根路径生产预览 Chromium 专项 E2E 3/3。覆盖 67/32 首页计数、草稿标记、60.00 dB 与 1 m 默认读数、2 m 时四分之一强度/53.98 dB、三道练习、Hash 深链刷新和 320 px 无横向溢出。入口 JS 692.92 kB（gzip 208.92 kB），声强动画懒加载块 5.26 kB（gzip 2.25 kB）；构建提示 Zod 注释位置及 891.51 kB Three.js 代码块警告。自动化未替代课程映射、学科审核、真实设备触控或读屏检查。Cloudflare Pages Production 已部署到公开 `main`：deployment ID `5b641eb7-54f6-4330-a516-f4f9a5b0bf85`，源提交 `7f47d358336f536dc892f8457d25d24b201d778b`（[部署别名](https://5b641eb7.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)）。正式域名与部署别名的线上 Chromium 专项验收各 3/3 通过。

## 上一批：弹簧弹力与伸长量——胡克定律

`junior-hookes-law` 只描述单根理想弹簧在一维小形变线性弹性范围内的静态恢复力，向右为正，使用 `Fₛ=−kx`。默认 `k=40 N/m、x=+0.050 m`，弹簧力为 `−2.0 N`，方向与伸长相反。进度只逐步显示所选位移，不代表真实时间；不模拟振荡、速度、加速度、阻尼、弹性势能或非线性形变。来源：[OpenStax《College Physics 2e》§5.3](https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain)说明线弹性适用范围，[OpenStax《Physics》§5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion)核对弹簧恢复力 `F=−kx`。具体年级、教材映射和学科审核待核。

上一批验收通过：严格 TypeScript 检查；Vitest 97 个文件、606 项；根路径生产预览 Chromium E2E 125 项全部通过。构建入口 JS 为 670.06 kB（gzip 201.92 kB），胡克定律懒加载块为 6.19 kB（gzip 2.31 kB）；仅有依赖注释与大分块警告。提交 `a5f52d39787bd8fd4934a5963d9d6521df585537` 已推送公开 main；Cloudflare Pages Production 部署 ID `5f05fe81-3a5a-4b4a-9e04-7d7723565265`，部署别名为 https://5f05fe81.mathphysics-3d.pages.dev 。正式域名 https://mathphysics-3d.pages.dev 与部署别名上的胡克定律专项 Chromium E2E 各 3/3 通过。该主题仍为草稿，教材映射与学科审核未完成。

## 较早批次：冰在熔点熔化时的潜热

`junior-latent-heat-of-fusion` 限定标准大气压下初始处于 0°C 的纯冰熔化，使用 `Q=m_melt L_f`、`L_f=334000 J/kg`；默认冰质量 0.50 kg，全熔需 167,000 J，半熔吸热 83,500 J。冰水共存及刚好全熔时温度仍为 0°C。进度表示熔化分数而非时间；不模拟低温升温、全熔后升温、混合、热损耗或真实熔化速率。记录保持草稿。
## 较早批次：同种液体混合后的热平衡温度

`junior-thermal-equilibrium-mixing` 限定两份同种液态水、理想绝热、比热容相同且近似恒定，使用 `Q_h=Q_c` 与 `T_f=(m_hT_h+m_cT_c)/(m_h+m_c)`。默认 `0.20 kg、80°C` 热水与 `0.40 kg、20°C` 冷水混合，得到 `T_f=40°C`、放热与吸热各 `33,472 J`。忽略杯壁热容、环境散热、蒸发、相变及温变物性；记录保持草稿。Cloudflare Pages Production 部署 ID `23cb732c-8a10-4aa6-b4a8-c2f2536ba5dc`。

## 较早批次：比热容与温度变化

`junior-specific-heat-temperature-change` 以 `Q=mcΔT` 演示单一均匀物质在固定物态、比热容近似恒定且吸热升温时的能量变化。默认 `0.50 kg` 水升温 `50°C` 得 `104,600 J`；另有铜近似值示例。记录仍为 `draft`。本地验收为 Vitest 88 个文件/525 项、开发与根路径预览各 113 项，Cloudflare Pages Production 部署 `7d848235-3a8f-41c8-9fcf-1e33c2aa473e`，实现提交 `64346145fe2752230b3891a96fa33c2bd8427756` 已推送公开 `main`；正式域名与部署别名各 3 项主题 E2E 通过。

## 上一批：串联与并联组合的混联电路

`junior-mixed-series-parallel-circuit` 仅覆盖理想稳态直流拓扑 `R₁+(R₂∥R₃)`；默认 `12 V、20 Ω、30 Ω、60 Ω` 得 `R₂₃=20 Ω、R_eq=40 Ω、I=0.30 A、U₁=U₂₃=6 V、I₂=0.20 A、I₃=0.10 A`。主题仍为 `draft`，不扩展至任意网状网络、非欧姆元件或瞬态。上一批本地验收为严格类型检查、Vitest 83 个文件/493 项、开发版与根路径生产预览各 107 项通过；根路径入口 JS 639.18 kB（gzip 192.27 kB），动画块 6.58 kB（gzip 2.30 kB）。Cloudflare Pages Production 部署 ID `9d613b3f-52fa-487d-aa7d-0366c74615e4`，提交 `6da3dc5` 已推送公开 `main`；正式域名和部署别名各 4 项定向检查通过。

## 上一批：理想凸透镜成像（物体位于焦距内）

该批完成后，阶段一工程基础已完成；阶段二至七持续分批推进。该批完成后共有 55 条结构化知识记录：小学数学 23、初中数学 4、高中数学 2、初中物理 20、高中物理 6；工程演示 0 条。该批新增初中物理草稿 `junior-converging-lens-virtual-image`“理想凸透镜成像：物体位于焦距内”：仅研究空气中的理想薄凸透镜，且 `0<dₒ<f`，使用 `1/f=1/dₒ+1/dᵢ` 与 `m=−dᵢ/dₒ`。默认 `f=1.0 m、dₒ=0.20 m、hₒ=1.0 m`，得到 `dᵢ=−0.25 m、m=1.25、hᵢ=1.25 m`，为物体同侧正立放大的虚像；SVG 清楚区分透镜后真实发散光线与汇交于虚像的反向延长线。三道练习答案为 `−10、1.5、4`。排除 `dₒ=f` 无穷远像、焦外实像、发散/厚透镜和像差；方法来源及边界见[内容覆盖](docs/CONTENT-COVERAGE.md)与[公式审核](docs/FORMULA-REVIEW.md)。所有记录仍为 `draft`、`lastReviewed=null`，教材映射与学科审核未完成。

上一批验收通过：严格 TypeScript 检查；Vitest 78 个文件、468 项；全量 Chromium 开发服务器和根路径生产预览各 100 项；根路径构建成功，入口 JS 625.20 kB（gzip 188.57 kB），虚像动画懒加载块 7.63 kB（gzip 2.46 kB）。仍有 Zod 依赖注释提示与 Three.js 大分块警告。Cloudflare Pages Production 部署 ID `96f30075-1509-4795-85e7-7739ad095a61`；正式域名和部署别名的主题定向线上 Chromium 验收均通过，覆盖初中物理 20 项入口、草稿提示、默认读数、光线几何、参数联动、320 px 布局和三道练习。自动化不等于真机触控、读屏或学科审核。

较早批次（浮沉）验收：类型检查通过；Vitest 64 个文件、356 项通过；Chromium 开发版与根路径生产预览各 79 项通过；根路径构建成功。入口 JS 586.48 kB（gzip 178.18 kB），浮沉动画块 6.80 kB（gzip 2.53 kB）；仍有 Zod 注释及 3D 大分块警告。首次上线发现公式卡裁切，精简公式卡并增加 320、390、1024 px 本地回归后，修正版已部署 Cloudflare Pages Production（`064848b9-7807-4f74-91ac-76173780a451`）；正式站浏览器抽查了公式、草稿、默认值、参数联动、三道练习和 Hash 深链重新载入。终端访问正式域名间歇超时，未完成全量线上 79 项测试；桌面视口模拟不等于真机触控、读屏或学科审核。

历史批次新增初中物理草稿 `junior-movable-pulley`“动滑轮的省力与距离关系”：限定一个理想动滑轮由两段绳支撑负载，上方定滑轮仅改变拉绳方向。公式为 `F=G/2`、`s_rope=2h`、`W_in=F(2h)=Gh`，理想模型效率为 100%；摩擦和部件质量未建模，记录保持 `draft`、`lastReviewed=null`。

历史批次本地验收：严格类型检查通过；Vitest 60 个文件、330 项通过；Chromium 开发服务器及根路径生产预览各 73 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 575.32 kB（gzip 175.43 kB），动滑轮懒加载块 7.97 kB（gzip 2.98 kB）；构建仍有 Zod 依赖注释提示及 3D 分块 891.51 kB 的体积警告。Cloudflare Pages Production 部署 ID `6f46fc41-ae4d-4fb6-b867-67a3b650e1c0`，正式域名 73 项 Chromium 测试通过；自动化不等同真机触控、读屏或学科审核。

上一批新增初中物理草稿 `junior-solid-pressure`“固体压强与受力面积”：`p=F⊥/S`，`F⊥` 为接触面法向合压力大小，`S` 为实际接触面积；将 `cm²` 换算成 `m²` 后以 Pa 输出。默认 `60 N、20 cm²` 得 `30,000 Pa`，同一压力作用于 `40 cm²` 时为 `15,000 Pa`。只有静止于水平支承面且没有其他竖直外力或加速度时，支持力大小才等于重力；局部压强分布不模拟。含专属 SVG、边界检查模型、推导、示例和三道练习，来源见[公式审核](docs/FORMULA-REVIEW.md)；记录保持 `draft`、`lastReviewed=null`。本批本地验收：类型检查通过，Vitest 62 个文件/337 项通过，开发版和根路径生产预览各 76 项 Chromium 测试通过，根路径生产构建成功；入口 JS 580.10 kB（gzip 176.66 kB）、动画块 6.10 kB（gzip 2.35 kB），仍有 Zod 注释及 3D 大分块警告。已部署 Cloudflare Pages Production（`262fadb1`），正式站 Chromium 线上验收 76 项通过。

较早批次本地验收：严格类型检查通过；Vitest 57 个文件、321 项通过；Chromium 开发服务器与根路径生产预览各 70 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 569.42 kB（gzip 173.90 kB），新动画块 7.50 kB（gzip 3.02 kB）；仍有 Zod 依赖注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）警告。Cloudflare Pages Production 已部署（ID `8679ef0b-a7e6-466f-bae3-face113059c9`）；正式域名 Chromium 浏览器验收 70 项通过。自动化不等同真机触控、读屏或学科审核。

较早批次（液体压强）本地验证：严格类型检查通过；Vitest 51 个文件、290 项通过；Chromium 开发服务器和根路径生产预览各 58 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 548.82 kB（gzip 167.59 kB），压强动画懒加载块 5.35 kB（gzip 1.89 kB）；仍有 Zod 依赖注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）警告。已部署 Cloudflare Pages 正式站（部署 ID `4fcdf514-3e9d-4670-adf0-4a8d88cd961c`），正式域名 Chromium 浏览器验收 58 项通过；桌面窄屏模拟不等于真机触控或读屏，记录保持 `draft`、`lastReviewed=null`。

历史批次小数乘整数新增位值模型：将两位小数化为整数个百分之一再相乘，默认 `0.24×3=0.72`；动画范围为 `0.00–0.99×0–9`，不代表公式限制，年级与教材映射待核。小数位值与加减法条目提供了有明确上限的位值示例，不代表已覆盖全部小数运算。比主题限定同单位红球 `a=0–12`、蓝球 `b=1–12`，按红:蓝保序约分并计算比值；默认 `6:4=3:2`、`3/2=1.5`，不表示一般比、比例方程或异单位比率已开发。“求一个数量的百分之几”（`primary-percent-of-quantity`）按整体量×p/100 求部分量，演示整体 10–100 与 0–100%（步长均为 10），默认 `60×30%=18`。历史主题“一个数是另一个数的百分之几”（`primary-percent-rate`）按 `p%=A/N×100%` 求率，要求 A、N 同单位且 A≥0、N>0；动画参数 N=50–100、A=0–200（步长均为 10），显示 0–400%，默认 `40/60=2/3≈66.67%`。历史批次“百分比增加与减少”（`primary-percent-change`）针对同单位原量 O>0、新量 N≥0，计算变化量 `|N−O|` 与变化率 `|N−O|/O×100%`，以原量为基准；动画 O=20–100、N=0–200，默认 `60→90` 增加 50%，四阶段为原量、新量、变化量、变化率，端点含 `20→200` 增加 900%、`100→0` 减少 100%、`60→60` 不变 0%。历史批次“已知百分率与比较量求基准量”（`primary-whole-from-percent`）使用 `N=A/(p/100)=100A/p`；其默认 30kg÷50%=60kg、动画 A=10–100、p=10–200（步长 10）均保留为历史记录。历史批次“连续两次百分比变化”（`primary-successive-percent-change`）要求同单位原量 O>0、第一次变化率数值 r1>-100、第二次变化率数值 r2≥-100；M=O(1+r1/100)，N=M(1+r2/100)；百分数数值满足 ((N−O)/O)×100 = r1+r2+r1*r2/100，实际总体变化率为 (r1+r2+r1*r2/100)%（r 为百分数数值；例如 20 表示 20%）。动画 O=20–100、r1=-90–100、r2=-100–100，步长均为 10，默认 100→120→96，总体变化率 -4%；第二次变化以 M 为基准。三道练习为 96、96、121。范围仅含两次变化，不含连续更多次、倒求或真实利税。历史批次“长方体与正方体体积”（`cuboid-volume`）作为小学数学草稿保留：`V=lwh=Bh`，正方体特例 `V=a³`；复用既有 3D 演示，含三道练习和明确单位/参数边界。来源仅核对数学方法，不据此推断中国教材年级。所有记录均为草稿，具体年级教材未映射，尚未人工审核。课程覆盖、教材映射、真实移动设备与读屏验收仍不完整。正式站点：[Cloudflare Pages](https://mathphysics-3d.pages.dev)。

上一批匀速直线运动：类型检查通过；Vitest 48 个文件、271 项通过；开发服务器和根路径生产预览各 49 项浏览器测试通过。Production 部署 ID `0fb84f20-ae6c-4bd9-b0d0-57792481dfc7`，线上 3 项 Chromium 测试通过；320/390 px 仅为桌面视口模拟，不等于真机、触屏、读屏或学科审核。构建有 Zod 注释提示和大分块警告。

历史批次“小数乘整数”的本地验证：类型检查通过，Vitest 46 个文件、263 项通过；Chromium 开发版与根路径生产预览各 46 项通过；根路径构建成功。该历史批次已正式部署并已推送，提交 `fd9b83c`；线上通过，部署 ID 未记录。所有内容仍为草稿，课程年级映射待核。

历史批次新增简单折线统计图（`primary-simple-line-chart`）：用虚构数据 12、16、14、22、20°C 按时间标点、连线并观察相邻与首末变化，含参数、动画控制和三道练习。类型检查通过，Vitest 44 个文件、254 项通过；Chromium 开发版及根路径生产预览各 44 项通过；根路径构建入口 JS 525.41 kB（gzip 160.70 kB），折线图懒加载块 4.78 kB（gzip 2.15 kB），仍有 Zod 注释和超 500 kB 分块警告。Production 部署 ID `f6b12691-67b7-40cf-9b13-bc1a16aa883b`；正式站 3 项 Chromium 验收通过，覆盖首页 37/21、草稿、公式、默认读数、参数端点、动画控制、三道练习和 Hash 刷新；320/390 px 为桌面视口模拟，不等于真机、触屏、读屏或学科审核。

历史批次验收（简单条形统计图，非本批）：类型检查通过；Vitest 42 个文件、248 项通过；Playwright Chromium 开发服务和根路径生产预览各 41 项通过；根路径生产构建成功，入口 JS 519.77 kB（gzip 159.01 kB），条形图懒加载块 3.95 kB（gzip 1.82 kB）。构建仍有 Zod 注释及超过 500 kB 分块警告。正式站 Production 部署 ID `1933d2e9-495b-41f4-ba13-338d8c628043`，正式域名 3 项浏览器验收通过，覆盖首页 36/20、草稿、公式、默认读数、参数端点、动画控制、三道练习、Hash 刷新及 320/390 px 桌面视口模拟；不等同真机、触屏、读屏或学科审核。

历史批次测试与发布（长方体与正方体体积，非当前批）：严格类型检查通过；Vitest 38 个文件、235 项通过；Playwright Chromium 开发服务器和根路径生产预览各 35 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 509.91 kB（gzip 156.02 kB），按需加载的 3D 分块 891.51 kB（gzip 239.44 kB）；构建存在 Zod 依赖源码注释提示和超过 500 kB 分块警告。Cloudflare Pages Production 发布 ID 为 `eaf9edfc-6d88-407c-bf09-8ff978c420ef`；正式站 3 项 Chromium 验收通过，覆盖首页 34/18/1、草稿、公式和尺寸进度联动、正方体特例、三道练习、Hash 深链刷新及 320/390 px 桌面视口模拟。自动化验证不等同真实设备触屏、读屏或学科审核；所有记录仍为 `draft`，`lastReviewed=null`。

详细范围和已知限制见[开发路线图](docs/ROADMAP.md)、[内容覆盖](docs/CONTENT-COVERAGE.md)、[公式审核状态](docs/FORMULA-REVIEW.md)和[动画覆盖](docs/ANIMATION-COVERAGE.md)。

## 本地运行

需要 Node.js 22.12 或更高版本。

```bash
npm ci
npm run dev
```

本地质量检查与生产构建：

```bash
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Playwright 浏览器测试需要 Chromium。若本机尚未安装，可运行 `npx playwright install chromium`。

## 静态站点部署

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。Cloudflare Pages 官方站为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，根路径构建需设置 `VITE_BASE_PATH=/`；默认 `/MathPhysics-3D/` 基路径适用于 GitHub Pages。最新静摩擦批次 Cloudflare Pages Production 部署 ID 为 `cf60252f-8559-4180-96b0-571b83e8d781`，源提交 `53b85b5`（[部署别名](https://cf60252f.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)）。上一批滑轮组 Production 部署 ID 为 `a3819dff-7166-47c0-83d7-f8bf6c651e42`，源提交 `759bebd`（[部署别名](https://a3819dff.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-pulley-system)）；“理想定滑轮改变施力方向”仍保留其历史部署记录（部署 ID `49fd35c2-38f9-4d3f-8935-322ce37a2462`，源提交 `a5ad479100999746ac26f1fe5f8d0d271308dc08`，别名 [49fd35c2.mathphysics-3d.pages.dev](https://49fd35c2.mathphysics-3d.pages.dev)，[历史主题页](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)）。上一批声音波速部署记录：ID `48384af3-61c6-427d-8600-69c452c871e2`，源提交 `63a4729142c885f2ca42b4bf6c4fc8bc63b21772`，别名 [48384af3.mathphysics-3d.pages.dev](https://48384af3.mathphysics-3d.pages.dev)，[正式主题页](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

Cloudflare Pages **Production** 部署 `af784a89-51ca-4de4-aa92-25511fda83bb`，分支 `main`，本地构建源提交 `410e99c942b04cf09f3d2db56fd3a0c0b0c7a30a`，推送至公开仓库 `sincalaway/MathPhysics-3D`。正式域名 [主题页](https://mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)与[部署别名主题页](https://af784a89.mathphysics-3d.pages.dev/#/topic/senior-hyperbola-standard-form)各 6/6 项线上 Chromium 专项通过（0 失败）。两端 HTML、主 JS、双曲线动画 JS 共六次 GET 均 HTTP 200，且 SHA-256 与本地根路径构建一致：HTML `30c5d18ac6371ae51bc43cb38383a1fabf6167bea03099a2afe202cb522bbbcf`；主 JS `f41e8054fdb967ba0df925d3845b01fa95812d8e2e73dee27f06056c9894fd41`；动画 JS `24744723fee823b639c97e115f9298a3bf7c50d09abb03f59c66b4ead83ea44e`。上述自动化不替代真机触控、屏幕阅读器或教师/学科人工审核。

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 foundations are complete; stages 2–7 continue incrementally. The code now has 84 structured records: 28 primary math, 4 junior math, 2 senior math, 44 junior physics, and 6 senior physics; there are no separate engineering-demo records. The current junior-physics draft is `junior-vertical-upward-descent`. Topics remain `draft` with `lastReviewed=null`; grade/textbook mapping and subject review are pending. See [content coverage](docs/CONTENT-COVERAGE.md) and [formula review](docs/FORMULA-REVIEW.md).

## Current batch: Descent from the apex to launch height

The separate draft `junior-vertical-upward-descent` takes upward as positive and models constant near-surface gravity without air resistance. With descent time `τ`, `a=−g`, `h=h_max−½gτ²`, `v=−gτ`, for `0≤τ≤v₀/g`; ground, impact and rebound are excluded. Default `v₀=20 m/s` and `g=9.8 m/s²` give a total time of about `4.08 s` and velocity `−20 m/s` at the launch height. The animation is illustrative, not an experiment or a scale drawing. Physics references: [OpenStax §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension) and [§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects). Curriculum mapping and subject review remain pending.

Implementation `0284949` and the precise E2E assertion `5bfb0b0` are on public `main`. Strict TypeScript, 927 Vitest tests in 147 files, the root-path build and all 187 corrected Production-preview Chromium tests passed. Production deployment and live verification are pending. Existing Zod comment and >500 kB Three.js chunk warnings remain; automation does not replace real-device, touch, screen-reader, curriculum or subject review.

## Previous batch: Vertical upward throw — ascent to the apex

Added the junior-physics draft `junior-vertical-upward-throw`. Taking upward as positive and assuming constant near-surface gravity with negligible air resistance gives `a=−g`, `v=v₀−gt`, and `h=v₀t−½gt²`; the topic covers ascent only, `0≤t≤v₀/g`. At the apex, `v=0`, `t_apex=v₀/g`, and `h_max=v₀²/(2g)`; acceleration remains downward. Defaults `v₀=20 m/s` and `g=9.8 m/s²` give about `2.04 s` and `20.41 m`. Animation ranges are illustrative; descent, ground, impact, and rebound are not modeled. Sources: [OpenStax College Physics 2e §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension) and [§2.7](https://openstax.org/books/college-physics-2e/pages/2-7-falling-objects). The Ministry curriculum standard is only a scope reference, not a grade/textbook mapping or subject review.

Strict TypeScript checking, 917 Vitest tests in 145 files, a root-path Production build, and 184/184 Production-preview Chromium E2E tests passed. Commit `21297a97e197444f74a59a21b3bc402e5c6ab404` is on public `main`; Cloudflare Pages Production deployment `57846b7b-fc6f-4270-b14c-f164073b3af8` serves the [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw) and [deployment alias](https://57846b7b.mathphysics-3d.pages.dev/#/topic/junior-vertical-upward-throw). Live Chromium checks passed on both hosts. Existing Zod comment notices and the >500 kB Three.js chunk warning remain. Automation does not replace real-device, touch, screen-reader, curriculum, or subject review.

## Previous batch: Proportion fundamentals and solving proportions

Added the primary-math draft `primary-proportion-solving`. For nonzero second terms, `a:b=c:d` is equivalent to the outer-product/inner-product identity `ad=bc`. The interactive model takes positive integer `a,b,c=1–99`, solves `a:b=c:x`, and steps through `a×x=b×c` to `x=bc/a`. It prefers reduced exact integers or fractions; repeating decimals retain the exact fraction and use `≈` for a six-place approximation. The slider bounds are demonstration inputs, not limits on the general identity. Grade, textbook version, unit mapping, and subject review remain pending; the topic stays `draft` with `lastReviewed=null`. Method reference: [OpenStax Prealgebra 2e §6.5](https://openstax.org/books/prealgebra-2e/pages/6-5-solve-proportions), used only for the mathematics method.

Verified locally: strict TypeScript check; Vitest 134 files/809 tests; root-path Production build with `VITE_BASE_PATH=/ npm run build`; and 169/169 Chromium E2E tests against the production preview. The entry JS bundle is 757.20 kB (225.96 kB gzip) and the proportion animation chunk is 4.45 kB (1.99 kB gzip). The existing Zod comment-position notices and >500 kB cuboid 3D chunk warning remain. Source commit `31415ce` is on public `main`; Cloudflare Pages Production deployment `2c115ba2-ccd9-461a-890e-42f53998d74f` serves [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev), with [deployment alias](https://2c115ba2.mathphysics-3d.pages.dev). Chromium checks passed on both hosts: HTTP 200, 78/25 home counts, draft status, formula rendering, integer/terminating-decimal/repeating-decimal values, all three exercises, no overflow at 320 px, and hash-route refresh restoration. Automation is not curriculum mapping or subject review.

## Previous batch: Decimal multiplication — a 10×10 area model

Added the primary-math draft `primary-decimal-times-decimal`. The model writes two tenths-based factors as `x=a/10` and `y=b/10`, then uses the overlap inside a 10×10 unit square to show `P=xy=ab/100`. The default `0.4×0.6` covers `4×6=24` hundredth-squares, giving `24/100=0.24`; zero and `1.0×1.0=1.00` boundaries are included. Sliders demonstrate tenths from 0.0 to 1.0 and do not limit the general decimal-multiplication formula. Grade, textbook version, and unit placement remain unverified; the topic stays `draft` with `lastReviewed=null`. Sources: [OpenStax Prealgebra 2e §5.1/§5.2](https://openstax.org/books/prealgebra-2e/pages/5-2-decimal-operations), [Illustrative Mathematics 5.NBT.B.7](https://tasks.illustrativemathematics.org/content-standards/5/NBT/B/7), and [5.NF.B.4](https://tasks.illustrativemathematics.org/content-standards/5/NF/B/4), used only as references for place value, operations, and area-model methods—not as evidence of Chinese curriculum mapping or subject review.

Strict type checking, the full unit suite, root-path Production build, and Chromium E2E against the production preview are pending final batch verification. Automation does not constitute textbook mapping or subject review.

## Previous batch: Gravity and mass — comparing weight on Earth and the Moon
Added junior-physics draft `junior-gravity-weight`, bringing Phase 5 to 41 topics and the project to 76 structured records (23 primary math, 4 junior math, 2 senior math, 41 junior physics, and 6 senior physics; no separate engineering-demo records). It distinguishes mass, which remains the same for the same object, from gravitational force near a celestial body’s surface: `F_g=mg`. Representative surface values are `g_E=9.80 m/s²` and `g_M=1.62 m/s²`; a 5 kg object therefore has weights of 49.0 N on Earth and 8.10 N on the Moon. The dedicated model and lazy SVG do not simulate scale readings, other forces, or motion; three exercises are included. The topic remains `draft` with `lastReviewed=null`; grade/textbook mapping and subject review are pending. Sources: [OpenStax University Physics Volume 1 §5.4](https://openstax.org/books/university-physics-volume-1/pages/5-4-mass-and-weight) and [NASA/NSSDC Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html), used to check the physics relationships and representative surface-gravity values only.

Local checks passed: strict TypeScript checking; 783 Vitest tests in 130 files; a root-path Production build with `VITE_BASE_PATH=/ npm run build`; and 165/165 Chromium E2E tests against the root-path production preview with `PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e`. The entry bundle is 747.25 kB (gzip 223.40 kB), and the lazy gravity-comparison chunk is 6.48 kB (gzip 2.29 kB). The build retains Zod dependency-comment notices and the over-500-kB cuboid 3D chunk warning. Desktop Chromium automation does not replace real-device, touch, screen-reader, curriculum, or subject review.

Commit `a334de1db8b6b5e1cfcaaed20139700f743c166b` was pushed to public `main` and deployed to Cloudflare Pages Production (deployment ID `b314923f-e207-4703-b3c6-b3333bbc5a14`; [deployment alias topic](https://b314923f.mathphysics-3d.pages.dev/#/topic/junior-gravity-weight), [official topic](https://mathphysics-3d.pages.dev/#/topic/junior-gravity-weight)). Both hosts passed all 3/3 live Chromium checks for homepage totals 76/41 and draft status, default/adjusted readouts and ratios, four animation steps, three exercises, no horizontal overflow at 320 px, Hash deep-link refresh, and default-value restoration. Automation does not replace real-device, touch, screen-reader, curriculum, or subject review.

## Previous batch: Newton’s second law — net force, mass, and acceleration
Added the junior-physics draft `junior-newtons-second-law`, bringing Phase 5 to 40 topics and the project to 75 structured records (23 primary math, 4 junior math, 2 senior math, 40 junior physics, and 6 senior physics; no separate engineering-demo records). The topic is limited to one-dimensional horizontal motion at constant mass in an inertial frame. Right is positive, `F_net=F_R−F_L`, and `a=F_net/m`; defaults are `m=2 kg`, `F_R=20 N`, and `F_L=10 N`, yielding `F_net=+10 N` and `a=+5 m/s²`. Zero net force means zero acceleration, not necessarily rest. The dedicated model and lazy SVG do not calculate velocity, displacement, or time evolution; three exercises are included. The topic remains `draft` with `lastReviewed=null`; grade/textbook mapping and subject review are pending. Sources: [OpenStax University Physics Volume 1 §5.3](https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law) and [OpenStax College Physics 2e §4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system), used to check the physics relationships only.
Local verification passed: strict TypeScript checking, 774 Vitest tests in 127 files, a root-path Production build, and 162/162 Chromium E2E tests against the root-path production preview. The root entry bundle is 742.65 kB (gzip 222.13 kB); the lazy Newton’s-second-law chunk is 6.25 kB (gzip 2.34 kB). The build retains a Zod dependency-comment notice and the existing over-500-kB cuboid 3D chunk warning. Desktop Chromium automation does not replace real-device, touch, screen-reader, curriculum, or subject review. Commit `7949e6e29dcef91f6121726241612e5fa57e88ff` was pushed to public `main` and deployed to Cloudflare Pages Production (ID `84d0a38d-3816-4963-af26-fc1a939f99a7`; [deployment alias topic](https://84d0a38d.mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law), [official topic](https://mathphysics-3d.pages.dev/#/topic/junior-newtons-second-law)). Both hosts passed live Chromium acceptance for homepage totals 75/40, draft status, default and adjusted readings, zero net force, all three exercises, 320 px layout, Hash deep-link refresh/default restoration, and no page errors.

## Previous batch: Newton’s first law — zero net force and inertia
The previous junior-physics draft `junior-newtons-first-law` brought Phase 5 to 39 topics and the project to 74 structured records at that time. In an inertial frame, zero net external force means constant velocity; rest is the zero-velocity case, and inertia is not a force. Its two-horizontal-force model used right-positive `F_net=F_R−F_L`, with equal 20 N forces and initial velocity +2 m/s by default. For nonzero net force, it only reported that the zero-net-force condition failed; it did not calculate acceleration or later velocity. The topic remains `draft`. Sources: [OpenStax University Physics Volume 1 §5.2](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law), [NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/), and [Yale Open Courses Lecture 3](https://oyc.yale.edu/physics/phys-200/lecture-3). It passed 159/159 production-preview E2E checks and was previously deployed to Cloudflare Pages Production as commit `7157a68` (deployment ID `6f2f1d01-3ce4-4988-85fd-51ccafa79fde`); these are historical release details.

## Previous batch: Newton’s third law — an interaction pair of forces

The previous batch added the junior-physics draft `junior-newtons-third-law`, bringing Phase 5 to 38 topics and the project to 73 structured records at that time. The two equal and opposite forces act on different bodies; they do not cancel in a single-body free-body diagram and are internal forces for the combined system. The topic includes a dedicated lazy SVG, signed-force model, and three exercises over an illustrative 0–50 N range; it does not simulate motion, collisions, or elapsed time. Sources: [OpenStax §5.5](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law), [NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/), and [University of Tennessee](https://labs.phys.utk.edu/mbreinig/phys221core/modules/m2/newton3.html).

Local verification for that batch included strict TypeScript checking, 746 Vitest tests in 121 files, a root-path build, and 156/156 production-preview Chromium E2E tests. Commit `27ceed6` was pushed to public `main` and deployed to Cloudflare Pages Production (ID `127a2305-f4d3-45ac-b03d-ce415bb34e15`). The official domain and deployment alias each passed 3/3 live Chromium checks for homepage counts, draft status, endpoint readings, exercises, 320 px layout, and deep-link refresh.

## Previous batch: Static friction on an object at rest on a horizontal surface

The previous batch added junior-physics draft `junior-static-friction`, bringing Phase 5 to 37 topics and the project to 72 structured records at that time. It is limited to an object at rest relative to a stationary horizontal surface under one horizontal force; use `N=mg` only with zero vertical acceleration and weight plus the normal force as the only vertical forces. Actual static friction adjusts for equilibrium within `0≤fₛ≤fₛ,max=μₛN`; `μₛN` is a contact-dependent empirical maximum. Defaults `m=2 kg`, `μₛ=0.50`, and `F∥=4 N` give `N=19.6 N`, `fₛ,max=9.8 N`, and actual `fₛ=4 N`. The 9.8 N limiting case is reachable; above it, the model neither invents an actual static-friction value nor simulates subsequent motion. It remains a draft. Sources: [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) and [College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction).

That batch passed strict TypeScript checking, 736 Vitest tests in 118 files, a root-path Production build, and 153/153 Chromium E2E tests against the production preview. Commit `53b85b5` was pushed to public `main`; Cloudflare Pages Production deployment `cf60252f-8559-4180-96b0-571b83e8d781` is live ([deployment alias](https://cf60252f.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-static-friction)). The official domain and alias each passed three focused live checks covering 72/37 homepage counts, draft state, direction/limit/over-limit behavior, three exercises, the 320px layout, and Hash deep-link reload.

## Previous batch: Kinetic friction on a horizontally sliding object

The previous batch added junior-physics draft `junior-kinetic-friction`, bringing Phase 5 to 36 topics and the project to 71 structured records at that time. It covers only an object already sliding relative to a stationary horizontal surface; use `N=mg` only when vertical acceleration is zero and weight and the normal force are the only vertical forces. The contact-dependent empirical approximation `fₖ≈μₖN` gives the friction magnitude, directed opposite relative sliding. Defaults `m=2 kg`, `g=9.8 m/s²`, and `μₖ=0.30` give `N=19.6 N` and `fₖ≈5.88 N`. It does not model static friction, sliding onset, full deceleration, an incline, lubrication, or speed dependence; `μₖ` is not defined as necessarily less than 1. The topic has its own lazy SVG, boundary-checked model, direction control, and three exercises; it remains `draft` with `lastReviewed=null`. Sources: [OpenStax University Physics Volume 1 §6.2](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) and [OpenStax College Physics 2e §5.1](https://openstax.org/books/college-physics-2e/pages/5-1-friction).

The kinetic-friction batch's previously recorded acceptance was strict TypeScript checking, 718 Vitest tests in 116 files, a root-path production build, and 150/150 Chromium E2E tests against the production preview. The root entry bundle was 719.26 kB (gzip 216.46 kB); the lazy kinetic-friction chunk was 7.04 kB (gzip 2.59 kB). Commit `b02dde64262b370210b49ad47dfc7f787e688f71` was pushed to public `main`. Cloudflare Pages Production deployment `73ecb44b-f866-41c0-9b38-993d7cc27051` is live from source commit `b02dde6` ([deployment alias](https://73ecb44b.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-kinetic-friction)). Live Chromium checks on the official domain and alias passed homepage counts 71/36, draft state, default readings, direction reversal, three exercises, no horizontal overflow at 320 px, and Hash deep-link reload restoration; no page errors were observed.

## Previous batch: Ideal fixed pulley — changing the direction of effort

Added the junior-physics draft `junior-fixed-pulley`. Phase 5 now has 34 topics and the project has 69 structured records (23 primary math, 4 junior math, 2 senior math, 34 junior physics, 6 senior physics, and no separate engineering-demo records). An ideal fixed pulley changes the effort direction, not its magnitude: `F=T=G=mg`, rope-end travel `s_rope=h`, ideal mechanical advantage 1, and `W_in=Fh=mgh=W_useful`. The default `m=5 kg`, `g=9.8 m/s²`, and `h=0.50 m` give `F=49 N`, `0.50 m` of rope travel, and `24.5 J` of work. The model assumes a fixed axle, a light inextensible rope, a massless frictionless pulley, and constant-speed/quasistatic lifting; friction, rotational inertia, starting/stopping, and acceleration are not simulated. The topic has its own lazy SVG, boundary-checked calculation model, and three exercises; it remains `draft` with `lastReviewed=null`, pending grade/textbook mapping and subject review. Sources: [OpenStax Physics §9.3](https://openstax.org/books/physics/pages/9-3-simple-machines), [Oregon State §5.4](https://lipa.physics.oregonstate.edu/sec_ideal-pulleys.html), and [UCSB Pulleys](https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/20.09.html).

Previous-batch local acceptance passed: `npm run typecheck`; 694 Vitest tests in 110 files; `VITE_BASE_PATH=/ npm run build`; and 144/144 Chromium E2E tests against the root-path production preview using `PLAYWRIGHT_USE_PREVIEW=1 npm run test:e2e`. The root entry bundle is 705.70 kB (gzip 212.66 kB); the lazy fixed-pulley chunk is 7.94 kB (gzip 3.09 kB). Commit `a5ad479100999746ac26f1fe5f8d0d271308dc08` was pushed to public `main`. Cloudflare Pages Production deployment `49fd35c2-38f9-4d3f-8935-322ce37a2462` is live from source commit `a5ad479` ([deployment alias](https://49fd35c2.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)). The official domain and alias each passed three focused live Chromium checks for homepage counts 69/34, draft status, default and adjusted readouts, three exercises, hash deep links, the 320px layout, and reload restoration. Existing Zod annotation-position and over-500-kB Three.js chunk warnings remain. Automation is not a substitute for real-device, touch, screen-reader, or subject review.

## Previous batch: Atmospheric pressure and Torricelli’s mercury barometer

The ideal barometer model uses `p_atm=p_top+ρgh≈ρgh`, with `h` defined as the vertical difference between the reservoir surface and the liquid surface in the tube. When the tube-top pressure is approximately zero, the column balances atmospheric **absolute** pressure; `ρgh` is not mislabeled as atmospheric gauge pressure. At `101,325 Pa`, representative mercury density `13,600 kg/m³`, and `g=9.81 m/s²`, the model gives about `759.47 mm` of mercury or an equivalent `10.33 m` water column. The lazy SVG links pressure and liquid selection and states its idealized limits; it does not model weather, altitude, mercury vapor pressure, capillarity, or reading error. Sources: [College Physics 2e §11.6](https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement), [University Physics Volume 1 §14.2](https://openstax.org/books/university-physics-volume-1/pages/14-2-measuring-pressure), and [Chemistry 2e §9.1](https://openstax.org/books/chemistry-2e/pages/9-1-gas-pressure). This topic remains a draft; grade/textbook mapping and subject review are pending.

Local acceptance and release passed: strict TypeScript checking; 687 Vitest tests in 107 files; a root-path production build; and 141/141 Chromium E2E tests against the root-path production preview. Commit `076473ec02cad4e6badcffae933a9328cddaceed` was pushed to public `main` and deployed to Cloudflare Pages Production (deployment `b00d8178-70c4-4e47-bd61-3b3f50256bf3`, [deployment alias](https://b00d8178.mathphysics-3d.pages.dev)). Targeted Chromium checks passed on both the official domain and deployment alias, covering the Hash deep link, draft label, default and adjusted readings, mercury/water selection, 320 px layout, and reload restoration. The build retains Zod annotation-position notices and a chunk-size warning for chunks over 500 kB. Automation is not a substitute for real-device, touch, screen-reader, curriculum-mapping, or subject-matter review.

Earlier linear-expansion batch acceptance: strict TypeScript checking passed; 592 Vitest tests in 96 files and 122 Chromium E2E tests on both the development server and root-path production preview passed. That batch is on public `main` and live in Cloudflare Pages Production (deployment `2667b8f4-5369-4df4-bca0-f02f65cd6e3a`, source commit `2b8fa672d1da59f9e29c234de0ec4fc4a8da2206`). Automated checks do not replace real-device, touch, screen-reader, curriculum-mapping, or subject-matter review.

## Previous batch: Hooke’s law — spring force and extension

## Previous batch: Spring elastic potential energy and deformation

`junior-spring-elastic-potential-energy` covers elastic potential energy for one ideal linear spring under small deformation, with the undeformed position chosen as zero: `Uₛ=½kx²` and `ΔUₛ=½k(x_f²−x_i²)=−Wₛ`. The default `k=40 N/m` and either `x=+0.050 m` or `x=−0.050 m` give `0.050 J`. External work equals the potential-energy increase only for the modeled quasistatic, lossless change with negligible kinetic-energy change. Nonlinear response, oscillation, damping, and permanent deformation are excluded. Sources: [OpenStax College Physics 2e §7.4](https://openstax.org/books/college-physics-2e/pages/7-4-conservative-forces-and-potential-energy) and [OpenStax University Physics Volume 1 §8.1](https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system). Grade/textbook mapping and subject review remain pending; the record stays a draft.

Local acceptance passed: strict TypeScript checking; 623 Vitest tests in 99 files; and all 128 Chromium E2E tests against the root-path production preview, including spring-energy symmetry, work/potential-energy signs, three exercises, and no page overflow at 320 px. The root entry bundle is 676.33 kB (gzip 203.59 kB), and the lazy spring-energy chunk is 6.72 kB (gzip 2.47 kB); Zod comment and large Three.js chunk warnings remain. Commit `ca70388b79223b438a7463ea34f79ec858981eb7` is on public `main`; Cloudflare Pages Production deployment `c8f60edb-2a25-4b95-8cc7-421131f1a5ce` is live ([deployment alias](https://c8f60edb.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-spring-elastic-potential-energy)). The official domain and alias both passed focused live Chromium checks for the 64-record home count, draft status, default work/energy readouts, all three exercises, and no overflow at 320 px.

## Previous batch: Echo ranging — round-trip sound time and distance

`junior-echo-distance` uses the echo’s round-trip time to calculate one-way distance to a fixed reflector: `vtₑ=2d`, `d=vtₑ/2`, and `tₑ=2d/v`. At approximately 20°C in air, the illustrative speed `343 m/s` and echo time `0.40 s` give `d=68.6 m` and a total path of `137.2 m`. The model assumes a stationary source and reflector, known constant sound speed, and negligible reflection/receiver latency; animation progress represents explanation steps, not real time. Sound speed depends on medium and temperature, so 343 m/s is not universal. Sources: [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength), [College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength), and [University Physics Volume 1 §17.2](https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound). The record remains a draft; grade/textbook mapping and subject review are pending.

Local acceptance passed: strict TypeScript checking; 639 Vitest tests in 101 files; and all 131 Chromium E2E tests against the root-path production preview, including round-trip versus one-way distance, three exercises, hash-link refresh, and no overflow at 320 px. The root entry bundle is 681.34 kB (gzip 205.28 kB), and the lazy echo animation chunk is 4.74 kB (gzip 1.89 kB); Zod comment and large Three.js chunk warnings remain. Cloudflare Pages Production is deployed from `main` at deployment `14fe3863-724e-4f6b-916f-404c487cb798`, source commit `fcf78f8a8b0147996ce419581f66cffbb3a008ec` ([deployment alias](https://14fe3863.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-echo-distance)). The official domain and alias each passed all three focused live Chromium checks, covering homepage counts 65/30, draft status, default 68.6 m/137.2 m readouts, three exercises, no overflow at 320 px, and hash-link refresh.

## Previous batch: Sound-wave speed, frequency, and wavelength

`junior-sound-wave-speed-frequency-wavelength` teaches `v=fλ`, derived from `v=λ/T` and `f=1/T`. In air near 20°C, the illustrative speed `343 m/s` and default source frequency `500 Hz` give `λ=0.686 m`; in fresh water near 20°C, the representative `1480 m/s` gives `λ=2.960 m` at the same frequency. A dedicated SVG uses compression/rarefaction spacing to show a longitudinal wave, not a transverse up-and-down curve; progress selects explanation steps rather than propagation time. The `200–1000 Hz` range is illustrative. Dispersion, intensity, attenuation, reflection, and a full medium-boundary process are excluded. Sources: [OpenStax College Physics 2e §17.2](https://openstax.org/books/college-physics-2e/pages/17-2-speed-of-sound-frequency-and-wavelength), [§16.9](https://openstax.org/books/college-physics-2e/pages/16-9-waves), and [OpenStax Physics §14.1](https://openstax.org/books/physics/pages/14-1-speed-of-sound-frequency-and-wavelength). Grade/textbook mapping and subject review remain pending; the record stays `draft` with `lastReviewed=null`.

Local acceptance passed: strict TypeScript checking; 658 Vitest tests in 103 files; and all three focused Chromium E2E checks against the root-path production preview, covering medium and frequency updates, three exercises, hash-link refresh, and no overflow at 320 px. The root entry bundle is 686.64 kB (gzip 206.92 kB), and the lazy sound-wave animation chunk is 4.92 kB (gzip 2.03 kB); Zod comment and large Three.js chunk warnings remain.


## Previous batch: Sound intensity and decibels — inverse-square distance relationship

`junior-sound-intensity-level` models a steady, constant-power, isotropic ideal point source in a free field, using `I=P/(4πr²)` and `β=10log₁₀(I/I₀)`. At the default 1 m reference distance, 60.0 dB corresponds to `1.00×10⁻⁶ W/m²`; doubling the distance gives `2.50×10⁻⁷ W/m²` and 53.98 dB, a drop of about 6.02 dB. Sound intensity level is not sound-pressure level or perceived loudness. Reflection, absorption, reverberation, background noise, and multiple sources are excluded. Sources: [OpenStax College Physics 2e §17.3](https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level), [chapter summary](https://openstax.org/books/college-physics/pages/17-section-summary), and [exercises](https://openstax.org/books/college-physics/pages/17-problems-exercises). This record remains a draft; grade/textbook mapping and subject review are pending.


Local acceptance passed: `tsc -b --pretty false`; all 674 Vitest tests in 105 files; root-path production build with `VITE_BASE_PATH=/ ./node_modules/.bin/vite build`; and 3/3 focused Chromium E2E tests against the production preview. Coverage includes the 67/32 home counts, draft status, default 60.00 dB and 1 m reading, quarter intensity and 53.98 dB at 2 m, all three exercises, hash deep-link refresh, and no horizontal overflow at 320 px. The root entry bundle is 692.92 kB (gzip 208.92 kB), and the lazy sound-intensity chunk is 5.26 kB (gzip 2.25 kB); existing Zod-comment and 891.51 kB Three.js chunk warnings remain. Automated checks do not replace curriculum mapping, subject review, real-device touch, or screen-reader review. Cloudflare Pages Production is live from public `main`: deployment `5b641eb7-54f6-4330-a516-f4f9a5b0bf85`, source commit `7f47d358336f536dc892f8457d25d24b201d778b` ([deployment alias](https://5b641eb7.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-sound-intensity-level)). The official domain and deployment alias each passed all three focused live Chromium checks.

## Previous batch: Hooke’s law — spring force and extension

`junior-hookes-law` models only the static restoring force of one ideal spring in a one-dimensional, small-deformation linear-elastic range, with right positive: `Fₛ=−kx`. The default `k=40 N/m` and `x=+0.050 m` give a restoring force of `−2.0 N`, opposite the extension. Progress reveals the selected displacement; it is not time. Oscillation, velocity, acceleration, damping, elastic potential energy, and nonlinear deformation are excluded. Sources: [OpenStax College Physics 2e §5.3](https://openstax.org/books/college-physics-2e/pages/5-3-elasticity-stress-and-strain) for the linear-elastic range and [OpenStax Physics §5.5](https://openstax.org/books/physics/pages/5-5-simple-harmonic-motion) for `F=−kx`. Grade/textbook mapping and subject review remain pending.

Previous-batch acceptance passed: strict TypeScript checking, 606 Vitest tests in 97 files, and all 125 Chromium E2E tests against the root-path production preview. Commit `a5f52d39787bd8fd4934a5963d9d6521df585537` is on public `main`; Cloudflare Pages Production deployment ID `5f05fe81-3a5a-4b4a-9e04-7d7723565265` is live. Three focused Chromium E2E checks passed on both the official domain and deployment alias. This topic remains a draft; grade/textbook mapping and subject review are pending.

## Previous batch: thermal-equilibrium mixing

`junior-thermal-equilibrium-mixing` models ideal adiabatic mixing of two portions of the same liquid water, with equal approximately constant specific heat, using `Q_h=Q_c` and `T_f=(m_hT_h+m_cT_c)/(m_h+m_c)`. The default mixes 0.20 kg of water at 80°C with 0.40 kg at 20°C, giving 40°C and 33,472 J released/absorbed on each side. Vessel heat capacity, environmental heat exchange, evaporation, phase changes and temperature-dependent properties are excluded; the record remains a draft. Cloudflare Pages Production deployment ID: `23cb732c-8a10-4aa6-b4a8-c2f2536ba5dc`.

## Earlier batch: Specific heat and temperature change

`junior-specific-heat-temperature-change` models `Q=mcΔT` for a homogeneous material in a fixed phase, with approximately constant specific heat and heating only. The default 0.50 kg water sample heated by 50°C requires 104,600 J; a copper example is also included. The record remains `draft`. Local acceptance passed 525 Vitest tests in 88 files and 113 Chromium tests on both development and root-path preview. Cloudflare Pages Production deployment `7d848235-3a8f-41c8-9fcf-1e33c2aa473e` is live; implementation commit `64346145fe2752230b3891a96fa33c2bd8427756` is on public `main`, and three topic-specific checks passed on both the official domain and deployment alias.
An earlier batch added `junior-movable-pulley`, an ideal single movable pulley supported by two rope segments, with a fixed pulley only redirecting the free end. It teaches `F=G/2`, `s_rope=2h`, and equal ideal input/output work; real friction and component mass are not modeled. The record remains `draft` with `lastReviewed=null`.

Previous-batch acceptance (converging-lens virtual image) passed strict TypeScript checking, 468 Vitest tests in 78 files, and 100 Chromium tests on both the development server and root-path production preview. The root-path build succeeded with a 625.20 kB entry bundle (gzip 188.57 kB) and a 7.63 kB (gzip 2.46 kB) lazy virtual-image animation chunk. The large Three.js chunk warning remains. Cloudflare Pages Production deployment `96f30075-1509-4795-85e7-7739ad095a61` is live; targeted Chromium checks passed on both the official domain and deployment alias, covering the junior-physics entry, draft label, default values, ray geometry, parameter updates, 320px layout and three exercises. Automated checks do not replace real-device, touch, screen-reader, or subject-matter review.


Historical-batch testing and publication (cuboid and cube volume, not the current batch): strict type checking passed; Vitest passed 38 files and 235 tests; Playwright Chromium passed 35 development-server tests and 35 root-path production-preview tests. `VITE_BASE_PATH=/ npm run build` succeeded with entry JS 509.91 kB (gzip 156.02 kB) and a lazy-loaded 3D chunk of 891.51 kB (gzip 239.44 kB). Warnings remain for a Zod dependency source comment and chunks over 500 kB. Cloudflare Pages Production deployment ID is `eaf9edfc-6d88-407c-bf09-8ff978c420ef`; three production-site Chromium tests passed, covering homepage counts 34/18/1, draft state, formulas, parameter and progress updates, the cube special case, three exercises, hash-link refresh and 320/390 px desktop viewport simulations. These checks are not real-device touch, screen-reader, or subject-matter review; all records remain `draft` with `lastReviewed=null`.

See the [roadmap](docs/ROADMAP.md), [content coverage](docs/CONTENT-COVERAGE.md), [formula review status](docs/FORMULA-REVIEW.md), and [animation coverage](docs/ANIMATION-COVERAGE.md) for details and known limitations.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Quality checks and production build:

```bash
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Playwright browser tests require Chromium. If it is not installed locally, run `npx playwright install chromium`.

## Earlier batch status

The earlier `junior-mechanical-efficiency` topic remains `draft` with `lastReviewed=null`. For a load moving at constant speed up a fixed straight inclined plane, `F=Gh/s+R`, `W_in=Fs`, `W_useful=Gh`, `W_loss=Rs`, and `η=W_useful/W_in×100%`. The default `G=30 N`, `h=2 m`, `s=5 m`, `R=5 N` gives `F=17 N`, `W_in=85 J`, `W_useful=60 J`, `W_loss=25 J`, and `η≈70.59%`; `R=0` is the ideal lossless boundary. `R` is a constant equivalent resistance, not a friction coefficient; loss is not assigned to a single energy form. Exercise answers are `80`, `100`, and `66.67` percent. Strict type checking, 321 Vitest tests in 57 files, 70 Chromium development tests, 70 root-path production-preview tests, and the root-path production build passed. The Zod comment notice and large 3D chunk warning remain. Cloudflare Pages Production deployment `8679ef0b-a7e6-466f-bae3-face113059c9` succeeded; all 70 Chromium checks passed on the production domain. Automated checks do not replace real-device, screen-reader, or subject-matter review.

## Earlier batch status: movable pulley

The earlier `junior-movable-pulley` topic remains `draft` with `lastReviewed=null`. It models one ideal movable pulley and two supporting rope segments; a fixed pulley only redirects the pull. For a light inextensible rope, massless frictionless pulleys, and constant-speed lifting, `2T=G`, `F=T=G/2`, and `s_rope=2h`; therefore `W_in=F(2h)=Gh=W_useful` and ideal efficiency is 100%. Real losses, pulley mass, acceleration, and measured trajectories are outside scope.

## Previous batch: communicating vessels

The previous `junior-communicating-vessels` topic remains `draft` with `lastReviewed=null`. For the same still, uniform liquid in bottom-connected vessels under equal external pressure, `Δp=ρgh` and equal pressure at a common level imply equal surface heights. Flow, capillarity, different liquids, and unequal external pressures are outside the model. Type checking, 378 Vitest tests in 68 files, 85 Chromium development tests, 85 root-path preview tests, and the root-path production build passed; this does not constitute subject-matter or real-device review. Deployment and online checks are recorded in the roadmap.

## Previous batch: refraction of light
The previous `junior-refraction` topic remains `draft` with `lastReviewed=null`. It uses `n1 sinθ1=n2 sinθ2` for a 2D planar interface, with angles measured from the normal. Defaults are `n1=1`, `n2=1.333`, `θ1=45°`, and approximately `θ2=32.04°`; refractive indices are `1–1.7` in `0.001` steps and the incident-angle interaction range is `0–89°`. For light going from higher to lower refractive index, `sinθc=n₂/n₁`; the refracted angle θ₂ is 90° at criticality, not the critical angle θc. Glass (1.5) to air (1.0) gives `θc≈41.81°`; total internal reflection occurs only above θc, and this 2D illustration does not draw a reflected ray. The three exercise answers are `22.03`, `48.59`, and `0`. The batch passed typecheck, 403 Vitest tests in 72 files, 91 Chromium end-to-end checks in both development and root-path production preview, and three focused Chromium checks on the production domain. Cloudflare Pages Production deployment `033178a0-ab9c-425c-911f-18402719eb28` is live at [the topic page](https://mathphysics-3d.pages.dev/#/topic/junior-refraction). Automated checks do not replace real-device, screen-reader, or subject-matter review.

## Previous batch: plane-mirror image relations
The previous `junior-plane-mirror-image` topic remains `draft` with `lastReviewed=null`. It models an ideal plane mirror and an upright object in front of it, using `dᵢ=dₒ` and `hᵢ=hₒ`; the image is upright, equal in size, virtual, and behind the mirror. The animation keeps real reflected rays in front of the mirror and uses backward extensions to locate the virtual image. Defaults are `dₒ=1.5 m` and `hₒ=1.0 m`; exercises answer `2`, `1.2`, and `0.75`. Curved mirrors, lenses, field of view, intensity, mirror imperfections, 3D observer position, and “left-right reversal” claims are outside scope. Method references: [OpenStax College Physics 2e §25.7](https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors) and [OpenStax Physics §16.1](https://openstax.org/books/physics/pages/16-1-reflection).

The batch passed strict typecheck, 421 Vitest tests in 74 files, 94 Chromium end-to-end checks in both development and root-path production preview, and three focused production-site checks. The root-path build succeeded with a 612.95 kB entry bundle (185.63 kB gzip) and a 5.44 kB plane-mirror animation chunk (1.96 kB gzip). Cloudflare Pages Production deployment `33f70a37-cb32-46b0-aae3-bb4fb7d4d78e` is live at [the topic page](https://mathphysics-3d.pages.dev/#/topic/junior-plane-mirror-image). Automated checks do not replace real-device, screen-reader, or subject-matter review.
## Static-site deployment

The app uses hash routes such as `/#/topic/<id>`. The official Cloudflare Pages site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev); root builds require `VITE_BASE_PATH=/`, while the default `/MathPhysics-3D/` base is for GitHub Pages. The latest fixed-pulley topic is live in Production under deployment `49fd35c2-38f9-4d3f-8935-322ce37a2462` from source commit `a5ad479100999746ac26f1fe5f8d0d271308dc08` on public `main` ([deployment alias](https://49fd35c2.mathphysics-3d.pages.dev), [official topic page](https://mathphysics-3d.pages.dev/#/topic/junior-fixed-pulley)). The official domain and alias each passed three focused Chromium checks for homepage counts 69/34, draft status, default and adjusted readouts, three exercises, hash-route deep links, the 320px layout, and reload restoration. The previous sound-wave deployment is `48384af3-61c6-427d-8600-69c452c871e2`, source commit `63a4729142c885f2ca42b4bf6c4fc8bc63b21772` ([alias](https://48384af3.mathphysics-3d.pages.dev), [topic page](https://mathphysics-3d.pages.dev/#/topic/junior-sound-wave-speed-frequency-wavelength)).

## Contributing

Please read the [contribution guide](CONTRIBUTING.md). Knowledge contributions must include traceable sources, variables and units, conditions of use, textbook scope, and numerical boundaries. Automated tests are not subject-matter review; records without human review must remain `draft`.

## License

This project **does not yet have an open-source license**, and no `LICENSE` file is included. Do not assume the project is licensed under MIT or any other license. A public license will be selected only after checking permissions for the code, educational content, cited sources, and any added assets.


## 历史批次：小学平均数

- 新增 `primary-average-meaning`“平均数的意义”：非空、同单位数据的平均数为 `平均数=总和/数据个数`。项目现有 35 条结构化记录，其中 19 条小学数学；本条为 `draft`，`lastReviewed=null`。
- 动画使用 4 个整数数据 `0–20`，默认 `2、4、6、8`，按播放进度逐渐均分；练习答案为 `5、6、7.5`。这些是教学示例，不是一般定义的限制。
- 方法参考 [OpenStax Prealgebra 2e §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability) 与 [TI Mean as Fair Share](https://education.ti.com/en/building-concepts/activities/statistics/sequence1/mean-as-fair-share)。教育部 PDF 仅作课程背景，未核定年级映射。
- 本批已完成：严格类型检查通过；Vitest 40 个文件、241 项通过；Playwright Chromium 开发服务器 38 项、根路径生产预览 38 项通过；`VITE_BASE_PATH=/ npm run build` 成功，入口 JS 514.94 kB（gzip 157.58 kB），平均数懒加载块 3.59 kB（gzip 1.65 kB），3D 块 891.51 kB（gzip 239.44 kB）。构建保留 Zod 源码注释提示及超过 500 kB 分块警告。Cloudflare Pages Production 直接上传成功，部署 ID 为 `d5914c07-df3f-4a8b-acc2-b3226e0b8bc7`，正式站为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)；正式站 3 项 Chromium Playwright 验收通过：390px 桌面模拟首页与交互，320px 桌面模拟无横向溢出、三道练习和 Hash 刷新；覆盖草稿提示、四柱进度、默认 `20÷4=5`、参数改至 `24÷4=6` 以及播放/暂停/重置。以上为桌面 Chromium CSS 视口模拟，不等同真机/触屏/读屏验收；真机/触屏/读屏与学科审核仍未完成。

## Historical batch: Meaning of the average

Adds `primary-average-meaning`: for a non-empty set of same-unit data, `average = total / number of data points`. The project now has 35 structured records, including 19 primary-math records; this record is `draft` with `lastReviewed=null`. The animation uses four integer values from 0–20, defaulting to `2, 4, 6, 8`, and progressively shares them equally; exercise answers are `5`, `6`, and `7.5`. Method references are [OpenStax §5.5](https://openstax.org/books/prealgebra-2e/pages/5-5-averages-and-probability) and [TI Mean as Fair Share](https://education.ti.com/en/building-concepts/activities/statistics/sequence1/mean-as-fair-share). The Ministry of Education PDF is background context only and does not establish a grade mapping. Strict type checking passed; Vitest passed 40 files and 241 tests; Playwright Chromium has 38 development-server tests and 38 root-path production-preview tests passing; `VITE_BASE_PATH=/ npm run build` succeeded with entry JS 514.94 kB (gzip 157.58 kB), a 3.59 kB (gzip 1.65 kB) average lazy chunk, and a 891.51 kB (gzip 239.44 kB) 3D chunk. The Zod source-comment notice and >500 kB chunk warning remain. Cloudflare Pages Production direct upload succeeded with deployment ID `d5914c07-df3f-4a8b-acc2-b3226e0b8bc7`; the production site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Three production-site Chromium Playwright checks passed: a 390px desktop viewport simulation covered the homepage and interaction; a 320px desktop viewport simulation covered no horizontal overflow, three exercises, and hash refresh; coverage included the draft notice, four-column progress, default `20÷4=5`, changing parameters to `24÷4=6`, and play/pause/reset. These are desktop Chromium CSS-viewport simulations, not real-device, touch, or screen-reader acceptance. Real-device/touch/screen-reader and subject-matter review remain incomplete.


## 已发布批次：正三棱柱的体积、侧面积与表面积（2026-12-06）
新增 `senior-regular-triangular-prism` 与动画注册项 `regular-triangular-prism-3d`。范围限定为两个全等正三角形底面、侧棱垂直底面的正三棱柱，`s>0、h>0`；`B=√3s²/4`、`V=Bh`、`S侧=3sh`、`S全=2B+3sh`。默认 `s=4 cm、h=6 cm` 时，`B=4√3 cm²`、`V=24√3 cm³`、`S侧=72 cm²`、`S全=(72+8√3) cm²`。

动画几何已统一前后底面与柱高向量；进度 `p` 表示从底面沿柱高方向截取的高度比例，截取子棱柱体积为 `pV`，不是时间。`p=0` 时不显示子棱柱；图形为二维 SVG 标注示意，不代表真实折叠、三维测量或物理运动，也不以透明度冒充体积/面积。

主题固定为 `reviewStatus: 'draft'`、`lastReviewed: null`。参考链接：[OpenStax Contemporary Mathematics §10.7](https://openstax.org/books/contemporary-mathematics/pages/10-7-volume-and-surface-area)、[OpenStax Formula Review](https://openstax.org/books/contemporary-mathematics/pages/10-formula-review)；教育部课程背景：[教育部通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。这些链接仅作公式与课程背景参考，不声称教材映射或人工学科审核；真机触控与读屏验收仍待完成。

验证历史保留如下：全量 Vitest 初轮 **1408/1413**，另轮 **1410/1413**，随后 **1413/1413**；最终修正几何后 **244 文件、1416/1416**。严格 `typecheck` 与根路径 Production 构建通过；专项最初旧版 **2/2**，修正后独立端口现版 **4/4**。全量 Playwright 曾误连旧预览，结果 **0/552**，因测试环境错误不能称为通过；其后一次重跑卡住并中止，未得到完整结果；随后在独立 **4187** 端口全量运行时发现 22 条旧首页高中数学数量断言仍为 45（当前真实为 46），主动中止，实报 **168 通过、4 中断、382 未运行、0 失败**，不计作全量通过；该轮后已仅精确修正这 22 条断言，完整回归在独立端口重跑 **554/554 通过、0 失败**。额外桌面 Chromium 320px 视口检查：页面无横向溢出，动画区域可聚焦并用方向键横向滚动；这不是触控或读屏验收。
当前运行时结构化 topics 为 130 条、senior math 为 46 条；本条不改动历史批次统计。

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
