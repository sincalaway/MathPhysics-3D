import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-latent-heat-of-fusion';
const title = '冰在熔点熔化时的潜热';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('潜热控件按实际 Tab 顺序可键盘调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '初始冰质量 m' });
  const readout = page.getByTestId('latent-fusion-readout');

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
  await page.keyboard.press('Tab');
  await expect(mass).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('0.6');

  await expect(readout).toContainText('0.600 kg');
  await expect(readout).toContainText('100%');
  await expect(readout).toContainText('0.600 kg');
  await expect(readout).toContainText('200,400 J');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('刚完成');
  await expect(page.getByTestId('latent-fusion-equation')).toContainText('0.600 kg × 334,000 J/kg = 200,400 J');
  await expect(page.getByRole('img', { name: /初始冰质量 0\.600 千克，熔化分数 100%，已熔化 0\.600 千克，剩余冰 0\.000 千克，吸收热量 200,400 焦耳，完全熔化所需热量 200,400 焦耳/ })).toBeVisible();
});

test('潜热进度、播放暂停和重置支持键盘操作并恢复默认状态', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '初始冰质量 m' });
  const readout = page.getByTestId('latent-fusion-readout');

  await mass.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(mass).toHaveValue('0.4');
  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('刚完成');
  await expect(readout).toContainText('133,600 J');

  await progress.press('Home');
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('未熔化');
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
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(mass).toHaveValue('0.5');
  await expect(readout).toContainText('0.000 kg');
  await expect(readout).toContainText('0 J');
  await expect(page.getByTestId('latent-fusion-step')).toContainText('未熔化');
});
