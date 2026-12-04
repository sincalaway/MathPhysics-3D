import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-object-buoyancy-condition';
const title = '物体的浮沉条件';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏浮沉受力图可键盘横移，控件顺序与密度读数联动正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const region = page.getByRole('region', { name: /可横向滚动.*左右方向键查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const fluidDensity = page.getByRole('slider', { name: '液体密度 ρ液' });
  const objectDensity = page.getByRole('slider', { name: '物体密度 ρ物' });
  const volume = page.getByRole('slider', { name: '完全浸没体积 V' });
  const readout = page.getByTestId('buoyancy-condition-readout');

  await tabUntilFocused(page, region);
  await expect(region).toBeFocused();
  await expect(region).toHaveCSS('outline-style', 'solid');
  const dimensions = await region.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, fluidDensity, objectDensity, volume]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await fluidDensity.press('ArrowRight');
  await objectDensity.press('ArrowRight');
  await volume.press('ArrowRight');
  await expect(fluidDensity).toHaveValue('1100');
  await expect(objectDensity).toHaveValue('900');
  await expect(volume).toHaveValue('2.5');
  await expect(readout).toContainText('26.95 N');
  await expect(readout).toContainText('22.05 N');
  await expect(readout).toContainText('+4.90 N · 向上');
  await expect(page.getByRole('img', { name: /浮力 26\.95 牛，物重 22\.05 牛，合力 \+4\.90 牛，.*上浮趋势/ })).toBeVisible();
});

test('浮沉讲解可键盘播放暂停、选择速度、推进步骤并重置默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const fluidDensity = page.getByRole('slider', { name: '液体密度 ρ液' });
  const objectDensity = page.getByRole('slider', { name: '物体密度 ρ物' });
  const volume = page.getByRole('slider', { name: '完全浸没体积 V' });
  const readout = page.getByTestId('buoyancy-condition-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await objectDensity.press('ArrowRight');
  await objectDensity.press('ArrowRight');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(fluidDensity).toHaveValue('1000');
  await expect(objectDensity).toHaveValue('1000');
  await expect(volume).toHaveValue('2');
  await expect(page.getByTestId('buoyancy-condition-step')).toContainText('判断合力与初始加速度');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('0.00 N · 为零');
  await expect(page.getByRole('img', { name: /中性（初始加速度为零）/ })).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(fluidDensity).toHaveValue('1000');
  await expect(objectDensity).toHaveValue('800');
  await expect(volume).toHaveValue('2');
  await expect(page.getByTestId('buoyancy-condition-step')).toContainText('确认完全浸没');
  await expect(readout).toContainText('+3.92 N · 向上');
});
