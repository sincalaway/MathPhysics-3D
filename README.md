## 项目状态

阶段一工程基础已完成；阶段二至七持续分批推进。当前有 43 条结构化知识记录：小学数学 23、初中数学 4、高中数学 2、初中物理 8、高中物理 6；工程演示 0 条。当前批次新增 `junior-mechanical-work`，标题为“恒力与直线位移同向时的机械功”，限定单个恒力、`F≥0`、`s≥0`，二者非零时力与直线位移同向，使用 `W=Fs`；含参数化 SVG、推导、示例和三道练习。所有记录仍为 `draft`，新增记录 `lastReviewed=null`；教材映射及教师/学科审核未完成。

本批验证：严格类型检查通过；Vitest 53 个文件、301 项通过；Chromium 开发服务器、根路径生产预览及正式域名各 64 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 557.76 kB（gzip 170.45 kB），机械功动画懒加载块 3.87 kB（gzip 1.87 kB）；仍有 Zod 依赖注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）警告。正式站 Production 部署 ID `da2f32c3-b82c-4d8b-af6c-d072e1468836`；桌面视口模拟不等同真机触屏或读屏验收。

上一批（液体压强）本地验证：严格类型检查通过；Vitest 51 个文件、290 项通过；Chromium 开发服务器和根路径生产预览各 58 项通过；`VITE_BASE_PATH=/ npm run build` 成功。入口 JS 548.82 kB（gzip 167.59 kB），压强动画懒加载块 5.35 kB（gzip 1.89 kB）；仍有 Zod 依赖注释提示及长方体 3D 分块 891.51 kB（gzip 239.44 kB）警告。已部署 Cloudflare Pages 正式站（部署 ID `4fcdf514-3e9d-4670-adf0-4a8d88cd961c`），正式域名 Chromium 浏览器验收 58 项通过；桌面窄屏模拟不等于真机触控或读屏，记录保持 `draft`、`lastReviewed=null`。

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

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。Cloudflare Pages 正式站为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，该域名根路径构建和预览都需设置 `VITE_BASE_PATH=/`；默认 `/MathPhysics-3D/` 基路径适用于 GitHub Pages。站点通过直接上传构建产物更新，不会随本地代码自动同步；当前机械功批次部署与线上验收状态见开发路线图。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 foundations are complete; stages 2–7 continue incrementally. The project now has 43 structured records: 23 primary math, 4 junior math, 2 senior math, 8 junior physics, and 6 senior physics; there are no separate engineering-demo records. The current batch adds `junior-mechanical-work`, “Mechanical Work When a Constant Force Is Along the Straight-Line Displacement,” limited to one constant force with `F≥0` and `s≥0`; when both are nonzero, force and displacement point in the same direction, and `W=Fs`. It includes an interactive SVG, derivation, example, and three exercises. All records remain `draft`; the new record has `lastReviewed=null`, and textbook mapping and subject-matter review remain pending.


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

## Current batch status

The current `junior-mechanical-work` topic remains `draft` with `lastReviewed=null`. It models one constant force with `F≥0` and a straight-line displacement `s≥0`; when both are nonzero, the force and displacement point in the same direction, so `W=Fs`. A zero force or zero displacement gives `0 J`. The animation ranges are `F=0–50 N` in 5 N steps and target displacement `0–10 m` in 1 m steps; the default is `20 N` and `5 m`, giving `100 J`. Progress is displacement percentage, not time or dynamics; zero target displacement has coincident start/end points; the drawing is normalized by total displacement rather than a common scale. The three exercise answers are `48`, `0`, and `500`. `1 J=1 N·m`, but this unit notation must not be confused with torque; the batch does not extend to non-collinear forces, variable force, power, or net work. OpenStax [College Physics 2e §7.1](https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition) is a method reference, not China-specific grade mapping or expert approval. Strict type checking and 301 unit tests passed; Chromium development, root-path production preview, and production-site suites each passed 64 tests. Production deployment ID: `da2f32c3-b82c-4d8b-af6c-d072e1468836`. Desktop viewport simulations do not replace real-device, touch, or screen-reader checks.

## Static-site deployment

The app uses hash routes such as `/#/topic/<id>`. The production site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Build for the domain root with `VITE_BASE_PATH=/ npm run build`; the default `/MathPhysics-3D/` base is for GitHub Pages. The site is updated by direct upload, not automatically from local code. Current-batch deployment status and online checks are recorded in the roadmap.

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
