# 工程架构说明

## 技术分层

- **应用层**：React + TypeScript + Vite；严格模式检查。`src/App.tsx` 使用 `HashRouter` 与参数化详情路由，知识详情页通过 `React.lazy` 和 `Suspense` 在进入时加载。
- **页面和组件**：`src/pages/` 管理首页、学段目录与详情页；`src/components/` 管理共享导航、公式、统一动画控制器和可提交练习卡。`FormulaView` 动态导入 KaTeX JavaScript；首页列表的 `DeferredFormulaPreview` 用 `IntersectionObserver` 在距可视区 160 px 内延迟挂载公式，浏览器不支持时直接显示。
- **知识数据**：阶段一保留的工程示例位于 `src/data/topics.ts`；小学数学内容及一至六年级参考目录位于 `src/data/primary-math/`，现有 6 条草稿，含“小数在数轴上的位置”和“圆面积公式动态推导”；初中数学内容及七至九年级参考目录位于 `src/data/junior-math/`。一次函数条目从工程示例整理为初中课程内容，保留原 ID 和图像组件。
- **数据验证**：`src/types/topic.ts` 通过 Zod 校验知识点、参数范围、来源、审核状态和基础练习字段。来源与教材适用范围独立记录；没有完成来源与学科审核的记录保持 `draft`。
- **搜索与计算**：搜索位于 `src/lib/search.ts`，支持标题、章节、年级、公式、变量和课程标签；纯计算函数位于 `src/lib/physics.ts`，可独立测试。
- **动画**：`src/animations/registry.ts` 将工程演示、小学、初中及高中专属动画映射到 `React.lazy` 模块；小数数轴作为独立懒加载 SVG 模块，参数限制为 0.1–1.9、步长 0.1，展示 0–2 的十分位刻度；圆面积模块显示扇形等分与交错拼合，半径范围 2–6 cm、扇形数 8–64 且为偶数，实时计算弦长估值 `nr sin(π/n)` 与有限分割的顶点间高度 `r cos(π/n)` 并展示其趋近关系。组件接收统一的参数、进度和画质属性；新增内容按知识模型计算，不用通用装饰效果替代。宽幅图形外层可聚焦，并通过左右方向键横向查看。
- **本地状态**：`src/stores/uiStore.ts` 以 Zustand `persist` 保存主题偏好；`src/stores/learningStore.ts` 以独立的版本号 `1` 本地保存收藏 ID 与已学完 ID。二者不上传服务端，知识内容本身不随学习状态修改。
- **样式**：`src/styles.css` 使用 CSS 变量实现亮/暗主题和响应式排版；小学和初中目录、动画与练习界面沿用同一主题系统。

## 路由与部署路径

采用 Hash 路由，标准详情链接为 `/#/topic/<id>`。线上对照发现旧的普通 `/topic/<id>` 路径会回到首页；`src/App.tsx` 现于挂载 `HashRouter` 前将此类路径规范为对应 Hash 详情路由。`vite.config.ts` 默认生产资源基路径仍为 `/MathPhysics-3D/`，适用于 GitHub Pages；当前 Cloudflare Pages 根域部署须用 `VITE_BASE_PATH=/` 构建。现有站点为 `https://mathphysics-3d.pages.dev`，本地构建通过根路径生产预览测试；新构建发布状态由路线图记录。

## 数据与动画约定

每条知识记录包含唯一 ID、LaTeX、变量/单位、适用条件、推导、参数边界、示例、练习、相关知识、教材范围、来源及审核状态。动画从记录的注册类型按需加载；参数读数由组件中的公式模型计算。首页公式仅在接近视口后挂载 KaTeX 渲染器，缺少 `IntersectionObserver` 时采用直接渲染回退。小学目录依据课程标准学段建立参考导航；初中目录按七至九年级常见教材编排建立参考入口，并标注为第四学段。两者的具体年级和顺序都不能据此声称全国教材统一。

## 检查策略

Vitest 覆盖数据 Schema、年级目录、关联链接、搜索、关键计算、动画读数、练习答题和应用路由；阶段七补充版本化学习状态写入、收藏/已学完切换、首页状态筛选与进度显示，以及 `IntersectionObserver` 延迟挂载回归测试。本轮 Vitest 为 19 个测试文件、76 项通过。

Playwright 浏览器用例位于 `e2e/phase-seven.pw.ts` 和 `e2e/next-content.pw.ts`，由 `playwright.config.ts` 限定匹配 `.pw.ts`，避免被 Vitest 收集；运行入口为 `npm run test:e2e`。本轮 12 项 Chromium 测试覆盖首页 320、360、375、390、430、768、1024 CSS px 视口的页面级横向溢出，以及 Skip link、Ctrl+K 搜索、键盘交互、宽图横向滚动、数轴条目的普通路径兼容、参数、播放及练习和圆面积的参数、读数与练习。当前环境使用系统 Chromium 的复现命令为 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e -- --workers=1`；生产预览须以 `VITE_BASE_PATH=/` 启动，测试结果不等同真机、触控或读屏验收。

本轮浏览器检查确认 Hash 深链可用，修复普通 `/topic/<id>` 路径的归一化；同时保留此前修复的 Skip link 与 HashRouter 冲突处理（现为原地聚焦主要内容）和宽图区域方向键横向滚动。上述 Playwright 结果只说明桌面 Chromium 中设置 CSS 视口时这些浏览器用例通过，不是实际手机、触屏手势、屏幕阅读器或真实 GPU/低性能设备验收；也不能代替教材核验、公式学科审核或教师审核。

`npm run typecheck`、`npm test`、生产预览下的 `npm run test:e2e` 和 `VITE_BASE_PATH=/ npm run build` 均通过。根路径生产入口 JS 为 454.99 KB（gzip 141.59 KB），详情路由 19.40 KB（gzip 5.94 KB），KaTeX JS 262.11 KB（gzip 77.96 KB），圆面积动画块 4.76 KB（gzip 2.19 KB）、数轴动画块 2.37 KB（gzip 1.24 KB）；长方体 3D 分块 891.07 KB（gzip 239.29 KB），仍按需加载。`dist` 约 3.0 MB；构建仍提示 Zod 依赖源码注释问题和超过 500 KB 的 3D 分块警告。
