import { expect, test } from '@playwright/test';

const topicPath = '/#/topic/primary-decimal-times-decimal';
const title = '小数乘小数：用 10×10 面积格理解乘法';
const parameter = (page: import('@playwright/test').Page, key: string) => page.locator(`#parameter-${key}`);

test('小数乘小数可从首页进入，面积格和十分位因数联动', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText('80');
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText('27');
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-decimal$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('img', { name: /0\.4 × 0\.6 = 0\.24.*24 个百分之一小格/ })).toBeVisible();
  const formula = page.getByRole('math', { name: /公式：x=/ });
  await expect(formula).toHaveAttribute('aria-busy', 'false');
  await expect(formula.locator('.katex-error')).toHaveCount(0);

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('decimal-decimal-multiplication-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('decimal-decimal-multiplication-stage')).toContainText('第 4 步');
  await expect(page.getByTestId('decimal-decimal-multiplication-calculation')).toContainText('4/10 × 6/10 = 24/100 = 0.24');
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '24');

  await parameter(page, 'tenthsA').fill('10');
  await parameter(page, 'tenthsB').fill('10');
  await expect(page.getByRole('img', { name: /1\.0 × 1\.0 = 1\.00/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '100');
  await parameter(page, 'tenthsA').fill('0');
  await expect(page.getByRole('img', { name: /0\.0 × 1\.0 = 0\.00/ })).toBeVisible();
  await expect(page.getByTestId('decimal-decimal-product-grid')).toHaveAttribute('data-filled', '0');

  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(parameter(page, 'tenthsA')).toHaveValue('4');
  await expect(parameter(page, 'tenthsB')).toHaveValue('6');
});

test('320px 窄屏可提交三道练习，Hash 深链刷新保留草稿与默认值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['0.24', '0.28', '0.72'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-decimal-times-decimal$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(parameter(page, 'tenthsA')).toHaveValue('4');
  await expect(parameter(page, 'tenthsB')).toHaveValue('6');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
