## 项目状态

阶段一工程基础已完成；阶段二至七持续分批推进。当前有 32 条结构化知识记录，其中小学数学 15 条、初中数学 4 条；全部仍为 `draft`，尚未经过教师或学科专家审核。小数位值与加减法条目提供了有明确上限的位值示例，不代表已覆盖全部小数运算。比主题限定同单位红球 `a=0–12`、蓝球 `b=1–12`，按红:蓝保序约分并计算比值；默认 `6:4=3:2`、`3/2=1.5`，不表示一般比、比例方程或异单位比率已开发。“求一个数量的百分之几”（`primary-percent-of-quantity`）按整体量×p/100 求部分量，演示整体 10–100 与 0–100%（步长均为 10），默认 `60×30%=18`。历史主题“一个数是另一个数的百分之几”（`primary-percent-rate`）按 `p%=A/N×100%` 求率，要求 A、N 同单位且 A≥0、N>0；动画参数 N=50–100、A=0–200（步长均为 10），显示 0–400%，默认 `40/60=2/3≈66.67%`。当前新增“百分比增加与减少”（`primary-percent-change`）针对同单位原量 O>0、新量 N≥0，计算变化量 `|N−O|` 与变化率 `|N−O|/O×100%`，以原量为基准；动画 O=20–100、N=0–200，默认 `60→90` 增加 50%，四阶段为原量、新量、变化量、变化率，端点含 `20→200` 增加 900%、`100→0` 减少 100%、`60→60` 不变 0%。两条均为草稿。课程覆盖、教材映射、真实移动设备与读屏验收仍不完整。正式站点：[Cloudflare Pages](https://mathphysics-3d.pages.dev)。

历史比主题自动化验证（2026-11-28，非当前统计）：`npm run typecheck` 通过；Vitest 26 个文件、139 项通过；Playwright 开发服务器和根路径生产预览各 18 项通过。上一批“求一个数量的百分之几”历史结果为 Vitest 30 个文件、176 项通过，Playwright 两个环境各 21 项通过；根路径入口 489.89 kB（gzip 151.33 kB），动画块 4.26 kB（gzip 1.87 kB），deployment ID `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。上述“百分率”批次为历史快照，非当前批次；本轮类型检查通过；Vitest 34 文件、205 项通过；Playwright 开发服务器与根路径生产预览各 26 项通过，根路径生产构建成功。Cloudflare Pages 正式部署 ID `c5e58b58-c1e4-4396-aaa4-a37cd0422b50`；线上在 390px Chromium 视口核验首页 32 条/小学 15 条、草稿、默认 50%、900%/100%/0% 边界、四阶段、三道练习和深链刷新。自动化验收不代表真机、触屏、读屏或学科审核。构建仍有 Zod 依赖源码注释提示及长方体 3D 分块 891.07 kB（gzip 239.29 kB）的体积警告。自动化和构建结果不等同教师或学科审核。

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

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。线上已有 Cloudflare Pages 站点：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。该域名根路径构建需要设置 `VITE_BASE_PATH=/`，例如 `VITE_BASE_PATH=/ npm run build`；默认生产基路径 `/MathPhysics-3D/` 适用于 GitHub Pages。Cloudflare 站点通过直接上传构建产物更新，不会随本地代码自动同步。上一批百分率部署记录为历史快照；本轮已完成直接上传及线上抽查，部署 ID `c5e58b58-c1e4-4396-aaa4-a37cd0422b50`。当前源码记录数为 32 条、其中 15 条小学数学；详情仍应显示草稿标记。上一批“求一个数量的百分之几”的历史 deployment ID 为 `4324ea91-8d6e-41b5-a76a-8ab2d7923340`。已有验证不代表真实移动设备、读屏或学科审核。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 engineering foundations are complete; stages 2–7 continue incrementally. There are 32 structured records, including 15 primary-math and 4 junior-math topics; all remain `draft` pending teacher or subject-matter expert review. Decimal place-value and arithmetic topics are bounded examples, not general decimal calculators. The ratio topic is limited to same-unit integer counts with red balls a=0–12 and blue balls b=1–12; it preserves red:blue order, reduces to lowest terms, and computes a÷b. The default is 6:4=3:2 with ratio value 3/2=1.5; it does not claim general ratios, proportion equations, or unlike-unit rates are developed. “Find what percent of a quantity” (`primary-percent-of-quantity`) uses part = whole × p/100 with a stepwise 10-group SVG; the animation uses whole values 10–100 and p=0–100% by 10, defaulting to 60×30%=18. The historical “what percent is one number of another” topic (`primary-percent-rate`) uses `p%=A/N×100%` for same-unit nonnegative quantities and N>0. Its SVG ranges from N=50–100 and A=0–200 (steps of 10), displaying 0–400%; default `40/60=2/3≈66.67%`, and examples include a rate above 100%. The current “percentage increase and decrease” topic (`primary-percent-change`) uses original amount O>0 and new amount N≥0 in the same unit: change `|N−O|`, rate `|N−O|/O×100%`, always based on O. Its SVG ranges from O=20–100 and N=0–200 (steps of 10), default `60→90` = 50% increase, with examples `20→200` = 900% increase, `100→0` = 100% decrease, and `60→60` = 0% unchanged. Each percentage topic has a dedicated SVG and exercises; all remain drafts. Curriculum coverage, textbook mapping, real-device and screen-reader validation remain incomplete. The production site is hosted on [Cloudflare Pages](https://mathphysics-3d.pages.dev).

Historical ratio-batch automated verification (2026-11-28): `npm run typecheck` passes; Vitest passes 139 tests across 26 files; Playwright passes 18 tests against the development server and 18 against the root-path production preview. The previous “find what percent of a quantity” batch passed 176 Vitest tests across 30 files and 21 Playwright tests in each environment; its root entry was 489.89 kB (151.33 kB gzip), and its lazy animation chunk was 4.26 kB (1.87 kB gzip). The historical percent-rate verification record is retained separately from the current percentage-change batch; no current-batch test or build result is recorded here. The build still reports the Zod dependency source-comment notice and the 891.07 kB cuboid 3D chunk (239.29 kB gzip) size warning. These are automated/build results, not teacher or subject-matter review. All records remain `draft`.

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

The app uses hash-based routes, with topic links such as `/#/topic/<id>`. The existing Cloudflare Pages site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Builds for that domain root must use `VITE_BASE_PATH=/`, for example `VITE_BASE_PATH=/ npm run build`; the default `/MathPhysics-3D/` base is for GitHub Pages. The percent-rate deployment mentioned in earlier project history is a historical snapshot; this percentage-change round has not been deployed and has no deployment result. The previous percent-of-quantity deployment ID was `4324ea91-8d6e-41b5-a76a-8ab2d7923340`. The Cloudflare site is updated by directly uploading build output and does not automatically sync local code; online verification is not real-device, screen-reader, or subject-matter review.

## Contributing

Please read the [contribution guide](CONTRIBUTING.md). Knowledge contributions must include traceable sources, variables and units, conditions of use, textbook scope, and numerical boundaries. Automated tests are not subject-matter review; records without human review must remain `draft`.

## License

This project **does not yet have an open-source license**, and no `LICENSE` file is included. Do not assume the project is licensed under MIT or any other license. A public license will be selected only after checking permissions for the code, educational content, cited sources, and any added assets.
