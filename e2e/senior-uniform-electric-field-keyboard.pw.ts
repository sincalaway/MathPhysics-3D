import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-uniform-electric-field-particle-motion';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('匀强电场示意图、共享控制器与四项参数按预期 Tab 顺序且可键盘调节', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /匀强电场粒子运动图/ });
  await tabUntilFocused(page, stage);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speedControl = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '粒子质量 m' });
  const charge = page.getByRole('slider', { name: '带符号电荷 q' });
  const fieldStrength = page.getByRole('slider', { name: '电场强度 E（沿 +y）' });
  const initialSpeed = page.getByRole('slider', { name: '水平初速度 v₀（沿 +x）' });

  for (const control of [play, reset, speedControl, progress, mass, charge, fieldStrength, initialSpeed]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await mass.focus();
  await expect(mass).toHaveCSS('outline-style', 'solid');
  await expect(mass).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('2.5');

  await charge.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(charge).toHaveValue('1.5');

  await fieldStrength.focus();
  await page.keyboard.press('ArrowRight');
  await expect(fieldStrength).toHaveValue('2250');

  await initialSpeed.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(initialSpeed).toHaveValue('3.5');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
});

test('匀强电场主题播放与重置按钮响应 Enter 和 Space', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const mass = page.getByRole('slider', { name: '粒子质量 m' });
  const charge = page.getByRole('slider', { name: '带符号电荷 q' });
  const fieldStrength = page.getByRole('slider', { name: '电场强度 E（沿 +y）' });
  const initialSpeed = page.getByRole('slider', { name: '水平初速度 v₀（沿 +x）' });
  const progress = page.getByRole('slider', { name: '动画进度' });

  await mass.focus();
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('2.5');
  await charge.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(charge).toHaveValue('1.5');
  await fieldStrength.focus();
  await page.keyboard.press('ArrowRight');
  await expect(fieldStrength).toHaveValue('2250');
  await initialSpeed.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(initialSpeed).toHaveValue('3.5');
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
  await expect(mass).toHaveValue('2');
  await expect(charge).toHaveValue('2');
  await expect(fieldStrength).toHaveValue('2000');
  await expect(initialSpeed).toHaveValue('4');
});

test('窄屏匀强电场示意图可通过 Tab 聚焦并用左右方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /匀强电场粒子运动图/ });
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
