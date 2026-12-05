import { expect, test, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-vertical-upward-descent';
const title = '竖直上抛：最高点返回抛出高度';

async function expectNoPageOverflow(page: Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('320px 窄屏可键盘聚焦控件，验证最高点、中点与返回高度的下降边界', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expectNoPageOverflow(page, 320);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const initialSpeed = page.getByRole('slider', { name: '向上初速度 v₀' });
  const gravity = page.getByRole('slider', { name: '重力加速度大小 g' });
  const readout = page.getByTestId('vertical-descent-readout');
  const visual = page.getByTestId('vertical-descent-svg');

  await play.focus();
  await expect(play).toBeFocused();
  for (const control of [reset, speed, progress, initialSpeed, gravity]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await expect(readout).toContainText('2.04 s');
  await expect(readout).toContainText('20.41 m');
  await expect(readout).toContainText('0 m/s');
  await expect(visual).toHaveAttribute('aria-label', /位于最高点，速度为零/);
  await expect(page.getByTestId('vertical-descent-velocity-arrow')).toHaveCount(0);

  await progress.focus();
  await progress.press('Home');
  for (let step = 0; step < 50; step += 1) await progress.press('ArrowRight');
  await expect(progress).toHaveValue('0.5');
  await expect(readout).toContainText('1.02 s');
  await expect(readout).toContainText('3.06 s');
  await expect(readout).toContainText('15.31 m');
  await expect(readout).toContainText('-10 m/s');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 3/4');
  const velocityArrow = page.getByTestId('vertical-descent-velocity-arrow');
  await expect(velocityArrow).toHaveCount(1);
  expect(Number(await velocityArrow.getAttribute('y2'))).toBeGreaterThan(Number(await velocityArrow.getAttribute('y1')));

  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(readout).toContainText('4.08 s');
  await expect(readout).toContainText('0 m');
  await expect(readout).toContainText('-20 m/s');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 4/4');
  await expect(visual).toHaveAttribute('aria-label', /已返回抛出高度，速度向下且大小等于初速度；不表示碰撞/);

  await initialSpeed.focus();
  await initialSpeed.press('Home');
  await expect(initialSpeed).toHaveValue('4');
  await gravity.focus();
  await gravity.press('Home');
  await expect(gravity).toHaveValue('9');
  await expect(readout).toContainText('0.44 s');
  await expect(readout).toContainText('-4 m/s');
  await expect(readout).toContainText('−9 m/s²');
  await initialSpeed.press('End');
  await expect(initialSpeed).toHaveValue('30');
  await gravity.press('End');
  await expect(gravity).toHaveValue('10.6');
  await expect(readout).toContainText('5.66 s');
  await expect(readout).toContainText('-30 m/s');
  await expect(readout).toContainText('−10.6 m/s²');
  await expectNoPageOverflow(page, 320);
});

test('最高点下降讲解可用键盘播放暂停、调整速度并重置时间和参数', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const initialSpeed = page.getByRole('slider', { name: '向上初速度 v₀' });
  const gravity = page.getByRole('slider', { name: '重力加速度大小 g' });
  const readout = page.getByTestId('vertical-descent-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await speed.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await initialSpeed.focus();
  await initialSpeed.press('End');
  await expect(initialSpeed).toHaveValue('30');
  await gravity.focus();
  await gravity.press('End');
  await expect(gravity).toHaveValue('10.6');
  await progress.focus();
  await progress.press('End');
  await expect(readout).toContainText('5.66 s');
  await expect(readout).toContainText('-30 m/s');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(initialSpeed).toHaveValue('20');
  await expect(gravity).toHaveValue('9.8');
  await expect(readout).toContainText('2.04 s');
  await expect(readout).toContainText('20.41 m');
  await expect(readout).toContainText('0 m/s');
  await expect(page.getByTestId('vertical-descent-step')).toContainText('讲解步骤 1/4');
});
