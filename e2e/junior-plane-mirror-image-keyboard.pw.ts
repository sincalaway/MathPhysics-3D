import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-plane-mirror-image';
const title = '平面镜成像的物像关系';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('平面镜成像控件按 Tab 顺序可键盘调整并联动物像读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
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
  await expect(page.getByTestId('plane-mirror-image-step')).toContainText('第 3 步 / 3');
  await page.keyboard.press('Tab');
  await expect(objectDistance).toBeFocused();
  await expect(objectDistance).toHaveCSS('outline-style', 'solid');
  await expect(objectDistance).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(objectDistance).toHaveValue('2');
  await page.keyboard.press('Tab');
  await expect(objectHeight).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(objectHeight).toHaveValue('1.5');

  const readout = page.getByTestId('plane-mirror-image-readout');
  await expect(readout).toContainText('2.00 m');
  await expect(readout).toContainText('1.50 m / 1.50 m');
  await expect(page.getByRole('img', { name: /物距 2\.00 米，像距 2\.00 米；物高 1\.50 米，像高 1\.50 米/ })).toBeVisible();
});

test('平面镜成像可键盘播放暂停，并由重置恢复参数与讲解起点', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const objectDistance = page.getByRole('slider', { name: '物距 dₒ' });
  const objectHeight = page.getByRole('slider', { name: '物高 hₒ' });

  await play.focus();
  await page.keyboard.press('Enter');
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await objectDistance.focus();
  await page.keyboard.press('End');
  await expect(objectDistance).toHaveValue('3');
  await objectHeight.focus();
  await page.keyboard.press('Home');
  await expect(objectHeight).toHaveValue('0.5');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('plane-mirror-image-step')).toContainText('第 3 步 / 3');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(objectDistance).toHaveValue('1.5');
  await expect(objectHeight).toHaveValue('1');
  await expect(page.getByTestId('plane-mirror-image-readout')).toContainText('1.50 m');
  await expect(page.getByTestId('plane-mirror-image-readout')).toContainText('1.00 m / 1.00 m');
  await expect(page.getByTestId('plane-mirror-image-step')).toContainText('第 1 步 / 3');
});
