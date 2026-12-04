import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-electric-power-energy';
const title = '直流电路中的电功率与电能';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('电压、电阻和时间滑块按 Tab 顺序可键盘调整并联动电功率与电能', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const voltage = page.getByRole('slider', { name: '电阻两端电压 U' });
  const resistance = page.getByRole('slider', { name: '恒定电阻 R' });
  const duration = page.getByRole('slider', { name: '持续时间 Δt' });
  const readout = page.getByTestId('electric-power-energy-readout');
  const conversion = page.getByTestId('electric-power-energy-conversion');

  await tabUntilFocused(page, play);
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
  await expect(page.getByTestId('electric-power-energy-step')).toContainText('第 3 步 / 3');

  await page.keyboard.press('Tab');
  await expect(voltage).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(voltage).toHaveValue('7');
  await page.keyboard.press('Tab');
  await expect(resistance).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(resistance).toHaveValue('15');
  await page.keyboard.press('Tab');
  await expect(duration).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(duration).toHaveValue('2');

  await expect(readout).toContainText('0.467 A');
  await expect(readout).toContainText('3.27 W');
  await expect(readout).toContainText('2 min（120 s）');
  await expect(readout).toContainText('392 J');
  await expect(conversion).toContainText('392 J = 0.109 Wh = 0.000109 kWh');
  await expect(page.getByRole('img', { name: /电流 0\.467 安培，电阻吸收功率 3\.27 瓦/ })).toBeVisible();
});

test('讲解进度、播放暂停和重置支持键盘操作并恢复默认读数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const voltage = page.getByRole('slider', { name: '电阻两端电压 U' });
  const resistance = page.getByRole('slider', { name: '恒定电阻 R' });
  const duration = page.getByRole('slider', { name: '持续时间 Δt' });
  const readout = page.getByTestId('electric-power-energy-readout');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('electric-power-energy-step')).toContainText('第 3 步 / 3');

  await voltage.focus();
  await page.keyboard.press('ArrowRight');
  await duration.focus();
  await page.keyboard.press('ArrowRight');
  await expect(readout).toContainText('2.45 W');
  await expect(readout).toContainText('294 J');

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
  await expect(voltage).toHaveValue('6');
  await expect(resistance).toHaveValue('20');
  await expect(duration).toHaveValue('1');
  await expect(readout).toContainText('0.300 A');
  await expect(readout).toContainText('1.80 W');
  await expect(readout).toContainText('108 J');
  await expect(page.getByTestId('electric-power-energy-conversion')).toContainText('108 J = 0.0300 Wh = 0.0000300 kWh');
});
