# 工程架构说明

## 技术分层

- **应用层**：React + TypeScript + Vite；严格模式检查。`src/App.tsx` 使用 `HashRouter` 与参数化详情路由，知识详情页通过 `React.lazy` 和 `Suspense` 在进入时加载。
- **页面和组件**：`src/pages/` 管理首页、学段目录与详情页；`src/components/` 管理共享导航、公式、统一动画控制器和可提交练习卡。`FormulaView` 动态导入 KaTeX JavaScript；首页列表的 `DeferredFormulaPreview` 用 `IntersectionObserver` 在距可视区 160 px 内延迟挂载公式，浏览器不支持时直接显示。
- **知识数据**：阶段一保留的工程示例位于 `src/data/topics.ts`；小学数学内容及参考目录位于 `src/data/primary-math/`，现有 9 条草稿，包括小数数轴、小数位值、小数加法、圆面积与圆周长；初中数学内容及参考目录位于 `src/data/junior-math/`。一次函数条目保留原 ID 和图像组件；二次函数条目使用独立的 `QuadraticFunctionAnimation` 懒加载 SVG 组件与 `src/lib/quadratic.ts` 纯计算模型，`a=0` 分流为一次/常值函数。
- **数据验证**：`src/types/topic.ts` 通过 Zod 校验知识点、参数范围、来源、审核状态和基础练习字段。来源与教材适用范围独立记录；没有完成来源与学科审核的记录保持 `draft`。
- **搜索与计算**：搜索位于 `src/lib/search.ts`，支持标题、章节、年级、公式、变量和课程标签；通用纯计算函数位于 `src/lib/physics.ts`，小数加法与二次函数分别由 `src/lib/decimalAddition.ts` 和 `src/lib/quadratic.ts` 实现，均可独立测试。小数加法用整数百分之一计算，避免十进制浮点误差，并统一输出两位小数。
- **动画**：`src/animations/registry.ts` 将各知识专属动画映射到 `React.lazy` 模块；小数位值百分格以整数百分格计数，十分位和百分位各为 0–9，目标范围 0.00–0.99，整个百格表示 1。小数加法动画以竖式按列显示个位、十分位、百分位，严格对齐小数点并逐步演示进位；示例计算模型只接受两个 0.00–0.99 加数，不作为通用小数计算器。进度驱动当前步骤和读数。组件接收统一参数、进度和画质属性，不用通用装饰效果替代。宽幅图形外层可聚焦，并通过左右方向键横向查看。
- **本地状态**：`src/stores/uiStore.ts` 以 Zustand `persist` 保存主题偏好；`src/stores/learningStore.ts` 以独立的版本号 `1` 本地保存收藏 ID 与已学完 ID。二者不上传服务端，知识内容本身不随学习状态修改。
- **样式**：`src/styles.css` 使用 CSS 变量实现亮/暗主题和响应式排版；小学和初中目录、动画与练习界面沿用同一主题系统。

## 路由与部署路径

采用 Hash 路由，标准详情链接为 `/#/topic/<id>`。线上对照发现旧的普通 `/topic/<id>` 路径会回到首页；`src/App.tsx` 现于挂载 `HashRouter` 前将此类路径规范为对应 Hash 详情路由。`vite.config.ts` 默认生产资源基路径仍为 `/MathPhysics-3D/`，适用于 GitHub Pages；当前 Cloudflare Pages 根域部署须用 `VITE_BASE_PATH=/` 构建。现有站点为 `https://mathphysics-3d.pages.dev`，本地构建通过根路径生产预览测试；新构建发布状态由路线图记录。

## 数据与动画约定

每条知识记录包含唯一 ID、LaTeX、变量/单位、适用条件、推导、参数边界、示例、练习、相关知识、教材范围、来源及审核状态。动画从记录的注册类型按需加载；参数读数由组件中的公式模型计算。首页公式仅在接近视口后挂载 KaTeX 渲染器，缺少 `IntersectionObserver` 时采用直接渲染回退。小学目录依据课程标准学段建立参考导航；初中目录按七至九年级常见教材编排建立参考入口，并标注为第四学段。两者的具体年级和顺序都不能据此声称全国教材统一。

## 检查策略

Vitest 覆盖数据 Schema、年级目录、关联链接、搜索、关键计算、动画读数、练习答题和应用路由；包含学习状态、小数位值百分格与小数加法进位边界，以及公式预览延迟挂载回归测试。本轮新增二次函数计算、动画和浏览器交互边界测试；测试数量以实际运行结果为准。

Playwright 浏览器用例位于 `e2e/phase-seven.pw.ts` 和 `e2e/next-content.pw.ts`；本轮 16 项 Chromium 测试覆盖首页 320–1024 CSS px 视口、键盘交互及小数加法的入口、逐步进位、滑块端点和练习；本轮在 Vite 开发服务器与根路径生产预览上分别运行，均 16 项通过。默认配置以 Vite 开发服务器运行；生产预览需先占用 4173 端口，再运行相同命令。结果不等同真机、触控或读屏验收。

本轮浏览器检查确认 Hash 深链可用，修复普通 `/topic/<id>` 路径的归一化；同时保留此前修复的 Skip link 与 HashRouter 冲突处理（现为原地聚焦主要内容）和宽图区域方向键横向滚动。上述 Playwright 结果只说明桌面 Chromium 中设置 CSS 视口时这些浏览器用例通过，不是实际手机、触屏手势、屏幕阅读器或真实 GPU/低性能设备验收；也不能代替教材核验、公式学科审核或教师审核。

`npm run typecheck`、`npm test`（22 个测试文件、106 项）、开发服务器和根路径生产预览各 16 项 Chromium Playwright 测试，以及 `VITE_BASE_PATH=/ npm run build` 均通过。根路径生产入口 JS 为 471.10 KB（gzip 146.48 KB），详情路由 20.18 KB（gzip 6.08 KB），KaTeX JS 262.11 KB（gzip 77.96 KB）；小数加法动画懒加载块为 7.29 KB（gzip 2.52 KB），长方体 3D 分块为 891.07 KB（gzip 239.29 KB），均按需加载。构建仍提示 Zod 依赖源码注释问题和超过 500 KB 的 3D 分块警告。
