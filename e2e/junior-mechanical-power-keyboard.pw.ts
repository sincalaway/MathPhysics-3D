import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-mechanical-power';
const title = '恒力与直线位移同向时的平均机械功率';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏中机械功率控件按 Tab 顺序可达，键盘调节三参数并联动功与平均功率', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();

  const image = page.getByRole('img', { name: /平均机械功率示意：同一过程中的恒力大小 20 牛，直线位移大小 5\.0 米，时间间隔 10 秒/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const force = page.getByRole('slider', { name: '恒力大小 F' });
  const displacement = page.getByRole('slider', { name: '直线位移大小 s' });
  const duration = page.getByRole('slider', { name: '时间间隔 Δt' });
  const readout = page.getByTestId('mechanical-power-readout');

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await expect(play).toHaveCSS('outline-style', 'solid');
  for (const control of [reset, speed, progress, force, displacement, duration]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await speed.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.getByTestId('mechanical-power-step')).toContainText('讲解步骤 4/4');

  await force.press('ArrowRight');
  await expect(force).toHaveValue('25');
  await expect(readout).toContainText('125 J');
  await expect(readout).toContainText('12.5 W');
  await displacement.press('ArrowRight');
  await expect(displacement).toHaveValue('6');
  await expect(readout).toContainText('150 J');
  await expect(readout).toContainText('15 W');
  await duration.press('ArrowLeft');
  await expect(duration).toHaveValue('9');
  await expect(readout).toContainText('150 J');
  await expect(readout).toContainText('16.67 W');
});

test('机械功率讲解支持键盘播放、暂停和重置并恢复参数、讲解进度及默认读数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '讲解速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const force = page.getByRole('slider', { name: '恒力大小 F' });
  const displacement = page.getByRole('slider', { name: '直线位移大小 s' });
  const duration = page.getByRole('slider', { name: '时间间隔 Δt' });
  const readout = page.getByTestId('mechanical-power-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await force.press('ArrowRight');
  await displacement.press('ArrowRight');
  await duration.press('ArrowLeft');
  await progress.press('End');
  await expect(force).toHaveValue('25');
  await expect(displacement).toHaveValue('6');
  await expect(duration).toHaveValue('9');
  await expect(page.getByTestId('mechanical-power-step')).toContainText('讲解步骤 4/4');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(force).toHaveValue('20');
  await expect(displacement).toHaveValue('5');
  await expect(duration).toHaveValue('10');
  await expect(page.getByTestId('mechanical-power-step')).toContainText('讲解步骤 1/4');
  await expect(readout).toContainText('100 J');
  await expect(readout).toContainText('10 W');
});
