import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-hookes-law';
const title = '弹簧弹力与伸长量：胡克定律';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('胡克定律控件按实际 Tab 顺序可用方向键调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const springConstant = page.getByRole('slider', { name: '劲度系数 k' });
  const displacement = page.getByRole('slider', { name: '目标位移 x' });
  const readout = page.getByTestId('hookes-law-readout');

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
  await expect(readout).toContainText('−2.0 N · 向左');

  await page.keyboard.press('Tab');
  await expect(springConstant).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(springConstant).toHaveValue('50');
  await page.keyboard.press('Tab');
  await expect(displacement).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(displacement).toHaveValue('0.03');

  await expect(readout).toContainText('50 N/m');
  await expect(readout).toContainText('+0.030 m');
  await expect(readout).toContainText('−1.5 N · 向左');
  await expect(page.getByRole('img', { name: /胡克定律弹簧示意：劲度系数 50 牛每米，当前位移 \+0\.030 米，弹簧恢复力 −1\.5 牛，方向向左/ })).toBeVisible();
});

test('胡克定律进度、播放暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const springConstant = page.getByRole('slider', { name: '劲度系数 k' });
  const displacement = page.getByRole('slider', { name: '目标位移 x' });
  const readout = page.getByTestId('hookes-law-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('+0.050 m');
  await expect(readout).toContainText('−2.0 N · 向左');
  await expect(page.getByRole('img', { name: /当前位移 \+0\.050 米，弹簧恢复力 −2\.0 牛，方向向左/ })).toBeVisible();

  await springConstant.focus();
  await page.keyboard.press('ArrowRight');
  await displacement.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(springConstant).toHaveValue('50');
  await expect(displacement).toHaveValue('0.04');
  await expect(readout).toContainText('−2.0 N · 向左');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(springConstant).toHaveValue('40');
  await expect(displacement).toHaveValue('0.05');
  await expect(readout).toContainText('0.000 m');
  await expect(readout).toContainText('0.0 N · 为零');
  await expect(page.getByRole('img', { name: /劲度系数 40 牛每米，当前位移 0\.000 米，弹簧恢复力 0\.0 牛，方向为零/ })).toBeVisible();
});
