import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-joule-heating';
const title = '焦耳定律与电流的热效应';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('焦耳热控件按实际 Tab 顺序可键盘调参并同步读数与 SVG 名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const current = page.getByRole('slider', { name: '稳态电流 I' });
  const resistance = page.getByRole('slider', { name: '恒定电阻 R' });
  const duration = page.getByRole('slider', { name: '持续时间 Δt' });
  const readout = page.getByTestId('joule-heating-readout');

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
  await expect(current).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(current).toHaveValue('0.6');
  await page.keyboard.press('Tab');
  await expect(resistance).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(resistance).toHaveValue('25');
  await page.keyboard.press('Tab');
  await expect(duration).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(duration).toHaveValue('2');

  await expect(readout).toContainText('0.600 A');
  await expect(readout).toContainText('25.0 Ω');
  await expect(readout).toContainText('2 min（120 s）');
  await expect(readout).toContainText('9.00 W');
  await expect(readout).toContainText('1,080 J');
  await expect(readout).toContainText('0.300 Wh');
  await expect(page.getByRole('img', { name: /理想稳态直流电流 0\.600 安培通过恒定欧姆电阻 25\.0 欧姆，持续 2 分钟即 120 秒；电阻耗散功率 9\.00 瓦，产生热量 1,080 焦耳，等于 0\.300 瓦时/ })).toBeVisible();
});

test('焦耳热进度、播放暂停和重置支持键盘操作并恢复默认参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const current = page.getByRole('slider', { name: '稳态电流 I' });
  const resistance = page.getByRole('slider', { name: '恒定电阻 R' });
  const duration = page.getByRole('slider', { name: '持续时间 Δt' });
  const readout = page.getByTestId('joule-heating-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('joule-heating-step')).toContainText('第 3 步 / 3');
  await expect(page.getByTestId('joule-heating-equation')).toContainText('Q = PΔt = 300 J');

  await current.focus();
  await page.keyboard.press('ArrowRight');
  await resistance.focus();
  await page.keyboard.press('ArrowRight');
  await duration.focus();
  await page.keyboard.press('ArrowRight');
  await expect(readout).toContainText('0.600 A');
  await expect(readout).toContainText('25.0 Ω');
  await expect(readout).toContainText('2 min（120 s）');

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
  await expect(current).toHaveValue('0.5');
  await expect(resistance).toHaveValue('20');
  await expect(duration).toHaveValue('1');
  await expect(readout).toContainText('5.00 W');
  await expect(readout).toContainText('300 J');
  await expect(readout).toContainText('0.0833 Wh');
  await expect(page.getByTestId('joule-heating-step')).toContainText('第 1 步 / 3');
  await expect(page.getByRole('img', { name: /理想稳态直流电流 0\.500 安培通过恒定欧姆电阻 20\.0 欧姆，持续 1 分钟即 60 秒；电阻耗散功率 5\.00 瓦，产生热量 300 焦耳，等于 0\.0833 瓦时/ })).toBeVisible();
});
