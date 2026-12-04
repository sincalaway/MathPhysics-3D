import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-converging-lens-real-image';
const title = '理想凸透镜成像：物体位于焦距外';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('凸透镜成实像控件按 Tab 顺序可调参并联动像距与像高读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const focalLength = page.getByRole('slider', { name: '焦距 f' });
  const objectDistance = page.getByRole('slider', { name: '物距 dₒ' });
  const objectHeight = page.getByRole('slider', { name: '物高 hₒ' });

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
  await expect(page.getByTestId('converging-lens-step')).toContainText('第 3 步 / 3');

  await page.keyboard.press('Tab');
  await expect(focalLength).toBeFocused();
  await expect(focalLength).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('ArrowDown');
  await expect(focalLength).toHaveValue('0.9');
  await page.keyboard.press('Tab');
  await expect(objectDistance).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(objectDistance).toHaveValue('2.1');
  await page.keyboard.press('Tab');
  await expect(objectHeight).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(objectHeight).toHaveValue('1.5');

  const readout = page.getByTestId('converging-lens-readout');
  await expect(readout).toContainText('0.90 m');
  await expect(readout).toContainText('2.10 m');
  await expect(readout).toContainText('1.58 m');
  await expect(readout).toContainText('-1.13 m');
  await expect(readout).toContainText('-0.75');
  await expect(page.getByTestId('converging-lens-classification')).toContainText('物在 2f 以外，像在 f 与 2f 之间；像缩小、倒立');
  await expect(page.getByRole('img', { name: /焦距 0\.90 米，物距 2\.10 米，像距 1\.58 米；物高 1\.50 米，带符号像高 -1\.13 米，放大率 -0\.75，倒立实像/ })).toBeVisible();
});

test('键盘可播放暂停，且重置恢复参数、速度与成像讲解起点', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const focalLength = page.getByRole('slider', { name: '焦距 f' });
  const objectDistance = page.getByRole('slider', { name: '物距 dₒ' });
  const objectHeight = page.getByRole('slider', { name: '物高 hₒ' });

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.focus();
  await page.keyboard.press('End');
  await expect(speed).toHaveValue('2');
  await focalLength.focus();
  await page.keyboard.press('Home');
  await expect(focalLength).toHaveValue('0.5');
  await objectDistance.focus();
  await page.keyboard.press('End');
  await expect(objectDistance).toHaveValue('4');
  await objectHeight.focus();
  await page.keyboard.press('End');
  await expect(objectHeight).toHaveValue('2');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('converging-lens-step')).toContainText('第 3 步 / 3');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(focalLength).toHaveValue('1');
  await expect(objectDistance).toHaveValue('2');
  await expect(objectHeight).toHaveValue('1');
  await expect(page.getByTestId('converging-lens-readout')).toContainText('2.00 m');
  await expect(page.getByTestId('converging-lens-readout')).toContainText('-1.00');
  await expect(page.getByTestId('converging-lens-step')).toContainText('第 1 步 / 3');
});
