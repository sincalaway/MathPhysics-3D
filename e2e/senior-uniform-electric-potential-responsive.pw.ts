import { expect, test } from '@playwright/test';
test('窄屏电势示意可聚焦并横向键盘查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/topic/senior-uniform-electric-potential');
  const stage = page.getByRole('region', { name: /平行板间电势示意图/ });
  await stage.focus(); await expect(stage).toBeFocused();
  const size = await stage.evaluate((el) => ({ width: el.clientWidth, scroll: el.scrollWidth }));
  expect(size.scroll).toBeGreaterThan(size.width);
  await page.keyboard.press('ArrowRight'); await expect.poll(() => stage.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});
