import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-momentum-conservation-inelastic-collision';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('碰撞主题参数与进度滑块可由 Tab 和方向键操作，且焦点可见', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /动量守恒碰撞图/ });
  await tabUntilFocused(page, stage);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '物体 1 质量 m₁' });
  const mass2 = page.getByRole('slider', { name: '物体 2 质量 m₂' });
  const velocity1 = page.getByRole('slider', { name: '物体 1 碰前速度 u₁（+x 向右）' });
  const velocity = page.getByRole('slider', { name: '物体 2 碰前速度 u₂（+x 向右）' });

  for (const control of [play, reset, speed, progress, mass, mass2, velocity1, velocity]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await mass.focus();
  await expect(mass).toBeFocused();
  await expect(mass).toHaveCSS('outline-style', 'solid');
  await expect(mass).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('2.5');

  await velocity.focus();
  await expect(velocity).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(velocity).toHaveValue('0.5');

  await progress.focus();
  await expect(progress).toBeFocused();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /模型碰后状态：共同运动/);
});

test('碰撞主题播放与重置按钮可由 Enter 和 Space 激活', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  await tabUntilFocused(page, play);
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();

  await page.keyboard.press('Space');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeFocused();
  await page.keyboard.press('Tab');
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await expect(reset).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(page.getByRole('slider', { name: '物体 1 质量 m₁' })).toHaveValue('2');
});

test('窄屏碰撞图可通过 Tab 聚焦并用左右方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /动量守恒碰撞图/ });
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
