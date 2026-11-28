import { expect, test } from '@playwright/test';
const topicPath = '/#/topic/primary-percent-change';
const title = '百分比增加与减少';

test('百分比增减主题可从首页进入并显示默认值、公式和可读 SVG', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-percent-change$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /公式：变化率/ })).toBeVisible();
  await expect(page.getByRole('img', { name: /原量 O 60；当前步骤：第一步/ })).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByRole('img', { name: /原量 O 60；新量 N 90；增加；变化量 30；变化率 50%/ })).toBeVisible();
  await expect(page.locator('#parameter-original')).toHaveValue('60');
  await expect(page.locator('#parameter-next')).toHaveValue('90');
  await expect(page.locator('#parameter-original')).toHaveAttribute('min', '20');
  await expect(page.locator('#parameter-original')).toHaveAttribute('max', '100');
  await expect(page.locator('#parameter-original')).toHaveAttribute('step', '10');
  await expect(page.locator('#parameter-next')).toHaveAttribute('min', '0');
  await expect(page.locator('#parameter-next')).toHaveAttribute('max', '200');
  await expect(page.locator('#parameter-next')).toHaveAttribute('step', '10');
  const viewport = page.locator('.animation-viewport').first();
  expect(await viewport.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(await viewport.evaluate((element) => element.clientWidth));
});

test('端点、等量、四阶段和键盘调节真实联动', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  const original = page.locator('#parameter-original');
  const next = page.locator('#parameter-next');
  await original.focus(); await page.keyboard.press('Home'); await expect(original).toHaveValue('20');
  await next.focus(); await page.keyboard.press('End'); await expect(next).toHaveValue('200');
  await expect(page.getByRole('img', { name: /原量 O 20；新量 N 200；增加；变化量 180；变化率 900%/ })).toBeVisible();
  await original.focus(); await page.keyboard.press('End');
  await next.focus(); await page.keyboard.press('Home');
  await expect(page.getByRole('img', { name: /原量 O 100；新量 N 0；减少；变化量 100；变化率 100%/ })).toBeVisible();
  await original.fill('60'); await next.fill('60');
  await expect(page.getByRole('img', { name: /原量 O 60；新量 N 60；不变；变化量 0；变化率 0%/ })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home'); await expect(page.getByTestId('percent-change-stage')).toContainText('第一步');
  await progress.fill('0.3'); await expect(page.getByTestId('percent-change-stage')).toContainText('第二步');
  await progress.fill('0.6'); await expect(page.getByTestId('percent-change-stage')).toContainText('第三步');
  await progress.fill('0.9'); await expect(page.getByTestId('percent-change-stage')).toContainText('第四步');
  await progress.press('End'); await expect(page.getByTestId('percent-change-stage')).toContainText('完成');
});

test('三道练习支持正确和错误反馈，刷新后恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('错误'); await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['增加 50%', '减少 100%', '不变 0%'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
  await page.goto(topicPath);
  await expect(page.locator('#parameter-original')).toHaveValue('60');
  await expect(page.locator('#parameter-next')).toHaveValue('90');
});
