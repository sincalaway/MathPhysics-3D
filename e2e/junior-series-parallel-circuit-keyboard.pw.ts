import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-series-parallel-circuit';
const title = '串联与并联电路中的电流、电压关系';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('串并联控件按实际 Tab 顺序可达，连接方式与三个参数可键盘调整并同步读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const series = page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '串联' });
  const parallel = page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '并联' });
  const voltage = page.getByRole('slider', { name: '电源电压 U' });
  const resistance1 = page.getByRole('slider', { name: '电阻 R₁' });
  const resistance2 = page.getByRole('slider', { name: '电阻 R₂' });
  const readout = page.getByTestId('series-parallel-readout');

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
  await expect(series).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(parallel).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(parallel).toHaveAttribute('aria-pressed', 'true');
  await expect(readout).toContainText('12.00 Ω');
  await expect(readout).toContainText('0.50 A');
  await page.keyboard.press('Tab');
  await expect(voltage).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(voltage).toHaveValue('7');
  await expect(readout).toContainText('0.58 A');
  await page.keyboard.press('Tab');
  await expect(resistance1).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(resistance1).toHaveValue('25');
  await expect(readout).toContainText('13.64 Ω');
  await page.keyboard.press('Tab');
  await expect(resistance2).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(resistance2).toHaveValue('25');
  await expect(readout).toContainText('12.50 Ω');
  await expect(page.getByRole('img', { name: /并联电路.*电源电压 7\.0 伏，电阻一 25 欧姆，电阻二 25 欧姆/ })).toBeVisible();
});

test('串并联动画支持键盘播放、暂停和重置，并恢复连接方式、参数与进度', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const parallel = page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '并联' });
  const voltage = page.getByRole('slider', { name: '电源电压 U' });
  const resistance1 = page.getByRole('slider', { name: '电阻 R₁' });
  const resistance2 = page.getByRole('slider', { name: '电阻 R₂' });

  await parallel.click();
  await voltage.press('ArrowUp');
  await resistance1.press('ArrowRight');
  await resistance2.press('ArrowRight');
  await progress.focus();
  await progress.press('End');
  await expect(progress).toHaveValue('1');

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
  await expect(page.getByRole('group', { name: '电路连接方式' }).getByRole('button', { name: '串联' })).toHaveAttribute('aria-pressed', 'true');
  await expect(voltage).toHaveValue('6');
  await expect(resistance1).toHaveValue('20');
  await expect(resistance2).toHaveValue('30');
  await expect(page.getByTestId('series-parallel-readout')).toContainText('50.00 Ω');
});

test('320px 窄屏下串并联 SVG 按实际实现不增加 Tab 停靠点且页面无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();

  const image = page.getByRole('img', { name: /串联电路.*电源电压 6\.0 伏，电阻一 20 欧姆，电阻二 30 欧姆/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const controls = [
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '播放速度' }),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('button', { name: '串联' }),
    page.getByRole('button', { name: '并联' }),
    page.getByRole('slider', { name: '电源电压 U' }),
    page.getByRole('slider', { name: '电阻 R₁' }),
    page.getByRole('slider', { name: '电阻 R₂' }),
  ];
  await tabUntilFocused(page, play);
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});
