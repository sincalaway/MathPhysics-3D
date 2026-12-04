import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-horizontal-projectile';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('平抛示意图、共享控制器与参数滑块按预期 Tab 顺序且可键盘调节', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /平抛运动图/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toHaveCSS('outline-style', 'solid');

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const horizontalSpeed = page.getByRole('slider', { name: '水平初速度 v₀' });
  const initialHeight = page.getByRole('slider', { name: '初始高度 h₀' });

  for (const control of [play, reset, speed, progress, horizontalSpeed, initialHeight]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await horizontalSpeed.focus();
  await expect(horizontalSpeed).toHaveCSS('outline-style', 'solid');
  await expect(horizontalSpeed).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(horizontalSpeed).toHaveValue('11');

  await initialHeight.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(initialHeight).toHaveValue('19.4');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
});

test('平抛主题播放与重置按钮响应 Enter 和 Space', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const horizontalSpeed = page.getByRole('slider', { name: '水平初速度 v₀' });
  const initialHeight = page.getByRole('slider', { name: '初始高度 h₀' });
  const progress = page.getByRole('slider', { name: '动画进度' });

  await horizontalSpeed.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(horizontalSpeed).toHaveValue('9');
  await initialHeight.focus();
  await page.keyboard.press('ArrowRight');
  await expect(initialHeight).toHaveValue('19.8');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();

  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(horizontalSpeed).toHaveValue('10');
  await expect(initialHeight).toHaveValue('19.6');
});

test('窄屏平抛示意图可通过 Tab 聚焦并用左右方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /平抛运动图/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');

  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});
