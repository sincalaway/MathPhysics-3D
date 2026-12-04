import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-echo-distance';
const title = '回声测距：声音往返时间与距离';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('回声测距控件按实际 Tab 顺序可用键盘操作并同步往返读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const soundSpeed = page.getByRole('slider', { name: '声音速度 v' });
  const echoTime = page.getByRole('slider', { name: '回声往返时间 tₑ' });
  const readout = page.getByTestId('echo-distance-readouts');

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
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('68.60 m');
  await expect(page.locator('svg.echo-distance-svg')).toHaveAttribute('aria-label', expect.stringContaining('演示进度 100%'));

  await page.keyboard.press('Tab');
  await expect(soundSpeed).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(soundSpeed).toHaveValue('342');
  await page.keyboard.press('Tab');
  await expect(echoTime).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(echoTime).toHaveValue('0.45');

  await expect(readout).toContainText('76.95 m');
  await expect(readout).toContainText('153.90 m');
  await expect(readout).toContainText('0.45 s');
  await expect(page.locator('svg.echo-distance-svg')).toHaveAttribute('aria-label', expect.stringContaining('声音速度为 342.00 米每秒，回声往返时间为 0.45 秒，单程距离 d 为 76.95 米，往返总路程 2d 为 153.90 米'));
});

test('键盘可控制回声脉冲讲解端点、播放暂停和默认参数重置', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const soundSpeed = page.getByRole('slider', { name: '声音速度 v' });
  const echoTime = page.getByRole('slider', { name: '回声往返时间 tₑ' });
  const readout = page.getByTestId('echo-distance-readouts');

  await progress.focus();
  await page.keyboard.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(readout).toContainText('0%');
  await expect(page.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '72');
  for (let index = 0; index < 50; index += 1) await page.keyboard.press('ArrowRight');
  await expect(progress).toHaveValue('0.5');
  await expect(page.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '548');
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '72');

  await soundSpeed.focus();
  await page.keyboard.press('ArrowLeft');
  await echoTime.focus();
  await page.keyboard.press('ArrowRight');
  await expect(readout).toContainText('76.95 m');
  await expect(readout).toContainText('0.45 s');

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
  await expect(soundSpeed).toHaveValue('343');
  await expect(echoTime).toHaveValue('0.4');
  await expect(readout).toContainText('68.60 m');
  await expect(readout).toContainText('137.20 m');
  await expect(readout).toContainText('0.40 s');
  await expect(page.locator('svg.echo-distance-svg')).toHaveAttribute('aria-label', expect.stringContaining('单程距离 d 为 68.60 米，往返总路程 2d 为 137.20 米'));
});
