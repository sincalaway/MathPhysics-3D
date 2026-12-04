import { expect, test, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-gravity-weight';
const title = '重力与质量：地球和月球上的重量对比';

async function expectNoPageOverflow(page: Page, width: number) {
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(width);
}

test('320px 窄屏质量滑块可键盘操作至两端，读数与重量条形同步', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expectNoPageOverflow(page, 320);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '物体质量 m' });
  const readout = page.getByTestId('gravity-weight-readout');
  const visual = page.getByTestId('gravity-weight-svg');
  const earthBar = page.getByTestId('gravity-weight-earth-bar');
  const moonBar = page.getByTestId('gravity-weight-moon-bar');

  await play.focus();
  await expect(play).toBeFocused();
  for (const control of [reset, speed, progress, mass]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  const earthWidth = Number(await earthBar.getAttribute('width'));
  const initialMoonWidth = Number(await moonBar.getAttribute('width'));
  expect(initialMoonWidth / earthWidth).toBeCloseTo(1.62 / 9.8, 2);
  await expect(readout).toContainText('5 kg（两处相同）');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('同一个物体的质量在两处均为 5 千克'));

  await mass.press('ArrowRight');
  await expect(mass).toHaveValue('6');
  await expect(readout).toContainText('6 kg（两处相同）');
  await expect(readout).toContainText('58.8 N');
  await expect(readout).toContainText('9.72 N');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('重力大小 58.8 牛'));
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('重力大小 9.72 牛'));
  expect(Number(await earthBar.getAttribute('width'))).toBe(earthWidth);
  expect(Number(await moonBar.getAttribute('width')) / Number(await earthBar.getAttribute('width'))).toBeCloseTo(1.62 / 9.8, 2);

  await mass.press('End');
  await expect(mass).toHaveValue('10');
  await expect(readout).toContainText('10 kg（两处相同）');
  await expect(readout).toContainText('98 N');
  await expect(readout).toContainText('16.2 N');
  await mass.press('Home');
  await expect(mass).toHaveValue('1');
  await expect(readout).toContainText('1 kg（两处相同）');
  await expect(readout).toContainText('9.8 N');
  await expect(readout).toContainText('1.62 N');
  await expectNoPageOverflow(page, 320);
});

test('讲解可用键盘播放暂停与调速，进度和质量调整后重置回默认状态', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '物体质量 m' });
  const readout = page.getByTestId('gravity-weight-readout');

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
  await mass.focus();
  await mass.press('End');
  await expect(readout).toContainText('10 kg（两处相同）');
  await expect(readout).toContainText('98 N');
  await expect(readout).toContainText('16.2 N');
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(page.getByTestId('gravity-weight-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(reset).toBeFocused();
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(mass).toHaveValue('5');
  await expect(readout).toContainText('5 kg（两处相同）');
  await expect(readout).toContainText('49 N');
  await expect(readout).toContainText('8.1 N');
  await expect(page.getByTestId('gravity-weight-step')).toContainText('讲解步骤 1/4');
});
