export type JuniorGrade = {
  grade: string;
  learningBand: string;
  focusAreas: string[];
  plannedTopics: string[];
};

/**
 * 七至九年级对应义务教育课程标准第四学段。每年级主题是常见教材编排参考，
 * 不是对全国统一年级、册次或单元顺序的断言；具体映射应按教材版本核对。
 */
export const juniorMathGrades: JuniorGrade[] = [
  {
    grade: '七年级',
    learningBand: '第四学段 · 7–9 年级',
    focusAreas: ['有理数与代数式', '一元一次方程与不等式', '平面图形与数据整理'],
    plannedTopics: ['整式运算与方程变形', '数轴和有理数运算', '基本几何关系与统计图表'],
  },
  {
    grade: '八年级',
    learningBand: '第四学段 · 7–9 年级',
    focusAreas: ['实数、方程组与函数', '三角形、全等与勾股定理', '一次函数与数据分析'],
    plannedTopics: ['一次函数图像与参数', '全等三角形', '勾股定理及逆定理'],
  },
  {
    grade: '九年级',
    learningBand: '第四学段 · 7–9 年级',
    focusAreas: ['二次函数与方程', '相似、圆与锐角三角函数', '概率与综合应用'],
    plannedTopics: ['二次函数图像', '相似变换与圆', '直角三角形中的锐角三角函数'],
  },
];
