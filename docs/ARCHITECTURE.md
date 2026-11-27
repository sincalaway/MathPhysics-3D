# 工程架构说明

## 技术分层

- **应用层**：React + TypeScript + Vite；严格模式检查。`src/App.tsx` 使用 `HashRouter` 与参数化详情路由，知识详情页通过 `React.lazy` 和 `Suspense` 在进入时加载。
- **页面和组件**：`src/pages/` 管理首页、学段目录与详情页；`src/components/` 管理共享导航、公式、统一动画控制器和可提交练习卡。`FormulaView` 动态导入 KaTeX JavaScript；首页列表的 `DeferredFormulaPreview` 用 `IntersectionObserver` 在距可视区 160 px 内延迟挂载公式，浏览器不支持时直接显示。
- **知识数据**：阶段一保留的工程示例位于 `src/data/topics.ts`；小学数学内容及一至六年级参考目录位于 `src/data/primary-math/`；初中数学内容及七至九年级参考目录位于 `src/data/junior-math/`。一次函数条目从工程示例整理为初中课程内容，保留原 ID 和图像组件。
- **数据验证**：`src/types/topic.ts` 通过 Zod 校验知识点、参数范围、来源、审核状态和基础练习字段。来源与教材适用范围独立记录；没有完成来源与学科审核的记录保持 `draft`。
- **搜索与计算**：搜索位于 `src/lib/search.ts`，支持标题、章节、年级、公式、变量和课程标签；纯计算函数位于 `src/lib/physics.ts`，可独立测试。
- **动画**：`src/animations/registry.ts` 将工程演示、小学、初中及高中专属动画映射到 `React.lazy` 模块。组件接收统一的参数、进度和画质属性；新增内容按知识模型计算，不用通用装饰效果替代。宽幅图形外层可聚焦，并通过左右方向键横向查看。
- **本地状态**：`src/stores/uiStore.ts` 以 Zustand `persist` 保存主题偏好；`src/stores/learningStore.ts` 以独立的版本号 `1` 本地保存收藏 ID 与已学完 ID。二者不上传服务端，知识内容本身不随学习状态修改。
- **样式**：`src/styles.css` 使用 CSS 变量实现亮/暗主题和响应式排版；小学和初中目录、动画与练习界面沿用同一主题系统。

## 路由与部署路径

采用 Hash 路由，知识详情链接为 `/#/topic/<id>`，避免 GitHub Pages 对任意路径缺少服务端回退规则的问题。`vite.config.ts` 在生产模式使用 `/MathPhysics-3D/` 作为资源基路径，本地开发使用 `/`。本机预览路径已在阶段二交付时返回 HTTP 200；尚未执行线上部署或验证真实 GitHub 仓库设置。

## 数据与动画约定

每条知识记录包含唯一 ID、LaTeX、变量/单位、适用条件、推导、参数边界、示例、练习、相关知识、教材范围、来源及审核状态。动画从记录的注册类型按需加载；参数读数由组件中的公式模型计算。首页公式仅在接近视口后挂载 KaTeX 渲染器，缺少 `IntersectionObserver` 时采用直接渲染回退。小学目录依据课程标准学段建立参考导航；初中目录按七至九年级常见教材编排建立参考入口，并标注为第四学段。两者的具体年级和顺序都不能据此声称全国教材统一。

## 检查策略

Vitest 覆盖数据 Schema、年级目录、关联链接、搜索、关键计算、动画读数、练习答题和应用路由；阶段七补充版本化学习状态写入、收藏/已学完切换、首页状态筛选与进度显示，以及 `IntersectionObserver` 延迟挂载回归测试。当前 Vitest 为 19 个测试文件、72 项通过。

Playwright 浏览器用例位于 `e2e/phase-seven.pw.ts`，由 `playwright.config.ts` 限定匹配 `.pw.ts`，避免被 Vitest 收集；运行入口为 `npm run test:e2e`。本轮 10 项 Chromium 测试覆盖首页 320、360、375、390、430、768、1024 CSS px 视口的页面级横向溢出，以及 Skip link、Ctrl+K 搜索、Tab/Enter 进入知识详情与切换收藏、滑块方向键、宽图区域 Tab 聚焦和左右方向键横向滚动。当前环境使用系统 Chromium 的复现命令为 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e -- --workers=1`。

本轮浏览器检查发现并修复 Skip link 与 HashRouter 的 hash 路由冲突（现为原地聚焦主要内容）以及宽图区域聚焦后方向键不滚动的问题。上述 Playwright 结果只说明桌面 Chromium 中设置 CSS 视口时这些浏览器用例通过，不是实际手机、触屏手势、屏幕阅读器或真实 GPU/低性能设备验收；也不能代替教材核验、公式学科审核或教师审核。

`npm run typecheck`、`npm test`、`npm run test:e2e` 和 `npm run build` 均通过。生产入口 JS 为 449.28 KB（gzip 139.81 KB），详情路由 18.97 KB（gzip 5.85 KB），KaTeX JS 262.11 KB（gzip 77.96 KB）；长方体 3D 分块 891.07 KB（gzip 239.29 KB），仍按需加载。构建仍提示 Zod 依赖源码注释问题和超过 500 KB 的 3D 分块警告。
