import { expect, test } from '@playwright/test';

const topicPath = '/#/topic/primary-whole-from-percent';
const title = '已知百分率与比较量求基准量';

test('首页入口、草稿、公式、默认值与窄屏布局', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-whole-from-percent$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(page.getByTestId('whole-percent-stage')).toContainText('第一步');
  await expect(page.getByTestId('whole-percent-readout')).toContainText('待求');
  await progress.press('End');
  await expect(page.getByTestId('whole-percent-readout')).toContainText('60 kg');
  await expect(page.getByTestId('whole-percent-stage')).toContainText('完成');
  await expect(page.locator('#parameter-part')).toHaveValue('30');
  await expect(page.locator('#parameter-percent')).toHaveValue('50');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(390);
  const viewport = page.locator('.animation-viewport').first();
  expect(await viewport.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(await viewport.evaluate((element) => element.clientWidth));
});

test('进度步骤、键盘端点、大于百分之百与循环小数正确联动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const part = page.locator('#parameter-part');
  const percent = page.locator('#parameter-percent');
  await expect(part).toHaveAttribute('min', '10');
  await expect(part).toHaveAttribute('max', '100');
  await expect(percent).toHaveAttribute('min', '10');
  await expect(percent).toHaveAttribute('max', '200');
  await progress.fill('0.3'); await expect(page.getByTestId('whole-percent-stage')).toContainText('第二步');
  await progress.fill('0.6'); await expect(page.getByTestId('whole-percent-stage')).toContainText('第三步');
  await progress.fill('0.9'); await expect(page.getByTestId('whole-percent-stage')).toContainText('第四步');
  await progress.press('End');
  await part.focus(); await page.keyboard.press('End');
  await percent.focus(); await page.keyboard.press('Home');
  await expect(page.getByTestId('whole-percent-readout')).toContainText('1000 kg');
  await part.focus(); await page.keyboard.press('Home');
  await percent.focus(); await page.keyboard.press('End');
  await expect(page.getByTestId('whole-percent-readout')).toContainText('5 kg');
  await expect(page.getByTestId('whole-percent-part-fill')).toHaveAttribute('width', '284');
  await expect(page.getByTestId('whole-percent-whole-fill')).toHaveAttribute('width', '142');
  await percent.fill('30');
  await expect(page.getByTestId('whole-percent-readout')).toContainText('≈33.33 kg');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});

test('三道练习正确与错误反馈，深链刷新后恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('错误');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['60', '50', '25'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await page.reload();
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.locator('#parameter-part')).toHaveValue('30');
  await expect(page.locator('#parameter-percent')).toHaveValue('50');
});
