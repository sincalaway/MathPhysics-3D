import { expect, test } from '@playwright/test';

const topicPath = '/topic/primary-percent-of-quantity';
const topicTitle = '求一个数量的百分之几';

/**
 * Contract selectors for `primary-percent-of-quantity`:
 * - topic entry: link named with the topic title
 * - parameters: #parameter-whole and #parameter-percent (the shared controller contract)
 * - progress: range slider named "动画进度"
 * - animation: role="img", accessible name containing whole/percent/part and group progress
 * - formula: role="math", accessible name with the symbolic percent formula
 * - practice: three role="textbox" elements named "练习答案", in exercise order
 *
 * The animation deliberately uses its accessible SVG name instead of a new test id so
 * the test remains useful while the visual implementation is still being finalized.
 */
test('求一个数量的百分之几可从首页进入并验证草稿、公式和默认读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const topicLink = page.getByRole('link', { name: topicTitle }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(new RegExp(`#\\/topic\\/${topicPath.slice('/topic/'.length)}$`));
  await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const formula = page.getByRole('math', { name: /公式：A=N/ });
  await expect(formula).toBeVisible();
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  const animation = page.getByRole('img', { name: /整体量 60.*目标 30%.*目标部分量 18/ });
  await expect(animation).toBeVisible();
  await expect(page.getByTestId('percent-of-quantity-readout')).toContainText('整体量60');
  await expect(page.getByTestId('percent-of-quantity-readout')).toContainText('目标30% = 18');

  const whole = page.locator('#parameter-whole');
  const percent = page.locator('#parameter-percent');
  await expect(whole).toHaveValue('60');
  await expect(percent).toHaveValue('30');
  await expect(whole).toHaveAttribute('min', '10');
  await expect(whole).toHaveAttribute('max', '100');
  await expect(whole).toHaveAttribute('step', '10');
  await expect(percent).toHaveAttribute('min', '0');
  await expect(percent).toHaveAttribute('max', '100');
  await expect(percent).toHaveAttribute('step', '10');
});

test('求一个数量的百分之几的参数边界、十等份进度和三道练习可验证，普通路径刷新可恢复', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/MathPhysics-3D${topicPath}`);
  await expect(page).toHaveURL(new RegExp(`#\\/topic\\/${topicPath.slice('/topic/'.length)}$`));
  await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();

  const whole = page.locator('#parameter-whole');
  const percent = page.locator('#parameter-percent');
  await whole.focus();
  await page.keyboard.press('Home');
  await expect(whole).toHaveValue('10');
  await expect(page.getByRole('img', { name: /整体量 10.*目标 30%.*目标部分量 3/ })).toBeVisible();
  await page.keyboard.press('End');
  await expect(whole).toHaveValue('100');
  await expect(page.getByRole('img', { name: /整体量 100.*目标 30%.*目标部分量 30/ })).toBeVisible();

  await percent.focus();
  await page.keyboard.press('Home');
  await expect(percent).toHaveValue('0');
  await expect(page.getByRole('img', { name: /整体量 100.*目标 0%.*目标部分量 0/ })).toBeVisible();
  await page.keyboard.press('End');
  await expect(percent).toHaveValue('100');
  await expect(page.getByRole('img', { name: /整体量 100.*目标 100%.*目标部分量 100/ })).toBeVisible();

  await whole.fill('60');
  await percent.fill('30');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.getByRole('img', { name: /整体量 60.*目标 30%.*当前选中 0 组.*目标部分量 18/ })).toBeVisible();
  await progress.fill('0.5');
  await expect(progress).toHaveValue('0.5');
  await expect(page.getByRole('img', { name: /整体量 60.*目标 30%.*当前选中 1 组.*目标部分量 18/ })).toBeVisible();
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByRole('img', { name: /整体量 60.*目标 30%.*当前选中 3 组.*目标部分量 18/ })).toBeVisible();

  const answers = ['18', '20', '0'];
  const answerBoxes = page.getByRole('textbox', { name: '练习答案' });
  await expect(answerBoxes).toHaveCount(3);
  for (const [index, answer] of answers.entries()) {
    await answerBoxes.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }

  await page.goto(`/MathPhysics-3D${topicPath}`);
  await expect(page).toHaveURL(new RegExp(`#\\/topic\\/${topicPath.slice('/topic/'.length)}$`));
  await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();
  await expect(page.locator('#parameter-whole')).toHaveValue('60');
  await expect(page.locator('#parameter-percent')).toHaveValue('30');
  await expect(page.getByRole('img', { name: /整体量 60.*目标 30%.*目标部分量 18/ })).toBeVisible();
});
