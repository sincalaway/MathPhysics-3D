import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-communicating-vessels';
const title = '连通器中的液面平衡';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏连通器示意图可键盘横移，控件顺序与参数读数联动正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const region = page.getByRole('region', { name: /可横向滚动.*左右方向键查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: /速度/ });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const liquidDensity = page.getByRole('slider', { name: '液体密度 ρ' });
  const depth = page.getByRole('slider', { name: /液面至基准面深度/ });
  const readout = page.getByTestId('communicating-vessels-readout');

  await tabUntilFocused(page, region);
  await expect(region).toBeFocused();
  await expect(region).toHaveCSS('outline-style', 'solid');
  const dimensions = await region.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, liquidDensity, depth]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await liquidDensity.press('ArrowRight');
  await depth.press('ArrowLeft');
  await expect(liquidDensity).toHaveValue('1100');
  await expect(depth).toHaveValue('1.5');
  await expect(readout).toContainText('16,170 Pa');
  await expect(page.getByRole('img', { name: /基准面处表压增量 16,170 帕/ })).toBeVisible();
});

test('连通器推导可键盘播放暂停、选择速度、推进步骤并重置参数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const speed = page.getByRole('combobox', { name: /速度/ });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const liquidDensity = page.getByRole('slider', { name: '液体密度 ρ' });
  const depth = page.getByRole('slider', { name: /液面至基准面深度/ });
  const readout = page.getByTestId('communicating-vessels-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await liquidDensity.press('ArrowRight');
  await depth.press('ArrowLeft');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(liquidDensity).toHaveValue('1100');
  await expect(depth).toHaveValue('1.5');
  await expect(page.getByTestId('communicating-vessels-step')).toContainText('得出液面等高条件');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('16,170 Pa');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(liquidDensity).toHaveValue('1000');
  await expect(depth).toHaveValue('2');
  await expect(page.getByTestId('communicating-vessels-step')).toContainText('选同一水平基准面');
  await expect(readout).toContainText('19,600 Pa');
});
