import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-impulse-momentum-1d';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('冲量主题共享控制器与参数滑块按预期 Tab 顺序且可键盘调节', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /一维冲量与动量变化示意图/ });
  await tabUntilFocused(page, stage);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '质量 m' });
  const velocity = page.getByRole('slider', { name: '初速度 vᵢ（+x 向右）' });
  const averageForce = page.getByRole('slider', { name: '平均合外力 F̄ₙₑₜ（Δt>0 时有定义，向右为正）' });
  const duration = page.getByRole('slider', { name: '作用时间 Δt' });

  for (const control of [play, reset, speed, progress, mass, velocity, averageForce, duration]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await mass.focus();
  await expect(mass).toHaveCSS('outline-style', 'solid');
  await expect(mass).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('2.5');

  await velocity.focus();
  await page.keyboard.press('ArrowRight');
  await expect(velocity).toHaveValue('-2');

  await averageForce.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(averageForce).toHaveValue('9');

  await duration.focus();
  await page.keyboard.press('ArrowRight');
  await expect(duration).toHaveValue('0.9');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
});

test('冲量主题播放和重置按钮响应 Enter 与 Space', async ({ page }) => {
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
  await expect(page.getByRole('slider', { name: '质量 m' })).toHaveValue('2');
  await expect(page.getByRole('slider', { name: '初速度 vᵢ（+x 向右）' })).toHaveValue('-3');
});

test('窄屏冲量示意图可通过 Tab 聚焦并用左右方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /一维冲量与动量变化示意图/ });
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
