## 项目状态

阶段一工程基础已完成；阶段二至七持续分批推进。当前有 33 条结构化知识记录，其中小学数学 16 条、初中数学 4 条；全部仍为 `draft`，尚未经过教师或学科专家审核。小数位值与加减法条目提供了有明确上限的位值示例，不代表已覆盖全部小数运算。比主题限定同单位红球 `a=0–12`、蓝球 `b=1–12`，按红:蓝保序约分并计算比值；默认 `6:4=3:2`、`3/2=1.5`，不表示一般比、比例方程或异单位比率已开发。“求一个数量的百分之几”（`primary-percent-of-quantity`）按整体量×p/100 求部分量，演示整体 10–100 与 0–100%（步长均为 10），默认 `60×30%=18`。历史主题“一个数是另一个数的百分之几”（`primary-percent-rate`）按 `p%=A/N×100%` 求率，要求 A、N 同单位且 A≥0、N>0；动画参数 N=50–100、A=0–200（步长均为 10），显示 0–400%，默认 `40/60=2/3≈66.67%`。历史批次“百分比增加与减少”（`primary-percent-change`）针对同单位原量 O>0、新量 N≥0，计算变化量 `|N−O|` 与变化率 `|N−O|/O×100%`，以原量为基准；动画 O=20–100、N=0–200，默认 `60→90` 增加 50%，四阶段为原量、新量、变化量、变化率，端点含 `20→200` 增加 900%、`100→0` 减少 100%、`60→60` 不变 0%。当前新增“已知百分率与比较量求基准量”（`primary-whole-from-percent`）使用 `N=A/(p/100)=100A/p`；要求同单位连续量 A>0、p>0、N>0，p>100% 合法且不称真子集。新条目默认 30kg÷50%=60kg，动画 A=10–100、p=10–200（步长 10），所有记录均为草稿。课程覆盖、教材映射、真实移动设备与读屏验收仍不完整。正式站点：[Cloudflare Pages](https://mathphysics-3d.pages.dev)。

本批验证：类型检查通过；Vitest 36 个文件、222 项通过；Playwright Chromium 在开发环境和根路径生产预览各 29 项通过，正式站新条目 3 项通过。`VITE_BASE_PATH=/ npm run build` 成功，入口 502.28 kB（gzip 154.10 kB），新动画分块 4.33 kB（gzip 1.77 kB）。构建仍有 Zod 注释提示和较大分块警告；自动化验证不等同真实设备、读屏或学科审核。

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

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。Cloudflare Pages 正式站为 [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)，该域名根路径构建需要设置 `VITE_BASE_PATH=/`；默认 `/MathPhysics-3D/` 基路径适用于 GitHub Pages。站点通过直接上传构建产物更新，不会随本地代码自动同步。本批部署 ID 为 `485a2f26-a6e9-453d-87b6-b8cb3b8a99f0`；线上首页核验为 33 条记录、16 条小学数学，新主题交互、练习、草稿标记及刷新通过浏览器测试。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 engineering foundations are complete; stages 2–7 continue incrementally. There are 33 structured records, including 16 primary-math and 4 junior-math topics; all remain `draft` pending teacher or subject-matter expert review. Decimal place-value and arithmetic topics are bounded examples, not general decimal calculators. The ratio topic is limited to same-unit integer counts with red balls a=0–12 and blue balls b=1–12; it preserves red:blue order, reduces to lowest terms, and computes a÷b. The default is 6:4=3:2 with ratio value 3/2=1.5; it does not claim general ratios, proportion equations, or unlike-unit rates are developed. “Find what percent of a quantity” (`primary-percent-of-quantity`) uses part = whole × p/100 with a stepwise 10-group SVG; the animation uses whole values 10–100 and p=0–100% by 10, defaulting to 60×30%=18. The historical “what percent is one number of another” topic (`primary-percent-rate`) uses `p%=A/N×100%` for same-unit nonnegative quantities and N>0. Its SVG ranges from N=50–100 and A=0–200 (steps of 10), displaying 0–400%; default `40/60=2/3≈66.67%`, and examples include a rate above 100%. The historical “percentage increase and decrease” topic (`primary-percent-change`) uses original amount O>0 and new amount N≥0 in the same unit: change `|N−O|`, rate `|N−O|/O×100%`, always based on O. Its SVG ranges from O=20–100 and N=0–200 (steps of 10), default `60→90` = 50% increase, with examples `20→200` = 900% increase, `100→0` = 100% decrease, and `60→60` = 0% unchanged. The new “find the base quantity from a percentage and comparison amount” uses N=100A/p for A>0 and p>0, including p>100%; its animation defaults to 30 kg ÷ 50% = 60 kg. Each percentage topic has a dedicated SVG and exercises; all remain drafts. Curriculum coverage, textbook mapping, real-device and screen-reader validation remain incomplete. The production site is hosted on [Cloudflare Pages](https://mathphysics-3d.pages.dev).

Current verification: typecheck passed; Vitest passed 222 tests across 36 files; Playwright passed 29 tests each on the development server and root-path production preview, plus three online tests for the new topic. The root build succeeded (entry 502.28 kB, gzip 154.10 kB; new lazy animation 4.33 kB, gzip 1.77 kB), with Zod comment and large-chunk warnings. Automated checks are not real-device, screen-reader, or subject-matter review.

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

The app uses hash routes such as `/#/topic/<id>`. The production site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Build for the domain root with `VITE_BASE_PATH=/ npm run build`; the default `/MathPhysics-3D/` base is for GitHub Pages. The site is updated by direct upload, not automatically from local code. The current deployment ID is `485a2f26-a6e9-453d-87b6-b8cb3b8a99f0`; online checks confirmed 33 records, 16 primary topics, and the new topic’s interaction, exercises, draft status and refresh.

## Contributing

Please read the [contribution guide](CONTRIBUTING.md). Knowledge contributions must include traceable sources, variables and units, conditions of use, textbook scope, and numerical boundaries. Automated tests are not subject-matter review; records without human review must remain `draft`.

## License

This project **does not yet have an open-source license**, and no `LICENSE` file is included. Do not assume the project is licensed under MIT or any other license. A public license will be selected only after checking permissions for the code, educational content, cited sources, and any added assets.
