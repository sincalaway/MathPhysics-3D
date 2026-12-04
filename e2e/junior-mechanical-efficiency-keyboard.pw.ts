import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-mechanical-efficiency';
const title = '斜面提升中的机械效率';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏机械效率示意图与控件可访问，Tab 顺序和键盘参数读数联动正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const image = page.getByRole('img', { name: /斜面提升中的机械效率示意/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const weight = page.getByRole('slider', { name: '负载重力 G' });
  const height = page.getByRole('slider', { name: '竖直高度 h' });
  const slopeLength = page.getByRole('slider', { name: '斜面长度 s' });
  const resistance = page.getByRole('slider', { name: '等效阻力 R' });
  const readout = page.getByTestId('mechanical-efficiency-readout');

  await tabUntilFocused(page, play);
  for (const control of [play, reset, speed, progress, weight, height, slopeLength, resistance]) {
    if (control !== play) await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await weight.press('ArrowRight');
  await expect(weight).toHaveValue('40');
  await expect(readout).toContainText('21 N');
  await expect(readout).toContainText('105 J');
  await expect(readout).toContainText('80 J');
  await expect(readout).toContainText('76.19%');

  await height.press('ArrowRight');
  await expect(height).toHaveValue('3');
  await expect(readout).toContainText('29 N');
  await expect(readout).toContainText('145 J');
  await expect(readout).toContainText('120 J');
  await expect(readout).toContainText('82.76%');

  await slopeLength.press('ArrowRight');
  await expect(slopeLength).toHaveValue('6');
  await expect(readout).toContainText('25 N');
  await expect(readout).toContainText('150 J');
  await expect(readout).toContainText('80%');

  await resistance.press('ArrowLeft');
  await expect(resistance).toHaveValue('0');
  await expect(readout).toContainText('20 N');
  await expect(readout).toContainText('120 J');
  await expect(readout).toContainText('0 J');
  await expect(readout).toContainText('100%');

  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('mechanical-efficiency-step')).toContainText('讲解步骤 4/4');
  await expect(page.getByTestId('mechanical-efficiency-step')).toContainText('理想无损边界');
});

test('机械效率讲解支持键盘播放、暂停，重置恢复默认参数、进度与能量读数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const weight = page.getByRole('slider', { name: '负载重力 G' });
  const height = page.getByRole('slider', { name: '竖直高度 h' });
  const slopeLength = page.getByRole('slider', { name: '斜面长度 s' });
  const resistance = page.getByRole('slider', { name: '等效阻力 R' });
  const readout = page.getByTestId('mechanical-efficiency-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await weight.press('ArrowRight');
  await height.press('ArrowRight');
  await slopeLength.press('ArrowRight');
  await resistance.press('ArrowRight');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(weight).toHaveValue('40');
  await expect(height).toHaveValue('3');
  await expect(slopeLength).toHaveValue('6');
  await expect(resistance).toHaveValue('10');
  await expect(page.getByTestId('mechanical-efficiency-step')).toContainText('讲解步骤 4/4');
  await expect(readout).toContainText('30 N');
  await expect(readout).toContainText('180 J');
  await expect(readout).toContainText('120 J');
  await expect(readout).toContainText('60 J');
  await expect(readout).toContainText('66.67%');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(weight).toHaveValue('30');
  await expect(height).toHaveValue('2');
  await expect(slopeLength).toHaveValue('5');
  await expect(resistance).toHaveValue('5');
  await expect(page.getByTestId('mechanical-efficiency-step')).toContainText('讲解步骤 1/4');
  await expect(readout).toContainText('17 N');
  await expect(readout).toContainText('85 J');
  await expect(readout).toContainText('60 J');
  await expect(readout).toContainText('25 J');
  await expect(readout).toContainText('70.59%');
});
