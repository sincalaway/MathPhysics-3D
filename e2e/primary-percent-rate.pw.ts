import { expect, test } from '@playwright/test';

const topicPath = '/topic/primary-percent-rate';
const topicTitle = '一个数是另一个数的百分之几';

test('求百分率主题可从首页打开并显示草稿公式和默认读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const topicLink = page.getByRole('link', { name: topicTitle }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-percent-rate$/);
  await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const formula = page.getByRole('math', { name: /公式：p/ });
  await expect(formula).toBeVisible();
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-html')).toBeVisible();
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  await expect(page.getByRole('img', { name: /基准量 60 对应 100%.*比较量 40.*目标百分率 ≈66\.67%/ })).toBeVisible();
  await expect(page.getByTestId('percent-rate-readout')).toContainText('基准量60 = 100%');
  await expect(page.locator('#parameter-reference')).toHaveValue('60');
  await expect(page.locator('#parameter-compared')).toHaveValue('40');
  await expect(page.locator('#parameter-reference')).toHaveAttribute('min', '50');
  await expect(page.locator('#parameter-reference')).toHaveAttribute('max', '100');
  await expect(page.locator('#parameter-compared')).toHaveAttribute('min', '0');
  await expect(page.locator('#parameter-compared')).toHaveAttribute('max', '200');
});

test('百分率端点、进度步骤、超 100% 与练习在详情路由中工作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/MathPhysics-3D${topicPath}`);
  await expect(page).toHaveURL(/#\/topic\/primary-percent-rate$/);
  await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();

  const reference = page.locator('#parameter-reference');
  const compared = page.locator('#parameter-compared');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await reference.focus();
  await page.keyboard.press('Home');
  await expect(reference).toHaveValue('50');
  await compared.focus();
  await page.keyboard.press('End');
  await expect(compared).toHaveValue('200');
  await expect(page.getByRole('img', { name: /基准量 50 对应 100%.*比较量 200.*目标百分率 400%/ })).toBeVisible();
  await progress.fill('1');
  await expect(page.getByTestId('percent-rate-readout')).toContainText('百分率400%');

  await compared.focus();
  await page.keyboard.press('Home');
  await expect(page.getByTestId('percent-rate-readout')).toContainText('百分率0%');
  await reference.fill('60');
  await compared.fill('40');

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(page.getByTestId('percent-rate-stage')).toContainText('第一步');
  await progress.fill('0.375');
  await expect(page.getByTestId('percent-rate-stage')).toContainText('第二步');
  await expect(page.getByTestId('percent-rate-comparison-fill')).not.toHaveAttribute('width', '0');
  await progress.fill('0.625');
  await expect(page.getByTestId('percent-rate-stage')).toContainText('40/60 = 2/3');
  await progress.fill('1');
  await expect(page.getByTestId('percent-rate-stage')).toContainText('≈66.67%');

  const answers = ['50%', '160%', '0%'];
  const answerBoxes = page.getByRole('textbox', { name: '练习答案' });
  await expect(answerBoxes).toHaveCount(3);
  for (const [index, answer] of answers.entries()) {
    await answerBoxes.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
    await expect(page.getByText('答对了')).toHaveCount(index + 1);
  }

  await page.goto(`/MathPhysics-3D${topicPath}`);
  await expect(page).toHaveURL(/#\/topic\/primary-percent-rate$/);
  await expect(page.getByRole('heading', { name: topicTitle, level: 1 })).toBeVisible();
  await expect(page.locator('#parameter-reference')).toHaveValue('60');
  await expect(page.locator('#parameter-compared')).toHaveValue('40');
});
