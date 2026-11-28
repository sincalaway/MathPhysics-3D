# MathPhysics 3D

**中小学数学物理动态公式可视化百科**，通过交互式图形和动画辅助学习数学与物理概念。项目按阶段逐步建设，不会一次性批量生成全部公式或动画。

## 项目状态

阶段一工程基础已完成；阶段二至七持续分批推进，已实现若干代表性数学、物理主题以及搜索、学习状态和键盘体验改进。现有 23 条结构化知识记录，其中小学数学 7 条；全部仍为 `draft`，没有任何条目完成教师或学科专家审核。课程覆盖、教材映射、真实移动设备与读屏验收仍不完整。本轮只新增“圆周长与直径的关系”一条小学数学草稿，围绕 `C=πd=2πr` 增加参数化演示、条件说明、推导、练习和可追溯来源。新构建已更新至现有 [Cloudflare Pages 站点](https://mathphysics-3d.pages.dev)，并验证首页、圆周长详情、参数交互与练习答题反馈。GitHub `origin` 已配置，本轮未提交或推送代码。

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

应用使用 Hash 路由，详情链接形如 `/#/topic/<id>`。线上已有 Cloudflare Pages 站点：[mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev)。该域名根路径构建需要设置 `VITE_BASE_PATH=/`，例如 `VITE_BASE_PATH=/ npm run build`；默认生产基路径 `/MathPhysics-3D/` 适用于 GitHub Pages。Cloudflare 站点通过直接上传构建产物更新，不会随本地代码自动同步。

## 贡献

请先阅读[贡献指南](CONTRIBUTING.md)。尤其是知识内容：需记录可追溯来源、变量和单位、适用条件、教材范围及数值边界；自动化测试不等同于学科审核，未经人工核验的记录必须继续保持 `draft`。

## 许可

本项目当前**尚未指定开源许可证**，仓库中也没有 `LICENSE` 文件。请勿将本项目视为已按 MIT 或其他许可证授权；代码、知识内容、引用来源与可能新增的素材许可核验完成后，再确定公开许可。

---

# MathPhysics 3D (English)

An interactive mathematics and physics visualization encyclopedia for primary and secondary education. The project is developed in stages; formulas and animations are not generated in bulk.

## Project status

Stage 1 engineering foundations are complete. Stages 2–7 are progressing incrementally, with representative mathematics and physics topics plus search, local learning-state, and keyboard-accessibility improvements. There are 23 structured knowledge records, including 7 primary-math topics; all remain `draft`, and none has received teacher or subject-matter expert approval. Curriculum coverage, textbook mapping, and real-device and screen-reader validation are incomplete. This task adds only one primary-math draft, “Circle Circumference and Its Relationship to Diameter,” with a parameterized `C=πd=2πr` demonstration, conditions, derivation, exercise, and traceable source. The new build has been deployed to the existing [Cloudflare Pages site](https://mathphysics-3d.pages.dev); the homepage, circumference detail, parameter interaction, and exercise feedback have been checked online. A GitHub `origin` is configured; no code was committed or pushed in this task.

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

The app uses hash-based routes, with topic links such as `/#/topic/<id>`. The existing Cloudflare Pages site is [mathphysics-3d.pages.dev](https://mathphysics-3d.pages.dev). Builds for that domain root must use `VITE_BASE_PATH=/`, for example `VITE_BASE_PATH=/ npm run build`; the default `/MathPhysics-3D/` base is for GitHub Pages. The Cloudflare site is updated by directly uploading build output and does not automatically sync local code.

## Contributing

Please read the [contribution guide](CONTRIBUTING.md). Knowledge contributions must include traceable sources, variables and units, conditions of use, textbook scope, and numerical boundaries. Automated tests are not subject-matter review; records without human review must remain `draft`.

## License

This project **does not yet have an open-source license**, and no `LICENSE` file is included. Do not assume the project is licensed under MIT or any other license. A public license will be selected only after checking permissions for the code, educational content, cited sources, and any added assets.
