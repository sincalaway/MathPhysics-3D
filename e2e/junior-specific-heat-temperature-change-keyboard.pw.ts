import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-specific-heat-temperature-change';
const title = '比热容与温度变化';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('比热容控件按实际 Tab 顺序可键盘调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const water = page.getByRole('button', { name: '水 · 4184 J/(kg·°C)' });
  const copper = page.getByRole('button', { name: '铜 · 385 J/(kg·°C)' });
  const mass = page.getByRole('slider', { name: '物体质量 m' });
  const temperatureChange = page.getByRole('slider', { name: '升高温度 ΔT' });
  const readout = page.getByTestId('specific-heat-readout');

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
  await expect(water).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(copper).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(mass).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(mass).toHaveValue('0.6');
  await page.keyboard.press('Tab');
  await expect(temperatureChange).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(temperatureChange).toHaveValue('45');

  await expect(readout).toContainText('铜');
  await expect(readout).toContainText('0.60 kg');
  await expect(readout).toContainText('45 °C');
  await expect(readout).toContainText('10,395 J');
  await expect(readout).toContainText('10.4 kJ');
  await expect(page.getByRole('img', { name: /比热容与温度变化示意：铜，质量 0\.60 千克，比热容 385 焦耳每千克每摄氏度；从 20 摄氏度升高 45 摄氏度至 65 摄氏度，传入能量 Q 等于 10,395 焦耳/ })).toBeVisible();
});

test('比热容进度、播放暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass = page.getByRole('slider', { name: '物体质量 m' });
  const temperatureChange = page.getByRole('slider', { name: '升高温度 ΔT' });
  const readout = page.getByTestId('specific-heat-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(page.getByTestId('specific-heat-step')).toContainText('第 3 步 / 3');
  await expect(page.getByTestId('specific-heat-equation')).toContainText('Q = 104,600 J = 104.6 kJ');

  await mass.focus();
  await page.keyboard.press('ArrowRight');
  await temperatureChange.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(readout).toContainText('0.60 kg');
  await expect(readout).toContainText('45 °C');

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
  await expect(mass).toHaveValue('0.5');
  await expect(temperatureChange).toHaveValue('50');
  await expect(readout).toContainText('水');
  await expect(readout).toContainText('104,600 J');
  await expect(readout).toContainText('104.6 kJ');
  await expect(page.getByTestId('specific-heat-step')).toContainText('第 1 步 / 3');
  await expect(page.getByRole('img', { name: /比热容与温度变化示意：水，质量 0\.50 千克，比热容 4,184 焦耳每千克每摄氏度；从 20 摄氏度升高 50 摄氏度至 70 摄氏度，传入能量 Q 等于 104,600 焦耳/ })).toBeVisible();
});
