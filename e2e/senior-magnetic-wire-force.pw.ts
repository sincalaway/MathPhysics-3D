import { expect, test } from '@playwright/test';
const url = '/#/topic/senior-magnetic-wire-force';
test('安培力专题默认读数、方向与练习', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: '匀强磁场中直导线所受安培力' })).toBeVisible();
  await expect(page.getByRole('img', { name: /匀强磁场中直导线安培力示意.*θ=90°.*安培力大小 0\.400 N/ })).toBeVisible();
  await expect(page.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-force-direction', 'out-of-screen');
  await page.getByRole('slider', { name: '磁场几何角 α（B 与 +x）' }).fill('0');
  await expect(page.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-force-direction', 'none');
  await expect(page.getByText('无方向（力为零）', { exact: true })).toBeVisible();
  const answer = page.locator('#answer-senior-magnetic-wire-force-1');
  await answer.fill('0.3'); await page.locator('.practice-submit').first().click();
  await expect(page.getByText('答对了')).toBeVisible();
});
test('反向电流显示实际夹角并翻转互斥力符号', async ({ page }) => {
  await page.goto(url);
  await page.getByRole('slider', { name: '磁场几何角 α（B 与 +x）' }).fill('30');
  await page.getByRole('button', { name: '反向' }).click();
  await expect(page.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-actual-angle', '150.000000');
  await expect(page.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-force-direction', 'into-screen');
  await expect(page.getByText('垂直纸面向内 ⊗', { exact: true })).toBeVisible();
});
test('键盘可操作播放与响应式不溢出', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  const stage = page.getByTestId('magnetic-wire-force-stage');
  await stage.focus();
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.focus(); await page.keyboard.press('ArrowRight');
  await expect(progress).toHaveValue('0.01');
  await expect(stage).toHaveAttribute('data-explanation-stage', 'vectors');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-explanation-stage', 'result');
});

test('零电流或零磁场时不声称方向与夹角', async ({ page }) => {
  await page.goto(url);
  const stage = page.getByTestId('magnetic-wire-force-stage');
  await page.getByRole('slider', { name: '电流 I' }).fill('0');
  await expect(stage).toHaveAttribute('data-actual-angle', 'undefined');
  await expect(page.getByText('方向/夹角未定义', { exact: true }).first()).toBeVisible();
  await expect(stage.locator('.magnetic-angle-arc')).toHaveCount(0);
  await expect(stage.locator('.magnetic-force-vector')).toHaveCount(0);
});
