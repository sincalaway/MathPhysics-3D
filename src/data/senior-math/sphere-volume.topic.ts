import type { Topic } from '../../types/topic';

export const seniorSphereVolumeTopic = {
  id: 'senior-sphere-volume', title: '球体积：半径三次方关系', subject: 'math', stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核', chapter: '立体几何 · 球体积',
  formulaLatex: String.raw`r>0,\quad V=\frac{4}{3}\pi r^3=\frac{1}{6}\pi d^3,\quad d=2r`,
  summary: '只讨论半径 r>0 的实心球，理解球体积公式，并观察同心相似球的体积随半径比 p 按 p³ 变化。',
  variables: [
    { symbol: 'r', name: '实心球半径', unit: '长度单位；r>0' },
    { symbol: 'd', name: '球的直径', unit: '长度单位；d=2r' },
    { symbol: 'V', name: '实心球体积', unit: '立方长度单位；V=4πr³/3=πd³/6' },
    { symbol: 'p', name: '同心相似球的半径比', unit: '无量纲；0≤p≤1' },
  ],
  conditions: [
    '只讨论包含内部的实心球，且 r>0；球面只是边界，体积单位为立方长度单位，不与球面面积混同。',
    '直径 d=2r 时，V=4πr³/3=πd³/6；本专题排除半球、球冠、球壳、椭球、密度、非欧空间和表面积。',
    '动画进度 p∈[0,1] 表示同心相似缩小球体的半径比，当前半径为 rp，体积为 V(p)=V·p³，而不是逐高度线性填充。',
    'SVG 与文字只是二维图形对三维球的示意，不声称真实折叠、切割或测量；p=0 时当前实心球体积为 0，p=1 时与总体积重合。',
    '滑块仅提供 r∈[1,6] 的有限演示范围，不构成 r>0 的数学定义域限制；年级、教材模块映射与学科审核尚未完成。',
  ],
  derivation: [
    '球体积公式为 V=4πr³/3；直径 d=2r，代入 r=d/2 得 V=πd³/6。',
    '把同心相似球的所有长度按半径比 p 缩放，三条相互垂直的长度因子各贡献一个 p，故体积比例为 p³。',
    '因此当前相似球的半径为 rp、体积为 (4π/3)(rp)³=V·p³；p=0 与 p=1 分别给出 0 和总体积。',
  ],
  parameters: [
    { key: 'radius', label: '球半径 r（演示范围）', min: 1, max: 6, step: 0.5, initial: 3, unit: 'cm' },
  ],
  animationType: 'sphere-volume-3d', difficulty: '基础',
  examples: [
    { prompt: '实心球半径 r=3 cm，体积是多少？', answer: '36π cm³（约113.10 cm³）。', explanation: 'V=4πr³/3=4π×3³/3=36π cm³，数值约为113.0973 cm³。' },
    { prompt: '同心相似球的半径比 p=0.5，体积比是多少？', answer: '1/8。', explanation: '三维相似缩放的体积比为 p³=(0.5)³=1/8，不是1/2。' },
  ],
  exercises: [
    { id: 'senior-sphere-volume-1', prompt: '实心球半径 r=3 cm，求总体积（用 π 表示）。', answer: '36π cm³', explanation: 'V=4πr³/3=4π×27/3=36π cm³。' },
    { id: 'senior-sphere-volume-2', prompt: '同心相似球的半径比 p=0.5，体积比例是多少？', answer: '1/8', explanation: '体积按三次方缩放，所以 V(p)/V=p³=(0.5)³=1/8。' },
  ],
  relatedTopics: ['senior-right-cylinder-volume', 'senior-right-cone-volume'], curriculumTags: ['实心球', '体积', '半径', '直径', '相似比', '4πr³/3'],
  textbookVersions: ['具体教材版本、年级与模块映射待核；不宣称教材映射。'],
  sources: [
    { label: 'NASA Glenn Research Center · Volume', url: 'https://www.grc.nasa.gov/www/k-12/airplane/volume.html', note: '公开教育资源中的球体积公式参考；本专题限定为实心球体积。' },
    { label: 'OpenStax Prealgebra 2e · 9.6 Solve Geometry Applications: Volume and Surface Area', url: 'https://openstax.org/books/prealgebra-2e/pages/9-6-solve-geometry-applications-volume-and-surface-area', note: '公开教材中的体积概念与单位参考，不作中国教材映射。' },
    { label: 'MathWorld · Sphere', url: 'https://mathworld.wolfram.com/Sphere.html', note: '球的定义与体积公式参考；不扩展到球面面积等主题。' },
    { label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '仅作高中课程背景，不作年级、教材或模块映射。' },
  ],
  reviewStatus: 'draft', lastReviewed: null,
} satisfies Topic;
