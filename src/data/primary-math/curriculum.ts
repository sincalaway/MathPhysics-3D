export type PrimaryGrade = {
  grade: string;
  learningBand: string;
  focusAreas: string[];
  plannedTopics: string[];
};

/**
 * 这是用于导航的常见教学顺序参考，不是对某一套教材逐册目录的断言。
 * 2022 年课程标准按学段组织内容；具体年级、单元顺序与教材版本应继续核对。
 */
export const primaryMathGrades: PrimaryGrade[] = [
  {
    grade: '一年级',
    learningBand: '第一学段 · 1–2 年级',
    focusAreas: ['数的认识与 20 以内加减', '位置、分类与常见平面图形', '长度、时间等量的初步认识'],
    plannedTopics: ['数的组成与加减关系', '认识常见平面图形', '简单测量与时间'],
  },
  {
    grade: '二年级',
    learningBand: '第一学段 · 1–2 年级',
    focusAreas: ['表内乘除与数的运算', '长度单位和简单测量', '数据收集与整理'],
    plannedTopics: ['乘法口诀与平均分', '长度单位换算', '简单统计图表'],
  },
  {
    grade: '三年级',
    learningBand: '第二学段 · 3–4 年级',
    focusAreas: ['多位数运算与分数初步', '周长、面积等图形测量', '时间、质量与数据表达'],
    plannedTopics: ['分数的初步认识', '长方形周长与面积', '常见量与统计'],
  },
  {
    grade: '四年级',
    learningBand: '第二学段 · 3–4 年级',
    focusAreas: ['整数运算与小数初步', '角、平行与四边形', '平均数和数据分析'],
    plannedTopics: ['小数运算与数位关系（含十分位、百分位）', '角的测量与按度数作图', '平行四边形等图形认识', '平均数与统计图'],
  },
  {
    grade: '五年级',
    learningBand: '第三学段 · 5–6 年级',
    focusAreas: ['分数、小数与数量关系', '多边形面积和立体图形', '因数、倍数及统计'],
    plannedTopics: ['三角形与梯形面积', '长方体、正方体体积', '因数与倍数'],
  },
  {
    grade: '六年级',
    learningBand: '第三学段 · 5–6 年级',
    focusAreas: ['比、百分数与比例关系', '圆及综合图形测量', '统计与简单可能性'],
    plannedTopics: ['比和百分数（已有百分数意义草稿）', '圆周长与圆面积（已有独立草稿，教材映射待核）', '比例与统计'],
  },
];
