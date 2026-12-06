import { expect, test } from '@playwright/test';
const topicUrl = '/#/topic/senior-linear-force-work';
test('展示线性变力公式、图像和默认梯形面积', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '线性变力做功：F–s 图像下的梯形面积' })).toBeVisible();
  const progress = page.getByRole('slider', { name: '位移进度' }); await progress.press('End');
  await expect(progress).toHaveAttribute('aria-valuetext', '100%；位移 4.00 米；已扫面积功 16.00 焦耳');
  await expect(page.getByRole('img', { name: /已扫面积净功 16\.00 焦耳.*当前动能 17\.00 焦耳/ })).toBeVisible();
});
test('覆盖中点位移与面积读数', async ({ page }) => {
  await page.goto(topicUrl); const progress = page.getByRole('slider', { name: '位移进度' }); await progress.fill('0.5');
  const stage = page.getByTestId('linear-force-stage'); await expect(stage).toHaveAttribute('data-displacement-m', '2.00'); await expect(stage).toHaveAttribute('data-work-j', '6.00');
  await expect(stage.locator('[data-testid="linear-force-swept-area"]')).toBeVisible();
});
test('F0=0 三角形边界仍为非负面积', async ({ page }) => {
  await page.goto(topicUrl); await page.getByRole('slider', { name: '起点净力 F₀' }).fill('0'); await page.getByRole('slider', { name: '位移进度' }).press('End');
  await expect(page.getByTestId('linear-force-stage')).toHaveAttribute('data-work-j', '12.00');
});
test('F1=0 端点边界读数正确', async ({ page }) => {
  await page.goto(topicUrl); await page.getByRole('slider', { name: '终点净力 F₁' }).fill('0'); await page.getByRole('slider', { name: '位移进度' }).press('End');
  await expect(page.getByTestId('linear-force-stage')).toHaveAttribute('data-work-j', '4.00');
});
test('矩形边界、窄屏滚动与键盘控制可用', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto(topicUrl);
  await page.getByRole('slider', { name: '终点净力 F₁' }).fill('2'); await page.getByRole('slider', { name: '位移进度' }).press('End');
  await expect(page.getByTestId('linear-force-stage')).toHaveAttribute('data-work-j', '8.00');
  const stage = page.getByTestId('linear-force-stage'); await stage.focus(); await stage.press('ArrowRight');
  await expect(stage).toBeFocused();
});
