# 贡献指南 | Contributing

感谢你关注 MathPhysics 3D。本项目仍在分阶段建设，欢迎提交范围清晰、可验证的改进。请一次聚焦一个小主题，不要批量添加未经核验的公式或通用动画。

## 开始之前

- 先搜索现有 issue 和代码，避免重复工作；较大的改动请先开 issue 讨论。
- 保持项目现有的 React、TypeScript、Vite 和测试约定；不要提交构建输出、依赖目录、密钥或个人数据。
- 本项目目前没有指定开源许可证。提交贡献并不表示贡献者授予了未明确的额外许可；在许可证确定前，请避免提交无法确认授权的第三方材料。

## 知识内容贡献

每条知识记录应尽量包含唯一 ID、LaTeX 表达式、变量名称与单位、适用条件、推导或解释、可复算示例、参数边界、练习、关联知识、教材适用范围和可追溯来源。物理内容还应说明方向约定、量纲和理想化假设。

- 来源应支持具体主张；课程标准、教材版本与具体知识点的对应关系须分别核对。
- 不复制商业教材的整段文字、插图、扫描页面或受版权保护的动画。
- 说明演示是精确计算、近似关系还是理想化示意，避免让装饰性动画冒充实验结果。
- 自动化测试只能检查代码、数据结构和可复算边界，不能替代教师或学科专家审核。
- 未经充分来源核验和人工审核的记录必须保持 `reviewStatus: 'draft'`，且 `lastReviewed` 不应被伪填。不要为了让内容看起来完整而改成 `checked` 或 `verified`。
- 按知识点逐项扩展。请勿在一个贡献中一次性添加大量公式或动画。

## 动画与界面

动画应与所讲原理及数值模型一致，参数变化需要实时更新相关读数；优先复用现有统一动画控制器与按需加载注册表。请测试播放、暂停、重置、进度和参数边界，并关注窄屏、键盘可达性和资源清理。自动化视口测试不能替代真实设备和触控验收。

## 本地检查

```bash
npm ci
npm run typecheck
npm test
npx playwright install chromium   # 首次运行浏览器测试时
npm run test:e2e
npm run build
```

提交前请确认以上适用检查通过，并在 PR 中说明未运行的检查及原因。生产构建仍可能报告较大的按需加载 3D 分块警告；如有相关改动，请说明影响，不要隐藏或伪报结果。

## Pull Request

请使用仓库的 PR 模板，描述改动范围、验证结果和已知限制。内容变更应列出新增/修改的知识点、来源和审核状态；UI/动画变更可附说明或截图，但不要把测试截图当作人工学科审核证明。小而独立的 PR 更容易审查。

---

Thank you for your interest in MathPhysics 3D. The project is being developed incrementally. We welcome focused, verifiable contributions; please do not add large batches of unreviewed formulas or generic animations.

## Before you start

- Search existing issues and code to avoid duplicate work. Open an issue before substantial changes.
- Follow the existing React, TypeScript, Vite, and test conventions. Do not commit build output, dependencies, secrets, or personal data.
- The project has no open-source license yet. A contribution does not grant unspecified additional rights; until licensing is settled, avoid third-party material whose permissions are unclear.

## Knowledge contributions

Each topic should include a unique ID, a LaTeX expression, variable names and units, conditions of use, a derivation or explanation, reproducible examples, parameter boundaries, exercises, related topics, textbook scope, and traceable sources. Physics topics should also state sign conventions, dimensions, and idealizations.

- Sources must support the specific claims. Curriculum standards, textbook editions, and topic-level mappings need separate verification.
- Do not copy substantial text, illustrations, scanned pages, or protected animations from commercial textbooks.
- State whether a demonstration is an exact calculation, approximation, or idealized illustration; do not present decorative animation as experimental evidence.
- Automated tests can check code, data structure, and reproducible boundaries; they cannot replace teacher or subject-matter review.
- Records without adequate source verification and human review must remain `reviewStatus: 'draft'`; do not invent `lastReviewed` dates or mark them `checked` or `verified` to make them appear complete.
- Add content topic by topic. Do not add large batches of formulas or animations in one contribution.

## Animation and interface

Animations should match the underlying principle and numerical model, with relevant readings updated when parameters change. Prefer the shared animation controller and lazy-loading registry. Test play, pause, reset, progress, and parameter boundaries; consider narrow screens, keyboard access, and resource cleanup. Automated viewport tests do not replace real-device or touch testing.

## Local checks

```bash
npm ci
npm run typecheck
npm test
npx playwright install chromium   # first run of browser tests
npm run test:e2e
npm run build
```

Before submitting, confirm applicable checks pass and explain any checks not run. The production build may still report a large lazy-loaded 3D chunk; describe its impact rather than hiding or misreporting it.

## Pull requests

Use the repository PR template and describe the scope, validation, and known limitations. For content changes, list affected topics, sources, and review states. For UI or animation changes, screenshots may help, but test screenshots are not proof of subject-matter review. Small, independent PRs are easier to review.
