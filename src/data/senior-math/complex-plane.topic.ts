import type { Topic } from '../../types/topic';

export const seniorComplexPlaneTopic = {
  id: 'senior-complex-plane',
  title: '复数的代数形式与复平面',
  subject: 'math',
  stage: 'senior',
  grade: '高中（模块与年级待教材映射）',
  chapter: '复数 · 代数形式与复平面',
  formulaLatex: 'i^2=-1,\\quad z=a+bi,\\quad \\overline z=a-bi,\\quad |z|=\\sqrt{a^2+b^2}',
  summary: '在复平面上观察复数 z=a+bi 的实部、虚部、共轭与模长，并用代数形式辨认复数的基本类型。',
  variables: [
    { symbol: 'a', name: '复数 z 的实部', unit: '数值' },
    { symbol: 'b', name: '复数 z 的虚部', unit: '数值' },
    { symbol: 'z', name: '复数 a+bi', unit: '复数' },
    { symbol: '|z|', name: '复数 z 的模长', unit: '数值' },
  ],
  conditions: [
    '虚数单位满足 i²=−1；复数写作 z=a+bi，其中 a、b 为实数，a 是实部，b 是虚部。',
    '复平面用点 (a,b) 表示 z=a+bi：横坐标是实部 a，纵坐标是虚部 b；虚部为 0 的复数是纯实数，实部为 0 且虚部非 0 的复数是纯虚数。',
    '共轭复数为 z̄=a−bi；模长为 |z|=√(a²+b²)，即复平面中点 (a,b) 到原点的距离。',
    '交互参数取整数 −5 到 5 仅用于本动画的清晰展示，不是复数或实部、虚部的定义域限制；零复数单独分类为“零”。',
    '涉及平方根的数值读数若不是整数，使用“≈”表示近似值；公式本身使用等号表示精确关系。',
  ],
  derivation: [
    '由 i²=−1 定义虚数单位，把复数写成实部与虚部之和 z=a+bi；因此虚部是系数 b，而不是 bi。',
    '将 z=a+bi 对应到复平面点 (a,b)，横向移动 a、纵向移动 b；原点对应零复数。',
    '共轭保持实部并将虚部变号，得到 z̄=a−bi；由直角三角形的勾股关系，原点到 (a,b) 的距离为 |z|=√(a²+b²)。',
  ],
  parameters: [
    { key: 'real', label: '实部 a', min: -5, max: 5, step: 1, initial: 3, unit: '' },
    { key: 'imaginary', label: '虚部 b', min: -5, max: 5, step: 1, initial: 4, unit: '' },
  ],
  animationType: 'complex-plane-2d',
  difficulty: '基础',
  examples: [{
    prompt: '复数 z=3+4i 在复平面上的点、共轭和模长分别是什么？',
    answer: '(3,4)，3−4i，5',
    explanation: '实部和虚部分别为 3、4，所以对应点为 (3,4)；共轭将虚部变号得 3−4i；|z|=√(3²+4²)=5。',
  }],
  exercises: [{
    id: 'senior-complex-plane-1',
    prompt: '若 z=−1+2i，则 z 的虚部是多少？请输入数值。',
    answer: '2',
    explanation: '复数的代数形式是 z=a+bi，虚部是 i 的系数 b，因此 z=−1+2i 的虚部为 2。',
  }],
  relatedTopics: ['senior-plane-vector-dot-product'],
  curriculumTags: ['复数', '代数形式', '复平面', '共轭复数', '复数的模'],
  textbookVersions: ['普通高中数学课程标准（2017年版2020年修订）；具体教材版本、模块与年级映射待核对'],
  sources: [
    {
      label: '教育部《普通高中课程方案和学科课程标准（2017年版2020年修订）》印发通知',
      url: 'https://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html',
      note: '仅作高中课程背景；不代表已完成中国教材、模块或年级映射。',
    },
    {
      label: 'OpenStax College Algebra 2e · 2.4 Complex Numbers',
      url: 'https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers',
      note: '用于核对复数代数形式、虚数单位、共轭与模长等数学关系；不用于中国教材映射。',
    },
    {
      label: 'OpenStax Precalculus 2e · 8.5 Polar Form of Complex Numbers',
      url: 'https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers',
      note: '用于核对复平面中的复数表示与模长背景；不用于中国教材映射。',
    },
  ],
  reviewStatus: 'draft',
  lastReviewed: null,
} satisfies Topic;
