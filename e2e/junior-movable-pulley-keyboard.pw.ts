import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-movable-pulley';
const title = '动滑轮的省力与距离关系';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏动滑轮示意区可键盘横移，控件焦点顺序及参数读数可用', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: /左右方向键横向查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const weight = page.getByRole('slider', { name: '负载重力 G' });
  const height = page.getByRole('slider', { name: '负载上升高度 h' });
  const readout = page.getByTestId('movable-pulley-readout');

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  await expect(stage.locator('svg')).not.toHaveAttribute('tabindex');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, weight, height]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await weight.press('ArrowRight');
  await expect(weight).toHaveValue('50');
  await height.press('ArrowRight');
  await expect(height).toHaveValue('0.8');
  await expect(readout).toContainText('25 N');
  await expect(readout).toContainText('1.6 m');
  await expect(readout).toContainText('40 J');
  await expect(readout).toContainText('100%');
});

test('动滑轮讲解可用键盘播放、暂停和重置，恢复默认读数与进度', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const weight = page.getByRole('slider', { name: '负载重力 G' });
  const height = page.getByRole('slider', { name: '负载上升高度 h' });
  const readout = page.getByTestId('movable-pulley-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await weight.press('ArrowRight');
  await height.press('ArrowRight');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(weight).toHaveValue('50');
  await expect(height).toHaveValue('0.8');
  await expect(page.getByTestId('movable-pulley-step')).toContainText('讲解步骤 4/4');
  await expect(readout).toContainText('25 N');
  await expect(readout).toContainText('1.6 m');
  await expect(readout).toContainText('40 J');
  await expect(readout).toContainText('100%');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(weight).toHaveValue('40');
  await expect(height).toHaveValue('0.6');
  await expect(page.getByTestId('movable-pulley-step')).toContainText('讲解步骤 1/4');
  await expect(readout).toContainText('20 N');
  await expect(readout).toContainText('1.2 m');
  await expect(readout).toContainText('24 J');
  await expect(readout).toContainText('100%');
});
