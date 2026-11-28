# MathPhysics 3D

**中小学数学物理动态公式可视化百科**，通过交互式图形和动画辅助学习数学与物理概念。项目按阶段逐步建设，不会一次性批量生成全部公式或动画。

## 项目状态

阶段一工程基础已完成；阶段二至七持续分批推进。当前有 30 条结构化知识记录，其中小学数学 13 条、初中数学 4 条；全部仍为 `draft`，尚未经过教师或学科专家审核。“小数的位值与百分之一”用十分位、百分位滑块和百分格解释 `x=a/10+b/100`，模型范围为 0.00–0.99；“小数加法中的数位对齐与进位”使用整数百分之一模型计算两个 0.00–0.99 加数，演示小数点对齐、逐列加法和跨位进位，结果保留两位小数。“小数减法中的数位对齐与退位”把两个 0.00–0.99 的两位小数换算为整数百分之一相减，演示百分位不足时将 1 个十分之一换成 10 个百分之一；范围要求被减数不小于减数，不含负差、借整个位或非零整数部分。这些是边界明确的示例，并不代表已覆盖全部小数运算。新增“比的意义与比值”仅登记为小学数学 draft，限定红球 a=0–12、蓝球 b=1–12 的同单位整数计数，按红:蓝顺序化为最简整数比并计算 a÷b；默认 6:4=3:2、比值为 3/2=1.5，不表示一般比、比例方程或异单位比率已开发。本批登记“求一个数量的百分之几”（`primary-percent-of-quantity`）：公式为“部分量=整体量×p/100”；独立 SVG 将整体均分 10 组，整体量取 10–100（步长 10），p 取 0–100%（步长 10），默认 60×30%=18，进度逐步选择部分。动画范围仅为举例，不限制百分数或公式；80×25%=20 仅作动画范围外的计算例。练习为 60×30%=18、80×25%=20、70×0%=0。课程覆盖、教材映射、真实移动设备与读屏验收仍不完整。正式站点：[Cloudflare Pages](https://mathphysics-3d.pages.dev)。

比主题历史自动化验证（2026-11-28）：`npm run typecheck` 通过；Vitest 26 个文件、139 项通过；Playwright 开发服务器和根路径生产预览各 18 项通过；`VITE_BASE_PATH=/ npm run build` 成功。根路径生产构建入口 JS 为 481.40 kB（gzip 149.06 kB），比动画新增懒加载块为 5.82 kB（gzip 2.22 kB）。构建仍有 Zod 依赖源码注释提示，以及长方体 3D 分块 891.07 kB（gzip 239.29 kB）的体积警告。以上均为自动化/构建结果，不是教师或学科专家审核；全部记录仍为 `draft`。本批验证：类型检查通过，Vitest 30 个文件、176 项通过，Playwright 开发服务器和根路径生产预览各 21 项通过，根路径生产构建成功。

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

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。线上已有 Cloudflare Pages 站点：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。该域名根路径构建需要设置 `VITE_BASE_PATH=/`，例如 `VITE_BASE_PATH=/ npm run build`；默认生产基路径 `/MathPhysics-3D/` 适用于 GitHub Pages。Cloudflare 站点通过直接上传构建产物更新，不会随本地代码自动同步。本批已成功部署并在线核验“求一个数量的百分之几”主题；该验证不代表真实移动设备、读屏或学科审核。Cloudflare deployment ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 engineering foundations are complete; stages 2–7 continue incrementally. There are 30 structured records, including 13 primary-math and 4 junior-math topics; all remain `draft` pending teacher or subject-matter expert review. The decimal place-value topic uses a 100-cell grid and tenths/hundredths controls in the limited range 0.00–0.99. The decimal-addition topic uses integer hundredths to add two operands from 0.00 to 0.99, showing aligned decimal points, column addition, carries, and a two-decimal-place result. The decimal-subtraction topic converts two two-decimal-place values from 0.00 to 0.99 to integer hundredths, demonstrating a borrow of one tenth as ten hundredths when needed; the minuend must be at least the subtrahend. Negative results, borrowing from a whole-number place, and nonzero integer parts are outside this model. These bounded examples do not cover general decimal arithmetic. The newly registered “meaning of ratio and ratio value” topic is a primary-math draft limited to same-unit integer counts with red balls a=0–12 and blue balls b=1–12; it preserves red:blue order, reduces to lowest terms, and computes a÷b. The default is 6:4=3:2 with ratio value 3/2=1.5; it does not claim general ratios, proportion equations, or unlike-unit rates are developed. The newly registered “find what percent of a quantity” draft (`primary-percent-of-quantity`) uses part = whole × p/100. Its independent SVG divides the whole into 10 groups; whole values use 10–100 by 10 and p uses 0–100% by 10, defaulting to 60×30%=18, with progress selecting the part step by step. The animation range is illustrative, not a limit on percentages or the formula; 80×25%=20 is a calculation-only example outside that range. Exercises are 60×30%=18, 80×25%=20, and 70×0%=0. Curriculum coverage, textbook mapping, real-device and screen-reader validation remain incomplete. The production site is hosted on [Cloudflare Pages](https://mathphysics-3d.pages.dev).

Historical ratio-batch automated verification (2026-11-28): `npm run typecheck` passes; Vitest passes 139 tests across 26 files; Playwright passes 18 tests against the development server and 18 against the root-path production preview; `VITE_BASE_PATH=/ npm run build` succeeds. The root-path production entry is 481.40 kB (149.06 kB gzip), and the newly added ratio-animation lazy chunk is 5.82 kB (2.22 kB gzip). The build still reports the Zod dependency source-comment notice and the 891.07 kB cuboid 3D chunk (239.29 kB gzip) size warning. These are automated/build results, not teacher or subject-matter review. All records remain `draft`. For the current batch, typechecking passes, Vitest passes 176 tests in 30 files, Playwright passes 21 tests each against development and root-path production preview, and the root-path production build succeeds.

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

## Static-site deployment

The app uses hash-based routes, with topic links such as `/#/topic/<id>`. The existing Cloudflare Pages site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Builds for that domain root must use `VITE_BASE_PATH=/`, for example `VITE_BASE_PATH=/ npm run build`; the default `/MathPhysics-3D/` base is for GitHub Pages. The current batch was successfully deployed to the Cloudflare Pages site and verified online; deployment ID `4324ea91-8d6e-41b5-a76a-8ab2d7923340`. Earlier ratio-topic deployment and spot-checking remain historical records. The Cloudflare site is updated by directly uploading build output and does not automatically sync local code; online verification is not real-device, screen-reader, or subject-matter review.

## Contributing

Please read the [contribution guide](CONTRIBUTING.md). Knowledge contributions must include traceable sources, variables and units, conditions of use, textbook scope, and numerical boundaries. Automated tests are not subject-matter review; records without human review must remain `draft`.

## License

This project **does not yet have an open-source license**, and no `LICENSE` file is included. Do not assume the project is licensed under MIT or any other license. A public license will be selected only after checking permissions for the code, educational content, cited sources, and any added assets.
