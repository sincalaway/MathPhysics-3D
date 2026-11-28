## 项目状态

阶段一工程基础已完成；阶段二至七持续分批推进。当前有 31 条结构化知识记录，其中小学数学 14 条、初中数学 4 条；全部仍为 `draft`，尚未经过教师或学科专家审核。小数位值与加减法条目提供了有明确上限的位值示例，不代表已覆盖全部小数运算。比主题限定同单位红球 `a=0–12`、蓝球 `b=1–12`，按红:蓝保序约分并计算比值；默认 `6:4=3:2`、`3/2=1.5`，不表示一般比、比例方程或异单位比率已开发。“求一个数量的百分之几”（`primary-percent-of-quantity`）按整体量×p/100 求部分量，演示整体 10–100 与 0–100%（步长均为 10），默认 `60×30%=18`。“一个数是另一个数的百分之几”（`primary-percent-rate`）按 `p%=A/N×100%` 求率，要求 A、N 同单位且 A≥0、N>0；动画参数 N=50–100、A=0–200（步长均为 10），显示 0–400%，默认 `40/60=2/3≈66.67%`，并含超过 100% 的例子；滑块范围不限制公式。两条均有专属 SVG 动画和三道练习，继续保持草稿。课程覆盖、教材映射、真实移动设备与读屏验收仍不完整。正式站点：[Cloudflare Pages](https://mathphysics-3d.pages.dev)。

比主题历史自动化验证（2026-11-28）：`npm run typecheck` 通过；Vitest 26 个文件、139 项通过；Playwright 开发服务器和根路径生产预览各 18 项通过。上一批“求一个数量的百分之几”历史结果为 Vitest 30 个文件、176 项通过，Playwright 两个环境各 21 项通过；根路径入口 489.89 kB（gzip 151.33 kB），动画块 4.26 kB（gzip 1.87 kB），deployment ID `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。当前“百分率”批次：类型检查通过，Vitest 32 个文件、187 项通过，Playwright 开发服务器和根路径生产预览各 23 项通过；根路径入口 493.98 kB（gzip 152.31 kB），新增动画块 5.72 kB（gzip 2.39 kB）。构建仍有 Zod 依赖源码注释提示及长方体 3D 分块 891.07 kB（gzip 239.29 kB）的体积警告。自动化和构建结果不等同教师或学科审核。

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

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。线上已有 Cloudflare Pages 站点：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。该域名根路径构建需要设置 `VITE_BASE_PATH=/`，例如 `VITE_BASE_PATH=/ npm run build`；默认生产基路径 `/MathPhysics-3D/` 适用于 GitHub Pages。Cloudflare 站点通过直接上传构建产物更新，不会随本地代码自动同步。本批“一个数是另一个数的百分之几”已部署并在线抽查，deployment ID 为 `ba4bf8fc-da30-44ba-b56f-ca8ef4d4be35`；首页显示 31 条、其中 14 条小学数学，详情的草稿标记、公式、默认约 66.67%、0% 和 400% 端点及一道练习反馈已核验。上一批“求一个数量的百分之几”的历史 deployment ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。已有验证不代表真实移动设备、读屏或学科审核。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 engineering foundations are complete; stages 2–7 continue incrementally. There are 31 structured records, including 14 primary-math and 4 junior-math topics; all remain `draft` pending teacher or subject-matter expert review. Decimal place-value and arithmetic topics are bounded examples, not general decimal calculators. The ratio topic is limited to same-unit integer counts with red balls a=0–12 and blue balls b=1–12; it preserves red:blue order, reduces to lowest terms, and computes a÷b. The default is 6:4=3:2 with ratio value 3/2=1.5; it does not claim general ratios, proportion equations, or unlike-unit rates are developed. “Find what percent of a quantity” (`primary-percent-of-quantity`) uses part = whole × p/100 with a stepwise 10-group SVG; the animation uses whole values 10–100 and p=0–100% by 10, defaulting to 60×30%=18. The new “what percent is one number of another” topic (`primary-percent-rate`) uses `p%=A/N×100%` for same-unit nonnegative quantities and N>0. Its SVG ranges from N=50–100 and A=0–200 (steps of 10), displaying 0–400%; default `40/60=2/3≈66.67%`, and examples include a rate above 100%. These controls do not limit the formula. Each percentage topic has a dedicated SVG and three exercises; both remain drafts. Curriculum coverage, textbook mapping, real-device and screen-reader validation remain incomplete. The production site is hosted on [Cloudflare Pages](https://mathphysics-3d.pages.dev).

Historical ratio-batch automated verification (2026-11-28): `npm run typecheck` passes; Vitest passes 139 tests across 26 files; Playwright passes 18 tests against the development server and 18 against the root-path production preview. The previous “find what percent of a quantity” batch passed 176 Vitest tests across 30 files and 21 Playwright tests in each environment; its root entry was 489.89 kB (151.33 kB gzip), and its lazy animation chunk was 4.26 kB (1.87 kB gzip). For the current percent-rate batch, typechecking passes, Vitest passes 187 tests across 32 files, and Playwright passes 23 tests each against the development server and root-path production preview. The root entry is 493.98 kB (152.31 kB gzip); the new lazy animation chunk is 5.72 kB (2.39 kB gzip). The build still reports the Zod dependency source-comment notice and the 891.07 kB cuboid 3D chunk (239.29 kB gzip) size warning. These are automated/build results, not teacher or subject-matter review. All records remain `draft`.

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

The app uses hash-based routes, with topic links such as `/#/topic/<id>`. The existing Cloudflare Pages site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Builds for that domain root must use `VITE_BASE_PATH=/`, for example `VITE_BASE_PATH=/ npm run build`; the default `/MathPhysics-3D/` base is for GitHub Pages. The current percent-rate batch was deployed and spot-checked online; deployment ID `ba4bf8fc-da30-44ba-b56f-ca8ef4d4be35`. The previous percent-of-quantity deployment ID was `4324ea91-8d6e-41b5-a76a-8ab2d7923340`. The Cloudflare site is updated by directly uploading build output and does not automatically sync local code; online verification is not real-device, screen-reader, or subject-matter review.

## Contributing

Please read the [contribution guide](CONTRIBUTING.md). Knowledge contributions must include traceable sources, variables and units, conditions of use, textbook scope, and numerical boundaries. Automated tests are not subject-matter review; records without human review must remain `draft`.

## License

This project **does not yet have an open-source license**, and no `LICENSE` file is included. Do not assume the project is licensed under MIT or any other license. A public license will be selected only after checking permissions for the code, educational content, cited sources, and any added assets.
