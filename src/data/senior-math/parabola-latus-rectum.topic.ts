import type { Topic } from '../../types/topic';

export const seniorParabolaLatusRectumTopic = {
  id: 'senior-parabola-latus-rectum',
  title: '标准抛物线通径长度',
  subject: 'math',
  stage: 'senior',
  grade: '高中数学主题；教材模块与年级待核',
  chapter: '圆锥曲线 · 抛物线',
  formulaLatex: String.raw`y^2=4px\ (p>0):\ (p,\pm2p),\ L=4p;\quad x^2=4py\ (p>0):\ (\pm2p,p),\ L=4p`,
  summary: '对比原点为顶点、正向开口的两种标准抛物线，观察过焦点且平行准线的通径端点如何由方程代入得到，并验证其长度为 4p。',
  variables: [
    { symbol: 'p', name: '顶点到焦点的正参数', unit: '坐标单位；p>0' },
    { symbol: 'F', name: '抛物线焦点', unit: '平面点' },
    { symbol: 'L', name: '通径线段长度', unit: '坐标单位' },
  ],
  conditions: [
    '本主题只讨论顶点在原点、坐标轴平行、p>0 的两种标准位置：水平向右 y²=4px 与竖直向上 x²=4py；不扩展到平移、旋转、左/下开口或一般焦点弦。',
    '通径是经过焦点、平行准线且两端在抛物线上的线段；右开口时焦点 F=(p,0)、准线 x=−p，通径所在直线为 x=p。',
    '在 y²=4px 中令 x=p，得到 y=±2p，端点为 (p,−2p)、(p,2p)，长度 L=4p。',
    '上开口时焦点 F=(0,p)、准线 y=−p，通径所在直线为 y=p；在 x²=4py 中令 y=p，端点为 (−2p,p)、(2p,p)，长度同为 L=4p。',
    '动画参数 p 取 1–5 以便观察；这只是交互范围，不限制任意正 p 的公式。教材版本、年级与模块映射待核，本条保持 draft，尚未完成人工学科审核。',
  ],
  derivation: [
    '通径经过焦点且平行准线。对 y²=4px，准线是 x=−p，因此通径与准线平行并经过焦点 (p,0)，其所在直线为 x=p。',
    '把 x=p 代入 y²=4px，得 y²=4p²。因 p>0，y=±2p，故交点为 (p,−2p) 和 (p,2p)。',
    '两端横坐标相同，通径长度为 |2p−(−2p)|=4p。',
    '对 x²=4py，焦点为 (0,p)、准线为 y=−p，所以通径所在直线是 y=p；代入原式得 x²=4p²，端点为 (−2p,p)、(2p,p)，长度仍为 4p。',
  ],
  parameters: [
    { key: 'p', label: '顶点到焦点距离 p', min: 1, max: 5, step: 1, initial: 3, unit: '坐标单位' },
    { key: 'orientation', label: '开口方向', min: 0, max: 1, step: 1, initial: 0, unit: '', choices: [{ value: 0, label: '水平向右' }, { value: 1, label: '竖直向上' }] },
  ],
  animationType: 'parabola-latus-rectum-2d',
  difficulty: '基础',
  examples: [{
    prompt: '抛物线 y²=24x 的通径端点与长度是什么？',
    answer: '端点 (6,−12)、(6,12)；长度 24',
    explanation: '与 y²=4px 比较得 p=6。通径所在直线 x=6；代入方程得到 y²=144、y=±12，因此端点为 (6,−12) 与 (6,12)，长度为 24。',
  }],
  exercises: [{
    id: 'senior-parabola-latus-rectum-1',
    prompt: '抛物线 x²=12y 的通径端点与长度是什么？',
    answer: '端点 (−6,3)、(6,3)；长度 12',
    explanation: '与 x²=4py 比较得 p=3。通径所在直线 y=3；代入得 x²=36、x=±6，端点为 (−6,3) 与 (6,3)，长度是 12。',
  }],
  relatedTopics: ['senior-parabola-standard-form'],
  curriculumTags: ['圆锥曲线', '抛物线', '标准方程', '通径', '焦点弦'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）仅作课程背景；教材版本、年级与模块映射待核对。'],
  sources: [
    { label: '教育部普通高中课程方案和学科课程标准印发通知', url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html', note: '只作高中课程标准版本背景，不据此推断本主题的年级、教材或模块映射。' },
    { label: 'OpenStax College Algebra 2e §8.3 The Parabola', url: 'https://openstax.org/books/college-algebra-2e/pages/8-3-the-parabola', note: '核对焦点、准线、标准位置与通径定义；本主题的端点坐标和 4p 长度按标准方程代入推导，不将其标作来源原文公式。' },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
