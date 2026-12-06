import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-finite-amplitude-pendulum';
test('有限振幅单摆页面、公式读数与参数边界', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '有限振幅单摆周期与小角度周期比较', level: 1 })).toBeVisible();
  await expect(page.getByTestId('finite-pendulum-readouts')).toContainText('T₀2.007 s');
  const amplitude = page.getByRole('slider', { name: '振幅 θ₀' });
  await expect(amplitude).toHaveValue('30');
  await amplitude.fill('60');
  await expect(page.getByTestId('finite-pendulum-readouts')).toContainText('T=2.154 s');
  await amplitude.fill('0');
  await expect(page.getByTestId('finite-pendulum-readouts')).toContainText('零振幅，静止于平衡位置');
});
test('动画图形独立可聚焦并可用键盘横移，窄屏无页面溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(url);
  const stage = page.getByRole('region', { name: /有限振幅理想单摆图.*左右方向键/ });
  await stage.focus();
  await expect(stage).toBeFocused();
  const before = await stage.evaluate((element) => element.scrollLeft);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
