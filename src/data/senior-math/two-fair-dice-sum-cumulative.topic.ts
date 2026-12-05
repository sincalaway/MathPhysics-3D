import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '用于标注高中课程框架背景；该通知不证明本主题的具体教材版本、模块或年级映射，本条尚未完成逐项教材映射。',
};

export const seniorTwoFairDiceSumCumulativeTopic: Topic = {
  id: 'senior-two-fair-dice-sum-cumulative',
  title: '两枚公平六面骰点数和的累积分布函数',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 离散随机变量的累积分布函数',
  formulaLatex: 'F(x)=P(S\\le x),\\quad F(m)=\\frac{C_m}{36},\\quad m=2,\\ldots,12',
  summary: '在两枚独立公平六面骰点数和的离散分布基础上，逐步累计 S 不超过阈值 x 的有序结果数，观察 F(x)=P(S≤x) 的右连续阶梯形状。',
  variables: [
    { symbol: 'D₁', name: '第一枚公平六面骰的点数', unit: '点' },
    { symbol: 'D₂', name: '第二枚公平六面骰的点数', unit: '点' },
    { symbol: 'S', name: '两枚骰子的点数和 D₁+D₂', unit: '点' },
    { symbol: 'x', name: '累积分布函数的实数阈值', unit: '点' },
    { symbol: 'Cₘ', name: '点数和不超过整数 m 的有序结果数', unit: '个' },
    { symbol: 'F(x)', name: '点数和不超过阈值 x 的理论概率', unit: '无量纲' },
  ],
  conditions: [
    '仅研究两枚相互独立的公平六面骰；每枚骰的六个面各以概率 1/6 出现，因此 36 个有序骰面组合等可能，每个结果概率为 1/36。',
    '随机变量 S=D₁+D₂ 只取整数 2 至 12；累积分布函数定义为 F(x)=P(S≤x)，等号包含阈值恰好对应的点数和。',
    '整数阈值 m=2,…,12 的累计有序结果数依次为 1、3、6、10、15、21、26、30、33、35、36，对应 F(m)=Cₘ/36。',
    '由于 S 只取整数，非整数阈值落在阶梯平台上，例如 F(6.5)=F(6)=15/36=5/12；x<2 时 F(x)=0，x≥12 时 F(x)=1。',
    '动画只按确定规则累计并高亮理论有序结果，不模拟实际投掷、不展示实测频率；公平和独立是模型前提，不代表实物骰子实验已验证。',
    '年级、模块及具体教材版本仍待逐项核对，本条保持草稿，学科审核、真机触控与读屏测试尚未完成。',
  ],
  derivation: [
    '建立 Ω={(d₁,d₂): d₁,d₂∈{1,2,3,4,5,6}}，共 36 个等可能有序结果；令 S=d₁+d₂。',
    '点数和 s=2,…,12 的结果数依次为 1、2、3、4、5、6、5、4、3、2、1；在阈值 m 处，把所有 s≤m 的结果数相加，得到累计数 Cₘ。',
    '累计数为 Cₘ=(1,3,6,10,15,21,26,30,33,35,36)，故 F(m)=P(S≤m)=Cₘ/36；所有 36 个结果在 m=12 时均被纳入，F(12)=1。',
    '对任意实数 x，F(x)=P(S≤x)；因为 S 为整数，x 位于两个相邻整数之间时，CDF保持前一个整数阈值的值，并在每个可能和处按 P(S=s) 向上跳跃。',
  ],
  parameters: [],
  animationType: 'fair-two-dice-sum-cumulative-2d',
  difficulty: '基础',
  examples: [{ prompt: '两枚独立公平六面骰的点数和不超过 6 的概率是多少？', answer: '5/12', explanation: '和为 2、3、4、5、6 的有序结果分别有 1、2、3、4、5 个，累计 15 个；因此 F(6)=P(S≤6)=15/36=5/12。' }],
  exercises: [{ id: 'senior-two-fair-dice-sum-cumulative-1', prompt: '两枚独立公平六面骰的点数和不超过 8 的概率是多少？请写成最简分数。', answer: '13/18', explanation: '和为 2 至 8 的有序结果累计有 1+2+3+4+5+6+5=26 个，因此 F(8)=P(S≤8)=26/36=13/18。' }],
  relatedTopics: ['senior-two-fair-dice-sum-distribution', 'senior-die-expected-value', 'senior-die-variance-standard-deviation'],
  curriculumTags: ['概率与统计', '累积分布函数', '离散随机变量', '概率分布', '两枚公平六面骰'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Introductory Statistics 2e · Chapter Review, Chapter 5',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/5-chapter-review',
      note: '第 5.1 节复习文字将 CDF 定义为 P(X≤x)；页面位于连续概率函数章节，本主题把该一般定义用于离散骰子变量，阶梯值为项目推导。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 4.1 Probability Distribution Function for a Discrete Random Variable',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable',
      note: '核对离散分布各概率介于 0 与 1 之间且总和为 1；本主题的累计计数及其骰子实例不是该节教材的具体例题。',
    },
    {
      label: 'OpenStax Contemporary Mathematics · 7.9 Conditional Probability and the Multiplication Rule',
      url: 'https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule',
      note: '两骰 6×6 点数和表用于核对 36 个等可能有序结果的样本空间；本主题的累计阶梯值为项目基于同一模型的自建推导。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
