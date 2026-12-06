import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-magnetic-wire-force';
test('安培力专题默认读数、方向与练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '匀强磁场中直导线所受安培力' })).toBeVisible();
  await expect(page.getByRole('img', { name: /匀强磁场中直导线安培力示意.*θ=90°.*安培力大小 0\.400 N/ })).toBeVisible();
  await expect(page.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-force-direction', 'out-of-screen');
  await page.getByRole('slider', { name: '夹角 θ（I⃗ 与 B⃗）' }).fill('0');
  await expect(page.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-force-direction', 'none');
  await expect(page.getByText('无方向（力为零）', { exact: true })).toBeVisible();
  const answer = page.locator('#answer-senior-magnetic-wire-force-1');
  await answer.fill('0.3'); await page.locator('.practice-submit').first().click();
  await expect(page.getByText('答对了')).toBeVisible();
});
test('键盘可操作播放与响应式不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByTestId('magnetic-wire-force-stage');
  await stage.focus(); await page.keyboard.press('ArrowRight');
  await expect(stage).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow-x', 'visible');
});
