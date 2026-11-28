# 公式审核清单

## 当前结论

当前 23 条结构化知识记录均为 `draft`，没有任何条目达到 `checked` 或 `verified`。圆面积与本轮新增的圆周长记录均做了公式、参数边界和练习答案的代码层面复算；这不等同于教材版本核验、课程模块映射或教师/学科专家审查。所有记录的 `lastReviewed` 仍为空。

课程来源：小学与初中数学目录按教育部[《义务教育数学课程标准（2022年版）》](https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf)组织；阶段五初中物理也参照同一版《义务教育课程方案和课程标准》中的物理课程标准。以上仅作课程范围参照，具体知识点、教材版本、年级和单元映射仍需逐项核对。高中数学版本参考[教育部普通高中课程标准（2017年版2020年修订）印发通知](https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html)。阶段六物理另记录了[华南师范大学课程教材研究所的 2017 版 2025 年修订信息页](https://pmc.scnu.edu.cn/a/20251127/25.html)作为版本提示，但它不是课程标准原文；教育部 2020 年印发通知只对应 2017 版 2020 年修订，课程模块映射仍待依据标准原文核实。

圆面积扇形重排的几何直观参考：[Academo 的圆面积重排演示](https://academo.org/demos/circle-area-rearrangement-method/)。该来源用于演示方法核对，不构成课程年级或教材版本确认。

## 已录入公式与关键条件

| ID | 表达式/关系 | 当前记录的核验边界 | 状态 |
|---|---|---|---|
| `cuboid-volume` | `V = l × w × h` | 长宽高使用相同长度单位；连续几何长方体模型 | 草稿 |
| `uniform-motion` | `s = vt` | 匀速直线且 v、t 非负；表示沿选定正向的路程大小，不含加速度和误差 | 草稿 |
| `primary-fraction-comparison` | 同整体、同正整数分母时比较分子 | 条形演示固定分母 8；两份必须是同一个整体且平均分；不外推到不同分母 | 草稿 |
| `primary-rectangle-area` | `S = ab`；`P = 2(a+b)` | 长宽为整数厘米以对应单位格；面积单位 cm²，周长单位 cm，不能混用 | 草稿 |
| `primary-triangle-area` | `S = bh/2` | h 是对所选底 b 的垂直高；钝角三角形的高可能落在边的延长线上 | 草稿 |
| `primary-parallelogram-area` | `S = bh` | h 必须垂直于所选底边；剪切沿对应高，平移不改变面积；斜边不等于高 | 草稿 |
| `primary-circle-area-derivation` | `S = πr²`；`bₙ = nr sin(π/n) → πr`；`hₙ=r cos(π/n) → r` | `r>0`；n 为 8–64 的偶数演示值；每侧弧长为半圆弧长 `πr`，有限 n 的弦长估值趋近 `πr`；波浪形排列只在极限下成为长方形 | 草稿 |
| `primary-circle-circumference` | `π=C/d`；`C=πd=2πr`，其中 `d=2r` | 理想圆且 `d>0`；C、d、r 用相同长度单位。`π` 为精确常数，3.14/3.1416 和计算出的周长是近似值；真实测量的 `Ĉ/d` 受误差影响，动画的 `ε` 仅模拟误差、不是实测 | 草稿 |
| `primary-decimal-number-line` | `0.1=1/10`；`x=n+m/10`（`0≤m<10`） | 只演示 0–2 之间精确到十分位的一位小数；每单位等分为 10 份；不涵盖百分位或小数运算，参数范围不是定义限制 | 草稿 |
| `linear-function` | `y = kx + b`，`k ≠ 0` | k、b 为常数；k=0 时退化为常值函数；图窗只显示有限范围；教材定义需按版本核对 | 草稿 |
| `junior-linear-equation` | `ax + b = c`，`a ≠ 0` | 动画采用 a 为正整数、b/c 非负整数的简化形式；等式两边须施加相同运算；除数非零 | 草稿 |
| `junior-pythagorean-theorem` | `a² + b² = c²` | 只适用于直角三角形；a、b 是直角边，c 是斜边；三边长度同单位、面积为平方单位 | 草稿 |
| `senior-unit-circle-trigonometry` | `P=(cos θ, sin θ)`；`cos²θ + sin²θ = 1` | θ 控件用角度制 0°–360°；计算换算为弧度；点在单位圆上，横纵坐标分别为余弦、正弦 | 草稿 |
| `senior-arithmetic-sequence` | `aₙ=a₁+(n−1)d`；`Sₙ=n(a₁+aₙ)/2` | d 为相邻项的恒定差，n 为正整数；演示首项、公差取正整数，项数限 4–10，不是公式本身的限制 | 草稿 |
| `junior-density` | `ρ=m/V`；排水法 `V=V₁−V₀` | m 用 g、V 用 cm³ 时结果为 g/cm³；SI 换算 `1 g/cm³=1000 kg/m³`；V 必须大于 0；排水法限定不溶、不吸水且可完全浸没固体 | 草稿 |
| `junior-plane-mirror-reflection` | `θᵢ=θᵣ` | 入射角、反射角都相对入射点法线测量；动画控制范围 0°–75°；公式针对理想光滑平面镜的镜面反射 | 草稿 |
| `junior-ohms-law` | `U=IR`；`I=U/R` | U 用 V、R 用 Ω、I 用 A；要求欧姆导体且工作条件（特别是温度）使 R 可视为常数；理想单回路忽略导线电阻和电源内阻 | 草稿 |
| `senior-horizontal-projectile` | `x=v₀t`；`y=h₀−gt²/2`；`vᵧ=−gt` | 水平抛出、竖直初速度为 0；+y 向上；忽略空气阻力且 `g` 恒定；只允许 `0≤t≤T=√(2h₀/g)`，落地后不模拟 | 草稿 |
| `senior-newton-second-law` | `Fₙₑₜ=ma`；`a=Fₙₑₜ/m`；初静止时 `v=at`、`Δx=at²/2` | 一维惯性系，质量正且恒定、合力恒定、初速度为零；+x 向右，合力及运动量保留符号；SI：`N=kg·m/s²` | 草稿 |
| `senior-mechanical-energy-conservation` | `Eₚ=mgh`；`Eₖ=mv²/2`；`Eₚ+Eₖ=mgh₀`；`v=√(2g(h₀−h))` | 从静止释放、地面为势能零点、近地面恒定 g；忽略空气阻力/摩擦/转动能；向上为正时 `vᵧ=−v`；不模拟碰撞 | 草稿 |
| `senior-momentum-conservation-inelastic-collision` | `p_i=p_f`；`m₁u₁+m₂u₂=(m₁+m₂)v_f` | 一维、取右为正、速度带符号；两物体碰后粘连；碰撞期间系统净外力冲量可忽略；总动量守恒而动能通常不守恒。动画滑块限制 `u₁>u₂` 以确保示意中发生接近/碰撞 | 草稿 |
| `senior-uniform-circular-motion` | `a_c=v²/r=ω²r`；`F_c=ma_c=mv²/r`；`ω=v/r`；`T=2πr/v`（`v>0`） | 半径固定且速率恒定；逆时针为正；速度沿切线、加速度和合径向力指向圆心；`F_c` 是合径向力而非新增的一种力；v=0 时静止且周期未定义 | 草稿 |
| `senior-uniform-electric-field-particle-motion` | `F⃗ₑ=qE⃗`；`aᵧ=qE/m`；`x=v₀t`；`y=qEt²/(2m)`；`vᵧ=qEt/m` | 电场沿 +y，`E≥0` 为场强大小、`q` 带符号；SI 分别为 C、N/C、kg；输入显示 nC、mg 并换算；忽略重力/磁场/阻力/边缘效应；只算到首次碰板或右端出场，角点归碰板；`q=0` 或 `E=0` 时水平直线 | 草稿 |

## 练习与关键数值复算

- 分数比较：同一整体平均分成 8 份时，`7/8 > 4/8`，答案 `7/8`。
- 长方形：`7 cm × 3 cm = 21 cm²`；周长 `2 × (7+3) = 20 cm`。
- 三角形：`8 cm × 5 cm ÷ 2 = 20 cm²`。
- 平行四边形：`9 cm × 4 cm = 36 cm²`。
- 圆面积：半径 `5 cm` 时精确面积 `25π cm²`；取 `π≈3.14` 得 `25×3.14=78.5 cm²`。动画中半径 `4 cm`、`n=32` 时，`bₙ=32×4×sin(π/32)≈12.55 cm`，趋近 `πr≈12.57 cm`；顶点间高度 `hₙ=4cos(π/32)≈3.98 cm` 趋近 `r=4 cm`，面积 `πr²≈50.27 cm²`。
- 圆周长：直径 `8 cm` 时精确式为 `C=8π cm`；取 `π≈3.1416` 得 `C≈25.1328 cm≈25.13 cm`。半径 `4 cm` 代入 `2πr` 同样得到 `8π cm`。若模拟读数偏差 `ε=+0.1 cm`，则 `Ĉ≈25.2328 cm`、`Ĉ/d≈3.1541`；该偏差只展示测量值可能偏离 π，不改变理想关系 `C/d=π`。练习直径 `10 cm`、取 `π≈3.14` 时 `C≈31.4 cm`，精确式为 `10π cm`。
- 小数数轴：0 到 1 有 10 个十分之一刻度，所以第 14 个小刻度为 `1+4/10=1.4`；练习中 1 后第 6 个小刻度为 `1+6/10=1.6`。一小格 `0.1=1/10`，量值与答案一致。
- 一次函数：`y = 2x − 3`，取 `x = 4`，得到 `y = 5`。
- 一元一次方程：`3x + 5 = 20`，两边减 5 后 `3x = 15`，再除以 3 得 `x = 5`。
- 勾股定理：直角边 6 cm、8 cm 时，`c² = 36 + 64 = 100`，斜边正长度 `c = 10 cm`。
- 单位圆：`θ = 0°、90°、180°` 分别得到 `(cos θ,sin θ)=(1,0)、(0,1)、(−1,0)`；特殊角 `30°` 为 `(√3/2,1/2)`。
- 等差数列：`a₁=3、d=2、n=6` 时，`a₆=13`、`S₆=6×(3+13)/2=48`；奇数项例 `a₁=2、d=3、n=5` 时，`a₅=14`、`S₅=5×(2+14)/2=40`。
- 密度：`m=270 g`、`V₀=100 cm³`、`V₁=200 cm³`，所以 `V=V₁−V₀=100 cm³`，`ρ=270/100=2.70 g/cm³=2700 kg/m³`；例题与动画统一按读数差计算。
- 平面镜反射：入射角相对法线为 `35°`，反射角为 `35°`；不能把角度误读成光线与镜面的夹角。
- 欧姆定律：`U=6 V`、`R=20 Ω` 时 `I=6/20=0.30 A`；`U=4 V`、`R=20 Ω` 时 `I=0.20 A`。动画参数范围内最大电流 `6 V/10 Ω=0.60 A`，与电流条量程一致。
- 平抛：`h₀=19.6 m`、`v₀=10 m/s`、`g=9.8 m/s²` 时 `T=√(2h₀/g)=2 s`、`R=v₀T=20 m`；`t=1 s` 时 `(x,y)=(10,14.7) m`、`vᵧ=−9.8 m/s`，在 `t=T` 时令高度为 0，超过 T 拒绝输入。
- 牛顿第二定律：`m=5 kg`、`Fₙₑₜ=−10 N` 时 `a=−2 m/s²`；从静止经过 `2 s`，`v=−4 m/s`、`Δx=−4 m`。零合力与零时长由模型测试覆盖；负号表示沿选定轴负向，不把箭头长度当作物理量值。
- 机械能：`m=2 kg`、`h₀=10 m`、下降四分之一时 `h=7.5 m`、`Eₚ=147 J`、`Eₖ=49 J`、`v=7 m/s` 向下，`Eₚ+Eₖ=196 J=mgh₀`。起始和地面高度端点测试覆盖守恒边界；进度需在 `[0,1]`，端点不表示模拟碰撞。
- 完全非弹性碰撞：`m₁=2 kg,u₁=6 m/s`、`m₂=3 kg,u₂=1 m/s`，取向右为正，初动量 `12+3=15 kg·m/s`；粘连后 `v_f=15/5=3 m/s`，末动量仍为 `15 kg·m/s`。初动能 `37.5 J`，末动能 `22.5 J`，减少 `15 J`。另测试相向速度（负号）、相同速度（动能损失为零）、质量/速度非法输入及溢出边界。
- 匀速圆周运动：`m=2 kg,r=4 m,v=6 m/s`，得 `a_c=36/4=9 m/s²`、`F_c=2×9=18 N`、`ω=6/4=1.5 rad/s`、`T=2π/1.5=4π/3≈4.19 s`。四分之一周时位置角为 90°、速度向左且加速度向下指向圆心；`v=0` 时 `a_c=F_c=ω=0` 且周期未定义。
- 匀强电场：`m=2.0 mg=2.0×10⁻⁶ kg`、`q=+2.0 nC=2.0×10⁻⁹ C`、`E=2000 N/C`，得 `Fₑ=qE=+4.0×10⁻⁶ N`、`aᵧ=+2.0 m/s²`。取 `v₀=4.0 m/s`、场区长 `L=0.40 m`，右端时间 `t=L/v₀=0.100 s`；`x=0.400 m`、`y=½aᵧt²=+0.0100 m`、`vᵧ=aᵧt=+0.200 m/s`，位移仍小于半板距 `0.040 m`，故先从右端出场。维度检查：`qE` 为 N，`qE/m` 为 m/s²；负 q 使 y 与 vᵧ 反向，零 q 或零 E 时竖直量为零。

以上复算和自动测试确认当前实现内部一致，不代表课程标准映射、教材版本核对或学科专家签核。圆周长概念活动参考 NCTM [圆周长与直径之比探索课](https://www.nctm.org/Classroom-Resources/ARCs/Measures-of-Circles/Circles-Lesson-1/)：测量多个圆、比较 `C/d`，并由 `π=C/d` 得 `C=πd`、再用 `d=2r` 得 `C=2πr`；这是美国教学资源，只用于关系和活动核对，不据此判断中国年级。教育部 2022 课程标准 PDF 作为课程范围参照，具体年级/教材映射仍待核。所有条目的 `lastReviewed` 仍为 `null`。

## 自动测试与审核流程边界

- 本轮 `npm run typecheck` 与 `npm test`（19 个测试文件、78 项）通过；根路径生产预览的 13 项 Playwright 测试全部通过，覆盖圆周长详情、参数交互与练习。`VITE_BASE_PATH=/ npm run build` 成功，生产入口 JS 为 458.57 KB（gzip 142.71 KB），详情路由 19.63 KB（gzip 5.98 KB），KaTeX JS 262.11 KB（gzip 77.96 KB），圆周长动画块 4.98 KB（gzip 2.16 KB）、圆面积动画块 4.76 KB（gzip 2.19 KB）、数轴动画块 2.37 KB（gzip 1.24 KB）；长方体 3D 分块 891.07 KB（gzip 239.29 KB）。仍有超过 500 KB 的懒加载 3D 分块警告和 Zod 依赖源码注释提示，不影响构建成功。
- 自动化测试覆盖记录 Schema 和唯一 ID、学段目录、课程来源、关联知识、搜索、关键计算、动画读数、练习提交和应用路由。阶段六测试检查平抛飞行时间/落地时刻/越界时间、牛顿正负力/零力/零时长、机械能守恒/边界高度、完全非弹性碰撞动量/动能关系与符号、圆周运动切向速度/向心方向/周期及静止边界，以及电场模型的 SI 换算、正负电荷方向、零电荷/零场、碰板/出场先后和同刻角点边界；阶段七新增本地学习状态持久化、首页筛选/进度、公式预览延迟挂载与键盘聚焦图形区域回归测试。13 项 Playwright 测试只覆盖 Chromium 桌面 CSS 视口和界面/键盘交互，不验证公式学科正确性、教材映射或教师审核；真实手机、触控、读屏和低性能 GPU 仍未测。
- 测试能发现代码、数值和数据字段不一致，不能代替教材核对、课程模块映射、定义边界审查、教学适切性判断或教师/学科专家审核。
- 在补齐适用教材版本、来源核验和人工审核记录前，全部 23 条记录保持 `draft`；当前没有任何条目标记为 `checked` 或 `verified`，各条 `lastReviewed` 仍为 `null`。阶段五概念关系参考 OpenStax《College Physics 2e》的[密度](https://openstax.org/books/college-physics-2e/pages/11-2-density)、[反射定律](https://openstax.org/books/college-physics-2e/pages/25-2-the-law-of-reflection)和[欧姆定律与简单电路](https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits)；阶段六参考[平抛运动 §3.4](https://openstax.org/books/college-physics-2e/pages/3-4-projectile-motion)、[牛顿第二定律 §4.3](https://openstax.org/books/college-physics-2e/pages/4-3-newtons-second-law-of-motion-concept-of-a-system)、[恒加速度 §2.5](https://openstax.org/books/college-physics-2e/pages/2-5-motion-equations-for-constant-acceleration-in-one-dimension)、[重力势能 §7.3](https://openstax.org/books/college-physics-2e/pages/7-3-gravitational-potential-energy)、[能量守恒 §7.6](https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy)、[动量守恒 §8.3](https://openstax.org/books/college-physics-2e/pages/8-3-conservation-of-momentum)、[一维非弹性碰撞 §8.5](https://openstax.org/books/college-physics-2e/pages/8-5-inelastic-collisions-in-one-dimension)、[向心加速度 §6.2](https://openstax.org/books/college-physics-2e/pages/6-2-centripetal-acceleration)和[向心力 §6.3](https://openstax.org/books/college-physics-2e/pages/6-3-centripetal-force)，以及[电场概念 §18.4](https://openstax.org/books/college-physics-2e/pages/18-4-electric-field-concept-of-a-field-revisited)、[导体与静电平衡中的电场 §18.7](https://openstax.org/books/college-physics-2e/pages/18-7-conductors-and-electric-fields-in-static-equilibrium)和[匀强电场中的电势 §19.2](https://openstax.org/books/college-physics-2e/pages/19-2-electric-potential-in-a-uniform-electric-field)。来源与自动测试都不等于教材逐项映射或教师/学科专家签核。
