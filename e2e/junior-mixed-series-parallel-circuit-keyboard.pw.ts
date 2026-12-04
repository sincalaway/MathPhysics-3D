import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-mixed-series-parallel-circuit';
const title = '串联与并联组合的混联电路';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('混联控件按实际 Tab 顺序可达，键盘调参同步读数与 SVG 可访问名称', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const voltage = page.getByRole('slider', { name: '理想电源端电压 U' });
  const resistance1 = page.getByRole('slider', { name: '串联电阻 R₁' });
  const resistance2 = page.getByRole('slider', { name: '并联支路电阻 R₂' });
  const resistance3 = page.getByRole('slider', { name: '并联支路电阻 R₃' });
  const readout = page.getByTestId('mixed-series-parallel-readout');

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
  await expect(voltage).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(voltage).toHaveValue('13');
  await page.keyboard.press('Tab');
  await expect(resistance1).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(resistance1).toHaveValue('30');
  await page.keyboard.press('Tab');
  await expect(resistance2).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(resistance2).toHaveValue('20');
  await page.keyboard.press('Tab');
  await expect(resistance3).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(resistance3).toHaveValue('50');

  await expect(readout).toContainText('14.29 Ω');
  await expect(readout).toContainText('44.29 Ω');
  await expect(readout).toContainText('0.29 A');
  await expect(page.getByRole('img', { name: /R1 串联 R2 与 R3 并联.*电源端电压 13\.0 伏，R1 30 欧姆，R2 20 欧姆，R3 50 欧姆.*并联等效电阻 14\.29 欧姆.*总等效电阻 44\.29 欧姆.*总电流和 R1 电流 0\.29 安培/ })).toBeVisible();
});

test('混联动画支持键盘播放、暂停和重置，并恢复进度、参数与读数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const voltage = page.getByRole('slider', { name: '理想电源端电压 U' });
  const resistance1 = page.getByRole('slider', { name: '串联电阻 R₁' });
  const resistance2 = page.getByRole('slider', { name: '并联支路电阻 R₂' });
  const resistance3 = page.getByRole('slider', { name: '并联支路电阻 R₃' });

  await voltage.press('ArrowUp');
  await resistance1.press('ArrowRight');
  await resistance2.press('ArrowRight');
  await resistance3.press('ArrowLeft');
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');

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
  await expect(voltage).toHaveValue('12');
  await expect(resistance1).toHaveValue('20');
  await expect(resistance2).toHaveValue('30');
  await expect(resistance3).toHaveValue('60');
  await expect(page.getByTestId('mixed-series-parallel-readout')).toContainText('20.00 Ω');
  await expect(page.getByTestId('mixed-series-parallel-readout')).toContainText('40.00 Ω');
  await expect(page.getByRole('img', { name: /R1 串联 R2 与 R3 并联.*电源端电压 12\.0 伏，R1 20 欧姆，R2 30 欧姆，R3 60 欧姆.*总等效电阻 40\.00 欧姆/ })).toBeVisible();
});
