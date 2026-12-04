import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-sound-wave-speed-frequency-wavelength';
const title = '声音的波速、频率与波长';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('声波关系控件按实际 Tab 顺序支持键盘切介质与调频并同步读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const air = page.getByRole('button', { name: '空气' });
  const freshwater = page.getByRole('button', { name: '淡水' });
  const frequency = page.getByRole('slider', { name: '声源频率 f' });
  const readout = page.getByTestId('sound-wave-readouts');

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(reset).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(speed).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await page.keyboard.press('Tab');
  await expect(progress).toBeFocused();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('sound-wave-lesson-step')).toContainText('第 4 步');

  await page.keyboard.press('Tab');
  await expect(air).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(freshwater).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(freshwater).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('1480 m/s');
  await expect(readout).toContainText('500 Hz');
  await expect(readout).toContainText('2.960 m');

  await page.keyboard.press('Tab');
  await expect(frequency).toBeFocused();
  await page.keyboard.press('End');
  await expect(frequency).toHaveValue('1000');
  await expect(readout).toContainText('1.480 m');
  await expect(page.locator('svg.sound-wave-svg')).toHaveAttribute('aria-label', expect.stringContaining('淡水（约 20°C），声速 1480 米每秒，声源频率 1000 赫兹，波长 1.480 米'));
});

test('频率范围端点、讲解步骤、播放暂停和重置均支持键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const air = page.getByRole('button', { name: '空气' });
  const freshwater = page.getByRole('button', { name: '淡水' });
  const frequency = page.getByRole('slider', { name: '声源频率 f' });
  const readout = page.getByTestId('sound-wave-readouts');

  await frequency.focus();
  await page.keyboard.press('Home');
  await expect(frequency).toHaveValue('200');
  await expect(readout).toContainText('1.715 m');
  await page.keyboard.press('End');
  await expect(frequency).toHaveValue('1000');
  await expect(readout).toContainText('0.343 m');

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('sound-wave-lesson-step')).toContainText('第 1 步');
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('sound-wave-lesson-step')).toContainText('第 4 步');

  await freshwater.focus();
  await page.keyboard.press('Space');
  await expect(freshwater).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('1480 m/s');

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
  await expect(frequency).toHaveValue('500');
  await expect(air).toHaveAttribute('aria-pressed', 'true');
  await expect(freshwater).toHaveAttribute('aria-pressed', 'false');
  await expect(readout).toContainText('343 m/s');
  await expect(readout).toContainText('500 Hz');
  await expect(readout).toContainText('0.686 m');
  await expect(page.locator('svg.sound-wave-svg')).toHaveAttribute('aria-label', expect.stringContaining('空气（约 20°C），声速 343 米每秒，声源频率 500 赫兹，波长 0.686 米'));
});
