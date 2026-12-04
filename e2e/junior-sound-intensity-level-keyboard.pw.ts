import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-sound-intensity-level';
const title = '声音强度与分贝：距离平方反比';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('声强参数按实际 Tab 顺序支持键盘调整并同步计算读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const referenceLevel = page.getByRole('slider', { name: '1.00 m 参考声强级 β₁' });
  const distance = page.getByRole('slider', { name: '观察距离 r' });
  const readout = page.getByTestId('sound-intensity-readouts');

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
  await expect(page.getByTestId('sound-intensity-lesson-step')).toContainText('第 4 步');

  await page.keyboard.press('Tab');
  await expect(referenceLevel).toBeFocused();
  await page.keyboard.press('End');
  await expect(referenceLevel).toHaveValue('80');
  await expect(readout).toContainText('1.00 × 10⁻⁴ W/m²');
  await expect(readout).toContainText('80.00 dB');

  await page.keyboard.press('Tab');
  await expect(distance).toBeFocused();
  await page.keyboard.press('End');
  await expect(distance).toHaveValue('8');
  await expect(readout).toContainText('8.00 m');
  await expect(readout).toContainText('1.56 × 10⁻⁶ W/m²');
  await expect(readout).toContainText('61.94 dB');
  await expect(page.getByTestId('sound-intensity-current-wavefront')).toHaveAttribute('r', '96');
  await expect(page.locator('svg.sound-intensity-svg')).toHaveAttribute('aria-label', expect.stringContaining('参考距离 1.00 米处声强级 80.0 分贝，观察距离 8.00 米处声强 1.56 × 10⁻⁶ 瓦每平方米、声强级 61.94 分贝'));
});

test('距离加倍的声强与分贝变化、讲解步骤、播放和重置支持键盘操作', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const referenceLevel = page.getByRole('slider', { name: '1.00 m 参考声强级 β₁' });
  const distance = page.getByRole('slider', { name: '观察距离 r' });
  const readout = page.getByTestId('sound-intensity-readouts');

  await distance.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(distance).toHaveValue('2');
  await expect(readout).toContainText('2.00 m');
  await expect(readout).toContainText('2.50 × 10⁻⁷ W/m²');
  await expect(readout).toContainText('53.98 dB');
  await expect(page.locator('svg.sound-intensity-svg')).toHaveAttribute('aria-label', expect.stringContaining('观察距离 2.00 米处声强 2.50 × 10⁻⁷ 瓦每平方米、声强级 53.98 分贝'));

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('sound-intensity-lesson-step')).toContainText('第 1 步');
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('sound-intensity-lesson-step')).toContainText('第 4 步');

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await referenceLevel.focus();
  await page.keyboard.press('ArrowRight');
  await expect(referenceLevel).toHaveValue('65');
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(referenceLevel).toHaveValue('60');
  await expect(distance).toHaveValue('1');
  await expect(readout).toContainText('1.00 m');
  await expect(readout).toContainText('1.00 × 10⁻⁶ W/m²');
  await expect(readout).toContainText('60.00 dB');
  await expect(page.getByTestId('sound-intensity-lesson-step')).toContainText('第 1 步');
  await expect(page.getByTestId('sound-intensity-current-wavefront')).toHaveAttribute('r', '12');
});
