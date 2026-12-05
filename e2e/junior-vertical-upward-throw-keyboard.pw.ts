import { expect, test, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-vertical-upward-throw';
const title = '竖直上抛：速度变化与最大高度';

async function expectNoPageOverflow(page: Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('320px 窄屏参数与控件可键盘聚焦，初速度和重力端点保持最高点约束', async ({ page }) => {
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
  const readout = page.getByTestId('vertical-throw-readout');
  const visual = page.getByTestId('vertical-throw-svg');

  await play.focus();
  await expect(play).toBeFocused();
  for (const control of [reset, speed, progress, initialSpeed, gravity]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await expect(readout).toContainText('20 m/s');
  await expect(readout).toContainText('−9.8 m/s²');

  await initialSpeed.focus();
  await initialSpeed.press('ArrowRight');
  await expect(initialSpeed).toHaveValue('22');
  await gravity.press('ArrowRight');
  await expect(gravity).toHaveValue('10');
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(readout).toContainText('2.2 s');
  await expect(readout).toContainText('24.2 m');
  await expect(readout).toContainText('0 m/s');
  await expect(readout).toContainText('−10 m/s²');
  await expect(page.getByTestId('vertical-throw-step')).toContainText('讲解步骤 4/4');
  await expect(visual).toHaveAttribute('aria-label', /初速度 22 米每秒/);
  await expect(visual).toHaveAttribute('aria-label', /当前相对抛出位置高度 24.2 米，向上速度 0 米每秒/);
  await expect(visual).toHaveAttribute('aria-label', /加速度仍为向下 10 米每二次方秒/);
  await expect(page.getByTestId('vertical-throw-velocity-arrow')).toHaveCount(0);
  const gravityArrow = page.getByTestId('vertical-throw-gravity-arrow');
  expect(Number(await gravityArrow.getAttribute('y2'))).toBeGreaterThan(Number(await gravityArrow.getAttribute('y1')));

  await initialSpeed.press('Home');
  await expect(initialSpeed).toHaveValue('4');
  await gravity.press('Home');
  await expect(gravity).toHaveValue('9');
  await expect(readout).toContainText('0.44 s');
  await expect(readout).toContainText('0.89 m');
  await expect(readout).toContainText('−9 m/s²');
  await initialSpeed.press('End');
  await expect(initialSpeed).toHaveValue('30');
  await gravity.press('End');
  await expect(gravity).toHaveValue('10.6');
  await expect(readout).toContainText('2.83 s');
  await expect(readout).toContainText('42.45 m');
  await expect(readout).toContainText('−10.6 m/s²');
  await expectNoPageOverflow(page, 320);
});

test('竖直上抛讲解可键盘播放暂停、调节速度并将参数重置到默认值', async ({ page }) => {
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
  const readout = page.getByTestId('vertical-throw-readout');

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
  await expect(readout).toContainText('2.83 s');
  await expect(readout).toContainText('42.45 m');
  await expect(readout).toContainText('0 m/s');
  await expect(readout).toContainText('−10.6 m/s²');
  await expect(page.getByTestId('vertical-throw-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(initialSpeed).toHaveValue('20');
  await expect(gravity).toHaveValue('9.8');
  await expect(readout).toContainText('20 m/s');
  await expect(readout).toContainText('−9.8 m/s²');
  await expect(readout).toContainText('20.41 m');
  await expect(page.getByTestId('vertical-throw-step')).toContainText('讲解步骤 1/4');
});
