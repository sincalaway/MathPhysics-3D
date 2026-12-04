import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-fixed-pulley';
const title = '定滑轮改变用力方向：力与距离关系';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('定滑轮示意区和参数按实际 Tab 顺序可达并同步力、距离与功读数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: /定滑轮图形.*左右方向键横向查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '负载质量 m' });
  const height = page.getByRole('slider', { name: '负载上升高度 h' });
  const readout = page.getByTestId('fixed-pulley-readout');

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, mass, height]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('fixed-pulley-step')).toContainText('讲解步骤 4/4');

  await mass.focus();
  await page.keyboard.press('End');
  await expect(mass).toHaveValue('10');
  await expect(readout).toContainText('98 N');
  await height.focus();
  await page.keyboard.press('End');
  await expect(height).toHaveValue('1');
  await expect(readout).toContainText('1 m');
  await expect(readout).toContainText('98 J');
  await expect(readout).toContainText('1 / 100%');
  await expect(page.getByTestId('fixed-pulley-load')).toHaveAttribute('y', '162');
  await expect(page.getByTestId('fixed-pulley-rope-end')).toHaveAttribute('cy', '226');
  await expect(page.locator('svg.fixed-pulley-visual')).toHaveAttribute('aria-label', expect.stringContaining('质量 10.0 千克，负载重力 G=98 牛；固定滑轮将向下的施力方向改为负载向上运动，但不省力；自由端拉力 F=98 牛'));
});

test('键盘可调节质量和高度、控制讲解位移、播放暂停并重置默认值', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const stage = page.getByRole('region', { name: /定滑轮图形.*左右方向键横向查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '负载质量 m' });
  const height = page.getByRole('slider', { name: '负载上升高度 h' });
  const readout = page.getByTestId('fixed-pulley-readout');

  await mass.focus();
  await page.keyboard.press('Home');
  await expect(mass).toHaveValue('1');
  await expect(readout).toContainText('9.8 N');
  await height.focus();
  await page.keyboard.press('Home');
  await expect(height).toHaveValue('0.2');
  await expect(readout).toContainText('0.2 m');
  await expect(readout).toContainText('1.96 J');

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('fixed-pulley-step')).toContainText('讲解步骤 1/4');
  await expect(page.getByTestId('fixed-pulley-load')).toHaveAttribute('y', '224');
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('fixed-pulley-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('fixed-pulley-load')).toHaveAttribute('y', '211.6');
  await expect(page.getByTestId('fixed-pulley-rope-end')).toHaveAttribute('cy', '176.4');

  await stage.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(mass).toHaveValue('5');
  await expect(height).toHaveValue('0.5');
  await expect(speed).toHaveValue('1');
  await expect(readout).toContainText('49 N');
  await expect(readout).toContainText('0.5 m');
  await expect(readout).toContainText('24.5 J');
  await expect(page.getByTestId('fixed-pulley-step')).toContainText('讲解步骤 1/4');
  await expect(page.getByTestId('fixed-pulley-load')).toHaveAttribute('y', '224');
  await expect(page.getByTestId('fixed-pulley-rope-end')).toHaveAttribute('cy', '164');
});
