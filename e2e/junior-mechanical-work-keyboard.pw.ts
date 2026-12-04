import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-mechanical-work';
const title = '恒力与直线位移同向时的机械功';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏机械功控件按实际 Tab 顺序可达，键盘调节参数并联动累计功读数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const image = page.getByRole('img', { name: /同向恒力做功示意：恒力 20 牛，目标位移 5\.0 米/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const force = page.getByRole('slider', { name: '同向恒力 F' });
  const displacement = page.getByRole('slider', { name: '目标位移 s' });
  const readout = page.getByTestId('mechanical-work-readout');

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await expect(play).toHaveCSS('outline-style', 'solid');
  for (const control of [reset, speed, progress, force, displacement]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await speed.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(readout).toContainText('5.00 m');
  await expect(readout).toContainText('100 J');
  await force.press('ArrowRight');
  await expect(force).toHaveValue('25');
  await expect(readout).toContainText('125 J');
  await displacement.press('ArrowRight');
  await expect(displacement).toHaveValue('6');
  await expect(readout).toContainText('6.00 m');
  await expect(readout).toContainText('150 J');
});

test('机械功动画支持键盘播放、暂停和重置，并恢复默认参数与进度', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const force = page.getByRole('slider', { name: '同向恒力 F' });
  const displacement = page.getByRole('slider', { name: '目标位移 s' });
  const readout = page.getByTestId('mechanical-work-readout');

  await force.press('ArrowRight');
  await displacement.press('ArrowRight');
  await progress.press('End');
  await expect(readout).toContainText('6.00 m');
  await expect(readout).toContainText('150 J');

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
  await expect(force).toHaveValue('20');
  await expect(displacement).toHaveValue('5');
  await expect(readout).toContainText('0.00 m');
  await expect(readout).toContainText('0 J');
});
