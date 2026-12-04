import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-floating-equilibrium';
const title = '物体漂浮与悬浮的平衡条件';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏漂浮平衡图可键盘横移，控件顺序与浸没读数联动正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const region = page.getByRole('region', { name: /可横向滚动.*左右方向键查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const fluidDensity = page.getByRole('slider', { name: '液体密度 ρ液' });
  const objectDensity = page.getByRole('slider', { name: '物体平均密度 ρ物' });
  const objectVolume = page.getByRole('slider', { name: '物体总体积 V物' });
  const readout = page.getByTestId('floating-equilibrium-readout');

  await tabUntilFocused(page, region);
  await expect(region).toBeFocused();
  await expect(region).toHaveCSS('outline-style', 'solid');
  const dimensions = await region.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, fluidDensity, objectDensity, objectVolume]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await fluidDensity.press('ArrowRight');
  await objectDensity.press('ArrowRight');
  await objectVolume.press('ArrowRight');
  await expect(fluidDensity).toHaveValue('1100');
  await expect(objectDensity).toHaveValue('700');
  await expect(objectVolume).toHaveValue('2.5');
  await expect(readout).toContainText('64%');
  await expect(readout).toContainText('1.59 L');
  await expect(readout).toContainText('17.15 N');
  await expect(page.getByRole('img', { name: /漂浮平衡：浸没 64%，排开液体 1\.59 升；浮力和物重均为 17\.15 牛/ })).toBeVisible();
});

test('漂浮控制器可键盘播放暂停、选择速度、检查悬浮边界并重置', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const fluidDensity = page.getByRole('slider', { name: '液体密度 ρ液' });
  const objectDensity = page.getByRole('slider', { name: '物体平均密度 ρ物' });
  const objectVolume = page.getByRole('slider', { name: '物体总体积 V物' });
  const readout = page.getByTestId('floating-equilibrium-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  for (let index = 0; index < 4; index += 1) await objectDensity.press('ArrowRight');
  await expect(speed).toHaveValue('1.5');
  await expect(objectDensity).toHaveValue('1000');
  await expect(readout).toContainText('100%');
  await expect(readout).toContainText('19.60 N');
  await expect(page.getByRole('img', { name: /完全浸没中性悬浮/ })).toBeVisible();

  await objectDensity.press('ArrowRight');
  await progress.press('End');
  await expect(objectDensity).toHaveValue('1100');
  await expect(fluidDensity).toHaveValue('1000');
  await expect(objectVolume).toHaveValue('2');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(page.getByTestId('floating-equilibrium-step')).toContainText('判断静态平衡条件');
  await expect(page.getByRole('img', { name: /没有无外力支撑的自由漂浮平衡.*净力向下 1\.96 牛/ })).toBeVisible();
  await expect(readout).toContainText('21.56 N');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(fluidDensity).toHaveValue('1000');
  await expect(objectDensity).toHaveValue('600');
  await expect(objectVolume).toHaveValue('2');
  await expect(page.getByTestId('floating-equilibrium-step')).toContainText('比较物体与液体平均密度');
  await expect(readout).toContainText('60%');
  await expect(readout).toContainText('11.76 N');
});
