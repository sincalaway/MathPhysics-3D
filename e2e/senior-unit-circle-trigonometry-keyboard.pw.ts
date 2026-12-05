import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-unit-circle-trigonometry';
const title = '单位圆上的三角函数';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('单位圆示意图在 Tab 顺序中不可达');
}

test('320px 窄屏单位圆示意图可键盘横移，动画控件按 Tab 顺序可达', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: /单位圆与正弦曲线图/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const angle = page.getByRole('slider', { name: '目标角度 θ' });
  for (const control of [play, reset, speed, progress, angle]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});

test('角度滑块以 Home、End 和方向键同步单位圆坐标与正弦曲线读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const angle = page.getByRole('slider', { name: '目标角度 θ' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const visual = page.getByRole('img', { name: /单位圆角度/ });
  const readout = page.locator('.senior-animation-readout');
  const sinePoint = page.locator('.sine-curve-point');

  await angle.focus();
  await angle.press('Home');
  await expect(angle).toHaveValue('0');
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(visual).toHaveAttribute('aria-label', '单位圆角度 0.0 度，余弦 1.000，正弦 0.000');
  await expect(readout).toContainText('θ = 0.0°');
  await expect(readout).toContainText('cos θ = 1.000');
  await expect(readout).toContainText('sin θ = 0.000');
  await expect(sinePoint).toHaveAttribute('cx', '365');
  await expect(sinePoint).toHaveAttribute('cy', '165');

  await angle.focus();
  for (let step = 0; step < 6; step += 1) await page.keyboard.press('ArrowRight');
  await expect(angle).toHaveValue('90');
  await expect(visual).toHaveAttribute('aria-label', '单位圆角度 90.0 度，余弦 0.000，正弦 1.000');
  await expect(readout).toContainText('cos θ = 0.000');
  await expect(readout).toContainText('sin θ = 1.000');
  await expect(sinePoint).toHaveAttribute('cx', '441.25');
  await expect(sinePoint).toHaveAttribute('cy', '83');

  for (let step = 0; step < 6; step += 1) await page.keyboard.press('ArrowRight');
  await expect(angle).toHaveValue('180');
  await expect(visual).toHaveAttribute('aria-label', '单位圆角度 180.0 度，余弦 -1.000，正弦 0.000');
  await expect(readout).toContainText('cos θ = -1.000');
  await expect(readout).toContainText('sin θ = 0.000');
  await expect(sinePoint).toHaveAttribute('cx', '517.5');
  await expect(sinePoint).toHaveAttribute('cy', '165');

  await angle.press('End');
  await expect(angle).toHaveValue('360');
  await expect(visual).toHaveAttribute('aria-label', '单位圆角度 360.0 度，余弦 1.000，正弦 0.000');
  await expect(readout).toContainText('θ = 360.0°');
  await expect(sinePoint).toHaveAttribute('cx', '670');
  await expect(sinePoint).toHaveAttribute('cy', '165');
});

test('播放暂停、讲解速度和重置都可键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const angle = page.getByRole('slider', { name: '目标角度 θ' });

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await angle.focus();
  await angle.press('End');
  await progress.focus();
  await progress.press('End');
  await expect(page.getByRole('img', { name: '单位圆角度 360.0 度，余弦 1.000，正弦 0.000' })).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(progress).toHaveValue('0');
  await expect(angle).toHaveValue('60');
  await expect(speed).toHaveValue('1');
  await expect(page.getByRole('img', { name: '单位圆角度 0.0 度，余弦 1.000，正弦 0.000' })).toBeVisible();
});
