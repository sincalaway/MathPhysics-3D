import type { Topic } from '../../types/topic';

const curriculumSource = {
  label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
  url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
  note: '用于标注高中课程框架背景；该通知不证明本主题的具体教材版本、模块或年级映射，本条尚未完成逐项教材映射。',
};

export const seniorTwoFairDiceSumDistributionTopic: Topic = {
  id: 'senior-two-fair-dice-sum-distribution',
  title: '两枚公平六面骰点数和的离散概率分布',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '概率与统计 · 离散随机变量的概率分布',
  formulaLatex: String.raw`X=D_1+D_2,\quad P(X=s)=\frac{N_s}{36},\quad N_s=\min(s-1,13-s),\quad s=2,\ldots,12`,
  summary: '枚举两枚相互独立公平六面骰的 36 个等可能有序结果，按点数和聚合为 2 至 12 的概率质量；观察中间和出现的组合较多、两端较少。',
  variables: [
    { symbol: 'D₁', name: '第一枚公平六面骰的点数', unit: '点' },
    { symbol: 'D₂', name: '第二枚公平六面骰的点数', unit: '点' },
    { symbol: 'X', name: '两枚骰子点数和随机变量 D₁+D₂', unit: '点' },
    { symbol: 's', name: '点数和 X 的一个可能取值', unit: '点' },
    { symbol: 'Nₛ', name: '两个骰面点数和为 s 的有序结果数', unit: '个' },
    { symbol: 'P(X=s)', name: '两骰点数和为 s 的理论模型概率', unit: '无量纲' },
  ],
  conditions: [
    '仅研究两枚相互独立的公平六面骰；每枚骰的六个面各以概率 1/6 出现，故 36 个有序骰面组合等可能，每个组合的概率为 1/36。',
    '随机变量 X=D₁+D₂ 只取 2 至 12；骰子有序可区分，(1,2) 与 (2,1) 是两个不同的等可能结果。',
    '和为 s 的有序结果数为 Nₛ=min(s−1,13−s)，所以 P(X=s)=Nₛ/36；11 项概率各在 0 与 1 之间且总和为 1。',
    '结果数关于 7 对称，依次为 1、2、3、4、5、6、5、4、3、2、1；11 种点数和并非等概率。',
    '动画只枚举并归类理论结果，不模拟随机投掷、不显示实测频率；不扩展至不公平骰、更多骰子或抽样推断。年级、模块及具体教材版本仍待逐项核对，本条保持草稿。',
  ],
  derivation: [
    '建立有序样本空间 Ω={(d₁,d₂): d₁,d₂∈{1,2,3,4,5,6}}，共有 6×6=36 个结果。两骰独立且各自公平，因此每个有序对的概率都是 1/36。',
    '若 2≤s≤7，第一枚骰可取 1 到 s−1，共 s−1 种配对；若 7≤s≤12，第一枚骰可取 s−6 到 6，共 13−s 种配对。因此 Nₛ=min(s−1,13−s)。',
    '逐项统计得到 Nₛ=(1,2,3,4,5,6,5,4,3,2,1)，对应 P(X=s)=(1/36,1/18,1/12,1/9,5/36,1/6,5/36,1/9,1/12,1/18,1/36)。',
    '有利结果数相加为 1+2+3+4+5+6+5+4+3+2+1=36，所以全部概率之和为 36/36=1；和为 7 有 6 种有序结果，概率 1/6，而和为 2 或 12 各只有 1 种，概率 1/36。',
  ],
  parameters: [],
  animationType: 'fair-two-dice-sum-distribution-2d',
  difficulty: '基础',
  examples: [{ prompt: '两枚相互独立的公平六面骰的点数和为 7 的概率是多少？', answer: '1/6', explanation: '36 个有序结果等可能，其中 (1,6)、(2,5)、(3,4)、(4,3)、(5,2)、(6,1) 共 6 个点数和为 7，因此 P(X=7)=6/36=1/6。' }],
  exercises: [{ id: 'senior-two-fair-dice-sum-distribution-1', prompt: '两枚相互独立的公平六面骰点数和为 9 的概率是多少？请写成最简分数。', answer: '1/9', explanation: '点数和为 9 的有序结果是 (3,6)、(4,5)、(5,4)、(6,3)，共 4 个；P(X=9)=4/36=1/9。' }],
  relatedTopics: ['senior-die-expected-value', 'senior-die-variance-standard-deviation', 'senior-independent-events-coin-tosses'],
  curriculumTags: ['概率与统计', '离散随机变量', '概率分布', '等可能有序样本空间', '两枚公平六面骰'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本与教学模块待核对'],
  sources: [
    curriculumSource,
    {
      label: 'OpenStax Contemporary Mathematics · 7.9 Conditional Probability and the Multiplication Rule',
      url: 'https://openstax.org/books/contemporary-mathematics/pages/7-9-conditional-probability-and-the-multiplication-rule',
      note: '该节的两骰 6×6 点数和表与 36 个等可能结果用于核对有序样本空间和分组计数；本主题完整分布表及动画为项目自建推导，不声称来源原题或中国教材映射。',
    },
    {
      label: 'OpenStax Introductory Statistics 2e · 4.1 Probability Distribution Function for a Discrete Random Variable',
      url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable',
      note: '用于核对离散概率分布中各概率位于 0 与 1 之间且总和为 1 的条件；骰子概率表为本项目基于有序结果计数的推导。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
};
