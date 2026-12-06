import { expect, test } from '@playwright/test';

const topicUrl = '/#/topic/senior-work-energy-theorem';

test('功—能定理专题展示公式、默认读数并可用滑块交互', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '功—能定理：净功改变动能' })).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByRole('img', { name: /当前位移 4\.00 米，净功 \+24\.00 焦耳.*当前动能 28\.00 焦耳/ })).toBeVisible();
  await expect(page.getByText('Wₙₑₜ=K−Kᵢ')).toBeVisible();
  const force = page.getByRole('slider', { name: /恒合力/ });
  await force.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(force).toHaveValue('5');
  await expect(page.getByText('+20.00 J').first()).toBeVisible();
});

test('功—能定理进度可键盘到端点且动画区域可聚焦横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /功—能定理示意图/ });
  await stage.focus();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
});
